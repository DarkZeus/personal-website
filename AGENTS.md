# AGENTS.md

Guidance for coding agents working in `/Users/fuad/code/fuad.work`.

## Project Overview

Personal portfolio and engineering evidence hub for **Serhii Resnianskyi**, built with **Nuxt 4** (Vue 3), **Tailwind CSS v4** (100% 0-chroma OKLCH Monolith daylight monochrome design system), and **@nuxt/content** (static Markdown Blog). Deployed as a static site (SSG) to Cloudflare Workers at `https://fuad.work/`.

## Commands

```bash
pnpm dev          # Start dev server on http://localhost:3000
pnpm dev:mobile   # Dev server exposed on 0.0.0.0 with tunnel
pnpm lint         # Run Oxlint with tsrs type-aware linting and type-checking
pnpm lint:fix     # Auto-fix Oxlint issues
pnpm format       # Format code and sort imports/Tailwind classes with Oxfmt
pnpm format:check # Verify formatting with Oxfmt
pnpm typecheck    # Run Nuxt TypeScript / vue-tsc type checking
pnpm typecheck:ts # Run fast Rust tsrs type checking on TypeScript files
pnpm build        # Generate static site (nuxt generate --preset static)
pnpm check        # Run lint + format:check + typecheck + static build
pnpm cv:build     # Compile cv/serhii-resnianskyi-cv.tex into public/serhii-resnianskyi-cv.pdf via Tectonic
pnpm fonts:subset # Manually regenerate committed self-hosted WOFF2 subsets + fonts.css
pnpm preview      # Build and preview locally via Wrangler
pnpm deploy       # Build and deploy via Wrangler (wrangler.jsonc)
```

## Architecture

### Directory Structure

- `app/` — Nuxt 4 application directory
  - `error.vue` — Monolith error / 404 page (`404.html` static output for Cloudflare `not_found_handling: "404-page"`)
  - `pages/` — File-based routes:
    - `index.vue` — Single-page Monolith portfolio (`/`) covering intro, Experience, Projects, Blog, Background, and Contact
    - `blog/index.vue` — Blog index (`/blog`)
    - `blog/[slug].vue` — Static Blog Post page (`/blog/<slug>`)
    - `card.vue` — Isolated standalone holographic business card (`/card`)
  - `components/` — Auto-imported shared primitives (`pathPrefix: false` in `nuxt.config.ts`):
    - `PageShell.vue`, `SectionBlock.vue`, `DatumRow.vue`, `ActionLink.vue`, `BlogPostList.vue`, `BlogLightbox.vue`, `ProjectPreviewTrigger.vue`
    - `content/ThemePicture.vue` — Global MDC component for `@nuxt/content` (`global: true, pathPrefix: false`)
    - `business-card/` — Isolated standalone `/card` WebGPU/WebGL2 renderer (`HoloIdentityCard.vue`, `holoMaterialRenderer.ts`; explicitly imported, excluded from auto-import)
  - `data/` — Typed single-source-of-truth content modules:
    - `portfolio.ts` — `workRecords`, `experienceRecords`, `educationRecord`, and shared domain types
    - `profile.ts` — `profile` identity/contact constants and `socials` links
  - `composables/` — Shared composables:
    - `useBlogPosts.ts` — Newest-first `@nuxt/content` query with `.select('path', 'title', 'description', 'date', 'category')` payload trimming
    - `usePageSeo.ts` — Unified titles, descriptions, OG/Twitter meta, and canonical URLs
  - `utils/` — Client utilities (`date.ts` for UTC blog dates and live tenure formatting)
  - `layouts/` — `default.vue` (Monolith portfolio shell) and `card.vue` (standalone `/card`)
  - `assets/css/main.css` — Single source of truth for Tailwind v4 `@theme static` 0-chroma OKLCH tokens, base typography, `.focus-ring`, `.monolith-link`, `.blog-prose`, reduced-motion, and print styles (`assets/css/fonts.css` is imported only by `layouts/default.vue` so `/card` excludes portfolio font bytes)
- `cv/` — LaTeX source (`serhii-resnianskyi-cv.tex`) compiled manually via `pnpm cv:build` (`tectonic`) into `public/serhii-resnianskyi-cv.pdf`
- `scripts/subset-fonts.py` — Manual `uv run` script that subsets/instances Inter (`wght=500`, `opsz 14..32`, embedding `inter-core` as base64 in `app/assets/css/fonts.css`) and IBM Plex Mono Medium (renamed `Fuad Mono` per OFL RFN `"Plex"`) into committed WOFF2 files in `public/fonts/` and `app/assets/css/fonts.css`
- `content/blog/` — Git-authored Markdown Blog Posts (validated by `content.config.ts`, pre-rendered at `/blog/<slug>`)
- `utils/experience.ts` — Shared career duration helper imported by `nuxt.config.ts`
- `public/` — Static assets (`fonts/`, `serhii-resnianskyi-cv.pdf`, `serhii-resnianskyi.vcf`, `images/`, `favicon.svg`, `favicon.ico`, `sw.js`) and Cloudflare static config (`_headers`, `_redirects`)

