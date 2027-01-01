---
version: alpha
name: Lantern Ferry
description: A calm phone game in landscape. Bring two lanterns into line and carry twelve sleeping passengers across the water.
settings:
  status: confirmed 2027-01-01
  targets: [ios, android]
  look: custom
  look-source: user
  market: global · suggested
  density: comfortable
  icon-set: own set of six drawn glyphs on a 24 px grid, 2.6 px round stroke — the game draws everything, art included
  icons: essential
  range: bold
  borders: structural
  text-direction: ltr
  container: 874px
colors:
  surface: "#0A2830"
  surface-raised: "#143E47"
  surface-raised-hover: "#1C4E58"
  on-surface: "#EEF3DA"
  muted: "#A9C7BC"
  border: "#6A9A98"
  primary: "#F5E27A"
  primary-hover: "#FFF0A0"
  on-primary: "#0A2830"
  selected: "#BFE3CB"
  error: "#FFB59E"
  focus: "#EEF3DA"
  front-lantern: "#F0592B"
  rear-lantern: "#FFF6CF"
  awake: "#FFB02E"
  chart-water: "#0F424B"
  chart-wave: "#1B5A60"
  hull-paint: "#1F6468"
  land: "#86BC96"
  land-high: "#4E9487"
  curtain: "#5C8583"
typography:
  display:
    fontFamily: Krona One
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.25
  button:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.35
rounded:
  md: 14px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
icons:
  back: "own/back"
  pause: "own/pause"
  left: "own/left"
  right: "own/right"
  locked: "own/lock"
  error: "own/warn"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 8px
  button:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 8px
---

## Overview
Direction: "The two lights in line"

Real harbors mark a safe channel with two lights, a low one in front and a high one behind. When one stands above the other, you are on the line. The game is that one act. The world is a northern summer night that never gets fully dark: flat bands of sky, water in broken strokes, dark shapes against a bright horizon.

## Colors
Source: built for this game from harbor lights, a white painted ferry and the late summer horizon; picked as Recommended on 2027-01-01.
Jobs: action `primary` · chosen setting `selected` · error `error`, with icon and words · kinds `front-lantern` (square, roofed) and `rear-lantern` (round, tall) · `awake` only for the window of a passenger who is up, always with a head drawn in it.

Dark only: the game is a night. Four hours of the night recolor sky and water (top of the sky to horizon; water from horizon down):

| hour | sky | water |
|---|---|---|
| rose | #1B2F4A #34506A #7C7F92 #D79A8A #F6CF9A | #7A7484 #3F5570 #24415A #152D43 |
| simmer | #0B3540 #135058 #2E7C78 #86BC96 #EEE79E | #3E8F86 #1F6468 #124850 #0B323B |
| midnight | #0A2531 #0D333F #15505A #2B7573 #7DB08F | #1B5A60 #134650 #0D3540 #092730 |
| dawn | #20455A #4A7C8C #92B7AE #F0CDB0 #FBE9B8 | #7FA9A5 #43757F #275564 #173C4C |

Text never stands straight on the sky in play: it has a solid `surface` plate, so contrast is the same in every hour.

Details: inline

## Typography
Krona One, wide like a name painted on a stern, for the product name, screen titles and crossing names only. Atkinson Hyperlegible Next for everything read or pressed, made to keep letters apart in poor light. Both SIL Open Font License. Sizes are in rem: the text size setting goes 100, 125, 150, 200%.

Details: inline

## Layout
Fixed stage of 874 × 402, scaled to fit. 64 px clear at both short ends (notch), 20 px at the bottom. In play the center belongs to the lanterns and the ferry; thumbs get the two lower corners. Pause, landing and settings are a 704 px panel from the left; the scene moves so that ferry and lanterns stay visible at the right.

From 150% text, in-play labels shorten ("2 of 4", "11 asleep"); panels scroll.

Details: inline

## Elevation & Depth
Flat color only. Layers separate by tone and a full 2 px `border`. No shadow, no blur.

Details: inline

## Shapes
Short rounded strokes, as light on water, build the sky, the sea, the sliders and the leg bar. Buttons 14 px, round helm and icon buttons, pill tabs.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| button, round button, helm | — | index.html `.btn` `.round` `.helm` | built |
| slider | — | index.html `.track` | built |
| switch | — | index.html `.switch` | built |
| segmented choice, tabs | — | index.html `.seg` `.tab` | built |
| key field | — | index.html `.bind` | built |
| cabin windows | — | index.html `.cabin` | built |
| crossing stop | — | index.html `.stop` | built |
| question | — | index.html `#ask` | built |

Chosen is always a filled `selected` shape with dark text; `primary` is never used for a setting. Slider: a row of strokes, lit up to a pale lantern-glass knob, value in text. Hit areas are 44 px or more.

## Motion
| token | value | used for |
|---|---|---|
| fast | 100ms | press |
| mid | 200ms, cubic-bezier(.2,0,0,1) | switch |

In play: water drifts toward the viewer, the hull leans with the helm, and the broken light closes into one path when the ferry is in line. Less movement (follows the phone until the player sets it): water still, no lean; the path of light still closes, since it carries meaning.

## Screens
| screen | file | source | status |
|---|---|---|---|
| title | — | index.html `#title` | built |
| crossings | — | index.html `#crossings` | built |
| in play | — | index.html `#play` | built |
| pause | — | index.html `#pause` | built |
| landed | — | index.html `#landed` | built |
| settings: sound, controls, display, save | — | index.html `#settings` | built |

## Anti-slop ledger
**Signature:** the two lanterns and their light on the water. Off the line, two broken trails; in line, one unbroken path to the bow. Motion counterpart: the trails closing.

**Rejected defaults:**
- navy night with a big moon and gold glow: that it is night → the hour in the bands of sky
- score, stars and combo counter: how well it goes → passengers asleep behind the ferry's twelve windows
- grid of level cards: which one is next → a route across a chart of islands
- hull bar and game over: what a mistake costs → a window lights up
- minimap: where to steer → the lanterns themselves

**Conventions:**
- Job: bring the ferry onto the line, for somebody winding down · compared: low lantern against high lantern · answers first: am I in line? · world: leading lights, painted sterns, tide charts
- Tasks: continue the saved crossing; steer a leg; choose a crossing
- Posture: transient · novice
- Use: evenings, a few minutes, often interrupted, one hand may be busy [suggested]
- Skeleton: title, chart, play, pause; back at top left; settings apply at once; Cancel first in questions
- Skin: sky bands, light strokes, cabin windows
- Words: crossing, not level; leg, not stage; landed, not completed; asleep, not score

**Deliberate exceptions:**
- `off-scale-spacing`: half-size margins — they center map stops and the wheel on their point, and text boxes drawn into the art · brief · 2027-01-01
- `action-is-ink`: dark letters of the product name on the title — the name is the skyline · brief · 2027-01-01

## Do's and Don'ts
- Do: keep the two lanterns different in shape and height, not only in color.
- Do: put every in-play word on a plate, away from the lanterns.
- Don't: use the front lantern's orange for a button or an error.
- Don't: add glow blur, gradients, drop shadows or stock icons.
- Don't: let a crossing fail. It only lands with more windows lit.
- Don't: move a line of text that is being read.
