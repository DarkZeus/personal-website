---
title: "Building Yata: A Translation App in a Couple of Evenings"
description: "How I built a keyboard-first translation app with SvelteKit, Cloudflare, and an issue-by-issue Codex workflow—then swapped models when latency broke the flow."
date: "2026-08-08"
category: "Engineering"
tags:
  - svelte
  - sveltekit
  - cloudflare
  - ai
  - translation
  - codex
---

I had already pasted my text into DeepL when a Cloudflare Turnstile checkbox dropped over the page. It let me start, then blocked me from copying the result until I passed the check.

That was the last paper cut in a short list. DeepL appended promotional attribution whenever I copied longer translations on its free tier. Kagi Translate didn't autofocus the textarea on load—even though typing is the entire point—and [Kagi later paused free access](https://blog.kagi.com/translate-update). Google Translate stayed fast to reach, but its output often missed the context I needed.

None of this is a market teardown. It just led to a simple question: what would a translation tool look like if I built the one I actually wanted to open every day?

::theme-picture{light="/images/blog/yata-light.png" dark="/images/blog/yata-dark.png" alt="Yata translating the English pangram The quick brown fox jumps over the lazy dog into Ukrainian" width="2858" height="1754"}
::

## Translation should not feel like work

The default AI answer is a chat window. I didn't want another chat. Translation needs no thread, no message history, and no carry-over context. Source text, target language, and mode go in; a read-only translation comes back.

That kept the UI deliberately plain: two text areas, language selectors, a Copy button, and nothing else competing for attention. On desktop, the source input focuses automatically on load. Live translation fires after a brief pause, and `Ctrl+Enter` / `Cmd+Enter` triggers it immediately. You can paste, translate, and copy without touching the mouse.

Simplicity on screen still requires discipline underneath. If you edit the source text mid-request, the in-flight request is stale. If you switch languages or toggle between Fast and Thoughtful mode, the displayed output is out of date. And if the next request fails, wiping the last good translation turns a transient error into lost work.

Instead of juggling boolean flags, I modeled the translator as a single discriminated lifecycle: `idle`, `debouncing`, `translating`, `current`, `out of date`, and `failed`. The last good output stays visible while the status tells the truth. A 600 ms debounce prevents every keystroke from hitting the network, and IME composition finishes before the timer starts.

Because `AbortController` cancellation is best-effort, the browser also tracks a monotonically increasing sequence number. A stale response may still resolve downstream, but it can never overwrite newer work:

```ts
function cancelObsoleteWork(): void {
  requestSequence += 1;
  activeAbortController?.abort();
  activeAbortController = undefined;
}

async function publishTranslation(
  sequence: number,
  abortController: AbortController,
  translationRequest: TranslationRequest,
): Promise<void> {
  const result = await request(translationRequest, abortController.signal);

  if (sequence !== requestSequence) return;

  lastSuccessful = { request: translationRequest, result };
  lifecycle = { status: 'current', success: lastSuccessful };
}
```

That is where UX became an engineering constraint. "Instant" isn't a visual style—it's scheduling, cancellation, state ownership, and eventually model latency.

