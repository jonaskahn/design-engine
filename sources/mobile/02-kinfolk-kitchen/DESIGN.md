---
version: alpha
name: Kinfolk Kitchen
description: Meal planning and cooking app where the people at the table size every amount, list and step.
settings:
  status: confirmed 2026-12-31
  targets: [ios, android]
  look: native
  look-source: user
  market: global (en-US) · suggested
  density: regular
  icon-set: platform
  icons: balanced
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: platform
  preview-devices: [iPhone 18 Pro, iPad Air 11 (M4), Pixel 11, "Android tablet 1280×800 dp"]
colors:
  surface: "#F4F1F4"
  surface-raised: "#FFFFFF"
  on-surface: "#21151D"
  muted: "#665A62"
  border: "#DFD8DD"
  fill-quiet: "#EEE8EC"
  primary: "#8E1B4E"
  on-primary: "#FFFFFF"
  primary-tint: "#F6E3EB"
  cloth: "#F8C947"
  on-cloth: "#371724"
  on-cloth-muted: "#6B4313"
  cloth-pale: "#FBE6AE"
  enamel: "#FFFFFF"
  on-enamel: "#371724"
  enamel-well: "#EFE3C6"
  success: "#00712A"
  error: "#C0142B"
  focus: "#8E1B4E"
  surface-dark: "#120C10"
  surface-raised-dark: "#221A1F"
  on-surface-dark: "#F4ECF0"
  muted-dark: "#B7A8B1"
  border-dark: "#3A2F36"
  fill-quiet-dark: "#372C33"
  primary-dark: "#F59BC0"
  on-primary-dark: "#3B0A20"
  primary-tint-dark: "#44202F"
  cloth-dark: "#785510"
  on-cloth-dark: "#FFF1C9"
  on-cloth-muted-dark: "#F6DEA2"
  cloth-pale-dark: "#4A390F"
  enamel-dark: "#F6ECD4"
  on-enamel-dark: "#371724"
  enamel-well-dark: "#DDCDA4"
  success-dark: "#4AD968"
  error-dark: "#FF8089"
  focus-dark: "#F59BC0"
typography:
  count:
    fontFamily: Sansita
    fontSize: 96px
    fontWeight: 800
    lineHeight: 0.8
    letterSpacing: -0.02em
  count-strip:
    fontFamily: Sansita
    fontSize: 64px
    fontWeight: 800
    lineHeight: 0.82
    letterSpacing: -0.016em
  timer:
    fontFamily: Sansita
    fontSize: 56px
    fontWeight: 800
    lineHeight: 0.97
  dish:
    fontFamily: Sansita
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.1
  step:
    fontFamily: "-apple-system (iOS), Roboto (Android)"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.33
  body:
    fontFamily: "-apple-system (iOS), Roboto (Android)"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.29
    letterSpacing: -0.025em
rounded:
  cloth: 30px
  list: 26px
  sheet: 38px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
icons:
  week: "ph:calendar-blank · ms:calendar_month"
  cook: "ph:cooking-pot · ms:skillet"
  shopping: "ph:basket · ms:shopping_basket"
  dinners: "ph:book-open-text · ms:menu_book"
  one-more: "ph:plus · ms:add"
  timer: "ph:timer · ms:timer"
  ready: "ph:bell · ms:notifications"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    height: 50px
  button-secondary:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    height: 44px
  cloth:
    backgroundColor: "{colors.cloth}"
    textColor: "{colors.on-cloth}"
    rounded: "{rounded.cloth}"
    padding: 16px
  plate:
    backgroundColor: "{colors.enamel}"
    textColor: "{colors.on-enamel}"
    rounded: "{rounded.full}"
    size: 58px
  vessel:
    backgroundColor: "{colors.enamel}"
    textColor: "{colors.on-enamel}"
    typography: "{typography.timer}"
  vessel-ready:
    backgroundColor: "{colors.on-cloth}"
    textColor: "{colors.enamel}"
---

## Overview
Direction: "One more at the table".

A family app for homes where the number of people changes every night. The table is seen from above: a mustard cloth with one enamel plate per person. While cooking, the same cloth becomes the worktop and the plates become pans, pots and trays whose rims drain as time runs out. An empty place always means "the next one": one more person at the table, or the next timer on the heat. Everything around the cloth is the platform's own system, kept quiet.

## Colors
Source: direction bundle 1, built from the kitchen itself: waxed mustard tablecloth, white enamel, beetroot. Chosen ahead by the user as the recommended option, 2026-12-31.

