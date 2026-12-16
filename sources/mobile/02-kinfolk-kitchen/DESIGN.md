---
version: alpha
name: Kinfolk Kitchen
description: Cross-platform mobile meal planning and cooking companion with weekly menus, live serving scalers, checkable ingredient lists, and step timers.
settings:
  status: confirmed 2026-12-16
  library: docs/designs/
  targets: [ios, android]
  look: native
  market: global
  density: regular
  icon-set: platform
  icons: balanced
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: platform
  preview-devices: [iPhone 18 Pro, iPad Air 11 (M4), Pixel 11, Pixel Tablet]
colors:
  primary: "#8C2D48"
  primary-container: "#F6DCE2"
  on-primary-container: "#3B0B1B"
  secondary: "#355E43"
  secondary-container: "#F6DCE2"
  neutral: "#5A4F53"
  surface: "#FAF8F5"
  surface-container-low: "#F3EFEA"
  surface-container: "#ECE6E0"
  surface-container-lowest: "#FFFFFF"
  on-surface: "#1D181A"
  accent: "#355E43"
  error: "#B3261E"
typography:
  display:
    fontFamily: -apple-system, Roboto
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.01em
  body:
    fontFamily: -apple-system, Roboto
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.47
rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  full: 999px
spacing:
  none: 0px
  xxs: 2px
  xs: 4px
  xs2: 6px
  sm: 8px
  sm2: 10px
  md: 12px
  md2: 14px
  lg: 16px
  xl: 20px
  xl2: 24px
  xl3: 28px
  2xl: 32px
  3xl: 40px
  touch-ios: 44px
  4xl: 48px
  fab: 56px
  bar: 64px
  rail: 96px
icons:
  menu: "calendar / calendar_month"
  prep: "checklist / checklist"
  timers: "timer / timer"
  pantry: "bag / shopping_basket"
  add-meal: "plus / add"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    padding: 12px 20px
---

## Overview
Direction: Heirloom Table (Native Platform Shell).
Kinfolk Kitchen is a calm, sunlit kitchen-counter meal planner and active cooking timer. Warm linen surfaces paired with heirloom plum (`#8C2D48`) and herb sage (`#355E43`) carry the culinary identity, while each platform adheres strictly to its native navigation, scaling controls, list geometry, and typography.

## Colors
Source: Brief specification (`#8C2D48` heirloom plum primary, `#FAF8F5` warm linen surface, `#F6DCE2` M3E rose-berry container).
`#8C2D48` delivers 8.3:1 contrast against white labels and `#FAF8F5` linen, well above WCAG 2.2 AA 4.5:1. Rose-berry `#F6DCE2` pairs with `#3B0B1B` ink for active M3 indicators and chips.

### Platform mapping
| brand role | token | iOS / iPadOS 27 slot | Android 17 (M3 Expressive) role |
|---|---|---|---|
| Primary fill | `{colors.primary}` | `tint` (`.glassProminent`, active tab) | `primary` (`#8C2D48`) |
| Container | `{colors.primary-container}` | `tint.opacity(0.14)` badge fill | `primaryContainer` / `secondaryContainer` (`#F6DCE2`) |
| On container | `{colors.on-primary-container}` | Primary tinted text | `onSecondaryContainer` (`#3B0B1B`) |
| Canvas | `{colors.surface}` | `systemGroupedBackground` (`#FAF8F5`) | `surface` (`#FAF8F5`) |
| Elevated surface | `{colors.surface-container-lowest}` | `secondarySystemGroupedBackground` (`#FFFFFF`) | `surfaceContainerLowest` (`#FFFFFF`) |
| Tonal step | `{colors.surface-container-low}` | `tertiarySystemGroupedBackground` (`#F3EFEA`) | `surfaceContainerLow` (`#F3EFEA`) |
| Ink | `{colors.on-surface}` | `label` (`#1D181A`) | `onSurface` (`#1D181A`) |
| Muted ink | `{colors.neutral}` | `secondaryLabel` (`#5A4F53`) | `onSurfaceVariant` (`#5A4F53`) |
| Herb / Done | `{colors.secondary}` | Custom herb accent (`#355E43`) | `tertiary` (`#355E43`) |

Details: inline

## Typography
System faces per platform (`-apple-system` SF Pro on Apple; `Roboto` / `Roboto Flex` on Android). Ingredient amounts, serving counts, and countdown timers use `tabular-nums` so quantities never jitter when scaling or ticking down.

### Platform mapping
| role | iOS / iPadOS 27 text style | Android 17 M3 type token |
|---|---|---|
| Screen title | Large Title (`32px` Bold) / Title 2 (`22px` Bold) | `Title Large` (`22px` Regular) / `Headline Small` (`24px`) |
| Recipe title | Title 3 (`20px` Semibold) | `Headline Small` (`24px` Regular) |
| Ingredient row | Body (`16px` Regular) | `Body Large` (`16px` Regular) |
| Timer readout | Title 2 (`24px` Bold tabular) | `Headline Medium` (`26px` Medium tabular) |
| Tab / chip / badge | Caption 1 (`12px` Medium) | `Label Medium` (`12px`) / `Label Large` (`14px`) |

Details: inline

