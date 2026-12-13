# Android — Material 3 Expressive

Verified as of: 2026-12-11. Current: M3 Expressive, stable in Compose Material3 1.5.0 (2026-11-18) with Jetpack Compose 1.13 (BOM 2026.11.01; compileSdk 37.1 reported). Compose Material 2 deprecated. Material Android is "Compose-first" (I/O 2026).
Sources: https://m3.material.io/ · https://m3.material.io/blog/compose-material-3-is-stable · https://developer.android.com/blog/posts/jetpack-compose-november-2026-release · https://developer.android.com/develop/ui/compose/layouts/adaptive

## Default

`MaterialExpressiveTheme` with dynamic color, the expressive motion scheme and stock components. Brand enters through a seed color (dynamic color on, brand fallback when unavailable), type choice, shape emphasis and content.

Deviate:
- Dense productivity or data screens → `MotionScheme.standard()` and baseline (non-emphasized) type. Expressive overshoot hurts scanning.
- A brand that must not shift with wallpaper → disable dynamic color, generate a fixed scheme from the brand seed. Cost: the app stops matching the user's system palette.

## What changed vs baseline M3

- **Shape:** 35-shape library with built-in morphing; components morph (buttons square up when pressed, the loading indicator morphs continuously). Corner scale adds Large-increased 20 dp, Extra-large-increased 32 dp, Extra-extra-large 48 dp *(from m3.material.io snippets: confirm in Compose source)*.
- **Motion:** spring physics replaces duration + easing (Motion, below).
- **Type:** an emphasized variant of every baseline style. Baseline (sp): Display 57/45/36 · Headline 32/28/24 · Title 22/16/14 · Body 16/14/12 · Label 14/12/11.
- **Color:** dynamic color (HCT tonal palettes) and the `surfaceContainer*` hierarchy stay. Expressive containers are more vibrant: re-check contrast.
- **Components:** ButtonGroup, SplitButton, FAB menu, LoadingIndicator, docked and floating toolbars, wavy progress, toggle buttons, expressive TimePicker, updated TopAppBar/BottomAppBar, expressive lists (segmented, rounded, highlighted selection), updated nav bar and rail.
- Google reports 46 studies, 18,000+ participants, up to 4× faster element finding: vendor evidence, cite as such.

## Tokens

Color roles only (`primary`, `onPrimary`, `primaryContainer`, `surface`, `surfaceContainerLow…Highest`, `outline`, `error`…), never raw hex in components. Type and shape from the theme. Spacing on a 4 dp grid (8 dp rhythm). Touch targets ≥ 48 × 48 dp. Elevation is tonal; shadows only where the component spec has them.

## Structure

| window class | width | navigation |
|---|---|---|
| Compact | < 600 dp | navigation bar (3–5 destinations), FAB where a primary action exists |
| Medium | 600–839 dp | navigation rail |
| Expanded | 840–1199 dp | rail (expanded rail replaces the drawer), list-detail |
| Large / Extra-large | 1200–1599 / ≥ 1600 dp | rail + list-detail or supporting pane |

Adaptive scaffolds (`NavigationSuiteScaffold`, `ListDetailPaneScaffold`, `SupportingPaneScaffold`), Navigation3 integration, fold posture and hinge avoidance, predictive back. Edge-to-edge is enforced on recent target SDKs: handle insets.

## Accessibility settings

Font scale (to 200%, non-linear), display size, TalkBack, Switch Access, color correction and high-contrast text, remove animations (motion schemes must collapse), dark theme.

## Motion

Inherit Navigation transitions, predictive back (system back-to-home and cross-activity animations, in-app through Navigation or `PredictiveBackHandler`), and Material components, which read the theme's `MotionScheme`. Also `AnimatedContent`, `animateContentSize`, `Modifier.animateItem()`, shared elements (`SharedTransitionLayout`; check stability for your Compose version).

