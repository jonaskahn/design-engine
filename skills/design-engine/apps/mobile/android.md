# Android — Material 3 Expressive

Verified as of: 2026-12-15. Current: Android 17 (API 37, stable 2026-06-16), QPR2 = SDK 37.2 (2026-12-03); Android 18 Beta 1 since 2026-12-04. M3 Expressive, stable in Compose Material3 1.5.0 (2026-11-18) with Jetpack Compose 1.13 (BOM 2026.11.01, Kotlin 2.2+, compileSdk 37.1). Compose Material 2 deprecated. Android 17 is "Compose-first": new UI APIs only for Compose, Views in maintenance mode.
Sources: https://developer.android.com/jetpack/androidx/releases/compose-material3 · https://developer.android.com/blog/posts/jetpack-compose-november-2026-release · https://developer.android.com/blog/posts/android-17-is-here · https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes · https://github.com/androidx/androidx/blob/androidx-main/window/window-core/src/commonMain/kotlin/androidx/window/core/layout/WindowSizeClass.kt · https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MotionTokens.kt · https://m3.material.io/

## Default

`MaterialExpressiveTheme` with dynamic color, the expressive motion scheme and stock components. Brand enters through a seed color (dynamic color on, brand fallback when unavailable), type choice, shape emphasis and content.

Deviate:
- Dense productivity or data screens → `MotionScheme.standard()` and baseline (non-emphasized) type. Expressive overshoot hurts scanning.
- A brand that must not shift with wallpaper → disable dynamic color, generate a fixed scheme from the brand seed. Cost: the app stops matching the user's system palette.

## What changed vs baseline M3

- **Shape:** 35-shape library with built-in morphing; components morph (buttons square up when pressed, the loading indicator morphs continuously). The corner scale gains three `Shapes()` slots: largeIncreased, extraLargeIncreased, extraExtraLarge (`design/android.md` → Foundations).
- **Motion:** spring physics replaces duration + easing (Motion, below).
- **Type:** an emphasized variant of every baseline style; it changes weight only, never size or line height.
- **Color:** dynamic color (HCT tonal palettes) and the `surfaceContainer*` hierarchy stay; `expressiveLightColorScheme()` is the Expressive default. Expressive containers are more vibrant, and QPR2's wallpaper styles (Neutral, Soft, Bright, Bold) widen dynamic palettes: re-check contrast.
- **Components:** ButtonGroup, SplitButton, FAB menu, LoadingIndicator, docked and floating toolbars, wavy progress, toggle buttons, expressive TimePicker, updated TopAppBar/BottomAppBar, expressive lists (segmented, rounded, highlighted selection), updated nav bar and rail.
- Google reports 46 studies, 18,000+ participants, up to 4× faster element finding: vendor evidence, cite as such.

## Tokens

Color roles only (`primary`, `onPrimary`, `primaryContainer`, `surface`, `surfaceContainerLow…Highest`, `*Fixed` roles, `outline`, `error`…), never raw hex in components. Type and shape from the theme. Spacing on the 4 dp scale. Touch targets ≥ 48 × 48 dp. Elevation is tonal; shadows only where the component spec has them. Never fix a height or line count to Roboto metrics: from Android 18 the OEM can change the system sans.

## Control metrics

Sizes, radii, type and frames: `design/android.md`. Native builds use the stock components.

- Padding follows the control, not the frame: icon and label are vertically centered on one line; never shrink side padding to fit a longer label.
- Text in a control never runs past its edges. Buttons and chips truncate with an ellipsis or the layout gives them room; list items wrap to their two- or three-line size (`components.md` → Fit).

## Structure

| window class | width | navigation |
|---|---|---|
| Compact | < 600 dp | short navigation bar (3–5 destinations, stacked items), FAB where a primary action exists |
| Medium | 600–839 dp | collapsed wide navigation rail; short bar with horizontal items in tabletop posture or compact height |
| Expanded | 840–1199 dp | wide navigation rail (expanded rail replaces the drawer), list-detail |
| Large / Extra-large | 1200–1599 / ≥ 1600 dp | wide rail + list-detail or supporting pane (needs `supportLargeAndXLargeWidth = true`) |

Height classes ✓ `WindowSizeClass`: compact < 480, medium 480–899, expanded ≥ 900 dp. Check each layout at 600, 840, 1200 and 1600 dp wide and on both sides of 480 and 900 dp tall (`design/android.md` rule 18).

This is `NavigationSuiteScaffold`'s default choice. The older `NavigationBar`, `NavigationRail` and `NavigationDrawer` types remain, but the code steers to the short bar and wide rail.

Adaptive scaffolds (`NavigationSuiteScaffold`, `ListDetailPaneScaffold`, `SupportingPaneScaffold`), Navigation3 integration, fold posture and hinge avoidance.

