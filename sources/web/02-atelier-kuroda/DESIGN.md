---
version: alpha
name: Atelier Kuroda
description: Editorial shop for a made-up Kyoto maker of hand-forged kitchen knives, led by the steel and drawn at one scale.
settings:
  status: confirmed 2026-12-31
  targets: [web]
  market: global · suggested
  density: regular
  icon-set: Material Symbols Sharp, regular, Apache 2.0 — cut corners match the folded paper and the blade tips
  icons: essential
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: [374, 680, 900, 1180]
  viewports: [320, 360, 390, 768, 1280, 1440, 1920]
  container: 1440px
colors:
  surface: "#DCE5E1"
  surface-raised: "#F1F5F3"
  on-surface: "#15211C"
  muted: "#475650"
  border: "#B2C0B9"
  border-strong: "#64756D"
  primary: "#0E5A41"
  primary-hover: "#0A4532"
  on-primary: "#FFFFFF"
  primary-pale: "#CBDDD4"
  error: "#A3231B"
  error-pale: "#F6DFDB"
  focus: "#0E5A41"
  kind-1: "#F2C62B"
  kind-2: "#A5B0B5"
  kind-3: "#FBFCFA"
  kind-4: "#14275C"
  kind-5: "#2B5FC7"
  on-kind-light: "#15211C"
  on-kind-dark: "#FFFFFF"
  surface-dark: "#121A17"
  surface-raised-dark: "#1E2925"
  on-surface-dark: "#E4ECE8"
  muted-dark: "#A3B3AC"
  border-dark: "#36443E"
  border-strong-dark: "#75897F"
  primary-dark: "#7FD1B0"
  primary-hover-dark: "#9ADFC3"
  on-primary-dark: "#0A1F17"
  primary-pale-dark: "#24423A"
  error-dark: "#FF9C91"
  error-pale-dark: "#40221F"
  focus-dark: "#7FD1B0"
  kind-1-dark: "#E3B81F"
  kind-2-dark: "#939FA5"
  kind-3-dark: "#E6EBE8"
  kind-4-dark: "#223B85"
  kind-5-dark: "#3060C2"
typography:
  display:
    fontFamily: Murecho
    fontSize: 88px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.03em
  heading:
    fontFamily: Murecho
    fontSize: 46px
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: -0.015em
  name:
    fontFamily: Murecho
    fontSize: 23px
    fontWeight: 800
    lineHeight: 1.15
  body:
    fontFamily: Murecho
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Murecho
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.5
  prose:
    fontFamily: Kaisei Tokumin
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.62
rounded:
  sm: 2px
  md: 3px
spacing:
  s2: 2px
  s4: 4px
  s6: 6px
  s8: 8px
  s12: 12px
  s16: 16px
  s20: 20px
  s24: 24px
  s28: 28px
  s32: 32px
  s40: 40px
  s48: 48px
  s64: 64px
  s88: 88px
icons:
  bag: shopping_bag
  close: close
  selected: check
  more: add
  less: remove
  expand: keyboard_arrow_down
  filter: tune
  back: arrow_back
  problem: error
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 8px 20px
    height: 44px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 8px 20px
    height: 44px
  field:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 8px 12px
    height: 44px
  list-option:
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 44px
  list-option-active:
    backgroundColor: "{colors.primary-pale}"
  knife-row:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.md}"
  bag-panel:
    backgroundColor: "{colors.surface}"
    width: 480px
---

## Overview
Direction: "named by its paper"

Japanese knife steels are known by the colored paper the mill wraps them in. The shop is built on that: five sheets of paper, and a blade standing in or drawn out of each. A visitor picks the paper first, then the shape. The page is calm and cool, the papers carry all the strong color, and the blades are drawn from their own measurements so that lengths can be trusted.

## Colors
Source: direction bundle 1, built from the subject (steel wrappers, whetstone grey-green, camellia leaf). Taken as the recommended option, which the brief accepted in advance.

Jobs: action `primary` (camellia leaf green, the oil that keeps a blade from rusting) · states `error`, everything else in plain words · kinds `kind-1` = Yellow No. 2, `kind-2` = Silver No. 3, `kind-3` = White No. 2, `kind-4` = Blue Super, `kind-5` = Blue No. 2, each always with its name in words · place: the papers.

