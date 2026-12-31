---
version: alpha
name: Meridian Dispatch
description: A quay plan, arrivals list and manifest desk for the people who give ships their berths.
settings:
  status: confirmed 2026-12-31
  library: docs/designs/
  targets: [web]
  market: global · suggested
  density: compact
  icon-set: Tabler outline, MIT — 2 px square-shouldered strokes sit well beside Archivo at 13 to 14 px
  icons: balanced
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: [360, 380, 640, 900, 1100, 1240, 1420]
  viewports: [320, 360, 768, 1024, 1280, 1440, 1920]
  container: fluid
colors:
  surface: "#f1f6f8"
  surface-raised: "#ffffff"
  surface-sunk: "#e6eef1"
  on-surface: "#10262e"
  muted: "#47606a"
  border: "#c8d7dd"
  border-strong: "#6d8691"
  primary: "#a1186b"
  primary-press: "#7f0f53"
  on-primary: "#ffffff"
  primary-pale: "#fbe4f1"
  selected: "#d7eaf1"
  success: "#1a6b3b"
  success-pale: "#dbf0e1"
  warning: "#7d5200"
  warning-pale: "#faebc6"
  error: "#bd3506"
  on-error: "#ffffff"
  error-pale: "#fde6db"
  info: "#47606a"
  focus: "#a1186b"
  water: "#b9dbe6"
  water-deep: "#8fc1d1"
  water-line: "#a3ccd9"
  on-water: "#10363f"
  quay: "#d5dcdc"
  hull: "#123f4d"
  on-hull: "#ffffff"
  bay: "#e2b04a"
  ship-planned: "#ffffff"
  surface-dark: "#0c171c"
  surface-raised-dark: "#15252c"
  surface-sunk-dark: "#0f1d23"
  on-surface-dark: "#e4eef1"
  muted-dark: "#a3b8c0"
  border-dark: "#2b434d"
  border-strong-dark: "#76909a"
  primary-dark: "#f08cc6"
  primary-press-dark: "#f7b3da"
  on-primary-dark: "#3a0626"
  primary-pale-dark: "#46203a"
  selected-dark: "#1d3d49"
  success-dark: "#82d49e"
  success-pale-dark: "#173625"
  warning-dark: "#f0c25f"
  warning-pale-dark: "#3e3215"
  error-dark: "#ff9d78"
  on-error-dark: "#3a1000"
  error-pale-dark: "#46231a"
  info-dark: "#a3b8c0"
  focus-dark: "#f08cc6"
  water-dark: "#103642"
  water-deep-dark: "#1d5263"
  water-line-dark: "#1b4856"
  on-water-dark: "#cfe6ed"
  quay-dark: "#2b383d"
  hull-dark: "#a5d3e0"
  on-hull-dark: "#0a222a"
  bay-dark: "#8a5a0c"
  ship-planned-dark: "#22424e"
typography:
  display:
    fontFamily: Archivo
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.01em
    fontVariation: "'wdth' 112"
  title:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 650
    lineHeight: 1.3
    fontVariation: "'wdth' 110"
  ship-name:
    fontFamily: Archivo
    fontSize: 12px
    fontWeight: 650
    lineHeight: 1.4
    letterSpacing: 0.01em
    fontVariation: "'wdth' 125"
  heading:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 650
    lineHeight: 1.35
  body:
    fontFamily: Archivo
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
  small:
    fontFamily: Archivo
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.25
  smallest:
    fontFamily: Archivo
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.27
rounded:
  sm: 4px
  md: 8px
spacing:
  hair: 2px
  xs: 4px
  snug: 6px
  sm: 8px
  close: 10px
  md: 12px
  lg: 16px
  xl: 24px
  room: 32px
icons:
  search: "search"
  close: "x"
  expand: "chevron-down"
  selected: "check"
  fits: "circle-check"
  problem: "alert-triangle"
  time: "clock"
  held: "lock"
  refresh: "refresh"
  theme: "sun"
  quay-plan: "layout-board"
  arrivals: "ship"
  manifests: "clipboard-check"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 8px 16px
    height: 40px
  button-primary-hover:
    backgroundColor: "{colors.primary-press}"
    textColor: "{colors.on-primary}"
  button:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 6px 12px
    height: 34px
  field:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 6px 12px
    height: 34px
  select:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 6px 12px
    height: 34px
  list-open:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 4px
  ship-in-port:
    backgroundColor: "{colors.hull}"
    textColor: "{colors.on-hull}"
    rounded: "{rounded.sm}"
  ship-planned:
    backgroundColor: "{colors.ship-planned}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
  ship-proposed:
    backgroundColor: "{colors.primary-pale}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
  overlap:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