- **Adaptive is mandatory:** at target 37 on sw ≥ 600 dp, Android 17 ignores orientation, resizability and aspect-ratio opt-outs (games exempt). Layouts must adapt.
- **Edge-to-edge is mandatory:** enforced from target 35, and at target 36 on Android 16+ the opt-out is disabled. Handle insets.
- **Predictive back is on:** at target 36 on Android 16+ the system back-to-home, cross-task and cross-activity animations run by default and `onBackPressed` is not called.

## Accessibility settings

Font scale (to 200%, non-linear), OEM system font (Android 18), display size, TalkBack, Switch Access, color correction and high-contrast text, remove animations (motion schemes must collapse), dark theme.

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
- Expressive spatial springs have lower damping and overshoot; effects springs are the same in both schemes. Values: `design/android.md` → Foundations.
- Springs stay the default. Where they can't run (web previews, CSS, Views transitions), use the easing and duration tokens (`design/android.md` → Foundations → Easing and durations).
- Views: the four Material patterns: container transform, shared axis, fade through, fade.
- Switch: "Remove animations" sets the animator duration scale to 0; Compose animations jump to their end. Custom loops and Lottie must check `Settings.Global.ANIMATOR_DURATION_SCALE`.
- Test: Developer options › Animator duration scale at 5× and off.

## Icons

Material Symbols, variable axes fill, weight, grade, optical size (ranges and license: `design/android.md`). No separate Filled font. One style (outlined, rounded or sharp) for the whole product. 24 dp by default. Selected: `FILL 1`, with the selection indicator. Mirroring: follow the RTL flag. Android screens use Material Symbols even when the iOS target in the same project uses SF Symbols (`_shared/icons.md` → Per target).

## Implementation

- **Jetpack Compose:** `androidx.compose.material3:material3:1.5.0`; `MaterialExpressiveTheme`, `MotionScheme`. Still experimental in 1.5.0, needing `@OptIn(ExperimentalMaterial3ExpressiveApi::class)`: `LoadingIndicator`, `ContainedLoadingIndicator`, `MaterialShapes`, `AppBarWithSearch`, carousel parallax, static `BottomSheet`. 1.5.0 breaks: Slider is stateful (`SliderState`), `LocalMotionScheme` → `MaterialTheme.motionScheme`, `TopAppBarDefaults.isAtTop` → `isAtStart`.
- **Views/XML:** Material Components for Android. Views are in maintenance mode from Android 17: prefer Compose for new screens.
- **Compose Multiplatform:** Material3, lags Android releases. Check the version.
- **Flutter:** M3 Expressive is **not available** officially. Work lives in the separate `material_ui` package (springs merged 2026-11-07; lists in backlog). Community packages (`material_3_expressive`, `material_expressive`): label as third-party imitation.
- **React Native / web:** imitation via libraries; Material Web is baseline M3.

## Verification tools

Compose UI tests with accessibility checks, Espresso `AccessibilityChecks`, Accessibility Scanner, Compose Preview screenshot tests, Paparazzi or Roborazzi across font scale × light/dark × dynamic color on/off × size classes, TalkBack pass.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** top app bar title, system and predictive back, short navigation bar (compact) or wide rail (medium and up), drawer for many destinations.
- **Signifiers:** filled, tonal, outlined and text button hierarchy; state layers and ripple on every interactive surface.
- **Dialog buttons:** actions trailing-aligned, confirming action last, dismissive before it. The button names the action.
- **Destructive:** prefer acting at once with a Snackbar Undo. A dialog only for irreversible actions, with the verb on the button.
- **Undo:** Snackbar with an Undo action. Predictive back never discards input without a prompt.
- **Settings apply model:** preferences apply immediately. No Save button.
- **Shortcuts:** keyboard shortcuts on large screens and ChromeOS, listed in the Keyboard Shortcuts Helper.
- **Feedback:** state layers, haptics, a loading indicator for waits over about 1 s.

## Tells

Add to Avoid when not chosen: iOS-style back chevrons and iOS sheets everywhere · hard-coded hex instead of color roles · ignoring dynamic color with no reason · tween animations with linear easing · bouncy expressive springs on dense data tables · FAB on every screen · bottom nav with more than 5 items · drawer as primary nav on wide windows · ignored insets, no edge-to-edge · Material 2 components mixed with M3 · iOS Dynamic Island, home indicator or iOS status glyphs on an Android frame · a device frame drawn from remembered numbers · button icons that don't match the button size's token (default 18, XS and S 20, M 24, L 32, XL 40) · the 80 dp baseline navigation bar drawn as the Expressive default · layouts fixed to Roboto glyph metrics · labels clipped or spilling out of buttons and chips.
