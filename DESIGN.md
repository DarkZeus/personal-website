---
name: Serhii Resnianskyi Portfolio — Monolith
description: Pure daylight monochrome portfolio system in 100% 0-chroma OKLCH, Inter variable at Medium 500, and a 680px single-column tabular spine.
tokens:
  canvas: 'oklch(100% 0 0)'
  well: 'oklch(0% 0 0 / 0.05)'
  ink: 'oklch(0% 0 0)'
  ink-secondary: 'oklch(0% 0 0 / 0.64)'
  ink-meta: 'oklch(0% 0 0 / 0.56)'
  ink-quiet: 'oklch(0% 0 0 / 0.38)'
  line: 'oklch(0% 0 0 / 0.10)'
  line-strong: 'oklch(0% 0 0 / 0.18)'
  code-bg: 'oklch(97% 0 0)'
card_exception:
  stage-black: '#000000'
  pearl-stock: '#e9e5f3'
  card-ink: '#17141e'
  card-muted: '#696470'
  card-violet-focus: '#684cff'
  card-qr-white: '#ffffff'
typography:
  sans: "'Inter', 'Inter Fallback', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
  mono: "'Fuad Mono', 'Fuad Mono Fallback', ui-monospace, SFMono-Regular, Menlo, monospace"
  default-weight: 500
  page-h1: '500 clamp(1.625rem, 3vw, 2rem)/1.12 (-0.025em)'
  post-h1: '500 clamp(1.625rem, 3vw, 2.125rem)/1.14 (-0.025em)'
  section-h2: '500 1.125rem/1.3 (-0.015em)'
  body: '500 1rem/1.6 (0)'
  prose: '500 1rem/1.65 (-0.005em)'
  meta: '500 0.875rem/1.5 (tabular-nums)'
layout:
  column-max-width: '680px (42.5rem)'
  datum-spine-width: '120px (7.5rem)'
  datum-gap: '24px (1.5rem)'
---

# Design System — Monolith

## Overview

**Monolith** is a pure daylight monochrome system designed for immediate technical scanning and long-form reading without decorative chrome. Every surface on the main portfolio (`/`, `/blog`, `/blog/<slug>`) uses zero-chroma OKLCH tones on a pure white sheet (`--color-canvas`). Hierarchy is carried strictly by spacing, alignment along a single left tabular spine, typographic scale, and four ink opacities—never by cards, drop shadows, colored badges, or accent hues.

## Palette (100% 0-Chroma OKLCH)

Defined once in `app/assets/css/main.css` under `@theme static`:

| Token                   | Value                  | Utility              | Role                                                                              |
| :---------------------- | :--------------------- | :------------------- | :-------------------------------------------------------------------------------- |
| `--color-canvas`        | `oklch(100% 0 0)`      | `bg-canvas`          | Pure daylight sheet background                                                    |
| `--color-well`          | `oklch(0% 0 0 / 0.05)` | `bg-well`            | Neutral loading plate behind media frames                                         |
| `--color-ink`           | `oklch(0% 0 0)`        | `text-ink`           | Primary headings, emphasis, active links, focus ring                              |
| `--color-ink-secondary` | `oklch(0% 0 0 / 0.64)` | `text-ink-secondary` | Body copy, achievement bullets, Blog Post prose                                   |
| `--color-ink-meta`      | `oklch(0% 0 0 / 0.56)` | `text-ink-meta`      | Datum spine labels, dates, roles, stack lists, captions                           |
| `--color-ink-quiet`     | `oklch(0% 0 0 / 0.38)` | `text-ink-quiet`     | Punctuation separators (`·`, `—`, `/`), external arrows (`↗`), list markers       |
| `--color-line`          | `oklch(0% 0 0 / 0.10)` | `border-line`        | Subtle `1px` frames for Blog Post media, code blocks, table cells, rules          |
| `--color-line-strong`   | `oklch(0% 0 0 / 0.18)` | `border-line-strong` | Blockquote rules, table header underlines, preview popover frame                  |
| `--color-code-bg`       | `oklch(97% 0 0)`       | `bg-code-bg`         | Daylight plate for inline `code` and `<pre>` blocks (`github-light` highlighting) |

