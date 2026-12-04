# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Recruiters, hiring managers, and engineering leaders evaluating Serhii Resnianskyi for senior frontend or full-stack roles. They need fast, concrete proof of experience, range, and engineering judgment.
- **Secondary:** Engineering peers reading selected projects and Blog Posts to inspect architecture, performance work, and tradeoffs.

## Purpose

`fuad.work` is Serhii's public portfolio and evidence hub. It brings career history, measurable outcomes, selected projects, the Blog, workstation notes, CV download, and direct contact routes into one place.

Success means starting relevant conversations for full-time remote or hybrid engineering roles and focused technical work, while giving readers honest, concrete material.

## Positioning

Serhii is a software engineer with 8+ years of experience shipping production web interfaces and full-stack systems across React, Vue, and TypeScript. Claims are backed by specific outcomes (Paybis Widget performance and consent work, LeverX rendering and Vite migrations), live projects (Yata, YAFFW), and engineering case studies rather than generic skill lists.

## Operating Context

- **Public surfaces:** Home (`/`), About (`/about`), Projects (`/projects`), Blog (`/blog`), Gear (`/gear`), Links (`/links`), Contact (`/contact`), and the standalone digital card (`/card`).
- **CV & contact:** Direct PDF résumé download (`public/serhii-resnianskyi-cv.pdf`) and direct links to email, Telegram, LinkedIn, and GitHub—no contact form backend.
- **Blog:** Git-authored Markdown in `content/blog/`, sorted newest-first and pre-rendered at build time. Every Blog Post has its own URL.
- **Location & availability:** Based in Chernihiv, Ukraine; open to full-time remote or hybrid positions.

## Constraints

- **Static output:** Nuxt SSG (`nuxt generate --preset static`). Public pages must not depend on a runtime database.
- **Lightweight Blog:** Plain Markdown in Git—no CMS, visual editor, or runtime D1 requirement.
- **Truthful project status:** Clearly distinguish live, closed-beta, and in-progress work.
- **NDA boundaries:** Confidential client work stays unnamed; never invent client logos, testimonials, or unverified metrics.
- **Accessibility:** Public pages must meet WCAG 2.2 AA (keyboard navigation, contrast, reduced motion, responsive reflow).

## Brand Commitments

- Use the public name **Serhii Resnianskyi** and canonical domain **fuad.work**.
- Keep the voice direct, understated, and grounded in real work—no marketing filler.
- Keep the public labels **Blog** and **Blog Post** (avoid "Writing", "Notes", or "Articles").
- Preserve existing CV, profile links, Blog Posts, and project ownership unless Serhii updates them.

## Evidence on Hand

- Résumé PDF: `public/serhii-resnianskyi-cv.pdf`
- Experience, impact metrics, education, courses, and skills: `app/pages/about/index.vue`
- Selected projects and status: `app/pages/projects/index.vue`
- Blog Post — career-page monitor: `content/blog/career-page-monitor-case-study.md`
- Blog Post — Yata translation app: `content/blog/building-yata-a-translation-app-in-a-couple-of-evenings.md`
- Imagery: `public/images/`
- Contact & profiles: `app/pages/contact/index.vue`, `app/pages/links/index.vue`

## Principles

1. **Evidence over assertion.** Back every claim with a concrete project, metric, or write-up.
2. **Fast evaluation.** Let busy hiring managers read level, stack, and outcomes within seconds.
3. **Reward inspection.** Give technical readers real code seams, architecture tradeoffs, and honest caveats.
4. **Protect truth and NDAs.** Keep metrics verifiable and client boundaries intact.
5. **Accessible by default.** Maintain WCAG 2.2 AA, full keyboard focus, and `prefers-reduced-motion` support.