Privacy followed the same restraint. Yata stores no translation history or content logs, and turns off AI Gateway payload logging and caching. The inference provider necessarily receives the source text, but Yata attaches no user account, Cloudflare Access identity, analytics ID, or conversation history. Under [Google's paid-service terms](https://ai.google.dev/gemini-api/docs/zdr), requests are not used to train or improve Google's models, though Google may retain payloads for abuse monitoring. I call Yata private, not zero-retention.

## An unfamiliar frontend on familiar infrastructure

I came into Yata with more than seven years of frontend work, mostly in Vue and React, and only toy experience with Svelte. Yata was my first real SvelteKit app.

With Vue's [Vapor Mode](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.1) moving toward compiler-driven, no-VDOM rendering, I wanted to try a framework designed around compilation from the start.

The jump was smaller than expected. Component composition, reactivity, and separating behavior from presentation all carried over directly from Vue. Svelte's compiler kept the client bundle lean, and Svelte 5 runes gave the translator controller explicit reactive state without pulling in a state library.

Codex handled Svelte and SvelteKit cleanly too. That doesn't make every new stack effortless, but it lowered the friction here: I reviewed architecture and behavior using my existing frontend judgment while Codex wrote most of the framework glue. The result feels native to Svelte rather than like Vue ported line by line.

For infrastructure, I stayed on familiar ground. A single Cloudflare Worker running SvelteKit holds the static shell, dynamic translation endpoint, secrets, deployments, and owner-only Access rules in one place.

The real find was [Cloudflare AI Gateway](https://developers.cloudflare.com/ai-gateway/). Both inference paths run through one layer for metadata-only observability, rate limits, auth, and cache controls. Its [core analytics, caching, and rate-limiting features are free](https://developers.cloudflare.com/ai-gateway/reference/pricing/) (you still pay for inference). If you already deploy on Cloudflare, AI Gateway gives you operational control without bolting on a heavy AI framework.

Not every request stays inside Cloudflare: Fast mode hits a Cloudflare-hosted model, while Thoughtful mode routes through AI Gateway to Google. What stays unified is the account, request path, and operational policy.

## Responsiveness runs through the whole stack

Yata offers two modes: **Fast** for everyday text where latency wins, and **Thoughtful** for harder phrasing where extra reasoning helps—behind the exact same UI and response contract.

Version one used Cloudflare-hosted Gemma 4 for both. That was the right starting point: one Workers AI binding, one Gateway, no third-party keys, and no premature provider abstraction. Fast turned thinking off; Thoughtful asked Gemma to reason briefly before emitting structured output.

Then I watched Thoughtful mode in Chrome's Network panel. Short passages took roughly five seconds end to end. It worked, but a five-second stall broke an interaction meant to disappear into typing.

I tried the cheap fix first: cap Gemma at `LOW` reasoning and tell it to think only when resolving ambiguity. Latency barely moved. At that point, keeping a single-model stack meant defending simplicity at the expense of the product.

After comparing Gemini 3.5 Flash, Gemini 3.6 Flash, Qwen, and a few alternatives, I moved Thoughtful mode to [Gemini 3.5 Flash-Lite](https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite) with low thinking. Its speed, cost, native structured output, and paid data terms fit best. Fast stayed on Gemma because it didn't have the latency problem.

Switching models exposed differences a config string couldn't hide: Workers AI publishes via a forced tool call, while Gemini returns native JSON-schema output, with different reasoning flags, auth, token accounting, and error shapes. That real divergence finally earned an interface:

```ts
export type ProviderTranslationRequest = Omit<TranslationRequest, 'mode'>;

export interface TranslationProvider {
  model: string;
  pricing?: ProviderPricing;
  translate(
    request: ProviderTranslationRequest,
    promptVersion: string,
    signal: AbortSignal,
  ): Promise<ProviderPublication | undefined>;
}
```

The boundary stays narrow. There's no provider picker or fake portability. Fast maps to one configured adapter, Thoughtful to the other. The translation service owns validation, deadlines, language policy, safe errors, request IDs, and content-free diagnostics; each adapter stays concrete behind it.

With the same Network-panel check on comparable text, Thoughtful responses now land around one second. In a five-request capture, every call finished between 874 ms and 1.35 s:

::nuxt-picture{src="/images/blog/yata-gemini-thoughtful-network-timings.png" alt="Chrome Network panel showing five successful Gemini translation requests completing between 874 milliseconds and 1.35 seconds" width="988" height="364" sizes="xs:100vw sm:92vw md:704px" densities="x1" format="avif,webp" loading="lazy" decoding="async"}
::

That changed how the app feels. It is not a formal benchmark—no fixed corpus, no cold-vs-warm split, and no breakdown of browser, Gateway, and model time.

Quality is similarly anecdotal: no regressions on common languages and noticeably better output for Ukrainian, Hutsul, and Surzhyk, though I haven't run a systematic eval. Deterministic tests verify the structured contract and failure handling, not linguistic accuracy.

That distinction matters. The swap fixed the latency bug I saw and made the two-provider architecture honest. It isn't a universal model ranking.

## From sixteen issues to a closed beta

The build moved fast because decisions happened before code. I used a grilling workflow from [Matt Pocock's skills](https://github.com/mattpocock/skills) to surface open product questions, turned the answers into a PRD, and sliced it into sixteen vertical issues for Codex to implement one by one.

That order mattered. "Build a translation app" hides hundreds of choices. An issue for Live Translation had crisp boundaries: 600 ms debounce, IME composition safety, request cancellation, and monotonic sequence checks. The issue stated what had to hold; Codex focused on making it hold.

I owned the idea, UX constraints, and architecture. Codex wrote the implementation issue by issue. I reviewed every commit for logic, patterns, and architectural fit, ran the app, and steered when it drifted—active oversight, if not line-by-line editing.

The first usable build came together in a couple of evenings; deployment, the Gemini migration, and polish took a few more days. The repo still holds the trail: one PRD, sixteen issues, scoped commits, and verification notes. That doesn't mean anyone can spin up arbitrary production systems overnight—I brought years of frontend judgment, a platform I already knew, and a deliberately tight scope.

Next, I opened an Access-protected beta to three friends and family members. The goal wasn't benchmarking translation quality; it was catching usability rough edges. Real use immediately surfaced awkward labels, inconsistent sizing, and missing basics like a Clear button—all fixed without widening the scope.

Yata stays intentionally small: no threads, no history, no database, no provider marketplace. That restraint is why I actually use it.

Three takeaways stuck with me:

1. **Chat isn't the default UI for every AI tool.** A focused task deserves a focused interface.
2. **Responsiveness is end to end.** Component state, cancellation, network paths, and model choice all shape the same interaction.
3. **Explicit boundaries multiply AI coding speed.** Engineering judgment doesn't disappear—it shifts upward into product decisions, seams, and review.
