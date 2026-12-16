---
version: alpha
name: Fieldnotes Biomes
description: Editorial field journal for alpine ecology researchers with structured monographs, an interactive elevation transect diagram, and an indexed specimen archive.
settings:
  status: confirmed 2026-12-16
  targets: [web]
  market: global
  density: comfortable
  icon-set: Iconoir, 1.5px stroke outline, MIT — botanical monograph restraint
  icons: essential
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: [640, 1024, 1280]
  container: 1360px
colors:
  primary: "#25593B"
  secondary: "#4E5A52"
  neutral: "#FAF9F5"
  surface: "#FDFCF9"
  tonal: "#F0EFE9"
  on-surface: "#1B241E"
  accent: "#25593B"
  ochre: "#8C5A1E"
  hairline: "#DCD9CE"
typography:
  display:
    fontFamily: Lora
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.22
    letterSpacing: -0.01em
  body:
    fontFamily: Lora
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.65
  ui:
    fontFamily: Work Sans
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.5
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
icons:
  search: "search"
  book: "book"
  leaf: "leaf"
  mountain: "mountain"
  pin: "map-pin"
  close: "xmark"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 10px 16px
  monograph-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 24px
  specimen-card:
    backgroundColor: "{colors.tonal}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 24px
---

## Overview
Direction: Fieldnotes Herbarium Monograph

An academic field journal built for alpine botanists and high-altitude microclimate researchers. A 3-column reading layout anchors the indexed specimen archive on the left, a `62ch` monograph column with an interactive `1800 m – 3200 m` elevation transect diagram in the center, and numbered field margin notes on the right.

## Colors
Source: brief specification · confirmed 2026-12-16
Archival parchment (`#FAF9F5`) and warm stone (`#F0EFE9`) recreate field-notebook paper without stark glare. Pine-moss (`#25593B`) marks active elevation bands and botanical highlights, while mineral ochre (`#8C5A1E`) distinguishes thermal/nival thresholds alongside text labels.

Details: inline

## Typography
`Lora` sets monograph headings and long-form ecological prose at `17px` / `1.65` line-height across a `62ch` measure for sustained reading comfort. `Work Sans` handles archive navigation, labels, and tables, while `IBM Plex Mono` formats specimen IDs, GPS coordinates, and elevations in tabular numerals.

Details: inline

## Layout
A minimal top journal masthead opens into a 3-column academic layout (`276px` indexed specimen & monograph rail, `minmax(0, 62ch)` primary monograph & interactive transect column, `272px` right margin notes column) within a `1360px` container, stacking cleanly at `1280px`, `1024px`, and `640px`.

Details: inline

## Elevation & Depth
Surfaces separate through `#FAF9F5` parchment canvas, `#F0EFE9` warm stone index/note panels, and `#FDFCF9` specimen cards framed with 4-sided `1px solid #DCD9CE` hairlines.

Details: inline

## Shapes
Crisp herbarium index radii (`2px` specimen badges, `4px` controls, `6px` cards and transect frame) keep focus on botanical data and prose.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| journal-masthead | — | index.html | built |
| archive-index-rail | — | index.html | built |
| elevation-transect-svg | — | index.html | built |
| specimen-detail-card | — | index.html | built |
| microclimate-table | — | index.html | built |
| margin-notes-column | — | index.html | built |

## Motion
| token | value | usage |
|---|---|---|
| duration-fast | 140ms | band button active state, specimen selection |
| duration-base | 200ms | transect highlight fill transition |
| easing | cubic-bezier(0.2, 0, 0, 1) | calm archival settle |

## Screens
| screen | file | source | status |
|---|---|---|---|
| Monograph & Transect | — | index.html | built |

## Anti-slop ledger
**Signature:** Interactive SVG Alpine Elevation Transect (`1800 m – 3200 m`) synchronized with the left herbarium specimen index, specimen detail card, and aligned right margin notes.

**Rejected defaults:**
- Marketing blog card grid with stock photos (and next default: italic-serif drop-cap cliché) → Three-column scholarly monograph with real `62ch` measure and margin sidenotes
- Static decorative mountain graphic (and next default: chart-library bar widget) → Interactive geological/ecological SVG transect linked to voucher specimens
- One-sided callout stripe borders → Full 4-sided `#DCD9CE` hairlines and warm stone `#F0EFE9` tonal blocks

**Conventions:**
- Tasks: Read structured alpine monographs; inspect elevation zones on the transect diagram; look up herbarium specimen vouchers and coordinates.
- Posture: Occasional · academic ecology researcher
- Skeleton: Minimal masthead + left archive rail + `62ch` monograph & transect + right margin notes.
- Skin: Archival parchment palette, Iconoir essential glyphs, tabular specimen coordinates.

**Deliberate exceptions:**
- None required.

## Do's and Don'ts
- Do: Keep monograph paragraphs concise (`<= 80` words) inside `max-width: 62ch`, and keep inline citations underlined.
- Do: Make every elevation band and specimen archive item a real `<button type="button">` with `aria-pressed` state.
- Don't: Use one-sided CSS borders outside `tr`/`td`/`th` cells, drop caps, or decorative blur blobs.
- Don't: Shrink labels or tabular coordinates below `12px` under comfortable density.
