---
version: alpha
name: Cadence Transit
description: Dark-mode urban public transit companion featuring NFC pass status, multimodal route schematics, and live departure boards with crowding indicators across iOS and Android phone and tablet.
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
  primary: "#2563EB"
  primary-tint: "#60A5FA"
  primary-container: "#1E3A5F"
  on-primary-container: "#D0E4FF"
  secondary: "#2DD4BF"
  secondary-container: "#1E3A5F"
  neutral: "#A8B6C9"
  surface: "#0F141C"
  surface-container-low: "#151B24"
  surface-container: "#18202C"
  surface-container-high: "#1B222E"
  surface-container-lowest: "#1B222E"
  on-surface: "#EBF1F8"
  accent: "#FBBF24"
  error: "#F87171"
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
  board: "clock / departure_board"
  lines: "point.topleft.down.curvedto.point.bottomright.up / route"
  pass: "creditcard / contactless"
  alerts: "exclamationmark.triangle / notifications"
  tap-pass: "wave.3.right / qr_code_2"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    padding: 12px 20px
---

## Overview
Direction: Nocturnal Signal (Dark Native Platform Shell).
Cadence Transit is a glanceable urban commuter companion tuned for subway platforms, night trams, and river ferry piers. Deep slate surfaces (`#0F141C` -> `#1B222E`) prevent glare while high-contrast cobalt (`#60A5FA` text/icons, `#2563EB` IC button fill) and semantic multimodal line colors (Metro M2, Tram 14, Ferry F3) anchor every interchange.

## Colors
Source: Brief specification (`#0F141C` / `#13161C` dark canvas, `#1B222E` elevated surface, `#60A5FA` / `#2563EB` cobalt primary, `#1E3A5F` / `#D0E4FF` M3E dark cobalt containers).
White text over `#2563EB` achieves 5.17:1 contrast; `#60A5FA` over `#1B222E` achieves 6.1:1; `#D0E4FF` over `#1E3A5F` achieves 8.3:1. Crowding statuses pair distinct glyphs with explicit labels ("Seats available", "Standing room").

### Platform mapping
| brand role | token | iOS / iPadOS 27 dark slot | Android 17 (M3 Expressive dark) role |
|---|---|---|---|
| Primary fill | `{colors.primary}` | `tint` (`.glassProminent` IC fill `#2563EB`) | `primary` button fill (`#2563EB`) |
| Primary tint | `{colors.primary-tint}` | `tint` (icons, active tab `#60A5FA`) | `primary` light-on-dark (`#60A5FA`) |
| Container | `{colors.primary-container}` | Dark cobalt badge (`#1E3A5F`) | `primaryContainer` / `secondaryContainer` (`#1E3A5F`) |
| On container | `{colors.on-primary-container}` | `#D0E4FF` | `onSecondaryContainer` (`#D0E4FF`) |
| Canvas | `{colors.surface}` | `systemGroupedBackground` (`#0F141C`) | `surface` (`#0F141C`) |
| Elevated surface | `{colors.surface-container-high}` | `secondarySystemGroupedBackground` (`#1B222E`) | `surfaceContainerHigh` (`#1B222E`) |
| Ink | `{colors.on-surface}` | `label` (`#EBF1F8`) | `onSurface` (`#EBF1F8`) |
| Muted ink | `{colors.neutral}` | `secondaryLabel` (`#A8B6C9`) | `onSurfaceVariant` (`#A8B6C9`) |

Details: inline

## Typography
System faces per platform (`-apple-system` SF Pro on Apple; `Roboto` / `Roboto Flex` on Android). Live departure countdowns (`2 min`, `6 min`, `11 min`) and balance currency (`€34.50`) use `tabular-nums` for column alignment.

### Platform mapping
| role | iOS / iPadOS 27 text style | Android 17 M3 type token |
|---|---|---|
| Screen title | Large Title (`32px` Bold) / Title 2 (`22px` Bold) | `Title Large` (`22px` Regular) / `Headline Small` (`24px`) |
| Section heading | Headline (`17px` Semibold) | `Title Medium` (`16px` Medium) |
| Departure row | Body (`16px` Semibold) | `Body Large` (`16px` Medium) |
| Live minutes | Title 3 (`18px` Bold tabular) | `Title Medium` (`18px` Bold tabular) |
| Tab / chip / crowding | Caption 1 (`12px` Medium) | `Label Medium` (`12px`) / `Label Large` (`14px`) |

Details: inline

