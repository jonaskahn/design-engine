---
version: alpha
name: TrailPulse
description: Cross-platform mobile hiking companion with offline topographic maps, elevation profiles, and waypoint logs for iOS and Android on phone and tablet.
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
  primary: "#165A38"
  primary-tint: "#1D6A43"
  primary-container: "#D7EAD9"
  on-primary-container: "#0B3820"
  secondary: "#4D6354"
  secondary-container: "#D7EAD9"
  neutral: "#4A544C"
  surface: "#F6F7F4"
  surface-container-low: "#EEF1EC"
  surface-container: "#E8EDE6"
  surface-container-lowest: "#FFFFFF"
  on-surface: "#161B17"
  accent: "#9A5B13"
  error: "#B3261E"
typography:
  display:
    fontFamily: -apple-system, Roboto
    fontSize: 34px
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
  map: "map / map"
  elevation: "chart.xyaxis.line / elevation"
  log: "list.bullet / checklist"
  offline: "arrow.down.circle / download_done"
  add-waypoint: "plus / add_location_alt"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    padding: 12px 20px
---

## Overview
Direction: Alpine Cartography (Native Platform Shell).
TrailPulse is a transient-posture outdoor navigation companion built for trailheads, ridge traverses, and offline alpine basins. Content carries the brand (multi-contour cartography, warm stone-cream paper canvas, deep spruce primary, ochre cairn accents), while each OS ships its exact native navigation, materials, typography, and controls.

## Colors
Source: Brief specification (`#165A38` IC-compliant spruce primary / `#1D6A43` tint, `#F6F7F4` warm cream-stone surface, `#D7EAD9` M3E sage container).
Light mode is primary for outdoor sunlight legibility; `#165A38` provides 7.9:1 contrast under white text (exceeding WCAG 2.2 AA 4.5:1), while `#1D6A43` (6.4:1 on `#FFFFFF`) serves non-text route lines and active icon strokes.

### Platform mapping
| brand role | token | iOS / iPadOS 27 slot | Android 17 (M3 Expressive) role |
|---|---|---|---|
| Primary fill | `{colors.primary}` | `tint` (`.glassProminent` IC fill) | `primary` (`#165A38`) |
| Primary tint | `{colors.primary-tint}` | `tint` (icons, trail line) | `primary` / chart stroke |
| Container | `{colors.primary-container}` | `tint.opacity(0.14)` badge fill | `primaryContainer` / `secondaryContainer` (`#D7EAD9`) |
| Canvas | `{colors.surface}` | `systemGroupedBackground` (`#F6F7F4`) | `surface` (`#F6F7F4`) |
| Elevated surface | `{colors.surface-container-lowest}` | `secondarySystemGroupedBackground` (`#FFFFFF`) | `surfaceContainerLowest` (`#FFFFFF`) |
| Tonal step | `{colors.surface-container-low}` | `tertiarySystemGroupedBackground` (`#EEF1EC`) | `surfaceContainerLow` (`#EEF1EC`) |
| Ink | `{colors.on-surface}` | `label` (`#161B17`) | `onSurface` (`#161B17`) |
| Muted ink | `{colors.neutral}` | `secondaryLabel` (`#4A544C`) | `onSurfaceVariant` (`#4A544C`) |
| Cairn / contour | `{colors.accent}` | Custom contour & peak highlight (`#9A5B13`) | `tertiary` (`#9A5B13`) |

Details: inline

## Typography
System faces per platform (`-apple-system` SF Pro on Apple; `Roboto` / `Roboto Flex` on Android). Numerals use `tabular-nums` for elevation meters, distances, and timestamps. Running body text stays at 14–16px with 1.45–1.5 line height; micro labels never drop below 12px.

### Platform mapping
| role | iOS / iPadOS 27 text style | Android 17 M3 type token |
|---|---|---|
| Screen title | Large Title (`34px` Bold) / Title 2 (`22px` Bold) | `Title Large` (`22px` Regular) / `Headline Small` (`24px`) |
| Section heading | Headline (`17px` Semibold) | `Title Medium` (`16px` Medium) |
| Primary body / row | Body (`17px` Regular) / Callout (`16px`) | `Body Large` (`16px` Regular) |
| Supporting metadata | Footnote (`13px`) / Subhead (`15px`) | `Body Medium` (`14px` Regular) |
| Tab / rail / badge | Caption 1 (`12px` Medium) | `Label Medium` (`12px` Medium) / `Label Large` (`14px` Medium) |

Details: inline

## Layout
- **iPhone 18 Pro (`402x874`)**: Top status bar with Dynamic Island (`118x34`), Large Title header, edge-to-edge scrolling topographic map, elevation profile card, and inset-grouped waypoint log under a floating Liquid Glass capsule tab bar + `134x5` home indicator.
- **iPad Air 11 M4 (`1180x820`)**: `NavigationSplitView` with `280px` Liquid Glass sidebar, top toolbar with 1 `.prominent` trailing capsule (`Start Track`), and side-by-side topographic canvas + elevation/waypoint inspector.
- **Pixel 11 (`412x924`)**: Edge-to-edge status bar with `14x14` punch-hole, `64px` M3 `TopAppBar`, `24px`-rounded map surface, filter chips (`48px` touch wrapper), expressive segmented waypoint log (`16px` outer / `4px` inner / `2px` gap), single `56px` FAB, `64px` Short Navigation Bar with `56x32` `secondaryContainer` pill indicator, and `108x4` gesture handle.
- **Pixel Tablet (`1280x800`)**: `96px` collapsed Wide Navigation Rail (with top `56px` FAB) + `ListDetailPaneScaffold` two-pane layout (`surfaceContainerLow` waypoint/filter list pane + `surfaceContainerLowest` `24px`-rounded topographic map & elevation detail pane) + bottom `108x4` gesture handle.

