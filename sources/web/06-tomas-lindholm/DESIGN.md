---
version: alpha
name: Tomas Lindholm — Architectural Acoustics
description: Editorial portfolio and interactive RT60 acoustic telemetry archive for architectural acoustics designer Tomas Lindholm.
settings:
  status: confirmed 2026-12-16
  library: docs/designs/
  targets: [web]
  market: global
  density: regular
  icon-set: Minimal hairline directional inline SVG, 1.25px stroke, custom — essential arrows and acoustic axis glyphs only
  icons: essential
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: [640, 1024, 1280]
  container: 1280px
colors:
  primary: "#8A4B1C"
  secondary: "#2F4858"
  neutral: "#57554E"
  surface: "#F3F2EE"
  surface-tonal: "#EAE8E1"
  surface-elevated: "#FAF9F6"
  on-surface: "#171717"
  accent: "#8A4B1C"
  hairline: "#D6D3C9"
typography:
  display:
    fontFamily: Cormorant Garamond
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.02em
  body:
    fontFamily: Commissioner
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  mono:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
rounded:
  sm: 2px
  md: 4px
  lg: 6px
spacing:
  xxs: 4px
  xs: 6px
  sm: 8px
  sm-md: 12px
  md: 16px
  md-lg: 20px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
icons:
  arrow: "arrow-up-right-1.25px"
  wave: "decay-curve-1.25px"
  menu: "menu-1.25px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface-elevated}"
    rounded: "{rounded.md}"
    padding: 10px 20px
  hall-row-button:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
  analysis-panel:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 24px
---

## Overview
Direction: Scandinavian Acoustic Monograph & Measurement Notebook

A quiet, typographically disciplined architectural acoustics portfolio for Tomas Lindholm. Rather than static gallery tiles, the primary artifact is a live Commissioned Halls Index linked to an ISO 3382-1 RT60 reverberation-time curve analyzer and surface absorption ledger.

## Colors
Source: Brief studio paper & oxidized copper palette confirmed 2026-12-16.

Studio paper `#F3F2EE` grounds the canvas, warm tonal stone `#EAE8E1` anchors table headers and metadata cells, and light vellum `#FAF9F6` frames the active acoustic analysis panel. Ink `#171717` and muted stone `#57554E` keep long-form reading free of glare. Oxidized copper `#8A4B1C` (`>= 6.1:1` on `#FAF9F6`) plots unoccupied room decay and active selections; deep slate `#2F4858` plots occupied target decay with dashed line encoding.

Details: inline

## Typography
`Cormorant Garamond` (`500`–`600`) carries architectural titles and hall names; `Commissioner` (`400`–`500`) structures navigation, essays, and form controls; `IBM Plex Mono` (`400`–`500`) aligns octave-band frequencies (`63 Hz`–`8 kHz`), volumes (`m³`), and `STI` / `EDT` values.

Details: inline

## Layout
A `1280px` disciplined grid: quiet masthead, asymmetric 2-column introduction, and a split workspace pairing the Commissioned Halls Index on the left with the interactive Acoustic Analysis Panel on the right, followed by Acoustic Notes and Contact inquiry sections. Collapses cleanly at `<= 1024px` and `<= 640px` (`390px` mobile) with zero horizontal overflow.

Details: inline

## Elevation & Depth
Surfaces separate through subtle paper-to-vellum tonal shifts (`#F3F2EE` → `#EAE8E1` → `#FAF9F6`) and four-sided `1px solid #D6D3C9` structural hairlines. Zero drop shadows, zero blur glass.

Details: inline

## Shapes
Architectural restraint: `2px` table tags, `4px` buttons and inputs, `6px` analysis frames.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| masthead | — | index.html | built |
| commissioned-halls-index | — | index.html | built |
| rt60-analyzer | — | index.html | built |
| material-absorption-table | — | index.html | built |
| studio-inquiry-form | — | index.html | built |

Sheet: inline · synced 2026-12-16

Row selection in the Commissioned Halls Index uses accessible `<button type="button">` triggers inside table cells rather than clickable `<tr>` elements.

## Motion
| token | value | usage |
|---|---|---|
| duration-fast | 120ms | commission row selection, band focus |
| duration-curve | 200ms | RT60 SVG curve interpolation |
| easing | cubic-bezier(0.2, 0.8, 0.2, 1) | curve and absorption bar updates |

Reduced motion: `@media (prefers-reduced-motion: reduce)` disables all transitions.

## Screens
| screen | file | source | status |
|---|---|---|---|
| Tomas Lindholm Portfolio & RT60 Archive | — | index.html | built |

## Anti-slop ledger
**Signature:** Live Commissioned Halls Index wired directly to an interactive 8-band (`63 Hz`–`8 kHz`) RT60 reverberation decay curve comparing Unoccupied vs Occupied room targets and surface material absorption coefficients.

**Rejected defaults:**
- Cursor-following hover image gallery and generic portfolio grid → Data-backed hall index + live acoustic telemetry panel
- Pure `#000000` on `#FFFFFF` minimalist cliché → Studio paper `#F3F2EE` + `#171717` ink + oxidized copper `#8A4B1C`
- One-sided accent lines on pull-quotes or active rows → Tonal `#EAE8E1` selection fills and full 4-sided hairlines

**Conventions:**
- Tasks: Browse commissioned acoustic spaces by typology; inspect RT60 octave-band decay curves and STI/EDT metrics; review surface material absorption and submit a project inquiry.
- Posture: occasional · architects, cultural institutions, and studio directors
- Skeleton: Quiet masthead, asymmetric intro, split index + live analysis panel, acoustic notes, inquiry form.
- Skin: `Cormorant Garamond` display, `Commissioner` UI, `IBM Plex Mono` Hz/RT60 figures, copper & slate SVG plotting.

**Deliberate exceptions:**
- None required.

## Do's and Don'ts
- Do: Distinguish Unoccupied vs Occupied RT60 curves with both color (`#8A4B1C` vs `#2F4858`), dash style (solid vs dashed), and marker shapes (circle vs square).
- Do: Bind every `<input>` and `<textarea>` to a visible `<label for="...">`.
- Don't: Invent fake client testimonials, percentage skill bars, or decorative background grid lines.
- Don't: Use `backdrop-filter: blur`, `opacity: 0` at rest, or one-sided CSS borders outside table `tr`/`td`/`th` separators.
