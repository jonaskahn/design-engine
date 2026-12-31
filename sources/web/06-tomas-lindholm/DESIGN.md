---
version: alpha
name: Tomas Lindholm Acoustics
description: Portfolio web app of an architectural acoustics designer, with nine halls cut open at one scale and decay curves that can be played.
settings:
  status: confirmed 2026-12-31
  targets: [web]
  market: global · suggested
  density: regular
  icon-set: Phosphor, regular, MIT — round joins match Familjen Grotesk at 16 px text
  icons: essential
  range: bold
  borders: structural
  text-direction: ltr
  breakpoints: [640, 880, 1100]
  container: 1500px
colors:
  surface: "#F0F4F1"
  surface-raised: "#FFFFFF"
  surface-tint: "#DFE8E3"
  on-surface: "#10261F"
  muted: "#4A6058"
  border: "#B9C6BF"
  control: "#6F867D"
  mass: "#0F4A3C"
  mass-deep: "#0B3A2F"
  on-mass: "#F3F8F5"
  on-mass-muted: "#B9D3C8"
  sound: "#FF9DB8"
  on-sound: "#1A0A10"
  level: "#A3154A"
  primary: "#EF5B8C"
  primary-hover: "#F7779F"
  on-primary: "#1A0A10"
  link: "#A3154A"
  quiet: "#6B8A7F"
  error: "#A83200"
  success: "#0F6A46"
  focus: "#10261F"
  surface-dark: "#0B1814"
  surface-raised-dark: "#14261F"
  surface-tint-dark: "#1A3028"
  on-surface-dark: "#E9F2ED"
  muted-dark: "#9DB5AB"
  border-dark: "#2F463D"
  control-dark: "#6C877C"
  mass-dark: "#1C5546"
  mass-deep-dark: "#163F34"
  on-mass-dark: "#F3F8F5"
  on-mass-muted-dark: "#BCD5CA"
  sound-dark: "#E9799B"
  on-sound-dark: "#1A0A10"
  level-dark: "#FFC2D3"
  primary-dark: "#F2709A"
  primary-hover-dark: "#FA8DB0"
  on-primary-dark: "#1A0A10"
  link-dark: "#FF9DB8"
  quiet-dark: "#6F9384"
  error-dark: "#FF9A8F"
  success-dark: "#7FD6AE"
  focus-dark: "#E9F2ED"
typography:
  display:
    fontFamily: Familjen Grotesk
    fontSize: 60px
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: -0.025em
  heading:
    fontFamily: Familjen Grotesk
    fontSize: 38px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.012em
  ui:
    fontFamily: Familjen Grotesk
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Familjen Grotesk
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.35
  axis:
    fontFamily: Familjen Grotesk
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1
  small:
    fontFamily: Familjen Grotesk
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
  title:
    fontFamily: Familjen Grotesk
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  lead:
    fontFamily: Familjen Grotesk
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.35
  body:
    fontFamily: Literata
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
rounded:
  room: 2px
  sm: 4px
  md: 8px
spacing:
  s2: 2px
  s4: 4px
  s6: 6px
  s8: 8px
  s10: 10px
  s12: 12px
  s16: 16px
  s20: 20px
  s24: 24px
  s28: 28px
  s32: 32px
  s40: 40px
  s48: 48px
  s56: 56px
  s64: 64px
  s72: 72px
  s80: 80px
  s88: 88px
  s96: 96px
  s120: 120px
  axis: 44px
icons:
  open-list: "caret-down"
  chosen: "check"
  back: "arrow-left"
  sorted: "arrow-up"
  error: "warning-circle"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 10px 20px
    height: 44px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  select:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 44px
  select-option-active:
    backgroundColor: "{colors.mass}"
    textColor: "{colors.on-mass}"
    rounded: "{rounded.sm}"
  text-field:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 44px
  room:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.room}"
---

## Overview
Direction: What stays in the room (bundle 1)

For the people who commission a hall: orchestra managers, architects, city clients. They cannot hear a room from a picture, and "2.0 s" says nothing alone. So every hall is shown as a room cut out of one green mass, at one scale, with the sound of the same handclap still standing in it. The same rooms, the same curves and the same clap return on every screen.

Everything pale on the green is a room: the halls, the chart, the result bar. Nothing else is boxed.

