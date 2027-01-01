---
version: alpha
name: Saltmarsh Keep
description: Interface of a PC and console game in which five walls are held against a rising tide, all drawn on one true scale.
settings:
  status: confirmed 2027-01-01
  library: docs/designs/
  targets: [pc, console]
  look: custom
  look-source: user
  market: global · suggested
  density: regular
  icon-set: own game glyphs, filled, 34 px grid, original — the game draws everything, input glyphs included
  icons: balanced
  range: bold
  borders: structural
  text-direction: ltr
  container: 1920px
colors:
  surface: "#f4f8f3"
  surface-raised: "#dde8e3"
  on-surface: "#12211f"
  muted: "#45595a"
  border: "#6d8583"
  primary: "#ffd91a"
  on-primary: "#12211f"
  success: "#17604a"
  error: "#bf2617"
  on-error: "#fff6f2"
  hearth: "#f08a24"
  focus: "#ffd91a"
  sea: "#1c5d5b"
  sea-far: "#3d8580"
  foam: "#cfe9dc"
  sky: "#7fb0c4"
  lavender: "#a78fd0"
  lavender-deep: "#5a4788"
  mud: "#3b3148"
  slate: "#47566f"
typography:
  display:
    fontFamily: Alfa Slab One
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1
  heading:
    fontFamily: Alfa Slab One
    fontSize: 46px
    fontWeight: 400
    lineHeight: 1
  subtitle:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.28
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.25
rounded:
  sm: 4px
  md: 6px
spacing:
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
icons:
  short: "drop"
  clear: "tick"
  stone: "three blocks"
  timber: "three planks"
  clay: "sack"
  hands: "figure"
  hearth: "flame"
components:
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 12px 22px
    height: 64px
  button-focused:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  tag-short:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    rounded: "{rounded.md}"
    padding: 8px 16px
  select:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 9px 18px
---

## Overview
Direction: "The gauge board"

The whole screen is a tide gauge. One metre is 100 px, for the painted staff at the left, the water, every wall and every piece in the build menu. The forecast high water runs across the fort as one dashed line, so a wall that is too low is seen to be too low before a number is read. Daylight, bold cut shapes, ink joints: a marsh in flower, not a dark war room.

## Colors
Source: built from the subject. Sea lavender in flower gives the land, limewashed stone the fort, marsh water the sea, enamelled gauge boards the plates, oilskins and sea marks the yellow.

Jobs: action and focus `primary` · states `error` (wall too low, hearth out), `success` (wall holds) · alive `hearth` (lit windows, flames) · place the water, `sea`. Lavender belongs to the world and never marks a control.

- `border` is for lines only, never text.
- `hearth` is never text. The report screen uses the darker `#d9660f` for large flames on a light board.
- High contrast setting: boards go to `#ffffff` with a 4 px ink edge, `muted` becomes ink, `error` `#8f1508`, `success` `#0a4634`.
- One theme. The scene is the light source, so there is no light or dark switch.

Details: inline

## Typography
Alfa Slab One (SIL Open Font License) for figures, wall names and titles: the heavy painted numerals of a gauge board. Atkinson Hyperlegible Next (SIL Open Font License) for everything that is read, because it keeps letters apart at sofa distance. Fallbacks: Rockwell, Roboto Slab; Verdana.

Nothing is under 28 px at the default. Text size goes 100, 125, 150 and 200%; the largest figures are already past the 200% floor and stop at 84 px. At 150% and up, tags drop words that a sign already says, and cards drop their picture.

Details: inline

## Layout
Fixed 1920 × 1080 stage, scaled to the window. Height in metres to pixels: `y = 940 − 100 × m`. Staff at x 34 to 158, five walls of 268 px from x 430. Plates sit on the thing they describe: high water on its line, now at the waterline, each gap on its wall. Stores top right. Prompts and subtitles use the calm water under the fort. Boards open at the left, so Bell Wall and Marsh Wall stay in view behind settings.

Details: inline

## Elevation & Depth
Flat layers, like a paper theatre: sky, marsh, far water, houses, walls, near water, staff. Boards have no shadow. Only an open select list has one.

Details: inline

