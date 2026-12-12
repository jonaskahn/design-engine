---
version: alpha
name: Lockkeeper
description: Lock and passage scheduling console for a small inland-waterways authority; the passage chart is drawn as a lock-cycle chart beside a strip map of the flight with pound-level gauges.
colors:
  primary: "#1f5a43"
  ink: "#1d2321"
  ink-2: "#3a423e"
  muted: "#535c57"
  paper: "#f8f8f5"
  head: "#ebece7"
  canvas: "#dfe0db"
  line: "#bcc0b8"
  row: "#dcdfd8"
  selected: "#1f5a43"
  selected-tint: "#dbeadf"
  warn-fill: "#fbe9b9"
  warn-edge: "#b9810a"
  warn-ink: "#5a3b00"
  stop: "#a3261b"
  stop-tint: "#f7e1de"
typography:
  plate:
    fontFamily: Zilla Slab
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.2
  ui:
    fontFamily: Overpass
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  figure:
    fontFamily: Overpass Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.2
rounded:
  ctl: 3px
  panel: 4px
spacing:
  s-h: 2px
  s-1: 4px
  s-15: 6px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-5: 24px
components:
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ctl}"
    height: 32px
    padding: 12px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.ctl}"
    height: 36px
    padding: 12px
  panel:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.panel}"
---

## Overview

Library: demos/web-01-lockkeeper · Status: draft (round 3 gallery build) · Direction: The lock-cycle chart
Density: compact · Market: GB, en-GB, metric units, 24-hour clock · Icon set: Lucide strokes (ISC), 2px stroke, 16 px, status and direction only · Text direction: ltr

Lockkeeper is the duty planner's and lock keepers' console for the Wendle Navigation's Harrow Flight (14 locks). Sovereign, expert, hours at a time, keyboard and pointer. The first viewport is one composed screen: a 12-row passage chart where each boat is a staircase of lock cycles, a strip map on its left edge (lock symbol, name, pound gauge, queue), two attention tiles, and the assign panel. Details: brief.md.

## Colors

Source: the printed lock-keeper's logbook and the navigation's lock-plate enamel: warm bone paper, black-letter ink, one navigation-green for the selected state, amber for the low-pound warning, signal red for closures. Traced in brief.md. Light only; this is a daylight tool.

## Typography

Zilla Slab 700 for lock plates (L8) and panel titles, as on cast and enamelled lock plates; Overpass for UI (a highway-signage grotesque, open numerals, wide x-height); Overpass Mono for times, levels and dimensions so columns align. All OFL, saved in assets/fonts.

## Layout

Fixed 1440 x 900 console: 48 px beam bar, then a two-column grid (chart and list/log on the left, attention tiles and assign panel in a 340 px right rail). Chart rows 28 px, 4 px time scale of 3.3 px per minute. Below 1180 px the regions stack; the chart scrolls sideways inside its own region while the lock axis stays sticky.

## Elevation & Depth

Tone only. Canvas, panel paper, panel head one step off. No shadows, no blur.

## Shapes

3 px controls and chart blocks, 4 px panels. No pills.

## Components

| component | file | source | status |
|---|---|---|---|
| passage chart | build.mjs chartSvg | index.html | built, measured |
| strip-map axis | build.mjs axisRows | index.html | built, measured |
| attention tile | style.css .tile | index.html | built |
| passage list | build.mjs row | index.html | built |
| assign panel | build.mjs chamberSvg | index.html | built |

## Motion

None required for the render. Hover on rows and buttons changes tone in 100 ms; reduced motion changes nothing because nothing else moves.

## Screens

| screen | file | source | status |
|---|---|---|---|
| Console | index.html | build.mjs | built |

## Anti-slop ledger

**Signature:** the passage chart is a lock-cycle chart: one row per lock, each boat a staircase of 11-minute chamber cycles, with a strip map of the flight (lock symbol, plate number, pound-level gauge with the 100 mm and 130 mm limit ticks, 60-minute queue) fixed to its left edge.

**Rejected defaults:**
- Left sidebar plus table of boats (and its next default, a KPI-card row on top) → a timeline whose rows are the locks themselves.
- Blue or teal ops-dashboard accent (next default: emerald) → logbook bone paper with navigation green, amber and signal red used only for state.
- Map pins on a canal map (next default: a decorative route line) → a strip map reduced to lock symbols and gauges in the chart's own axis.
- Cream and terracotta paper look (wave 2) → cool bone paper and green-black ink, no serif display italic, serif only for plate numbers.
- Reflex fonts (Inter, Space Grotesk, Geist, Fraunces) → Overpass, Overpass Mono, Zilla Slab by role.
- Chart colours by series → direction shown by fill (solid up, outline down), not hue.

**Conventions:**
- Tasks: (1) see what is queued at each lock and when it clears; (2) assign or reorder a boat into a cycle; (3) respond to a closure or low-pound warning.
- Posture: sovereign, expert.
- Skeleton: top bar with context and publish action; list with sticky header, row selection, tabs as filters; primary action is one filled button per view; disabled action explains itself in text next to it.
- Skin: chart, strip map, plate numerals, chamber plan.

**Deliberate exceptions:**
- `tight-padding`: .tile — compact density, 12 px is the compact card floor · brief · 2026-12-12
- `small-text`: th — 12 px column headers and 12 px chart axis labels, compact minimum is 11 px, data text is 13 to 14 px · brief · 2026-12-12
- `tight-padding`: td — 28 px table rows at compact density, 4 px above and below 13 to 14 px text; the row height is the target · brief · 2026-12-12

## Do's and Don'ts

- Do: show state with a shape or word as well as colour (triangle flag, hatched band, dashed outline, held label).
- Do: derive chart, list, queue and log from one schedule model (build.mjs); numbers must agree across regions.
- Do: use mono figures for every time, level and dimension.
- Don't: add a KPI-card row, donut charts, or invented percentages.
- Don't: use map pins, boat photos, or avatars of crew.
- Don't: use one-sided stripes on tiles or rows; status is a full border, a tint and an icon.
- Don't: colour chart series by hue; up and down are fill and outline.
- Don't: reintroduce a left sidebar of identical icon-and-label rows.
- Don't: use gradients, glass, shadows, or emoji.
