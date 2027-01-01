---
version: alpha
name: Stitchmark
description: A phone app that keeps a hand knitter's place in a pattern and draws the knitting as it should look right now.
settings:
  status: confirmed 2027-01-01
  targets: [ios, android]
  look: mixed
  look-source: user
  look-scope: [content]
  market: global · suggested
  density: regular
  icon-set: platform
  icons: balanced
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: platform
  preview-devices: [iPhone 18 Pro, Pixel 11]
colors:
  surface: "#DDE5F7"
  surface-raised: "#F7F9FE"
  surface-sunk: "#C9D4EE"
  surface-pressed: "#EEF2FB"
  on-surface: "#141A3C"
  muted: "#4A5377"
  border: "#AEBBDC"
  primary: "#FFD21F"
  primary-pressed: "#F2C200"
  on-primary: "#141A3C"
  accent: "#2A3EA8"
  on-accent: "#FFFFFF"
  accent-soft: "#C6D1F4"
  error: "#A32513"
  focus: "#2A3EA8"
  control-off: "#76819F"
  surface-dark: "#12173A"
  surface-raised-dark: "#1F2650"
  surface-sunk-dark: "#0B0F2A"
  surface-pressed-dark: "#181E45"
  on-surface-dark: "#EEF1FC"
  muted-dark: "#AEB8DC"
  border-dark: "#3E487C"
  accent-dark: "#AFBDFF"
  on-accent-dark: "#141A3C"
  accent-soft-dark: "#333E7C"
  error-dark: "#FF9C8B"
  kind-1: "#2A3EA8"
  kind-2: "#EDEEE7"
  kind-3: "#D43A21"
  kind-4: "#6BC7A2"
  kind-5: "#257A63"
  kind-6: "#A9A0E6"
typography:
  row-letters:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 72px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.01em
  row-number:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 38px
    fontWeight: 800
    lineHeight: 1.26
    letterSpacing: -0.01em
  action:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 28px
    fontWeight: 800
    lineHeight: 1.15
  answer:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 24px
    fontWeight: 800
    lineHeight: 1.2
  body:
    fontFamily: "-apple-system (iOS), Roboto (Android)"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.45
  support:
    fontFamily: "-apple-system (iOS), Roboto (Android)"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.35
rounded:
  key: 8px
  tile: 14px
  list-ios: 26px
  list-android: 16px
  sheet-ios: 38px
  sheet-android: 28px
  full: 999px
spacing:
  hair: 2px
  xs: 4px
  tile-gap: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  xxl: 24px
icons:
  row: "list (iOS stand-in) / format_list_numbered"
  chart: "grid (iOS stand-in) / grid_on"
  notes: "note (iOS stand-in) / sticky_note_2"
  yarn: "ball (iOS stand-in) / scale"
  undo: "arrow back (iOS stand-in) / undo"
components:
  row-done:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    height: 88px
  button-main:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.full}"
    height: 50px
---

