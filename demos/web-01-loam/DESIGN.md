---
version: alpha
name: Loam
description: Marketing site for a 12-plot soil-test kit; the hero is the allotment site plan, every plot shaded by its pH band and labelled with its result and action.
colors:
  primary: "#ff6a13"
  primary-press: "#f05a00"
  on-primary: "#17202b"
  paper: "#f5f7f4"
  surface-raised: "#fcfdfb"
  surface-sunken: "#e5ecf2"
  on-surface: "#17202b"
  muted: "#4a5663"
  link: "#2c5f93"
  border: "#c8d0d6"
  control-border: "#6a7784"
  focus: "#17202b"
  band-acidic: "#f6cdb2"
  band-right: "#dfe8b4"
  band-alkaline: "#c3d4ea"
  ph-5-5: "#f3a81f"
  n-step-2: "#efbcc6"
  p-step-3: "#7fb0d6"
  k-step-5: "#9a5f10"
typography:
  display:
    fontFamily: Sofia Sans Semi Condensed
    fontSize: 60px
    fontWeight: 600
    lineHeight: 1.04
  heading:
    fontFamily: Sofia Sans Semi Condensed
    fontSize: 42px
    fontWeight: 600
    lineHeight: 1.12
  title:
    fontFamily: Sofia Sans Semi Condensed
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 2px
  md: 4px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section-gap: 64px
  section: 96px
components:
  button-order:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 24px
  button-quiet:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 44px
  plot-cell:
    backgroundColor: "{colors.band-right}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    height: 136px
---

## Overview
Library: none (demo) · Status: draft · Direction: the site plan
Density: regular · Market: US English, USD, metric units · Icon set: none (one inline Lucide check path)

A cool blueprint-paper page for garden coordinators. The first viewport is the allotment society's site plan: 12 plots in two rows either side of the main path, each shaded by its pH band and labelled with its result and what to add, one outlined as the plot reported below. Layout archetype: split-screen sticky narrative (a pinned plot drawing beside five verb-named stages; the report beside a pinned shopping list), bent so the sampling act comes before the result.

## Colors
Source: a surveyor's blueline print on bond paper (cool paper, ink, blue pen), a flagged survey stake (orange `#ff6a13`) and the printed universal-indicator card (the three pH bands and the chip ramps). Picked by the owner's delegation, direction "the site plan".

Contrast: on-surface on paper 15.25:1, muted on paper 6.96:1, muted on sunken 6.28:1, link on paper 6.16:1, on-primary on primary 5.73:1 (4.83:1 on hover), on-surface on bands 10.9 to 12.8:1, muted on bands 4.97 to 5.83:1, control-border on raised 4.49:1 (structural border; states use ink outlines).

## Typography
Sofia Sans Semi Condensed (variable, OFL) for headings, plot labels and numerals: the lettering of survey plans and seed packets. Atkinson Hyperlegible Next (variable, OFL) for body and UI, for outdoor, phone-in-the-sun legibility. Both in `assets/fonts/`. Body 18 px at 1.6, lede 20 px, small 16 px, nothing under 14 px. Measure of running text about 36 to 46em.

## Layout
1312 px content width on a 1440 canvas, 64 px gutters. Spacing scale on 4 and 8: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96. In-group gaps 4 to 24, group gaps 48 to 64, section padding 96. Hero is a 440 px copy column plus a 680 px site sheet. Sections alternate paper, sunken, paper, sunken, paper. Below 1180 px everything stacks and the sticky columns release; below 760 px plots go three per row.

## Elevation & Depth
No shadows. Depth is tonal (paper, raised, sunken) and full 1 px borders in `control-border` on containers. Selected state: a 2 to 3 px ink outline.

Details: inline

## Shapes
Radius 2 px on chips, plot cells and tags, 4 px on buttons, inputs and cards. Radio markers are circles because they are a native radio pattern.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| order button, quiet button, site plan and plot cell, reading band with colour-card scale, kit packing list, quantity radio cards, order summary | none | demos/web-01-loam/index.html | built |

## Motion
Level 1 only: 120 ms background change on buttons and smooth anchor scrolling, both behind `prefers-reduced-motion: no-preference`. A small observer outlines the sampling stage in view; no animation, nothing hidden at rest, nothing depends on it.

## Screens
| screen | file | source | status |
|---|---|---|---|
| Home | none | index.html | built |

## Anti-slop ledger
**Signature:** the hero is an allotment site plan: 12 plots shaded by their real pH band, each with its result and its action, one plot outlined as the one reported below.

**Rejected defaults:**
- the previous soil-core hero, magenta accent, Archivo + Public Sans (redesign) → a flat site plan, survey orange on blueprint paper, Sofia Sans Semi Condensed + Atkinson Hyperlegible Next
- cream paper and terracotta wave-2 editorial (and its next default, sage/olive green) → cool blueprint paper
- generic green "garden" accent (and its next default, teal) → survey-tape orange
- centred pill hero, and the left split hero with a tilted screenshot → a flat, untilted plan with real data
- three icon feature cards (and bento, and 01/02/03 steps) → verb-named stages with durations
- testimonials, logo strip, FAQ, three-tier pricing (and a "most popular" ring) → one price, one shipping line, one honest limits box
- Inter / reflex free-font set (and Geist, Fraunces) → by role, as above
- grain, neo-brutal stickers, glass, soft 3D (Tier C trend, default-look warning) → none used

**Conventions:**
- Tasks: understand what the kit tells you at a glance; see a plot report and its shopping list; order the 12-plot kit with price and shipping stated.
- Posture: transient · novice (brief)
- Skeleton: solid top bar with home link and in-page section links; one primary action ("Order the 12-plot kit") in the hero and the order panel; native radio group for quantity; plain summary list with total before tax; no modal.
- Skin: the site plan, the sticky plot drawing with scoop points, the colour-card scales, the drawn survey stake.

**Deliberate exceptions:**
- `tight-padding`: input — visually hidden native radio inside a 72 px label card; the label carries the padding · brief · 2026-12-12

## Do's and Don'ts
- Do keep readings real: every plot band and chip colour is a colour of the printed card.
- Do state price, shipping and limits plainly; name the order action by its outcome.
- Do carry state by text and shape as well as colour (band words, outlined plot, inverted zone label, check in the selected radio).
- Do keep spacing on the 4/8 scale, group gaps well above in-group gaps, body at 18 px with 1.6 leading.
- Don't add testimonials, logos, ratings, "popular" badges, countdowns or stock claims.
- Don't use cream, terracotta, a green or teal accent, magenta, gradients, glass, grain, one-sided borders or emoji icons.
- Don't number steps 01/02/03; name them by the verb.
- Don't animate the plan or the report on scroll; the observer only outlines.
- Don't put text on orange other than ink.
