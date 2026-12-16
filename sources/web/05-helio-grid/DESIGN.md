---
version: alpha
name: Helio Grid
description: Architectural hardware launch page and interactive 24-hour load-autonomy simulator for a residential solar microgrid battery system.
settings:
  status: confirmed 2026-12-16
  library: docs/designs/
  targets: [web]
  market: global
  density: regular
  icon-set: Carbon-style inline SVG, 1.75px stroke, Apache-2.0/custom — technical grid, inverter, and battery elevation glyphs
  icons: balanced
  range: bold
  borders: structural
  text-direction: ltr
  breakpoints: [640, 1024, 1280]
  container: 1280px
colors:
  primary: "#A64200"
  secondary: "#16191D"
  neutral: "#52565E"
  surface: "#EFECE6"
  surface-elevated: "#F9F8F5"
  surface-carbon: "#16191D"
  surface-carbon-elevated: "#21252B"
  on-surface: "#17191C"
  on-carbon: "#F2F0EB"
  accent: "#F59E0B"
  hairline: "#D5D1C8"
  hairline-dark: "#343A43"
typography:
  display:
    fontFamily: Archivo
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.025em
  body:
    fontFamily: Work Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  mono:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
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
  battery: "battery-module-1.75px"
  solar: "solar-array-1.75px"
  grid: "microgrid-node-1.75px"
  bolt: "transfer-switch-1.75px"
  menu: "menu-1.75px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface-elevated}"
    rounded: "{rounded.md}"
    padding: 12px 20px
  blueprint-frame:
    backgroundColor: "{colors.surface-carbon}"
    textColor: "{colors.on-carbon}"
    rounded: "{rounded.lg}"
    padding: 24px
  spec-card:
    backgroundColor: "{colors.surface-carbon-elevated}"
    textColor: "{colors.on-carbon}"
    rounded: "{rounded.md}"
    padding: 20px
---

## Overview
Direction: Industrial Aluminum & Matte-Carbon Drafting Room

Helio Grid presents the Helio Core 14.4 kWh residential microgrid storage unit as precision electrical architecture rather than consumer gadgetry. Warm technical aluminum `#EFECE6` pairs with matte carbon `#16191D` engineering sections and an interactive 24-hour state-of-charge curve.

## Colors
Source: Brief hardware palette confirmed 2026-12-16.

Light architectural sections sit on warm aluminum `#EFECE6` with elevated `#F9F8F5` control surfaces and `#17191C` ink. High-contrast hardware blueprints and engineering specification tables invert onto matte carbon `#16191D` and `#21252B`. Signal burnt-orange `#A64200` carries primary actions on light surfaces (`>= 5.8:1` contrast with `#F9F8F5`), while `#F59E0B` marks active telemetry traces on dark carbon (`>= 8.9:1`).

Details: inline

## Typography
Geometric `Archivo` (`600`–`700`) commands headlines and section architecture; `Work Sans` (`400`–`500`) handles explanatory copy and calculator controls; `JetBrains Mono` renders tabular kWh, kW, ms, and millimeter blueprint callouts.

Details: inline

## Layout
A `1280px` structured container organized into four purposeful chapters: top architectural navigation bar, asymmetric 2-column hardware blueprint hero, interactive load-autonomy simulator with live SVG curve, and matte-carbon engineering specification grid + unit reservation configurator. At `<= 1024px` the hero and calculator stack cleanly; at `<= 640px` (`390px` mobile) navigation compresses into a labeled drawer toggle and specification columns collapse to single-column cards.

Details: inline

## Elevation & Depth
Surfaces separate through aluminum vs matte-carbon polarity, tonal steps (`#EFECE6` → `#F9F8F5` and `#16191D` → `#21252B`), and crisp four-sided `1px solid` structural hairlines (`#D5D1C8` light, `#343A43` dark) with zero drop shadows or glass blur.

Details: inline

## Shapes
Machined industrial radii (`2px` badges, `4px` inputs and spec cells, `6px` main frames and primary CTAs) reflecting anodized enclosure chamfers.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| top-nav | — | index.html | built |
| blueprint-hero | — | index.html | built |
| autonomy-calculator | — | index.html | built |
| spec-grid | — | index.html | built |
| reserve-configurator | — | index.html | built |

Sheet: inline · synced 2026-12-16

All calculator inputs pair visible `<label for="...">` tags with numeric readouts and accessible `<button type="button">` elevation view switches (Front / Side Elevation).

## Motion
| token | value | usage |
|---|---|---|
| duration-fast | 120ms | elevation toggle, button states |
| duration-curve | 220ms | SVG polyline & telemetry state update |
| easing | cubic-bezier(0.2, 0.8, 0.2, 1) | blueprint callout and curve transitions |

Reduced motion: `@media (prefers-reduced-motion: reduce)` suppresses curve path transitions.

## Screens
| screen | file | source | status |
|---|---|---|---|
| Helio Core Launch & Autonomy Simulator | — | index.html | built |

## Anti-slop ledger
**Signature:** Live dual-view (Front / Side) architectural SVG hardware blueprint coupled directly to a 24-hour solar-plus-storage state-of-charge simulator.

**Rejected defaults:**
- Centered pill badge hero + logo strip + 3 feature cards + fake testimonials → Asymmetric hardware elevation blueprint + direct telemetry specs
- Purple/neon dark SaaS glow → Warm technical aluminum `#EFECE6` alternating with matte carbon `#16191D` and `#A64200` / `#F59E0B` signals
- One-sided accent stripes on spec cards → Full 4-sided structural `1px` hairlines and tonal surface shifts

**Conventions:**
- Tasks: Inspect Helio Core hardware dimensions and ratings; model 24-hour household backup autonomy; configure unit count and request reservation allocation.
- Posture: transient · residential architects, solar installers, and homeowners
- Skeleton: Top architectural bar, asymmetric hardware hero, interactive simulator, matte-carbon spec table, transparent configurator form.
- Skin: `Archivo` geometric display, `JetBrains Mono` telemetry readouts, dual-elevation technical SVG drafting.

**Deliberate exceptions:**
- None required.

## Do's and Don'ts
- Do: Pair every SVG telemetry curve trace with both distinct stroke dash patterns and explicit text legends.
- Do: Keep every input slider and `<select>` bound to a visible `<label for="...">`.
- Don't: Add fake stock counts, countdown timers, invented customer logos, or unverified testimonials.
- Don't: Use `backdrop-filter: blur`, purple gradients, pure `#000000` on `#FFFFFF`, or one-sided CSS borders.