## Overview
Direction: "Does mine look like this?" (bundle 1, Recommended, taken by the user's standing answer).

The work hangs from two needles across the screen, in the pattern's own yarns, and grows one row with every tap. Above it stands the row to knit, in letters that can be read from a lap. Clear, loud in color where the yarn is, quiet everywhere else.

Other bundles, not picked: "What do I knit now?" (letters only) · "How far is the next change?" (a tape of rows to go).

## Colors
Source: direction bundle 1, built from the subject: dyed wool, steel needles and the yellow plastic ring that marks a place.

Jobs: action and place `primary`, the ring marker (Row done, the group you are on, your row in the chart, the need line on a ball) · other controls `accent` · states `error`, always with a sign and words · kinds `kind-1` to `kind-6` are yarns, never UI, each with its letter A to D.

- `primary` is weak on light surfaces: it always carries a dark `on-primary` outline.
- Dark theme follows the system. Yarn and `primary` stay the same, because wool does not change at night.
- Knitting is shaded with a darker and a lighter step of each yarn (`data.js` values `d`, `l`).

Details: inline

## Platform mapping
| token | iOS | Android |
|---|---|---|
| accent | app tint, selected tab, switches | `primary` role |
| accent-soft | selected tab fill, tonal buttons | `secondaryContainer` |
| surface / raised | grouped background / inset list | `surface` / `surfaceContainerLowest` |
| primary | prominent product button | product button, size L (96 dp) |
| body type | SF Pro text styles | Roboto, M3 ramp |
| row letters | Atkinson Hyperlegible Next | the same |

Dynamic color is off: yarn colors must stay true beside the interface. Cost: the app does not take the wallpaper's palette.

## Typography
Atkinson Hyperlegible Next (SIL Open Font License) for what is read at arm's length: row letters, row number, the big button, weights. It was drawn so that 1 and l, 6 and 8, B and 8 do not get mixed up. Everything else uses the system face.

The row letters grow until the groups fill a fixed area, at most three lines; the reader's size setting changes the cap. In color work the number is heavy and the yarn letter lighter.

Details: inline

## Layout
Four sections for the open project: Row, Chart, Notes, Yarn. The title switches projects. The needle stays at one height on the Row screen, so the big button never moves. Side margin 16. Density regular, with oversized targets for the two counting buttons: a phone used with busy hands. Insets: iOS 54 top, 34 bottom; Android 48 top, 24 bottom (approximate).

Details: inline

## Elevation & Depth
Tone separates surfaces. Shadow only on what floats: tab bar, menu, notice, look bar, FAB.

Details: inline

## Shapes
Stitch groups 14. iOS: capsules and concentric sheets. Android: M3 corner scale, list items 4 inside a 16 group, sheet 28, big button 28.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| live knitting | — | `work()`, `knitted()` in both files | built |
| stitch group | — | `tiles()` | built |
| Row done, Back | — | `.go`, `.back` | built |
| chart with look bar | — | `chartView()` | built |
| yarn balls with need line | — | `cakes()` | built |
| sheet, select, stepper, slider, switch, segmented, color swatches | — | `SHEETS`, `select()`, `step()` | built |
| notice with Undo | — | `toast()` | built |

- The whole knitting is one button; the yellow label inside it shows where the thumb goes.
- Numbers: a stepper that also takes typing. Menus open from their field in the platform's form.

## Motion
| moment | pattern | token | reduced motion |
|---|---|---|---|
| row done | the work drops by one row | 260 ms, `cubic-bezier(.2,.8,.2,1)` | instant |
| back | the work rises by one row | the same | instant |
| sheet | rises 40 px | 280 ms, the same curve | instant |
| press | tone or 2% scale | instant | tone |

Row, Chart, Notes, Yarn: operating, level 1.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Row | — | `rowView()` | built |
| Chart | — | `chartView()` | built |
| Notes | — | `notesView()` | built |
| Yarn | — | `yarnView()` | built |
| Projects, New project, Reading, Go to row | — | `SHEETS` | built |

## Anti-slop ledger
**Signature:** two needles meet at your place in the row, over the knitting as it should look now. Tap a group and the needles meet there.

**Rejected defaults:**
- cream page, serif headline, clay accent: that somebody took care → the drawn wool
- a counter with one giant number: which row → the row itself is largest, the number names it
- progress ring: how far → "47 of 96" and the length of the work
- ball-of-wool mascot, hearts, gingham: nothing

**Conventions:**
- Job: knit the next row right, for a knitter who looks up for a second · compared: the work in their hands against the pattern · answers first: what do I knit now? · world: stitches, needles, ring markers, charts, yarn balls
- Tasks: count a row; read the row; check chart, note or yarn
- Posture: transient, many short looks · intermediate to expert
- Use: every few minutes for hours; interrupted by stops, talk and dropped stitches; no connection needed [suggested]
- Skeleton: tab bar (iOS), navigation bar (Android); system sheets; settings apply at once; Undo on deletes and moves
- Skin: the knitting, the stitch groups, the yarn balls
- Words: "row" for flat work and "round" for work in the round; "your place"; "note"; "ball"

**Open problems:**
- iOS glyphs are simple open stand-ins for SF Symbols. Use the system set in a native build.
- Insets, Island and punch-hole are approximate.
- Yarn use rests on an estimated 0.0175 g a stitch until a ball is weighed.

**Deliberate exceptions:**
- `backdrop-blur` — the iOS tab bar is glass over content · platform · 2027-01-01
- `one-sided-divider` — iOS inset lists draw them · platform · 2027-01-01

## Do's and Don'ts
- Do: keep yellow for the place and the row button.
- Do: give every yarn its letter wherever its color carries meaning.
- Do: show wrong-side rows from left to right, as they are knitted.
- Don't: put a number larger than the row's letters on the Row screen.
- Don't: move the row button when notes or messages appear.
- Don't: use yarn colors for states or controls.
- Don't: show an estimated weight without "about" or the estimate line.
