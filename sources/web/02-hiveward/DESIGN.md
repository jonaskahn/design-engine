---
version: alpha
name: Hiveward
description: Shows a beekeeping cooperative which of its 140 hives need a visit today, why, and whether the drive fits the day.
settings:
  status: confirmed 2027-01-01
  targets: [web]
  market: global · suggested
  density: regular
  icon-set: Material Symbols Sharp, weight 600, Apache 2.0 — square joins match the hive boxes
  icons: balanced
  range: distinct
  borders: strict
  text-direction: ltr
  breakpoints: [760, 1099, 1280]
  container: fluid
colors:
  surface: "#f3f7f4"
  surface-dark: "#121d19"
  surface-raised: "#ffffff"
  surface-raised-dark: "#1a2823"
  sunk: "#e3ebe6"
  sunk-dark: "#0c1512"
  on-surface: "#10261c"
  on-surface-dark: "#e6eeea"
  muted: "#4d6359"
  muted-dark: "#a3b8ae"
  border: "#73887e"
  border-dark: "#7d958a"
  line: "#c3d0c9"
  line-dark: "#31433b"
  primary: "#1d4ed0"
  primary-dark: "#9db8ff"
  on-primary: "#ffffff"
  on-primary-dark: "#0b1540"
  error: "#b3261e"
  error-dark: "#ff9c8f"
  focus: "#1d4ed0"
  sky: "#c9e2ec"
  sky-dark: "#101b26"
  field-far: "#2b6b53"
  field-far-dark: "#234d42"
  field-near: "#0f3a2a"
  field-near-dark: "#081c17"
  hive: "#f4f8f5"
  hive-dark: "#c9d8d0"
  road: "#26302c"
  road-dark: "#050a08"
  kind-1: "#ffd02e"
  kind-2: "#86e3f2"
  kind-3: "#ff9466"
  kind-4: "#c3a8ff"
  kind-5: "#cfd8d3"
  on-kind: "#14211b"
typography:
  display:
    fontFamily: Big Shoulders Stencil
    fontSize: 80px
    fontWeight: 900
    lineHeight: 0.84
  value:
    fontFamily: Big Shoulders Stencil
    fontSize: 50px
    fontWeight: 900
    lineHeight: 0.9
  heading:
    fontFamily: Barlow
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: Barlow
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.42
    fontFeature: tnum
  small:
    fontFamily: Barlow
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.42
rounded:
  sm: 2px
  md: 4px
spacing:
  hair: 2px
  xs: 4px
  tight: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  section: 24px
  xxl: 28px
icons:
  swarming: graphic_eq
  cold-brood: ac_unit
  hungry: arrow_downward
  full: arrow_upward
  silent: sensors_off
  expand: expand_more
  selected: check
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 44px
  select:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 40px
---

## Overview
Direction: "Out of line". An apiary is a row of white boxes in green grass. All 140 stand on nine ridges, always north to south; a hive that is off its usual steps out of its row, in the color of its reason. The further out, the further off.

Not picked: "The round" (a map first: where do I drive, does it fit) and "Since yesterday" (a list of changes, the familiar one). The round's question is answered by the road under the yards and the map in the Drive tab.

## Colors
Source: picked from the recommended bundle on 2027-01-01, built from the apiary itself: meadow, whitewashed boxes, hive paint, asphalt.
Jobs: action primary · states error · kinds kind-1 swarming (sound bars), kind-2 cold brood (snowflake), kind-3 hungry (arrow down), kind-4 full (arrow up), kind-5 silent (sensor off) · place the nine fields, in even steps from field-far to field-near.
Every kind has its icon and its word beside the color. On the road the primary takes its dark value in both themes. Hungry orange is 2.9:1 on the farthest field, 3:1 and more on the rest: the dark icon and the number beside the hive carry it.
Queen dots in a hive's facts use the beekeepers' year colors (2023 red, 2024 green, 2025 blue, 2026 white) with the color's name in words.

Details: inline

## Typography
Big Shoulders Stencil (OFL) because hive numbers are stencilled on the boxes: only for the name, the count, the spare time, the open hive's reading and stop numbers, never under 17 px. Barlow (OFL), drawn after road signs and number plates, for everything else, with tabular figures.

Details: inline

## Layout
Left: sky with the count, nine yards, the road. Right: a 408 px panel (384 under 1280) with Visits, Drive or one hive. Yard height is the window height divided by nine, 47 to 92 px, and every hive scales with it.

| region | phone | tablet | desktop |
|---|---|---|---|
| yards | small picture, whole yard opens its list | full width, each hive opens | full width, each hive opens |
| panel | under the road | under the road | docked right |
| table | hive, state, drive | all columns | all columns |
| on duty, theme | foot of the page | top bar | top bar |

Details: inline

## Elevation & Depth
Flat. Fields overlap like hills; panels differ by tone. Shadow only on an open list and a message.

Details: inline

## Shapes
4 px on controls and panels, 2 px inside them, like planed wood. Round only for stop numbers and queen dots.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| hive mark | — | index.html | built |
| select | — | index.html | built |
| checkbox | — | index.html | built |
| search field | — | index.html | built |
| sensor chart | — | index.html | built |
| drive road | — | index.html | built |
| message with Undo | — | index.html | built |

Every select is the same listbox: closed field, open list, tick on the chosen line, pale action tint on the line under the pointer or arrow key.
Hive mark: full color = on the drive; outline in the kind's color = needs a visit but is off the drive; colored roof = can wait; dashed = sends nothing.

## Motion
Operating screen, level 1. Hover 120 ms, lists and messages fade in over 150 ms with 6 px of travel, `cubic-bezier(.2,0,0,1)`. Reduced motion: no travel, no fade. Hives never move on their own.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Today | — | index.html#today | built |
| All hives | — | index.html#hives | built |
| Hive | — | index.html#hive-47 | built |
| Drive | — | index.html#drive | built |

## Anti-slop ledger
**Signature:** hives standing out of their row by how far they are from their usual, on nine fields.

**Rejected defaults:**
- honey yellow page and hexagons: nothing → the white boxes in the grass say beekeeping
- row of figure cards: how many need a visit → one large 11
- gauges per sensor: is it normal → a line in the band of its usual
- cream page with one rust accent: nothing → green fields, five kinds with a job

**Conventions:**
- Job: show the person on duty which hives to visit today and why · compared: each hive against its own usual, then the drive against the hour the van must be back · answers first: which hives, and why? · world: stacked boxes, stencilled numbers, hive paint, grass, a van
- Tasks: see which hives need a visit and why; plan the drive; check one hive's readings
- Posture: sovereign · intermediate
- Use: every morning, ten minutes, again when something changes `[suggested]`
- Skeleton: top navigation, main area and docked panel; each view has its address; changes apply at once with Undo; the drive is set by one button
- Skin: the fields, the hive mark, stencil numbers, the road
- Words: "yard", not "apiary" or "location"; "drive", not "route"; "visit", not "alert"; "in line", not "OK"; "silent", not "offline"

**Deliberate exceptions:**
- `UX-H12`: custom listbox for selects — the open list must match the app in every browser; full keyboard and screen reader roles kept · user · 2027-01-01

## Do's and Don'ts
- Do: keep the yards in the same order every day.
- Do: give every reading its usual range.
- Don't: use a kind's color for anything but its reason.
- Don't: show a silent hive as a healthy one, or as 0.
- Don't: use stencil type for running text or values in lists.
- Don't: add one-sided stripes, honeycomb patterns, gauges or figure cards.