### Technology Stack

- **Framework:** Nuxt 4 (`^4.7.1`) with Vue 3 `<script setup lang="ts">`, Vite 8 / Rolldown / Oxc (with client `dropConsole`/`dropDebugger` minification)
- **Styling:** Tailwind CSS v4 (`^4.3.5` via `@tailwindcss/vite`) with 100% 0-chroma OKLCH `@theme static` tokens
- **Content:** `@nuxt/content` (`^3.17.0`) with Markdown + Zod v4 (`^4.6.7`) schema in `content.config.ts`, `github-light` syntax highlighting, and `.select(...)` payload trimming in `useBlogPosts.ts`
- **Images:** `@nuxt/image` (`2.2.1`) generating responsive AVIF/WebP/fallback sources in `ProjectPreviewTrigger.vue` and `ThemePicture.vue`
- **SEO:** `@nuxtjs/seo` (`^6.1.0`) with `sitemap.zeroRuntime: true` and unused modules disabled (`ogImage`, `schemaOrg`, `linkChecker`, `skewProtection`, `aiReady`)
- **Standalone `/card`:** `typegpu`, `@typegpu/gl`, `unplugin-typegpu`, `qrcode.vue`, `@heroicons/vue`
- **Linting, Formatting & Typechecking:** `oxlint` (`.oxlintrc.json`) + `tsrs` (Rust TypeScript compiler / type-aware lint backend), `oxfmt` (`.oxfmtrc.json` with import, package.json, and Tailwind v4 class sorting), and `vue-tsc` (`nuxt typecheck`)
- **Deployment:** Static SSG + Cloudflare Workers static assets via Wrangler (`wrangler.jsonc`), `public/_redirects` (301s for legacy routes), and `public/_headers` (immutable asset caching)
- **Package Manager:** `pnpm`

### Important Patterns & Domain Rules

1. **Strict TypeScript, Linting & Formatting:** Always use `<script setup lang="ts">` and verify changes with `pnpm check` (`pnpm lint && pnpm format:check && pnpm typecheck && pnpm build`).
2. **100% 0-Chroma OKLCH Monolith Design System:** Keep all main portfolio colors in 0-chroma OKLCH via `@theme static` tokens (`bg-canvas`, `bg-well`, `text-ink`, `text-ink-secondary`, `text-ink-meta`, `text-ink-quiet`, `border-line`, `border-line-strong`, `bg-code-bg`). Never introduce hex colors, chromatic accents, dark-mode chrome, or legacy Tailwind v3 configs on main portfolio surfaces. See `DESIGN.md`.
3. **Typed Data Layer:** Keep profile info, links, projects, experience, and education in `app/data/profile.ts` and `app/data/portfolio.ts` instead of duplicating literals across pages.
4. **SEO:** Use `usePageSeo()` on every public portfolio page so titles, descriptions, OG tags, and canonical URLs stay consistent without doubled titles.
5. **Domain Language (`CONTEXT.md` / `PRODUCT.md`):**
   - Always use **Blog** and **Blog Post** (never "Writing", "Notes", or "Articles").
   - Preserve exact NDA-safe labels: **Cross-product Terms and Consent Framework**, **Paybis Widget**, **Frontend Owner**, and LeverX's confidentiality note (`Client projects completed under confidentiality agreements.`).
   - For **Yata**, never name LLM providers and use plain English ("runs online or offline in the browser" — avoid technical jargon such as "streaming cloud" or "Chrome Built-in AI").
   - For **YAFFW**, never mention FFmpeg; currently features **Cut** and **Audio** workspaces only; keep landing, app, and GitHub URLs accurate.
6. **Standalone `/card`:** Keep `app/pages/card.vue`, `app/layouts/card.vue`, and `app/components/business-card/**` strictly isolated from main portfolio chrome and Monolith tokens.
7. **Self-Hosted Web Fonts (`scripts/subset-fonts.py`):** Font subsetting is a manual step — never wire it into `pnpm build`. Run `pnpm fonts:subset` (`uv run scripts/subset-fonts.py`) and commit `public/fonts/*.woff2` + `app/assets/css/fonts.css` whenever content needs characters outside ASCII + Latin-1 + Latin Extended-A + core punctuation, a symbol should move between `ext` and `core`, CSS adds a weight other than `500`, `font-style: italic`, `hyphens: auto`, or a stripped OpenType feature, or upstream font versions change. Keep `Fuad Mono` renamed (OFL RFN `"Plex"`), keep `inter-core` inlined with `font-display: block` and external splits on `font-display: fallback`, keep metric-matched `'Inter Fallback'` / `'Fuad Mono Fallback'` listed after `'Inter'` / `'Fuad Mono'` in `--font-sans` / `--font-mono`, and never insert a fallback `@font-face` between `ext` and `core`.
