---
name: Serhii Resnianskyi Portfolio
description: Swiss-grotesque bento layout in Cool Paper, Signal Cobalt, and Deep Slate.
colors:
  cool-paper: "#f4f7fb"
  surface-elevated: "#edf2f8"
  pure-paper: "#fbfcfe"
  deep-slate: "#101722"
  dark-surface: "#172131"
  dark-pane: "#0c121b"
  midnight-slate: "#172234"
  muted-slate: "#5d6b80"
  ink-dark: "#f0f4fa"
  dark-muted: "#8f9db3"
  signal-cobalt: "#155ecc"
  signal-cobalt-deep: "#104fae"
  signal-cobalt-light: "#73a7f5"
  card-stage-black: "#000000"
  card-pearl-stock: "#e9e5f3"
  card-ink: "#17141e"
  card-muted: "#696470"
  card-violet-focus: "#684cff"
  card-qr-white: "#ffffff"
typography:
  sans: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
  mono: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
  hero: "500 29.7px/1.15 (-0.02em)"
  section: "400 27.5px/1.15 (-0.02em)"
  editorial: "400 21.2px/1.30 (-0.01em)"
  body: "400 14px/1.52 (-0.005em)"
  mono-nav: "400 13.5px/1.40 (0)"
  cli: "400 12.5px/1.60 (0)"
radii:
  bento-tile: "22px (mobile) / 25px (desktop)"
  inner-pane: "14px"
  code-well: "8px"
  pill: "9999px"
---

# Design System

## Overview

The site pairs a calm Swiss-grotesque bento architecture (derived from `taste/superlogical`) with `fuad.work`'s **Cool Paper**, **Deep Slate**, and **Signal Cobalt** palette.

- **Ground & surfaces:** Cool Paper (`#f4f7fb`) canvas framing `#edf2f8` and `#fbfcfe` light bento tiles and `#101722` dot-grid dark bands separated by tight `8px–12px` gutters.
- **Ink:** Deep Slate (`#172234`) primary ink and `#5d6b80` muted copy on light surfaces; `#f0f4fa` and `#8f9db3` on dark bands. Never pure `#000`/`#fff` neutral greys.
- **Accent:** Signal Cobalt (`#155ecc`, hover `#104fae`) marks primary pill actions, active nav underlines, status dots, impact metrics, and the active line of the homepage perspective drum.
- **Signature surface:** An ice-sky-to-cobalt iridescent glass mesh (`.bento-mesh`) with subtle pixel grain and frosted glass pills (`.glass-pill`).

## Typography

- **Primary sans:** `Inter` (`400` Regular, `500` Medium — open-licence swap for Suisse Intl). Weights stay at `500` or below; hierarchy comes from scale, tracking, and two-tone ink contrast rather than heavy bolding.
- **Monospace:** `JetBrains Mono` (`400`, `500`, `700`) for primary navigation, footer links, metadata labels, dates, tags, and CLI snippets.
- **Two-tone editorial pattern:** Lead sentences sit in primary ink (`#172234` or `#f0f4fa`); continuations drop to muted slate (`#5d6b80` or `#8f9db3`).

## Layout & Shapes

- **Shell:** `.bento-shell` caps width at `1440px` with `8px–16px` outer gutters.
- **Corner hierarchy:** Outer bento tiles use `22px` (`25px` on `sm+`), inner panes and framed screenshots use `14px`, code wells use `8px`, and buttons/badges/chips use `999px` pills.
- **Hairlines:** `1px` `rgba(23, 34, 52, 0.13)` on light surfaces and `rgba(174, 185, 202, 0.16)` on dark bands. Bento tiles stay flat—no drop shadows on cards; specular elevation is reserved for `.glass-pill` overlays.

## Navigation & Footer

- **Header:** Sticky frosted Cool Paper bar (`bg-ground/88 backdrop-blur-md`) with the `SR` mesh mark and `Serhii Resnianskyi` wordmark on the left, a `1px` bridging hairline on wide screens, and `JetBrains Mono` links on the right.
- **Footer:** Matching single-row bar with wordmark left, `1px` hairline bridge, and `JetBrains Mono` links (`Projects`, `Blog`, `Links`, `GitHub`, `LinkedIn`, `© YYYY`) right.

## Motion & Accessibility

- **Hover:** `150ms` opacity/color transitions; primary pills invert their circular arrow badge on hover.
- **Perspective drum:** `600ms cubic-bezier(0.22, 1, 0.36, 1)` rotation on the homepage with an explicit `Pause`/`Play` control.
- **Reduced motion:** All transitions and the perspective drum respect `prefers-reduced-motion: reduce`.
- **Focus:** `2px` Signal Cobalt (`#155ecc`) outline with `2px` offset on light (`#73a7f5` on dark).

## Standalone Exception: `/card`

`/card` remains intentionally separate from the bento layout: a full-black `#000000` stage centering the procedural TypeGPU holographic credential on pearl stock (`#e9e5f3`) with an isolated `#ffffff` QR tile and Card Violet (`#684cff`) focus ring.
