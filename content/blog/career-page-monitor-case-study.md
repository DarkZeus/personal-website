---
title: "Turning Fragile Career Page Scraping into a Typed Multi-Site Monitor"
description: "How debugging Vue bundles, Teamtailor HTML, and inline job data turned a one-off scraper into a typed multi-site monitor."
date: "2026-05-07"
category: "Engineering"
tags:
  - typescript
  - bun
  - scraping
  - automation
  - systemd
  - architecture
---

The HTML said there were no open roles. The JavaScript bundle disagreed.

That was the start of what looked like a quick script: send me a Telegram message whenever a few game studios updated their careers pages. I already had an older script for a server-rendered PHP page. It fetched the HTML, matched vacancies with a CSS selector, diffed against the last run, and pinged Telegram on changes.

Simple, useful, done.

Then I pointed it at the redesigned GSC Game World careers page. The initial HTML showed an empty state—no jobs—yet the live page in the browser had open positions once the client app booted. "Fetch HTML and query the DOM" no longer matched how the site worked.

The job stopped being "write a scraper" and became "find out how each site actually ships its job data."

## The old script worked until the page changed shape

The original loop was fine for server-rendered markup:

```text
fetch careers page
parse matching HTML elements
compare with the last saved HTML
send Telegram notifications for added or removed items
repeat every hour
```

When the initial HTML contains the same list a visitor sees, a small script is all you need.

The flaw wasn't the code—it was the assumption underneath it. Once GSC moved to a hybrid server/client Vue app, the initial HTML response was no longer the source of truth.

## Three sites, three delivery paths

Adding more studios made the real shape of the problem obvious.

**GSC Game World** rendered an empty state in HTML while its Vue bundle fetched careers through a content helper—roughly:

```ts
loadContent("careers")
```

The vacancies lived inside a hashed JavaScript content bundle. Monitoring GSC meant discovering the current loader asset, importing it, invoking the loader, and normalizing active roles.

**Embark Studios** hosted its careers page on Teamtailor, where jobs were already present in server-rendered HTML under a jobs container. No headless browser, no bundle inspection—just HTML parsing tuned to Teamtailor's markup.

**CD PROJEKT RED** took a third route. The visible accordion was empty in the initial HTML, but the page shipped an inline script assignment:

```js
window.cdpData.jobsData = [...]
```

That beat scraping cards: structured objects with IDs, titles, locations, projects, categories, remote flags, and SmartRecruiters URLs.

The monitor needed three strategies:

- **GSC:** discover and import a hashed Vue content bundle.
- **Embark:** parse server-rendered Teamtailor HTML.
- **CD PROJEKT RED:** extract inline `window.cdpData.jobsData`.

The key boundary was keeping those quirks inside each site's adapter. Nothing downstream should care whether a job came from a Vue bundle, HTML, or an inline JS array.

## The adapter pattern came second

I didn't start by designing an adapter framework.

Version one handled GSC alone: find the content loader, extract roles, write local state, and send Telegram alerts. That proved the loop.

The adapter seam only became obvious once Embark and CDPR entered the picture. Three different fetching strategies, one shared output: a normalized list of career items.

That collapsed into a tiny interface:

```ts
type CareerAdapter = (
  monitor: MonitorConfig,
  context: AdapterContext
) => Promise<CareerItem[]>;
```

Each adapter absorbs the weirdness of one site. The runner handles everything shared: polling, diffing, snapshots, formatting, and alerting. Adding another studio means writing one adapter and adding one config entry—not threading site-specific branches through the whole script.

## Normalizing jobs into career items

The shared model stays intentionally minimal: just enough to identify a role, display it, link to it, and detect meaningful edits.

```ts
type CareerItem = {
  id: string;
  title: string;
  category: string | null;
  location: string | null;
  project: string | null;
  remote: boolean;
  url: string;
  contentHash: string;
};
```

`contentHash` does the quiet heavy lifting. Each adapter picks the fields that matter for its source, and a shared helper hashes them consistently.

The differ doesn't need to know why a CDPR listing carries a project name, why Embark uses Teamtailor URLs, or why GSC has localized fields. It only compares stable IDs and hashes. Messy source quirks get resolved once at the edge.

## One registry, three adapters

The strategy registry is deliberately plain:

```ts
const adapters = {
  "gsc-vue-bundle": fetchGscCareers,
  "teamtailor-html": fetchTeamtailorCareers,
  "cdprojektred-window-data": fetchCdProjektRedCareers,
};
```

Config binds each site to its strategy:

```json
{
  "id": "embark",
  "name": "Embark Studios",
  "strategy": "teamtailor-html",
  "url": "https://careers.embark-studios.com/jobs"
}
```

A narrow interface with very different behavior behind it—HTML extraction, hashed bundle import, or inline JSON parsing—without touching the runner. That is the kind of abstraction I trust: one forced by real variation, not invented upfront.

## Keeping it running

The monitor runs on a small VPS with Bun and `systemd`. Nothing glamorous, just reliable after you close the terminal:

```ini
[Unit]
Description=Monitor careers websites and send notifications to Telegram
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/home/ubuntu/monitor_careers
ExecStart=/home/ubuntu/.bun/bin/bun index.ts
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Waiting on `network-online.target` avoids immediate boot-time fetch failures before the network is actually routable.

Each monitor stores its own snapshot file:

```text
data/gsc.json
data/embark.json
data/cdprojektred.json
```

Local JSON files are trivial to inspect. No database, no queue, no external scheduler—Bun and `systemd` are plenty.

## Testing with local fixtures

Live careers pages change—that's why the monitor exists—so tests never hit the network. Each adapter runs against local fixtures:

- Teamtailor HTML for Embark
- Inline `window.cdpData.jobsData` for CDPR
- A minimal page, app bundle, and content loader for GSC

Pure modules get unit-tested in isolation:

- Diffing added, removed, updated, and unchanged roles
- Career item hashing
- Snapshot store reads and writes
- Notification formatting and message chunking

Once adapters, runner, store, and notifier had clean seams, testing each piece stopped requiring the whole polling loop.

## Pairing with Codex

I used Codex throughout as a debugging and refactoring partner.

The value wasn't "generate the whole app." It was fast iteration: reading downloaded bundles, tracing content-loading paths, checking hypotheses against live pages, and refactoring the working script into typed modules with fixture tests.

It felt like pair programming. I still decided which assumptions were safe, when to stop digging, and how much structure the script actually deserved.

## Outcome

The finished monitor is still small. Every hour it checks three careers pages, writes local snapshots, and pings Telegram when roles are added, removed, or changed.

Instead of one brittle scraper with a hidden assumption, it's a typed Bun/TypeScript service with site-specific adapters, normalized items, per-site snapshots, local fixture tests, and a `systemd` unit.

The lesson isn't "always start with adapters"—that would have been premature for one PHP page. The lesson is **let real variation expose the seams**. One PHP page didn't need a registry; three sites with three rendering models made it the simplest way to keep the weirdness local.