Jobs: action `primary` (beet) · states `success` (a switch that is on, iOS), `error` · place `cloth` (tonight's table, the open day, what is on the heat) · no kinds: nothing on these screens needs sorting by color.

- `cloth` appears once per screen region and never on a button. `cloth-pale` is its small echo: the number of people in a phone row.
- Why beet: it is the user's pick, and it stays readable on the cloth (5.6:1), which a yellow or orange action would not. `error` is a clearer red and always comes with an icon and words.
- `primary` marks the one thing to press, the selected tab and a ticked box. One filled button per view.
- Time left is drawn in `on-enamel` on the rim. A finished timer inverts to `on-cloth` and reads "0:00, time is up", so it never rests on color. It never says "Ready": the app knows the time, not the food.
- Dark follows the system: the cloth turns to dark mustard, enamel to warm ivory, beet to pink. Surfaces rise by tone.
- Limits, light: `border` 1.4:1 on `surface-raised`, `enamel-well` 1.2:1 on `cloth`: lines and rims, never text. `cloth` 1.4:1 and `fill-quiet` 1.1:1 on `surface`: areas, never the only sign of a control. `on-cloth-muted` 5.5:1 on `cloth` and `muted` 5.4:1 or more: text.
- Limits, dark: `cloth-dark` 2.9:1 on `surface-dark`: area only. `border-dark` 1.3:1: lines. `on-cloth-muted-dark` 5.1:1 on `cloth-dark`: text, the lowest of all.

Details: inline

## Platform mapping
| brand token | iOS, iPadOS | Android |
|---|---|---|
| primary | app tint; prominent button; selected tab | `primary` #8E1B4E / dark #FFB0CC |
| primary-tint | tinted button, selected tab fill | `secondaryContainer` #F9DBE5 / dark #5A3343 |
| surface | grouped background | `surface` #FFF8F9 / dark #191115 |
| surface-raised | inset grouped rows | `surfaceContainer` #F7EAEE / dark #261D21 |
| muted | secondary label, darkened to pass 4.5:1 | `onSurfaceVariant` #524349 / dark #D6C2C9 |
| cloth, enamel | custom colors, light and dark | custom colors, light and dark; dynamic color off, so the table stays mustard |
| dish, count, timer | Sansita | Sansita |
| body, controls, screen titles | SF Pro text styles | Roboto, M3 type ramp |

## Typography
Sansita (Omnibus-Type, SIL Open Font License), drawn for food packaging and short texts: dish names, the number at the table, timers and the line above the worktop. Never for controls, lists or running text. 700 for words, 800 for numbers. Everything else is the system face on the platform's own ramp. Sizes are in rem and grow with the text setting. Countdown digits are tabular in the interface face; Sansita has no tabular figures, so timers are centered.

Details: inline

## Layout
- **iPhone, Android phone:** one column, 16 px side margins. Week leads with tonight's table, then the days still to come, then the days already cooked.
- **iPad, Android tablet:** list and detail (1fr + 448 / 440 px). Week shows every day with one initial per person, so the size of each table can be compared at a glance; the open day is laid out beside it. Cook puts the worktop left, the step right. Shopping flows in two columns.
- Status bar (preview only, the system draws the real one): iPhone has four rising bars, a three-arc fan and a battery; iPad has the fan and the battery, no bars. Drawn as plain shapes in `app.js`, `SB`. Android keeps its own triangle, wedge and upright battery.
- Navigation: four places, Week · Cook · Shopping · Dinners. iPhone floating tab bar, iPad tab bar on top, Android phone short navigation bar, Android tablet 96 dp rail.
- The first view always holds the deciding number: people on Week and in a recipe, minutes left on Cook, items still to buy on Shopping.

Details: inline

## Elevation & Depth
Tone separates surfaces. Only real things on the cloth cast a small shadow (plates). iOS glass sits on bars, menus and the running-timer bar only. Android shadow on the menu, the add button and the snackbar only.

Details: inline

## Shapes
The cloth is a large rounded sheet: 30 px iOS, 28 Android, 26 and 20 for the low strip. Plates and pans are circles, oven dishes a rounded rectangle, because that is what they are. Everything else takes the platform's scale: capsules and 26 px groups on iOS; 4, 16, 28 and full on Android.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| table (cloth with plates) | — | all four html files, `bigTable`, `stripTable` | built |
| vessel timer: pan, pot, tray | — | `vessel`, `vesselArt` | built |
| ingredient row | — | `ingredients` | built |
| shopping row | — | `shopView` | built |
| day row | — | `weekRow` | built |
| step card, step list | — | `cookView` | built |
| running-timer bar | — | `accessory` | built |
| menu and select | — | `menu` | built |
| segmented control or button | — | `segmented` | built |
| switch, stepper, text field, search | — | `sheetView`, `search` | built |
| sheet | — | `sheetView` | built |
| toast with Undo | — | `toast`, `change` | built |

- One menu part serves every choice: units, eating time, shopping range, aisle, filters. It opens beside its trigger in the platform's own form. No browser select, checkbox or number spinner anywhere.
- An amount stands before its ingredient, in bold, in its own column. When it was scaled, the written amount follows in the quiet line: "2¼ lb · 1½ lb for 4".
- Rounding is said: whole things round up in a recipe ("rounded up"), and the shopping list never asks for half a lemon.
- A finished vessel inverts and reads "0:00, time is up". A paused one reads "paused".

## Motion
| token | iOS | Android |
|---|---|---|
| ease | cubic-bezier(.32,.72,0,1) | cubic-bezier(.05,.7,.1,1) |
| set down (spring stand-in) | 380 ms, slight overshoot | 380 ms, slight overshoot |
| push, pop | 320, 260 ms, 16 px | 320, 260 ms, 16 px |
| sheet | 360 ms | 360 ms |
| menu | 160 ms from its trigger | 160 ms from its trigger |
| tab change | 150 ms fade | 150 ms fade |

| moment | trigger | pattern | reduced motion |
|---|---|---|---|
| one more at the table | empty place | a plate is set down, number and amounts change at once | plate is there |
| timer started | Start timer, empty burner | the vessel is set down | vessel is there |
| time left | clock | the rim drains, never pulses | same, it is information |
| timer done | clock | vessel inverts, three-note chime unless switched off | same |

A native build uses the system's own transitions and springs in place of these.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Week | — | all four files | built |
| Dinner of a day (amounts, steps) | — | all four files | built |
| Cook | — | all four files | built |
| Shopping | — | all four files | built |
| Dinners and a dinner's preview | — | all four files | built |

## Anti-slop ledger
**Signature:** the table from above. One plate per person sits on the number that sizes everything; on Cook the plates become vessels with the time left on the rim.

**Rejected defaults:**
- cream paper with terracotta or sage: that it is a kitchen → mustard cloth, white enamel, beet
- recipe cards with large food photos: which dish it is → the dish name in its own face, no picture where there is none
- a plain row of circular countdown rings: which pan is meant → the pan, pot and tray that stand in the kitchen
- servings stepper beside the title: who is coming → the people themselves
- warm high-contrast serif headings: nothing → Sansita, from food packaging, for dish names only

**Conventions:**
- Job: cook the right amount for whoever turns up tonight, and get it to the table on time · compared: Week, dinner and Shopping, the people at the table against the number the recipe is written for; Cook, nothing, the work leads · answers first: Week, how many tonight and when do I start? Dinner, how much for this many? Cook, what needs me next? Shopping, what is still to buy? · world: waxed cloth, enamel, pans on the heat
- Tasks: see tonight and start on time; get the amounts out for this many people; follow steps with several timers; shop for the rest of the week
- Posture: transient · intermediate
- Use: every evening, wet hands, often interrupted, the tablet stands on the counter
- Skeleton: four tabs, push and back on phones, list and detail on tablets, sheets for sub-tasks, changes apply at once, Undo for whatever is taken away
- Skin: the cloth, plates and vessels, dish names, numbers
- Words: dinner, not meal or recipe; at the table, not servings; amounts, not quantities; out on the counter, not checked; on the heat, not active timers

**Open problems:**
- Android system back and predictive back are not wired in the HTML demo; back works by the arrow · 2026-12-31
- Reloading starts the demo afresh; an app must bring back the step, the timers and the ticks · 2026-12-31
- Status bar height, corner and inset sizes are approximate · 2026-12-31

**Deliberate exceptions:**
- `backdrop-blur` — Liquid Glass on the tab bar, toolbar buttons, menus and the running-timer bar only, solid under Reduce Transparency · platform · 2026-12-31
- `off-scale-spacing` — inside controls only, from each platform's control metrics · platform · 2026-12-31
- `icon-missing` — the search field carries its search icon, the scanner reads only the input · platform · 2026-12-31

## Do's and Don'ts
- Do: change amounts everywhere at once when a person comes or goes.
- Do: keep the cloth for the table and the heat, one lead per screen.
- Do: name every timer after the food in it.
- Don't: use mustard on buttons, tabs, badges or messages.
- Don't: put outlines, hard shadows or tilt on the cloth; it is not a sticker.
- Don't: use system-looking selects, checkboxes or spinners from the browser.
- Don't: put iOS switches, capsule menus or chevrons on Android, or Android status icons, Material chips, outlined fields and the add button on iOS.
- Don't: use stock food photos, invented ratings, streaks or "cooked by 1,200 families".
- Don't: move, reorder or resize running timers while they count.
- Don't: use one-sided colored stripes on rows or notes.
