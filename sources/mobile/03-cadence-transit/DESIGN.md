---
version: alpha
name: Cadence Transit
description: A dark city transit app that tells people when to leave, not only when the vehicle departs.
settings:
  status: confirmed 2026-12-31
  targets: [ios, android]
  look: native
  look-source: user
  market: global (en-GB text, 24-hour clock, euro) · suggested
  density: regular
  icon-set: platform
  icons: balanced
  range: distinct     # native mobile starts at Safe; one step up for the sign, the ticket and the schematic
  borders: structural
  text-direction: ltr
  breakpoints: platform
  preview-devices: [iPhone 17, iPad Air 11 (M4), Pixel 11, Android tablet 1280x800 dp]
colors:
  surface: "#17150E"
  surface-low: "#1F1C14"
  surface-raised: "#24211A"
  surface-high: "#302C22"
  surface-highest: "#3B372B"
  sheet: "#2A261D"
  sheet-card: "#38342A"
  on-surface: "#F1ECDF"
  muted: "#C9C2AF"
  border: "#4B4739"
  outline: "#969080"
  primary: "#FFD34D"
  on-primary: "#2A2200"
  selected: "#4E472A"
  on-selected: "#EFE2BC"
  success: "#9BD8A4"
  warning: "#FFB07C"
  error: "#FF9A92"
  focus: "#F1ECDF"
  kind-1: "#2B63C9"
  kind-1-bright: "#86B4FF"
  kind-2: "#0B7864"
  kind-2-bright: "#5BD0B5"
  kind-3: "#7A50C6"
  kind-3-bright: "#C4A8FF"
  kind-4: "#B23A6E"
  kind-4-bright: "#FF9CC4"
  ticket: "#EFE6D2"
  on-ticket: "#262117"
  ticket-muted: "#5D5441"
  water: "#1D2B31"
typography:
  lead:
    fontFamily: Sofia Sans Semi Condensed
    fontSize: 76px
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.01em
  lead-large-screen:
    fontFamily: Sofia Sans Semi Condensed
    fontSize: 104px
    fontWeight: 800
    lineHeight: 0.92
  time:
    fontFamily: Sofia Sans Semi Condensed
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1
  row-value:
    fontFamily: Sofia Sans Semi Condensed
    fontSize: 28px
    fontWeight: 800
    lineHeight: 1
  badge:
    fontFamily: Sofia Sans Semi Condensed
    fontSize: 17px
    fontWeight: 800
    lineHeight: 1
  body-ios:
    fontFamily: -apple-system
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.29
  body-android:
    fontFamily: Roboto
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  ios-panel: 26px
  ios-sheet: 38px
  android-item: 4px
  android-group: 16px
  android-panel: 28px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
icons:
  departures: "iOS clock · Android departure_board"
  routes: "iOS path · Android route"
  pass: "iOS ticket · Android confirmation_number"
  walk: "iOS person-simple-walk · Android directions_walk"
  late: "iOS warning · Android warning"
  cancelled: "iOS x-circle · Android cancel"
components:
  button-primary-ios:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    height: 50px
    padding: 20px
  button-primary-android:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 24px
  line-sign:
    backgroundColor: "{colors.kind-1}"
    textColor: "#FFFFFF"
    padding: 16px
  ticket:
    backgroundColor: "{colors.ticket}"
    textColor: "{colors.on-ticket}"
    padding: 16px
---

## Overview
Direction: Can I still make it `[user]` (the Recommended bundle)

A departure time alone does not help someone who is still at home. Cadence subtracts the walk and says "Leave in 3 min". The app feels like a station at night: a warm dark ground, line signs in enamel colours, one lamp-yellow thing to press, and a paper ticket for the pass. Platform structure and controls stay native on iOS 27 and Android 17; the brand lives in the content.

Dark only, because the request says dark `[user]`. Cost: the app does not follow a light system setting, which both platforms ask of most apps.

## Colors
Source: direction bundle 1, built from the subject (enamel line signs, signal lamps, paper tickets) · 2026-12-31

Jobs: action `primary` (one filled button in each view, the selected tab, text actions) · states `warning` = late, `error` = cancelled or wrong, `success` = paid or arrived, always with an icon and a word · kinds `kind-1` = metro (round badge), `kind-2` = tram (square badge), `kind-3` = bus (wide pill), `kind-4` = ferry (hull shape) · place: the open line, as a sign filled with its kind.

