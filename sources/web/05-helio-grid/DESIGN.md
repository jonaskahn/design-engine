---
version: alpha
name: Helio Grid
description: Launch page and autonomy calculator for a home battery that is stacked in glazed courses until it clears sunrise.
settings:
  status: confirmed 2026-12-31
  targets: [web]
  market: en-US · suggested
  density: comfortable
  icon-set: Tabler Icons, outline 2 px, MIT — square, technical strokes beside a sturdy slab serif
  icons: essential
  range: distinct
  borders: strict
  text-direction: ltr
  breakpoints: [360, 640, 900, 1100, 1180]
  container: 1440px
colors:
  surface: "#F1F6EF"
  surface-raised: "#FBFDFA"
  field: "#FFFFFF"
  tint: "#E1EBDE"
  wall: "#CBDCC9"
  dado: "#A3BFA7"
  rail: "#7E9F87"
  floor: "#1C3228"
  on-surface: "#14231C"
  muted: "#43544B"
  border: "#6C8275"
  track: "#B9CABB"
  primary: "#0B5B45"
  primary-hover: "#084636"
  on-primary: "#FFFFFF"
  accent: "#6E1F2B"
  glaze-bottle: "#1E4D3B"
  glaze-bone: "#E9E3D3"
  sun: "#F5B82E"
  sun-pale: "#FCE7B0"
  night: "#1D2A3F"
  night-pale: "#D5DEE6"
  street: "#3C5F80"
  error: "#B3261E"
  error-pale: "#FBE6E3"
  focus: "#14231C"
typography:
  display:
    fontFamily: Besley
    fontSize: 100px
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: -0.022em
  heading:
    fontFamily: Besley
    fontSize: 46px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.01em
  title:
    fontFamily: Besley
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.3
  value:
    fontFamily: Besley
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.02em
  body:
    fontFamily: Libre Franklin
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: '"tnum" 1, "lnum" 1'
  label:
    fontFamily: Libre Franklin
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.4
  small:
    fontFamily: Libre Franklin
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 4px
  md: 8px
  group: 12px
  lg: 14px
spacing:
  xs: 4px
  sm: 8px
  sm-plus: 12px
  md: 16px
  md-plus: 20px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: 112px
icons:
  add: plus
  remove: minus
  expand: chevron-down
  selected: check
  error: alert-circle
  reaches-sunrise: sunrise
  goes-dark: moon
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 11px 22px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-outline:
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 11px 22px
    height: 48px
  field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 10px 16px
    height: 48px
  panel:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.lg}"
    padding: 24px
---

## Overview
Direction: The story pole

A mason marks the height of each course on a pole. Here the battery is the pole: every course carries the hour until which it keeps the house on, and sunrise is a line across the wall. The page is for homeowners who meet it once or twice and doubt one thing: will it last the night in my house? It feels like a painted stairwell with one heavy, glossy thing in it. Calm walls, one dark red object, plain words.

## Colors
Source: direction 1, built from the subject: switchgear and stairwell green for walls, oxblood faience for the product. Not taken from a brand.
Jobs: action `primary` · states `sun-pale` with the sunrise icon (reaches morning), `night` with the moon icon (goes dark first), `error` with the alert icon (forms) · kinds in charts and the house: `sun` solar, `accent` charge in the column, `night` house dark, `street` the street, each named in words · place: the column, in `accent`

- Only the column and its charge are oxblood. Buttons are never oxblood; the wall greens are the pale steps of the action green.
- The glaze is the customer's choice (oxblood, bottle green, bone). It recolors the column in every drawing. Charge in the chart stays `accent`.
- Yellow means sun or morning, nothing else.
- Limits: `muted` is 4.0:1 on `dado`: use `on-surface` there. `border` is 2.9:1 on `wall`: control edges only on `surface`, `tint` or white (3.4 to 4.1:1). `track` is 1.7:1 on `surface-raised`: the empty part of a slider, never the only sign. `sun` is 1.7:1 on `surface-raised` and 1.2:1 on `wall`: fills only, with an outline or a word, never text. `sun-pale` is a ground for `on-surface` (13.4:1). `accent` is 1.3:1 on `night`: the hour is written beside it. `rail` is 2.0:1 on `wall`: decoration.
- Light theme only: on this page light and dark mean day and night, so a dark theme would turn the message over.

Details: inline

## Typography
Besley (SIL OFL, Google Fonts), a Clarendon like the letters cast in tile on old stations, for headings, hours and amounts. Libre Franklin (SIL OFL) for everything that is read or pressed. Fallbacks: Clarendon, Rockwell, Georgia · Franklin Gothic, Helvetica Neue, Arial. Figures are tabular. The page headline is about twice the largest section heading; a section heading runs 30 to 46 px, the headline 50 to 100 px. Smallest text 12 px, only on the small drawing on a phone.

Details: inline

