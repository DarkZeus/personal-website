# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Recruiters, hiring managers, and engineering leaders evaluating Serhii Resnianskyi for senior frontend or full-stack roles. They need fast, concrete proof of experience, range, and engineering judgment.
- **Secondary:** Engineering peers reading selected projects and Blog Posts to inspect architecture, performance work, and tradeoffs.

## Purpose

`fuad.work` is Serhii's public portfolio and engineering evidence hub. It brings career history, measurable outcomes, selected projects, the Blog, education, CV download, and direct contact routes together on one fast-scanning Monolith portfolio sheet, backed by standalone Blog Post write-ups and a shareable digital card.

Success means starting relevant conversations for full-time remote or hybrid engineering roles and focused technical work, while giving readers honest, concrete material.

## Positioning

Serhii is a software engineer with 8+ years of experience shipping production web interfaces and full-stack systems across React, Vue, and TypeScript. Claims are backed by specific outcomes (Paybis Widget performance and Cross-product Terms and Consent Framework work, LeverX rendering and Vite migrations), live projects (Yata, YAFFW), and engineering Blog Posts rather than generic skill lists.

## Operating Context

- **Public surfaces:**
  - Single-page portfolio (`/`) — intro, Experience (`#experience`), Projects (`#projects`), Blog (`#blog`), Education (`#education`), and Contact (`#contact`).
  - Blog index (`/blog`) and individual Blog Posts (`/blog/<slug>`).
  - Standalone holographic digital business card (`/card`).
- **Legacy route redirects (`public/_redirects`):** Static `301` redirects preserve older URLs cleanly (`/about` → `/#experience`, `/projects` → `/#projects`, `/gear` → `/`, `/links` → `/#contact`, `/contact` → `/#contact`).
- **CV & contact:** Direct PDF résumé (`public/serhii-resnianskyi-cv.pdf`), vCard download on `/card` (`public/serhii-resnianskyi.vcf`), and direct links to email (with inline Copy), Telegram, LinkedIn, GitHub, and Twitter / X—no contact form backend.
- **Blog:** Git-authored Markdown in `content/blog/`, sorted newest-first and pre-rendered at build time. Every Blog Post has its own URL.
- **Location & availability:** Based in Chernihiv, Ukraine; open to full-time remote or hybrid positions.

## Constraints

- **Static output:** Nuxt SSG (`nuxt generate --preset static`) deployed to Cloudflare Workers static assets. Public pages must not depend on a runtime database.
- **Lightweight Blog:** Plain Markdown in Git—no CMS, visual editor, or runtime D1 requirement.
- **Truthful project status:** Clearly distinguish live and open-source work, and keep feature claims accurate (for example, Yata runs online or offline in the browser without naming LLM providers; YAFFW features Cut and Audio workspaces without mentioning FFmpeg).
- **NDA boundaries:** Confidential client work stays unnamed; never invent client logos, testimonials, or unverified metrics.
- **Accessibility:** Public pages must meet WCAG 2.2 AA (keyboard navigation, contrast, reduced motion, responsive reflow).

## Brand Commitments

- Use the public name **Serhii Resnianskyi** and canonical domain **fuad.work**.
- Keep the voice direct, understated, and grounded in real work—no marketing filler.
- Keep the public labels **Blog** and **Blog Post** (avoid "Writing", "Notes", or "Articles").
- Preserve existing CV, profile links, Blog Posts, and project ownership unless Serhii updates them.

## Evidence on Hand

- Résumé PDF & contact vCard: `public/serhii-resnianskyi-cv.pdf`, `public/serhii-resnianskyi.vcf`
- Experience, projects, and education single source of truth: `app/data/portfolio.ts`
- Identity, contact channels, and social profiles single source of truth: `app/data/profile.ts`
- Blog Post — career-page monitor: `content/blog/career-page-monitor-case-study.md`
- Blog Post — Yata translation app: `content/blog/building-yata-a-translation-app-in-a-couple-of-evenings.md`
- Imagery: `public/images/`

## Principles

1. **Evidence over assertion.** Back every claim with a concrete project, metric, or write-up.
2. **Fast evaluation.** Let busy hiring managers read level, stack, and outcomes within seconds.
3. **Reward inspection.** Give technical readers real code seams, architecture tradeoffs, and honest caveats.
4. **Protect truth and NDAs.** Keep metrics verifiable and client boundaries intact.
5. **Accessible by default.** Maintain WCAG 2.2 AA, full keyboard focus, and `prefers-reduced-motion` support.
