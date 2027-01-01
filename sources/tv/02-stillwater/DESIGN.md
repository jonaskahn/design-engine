---
version: alpha
name: Stillwater
description: A Google TV app for gentle home exercise, where a fan on the body shows how far each joint goes today.
settings:
  status: confirmed 2027-01-01
  targets: [android]
  look: mixed
  look-source: suggested
  look-scope: [content, controls]
  market: global · suggested
  density: comfortable
  icon-set: platform
  icons: essential
  range: distinct
  borders: strict
  text-direction: ltr
  breakpoints: platform
colors:
  surface: "#14453a"
  surface-floor: "#0e342c"
  surface-raised: "#1f5a4b"
  surface-raised-2: "#2c6c5b"
  on-surface: "#f7f2e4"
  muted: "#bcd5ca"
  focus: "#f7f2e4"
  primary: "#f7f2e4"
  on-primary: "#0c2720"
  range: "#f5c945"
  on-range: "#2b2204"
  range-rest: "#37796a"
  sore: "#ffa396"
  on-sore: "#3b0f09"
typography:
  display:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 96px
    fontWeight: 700
    lineHeight: 1
  title:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 54px
    fontWeight: 700
    lineHeight: 1.08
  caption:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 42px
    fontWeight: 500
    lineHeight: 1.3
  label:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1.15
  small:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.25
rounded:
  control: 20px
  card: 28px
  tab: 36px
spacing:
  sm: 14px
  md: 20px
  lg: 28px
  xl: 40px
  safe-x: 116px
  safe-y: 54px
components:
  button:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.control}"
    height: 92px
  button-focused:
    backgroundColor: "{colors.focus}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
  body-part-sore:
    backgroundColor: "{colors.sore}"
    textColor: "{colors.on-sore}"
    rounded: "{rounded.control}"
---

## Overview
Direction: "How far today" (the option marked Recommended, accepted ahead by the user)

A person on a kitchen chair, drawn large, in a painted room. Yellow fans behind the body show how far each joint goes. Mark a knee as sore and its fan shrinks, in the picture and in every class. Calm, plain words, nothing hurried. Made for people of 65 and over, 3 metres away, with five buttons on the remote.

Details: inline

## Colors
Source: built here. Ageing eyes tell blue from green less well, so meaning never rests on blue against green: it rests on light against dark, and on yellow and pink.
Jobs: action and focus `focus` · state `sore`, always with a plus sign or the word Sore · place `range`, today's reach and the chosen value · the rest of a joint's way `range-rest`.

Dark only, because a white screen lights the living room. Measured: text 9.7:1 on `surface`, 7.2:1 on `surface-raised`; `muted` 7.0:1 and 5.2:1. `range-rest` is 2.1:1 on `surface`: a shape beside words, never text or the only sign. Clothes, skin and wood belong to the drawings and carry no meaning.

Details: inline

## Typography
One family, Atkinson Hyperlegible Next, drawn for readers with low vision; open license (OFL), from Google Fonts, falling back to Roboto. Its slashed zero stays. Nothing under 28 px on a 1080p picture (14 sp). "Larger words" in Settings multiplies labels, notes and captions by 1.14; titles are large already.

Details: inline

## Layout
A fixed 1920 × 1080 stage, scaled to fit. Content 116 px from the sides, 54 px from top and bottom; floor, shelves and drawings may run on. Tabs on top: Today, All classes, Settings. Today reads left to right: body, what hurts, minutes, classes. In a class: words and buttons left, teacher right.

Details: inline

## Elevation & Depth
Tone only. The wall, a darker floor, raised plates. No shadows, no glass.

Details: inline

## Shapes
Round limbs, round plates: 20 px controls, 28 px cards, full round tabs and switches.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| tab, button, minute choice, body part row | — | googletv.html | built |
| class card, lead card, shelf | — | googletv.html | built |
| settings row: switch, slider, menu | — | googletv.html | built |
| teacher (jointed figure), fan, move strip | — | googletv.html | built |

Focus is the same everywhere: light plate, gap, ring, 2.5% larger. A row that is sore or chosen keeps its own color and gets gap and ring. Chosen is yellow, sore is pink with a check and a word. An open menu uses the same rows and a check on the current value.

## Motion
| moment | pattern | time | less movement |
|---|---|---|---|
| move in a class | limbs travel along the fan and back | 8, 6 or 4.5 s | two still poses in turn |
| rest | rings grow and shrink with the breath | 8 s | still |
| focus | plate and ring | 150 ms | instant |
| shelf change | rows slide | 300 ms | instant |

The system's reduced-motion setting turns "Less movement" on at first start.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Today, and no class fits | — | googletv.html | built |
| All classes | — | googletv.html | built |
| Class page | — | googletv.html | built |
| Class: move, pause, rest, next move, still hurts | — | googletv.html | built |
| After class | — | googletv.html | built |
| Settings, menu open | — | googletv.html | built |
| No connection, first start, profiles | — | — | planned |

## Anti-slop ledger
**Signature:** the fan. A joint's whole way is dim, today's way is yellow, the old limit is dotted. It picks the class, guides the move and shows tomorrow's change.

**Rejected defaults:**
- teal water and ripples for the name: nothing
- photos of smiling fit people: who teaches → three drawn older teachers
- rings, streaks, calories: nothing
- a countdown in rest: nothing → the class waits
- near-black with one loud accent: nothing → a painted wall and floor

**Conventions:**
- Job: find a class that suits this body and this much time · compared: each class against what hurts and the minutes there are · answers first: how far can I go today? · world: kitchen chair, doorstep, kettle, a physiotherapist's angle chart
- Tasks: mark what hurts and choose minutes; follow along; pause, rest or make a move smaller
- Posture: transient · novice
- Use: most days, 5 to 30 minutes, often alone, interrupted by pain, phone or door
- Skeleton: top tabs; Back goes to the last place, then the tabs, then out, with no question
- Skin: teachers, fans, room color, class names
- Words: "move", not "exercise"; "sore", not "injured"; "half way", not "50%"; "rest", not "break"

**Open problems:**
- The app has no sound yet; everything the teacher says is written · 2027-01-01
- Moves and limits need a physiotherapist's review before real use · 2027-01-01

**Deliberate exceptions:**
- `cream-terracotta`: #b9785a — a teacher's skin color beside light text, no cream page · brief · 2027-01-01
- `action-is-ink`: #f7f2e4 — focus on a TV must be the lightest thing in the room · platform · 2027-01-01

Class controls stay on screen, unlike most players: nobody has to remember hidden buttons while holding a chair.

## Do's and Don'ts
- Do: show a smaller fan before you write about it.
- Do: keep "That hurts" one press from any move.
- Do: say what is left out, and for which joint.
- Don't: use yellow for anything but reach, progress or the chosen value.
- Don't: use pink without its sign or word.
- Don't: score, rank, hurry or praise by numbers.
- Don't: promise healing or pain relief.
