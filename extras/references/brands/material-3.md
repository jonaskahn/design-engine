# Material Design 3 Expressive (Google)
Source: https://m3.material.io/styles/shape/overview-principles , https://m3.material.io/blog/building-with-m3-expressive , https://developer.android.com/jetpack/androidx/releases/compose-material3 , https://github.com/androidx/androidx (`MaterialTheme.kt`, `MaterialShapes.kt`, `MotionScheme.kt`) , https://flutter.dev/blog/decoupling-material-cupertino
Verified as of: 2026-12-31
Verify at lock-in: Expressive vs baseline M3. Expressive theming is stable since Compose Material3 1.5.0 (2026-11-18) but opt-in through `MaterialExpressiveTheme`; plain `MaterialTheme` keeps the standard motion scheme. Flutter: official Expressive in progress, not shipped (2026-09).
Character: Systematic and accessible by construction, now more emotive: tonal palettes from a seed or the user's wallpaper, a 35-shape library with morphing, and spring-based motion.
Poor fit for: editorial magazines, luxury branding
Numbers: `platforms/android/look.md`.
Brand layer (web, other targets): tonal roles from one seed (Material Theme Builder), Roboto Flex or Google Sans Flex (both SIL OFL). `@material/web` is in maintenance mode. Bouncy springs only on brand-led screens.
Signature moves: button groups and split buttons, FAB menu, morphing loading indicator, floating toolbar, wavy progress, tonal surface containers, navigation bar → rail by window size class
Slop overlap: pill-shaped buttons, tinted dark surfaces, bouncy motion (deliberate here; tonal roles are not the "purple gradient" tell — but bouncy springs on dense data screens are)