Details: inline

## Colors
Source: picked on 2026-12-31, direction bundle 1. Green is the mass the halls are cut from
Jobs: sound `sound`, with `level` for its edge and `primary` for what makes or moves it, Clap once and the time slider · other actions `mass` with `on-mass` · states `error` with icon and text, `success` kept for later use · kinds none, halls differ by shape and word · place `mass`, the cut building

- `level` draws the top edge of the sound, the chosen curve and the measured value. It keeps 3:1 where `sound` against a pale room does not.
- Text inside a room is drawn twice, in `on-surface` and `on-sound`, split at the sound level, so it reads in both themes.
- Dark theme: the rooms go dark, the mass gets lighter, the sound a little deeper. `-dark` keys hold the values. The theme follows the device, with a Theme select.
- Limits, light: `sound` is 1.8:1 on `surface`: always with its `level` edge (6.8:1). `level` is 1.3:1 on `mass`: only inside a room. `primary` is 2.9:1 on `surface`, 3.2:1 on `mass`: a fill under `on-primary` text (6.0:1), never text or a line. `quiet` is 3.4:1 on `surface`, 1.9:1 on `sound`: lines outside the pink only; inside it `mass` (5.2:1). `control` is 2.6:1 on `mass`: never an edge on the green. `border` is 1.6:1: quiet lines only.
- Limits, dark: `quiet` 1.2:1 and `level` 1.8:1 on `sound`; `mass` on `sound` 3.1:1; `on-surface` 2.4:1 on `sound`: text over the sound uses `on-sound` (7.0:1).

Details: inline

## Typography
Familjen Grotesk (OFL) for headings, controls and all numbers, with tabular figures. Literata (OFL) only for running text, like a concert programme note. Fallbacks: the system sans and the system serif.

Page headline `clamp(38px, min(4.2vw, 6.7vh), 76px)`; headings `clamp(28px, 2.7vw, 38px)`. The number in a room is never larger than the page headline. Labels at 14 px, chart axis at 13 px, nothing smaller. Sentence case everywhere.

Details: inline

## Layout
Green first view over the full width with 32 px sides (20 px on a phone). Below it a 1500 px container with the same sides. Section padding differs on purpose: index 64/72, own hall 24/96, practice 80/88.

The rooms are packed like one building, in three arrangements: from 1040 px two storeys with the church beside them, from 600 px three storeys, below that a stack of pairs. Widths are shares of the building, so the scale is always the same for all rooms on screen.

| region | phone | tablet | desktop |
|---|---|---|---|
| navigation | Menu button, panel with links and theme | links in the bar | links in the bar |
| first view | headline, clap, rooms, then the chart | headline, clap, chart, rooms | headline and clap beside the chart, rooms below |
| hall index | room, name, facts, seconds; Sort by select | kind and seats added | all seven columns, sortable headers |
| own hall | form, then result | form, then result | side by side, result sticks |
| hall page | rooms, clap, pitches, chart | same, chart before clap | name and rooms left, pitches, chart and clap right |

Details: inline

## Elevation & Depth
No shadows. Depth is cut, not stacked: a pale void in the green mass. Open lists and the phone menu are `surface-raised` with a full 1 px border in `control`.

Details: inline

## Shapes
Rooms, chart and result panel 2 px, like cut board. List rows and checkbox 4 px. Buttons, fields, lists 8 px. Switch and slider thumb are round.

Room sections are drawn in decimetres in one table (`SEC`): `v` the void, `a` what stands behind it at 13%, `c` cut masonry in the mass colour, `f` people. People are 1.7 m tall, for scale.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| room (section with sound level) | — | index.html `section()` | built |
| building (nine rooms) | — | index.html `building()` | built |
| decay chart with time slider | — | index.html `drawHome()`, `drawHall()` | built |
| pitch buttons | — | index.html `#bands` | built |
| select with own list | — | index.html `select()` | built |
| segmented control | — | index.html `.seg` | built |
| switch, checkbox, slider, text field | — | index.html | built |
| hall index table | — | index.html `rows()` | built |
| measured against asked | — | index.html `metrics()` | built |
| own hall estimate and brief form | — | index.html `form()`, `calc()` | built |