- Zero chromatic accents on main portfolio surfaces.
- Text selection uses `oklch(0% 0 0 / 0.10)` with `--color-ink`.

## Typography

- **Primary UI & prose (`--font-sans`):** Self-hosted `Inter` (`v4.001`, pinned to **Medium `500`**, variable optical size `opsz 14..32`), split into an inlined base64 `inter-core` face in `app/assets/css/fonts.css` (imported by `app/layouts/default.vue` and `app/error.vue` so `/card` pays 0 bytes; eliminates FOUT/reload jitter) and `public/fonts/inter-ext.woff2` (remaining Latin-1 + Latin Extended-A, lazy-loaded via `unicode-range`). Uses `font-optical-sizing: auto`, `"kern" 1, "liga" 1, "calt" 1`, `tabular-nums` (`tnum`), antialiased smoothing, `text-wrap: balance` on `h1`–`h3`, and `text-wrap: pretty` on `p`.
- **Monospace (`--font-mono`):** Self-hosted `Fuad Mono` (subsetted from `IBM Plex Mono Medium v2.3`, weight `500`, renamed internally and in CSS per SIL OFL 1.1 Reserved Font Name `"Plex"`), split into `mono-core.woff2` (preloaded on `/blog/[slug]` only) and `mono-ext.woff2` (lazy-loaded via `unicode-range`). Reserved strictly for Blog Post inline `code` (`0.85em`) and `<pre>` code blocks (`0.8125rem / 1.65`). Never use monospace for navigation, section labels, or metadata chrome.
- **Manual font subsetting (`scripts/subset-fonts.py`):** Font processing is intentionally kept out of the Nuxt build. Committed WOFF2 files (`public/fonts/{inter-ext,mono-core,mono-ext}.woff2`) and generated `@font-face` rules (`app/assets/css/fonts.css`, embedding `inter-core` as base64 with `font-display: block` to cover the ~1–3ms in-RAM decode, `font-display: fallback` for external subsets, exact `cmap`-derived `unicode-range`s, and metric-matched `'Inter Fallback'` / `'Fuad Mono Fallback'` faces listed after the real families) are regenerated by hand via `pnpm fonts:subset` (or `uv run scripts/subset-fonts.py`). Rerun and commit its output whenever content adds characters outside Latin-1 / Latin Extended-A + core punctuation, a frequent symbol should move from `ext` into `core`, CSS introduces a weight other than `500`, `font-style: italic`, `hyphens: auto` (`U+2010`), or a stripped OpenType feature, or upstream source TTF versions are upgraded.
- **No uppercase chrome:** Never apply `text-transform: uppercase` or tracked-out micro-labels on main portfolio pages. Section headings (`SectionBlock.vue`) use plain sentence-case `1.125rem` (`18px`) in `--color-ink`.
- **Scale & measure:**
  - Portfolio & Blog index `h1`: `clamp(1.625rem, 3vw, 2rem)`, line-height `1.12`, tracking `-0.025em`.
  - Blog Post `h1`: `clamp(1.625rem, 3vw, 2.125rem)`, line-height `1.14`, tracking `-0.025em`.
  - Section `h2`: `1.125rem`, line-height `1.3`, tracking `-0.015em`.
  - Body copy: `1rem`, line-height `1.6` (`max-w-[58ch]` on lead paragraphs).
  - Blog Post prose (`.blog-prose`): `1rem`, line-height `1.65`, tracking `-0.005em`, with `strong` staying at weight `500` in `--color-ink`.
  - Datum & metadata: `0.875rem`, line-height `1.5`, `font-variant-numeric: tabular-nums`.

## Layout & Geometry