---

## Overview
Direction: The ship behind the ship

A late ship is rarely the problem; the ship behind it is. The main screen is the quay itself, drawn to scale: metres run left to right, time runs down from now. Ships in port lie at the quay seen from above, and the ships that follow stand underneath them. A clash is a red block with its length written on it, and the free place beside it is easy to see. For berth planners who work with it all shift. It should feel exact and calm, with one thing at a time asking for a decision. All ships, ports, companies and figures in the demo are invented.

Details: inline

## Colors
Source: derived from printed sea charts for this product, direction bundle 1; the recommended option was taken as agreed in advance.
Jobs: action primary, also the outline of a proposal · states error (does not fit, held), warning (waiting for papers, no positions), success (fits) · kinds none: in port, planned and proposed differ by fill and outline · place water, the ground of the plan, with its pale step for the selected item

Sea charts use magenta for what is not physically there: routes, limits, places where a pilot boards. So magenta is what a planner proposes and presses. Red-orange is only ever a problem. Ships in port are the solid dark hull; planned ones are white. The bay yellow appears only on the hull picture, for containers still on board. `tide-ok` marks the hours with enough water, and the legend names it.

Limits, light theme: `border` is 1.5:1 on `surface-raised` and `water-line` 1.2:1 on `water`: lines only, never the edge of a control. `border-strong` is 3.8:1 on `surface-raised` and 2.6:1 on `water`: an edge, never text; on water always beside a name. `ship-planned` is 1.5:1 on `water`: its outline and its name carry it. `error` is 3.9:1 on `water`: blocks and large text only, small text stands on white (5.7:1). `muted` is 4.6:1 on `water` and 4.8:1 on `quay`: text, but never fainter. `bay` is 2.0:1 on white: only on `hull` (5.7:1).

Dark theme: its own ramp. Water turns deep, hulls turn pale so that "in port" stays the strongest shape, magenta turns to pink with dark text. It follows the device, with a menu to override.

Details: inline

## Typography
Archivo (SIL OFL, Google Fonts), one variable family used by width. Ship names are set wide and in capitals, as they are painted on a bow to be read from the pilot boat; on narrow blocks they drop to normal or narrow width, and wrap to a second line before anything else gives way. The value to decide on is 34 px. Everything else is 13 px with tabular figures; 12 and 11 px only for labels on the plan and in table heads. Fallback: Helvetica Neue, Arial.

Details: inline

## Layout
Top bar with product, three sections, search, theme and sample data. One screen per section. Spacing 4, 8, 12, 16, 24, with 2, 6 and 10 inside controls and rows. Density compact.

The plan fills the window height: one hour is (window − 234 px) ÷ hours shown, never under 13 px. North quay 820 m and south quay 600 m share one time axis with the tide beside it.

### Responsive
| region | phone, under 640 | tablet, to 900 | small desktop, to 1240 | desktop |
|---|---|---|---|---|
| navigation | bottom bar with labels | bottom bar with labels | top bar | top bar |
| plan | one quay at a time, no tide column | one quay at a time | one quay at a time | both quays |
| order of the plan | problem, plan, options | problem, plan, options | plan with panel | plan with panel, 372 px |
| arrivals | cards | table | table without port and water | full table |
| ship list in Manifests | select | select | select | list with bars |
| box detail | full-screen sheet | full-screen sheet | docked, 340 px | docked, 360 px |
| search | behind its icon | behind its icon | in the bar | in the bar |

Details: inline

## Elevation & Depth
Surfaces separate by tone: page, raised panel, water, quay. Shadow only on things that float: open lists, the message, the bottom bar.

Details: inline

## Shapes
4 px on controls, ships and rows. 8 px on panels, lists and the message. Round only for the radio button and the count in the navigation.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| button, icon button | — | index.html `.btn` | built |
| text field, time field with steps | — | index.html `.field`, `.step` | built |
| select | — | index.html `sel()` | built |
| checkbox, radio, option card | — | index.html `input`, `.o` | built |
| menu | — | index.html `.menu .pop` | built |
| search with results | — | index.html `findHTML()` | built |
| ship block, proposal, overlap | — | index.html `.blk`, `.ghost`, `.over` | built |
| hull seen from above | — | index.html `hull()` | built |
| tide column | — | index.html `axisHTML()` | built |
| arrival track | — | index.html `trackHTML()` | built |
| divided bar with tabs | — | index.html `splitHTML()`, `.tabs` | built |
| message with undo | — | index.html `#toast` | built |