## Layout
- **iPhone 18 Pro (`402x874`)**: Dark status bar with Dynamic Island (`118x34`), Large Title `"Cadence"`, NFC Transit Pass card (`MetroCard · Zone 1–3 · €34.50`), interactive SVG Multimodal Route Schematic (`M2`, `14`, `F3`), iOS segmented line filter, Live Departures inset-grouped list with real-time minutes and crowding badges, dark Liquid Glass floating tab bar, and light `134x5` home indicator.
- **iPad Air 11 M4 (`1180x820`)**: `NavigationSplitView` with `280px` dark Liquid Glass sidebar (NFC Transit Pass card + line selector) and main canvas splitting Interactive Multimodal Schematic + Live Departures board, plus top toolbar with 1 `.prominent` `"Add Value"` capsule button.
- **Pixel 11 (`412x924`)**: `14x14` punch-hole dark status bar, `64px` M3 `TopAppBar`, NFC Transit Pass `24px` tonal card, Multimodal Route Schematic SVG card, M3 line filter chips (`48px` hit targets), M3 Expressive segmented Live Departures list (`16px` outer / `4px` inner / `2px` gap), single `56px` M3 FAB (`qr_code_2`), `64px` Short Navigation Bar with `56x32` `#1E3A5F` pill indicator, and `108x4` light gesture handle.
- **Pixel Tablet (`1280x800`)**: `96px` collapsed Wide Navigation Rail (with top `56px` FAB) + `ListDetailPaneScaffold` two-pane dark tonal layout (`#151B24` Live Departures & NFC Pass pane + `#1B222E` `24px`-rounded Interactive Multimodal Schematic & Interchange Detail pane) + `108x4` gesture handle.

Details: inline

## Elevation & Depth
Dark surfaces lift exclusively by tonal steps (`#0F141C` canvas -> `#151B24` list pane -> `#1B222E` elevated card/detail pane) plus dark Liquid Glass on iOS bars (`rgba(24, 32, 44, 0.78)` with `backdrop-filter: blur(22px) saturate(1.8)`). No bright glowing borders or neon drop shadows.

Details: inline

## Shapes
iOS uses capsules (`999px`) for segmented line filters, prominent actions, and floating tab bar, and `20px` continuous corners for cards and pass surfaces. Android uses the M3 shape scale (`4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `full`).

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| NFC Transit Pass Card | — | inline per screen | verified |
| Multimodal Route Schematic SVG | — | inline SVG per screen | verified |
| Live Departures Board | — | inline per screen | verified |
| Crowding Badges | — | inline per screen | verified |

Every crowding badge pairs a clear glyph with explicit text ("Seats available", "Standing room"). Every clickable control meets `44x44` (iOS) or `48x48` (Android) hit size.

## Motion
- iOS: Subtle spring detent for NFC tap pass sheet and station pin focus; instant under `prefers-reduced-motion`.
- Android: `MotionScheme.expressive()` for FAB press and chip selection; `MotionScheme.standard()` on live departure updates; instant under `prefers-reduced-motion`.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| iOS Phone | [ios-phone.html](ios-phone.html) | `402x874` iPhone 18 Pro | verified |
| iOS Tablet | [ios-tablet.html](ios-tablet.html) | `1180x820` iPad Air 11 (M4) | verified |
| Android Phone | [android-phone.html](android-phone.html) | `412x924` Pixel 11 | verified |
| Android Tablet | [android-tablet.html](android-tablet.html) | `1280x800` Pixel Tablet | verified |

## Anti-slop ledger
**Signature:** Crisp dark-slate multimodal transit schematic (`M2` Metro, `14` Tram, `F3` River Ferry) paired with live minute countdowns, explicit icon+text crowding badges, and active NFC Transit Pass card.

**Rejected defaults:**
- Neon cyan/purple glowing dark UI → Deep slate `#0F141C` / `#1B222E` with IC-compliant cobalt (`#2563EB` / `#60A5FA`) and disciplined line hues.
- Color-only crowding dots → Icon + text crowding pills ("Seats available", "Standing room") readable in grayscale.
- One-sided `border-bottom` dividers → `<div class="sep" role="separator">` and M3E `2px` gaps.

**Conventions:**
- Tasks: Check live departures & crowding, filter by line/interchange on schematic, tap NFC Transit Pass.
- Posture: Transient platform-edge utility · regular density.
- Skeleton: iOS dark Liquid Glass tab bar & `NavigationSplitView`; Android dark Short Navigation Bar / Wide Rail & `ListDetailPaneScaffold`.
- Skin: Slate tonal elevation, cobalt NFC pass card, vector multimodal interchange map, tabular live minutes.

**Deliberate exceptions:**
- `backdrop-blur` — Dark Liquid Glass tab bar and iPad sidebar on iOS frames · platform · 2026-12-16
- `font-reflex`: Roboto — native Android system typeface required by M3 Expressive · platform · 2026-12-16

## Do's and Don'ts
- Do: Keep crowding status legible in grayscale using both icons and explicit labels ("Seats available", "Standing room").
- Do: Keep iOS and Android bars, icons, and filters strictly platform-native.
- Do: Use `tabular-nums` for departure countdowns (`2 min`, `6 min`, `11 min`) and pass balance (`€34.50`).
- Don't: Use `border-top`, `border-bottom`, `border-left`, or `border-right` anywhere in CSS.
- Don't: Use glowing neon borders, pure `#000` on `#FFF`, or emojis.
- Don't: Mix iOS Dynamic Island / Liquid Glass / home indicator with Android punch-hole / M3 nav bars / gesture handle.
