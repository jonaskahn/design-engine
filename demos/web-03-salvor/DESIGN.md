---
version: alpha
name: Salvor
description: Marketplace for architectural salvage; browse results and an open lot side by side, with a fit check of each piece against the buyer's measured opening, drawn to scale beside a tape measure.
colors:
  primary: "#2b3332"
  canvas: "#e6e9e7"
  panel: "#f5f6f4"
  panel-2: "#ebeeec"
  selected: "#dfe6e2"
  on-surface: "#1d2423"
  muted: "#475250"
  border: "#c7cecb"
  border-strong: "#66726f"
  slate: "#2b3332"
  slate-wall: "#384240"
  slate-void: "#1f2625"
  chalk: "#f1f2ec"
  chalk-dim: "#b9c1bc"
  tape: "#f2c316"
  tape-soft: "#faefbd"
  tape-edge: "#bf9a00"
  tape-ink: "#161a12"
  success: "#1f6b45"
  success-bg: "#dbeadf"
  warning: "#7a4300"
  warning-bg: "#f5e2c6"
  error: "#9b2c1f"
  error-bg: "#f3dbd6"
  focus: "#1d2423"
typography:
  ui:
    fontFamily: Barlow Semi Condensed
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  ui-small:
    fontFamily: Barlow Semi Condensed
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  title:
    fontFamily: Barlow Semi Condensed
    fontSize: 28px
    fontWeight: 600
    lineHeight: 32px
  stencil:
    fontFamily: Big Shoulders Stencil Display
    fontSize: 28px
    fontWeight: 800
    letterSpacing: 0.12em
  typed:
    fontFamily: Courier Prime
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  s: 4px
  m: 6px
  l: 8px
spacing:
  s1: 4px
  s2: 8px
  s3: 12px
  s4: 16px
  s5: 24px
  s6: 32px
components:
  button-primary:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.m}"
    height: 40px
    padding: 8px 16px
  fit-badge-ok:
    backgroundColor: "{colors.success-bg}"
    textColor: "{colors.success}"
    rounded: "{rounded.s}"
    padding: 4px 8px
  opening-card:
    backgroundColor: "{colors.tape-soft}"
    rounded: "{rounded.l}"
    padding: 16px
---

## Overview

Salvor is a marketplace for reclaimed doors, windows, flooring, fireplaces and fixtures, sold by yards and by individuals. The render is one viewport of the browse-and-compare screen: filters, ranked results, and the open lot beside them. Posture: occasional buyers with a tape measure in hand; the language is plain about what is missing, repaired and approximate.
Density: regular · Market: UK (en-GB, mm, GBP, miles) · Icon set: Tabler outline, MIT, 1.75 px stroke at 20 px (hand-tool, technical, matches Barlow's stem weight) · Text direction: ltr

## Colors

Source: roofing slate (chrome and the drawing stage), limewash (canvas and panels), a chalked lot number (type on slate), and a steel tape measure in tape yellow. Yellow appears only where the buyer's own measurement appears: the opening card, the dashed opening on the drawing, the tape. Status colours (green, amber, red) each pair with an icon and a word. Neutrals are tinted toward slate. Light theme only: the audience measures openings in daylight. Details: inline.

## Typography

Roles: Barlow Semi Condensed for the interface and numbers (railway-signage proportions, narrow enough for dimension strings); Big Shoulders Stencil Display for lot numbers and the wordmark only (stencil-cut yard labelling); Courier Prime for the demolition tag only (a typed slip). All three are OFL files saved in `assets/fonts/`. Body text is 15 px with 1.5 leading; the smallest text anywhere is 14 px. Figures use tabular numerals.

## Layout

Top bar 56 px. Three panes at 1440: filter rail 208, results flexible (about 560), detail 648. Results are rows, not cards, so the comparable fields (size, material, grade, yard, distance, price, fit) stay in the same place on every row. The list and the facet column continue under their pane edge; nothing else scrolls in the render. At 1240 and below the rail becomes a strip above the panes; at 1100 the panes stack; at 720 the top bar and rows reflow to one column. Spacing is the `s1..s6` scale only (4/8/12/16/24/32).

## Elevation & Depth

None. Panels are tonal steps off the canvas; no shadows, no glass, no blur.

## Shapes

Radius 4 for badges, 6 for controls and chips, 8 for panels. Full 1 px borders only.

## Components

Search bar; opening card (saved opening, width and height in mm); facet groups with counts; applied-filter chips; result row with a slate tile (lot number, door drawn on the shared 0.03 px/mm scale against mini tape ticks), size line, grade and yard, price and a fit badge; detail with the stage drawing, fit arithmetic table, demolition tag, condition list, collection options with a postcode error, and a footer with price and actions.

## Motion

Feedback only (hover and focus fills, 100 to 150 ms). No render depends on motion; nothing sits at opacity 0.

## Screens

| screen | file | status |
|---|---|---|
| Browse and compare, lot 0418 open | index.html (build.mjs, styles.css) | built |

## Anti-slop ledger

**Signature:** the stage in the open lot. The piece is drawn to scale inside the buyer's own dashed opening, beside a real tape measure from the floor, with the yard's chalked lot number on a slate tile on every row and a typed demolition-date tag.

**Rejected defaults:**
- Photo-card grid with heart icons and a price pill (next default: bento or masonry grid) -> comparison rows with aligned fields and a drawing per piece.
- Cream and terracotta "reclaimed" look (wave 2) -> cool limewash and slate, with tape yellow reserved for measurements.
- Rustic wood-texture and serif heritage styling (next default: artisan editorial) -> signage and yard-label type, no textures.
- Star ratings, "only 1 left", countdowns, "selling fast" (floor) -> only dates, grades, millimetres and the yard's own words.
- Sparkle "AI match" for fit -> the arithmetic, shown line by line.
- Hero banner with a headline and a search pill -> the browse screen itself.

**Conventions:**
- Tasks: 1 find a piece that fits an opening (filter by measured size, era, material, condition); 2 judge it honestly (provenance, condition, true size, what is missing); 3 arrange collection or delivery of a heavy item.
- Posture: occasional, intermediate; regular density.
- Skeleton: top bar with home, search and main navigation; filter rail left with counts and applied chips; result rows with sort; selected row opens its detail beside the list; labelled form fields with inline errors; primary action trailing in the footer.

**Deliberate exceptions:**
- `tight-padding`: .fit badge 4px 8px — a status badge is an inline label sized by its 20 px line box · brief · 2026-12-12
- `tight-padding`: .iconbtn — a 40 px square button whose 20 px icon is centred by flex, so side padding is 0 by design · brief · 2026-12-12
- `tight-leading`: .price-l — 28/32 display price, a heading-scale figure, not running text · brief · 2026-12-12
- `one-sided-divider`: .list li + li, .fit-table tr + tr — structural row separators between rows of a list and table · platform · 2026-12-12

## Do's and Don'ts

Do
- Compute every fit and count from the measured opening and the listing data; show the subtraction.
- Keep tape yellow for things the buyer measured; keep status colour paired with an icon and a word.
- Say what is missing, repaired and approximate in plain words, with the yard's own judgement named as such.
- Keep rows comparable: same fields, same positions.

Don't
- Add star ratings, stock counters, countdowns, "popular" badges, or invented buyers.
- Use wood textures, serif heritage styling, cream and terracotta, or a photo-card grid.
- Use one-sided accent borders, glass, gradients, emoji, or a second icon set.
- Show a sparkle or "smart match" in place of the arithmetic.
- Use Archivo, Sofia Sans, Atkinson, Newsreader, Public Sans, Libre Caslon, or IBM Plex.
