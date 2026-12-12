# Android profile — Material 3 Expressive

Verified as of: 2026-12-11 · Current: Material 3 Expressive, stable in Compose Material3 1.5.0 (2026-11-18) with Jetpack Compose 1.13 (BOM 2026.11.01; compileSdk 37.1 reported). Compose Material 2 deprecated. Material Android is "Compose-first" (I/O 2026).
Official sources: https://m3.material.io/ · https://m3.material.io/blog/compose-material-3-is-stable · https://developer.android.com/blog/posts/jetpack-compose-november-2026-release · https://developer.android.com/develop/ui/compose/layouts/adaptive

## Default and when to deviate

Default: `MaterialExpressiveTheme` with dynamic color, expressive motion scheme, and stock components. Brand enters through a seed/brand color (offer dynamic color on, brand fallback when unavailable), type choice, shape emphasis, and content.

Deviate:
- Dense productivity or data screens → `MotionScheme.standard()` and baseline (non-emphasized) type; expressive overshoot hurts scanning.
- A brand that must not shift with wallpaper → disable dynamic color and generate a fixed scheme from the brand seed. State the cost: the app stops matching the user's system palette.

## What changed vs baseline M3

- **Shape:** 35-shape library with built-in morphing; components morph (buttons square up when pressed, loading indicator morphs continuously). Corner scale adds increased steps: Large-increased 20 dp, Extra-large-increased 32 dp, Extra-extra-large 48 dp *(from m3.material.io search snippets — confirm in Compose source)*.
- **Motion:** spring physics replaces duration + easing. `MotionScheme.expressive()` (the M3E theme default, overshoot) and `MotionScheme.standard()` (higher damping). Pick per screen by `motion.md` level: standard on operating and reading screens, expressive on browsing and moment screens of brand-led apps. Each has spatial and effects springs at fast / default / slow (`md.sys.motion.spring.fast.spatial` …). Spatial springs for position, size, shape; effects springs for color and opacity. Values, transition patterns, and predictive back: `motion.md` → Android.
- **Type:** an emphasized variant of every baseline style. Baseline scale (sp): Display 57/45/36 · Headline 32/28/24 · Title 22/16/14 · Body 16/14/12 · Label 14/12/11.
- **Color:** dynamic color (HCT tonal palettes) and the `surfaceContainer*` hierarchy stay; expressive containers are more vibrant — re-check contrast.
- **Components:** ButtonGroup, SplitButton, FAB menu, LoadingIndicator, docked and floating toolbars, wavy progress indicators, toggle buttons, expressive TimePicker, updated TopAppBar/BottomAppBar, expressive lists (segmented, rounded, highlighted selection), updated nav bar and rail.
- Google reports 46 studies / 18,000+ participants and up to 4× faster element finding — vendor evidence, cite as such.

## Tokens

Color roles only (`primary`, `onPrimary`, `primaryContainer`, `surface`, `surfaceContainerLow…Highest`, `outline`, `error` …), never raw hex in components. Type and shape from the theme. Spacing on a 4 dp grid (8 dp rhythm). Touch targets ≥ 48 × 48 dp. Elevation is tonal (container role), shadows only where the component spec has them.

## Structure and navigation (window size classes, by width)

| class | width | navigation |
|---|---|---|
| Compact | < 600 dp | navigation bar (3–5 destinations), FAB where a primary action exists |
| Medium | 600–839 dp | navigation rail |
| Expanded | 840–1199 dp | rail (expanded rail replaces the drawer), list-detail |
| Large / Extra-large | 1200–1599 / ≥ 1600 dp | rail + list-detail or supporting pane |

Use the adaptive scaffolds (`NavigationSuiteScaffold`, `ListDetailPaneScaffold`, `SupportingPaneScaffold`), Navigation3 integration, fold posture and hinge avoidance, predictive back. Edge-to-edge is enforced for recent target SDKs: handle insets.

## Accessibility settings to honor

Font scale (to 200%, non-linear), display size, TalkBack, Switch Access, color correction / high-contrast text, remove animations (motion schemes must collapse), dark theme.

## Implementation

- **Jetpack Compose (Kotlin):** `androidx.compose.material3:material3:1.5.0`; `MaterialExpressiveTheme`, `MotionScheme`. `LoadingIndicator` and `MaterialShapes` may still need `@OptIn(ExperimentalMaterial3ExpressiveApi::class)` *(secondary)*.
- **Views/XML:** Material Components for Android; Expressive arrives Compose-first — prefer Compose for new screens.
- **Compose Multiplatform:** uses Material3 but lags Android releases — check the version.
- **Flutter:** M3 Expressive is **not available** officially (m3.material.io). Work is in the separate `material_ui` package (springs merged 2026-11-07; lists in backlog). Community packages exist (`material_3_expressive`, `material_expressive`) — label as third-party imitation.
- **React Native / web:** imitation via libraries; Material Web is baseline M3.

## Verification tools

Compose UI tests with accessibility checks, Espresso `AccessibilityChecks`, Accessibility Scanner app, Compose Preview screenshot tests / Paparazzi / Roborazzi across font scale × light/dark × dynamic color on/off × size classes, TalkBack pass.

## UX conventions

Defaults to verify, not constants: refresh them with this profile's `Verified as of` date. Rule IDs are in `ux-principles.md`.

- **Wayfinding:** top app bar title, system and predictive back, navigation bar (compact) or rail (medium and up), drawer for many destinations.
- **Signifiers:** the filled, tonal, outlined, and text button hierarchy; state layers and ripple on every interactive surface.
- **Dialog buttons:** actions aligned to the trailing edge, the confirming action last and the dismissive one before it; the button names the action.
- **Destructive:** prefer acting at once with a Snackbar Undo; a dialog only for irreversible actions, with the verb on the button.
- **Undo and recovery:** Snackbar with an Undo action; predictive back never discards input without a prompt.
- **Settings apply model:** preferences apply immediately; no Save button.
- **Shortcuts:** keyboard shortcuts on large screens and ChromeOS, listed in the system Keyboard Shortcuts Helper.
- **Feedback:** state layers, haptics, a loading indicator for waits over about 1 s.

## Platform tells (add to Avoid when not chosen)

iOS-style back chevrons and iOS sheets everywhere · hard-coded hex instead of color roles · ignoring dynamic color with no reason · tween animations with linear easing · bouncy expressive springs on dense data tables · FAB on every screen · bottom nav with more than 5 items · drawer as primary nav on wide windows · ignored insets / no edge-to-edge · Material 2 components mixed with M3.
