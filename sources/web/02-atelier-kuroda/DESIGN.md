---
version: alpha
name: Atelier Kuroda
description: Editorial e-commerce storefront for a Kyoto hand-forged kitchen knife workshop featuring blade steel filters, specification comparison, and a slide-over bag.
settings:
  status: confirmed 2026-12-16
  targets: [web]
  market: global
  density: comfortable
  icon-set: Heroicons, 1.5px stroke outline, MIT — restrained editorial precision
  icons: essential
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: [640, 1024, 1280]
  container: 1280px
colors:
  primary: "#2B3E50"
  secondary: "#57534E"
  neutral: "#F5F4F0"
  surface: "#FCFBFA"
  tonal: "#EBE8E0"
  on-surface: "#1A1918"
  accent: "#2B3E50"
  success: "#2F5241"
  error: "#991B1B"
  hairline: "#DDD9D0"
typography:
  display:
    fontFamily: Newsreader
    fontSize: 38px
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: -0.015em
  body:
    fontFamily: Karla
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  mono:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: tnum
rounded:
  sm: 2px
  md: 4px
  lg: 6px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 12px
  2xl: 16px
  3xl: 20px
  4xl: 24px
  5xl: 28px
  6xl: 32px
  7xl: 40px
  8xl: 48px
icons:
  search: "magnifying-glass"
  bag: "shopping-bag"
  close: "x-mark"
  compare: "scale"
  check: "check"
  plus: "plus"
  minus: "minus"
  trash: "trash"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 12px 20px
  product-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 24px
  bag-drawer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 24px
---

## Overview
Direction: Kuroda Editorial Forge

An editorial slow-retail storefront for Atelier Kuroda in Kyoto. Rather than promotional hero banners or urgency timers, the page opens with workshop notes on steel heat treatment and bevel geometry, then moves directly into a filterable 3-column catalog with precision vector blade profiles and a live side-by-side specification comparison table.

## Colors
Source: brief specification · confirmed 2026-12-16
Cool alabaster (`#F5F4F0`) and warm stone-tinted paper (`#FCFBFA`) avoid stark white glare while `#EBE8E0` tonal panels separate workshop notes from the catalog. Indigo-iron (`#2B3E50`) anchors primary actions and active states with > 10:1 contrast against `#FCFBFA`.

Details: inline

## Typography
`Newsreader` gives blade titles and workshop headlines a quiet editorial voice. `Karla` handles navigation, filters, and body paragraphs at `16px` / `1.55` leading. `IBM Plex Mono` sets Rockwell hardness (`HRC`), spine thickness in millimeters, blade weights, and pricing in tabular numerals.

Details: inline

## Layout
A `1280px` max-width container holds a single-row editorial masthead, a 2-column asymmetric workshop introduction strip, a unified profile + steel filter bar, a 3-column knife grid (`minmax()` responsive to 2 and 1 columns), an interactive 3-blade specification comparison table, and a native `<dialog>` slide-over shopping bag.

Details: inline

## Elevation & Depth
Surfaces separate through `#F5F4F0` / `#EBE8E0` / `#FCFBFA` tonal steps and crisp 4-sided `1px solid #DDD9D0` borders. The bag `<dialog>` opens in the browser top layer with a solid `#FCFBFA` surface and full border.

Details: inline

## Shapes
Architectural squared geometry (`2px` specimen tags, `4px` buttons and inputs, `6px` cards) mirrors traditional Japanese carpentry and cutlery boxes.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| editorial-masthead | — | index.html | built |
| filter-bar | — | index.html | built |
| blade-catalog-card | — | index.html | built |
| spec-comparison-table | — | index.html | built |
| slide-over-bag-dialog | — | index.html | built |

## Motion
| token | value | usage |
|---|---|---|
| duration-fast | 140ms | filter chip selection, button hover |
| duration-base | 220ms | slide-over bag open settle |
| easing | cubic-bezier(0.2, 0, 0, 1) | measured tactile stop |

## Screens
| screen | file | source | status |
|---|---|---|---|
| Storefront & Bag | — | index.html | built |

## Anti-slop ledger
**Signature:** Precision technical SVG blade silhouette profiles paired with a live 3-blade specification comparison ledger and native `<dialog>` slide-over bag.

**Rejected defaults:**
- Centered SaaS hero with promotional badge (and next default: lifestyle stock banner) → Asymmetric workshop introduction + steel metallurgy dispatch note
- Fake star ratings, review counts, and low-stock timers (and next default: "popular" badge rings) → Pure metallurgical specs (HRC, spine taper, cladding, weight)
- Candle-store cream-and-terracotta palette → Cool alabaster (`#F5F4F0`) and indigo-iron (`#2B3E50`)

**Conventions:**
- Tasks: Filter blades by profile or core steel; compare up to 3 blades side-by-side; manage items in the slide-over bag.
- Posture: Occasional · considered culinary buyer
- Skeleton: Editorial masthead + filter bar + 3-col grid + comparison ledger + slide-over `<dialog>` bag.
- Skin: Custom SVG blade silhouettes, tabular steel specifications, Kyoto indigo-iron accents.

**Deliberate exceptions:**
- None required.

## Do's and Don'ts
- Do: Use real `<button type="button">` controls, `<dialog>` for the slide-over bag, and visible `<label>` tags on the search input and steel selector.
- Do: Keep comfortable density floors (`>= 15px` body, `>= 24px` card padding, `>= 10px 16px` control padding).
- Don't: Invent scarcity badges, fake ratings, customer testimonials, or decorative `backdrop-blur`.
- Don't: Use one-sided CSS borders outside `tr`/`td`/`th` cells.