- A paper color never means anything but its steel. It is never used for a button, a state or a band of the page.
- Green is only for pressing, choosing and focus.
- Text on yellow, silver and white paper is `on-kind-light`, on the two blues `on-kind-dark`. The folded flap is a 10% lighter step; text that crosses it still passes 4.5:1.
- Limits: `border` is 1.5:1 on `surface`: lines only, never the edge of a control. `border-strong` is 3.8:1 on `surface` and 4.4:1 on `surface-raised`: edges, never text. `kind-1`, `kind-2` and `kind-3` are 1.1 to 2.0:1 on both surfaces: areas that carry their name, never text, a line or a small mark alone. `kind-4-dark` is 1.7:1 on `surface-dark`: the same. `muted` is 5.5:1 or more on every light surface: text.
- Both themes ship. They follow the device, with a switch in the footer. In the dark theme the paper stays paper: slightly toned down, never inverted. Blade metal does not change, only its outline (`#2C3633` light, `#94A59F` dark).

Blade metal (drawings only): forge scale `#262D2B #3B4341 #4A5350` · polished `#8C9896 #B9C4C1 #9DA9A6` · hammered `#75817E #A3AFAC #8D9996` · pear-skin `#7F8A87 #98A3A0 #8A9592` · bare edge `#AAB6B3 #DDE5E2 #C3CECB`. Handles: magnolia `#E3CD9C #D2B67C #C09F62`, burnt chestnut `#5B4436 #46332A #33251F`, walnut `#8A5E3F #74492F #5C3823`.

Details: inline

## Typography
Murecho carries headings, labels and data. It is a sans with Latin and Japanese in one design, so "White No. 2" and 白紙二号 sit together like a printed label. Kaisei Tokumin, a serif with cut, chisel-like ends, is for sentences that are read: intros, notes and the workshop text. Both are on Google Fonts, listed there under the SIL Open Font License; check the license file before you ship. Fallbacks: Hiragino Sans, Noto Sans JP, system-ui; Hiragino Mincho, Noto Serif JP, Georgia.

- The first headline runs from 38 to 88 px and is always the largest text in view. Section headings run from 30 to 46 px.
- Numbers use tabular figures. Prices are whole yen: ¥58,000.
- Japanese is used only for the real names of the steels and the maker's mark, never as decoration. It is marked `lang="ja"` and always stands beside the English name.
- Smallest text: 14 px, and 12 px for the short line on the phone papers.

Details: inline

## Layout
- Content is at most 1440 px wide with 40 px at the sides (28 under 1180, 16 under 680). The papers of the first view run edge to edge, up to 1920 px.
- **One scale.** Blades are drawn in millimetres. In the first view `--mm` comes from the window's height; in the rows the picture column is 330 mm wide. Never stretch one blade to fill its place.
- Two tones separate the page: `surface` and `surface-raised` take turns by section. No lines between sections.
- Space comes from one scale: 2, 4, 6, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64, 88 px. Sections have 88 px above and below, 64 under 900, 48 on a phone.
- Breakpoints: 1180 narrower side columns · 900 one column, the steel table turns into one list per question · 680 phone header, filters behind a button, the first five knives and "Show all" · 374 tighter header.

| region | phone | tablet | desktop |
|---|---|---|---|
| navigation | Menu button, full-screen list | all links | all links |
| first view | text above, five blades and papers below | text over the three short blades | the same |
| filters | papers in two columns, the rest behind "Filter and sort" | all visible | papers in one line, the rest in one bar |
| knife row | paper at the left edge, blade over name and price | blade row, actions under it | paper, blade, actions side by side |
| steel table | question by question | question by question | five columns |
| comparison | knives above their values | two or three columns | two or three columns |
| bag | full width | 480 px panel | 480 px panel |

Details: inline

## Elevation & Depth
Tone only: a raised thing is one step lighter. Open lists and the comparison bar add a full 1 px `border-strong`. The bag dims the page behind it. No shadows.

Details: inline

## Shapes
3 px on controls, rows and panels, 2 px on small parts inside them, a circle only for radio buttons. Paper has a slanted top edge and one diagonal fold. The fold is the only ornament.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| paper (color, fold, name) | — | index.html | built |
| knife-row | — | index.html | built |
| steel-filter | — | index.html | built |
| select | — | index.html | built |
| shape-menu (checkboxes) | — | index.html | built |
| length-slider (two handles) | — | index.html | built |
| checkbox, radio, segmented | — | index.html | built |
| text-field with help and error | — | index.html | built |
| comparison (slots, outlines, table) | — | index.html | built |
| comparison bar | — | index.html | built |
| bag panel (bag, delivery, received) | — | index.html | built |
| question (details) | — | index.html | built |

