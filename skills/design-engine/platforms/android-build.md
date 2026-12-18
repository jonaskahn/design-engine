# Android — native build

APIs and test tools for a Compose or Views build. Load only when a native build is asked. Rules, metrics and status marks: `platforms/android.md`.

## Motion APIs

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
| content arrival | placeholder, then content crossfade |
| gesture | `AnchoredDraggable`, predictive back |
| feedback | ripple and state layer, shape squaring on press |
| value change | `AnimatedContent` |

- Inherit Navigation transitions, predictive back (in-app through Navigation or `PredictiveBackHandler`) and Material components, which read the theme's `MotionScheme`. Also `AnimatedContent`, `animateContentSize`, `Modifier.animateItem()`, shared elements (`SharedTransitionLayout`; check stability for your Compose version).
- Tune with `MaterialTheme.motionScheme.{fast|default|slow}{Spatial|Effects}Spec()`, not raw specs. Spatial springs for position, size, shape; effects springs for color and opacity.
- Views: the four Material patterns: container transform, shared axis, fade through, fade.
- Switch: "Remove animations" sets the animator duration scale to 0; Compose animations jump to their end. Custom loops and Lottie must check `Settings.Global.ANIMATOR_DURATION_SCALE`.
- Test: Developer options › Animator duration scale at 5× and off.

## Implementation

- **Jetpack Compose:** `androidx.compose.material3:material3:1.5.0`; `MaterialExpressiveTheme`, `MotionScheme`. Still experimental in 1.5.0, needing `@OptIn(ExperimentalMaterial3ExpressiveApi::class)`: `LoadingIndicator`, `ContainedLoadingIndicator`, `MaterialShapes`, `AppBarWithSearch`, carousel parallax, static `BottomSheet`. 1.5.0 breaks: Slider is stateful (`SliderState`); `LocalMotionScheme` becomes `MaterialTheme.motionScheme`; `TopAppBarDefaults.isAtTop` becomes `isAtStart`.
- **Views/XML:** Material Components for Android. Views are in maintenance mode from Android 17: prefer Compose for new screens.
- **Compose Multiplatform:** Material3, lags Android releases. Check the version.
- **Flutter:** M3 Expressive is **not available** officially. Work lives in the separate `material_ui` package (springs merged 2026-11-07; lists in backlog). Community packages (`material_3_expressive`, `material_expressive`): label as third-party imitation.
- **React Native / web:** imitation via libraries; Material Web is baseline M3.
- Dynamic color: `dynamicLight/DarkColorScheme(context)` with a fallback scheme. Pointer sizing flag: `isPrecisionPointerComponentSizingEnabled` (`C:PrecisionPointer`).

## Verification tools

Compose UI tests with accessibility checks, Espresso `AccessibilityChecks`, Accessibility Scanner, Compose Preview screenshot tests, Paparazzi or Roborazzi across font scale × light/dark × dynamic color on/off × size classes, TalkBack pass. Commands, settings matrix and tree dumps: `quality/capture-native.md`.
