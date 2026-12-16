---
version: alpha
name: Meridian Dispatch
description: Maritime freight dispatch console for port operators monitoring vessel arrivals, berth allocation timelines, and container manifest clearance.
settings:
  status: confirmed 2026-12-16
  targets: [web]
  market: global
  density: compact
  icon-set: Tabler, 1.75px stroke outline, MIT — technical maritime telemetry clarity
  icons: balanced
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: [640, 1024, 1280]
  container: 1440px
colors:
  primary: "#0B5CAD"
  secondary: "#52606D"
  neutral: "#F5F7F9"
  surface: "#FFFFFF"
  on-surface: "#141A21"
  accent: "#0B5CAD"
  warning: "#9A5B13"
  success: "#157347"
  error: "#B42318"
  hairline: "#D8E0E8"
typography:
  display:
    fontFamily: Public Sans
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  body:
    fontFamily: Public Sans
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
  mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.35
    fontFeature: tnum
rounded:
  sm: 3px
  md: 4px
  lg: 6px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 12px
  2xl: 16px
  3xl: 20px
  4xl: 24px
icons:
  search: "search"
  anchor: "anchor"
  clock: "clock"
  check: "circle-check"
  alert: "alert-triangle"
  ship: "ship"
  crane: "crane"
  clipboard: "clipboard-list"
  filter: "filter"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 8px 12px
  inspector-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
---

## Overview
Direction: Meridian Operational Slate

A sovereign maritime dispatch workspace built for port duty officers and berth planners at Europort Sector. The interface favors high-density scannability, tabular precision, and immediate visual correlation between berth schedule slots, arrival manifest rows, and customs hold resolution.

## Colors
Source: brief specification · confirmed 2026-12-16
Light-first operational paper (`#F5F7F9`) grounds recessed workspace gutters so crisp white (`#FFFFFF`) panels and the 24-hour berth timeline stand out cleanly without drop-shadow clutter. Status colors (`#0B5CAD` berthed/active, `#9A5B13` anchored/pending, `#157347` cleared, `#B42318` hold) always appear paired with an explicit text label and Tabler icon.

Details: inline

## Typography
`Public Sans` carries operational headings, labels, and manifest copy at compact density (`13px` body, `1.4` line-height). `JetBrains Mono` renders IMO numbers, UTC timestamps, berth codes, and TEU counts with `font-variant-numeric: tabular-nums` so columns align vertically.

Details: inline

## Layout
A top operational header bar (`56px` min-height) anchors port identity, live UTC clock, search input with visible label, and status filters. Below, a 3-pane desktop layout (`232px` left port-zone rail, fluid center berth Gantt timeline + arrival manifest table, `360px` right vessel telemetry and customs clearance inspector) collapses cleanly at `1024px` and `640px` without horizontal page overflow.

Details: inline

## Elevation & Depth
Surfaces separate by tonal background steps (`#F5F7F9` canvas, `#EDF1F5` recessed controls, `#FFFFFF` active panels) and full 4-sided `1px solid #D8E0E8` hairlines. Horizontal and vertical panel splits use `<div class="sep" role="separator">` elements rather than one-sided CSS borders.

Details: inline

## Shapes
Restrained technical radii (`3px` on status chips and Gantt bars, `4px` on buttons and inputs, `6px` on primary workspace cards) reflect maritime telemetry instrumentation.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| operational-header | — | index.html | built |
| port-zone-rail | — | index.html | built |
| berth-gantt-timeline | — | index.html | built |
| manifest-table | — | index.html | built |
| customs-inspector | — | index.html | built |

All interactive controls are native `<button type="button">`, `<input>`, or `<select>` elements with visible labels, `>= 24px` target sizing (`>= 32px` standard, `44px` on coarse pointers), and high-contrast `:focus-visible` outlines.

## Motion
| token | value | usage |
|---|---|---|
| duration-fast | 120ms | button hover, row selection highlight |
| duration-base | 180ms | inspector content swap, filter transitions |
| easing | cubic-bezier(0.2, 0, 0, 1) | crisp operational settle |

Under `prefers-reduced-motion: reduce`, transitions collapse to `0ms`.

## Screens
| screen | file | source | status |
|---|---|---|---|
| Dispatch Console | — | index.html | built |

## Anti-slop ledger
**Signature:** Correlated 24-hour SVG/button berth Gantt schedule coupled directly to manifest table selection and live customs hold resolution.

**Rejected defaults:**
- KPI summary card row with fake percentage arrows (and next default: sparkline tiles) → Left port-zone rail with real live berth/queue counts
- Dark neon cyber-ops dashboard (and next default: glassmorphic cards with backdrop-blur) → Light slate-paper operational console with crisp 4-sided hairlines
- Decorative one-sided borders and `tr onclick` handlers → Structural table dividers only on `tr`/`td`/`th`, `<div class="sep">` separators, and real `<button type="button">` controls

**Conventions:**
- Tasks: Monitor 24h berth allocations; triage arrival manifest holds; clear or flag customs checklists.
- Posture: Sovereign · expert port dispatch operator
- Skeleton: Top operational bar + left zone rail + center timeline/table + right docked inspector; desktop-first responsive down to 320px.
- Skin: Tabular maritime telemetry, live UTC clock, status icon+label badges.

**Deliberate exceptions:**
- None required.

## Do's and Don'ts
- Do: Keep every vessel bar, table selector, and zone filter as a real `<button type="button">` with clear focus rings.
- Do: Pair every status color (`#0B5CAD`, `#9A5B13`, `#157347`, `#B42318`) with an icon and explicit text status.
- Don't: Add one-sided CSS borders (`border-top`, `border-bottom`, `border-left`, `border-right`) outside `tr`/`td`/`th` table cells.
- Don't: Put `opacity: 0` at rest, `backdrop-filter: blur`, emojis, or invented KPI percentage arrows.
