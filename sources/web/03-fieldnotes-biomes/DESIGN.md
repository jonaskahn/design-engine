---
version: alpha
name: Fieldnotes Biomes
description: Editorial field journal for alpine ecology, where every claim, plot and specimen has a place on the slope.
settings:
  status: confirmed 2026-12-31
  targets: [web]
  market: global · suggested
  density: regular
  icon-set: Phosphor regular, MIT — even stroke and open corners sit well beside Commissioner
  icons: essential
  range: distinct
  borders: strict
  text-direction: ltr
  breakpoints: [760, 1000, 1240]
  viewports: [320, 360, 768, 1024, 1280, 1536, 1920]
  container: 1408px
colors:
  surface: "#F0F4F5"
  surface-dark: "#0D181D"
  surface-raised: "#FFFFFF"
  surface-raised-dark: "#182930"
  sky: "#C6DBE4"
  sky-dark: "#12222A"
  sky-deep: "#B3CDD8"
  sky-deep-dark: "#1C323C"
  sheet: "#EFF1EA"
  sheet-dark: "#D9DDD3"
  sheet-ink: "#22302F"
  on-surface: "#14242B"
  on-surface-dark: "#E6EEF0"
  muted: "#43555C"
  muted-dark: "#A6B8BE"
  border: "#63757D"
  border-dark: "#7E939B"
  primary: "#B00E4E"
  primary-dark: "#FF8DB4"
  primary-hover: "#8E0A3E"
  primary-hover-dark: "#FFB0CB"
  primary-pale: "#F8DEE8"
  primary-pale-dark: "#47202F"
  on-primary: "#FFFFFF"
  on-primary-dark: "#2B0413"
  kind-1: "#88B99D"
  kind-1-dark: "#2B5A46"
  kind-2: "#E7C552"
  kind-2-dark: "#6B5615"
  kind-3: "#B9A8C4"
  kind-3-dark: "#544663"
  kind-4: "#FAFDFE"
  kind-4-dark: "#3F5560"
  warning: "#7A4B00"
  warning-dark: "#EFC06A"
  error: "#A3201B"
  error-dark: "#FF9C93"
  focus: "#B00E4E"
  focus-dark: "#FF8DB4"
typography:
  display:
    fontFamily: Piazzolla
    fontSize: 68px
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: -0.012em
  title:
    fontFamily: Piazzolla
    fontSize: 44px
    fontWeight: 650
    lineHeight: 1.12
  heading:
    fontFamily: Piazzolla
    fontSize: 30px
    fontWeight: 650
    lineHeight: 1.12
  figure:
    fontFamily: Piazzolla
    fontSize: 46px
    fontWeight: 750
    lineHeight: 1
  reading:
    fontFamily: Piazzolla
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: Commissioner
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Commissioner
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.42
  label:
    fontFamily: Commissioner
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.35
rounded:
  sm: 3px
  md: 6px
spacing:
  s2: 2px
  s4: 4px
  s6: 6px
  s8: 8px
  s12: 12px
  s16: 16px
  s20: 20px
  s24: 24px
  s32: 32px
  s40: 40px
  s44: 44px
  s48: 48px
  s64: 64px
  s96: 96px
icons:
  search: "magnifying-glass"
  close: "x"
  open-list: "caret-down"
  chosen: "check"
  save: "bookmark-simple, filled when saved"
  back: "arrow-left"
  error: "warning-circle"
  menu: "list"
  display: "circle-half"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 8px 16px
    height: 44px
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 8px 16px
    height: 44px
  field:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 44px
  option-active:
    backgroundColor: "{colors.primary-pale}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 8px 12px 8px 8px
    height: 40px
---

## Overview
Direction: Where on the slope is this true?

The slope is the page. A section through the mountain fills the first view, the headline stands in its sky, and each plant is a line inside the rock from its lowest to its highest place. The reader is a researcher who doubts a sentence and wants its plot, its number and its sheet. Pictures and data are strong; controls are plain and all of one family.

Details: inline

## Colors
Source: direction 1, built for this subject. Four belts in the flat tints of a printed geological map, on the pale blue of thin air. The one strong hue is magenta, the tape the surveyors tie at the highest and lowest plant ("How we walked it"). So it marks the picked plant and the thing to press.
Jobs: action and the thing you picked = primary · kinds: kind-1 montane forest, kind-2 tussock grassland, kind-3 superpáramo, kind-4 nival ground, always with the belt's name or its place on the slope · states = warning, error, each with words · place = sky, on the bar, every page head and the footer.