- **Every control is the shop's own, open and closed.** The select is a button with a list: arrows, Home, End, type to find, Enter, Esc. Its open list, the shape menu and the country list share one panel style and one 44 px option.
- A chosen filter shows a check mark and a full outline, never color alone.
- One filled button per view. "Add to bag" is an outline in the rows and filled on the knife's own page.
- Errors stand under their field with an icon and say what to enter. Input is always kept.
- Removing a knife offers Undo in the same place.
- Stock is one of three sentences: "3 ready to ship", "Forged to order, 9 weeks", "None left, next batch March 2027".

## Motion
| moment | what happens | duration, easing | reduced motion |
|---|---|---|---|
| point at a row or a standing blade | the blade moves 10 px out of its paper | 200 ms, cubic-bezier(.2,0,0,1) | nothing moves |
| open a knife | the knife is drawn the last 16 px out of the paper | 300 ms, cubic-bezier(0,0,0,1) | it is there |
| open and close the bag | slides in from the right | 300 ms in, 220 ms out | appears |
| open a list | grows from .96 at its button | 150 ms | appears |
| hover, press | color only | 100 ms | same |

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| shop: steels, knives, comparison, workshop, care | — | index.html | built |
| knife | — | index.html#/knife/… | built |
| bag, delivery details, order received | — | index.html (panel) | built |

Chosen filters live in the address (`?steel=blue&shape=gyuto&sort=low`). Bag, comparison, country and theme are remembered on the device.

## Anti-slop ledger
**Signature:** a blade standing in, or drawn out of, the colored paper its steel is named after, all at one scale.

**Rejected defaults:**
- cream paper, brush serif and a red seal: that it comes from Kyoto → the real names of the steels, and the address
- one knife lying diagonally on black: what the shop sells → five blades standing at true length, each one a filter
- photo card grid: how the knives differ in size → rows on a shared ruler
- star ratings and quotes: whether to trust it → measurements, waiting times and care in plain words
- five-dot ratings for sharpness: how the steels differ → weeks between sharpenings, minutes on the stone

**Conventions:**
- Job: find the knife whose steel suits how you cook and how you clean up · compared: the five steels against each other, then two or three knives · answers first: which steel is mine? · world: steel wrappers, whetstones, magnolia, camellia oil
- Tasks: choose a steel and narrow the list · compare two or three knives · put one in the bag and send the order
- Posture: occasional · novice to intermediate
- Use: a few visits before one purchase, 5 to 15 minutes, laptop first, phone second [suggested]
- Skeleton: links at the top, bag at the top right, slide-over bag, filters above the list, Back returns to the same place in the list
- Skin: the papers, the drawn blades, the voice
- Words: knife, not product · steel, not material · paper, for the color of a steel · bag, not cart · forged to order, not pre-order · letters on the blade, not engraving
- Select: an own list in place of the native one, open and closed, because the user asked that every menu match the shop; full keyboard use and roles are built in

**Open problems:**
- Steel compositions are from general knowledge and were not checked against the mill's data sheets · index.html, `STEELS` · 2026-12-31
- The knives have no photographs. A real shop needs them beside the drawings · knife page · 2026-12-31

**Deliberate exceptions:**
- `off-scale-spacing`: 148px — room for the name above the knife on its own page · brief · 2026-12-31
- `off-scale-spacing`: 76px — the phone row's text starts 16 px after its 60 px paper · brief · 2026-12-31
- `off-scale-spacing`: 24px 24px 24px max — the paper runs to the screen edge, its text keeps to the 1440 px page · brief · 2027-01-01

## Do's and Don'ts
- Do draw every blade from its measurements, at the scale of its neighbors.
- Do write a consequence before a number: "Spots within an hour" before "62 HRC".
- Do say the whole cost before asking for an address.
- Don't use a paper color for anything but its steel.
- Don't add cream backgrounds, red seals, brush lettering, waves or ember glow.
- Don't add shadows, gradients behind text, glass or rounded cards.
- Don't put a colored line on one side of a box.
- Don't invent reviews, ratings, counters or deadlines.
- Don't let a browser's own list, checkbox or slider show through.
- Don't fill a second button in the same view.
