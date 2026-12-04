# AGENTS.md

Guidance for coding agents working in `/Users/fuad/code/fuad.work`.

## Project Overview

Personal portfolio and engineering evidence hub for **Serhii Resnianskyi**, built with **Nuxt 4** (Vue 3), **Tailwind CSS v4** (100% OKLCH design tokens), and **@nuxt/content** (static Markdown Blog). Deployed as a static site (SSG) to Cloudflare Workers at `https://fuad.work/`.

## Commands

```bash
pnpm dev          # Start dev server on http://localhost:3000
pnpm dev:mobile   # Dev server exposed on 0.0.0.0 with tunnel
pnpm typecheck    # Run Nuxt TypeScript / vue-tsc type checking
pnpm build        # Generate static site (nuxt generate --preset static)
pnpm check        # Run typecheck + static build
pnpm preview      # Build and preview locally via Wrangler
pnpm deploy       # Build and deploy via Wrangler (wrangler.jsonc)
```

## Architecture

### Directory Structure
- `app/` — Nuxt 4 application directory
  - `pages/` — File-based routes: `/` (`index`), `/about`, `/projects`, `/blog`, `/blog/[slug]`, `/gear`, `/links`, `/contact`, and standalone `/card`
  - `components/` — Scoped auto-imported components (`pathPrefix: false` in `nuxt.config.ts`):
    - `ui/` — Shared primitives (`UiButton`, `UiInlineLink`, `UiBentoTile`, `UiPageHeader`, `UiStatusPill`, `UiMediaFrame`, `UiSplitBand`, `UiBulletList`, `UiBrandIcon`)
    - `layout/` — Site chrome (`Navbar`, `Footer`)
    - `home/`, `about/`, `blog/` — Page-scoped section components
    - `content/` — Global MDC components for `@nuxt/content` (`ThemePicture`)
    - `business-card/` — Isolated standalone `/card` WebGPU/WebGL2 renderer (explicitly imported, not auto-imported)
  - `data/` — Typed single-source-of-truth content modules (`profile.ts`, `navigation.ts`, `projects.ts`, `home.ts`, `about.ts`, `contact.ts`, `gear.ts`)
  - `composables/` — Shared composables (`usePageSeo.ts`, `useGlidingIndicator.ts`, `useDuration.ts`)
  - `utils/` — Client utilities (`date.ts`)
  - `layouts/` — `default.vue` (portfolio shell) and `card.vue` (standalone `/card`)
  - `assets/css/main.css` — Single source of truth Tailwind v4 `@theme static` OKLCH tokens, `@utility` helpers, and `@layer components` bento/blog styles
- `content/blog/` — Git-authored Markdown Blog Posts (rendered statically at `/blog/<slug>`)
- `utils/experience.ts` — Shared career duration helper imported by `nuxt.config.ts`
- `public/` — Static assets including `serhii-resnianskyi-cv.pdf` and `images/`

### Technology Stack
- **Framework:** Nuxt 4 (`^4.3.0`) with Vue 3 `<script setup lang="ts">`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with 100% OKLCH `@theme static` tokens
- **Content:** `@nuxt/content` v3 (Markdown + Zod v4 schema in `content.config.ts`, `github-dark-dimmed` code highlighting)
- **Images & SEO:** `@nuxt/image`, `@nuxtjs/seo` (sitemap prerendered with `zeroRuntime: true`, `ogImage` disabled in favor of static OG image)
- **Icons:** `@heroicons/vue` + `UiBrandIcon` for brand marks
- **Standalone `/card`:** `typegpu`, `@typegpu/gl`, `unplugin-typegpu`, `qrcode.vue`
- **Deployment:** Static SSG + Cloudflare Wrangler (`wrangler.jsonc`)
- **Package Manager:** `pnpm`

### Important Patterns & Domain Rules
1. **Strict TypeScript:** Always use `<script setup lang="ts">` and verify changes with `pnpm check` (`pnpm typecheck && pnpm build`).
2. **100% OKLCH Design System:** Keep all main portfolio colors in OKLCH via `@theme static` tokens (`bg-ground`, `bg-surface`, `bg-paper`, `bg-dark`, `border-line`, `border-dark-line`, `text-ink`, `text-accent`, etc.). Never reintroduce legacy Tailwind v3 configs or hex colors on main portfolio surfaces.
3. **Typed Data Layer:** Keep profile info, links, projects, experience, and gear in `app/data/` instead of duplicating literals across pages.
4. **SEO:** Use `usePageSeo()` on every public portfolio page so titles, descriptions, OG tags, and canonical URLs stay consistent without doubled titles.
5. **Domain Language (`CONTEXT.md` / `PRODUCT.md`):**
   - Always use **Blog** and **Blog Post** (never "Writing", "Notes", or "Articles").
   - Preserve exact NDA-safe labels: **Cross-product Terms and Consent Framework**, **Paybis Widget**, and LeverX's confidentiality note.
   - For **Yata**, never name LLM providers (refer to streaming cloud & on-device offline engines / Chrome Built-in AI).
   - For **YAFFW**, never mention FFmpeg; keep landing URL and actions accurate.
6. **Standalone `/card`:** Keep `app/pages/card.vue`, `app/layouts/card.vue`, and `app/components/business-card/**` isolated from main portfolio chrome and tokens.