## Layout
Container 1440 px with 20 to 64 px gutters. First view: one wall in elevation, bands at fixed shares of its height (floor 6.67%, skirting to 11.6%, dado to 41.6%, rail to 42.9%), so the drawing, the text above the rail and the controls below it share one set of lines. Sections differ in ground (surface, wall, surface, tint, floor), not in rules between them.

| region | phone | tablet | desktop |
|---|---|---|---|
| navigation | Menu button, sheet under the bar | all items from 901 px | all items and Request a survey |
| first view | text, wall, reading strip | wall cropped at the door | whole wall |
| calculator | result first, circuits below, sticky reading while circuits are set | result first, two control columns | controls left, result right and sticky |
| house drawing | cropped to the house, labels in the tiles | whole | whole |

Details: inline

## Elevation & Depth
By tone: wall, surface, raised. Shadow only for things that lie over the page: open select, phone menu, sticky reading. In drawings light comes from the left and the shadow falls to the right.

Details: inline

## Shapes
Square and slightly eased, like tile: 3 to 5 px inside controls, 8 px on controls, 12 px on groups, 14 px on panels. No pills, no circles except the dial on the base.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| column (elevation, taken apart, standing, plan) | — | index.html `column()`, `drawHardware()` | built |
| button | — | index.html `.btn` | built |
| stepper | — | index.html `.stepper` | built |
| select | — | index.html `makeSelect()` | built |
| segmented choice | — | index.html `.seg` | built |
| switch | — | index.html `.circ` | built |
| slider | — | index.html `.range` | built |
| text field with error | — | index.html `.input` | built |
| checkbox | — | index.html `.check` | built |
| glaze choice | — | index.html `.glaze` | built |
| charge chart with hour slider and table | — | index.html `drawPlot()` | built |
| house in section | — | index.html `drawHouse()` | built |

All controls are 44 to 48 px high, 1.5 px outlined and 8 px round. Chosen is ink with white text in a segmented choice, wall green with a check in a list, action green on a switch or checkbox. The focus ring is 3 px ink with a 3 px gap. An open list has the same outline, radius and text size as its closed field.

## Motion
| token | value | use |
|---|---|---|
| fast | 100 ms | press, hover, switch |
| mid | 200 ms | a new course drops into place |
| slow | 300 ms | sky in the house drawing |
| ease | cubic-bezier(0.2, 0, 0, 1) | all |

The one own moment: an added course settles on the column from a short way above. With reduced motion everything changes at once. Nothing moves by itself.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| launch page with calculator, price and survey | — | index.html | built |

## Anti-slop ledger
**Signature:** the column with an hour on each course against the sunrise line; the glass in the back door shows dawn or night with it.

**Rejected defaults:**
- modern house at dusk with a glowing wall box: that it belongs in a home → the painted hall, the door and the column in it
- solar orange or eco green accent: that it is about the sun → yellow for sun and morning only
- "power through any outage" headline: what it does → "Stack it to morning."
- three benefit cards, stats band, testimonials, FAQ: what it is and what it costs → drawing set, calculator, house in section, bill
- gauge or donut for autonomy: whether it is enough → height against the sunrise line

**Conventions:**
- Job: show a homeowner until what hour their own house stays on · compared: the column's hours against sunrise · answers first: does it last until morning? · world: courses, story pole, stairwell dado, faience, breaker directory
- Tasks: see if it lasts the night; choose circuits and height; request a survey
- Posture: occasional · novice
- Use: once or twice, ten minutes, phone in the evening or laptop, often shared by link
- Skeleton: top navigation, one page with anchors, labels above fields, setup kept in the address and on the device
- Skin: the wall, the glaze, the drawings, the type
- Words: course, not module · column, not stack or tower · street, not grid, for the utility · goes dark, not fails · circuit, not load · survey: requested, not booked, until a day is agreed
- Numbers: every hour, height, weight and price comes from one model; never type one into the page. Course 4.8 kWh usable, 215 mm; base 380 mm; cap 40 mm; $4,900 base, $2,150 a course, $2,600 installation

**Open problems:**
- All product facts and prices are sample data · whole page · 2026-12-31
- One theme only: light and dark mean day and night in the drawings, so the visitor's own dark setting is not followed · whole page · 2027-01-01

**Deliberate exceptions:**
- `cream-terracotta`: #FBEBDC — glaze lettering and copper bars in the cell drawing, no cream page · brief · 2026-12-31
- `off-scale-spacing` — half steps (2, 6, 10, 14, 18 px) inside controls and drawing labels, where a full step breaks the 44 to 48 px height; groups and sections stay on the scale · brief · 2026-12-31

## Do's and Don'ts
- Do: let the column show the answer first and words second.
- Do: say what a change does, before and after, before it is pressed.
- Do: say plainly when the house goes dark, and offer the smaller column when it is enough.
- Don't: use one-sided lines, dividers or stripes; separate by tone and space.
- Don't: use oxblood for buttons, yellow for warnings, or red and green for good and bad.
- Don't: use native browser menus, checkboxes or sliders with their default look.
- Don't: add gauges, glow, glass, gradients on type, icon cards, countdowns or invented proof.