- Why these four hues: yellow, orange, red and green are taken by the action and the states. Blue, teal, violet and red-violet are what is left to tell four vehicles apart; the ferry takes red-violet because it is the farthest from the metro's blue.
- Limits: `kind-n` 5.4:1 or more under white text, but only 2.9:1 on `surface-raised`: badges and signs with a label, never a bare bar or line. `kind-n-bright` 7.6:1 or more on `surface-raised`: bars, dots, rings, lines. `border` 1.7:1 on `surface-raised`: separators, never text. `outline` 5.1:1 on `surface-raised`, 3.7:1 on `surface-highest`: edges, no small text on `surface-highest`. `primary` 3.9:1 on `kind-1`: a filled button there, never yellow text. `ticket-muted` 6.0:1 on `ticket`: text. Both metro lines share one blue; the badge tells them apart.
- Neutrals are the dark tones of the yellow, so the iOS and Android surfaces match. Layers differ by tone, not shadow.
- `ticket` is used for the pass and nowhere else.

| token | iOS slot | Android role |
|---|---|---|
| surface | system background | surface |
| surface-raised | grouped cell background | surfaceContainer, navigation bar |
| surface-high | search field, segmented track | surfaceContainerHigh, menu, dialog |
| surface-highest | tonal button | surfaceContainerHighest |
| muted / outline / border | secondary label / tertiary fill / separator | onSurfaceVariant / outline / outlineVariant |
| primary / on-primary | app tint / label on the prominent button | primary / onPrimary |
| selected / on-selected | (selected row: surface-highest) | secondaryContainer / onSecondaryContainer |

Increased contrast, both systems: `muted` #E6DFCD, `border` #8A8371, `outline` #BDB6A4. The iOS switch uses a darker yellow, #AE8500, so that its white knob shows.

Details: inline

## Typography
Text and controls use the system face: SF Pro text styles on Apple (loaded by name only), Roboto on Android. Sofia Sans Semi Condensed (Google Fonts, listed there as OFL) sets only display moments: the lead number, times, row values, line badges and tick labels. Reason: it was drawn for a city's own public use, and its narrow figures keep "10:13" large on a phone. Always tabular figures.

| role | iOS | Android |
|---|---|---|
| screen title | Large Title 34 bold | Title Large 22 |
| line name on the sign | Title 2, 22 semibold | Title Large 22 medium |
| group heading | Title 3, 20 semibold | Title Small 14 medium, primary |
| body / second line | Body 17 / Subhead 15 | Body Large 16 / Body Medium 14 |

Sizes are in rem and follow the user's text size. Display numbers stop growing at 96 px (128 px on large screens), because they are large already.

Details: inline

## Layout
- **Phone:** one column, 16 px margins. Sign, filter, board. A line opens as a sheet; a route opens as a pushed screen.
- **Tablet:** list 440 px wide, the chosen line or route beside it. Pass: ticket and use on the left, renewal and trips on the right.
- **Navigation:** iPhone, floating glass tab bar with labels · iPad, tab bar at the top · Android phone, 64 dp navigation bar · Android tablet, 96 dp rail.
- **One scale:** the bars of a board share 32 minutes from left to right, so rows can be compared. Routes share one clock axis.
- Spacing steps 4, 8, 12, 16, 24; inside controls and rows also 2, 6, 10 and 14. Targets 44 pt on iOS, 48 dp on Android.

Details: inline

## Elevation & Depth
Tone only. Glass on iOS sits on the tab bar, round bar buttons, menus and the trip bar, never on rows or cards, with a solid colour under reduced transparency. Shadows only on menus, notices and the trip bar.

Details: inline

## Shapes
iOS: 26 px panels, 38 px sheets, capsules for controls. Android: 28 px for the sign, ticket and sheets, 16 px for groups with 4 px items and 2 px gaps, 8 px chips, full round buttons. Badge shape carries the kind of vehicle on both.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| line-sign | — | `sign()` | built |
| time-bar (walk, time left, vehicles) | — | `lane()` | built |
| line-badge | — | `badge()` | built |
| departure-row | — | `row()` | built |
| route-card, route-bar | — | `optCard()`, `routeLane()` | built |
| city-schematic | — | `cityMap()` | built |
| stop-list with vehicle | — | `where()` | built |
| car-room | — | `room()` | built |
| ticket with punched days | — | `ticket()` | built |
| select and menu | — | `select()`, `menu()` | built |
| segmented control, filter chips, switch, radio rows, checkbox rows | — | `filter()`, `toggle()`, `SH.renew` | built |
| search field, time wheel (iOS), time fields (Android), slider | — | `SH.stations`, `SH.when`, `slider()` | built |
| sheet, alert, notice, trip bar | — | `sheetHtml()`, `toast()`, `tripBar()` | built |

