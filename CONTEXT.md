# Personal Website Context

Domain language and boundaries for `fuad.work` and its Blog.

## Terminology

- **Blog:** Git-authored Markdown section exposed at `/blog` and linked in primary navigation. _Avoid:_ CMS, Notes, Writing, Articles.
- **Blog Post:** A standalone Markdown page under `/blog/<slug>` with a title, description, category, and date. _Avoid:_ entry, item, article.
- **Achievement:** A concrete, outcome-backed bullet in a work experience entry. _Avoid:_ responsibility, duty, task.
- **Frontend Owner:** Public label for work where Serhii designed the frontend approach, guided implementation, reviewed code, and shipped it—without implying people management. _Avoid:_ Frontend Lead, manager.
- **Cross-product Terms and Consent Framework:** Public label for compliance-related frontend work shared across the Paybis website and **Paybis Widget**, without exposing internal architecture. _Avoid:_ Compliance Engine, Terms of Service components.
- **Paybis Widget:** Customer-facing embedded Paybis experience used by partner applications. _Avoid:_ widget platform, embedded product.

## Invariants

- The **Blog** lives in `content/blog/` in Git and renders statically at `/blog`.
- Blog Posts list newest-first, each at its own pre-rendered URL with no runtime database.
- Primary navigation always exposes **Blog** directly.

## Resolved Decisions

- **No CMS or runtime DB:** Markdown in Git + Nuxt static generation is enough.
- **Public label:** Always **Blog**, never "Writing" or "Notes".
- **Simple metadata:** Title, description, category, date, and optional tags—no draft server or search backend required.
