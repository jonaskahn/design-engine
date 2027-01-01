---
version: alpha
name: emberwatch
description: A full-screen terminal app that shows what a stop would cost each training run on a shared GPU machine.
settings:
  status: confirmed 2027-01-01
  targets: [terminal]
  look: custom
  look-source: user
  market: global · suggested
  density: compact
  icon-set: cell glyphs (block, braille and line characters), each beside a word
  icons: essential
  range: distinct
  borders: strict
  text-direction: ltr
  container: fluid
colors:
  surface: "#d9dfde"
  surface-raised: "#f0f4f3"
  on-surface: "#1f2528"
  muted: "#525d60"
  border: "#727f82"
  primary: "#0b5f6b"
  on-primary: "#f0f7f7"
  error: "#a10f45"
  on-error: "#fff1f5"
  bed: "#1f2528"
  on-bed: "#e6ebea"
  bed-muted: "#a3afb1"
  saved: "#69757a"
  ember-old: "#d84015"
  ember-mid: "#ee5a12"
  ember: "#ff8b26"
  ember-new: "#ffc24d"
  ember-on-surface: "#b93c08"
  memory: "#3b464a"
  memory-alt: "#5a676b"
  on-memory: "#f0f4f3"
  focus: "#0b5f6b"
  surface-dark: "#20272a"
  surface-raised-dark: "#364145"
  on-surface-dark: "#dfe5e4"
  muted-dark: "#a0acae"
  border-dark: "#6d7c80"
  primary-dark: "#7fd3dd"
  on-primary-dark: "#0c1f22"
  error-dark: "#ff9db8"
  bed-dark: "#0c0f10"
  saved-dark: "#5f6b6f"
  ember-on-surface-dark: "#ff8b26"
  memory-dark: "#aab5b6"
  memory-alt-dark: "#7f8b8d"
  on-memory-dark: "#14191b"
typography:
  body:
    fontFamily: Red Hat Mono, ui-monospace, Menlo, Consolas, monospace
    fontSize: 16.6667px
    fontWeight: 400
    lineHeight: 1.2
  strong:
    fontFamily: Red Hat Mono, ui-monospace, Menlo, Consolas, monospace
    fontSize: 16.6667px
    fontWeight: 700
    lineHeight: 1.2
spacing:
  cell-x: 10px
  cell-y: 20px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-destructive:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
  menu:
    backgroundColor: "{colors.memory}"
    textColor: "{colors.on-memory}"
---

## Overview
Direction: what a stop would cost.

People on a shared GPU machine ask one thing before they stop a run: how much work is not saved yet? The app draws that first. Unsaved minutes glow like embers, saved ones are cold coal dust, and the ground is pale cold ash. Calm and dense, for people who use it all day.

Details: inline

## Colors
Source: built for the subject (ash, coal, ember, quench water), direction picked by the user's advance answer on 2027-01-01.

Jobs: action `primary`, one filled button · states `error`, always with a word · kinds none · place: the dark bed, only for what a stop would cost.

- **Ember means unsaved, and nothing else.** In the bed, the big number and the last part of the loss curve. Newest work is yellow, older work red.
- GPU heat never takes an ember color. It is a place on a scale and a word.
- `border` is 3:1 at best on `surface`: lines, free memory and the earlier run's dots, never text. `saved` is a texture, never text.
- Dark has its own values. 16 colors maps the jobs to terminal colors. None keeps signs, words, bold and reversed bars.

Details: inline

## Typography
One monospace face in one size; bold for names, chosen items and troubles. The user's own terminal font replaces it in the real app. Red Hat Mono is served by Google Fonts. Block, braille, line and arrow cells are drawn cell-exact, as several terminals do themselves.

Details: inline

## Layout
A grid of 10 × 20 px cells. 120 × 35: runs left, bed right, then the chosen run, its loss and the GPUs. Column 60 is the shared left edge of the bed, the loss curve and the memory bars, and the bed and curve share one 90-minute time axis.

80 × 24 gives up, in this order: owner and GPU columns, the GPU strip, the facts under the number. Run names shorten last.

Details: inline

## Elevation & Depth
Tone only. A dialog is the raised tone with a dark title line, and everything behind it goes quiet. With no colors it gets one frame.

Details: inline

## Shapes
Square cells everywhere. Only the terminal window around the app has rounded corners.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| bed | — | index.html `tail` | built |
| big number | — | index.html `big` | built |
| loss chart | — | index.html `chart` | built |
| memory bar | — | index.html `memBar` | built |
| heat scale | — | index.html `gpusView` | built |
| button | — | index.html `btn` | built |
| text field | — | index.html `field`, `modalDraw` | built |
| select and menu | — | index.html `drop`, `menuDraw` | built |
| radio, checkbox, slider | — | index.html `modalDraw` | built |
| dialog | — | index.html `modalDraw` | built |
| message line | — | index.html `foot` | built |

Every field is a flat bar one tone away from its ground. Every open menu is the same dark block, as wide as its field. `▸` marks focus and `●` the current choice, so neither needs color.

## Motion
Level 1. Nothing animates. Values change in place once a second. No blinking, no spinner.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Runs | — | index.html `runsView` | built |
| GPUs | — | index.html `gpusView` | built |
| Log | — | index.html `logView` | built |
| Left the app | — | index.html `shell` | built |

## Anti-slop ledger
**Signature:** the coal bed. Every run is a strip of the last 90 minutes, and its glowing end is exactly the work a stop would lose. The chosen run's minutes stand beside it as large ember lumps.

**Rejected defaults:**
- near-black screen with one neon accent: nothing → pale ash, with the dark kept for the bed
- framed panels in a grid: what belongs together → blank cells and shared columns
- round gauges for heat: how far from too hot → a scale with the user's mark
- a flame logo: nothing → the bed

**Conventions:**
- Job: decide if a run can be stopped now · compared: work done against the last save · answers first: what would a stop lose? · world: ash, coal, embers, water
- Tasks: see which run is in trouble; stop a run without losing work; resume it on a GPU with room
- Posture: sovereign, expert
- Use: open all day over SSH, shared by four people · suggested
- Skeleton: numbered views, arrows and Enter, Esc back, `/` find, `?` keys, `q` leave, keys in the last line
- Skin: the bed, the big number, the ember part of the loss curve
- Words: run, not job · save, not checkpoint · stop, not kill · mark, not threshold

**Open problems:**
- The plain-text mode for screen readers is not drawn. The preview only announces messages · 2027-01-01

**Deliberate exceptions:**
- `tight-padding`: 0 to 9px — terminal cells set the inner space · platform · 2027-01-01
- `table-basics`: 20px rows — one text line of a terminal · platform · 2027-01-01
- `fixed-wide-width`: 1280px — fixed stage asked for in the brief · user · 2027-01-01

## Do's and Don'ts
- Do: name the minutes and steps before any stop that loses work.
- Do: offer "Save, then stop" first.
- Do: say who owns a run, and offer a note instead of a stop.
- Don't: use ember for heat, errors, buttons or decoration.
- Don't: show a state by color alone.
- Don't: move the chosen run when the order changes.
- Don't: draw a box around a part that blank cells already separate.