- Fields, selects and buttons share one height, edge, radius and text size. An open list is the same box one step larger in radius; the chosen row has a magenta check and bold text, the row under the pointer or keyboard has the pale water tone.
- Ship block: the name comes first and is never cut or shortened with dots. The lines under it (time, "planned", papers) show only where a whole line fits; a line with no room, or one that the overlap would cover, is left out. The full text is always in the tooltip and, for the selected call, in the panel.
- One select for all: a button with a list (combobox and listbox roles), arrow keys, Home, End, typing, Esc.
- A change is always shown before it counts: "Planned" above "New", and the proposal on the plan. After it, a message with Undo for 10 seconds, and a line in the ship's or box's history.
- A slot that can't work says why under the button. A slot that only makes another ship late can be booked, and the button says "anyway".

Details: inline

## Motion
Operating screen, high repetition, level 1.

| moment | trigger | pattern | token | reduced motion |
|---|---|---|---|---|
| proposal changes | option or time picked | outline moves to the new place | 200 ms, cubic-bezier(.2,0,0,1) | jumps |
| ship is dragged | pointer | outline follows, snaps to berth and 10 min | none | same |
| list or menu opens | press | 6 px up into place | 120 ms | appears |
| message | after a decision | 6 px up into place | 150 ms | appears |
| hover | pointer | background only | 120 ms | same |

New positions never animate.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Quay plan | — | index.html `#plan/<call>` | built |
| Arrivals | — | index.html `#arrivals?show=&berth=&only=&q=` | built |
| Manifests | — | index.html `#manifests/<call>/<box>` | built |

## Anti-slop ledger
**Signature:** the quay drawn to scale with time running down from it: hull above, next ship below, the overlap as a red block that carries its own length.

**Rejected defaults:**
- dark navy control room: nothing → dark is an equal second theme that follows the device
- row of figure cards: how many calls need work → the list of calls that don't fit, each with its length
- one row per berth with coloured bars: which ship lies where → the quay in metres, time downwards, ships at true length
- world map with ship dots: whether a ship comes in time → arrival against slot on one time line
- IBM Plex Sans: nothing → Archivo, because ship names are painted wide
- teal or orange accent: what can be pressed → chart magenta, for proposals and presses only

**Conventions:**
- Job: find the ship that no longer fits its berth and give it a slot that works, for berth planners · compared: the time and water a ship needs against what its berth has left · answers first: which call doesn't fit, and by how much? · world: quay metres, tide, hulls, chart overprint
- Tasks: settle a clash · follow arrivals against their slots · clear stopped containers before the first lift
- Posture: sovereign, expert
- Use: all day and night, interrupted by radio and phone, handed over at shift change; keyboard for the box list (R, H, A), last state kept
- Skeleton: top navigation (bottom bar up to 900 px), list with detail, panel on the right, browser Back and an address for every view, single decisions apply at once with Undo
- Skin: the plan, the hulls, the tide, the ship names
- Words: "call", not "visit"; "slot", not "window"; "box" in running text, "container" in heads and search; "doesn't fit", not "conflict"; "hold" and "release", not "reject" and "approve"

**Open problems:**
- none recorded · 2026-12-31

**Deliberate exceptions:**
- `off-scale-breakpoint`: 44 — false positive, a touch target size inside a pointer query · platform · 2026-12-31
- `icon-missing`: search input — false positive, the search icon is written by the I() helper · platform · 2026-12-31
- `off-scale-spacing`: 34px — the clear button inside a search field needs it · brief · 2027-01-01
- `off-scale-spacing`: 48px — an empty list keeps some height · brief · 2027-01-01
- `off-scale-spacing`: 84px — the page ends above the fixed bottom bar · platform · 2027-01-01

## Do's and Don'ts
- Do: keep ships and quay to scale; say every length of time in hours and minutes; put the reason beside a blocked action.
- Do: use magenta for what can be pressed or is proposed, and for nothing else.
- Don't: figure cards, donut charts, a map as decoration, a colour per ship type, one-sided stripes, shadows on panels, wide type in running text, native pop-up lists, motion on new data, red-orange for anything that is not a problem.
