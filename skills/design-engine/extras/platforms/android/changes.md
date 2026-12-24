# Android — what changed vs baseline M3

Expressive changes behind `platforms/android/look.md`. Load only to refresh that file, check a fact against a release, or when the user asks what changed. Rules, metrics and status marks: `platforms/android/look.md`.

## What changed vs baseline M3

- **Shape:** 35-shape library with built-in morphing; components morph (buttons square up when pressed, the loading indicator morphs continuously). The corner scale gains three `Shapes()` slots: largeIncreased, extraLargeIncreased, extraExtraLarge (`platforms/android/look.md` → Shape).
- **Motion:** spring physics replaces duration + easing (`platforms/android/look.md` → Motion).
- **Type:** an emphasized variant of every baseline style; it changes weight only, never size or line height.
- **Color:** dynamic color (HCT tonal palettes) and the `surfaceContainer*` hierarchy stay; `expressiveLightColorScheme()` is the Expressive default. Expressive containers are more vibrant, and QPR2's wallpaper styles widen dynamic palettes (`platforms/android/look.md` → Color).
- **Components:** ButtonGroup, SplitButton, FAB menu, LoadingIndicator, docked and floating toolbars, wavy progress, toggle buttons, expressive TimePicker, updated TopAppBar/BottomAppBar, expressive lists (segmented, rounded, highlighted selection), updated nav bar and rail.
- Google reports 46 studies, 18,000+ participants, up to 4× faster element finding: vendor evidence, cite as such.
