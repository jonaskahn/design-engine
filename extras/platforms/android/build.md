# Android — native build

APIs and test tools for a Compose or Views build. Load only when a native build is asked. Rules, metrics and status marks: `platforms/android/look.md`.

**Newest code:** Google keeps Android skills, for example for Compose (https://developer.android.com/tools/agents/android-skills). One is installed here: let it write the code from this design, and keep the design's decisions. None: say once that it exists. Never set one up yourself.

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
- Tune with `MaterialTheme.motionScheme.{fast|default|slow}{Spatial|Effects}Spec()`, not raw specs.
- Views: the four Material patterns: container transform, shared axis, fade through, fade.
- Switch: "Remove animations" sets the animator duration scale to 0; Compose animations jump to their end. Custom loops and Lottie must check `Settings.Global.ANIMATOR_DURATION_SCALE`.
- Test: Developer options › Animator duration scale at 5× and off.

## Implementation

- **Jetpack Compose:** `androidx.compose.material3:material3:1.5.0`; `MaterialExpressiveTheme`, `MotionScheme`. Still experimental in 1.5.0, needing `@OptIn(ExperimentalMaterial3ExpressiveApi::class)`: `LoadingIndicator`, `ContainedLoadingIndicator`, `MaterialShapes`, `AppBarWithSearch`, carousel parallax, static `BottomSheet`. 1.5.0 breaks: Slider is stateful (`SliderState`); `LocalMotionScheme` becomes `MaterialTheme.motionScheme`; `TopAppBarDefaults.isAtTop` becomes `isAtStart`.
- **Views/XML:** Material Components for Android. Views are in maintenance mode from Android 17: prefer Compose for new screens.
- **Compose Multiplatform:** Material3, may lag Android releases (1.13.0 is based on 1.5.0). Check the version.
- **Flutter:** M3 Expressive is official **in part**, in the separate `material_ui` package, component by component: read its changelog before promising one. `flutter/material.dart` is deprecated since Flutter 3.50 (`extras/platforms/frameworks.md` → Frameworks). Community packages (`material_3_expressive`, `material_expressive`): label as third-party imitation.
- **React Native:** Expo UI draws real Jetpack Compose controls (stable since SDK 56); other libraries imitate.
- **Web:** imitation; Material Web is baseline M3.
- Dynamic color: `dynamicLight/DarkColorScheme(context)` with a fallback scheme. Pointer sizing flag: `isPrecisionPointerComponentSizingEnabled` (`C:PrecisionPointer`).

## Verification tools

Compose UI tests with accessibility checks, Espresso `AccessibilityChecks`, Accessibility Scanner, Compose Preview screenshot tests, Paparazzi or Roborazzi across font scale × light/dark × dynamic color on/off × size classes, TalkBack pass. Commands, settings matrix and tree dumps: `extras/checks/capture-native.md`.