- Select, field, button and slider share the 44 px height, the 8 px corner and one focus ring: 3 px, 3 px away. On the green the ring is `on-mass`.
- The select is one own list for all places, same look open and closed: arrows, Home, End, typing, Enter, Escape. The second column of a list holds the seconds or the count.
- A row, a bar or a curve always carries its number in text.
- Values nobody measured say "Not measured" and why, never 0.

Details: inline

## Motion
| token | value | use |
|---|---|---|
| dur-xs | 100ms | hover and press colour |
| dur-sm | 150ms | list, menu, switch, crossfade |
| dur-lg | 300ms | a room growing into its hall page |
| ease | cubic-bezier(.2, 0, 0, 1) | all of them |

| moment | trigger | pattern | feedback | reduced motion |
|---|---|---|---|---|
| clap (signature) | Clap once | every room drains in its own real time, up to 3.1 s | level falls, playhead runs, sound fades, Stop on the button | three steps a second, sound unchanged |
| scrub | drag slider or chart, arrow keys | follows 1:1 | all rooms and dots | same |
| open a hall | press a room | shared element | the room grows into the page | crossfade |
| open a list | press | short scale and fade | list | instant |

Nothing moves until someone presses.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Home: rooms, index, own hall, practice | — | index.html `#/`, `#/halls`, `#/your-hall`, `#/practice` | built |
| Hall page | — | index.html `#/hall/<id>` | built |
| Hall not found | — | index.html `#/hall/<unknown>` | built |

## Anti-slop ledger
**Signature:** nine halls cut out of one green mass at one scale, each filled to the sound level left 0.7 s after the same clap. In motion: one clap drains them all in real time, and is heard.

**Rejected defaults:**
- dark page with a glowing waveform: that it is about sound → the level still standing in each room
- photo cards of concert halls: what the halls look like → drawn sections at one scale
- "Rooms that listen" as a headline: what he does → "I design how long a hall holds a note."
- Space Grotesk with a monospace for data: nothing → tabular figures
- cream paper and terracotta: nothing → neutrals tinted to the green
- radar chart of room metrics: whether the hall does what was asked → the measured value on the range the client asked for

**Conventions:**
- Job: let someone who will commission a hall see and hear how long each one holds a sound · compared: nothing on the page as a whole; index: one hall against the others; own hall: its seconds against the wanted range · answers first: how long does each hall hold a sound? · world: section drawings, canopies, banners, handclaps
- Tasks: see and hear how the halls differ; open one hall and check it against its brief; estimate an own hall and send a brief
- Posture: occasional · novice to expert
- Use: once or twice before a first call, often on a laptop in a meeting — suggested
- Skeleton: top bar, index to detail with a back link, one form with labels on top, browser Back returns to the same place
- Skin: the cut building, the green and the pink, the programme-note serif
- Words: hall, not project or venue; clap, not impulse; seconds, not RT60, except where a metric needs its code; "asked for", not target; pitch, not octave band
- Select: an own list in place of the native one, the user's wish; the clap plays at true speed, up to 3.1 s, because it is the measurement

**Open problems:**
- All people, halls, firms and values are sample data · index.html · 2026-12-31
- The pink has a job but no fact of this practice behind it · Colors · 2027-01-01

**Deliberate exceptions:**
- `multiple-primary` — Clap once, Send brief and See all nine halls each stand alone in their own region or view · brief · 2026-12-31
- `off-scale-spacing`: -9px — centers a 24 px slider thumb on its 6 px track · brief · 2027-01-01
- `off-scale-spacing`: -4.5px — centers a 9 px chart dot on its point · brief · 2027-01-01
- `off-scale-spacing`: -7.5px — centers the 15 px chart dot on its point · brief · 2027-01-01
- `off-scale-spacing`: -7px — centers the ring of the compared hall on its value · brief · 2027-01-01

## Do's and Don'ts
- Do: keep every room on a screen at one scale, and show the scale on a hall page.
- Do: put a second hall beside any number of seconds.
- Do: use pink only for sound: what is still in the room, and the clap that makes it.
- Don't: pictures of halls that do not show their section.
- Don't: green boxes on green; a panel on the mass is always a pale room.
- Don't: gauges, percentage rings, waveforms as decoration, glow, one-sided borders, shadows.
- Don't: move anything before the visitor asks for it.
- Don't: a number without its unit, or a missing value shown as 0.
