---
version: alpha
name: Loam
description: Marketing site for a 12-plot soil-test kit; the hero is a labelled soil core whose horizons carry the real readings.
colors:
  primary: "#a01650"
  primary-press: "#8f1244"
  canvas: "#edf0f1"
  surface: "#fafbfb"
  surface-raised: "#ffffff"
  surface-sunken: "#e1e6e8"
  surface-tint: "#f3f5f6"
  on-surface: "#1c2328"
  muted: "#4f5b63"
  border: "#c3ccd1"
  control-border: "#65727a"
  focus: "#a01650"
  soil-o: "#2a2623"
  soil-a: "#4a3b30"
  soil-b: "#8d6e43"
  soil-c: "#c4bca8"
  ph-acid: "#f3a81f"
  n-step-2: "#efbcc6"
  p-step-3: "#7fb0d6"
  k-step-5: "#9a5f10"
typography:
  display:
    fontFamily: Archivo
    fontSize: 52px
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: -0.012em
  heading:
    fontFamily: Archivo
    fontSize: 38px
    fontWeight: 600
    lineHeight: 1.1
  title:
    fontFamily: Archivo
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: Public Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: Public Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 2px
  md: 4px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 44px
  xl: 96px
components:
  button-order:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface-raised}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 24px
  button-quiet:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 44px
  reading-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 84px
---

## Overview
Library: none (demo) · Status: draft · Direction: the soil core

A light, mineral-grey page for garden coordinators. The first viewport is a vertical soil core with its horizons (O, A, B, C), Munsell notation and a depth ruler; a box marks the top 15 cm the kit reads, and five readings fan out to the right with the amount to add per square metre.

## Colors
Source: neutrals from the Munsell gley (cool blue-grey) page; soil chips from Munsell 10YR and 2.5Y notation; reading chips from the printed colour cards a pH and NPK kit uses (universal-indicator orange for pH 5.5, pink, blue, amber ramps); accent `#a01650` is the phenol-red / phenolphthalein end of the indicator card, deepened to 7.4:1 on the page. Picked by the owner's delegation, direction bundle "the soil core".

Contrast: on-surface on canvas 13.9:1, muted on canvas 6.1:1, white on primary 7.7:1, primary on canvas 6.7:1, control-border on white 4.95:1.

## Typography
Archivo (variable, wdth and wght, OFL) for headings, readings and numerals at 88–96% stretch, the narrow engraved feel of a plot stake or a soil-survey legend. Public Sans (variable, OFL) for body and UI. Both are saved in `assets/fonts/`. Measure of body copy about 34em; web UI text never below 14px.

## Layout
1312px content width on a 1440 canvas, 64px gutters. Sections alternate canvas, sunken, canvas, surface, canvas. Hero is a 360px copy column plus a 908px core figure. Spacing scale 8 · 16 · 24 · 44 · 96.

## Elevation & Depth
No shadows. Depth is tonal: canvas, surface, sunken, and full 1px borders on containers.

Details: inline

## Shapes
Radius 2px on chips and tags, 4px on buttons, inputs, rows and cards. The tube is 5px at the top, 14px at the closed bottom, like a real core sleeve.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| order button, quiet button, reading row, report table, kit list, order panel | none | demos/web-01-loam/index.html | built |

## Motion
Level 1 only: 120 ms background and colour change on buttons, behind `prefers-reduced-motion: no-preference`. Smooth anchor scrolling under the same query. Nothing is hidden at rest and nothing depends on scripts, except the quantity total in the order panel, which also works unscripted for the default of one kit.

## Screens
| screen | file | source | status |
|---|---|---|---|
| Home | none | index.html | built |

## Anti-slop ledger
**Signature:** the hero is a soil core sample: four labelled horizons with Munsell notation and a depth ruler, the top 15 cm boxed as what the kit reads, five reading chips fanning out with the amount to add.

**Rejected defaults:**
- cream paper and terracotta wave-2 editorial (and its next default, sage/olive green) → Munsell gley greys with a phenol-red accent
- generic green "garden" accent (and its next default, teal) → indicator-card crimson
- centered hero with pill and two buttons (and the split hero with a tilted screenshot) → a left copy column beside a drawn core and its readings
- three icon feature cards (and bento) → a sample report table and a kit list with counts
- testimonials, logo strip, FAQ, three-tier pricing (and a single "most popular" plan) → one price, one shipping line, one honest limits box
- Inter / reflex free-font set (and Geist) → Archivo and Public Sans by role

**Conventions:**
- Tasks: understand what the kit tells you in one look; see a report; order the 12-plot kit with price and shipping stated.
- Posture: transient · novice (brief)
- Skeleton: solid top bar with home link and in-page section links; one primary action ("Order the 12-plot kit") repeated at hero and order panel; native radio group for quantity; plain summary list with total before tax; no modal.
- Skin: the core figure, the colour-card strips in the report, the vial rack drawing, the plot map with a stake.

**Deliberate exceptions:**
- none

## Do's and Don'ts
- Do keep readings real: every chip colour in the hero is the chip in the report.
- Do state price, shipping and limits plainly; keep the order action named by outcome.
- Do carry state by text and shape as well as colour (zone labels, outlined matched chip, check mark on the selected quantity).
- Don't add testimonials, logos, ratings, "popular" badges, countdowns or stock claims.
- Don't use cream, terracotta, a green accent, gradients, glass, one-sided borders or emoji icons.
- Don't number steps 01/02/03; name them by the verb.
- Don't animate the core or the report on scroll.