## Layout
- **iPhone 18 Pro (`402x874`)**: Dynamic Island (`118x34`), Large Title `"Kinfolk Kitchen"`, horizontal `Mon 16`–`Sun 22` day strip, featured recipe card with geometric culinary SVG, iOS segmented serving scaler (`2`, `4`, `6`), inset-grouped checkable ingredient rows, interactive `12:00` step timer card, floating Liquid Glass capsule tab bar, and `134x5` home indicator.
- **iPad Air 11 M4 (`1180x820`)**: `NavigationSplitView` with `280px` Liquid Glass Weekly Menu sidebar (`Mon 16`–`Sun 22`) + detail canvas with top toolbar (1 `.prominent` `"Start Cooking"` capsule), featured dish header, side-by-side scalable ingredient checklist and interactive step timer.
- **Pixel 11 (`412x924`)**: `14x14` punch-hole status bar, `64px` M3 `TopAppBar`, horizontal day selector chips, `24px`-rounded featured recipe card, M3 segmented serving buttons (`2`, `4`, `6`), M3 Expressive segmented ingredient checklist (`16px` outer / `4px` inner / `2px` gap), interactive `12:00` timer card, single `56px` M3 FAB (`timer` quick start), `64px` Short Navigation Bar with `56x32` `#F6DCE2` pill indicator, and `108x4` gesture handle.
- **Pixel Tablet (`1280x800`)**: `96px` collapsed Wide Navigation Rail (with top `56px` FAB) + `ListDetailPaneScaffold` two-pane tonal layout (`surfaceContainerLow` Weekly Menu pane + `surfaceContainerLowest` `24px`-rounded Active Recipe Prep, Checklist & Step Timer pane) + `108x4` gesture handle.

Details: inline

## Elevation & Depth
iOS relies on Liquid Glass on the floating bottom tab bar and iPad sidebar, plus crisp `#FFFFFF` inset-grouped cards on `#FAF8F5` linen. Android separates panes and items strictly by M3 tonal surface steps (`#FAF8F5` -> `#F3EFEA` -> `#ECE6E0` -> `#FFFFFF`) with shadows only on the `56px` FAB. Zero one-sided CSS borders.

Details: inline

## Shapes
iOS uses capsules (`999px`) for segmented controls, prominent buttons, and tab bars, with `20px` continuous containers. Android uses the M3 shape scale (`4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `full`): `24px` recipe/detail cards, `16px` outer / `4px` inner segmented list rows, `16px` FAB, `8px` day chips, and `full` segmented buttons and nav indicators.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| Weekly Menu Selector | — | inline per screen | verified |
| Geometric Culinary SVG | — | inline SVG per screen | verified |
| Live Serving Scaler | — | inline per screen | verified |
| Interactive Step Timer | — | inline per screen | verified |

All interactive rows, day pills, segmented scaler buttons, and timer controls meet `44x44` (iOS) and `48x48` (Android) minimum hit sizes.

## Motion
- iOS: Subtle spring state feedback on ingredient checks and segmented scaler transitions; instant updates under `prefers-reduced-motion`.
- Android: `MotionScheme.expressive()` for FAB and day chip selection; `MotionScheme.standard()` for checklist progress and timer ticks; instant under `prefers-reduced-motion`.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| iOS Phone | [ios-phone.html](ios-phone.html) | `402x874` iPhone 18 Pro | verified |
| iOS Tablet | [ios-tablet.html](ios-tablet.html) | `1180x820` iPad Air 11 (M4) | verified |
| Android Phone | [android-phone.html](android-phone.html) | `412x924` Pixel 11 | verified |
| Android Tablet | [android-tablet.html](android-tablet.html) | `1280x800` Pixel Tablet | verified |

## Anti-slop ledger
**Signature:** Live serving scaler (`2`, `4`, `6`) updating fractional ingredient quantities paired with a real `12:00` simmering countdown timer and geometric heirloom-plum culinary illustration.

**Rejected defaults:**
- Terracotta/peach generic food blog palette → Heirloom plum `#8C2D48` and herb sage `#355E43` on cool-warm linen `#FAF8F5`.
- Static non-functional recipe card → Working serving multiplier, checkable prep list, and live countdown timer.
- One-sided `border-bottom` dividers → `<div class="sep" role="separator">` and M3E `2px` gaps.

**Conventions:**
- Tasks: Browse weekly menu day, scale servings (`2`/`4`/`6`), check off prepped ingredients, run active step timer.
- Posture: Transient kitchen counter utility · regular density.
- Skeleton: iOS floating glass tab bar / `NavigationSplitView`; Android Short Navigation Bar / Wide Rail / `ListDetailPaneScaffold`.
- Skin: Linen canvas, plum accents, geometric pot-and-leek vector artwork, tabular recipe numerals.

**Deliberate exceptions:**
- `backdrop-blur` — Liquid Glass tab bar and iPad sidebar on iOS frames · platform · 2026-12-16
- `font-reflex`: Roboto — native Android system typeface required by M3 Expressive · platform · 2026-12-16

## Do's and Don'ts
- Do: Keep iOS and Android controls strictly separated (segmented control & checkmark rows on iOS vs segmented button group, filter chips & single FAB on Android).
- Do: Use `tabular-nums` on scaled ingredient quantities and timer countdowns.
- Do: Provide accessible names (`aria-label` + `title`) on all icon-only controls (`Play`/`Pause`/`Reset`).
- Don't: Use `border-top`, `border-bottom`, `border-left`, or `border-right` anywhere in CSS.
- Don't: Place emojis as food icons or bullets; use crisp geometric SVG artwork and platform icon sets.
- Don't: Mix iOS Dynamic Island / home indicator / Liquid Glass with Android punch-hole / gesture handle / M3 bars.