## Shapes
6 px corners on boards and controls, 4 px inside a list. Controller buttons are round, keyboard keys square.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| wall tag | — | index.html | built |
| tide staff and high water line | — | index.html | built |
| stores bar | — | index.html | built |
| prompt button with input glyph | — | index.html | built |
| build card | — | index.html | built |
| subtitle plate | — | index.html | built |
| menu item | — | index.html | built |
| tabs | — | index.html | built |
| select and its list | — | index.html | built |
| switch | — | index.html | built |
| slider | — | index.html | built |
| button binding | — | index.html | built |

- **Focus** is a yellow plate and a 5 px ink ring, always both. Selected is ink with light text. Unavailable is an empty outline with its reason in words.
- **Slider** is the tide staff laid down: water fills it, ticks every 10%. **Switch** is a sluice board that slides, with On or Off beside it. **Select** opens a list in the same board, with a tick on the chosen row.
- **Glyphs** follow the last device used. Setting: follow my device, keyboard, controller letters, controller positions.

## Motion
| token | value | use |
|---|---|---|
| fast | 150 ms, cubic-bezier(.2,0,0,1) | button color |
| swell | 9 s near, 14 s far, linear | water surface |
| smoke | 5 s, ease-in-out | a lit hearth |

Playing: immersive, level 2; menus: operating, level 1. The signature movement is the water itself climbing the staff. Reduced motion, or the setting "Keep water and smoke still", stops swell and smoke; the level still rises, because it is information.

| moment | trigger | pattern | reduced motion |
|---|---|---|---|
| tide rises | time | waterline and staff climb together | same |
| choose a piece | left or right | its true height appears on the wall | same |
| wall overtopped | water above the top | streaks on the wall, window dark, smoke gone, tag and subtitle | same |
| open a board | press | instant | same |

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| In play | — | index.html | built |
| Build menu | — | index.html | built |
| Pause | — | index.html | built |
| What was said | — | index.html | built |
| Settings: subtitles, display, sound, controls | — | index.html | built |
| After high water, held and lost | — | index.html | built |
| Title and new fort question | — | index.html | built |

## Anti-slop ledger
**Signature:** the gap between a wall's top and the high water line, drawn at true scale on the wall and closed by the piece you place. In motion: the water climbing toward that line.

**Rejected defaults:**
- health bar: how the fort is doing → lit windows and smoke over each yard
- minimap: where trouble is → all five walls are always in view
- dark panel with a glowing edge: nothing → light plates on a daylight scene
- round build wheel: the cost and the height side by side → a row of pieces drawn at wall scale
- parchment and blackletter: that it is an old fort → the stone, roofs and bell tower

**Conventions:**
- Job: keep five hearths lit through the next high water, for one player · compared: each wall's top against the forecast high water · answers first: which wall is too low, and by how much? · world: tide staffs, sluice boards, clay sacks, sea lavender
- Tasks: see the short wall; raise it in time; pause or adjust
- Posture: immersive · intermediate
- Use: evenings, from a sofa or a desk, can pause at any time
- Skeleton: confirm and back as on every controller, vertical menus loop, back lands on the item it came from, settings apply at once and can be undone
- Skin: the scene, the staff, the numerals, the controls
- Words: high water, not flood level; short, not deficit; hearth, not life; take back, not cancel; stores, not resources

**Open problems:**
- The preview keeps its save and settings only while the page is open.
- Text and subtitles both at 200% cover part of the walls while somebody speaks in the build menu.

**Deliberate exceptions:**
- `tight-leading`: 1.15 to 1.28 — short labels and two-line subtitles at 28 px and up, no running text · brief · 2027-01-01
- `off-scale-spacing`: 6 to 22 px steps between the tokens — plates are fitted by eye to the 100 px metre and the 268 px wall, not to a page grid · brief · 2027-01-01
- `tight-padding`: .card 14px 16px — five pieces stay in one row under the fort · brief · 2027-01-01

## Do's and Don'ts
- Do: draw every new piece, wall and mark at 100 px to the metre.
- Do: say the gap in metres and in a word beside the color.
- Do: put a reason in words on anything that can't be built.
- Don't: use yellow for anything but the action and the focus.
- Don't: cover the high water line with a menu in play.
- Don't: show a keyboard glyph while a controller is in use.
- Don't: use thick frames with hard shadows, glass, glow or a dark panel by reflex.
- Don't: add a meter for something the scene already shows.
