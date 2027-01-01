---
version: alpha
name: Nightjar Sleeper
description: Booking site of a small sleeper-train company where you pick a berth in the drawn carriage and see who shares its door.
settings:
  status: confirmed 2027-01-01
  targets: [web]
  market: en-GB, euro fares · suggested
  density: regular
  icon-set: Material Icons, filled, Apache 2.0 — solid shapes match the flat carriage drawing
  icons: essential
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: [350, 420, 760, 860, 960, 1100, 1900]
  container: 1680px
colors:
  surface: "#cde4d8"
  surface-dark: "#0f2623"
  surface-raised: "#e9f4ee"
  surface-raised-dark: "#193733"
  field: "#f6fbf8"
  field-dark: "#122d29"
  on-surface: "#12302b"
  on-surface-dark: "#e3f1ea"
  muted: "#3b5751"
  muted-dark: "#a6c2b8"
  border: "#5f7f76"
  border-dark: "#7b9d93"
  primary: "#ad123a"
  primary-dark: "#ff8298"
  on-primary: "#fff4f5"
  on-primary-dark: "#33050f"
  kind-1: "#ffd149"
  kind-1-dark: "#f9ca45"
  on-kind-1: "#2b2203"
  kind-2: "#a8c0ff"
  kind-2-dark: "#96b0f7"
  on-kind-2: "#101f4d"
  kind-3: "#cdd9f6"
  kind-3-dark: "#2c3e68"
  on-kind-3: "#1b2c55"
  on-kind-3-dark: "#dfe7ff"
  carriage: "#173f38"
  carriage-dark: "#2b5f55"
  error: "#a1190f"
  error-dark: "#ffb0a3"
  focus: "#12302b"
  focus-dark: "#ffe491"
typography:
  display:
    fontFamily: Anybody
    fontSize: 42px
    fontWeight: 640
    lineHeight: 1.08
    letterSpacing: -0.01em
  value:
    fontFamily: Anybody
    fontSize: 29px
    fontWeight: 660
    lineHeight: 1.12
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 6px
  md: 10px
  lg: 16px
spacing:
  xs: 4px
  tight: 6px
  sm: 8px
  control: 10px
  snug: 12px
  field: 14px
  md: 16px
  panel: 20px
  lg: 24px
  xl: 28px
  section: 88px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 10px
  field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 48px
---

## Overview
Direction: "Whose light is it". The open carriage is the hero and the form. Your lamp is yellow and shows what is yours; the blue night-light shows what you share. Flat shapes, mint laminate walls, dark carriage paint, no photos.

Details: inline

## Colors
Source: built from the subject's world: mint laminate walls, green carriage paint, reading lamp, blue compartment night-light, red wool blanket. Taken as the recommended option, 2027-01-01.
Jobs: action primary, and the blanket of the picked bed · states error · kinds kind-1 = yours (lamp, one person, "Yours"), kind-2 = shared behind one door (two people, a count), kind-3 = shared by the carriage (diagonal lines, a count) · place the carriage.
Kinds always carry words too. Dark follows the system, with a switch in the bar. Measured text pairs are 5.8:1 or better; `border` is 3.28:1 on `surface`: lines, never text.

Details: inline

## Typography
Anybody, stretched to 118% (150% for the painted name): lettering that runs along a carriage side. For headings, values and berth numbers only. Atkinson Hyperlegible Next for all else, made to tell letters and digits apart. Both SIL Open Font License, with system fallbacks.

Details: inline

## Layout
First view: question and search, carriage, then three fields in the order a person meets them: curtain, door, corridor, and the price. At 1280 × 720 all of it fits.

| region | phone to 760 | 761 to 1100 | wider |
|---|---|---|---|
| navigation | menu button (to 860) | links | links |
| carriage | scrolls in its own box, centred on the picked room; room buttons above (to 960) | the same, whole from 961 | whole |
| curtain, door, corridor | door first, stacked | two by two | one row |
| price and button | sticky bar at the bottom | in the grid | in the row |
| route line | list | time axis | time axis |

Details: inline

## Elevation & Depth
Tone separates surfaces. Shadow only on what floats: lists, calendar, menu, dialog, phone price bar.

Details: inline

## Shapes
6px small parts, 10px controls, 16px panels. Table cells are square so yellow and blue read as one area.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| carriage and berth | — | index.html | built |
| curtain, door, corridor fields | — | index.html | built |
| select | — | index.html | built |
| night field and calendar | — | index.html | built |
| checkbox, text field, button | — | index.html | built |
| ticket, dialog, alert | — | index.html | built |

One select for the whole site: a button with a listbox, arrows, Home, End, type-ahead and Escape. The calendar also takes typed dates. Berths are real buttons over the drawing.

Details: inline

## Motion
| token | value | use |
|---|---|---|
| xs | 100ms | hover, press |
| sm | 150ms | list and calendar open, 4px |
| md | 200ms | lamp and night-light change |

Main page: browsing, level 2. Signature moment: the lamp comes on in the picked berth. Pay: operating, level 1. Reduced motion: all changes are instant, the pending ring stands still beside its words.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Carriage (main) | — | index.html#carriage | built |
| Pay | — | index.html#pay | built |
| Ticket | — | index.html#ticket | built |

Details: inline

## Anti-slop ledger
**Signature:** the lit carriage. Yellow reaches as far as your privacy does; buy every bed in a room and the door turns yellow too.

**Rejected defaults:**
- navy page with moon and stars: that it is a night train → lamps, curtains and dark windows
- seat map of small squares: which bed is free → made beds and drawn curtains
- cards per cabin class: what each includes → the yours and shared table
- "only 2 left" pressure: how full it is → a plain count
- cream paper, serif headline, rust accent: nothing

**Conventions:**
- Job: book one exact berth knowing who shares the door · compared: beds against each other by how many people share the door · answers first: who is behind my door?
- Tasks: pick night and route; pick a berth; pay
- Posture: occasional, first-time
- Use: a few times a year, a few minutes, phone or laptop · suggested
- Skeleton: top links, search above results, one-page checkout, guest booking, browser Back keeps choices
- Skin: the carriage, the two lights, the lettering
- Words: berth, not couchette or bunk; room, not cabin; behind the door, not shared compartment

**Open problems:**
- Routes, times, fares, rules and bookings are sample data · whole site · 2027-01-01

**Deliberate exceptions:**
- `custom-select`: button with listbox — open lists must match the site in every browser · user · 2027-01-01

## Do's and Don'ts
- Do: use yellow only for what is yours and blue only for what is shared, with words.
- Do: say the number of people before the price.
- Don't: show names or any detail of other travellers.
- Don't: use red for anything but the next step and the picked blanket.
- Don't: add countdowns, scarcity lines or pre-ticked boxes.
- Don't: use browser-drawn lists or checkboxes.