- **Time bar.** Grey block = your walk. Solid bar = the time left before you must go. Ring = the vehicle you catch. Small dots = later ones. A cross = cancelled. An open or dashed ring = timetable only, not live. The bar and the number always say the same thing.
- **One control family.** Every select is a button with a down arrow that opens the same menu, with a check on the chosen row. iOS: accent text and a glass menu. Android: tonal pill and a 4 px menu; several choices use checkboxes. No browser default control is shown.
- **Buttons:** primary = yellow, tonal = surface-highest, on a sign = 30% black, text = yellow.

## Motion
Operating screens, level 1. A sheet rises (340 ms), a route pushes in a short way (300 ms), notices and alerts fade in (200 ms), menus open at once. While the walk slider moves, every bar follows the finger with no easing. Nothing loops except the pay spinner. Reduced motion: all of it appears at once. Native builds use the system's own transitions and springs.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Departures | — | `vBoard()` | built |
| Line detail | — | `SH.line`, right pane on tablets | built |
| Routes and route detail | — | `vRoutes()` | built |
| Trip, step by step | — | `SH.trip` | built |
| Pass, next pass, inspection code | — | `vPass()`, `SH.renew`, `SH.code` | built |

Files: ios-phone.html · ios-tablet.html · android-phone.html · android-tablet.html

## Anti-slop ledger
**Signature:** the time bar: your walk, then the time you have left, then the vehicle, drawn to scale under the number it explains. On the pass, days used are punched out of the ticket.

**Rejected defaults:**
- amber LED board on black: that it is a departure board → enamel line signs on a warm dark ground
- plain list of "9 min, 16 min": whether you can still make it → "Leave in", with the walk taken off
- navy with a neon accent: nothing → neutrals from the lamp yellow, color only where it names a vehicle
- street map as the main screen: how the lines connect → a schematic with only this city's lines
- card with a gradient for the pass: how long it lasts → a paper ticket with the used days punched out

**Conventions:**
- Job: know when to leave to catch the next vehicle, for someone still on the way to the stop · compared: the walk against the time until it departs · answers first: when must I leave? · world: enamel signs, badges, punched tickets, timetables
- Tasks: see when to leave · find a way across town · show or renew the pass
- Posture: transient, intermediate `[suggested]`
- Use: several times a day · under a minute · walking, one hand, weak signal `[suggested]`
- Skeleton: three tabs, stop picker from the title, native back, sheets for short tasks, settings apply at once
- Skin: line sign, time bar, ticket, schematic
- Words: "leave in" (with a walk) and "departs in" (at the stop) · "stop", not station, for any place to board · "way" for a route result · "pass", not ticket · "timetable" for times that are not live
- Honest data: a stop without live times says since when, shows open rings, and never says "On time"

**Open problems:**
- The inspection code is a drawing and holds no data · Pass · 2026-12-31
- Room on board is sample data; a real product needs a source or must leave it out · Line detail · 2026-12-31
- A payment that gets no answer has no words yet: say that nobody knows, not to pay again, and where to look · Pass · 2027-01-01

**Deliberate exceptions:**
- `backdrop-blur` — iOS draws its bars and menus in glass; solid fallback included · platform · 2026-12-31
- `off-scale-spacing` — 2, 6, 10 and 14 px inside controls and rows are Material's own inner steps, used on both systems; large-screen panels use 18 and 20 · platform · 2026-12-31
- `icon-missing`: search input — false positive: the search icon comes from the icon function beside the field · platform · 2026-12-31

## Do's and Don'ts
- Do: show the number, the bar and the departure time together, and let them change together.
- Do: give every kind of vehicle its badge shape as well as its colour.
- Do: name late, cancelled and timetable-only in words.
- Don't: use yellow for anything that is not an action, a selection or today.
- Don't: put a second filled yellow button in one view.
- Don't: colour one edge of a card or row.
- Don't: show an old or planned time as live.
- Don't: mix the two icon sets, or put chips on iOS and segmented vehicle filters on Android.
- Don't: use Sofia Sans for running text or controls.
