---
version: alpha
name: Proofbox
description: A bakery's night shift on a tablet, with every dough held against the rubber band on its sample jar.
settings:
  status: confirmed 2027-01-01
  targets: [ios, android]
  look: native
  look-source: user
  market: global · suggested
  density: regular
  icon-set: platform
  icons: balanced
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: platform
  preview-devices: [iPad Air 11 (M4), "Android tablet 1280x800 dp"]
colors:
  surface: "#A9C7F8"
  surface-raised: "#F1F5FF"
  control: "#FFFFFF"
  sunk: "#DCE7FC"
  on-surface: "#0B1B40"
  muted: "#35476F"
  border: "#C0D1F3"
  control-edge: "#6F83AE"
  primary: "#1238C9"
  on-primary: "#FFFFFF"
  selected: "#CBDBFC"
  on-selected: "#0B2A8F"
  shelf: "#4F7FDB"
  shelf-front: "#2F5DB8"
  band: "#1238C9"
  heat: "#F0752B"
  error: "#9C0D1C"
  error-surface: "#FFE4E1"
  focus: "#1238C9"
  kind-1: "#F4E3BF"
  kind-2: "#F8CB5B"
  kind-3: "#B98A5E"
  kind-4: "#E2688D"
  kind-5: "#71493A"
  kind-6: "#A9BE68"
  kind-baguette: "#EFCF93"
  kind-cinnamon: "#DDA566"
  kind-milk: "#F8EAD2"
  surface-dark: "#0F1E46"
  surface-raised-dark: "#172856"
  control-dark: "#213568"
  sunk-dark: "#0F1E46"
  on-surface-dark: "#EBF1FF"
  muted-dark: "#AEBFE6"
  border-dark: "#34497F"
  control-edge-dark: "#7F94C6"
  primary-dark: "#9DBBFF"
  on-primary-dark: "#08153A"
  selected-dark: "#2C458A"
  on-selected-dark: "#DCE7FF"
  shelf-dark: "#35549F"
  shelf-front-dark: "#1D3470"
  band-dark: "#5B8BFF"
  error-dark: "#FFA39A"
  error-surface-dark: "#4B1E30"
typography:
  display:
    fontFamily: Fredoka
    fontSize: 68px
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: -0.01em
    fontVariation: "'wdth' 75 to 125"
  title:
    fontFamily: system-ui
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.27
  body:
    fontFamily: system-ui
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.33
rounded:
  sm: 4px
  md: 12px
  lg: 16px
  xl: 28px
spacing:
  2xs: 2px
  xs: 4px
  inset-sm: 6px
  sm: 8px
  inset-md: 10px
  md-sm: 12px
  inset-lg: 14px
  md: 16px
  md-lg: 20px
  lg: 24px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    height: 44px
  button-tonal:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.on-selected}"
    height: 44px
  panel:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.xl}"
    padding: 20px
---

## Overview
Direction: "Is it at its band?"

A baker keeps a small piece of every dough in a straight glass jar with a rubber band round it. When the dough reaches the band, the batch goes into the oven. Proofbox is that shelf of jars. The open jar stands large, in its place in the baking order; the ovens run below it to 06:00, where the doors open.

Used standing up, with floury hands, in glances of a few seconds: big jars, one large time, few words.

## Colors
Source: built in, from the subject · user took the recommended bundle on 2027-01-01.

Gloves, plasters and tape in a bakery are blue because no food is. So everything that is the app is blue, and everything warm on screen is dough, bread or heat.

Jobs: action and band `primary` (one job: load at the blue) · states `error` with a warning sign and words, good with a check and words · kinds `kind-1` country sour, `kind-2` brioche, `kind-3` dark rye, `kind-4` beetroot, `kind-5` cocoa cherry, `kind-6` spinach, always with the name · `heat` only for bread that is baking now · place: the shelf.

- `border` is for lines and the spare part of a bar, never text. `heat` takes near-black text.
- Dough colors and the oven mouth stay the same in dark; surfaces, text, band and action change to the `-dark` values. Both themes follow the system.

Details: inline

## Platform mapping
| token | iPadOS | Android |
|---|---|---|
| primary | app tint | `primary` (fixed seed: wallpaper colors would collide with the doughs) |
| selected | selected tab and row fill | `secondaryContainer` |
| surface | content background | `surface` |
| surface-raised | grouped content | `surfaceContainerLow` |
| control | fields, steppers | `surfaceContainerHigh` |
| body, title | SF Pro text styles | Roboto, M3 type scale |
| display | Fredoka | Fredoka |
| icons | SF Symbols (previews: Lucide, ISC, as stand-in) | Material Symbols Rounded |