| relationship | API |
|---|---|
| hierarchy | Navigation (Navigation3) transitions + predictive back; shared axis X |
| object persists | `SharedTransitionLayout` + `sharedElement()`; `MaterialContainerTransform` (Views) |
| peers | fade through |
| sequence | shared axis X |
| temporary task | `ModalBottomSheet`, dialogs |
| anchored transient | `DropdownMenu`, tooltips |
| in-place change | `animateContentSize`, `AnimatedContent`, shape morph |
| list change | `Modifier.animateItem()` |
| content arrival | placeholder → content crossfade |
| gesture | `AnchoredDraggable`, predictive back |
| feedback | ripple and state layer, shape squaring on press |
| value change | `AnimatedContent` |

- `MotionScheme.expressive()` (theme default, overshoot) or `MotionScheme.standard()` (higher damping). Per screen by level: standard on operating and reading screens, expressive on browsing and moment screens of brand-led apps.
- Tune with `MaterialTheme.motionScheme.{fast|default|slow}{Spatial|Effects}Spec()`, not raw specs. Spatial springs for position, size, shape; effects springs for color and opacity.
- Standard springs (MDC Android, damping / stiffness): spatial 0.9 / 1400 · 700 · 300 (fast · default · slow); effects 1.0 / 3800 · 1600 · 800. Expressive spatial springs have lower damping and overshoot *(third-party: fast ≈ 0.6 / 800, default ≈ 0.8 / 380)*: read them from the API.
- Views: the four Material patterns: container transform, shared axis, fade through, fade.
- Switch: "Remove animations" sets the animator duration scale to 0; Compose animations jump to their end. Custom loops and Lottie must check `Settings.Global.ANIMATOR_DURATION_SCALE`.
- Test: Developer options › Animator duration scale at 5× and off.

## Icons

Material Symbols, variable axes fill, weight, grade, optical size. One style (outlined, rounded or sharp) for the whole product. 24 dp, with 20, 40 and 48 dp optical sizes. Selected: `FILL 1`, with the selection indicator. Mirroring: follow the RTL flag.

## Implementation

- **Jetpack Compose:** `androidx.compose.material3:material3:1.5.0`; `MaterialExpressiveTheme`, `MotionScheme`. `LoadingIndicator` and `MaterialShapes` may still need `@OptIn(ExperimentalMaterial3ExpressiveApi::class)` *(secondary)*.
- **Views/XML:** Material Components for Android. Expressive arrives Compose-first: prefer Compose for new screens.
- **Compose Multiplatform:** Material3, lags Android releases. Check the version.
- **Flutter:** M3 Expressive is **not available** officially. Work lives in the separate `material_ui` package (springs merged 2026-11-07; lists in backlog). Community packages (`material_3_expressive`, `material_expressive`): label as third-party imitation.
- **React Native / web:** imitation via libraries; Material Web is baseline M3.

## Verification tools

Compose UI tests with accessibility checks, Espresso `AccessibilityChecks`, Accessibility Scanner, Compose Preview screenshot tests, Paparazzi or Roborazzi across font scale × light/dark × dynamic color on/off × size classes, TalkBack pass.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** top app bar title, system and predictive back, navigation bar (compact) or rail (medium and up), drawer for many destinations.
- **Signifiers:** filled, tonal, outlined and text button hierarchy; state layers and ripple on every interactive surface.
- **Dialog buttons:** actions trailing-aligned, confirming action last, dismissive before it. The button names the action.
- **Destructive:** prefer acting at once with a Snackbar Undo. A dialog only for irreversible actions, with the verb on the button.
- **Undo:** Snackbar with an Undo action. Predictive back never discards input without a prompt.
- **Settings apply model:** preferences apply immediately. No Save button.
- **Shortcuts:** keyboard shortcuts on large screens and ChromeOS, listed in the Keyboard Shortcuts Helper.
- **Feedback:** state layers, haptics, a loading indicator for waits over about 1 s.

## Tells

Add to Avoid when not chosen: iOS-style back chevrons and iOS sheets everywhere · hard-coded hex instead of color roles · ignoring dynamic color with no reason · tween animations with linear easing · bouncy expressive springs on dense data tables · FAB on every screen · bottom nav with more than 5 items · drawer as primary nav on wide windows · ignored insets, no edge-to-edge · Material 2 components mixed with M3.