- **Single column (`PageShell.vue`):** Centered `680px` (`max-w-[42.5rem]`) measure with responsive padding (`px-6 pt-14 pb-20 sm:px-12 sm:pt-24 sm:pb-28`). Top navigation sits inline at the top of the column (`mb-14 sm:mb-20`); footer closes cleanly at `mt-24`.
- **Tabular datum spine (`DatumRow.vue`, `BlogPostList.vue`):** On `sm+` viewports, every Experience, Project, Blog, Education, and Contact entry aligns to a flush `120px` (`7.5rem`) left column paired with a fluid content track (`sm:grid sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-6`). Below `sm`, the datum stacks naturally above its content.
- **Zero-box surface discipline on `/`:** No borders, cards, tinted bands, shadows, or accents on the homepage. Vertical rhythm carries all grouping: `space-y-20 sm:space-y-24` between sections, `space-y-10` between Experience/Project entries, and `space-y-5` between Blog Post and Contact rows.
- **Border discipline in Blog & media:** Hairline `1px` rules (`--color-line`, `--color-line-strong`) appear only on Blog Post code blocks (`0.5rem` radius), inline code (`0.375rem` radius), tables, blockquotes (`2px` left rule), horizontal rules, and image/popover frames.

## Interactive & Media Patterns

- **Links (`.monolith-link` & `ActionLink.vue`):** `1px` underline at `oklch(0% 0 0 / 0.16)` with `0.24em` offset, darkening to `--color-ink` on hover or `:focus-visible` (`150ms ease` when motion is allowed). External links append a quiet `↗` glyph (`text-ink-quiet`, `aria-hidden="true"`).
- **No peer-recession dimming:** Hovering a link, Blog Post row, or contact channel never dims or fades sibling rows.
- **Project hover preview (`ProjectPreviewTrigger.vue`):** Project names render with a `1px` dotted underline (`oklch(0% 0 0 / 0.28)` → `--color-ink`). On fine-pointer hover (`@media (hover: hover) and (pointer: fine)`) or keyboard focus, a floating `23rem` (`25rem` on `sm+`) preview popover appears above or below the trigger based on viewport clearance, with subtle horizontal pointer parallax (±8px), `Escape` dismissal, and `@nuxt/image` responsive AVIF/WebP + PNG/JPEG fallback inside an aspect-ratio-locked frame.
- **Blog interface plates (`ThemePicture.vue`):** Global MDC component rendering a single-border (`border-line`) daylight plate (`rounded-lg bg-well`) with aspect-ratio reservation and `@nuxt/image` responsive AVIF/WebP/PNG sources. When a dark screenshot is supplied, the caption bar exposes a quiet inline `Light / Dark` toggle (`role="group"`, `aria-pressed`) that cross-fades (`200ms ease-out`) between specimens without affecting page theme.
- **Print stylesheet (`@media print`):** Hides navigation, action link lists, inline Copy buttons, preview popovers, theme toggles, and "More Blog Posts" via `[data-print-hide]`; forces `--color-canvas` backgrounds, tightens section vertical padding (`1.5rem`), avoids mid-entry page breaks (`break-inside: avoid`), and strips `.monolith-link` underlines so `/` prints as a clean résumé sheet.
- **Accessibility & reduced motion (WCAG 2.2 AA):**
  - Skip-to-content link targeting `#main-content`.
  - `.focus-ring:focus-visible`: `2px solid var(--color-ink)` with `3px` offset.
  - `aria-live="polite"` status announcement for inline email clipboard copy.
  - `@media (prefers-reduced-motion: reduce)` disables smooth scrolling, collapses View Transitions to `0.01ms`, disables `.monolith-link` and `ThemePicture` transitions, and swaps the preview popover animation to a simple opacity fade without translation or scale.

## Standalone Exception: `/card`

`/card` (`app/pages/card.vue`, `app/layouts/card.vue`, `app/components/business-card/**`) is an intentional standalone object isolated from Monolith chrome and tokens:

- **Stage & stock:** Full-black `#000000` viewport centering a motion-reactive holographic credential rendered via TypeGPU/WebGL2 (`HoloIdentityCard.vue`, `holoMaterialRenderer.ts`) over pearl stock (`#e9e5f3`) with static fallback.
- **Typography & ink:** `Archivo` display/UI sans with `#17141e` primary ink and `#696470` muted metadata labels.
- **QR & focus:** Isolated `#ffffff` QR tile (`qrcode.vue`) linking to `https://fuad.work/` alongside a Web Share / vCard download action (`/serhii-resnianskyi.vcf`), with a `3px` Card Violet (`#684cff`) `:focus-visible` ring.