## Typography
System face for everything people read or press. Fredoka (SIL Open Font License) only for times and amounts that decide something. Its width axis follows the dough: narrow at the start, full width at the band. Above an hour the value drops to 52 px. Running timers use fixed-width figures in the system face.

Details: inline

## Layout
- iPad 1180 × 820: tab bar in the top bar, 24 px margins. Android 1280 × 800: 96 dp rail, 64 dp top app bar.
- Night: shelf (one open slot of 456 px, the others share the rest, 104 px at least, then the shelf scrolls sideways), plan below. Time runs from now to 06:00, so the plan shows only what is left.
- Ovens: two decks stacked, rack oven beside them, as they stand in the room.
- Orders: list, one order, totals. Panels end where their content ends.

Details: inline

## Elevation & Depth
Tone separates surfaces. Shadow only on the tab bar, menus, sheet, message and drag handle.

Details: inline

## Shapes
Panels 28 · iPad controls are capsules · Android fields and menus 4, chips 8, bars 12. Jars are straight glass with a white rim.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| jar | — | ios-tablet.html, android-tablet.html | built |
| oven lane | — | both | built |
| oven mouth | — | both | built |
| rise stepper, temperature stepper | — | both | built |
| select and move menu | — | both | built |
| switch, check mark, filter, search, note | — | both | built |
| sheet, message with Undo | — | both | built |

- **Jar:** every jar has the same start line. Level = start × (1 + rise). The band sits at that dough's own target. Above the band the top goes flat. Drag the dough, press − and +, or use the arrow keys.
- **Guess and check:** rise between two checks is an estimate and says so. It moves by the minute, never by the second. Oven timers are real and tick.
- **Lane:** blue mark = at its band, bar = in the oven, fading tail = cooling. A red line joins mark and bar when they are more than 8 minutes apart.
- Selects, menus and fields are drawn per system and share the app's colors. No browser default anywhere.

## Motion
| moment | trigger | pattern | token | reduced motion |
|---|---|---|---|---|
| open a jar | tap | the jar grows in its place | shared element, 240 ms | instant |
| load, take out, move | button | the row closes up | 240 ms | instant |
| press, switch | touch | tint, knob moves | 120 to 160 ms | instant |
| drag the dough | finger | 1:1 | none | same |

Operating screen, level 1. Nothing loops.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Night | — | both files | built |
| Ovens | — | both files | built |
| Orders | — | both files | built |
| Start a dough | — | both files | built |

## Anti-slop ledger
**Signature:** the dough against the rubber band on its jar; the time beside it widens as the dough rises.

**Rejected defaults:**
- cream page, serif, rust accent: that somebody took care → the doughs themselves
- rows of equal timer cards: which one is next → baking order on one shelf, the open jar large
- round progress rings: how far along → the level in the jar
- wheat ears, rolling pins: nothing
- figure cards across the top: nothing

**Conventions:**
- Job: get every batch into the right oven at the right moment, for the baker on nights · compared: dough height against its band, and band time against oven time · answers first: how long until this dough goes in? · world: sample jars, rubber bands, blue gloves, deck ovens
- Tasks: load the next batch; check a rise and correct the guess; see whether the orders are covered
- Posture: transient, expert
- Use: dozens of short looks a night · floury hands · shared by two bakers
- Skeleton: three top-level sections; list and detail; native dialogs, menus and Undo
- Skin: the shelf, the jars, the oven mouths, the deciding numerals
- Packing: only bread that is out of the oven can be ticked off
- Words: "band", not "target"; "rise", not "progress"; "load" and "take out", not "start" and "finish"

**Open problems:**
- The loads, checks and notes live in memory only: a reload starts the sample night again · both files · 2027-01-01

**Deliberate exceptions:**
- `font-reflex`: Fredoka — its width axis shows the rise, figures only · brief · 2027-01-01
- `backdrop-blur`: tab bar on iPad — stands in for the system's own glass bar, solid under Reduce Transparency · platform · 2027-01-01
- `icon-missing`: search field — the icon is there, built by the script, so the scanner does not see it · brief · 2027-01-01
- `snackbar-place`: in the top bar on both systems — lower down it would cover a lane or an oven timer · brief · 2027-01-01

## Do's and Don'ts
- Do: keep blue for the app and warm colors for food and heat.
- Do: say "estimated" beside every rise nobody has just looked at.
- Do: give each warning its next step.
- Don't: use the solid action blue for navigation or selection.
- Don't: tick an estimate by the second.
- Don't: show a dough color without its name.
- Don't: put glass on panels, or one system's controls on the other.