Details: inline

## Elevation & Depth
iOS separates functional chrome from content via Liquid Glass (`backdrop-filter: blur(22px) saturate(1.8)` on tab bar and iPad sidebar) and grouped background contrast (`#FFFFFF` cards on `#F6F7F4`). Android uses M3 tonal surface steps (`surface` -> `surfaceContainerLow` -> `surfaceContainer` -> `surfaceContainerLowest`) with shadows reserved solely for the Level 3 `56px` FAB. No one-sided CSS borders anywhere.

Details: inline

## Shapes
iOS uses capsule pills (`999px`) for tab bars and `.prominent` actions, plus `20px` continuous corners for inset-grouped containers. Android adheres strictly to the M3 shape scale (`4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `full`): `24px` detail panes, `16px` FAB and outer segmented list corners, `4px` inner segmented list corners, `8px` filter chips, and `full` navigation indicator pills.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| Topographic Map SVG | — | inline SVG per screen | verified |
| Elevation Profile SVG | — | inline SVG per screen | verified |
| Waypoint Log List | — | inline per screen | verified |
| Platform Navigation Shell | — | inline per screen | verified |

Every interactive control enforces platform minimum hit areas (`44x44` on iOS, `48x48` on Android) and exposes accessible names (`aria-label` + `title` on icon-only buttons). Status indicators pair color with explicit icons and text (`Offline Ready · 42 MB`).

## Motion
- iOS: Spring physics (`response: 0.35, dampingFraction: 0.85`) for sheet detents and waypoint pin selection; instant state swap under `prefers-reduced-motion`.
- Android: `MotionScheme.expressive()` for FAB press shape morphing and navigation pill transitions; `MotionScheme.standard()` on elevation scrubbers; instant transition under `prefers-reduced-motion`.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| iOS Phone | [ios-phone.html](ios-phone.html) | `402x874` iPhone 18 Pro | verified |
| iOS Tablet | [ios-tablet.html](ios-tablet.html) | `1180x820` iPad Air 11 (M4) | verified |
| Android Phone | [android-phone.html](android-phone.html) | `412x924` Pixel 11 | verified |
| Android Tablet | [android-tablet.html](android-tablet.html) | `1280x800` Pixel Tablet | verified |

## Anti-slop ledger
**Signature:** Multi-contour alpine cartography synced bidirectionally with an interactive elevation profile cursor and waypoint log.

**Rejected defaults:**
- Purple/neon dark gradient (next default: emerald generic SaaS) → Sunlit cream-stone `#F6F7F4` cartographic paper with IC-compliant spruce `#165A38`.
- Shared cross-platform card grid (next default: web-styled bottom nav) → Strictly native iOS 27 Liquid Glass / Inset Grouped vs Android 17 M3 Expressive Segmented Lists / Short Nav Bar / Wide Rail.
- One-sided `border-bottom` row dividers → `<div class="sep" role="separator">` elements and M3E `2px` tonal gaps.

**Conventions:**
- Tasks: Inspect topographic route, scrub/jump elevation profile, check/log trail waypoints, verify offline tile pack.
- Posture: Transient outdoor utility · regular density.
- Skeleton: iOS floating glass tab bar & `NavigationSplitView`; Android Short Navigation Bar / Wide Rail & `ListDetailPaneScaffold`.
- Skin: Topographic contour SVG, ochre cairn peak pins, tabular elevation numerals.

**Deliberate exceptions:**
- `backdrop-blur` — Liquid Glass tab bar and iPad sidebar on iOS frames · platform · 2026-12-16
- `font-reflex`: Roboto — native Android system typeface required by M3 Expressive · platform · 2026-12-16

## Do's and Don'ts
- Do: Keep iOS and Android chrome, icon sets (SF-style SVG vs Material Symbols Outlined), and list idioms strictly separated.
- Do: Pair every status badge (offline tiles, waypoint status) with both an icon and explicit text (`Offline Ready · 42 MB`).
- Do: Enforce `44x44` hit targets on iOS and `48x48` on Android across every clickable button, pin, chip, and list row.
- Don't: Use `border-top`, `border-bottom`, `border-left`, or `border-right` anywhere in CSS.
- Don't: Place a FAB, Material chip, or Android punch-hole on an iOS screen, or Dynamic Island / Liquid Glass / home indicator on an Android screen.
- Don't: Use emojis anywhere as icons or bullets, or pure `#000` on `#FFF`.
- Don't: Hide interactive elements at `opacity: 0` at rest or omit `aria-label` on icon-only controls.