- Magenta never decorates. It marks one plant, one row, one sheet, one action or the keyboard focus.
- Good and bad have no color here. A plant that gains ground is not good news by itself.
- Dark is drawn anew: the belts go deep, the names go light, the tube of the first survey turns dark. A sheet of paper stays pale in both.
- Text on a belt is on-surface in light and near white (#F3F7F8) in dark.
- Limits, light: `primary` is 3.1:1 on `kind-1` and `kind-3` and 4.1:1 on `kind-2`: on a belt only thick lines, never text; on `sky` 4.9:1, text too. `kind-1` to `kind-3` are 1.2 to 1.6:1 on `sky`: the dark ridge line divides them, not the tint. `kind-4` is 1.0:1 on white: always with an outline. `border` is 3.4:1 on `sky`: edges, never text. `sky` is 1.3:1 on `surface`: a ground, never a line. Dark: `primary-dark` is 3.3 to 4.0:1 on the belts: lines only.

Details: inline

## Typography
Piazzolla (SIL Open Font License) for headlines, reading text, figures and every Latin plant name, always italic. Its cut, faceted strokes stay sharp from 68 px down to a name set along a line. Commissioner (SIL Open Font License) for controls, tables and notes. Both load from Google Fonts. Fallbacks: Iowan Old Style, Georgia; Segoe UI, Helvetica Neue, Arial.

- A Latin name is set in Piazzolla italic everywhere, in a select, a table and on the slope too.
- Numbers in columns are tabular and end-aligned; large figures are proportional.
- Reading text runs to 66 characters. "Large" in Display lifts everything by 18.75%.

Details: inline

## Layout
Shell: one sticky bar, 64 px, with Journal, Transects, Specimens, Saved, then Search and Display. Every page starts with a sky-colored head. Content is at most 1408 px wide, the slope on the Journal runs from edge to edge.

| region | phone, up to 760 | tablet, up to 1000 | desktop |
|---|---|---|---|
| navigation | menu button, list under the bar | all items | all items |
| slope on the Journal | under the text, picked plant only | under the text, all plants | behind the text, fills the first view |
| plant panel in a monograph | above the text, and a sheet when a name is pressed | above the text | beside the text, stays in view; section list from 1240 |
| slope reader on Transects | under the diagram | under the diagram | at its side |
| archive | list, then the sheet as its own view | list, then the sheet | list and sheet side by side |

Details: inline

## Elevation & Depth
Tone first: sky, page, raised white. A shadow only on things that float above the page: open lists, the display panel, dialogs. Dark adds a 1 px ring to them.

Details: inline

## Shapes
3 px on controls and small pictures, 6 px on panels and dialogs. Round only for radio buttons and the slider's thumb. Herbarium sheets have square corners.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| slope | — | index.html, `slope()` | built |
| plant drawing | — | index.html, `PLANTS` | built |
| select | — | index.html, `sel()` | built |
| text field, search, textarea | — | index.html, `.inp` | built |
| checkbox, radio, segmented, slider | — | index.html, `.chk` `.rad` `.seg` | built |
| button, link button | — | index.html, `.btn` `.link` | built |
| plant name in text | — | index.html, `.sp` | built |
| range chart | — | index.html, `rangeFig()` | built |
| sheet card, sheet row, sheet panel | — | index.html, `sheetCard()` `drawList()` `drawDet()` | built |
| dialog, toast, display panel | — | index.html, `openDlg()` `toast()` | built |

- **Slope.** Belts are cut square to the surface, so a plant keeps its belt at any depth. Hollow tube = first survey, solid line = second survey, thick magenta = ground gained at the top. One plant stands on the surface at its new upper limit; the change stands beside it in figures.
- **Fields.** Every control is 44 px high on white with a 1 px border, and turns magenta when open or focused. An open list is white, 6 px round, with 40 px rows, a check on the chosen row, a pale magenta row under the pointer or arrow keys, and an optional number at the end.
- **Plant drawings** are made from the growth form (tussock, cushion, rosette, spike) and a seed, so two sheets of one plant differ. They stand in for photographs; replace them when real scans exist.

## Motion
| token | value | use |
|---|---|---|
| xs | 100 ms | hover and press color |
| sm | 150 ms | lists, display panel, toast |
| lg | 300 ms | the climb |
| ease | cubic-bezier(.2, 0, 0, 1) | all |

Signature moment: when a plant is picked, the ground it gained is drawn up the slope once. Nothing else moves by itself. Reduced motion: every change is instant.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Journal | — | `#/` | built |
| Monograph | — | `#/monograph/shrubs`, `cushion`, `fire`, `skirt` | built |
| Transects | — | `#/transects/yana`, `quil`, `sucu` | built |
| Specimens | — | `#/specimens` with `q`, `t`, `y`, `b`, `sort`, `sheet` | built |
| Saved | — | `#/saved` | built |

## Anti-slop ledger
**Signature:** the mountain as the index. Plant names run inside the rock along the ground where they grow, with then and now on one line.

**Rejected defaults:**
- cream paper with a clay or forest accent: nothing → thin-air blue and map tints, because the belts need them
- layered mountain silhouettes or contour lines as a backdrop: that this is about a mountain → a section that carries the data
- serif headline in Fraunces or Newsreader: that somebody edited this → Piazzolla, for its italic in the Latin names
- typewriter labels and monospace codes: nothing → plain sentences in the interface face
- three article cards: what the other articles found → rows that end in the finding's own number

**Conventions:**
- Job: check a claim about the slope against its plots and sheets, for alpine ecologists · compared: a plant's limits in the first survey against the second · answers first: how far did its upper limit move? · world: transect lines, iron pins, magenta tape, press sheets, determination slips
- Tasks: read a monograph and check its plants; compare two surveys at one height; find a sheet and cite or re-determine it
- Posture: occasional to weekly · expert
- Use: long reading at a desk, short look-ups on a phone in the field
- Skeleton: top navigation, list with detail, browser Back; nothing unusual
- Skin: the slope, the belts, the drawings, Latin names in italic
- Words: "sheet", not "record"; "plant" for a species in the interface; "survey", not "campaign"; "belt", not "zone"; "upper limit", not "max elevation"

**Open problems:**
- plant drawings are stand-ins, not scans · index.html, `PLANTS` · 2026-12-31

**Deliberate exceptions:**
- `cream-terracotta`: #F6F3EA + #C4581B — petal and bract colors inside two plant drawings, not interface colors · brief · 2026-12-31

## Do's and Don'ts
- Do: give every number its height, year and place.
- Do: show first survey and second survey together, and say what the difference is.
- Do: keep one magenta thing per region.
- Don't: use a belt color for anything but its belt.
- Don't: tint a change green or red.
- Don't: draw a line or stripe on one side of a box; use tone and space.
- Don't: use the browser's own closed or open select, checkbox or slider look.
- Don't: use cream paper, contour-line backgrounds, monospace labels, grain or tilted stamps.
