# Android default look — sources and open items

Maintainer notes for `skills/design-engine/platforms/android/look.md` and `extras/platforms/android/tokens.json`. Verified as of 2026-12-15. Refresh the rows these sources back when you re-check, then bump the date in both files.

## Sources
- `extras/platforms/android/surfaces.md`, all read 2026-12-31 under https://developer.android.com/: docs/quality-guidelines/widget-quality (tiers, sizes, edges, corner, color, targets, scrolling, before sign-in) · develop/ui/compose/glance/create-app-widget (28 dp, inner corner) · design/ui/mobile/guides/widgets/style (one shape) · design/ui/mobile/guides/widgets/sizing · develop/ui/views/notifications/live-update (styles, no custom view, chip, what isn't allowed, parcels) · reference/android/app/Notification.Builder (`setShortCriticalText`) · design/ui/mobile/guides/home-screen/live-updates (alerts) · develop/ui/views/quicksettings-tiles.
- Feed and supporting pane in `products/mobile-app.md`, read 2026-12-31: https://developer.android.com/develop/adaptive-apps/guides/canonical-layouts and https://developer.android.com/develop/adaptive-apps/guides/build-a-supporting-pane-layout. "Reading order stays" is ours.
- `platforms/android/large.md`, all read 2026-12-31 under https://developer.android.com/: develop/adaptive-apps/guides/foldables/make-your-app-fold-aware · …/foldables/learn-about-foldables · …/foldables/trifolds-and-landscape-foldables · design/ui/mobile/guides/layout-and-content/postures-and-orientation · docs/quality-guidelines/adaptive-app-quality (tier-2 and tier-3) · test sizes for `platforms/android/frame.md`: docs/quality-guidelines/adaptive-app-quality, its list of device types · develop/adaptive-apps/quality-guidelines/adaptive-app-quality/experiences/desktop · develop/adaptive-apps/guides/support-desktop-windowing · develop/adaptive-apps/guides/googlebook/overview · design/ui/desktop/guides/interaction/pointer-interactions · design/ui/desktop/guides/foundations/get-started · develop/adaptive-apps/guides/app-orientation-aspect-ratio-resizability · about/versions/17/changes/ff-restrictions-ignored · develop/adaptive-apps/guides/adaptive-dos-and-donts. Sheet maximum of 640 dp: `C:SheetDefaults`. Ours, not Google's: the open sheet that survives a fold, "keep the pane's own margin" beside a fold.
- adb, `screencap` over `exec-out`, read 2026-12-31: https://developer.android.com/tools/adb. Not on that page: `cmd uimode night` and `font_scale` (◌ in `platforms/duties/mobile.md` → Look at it).
- Compose Material3 releases: https://developer.android.com/jetpack/androidx/releases/compose-material3
- Compose Nov 2026 release: https://developer.android.com/blog/posts/jetpack-compose-november-2026-release
- Android 17 is here: https://developer.android.com/blog/posts/android-17-is-here
- Material 3 in Compose: https://developer.android.com/develop/ui/compose/designsystems/material3
- Window size classes: https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes
- `W:WindowSizeClass`: https://github.com/androidx/androidx/blob/androidx-main/window/window-core/src/commonMain/kotlin/androidx/window/core/layout/WindowSizeClass.kt
- Android 14 features (font scaling to 200%, non-linear): https://developer.android.com/about/versions/14/features
- Accessibility, touch target: https://developer.android.com/guide/topics/ui/accessibility/apps
- System bars: https://developer.android.com/design/ui/mobile/guides/foundations/system-bars
- Android 16 behavior changes: https://developer.android.com/about/versions/16/behavior-changes-16
- Android 17 release notes: https://developer.android.com/about/versions/17/release-notes
- Android 18 Beta 1: https://developer.android.com/blog/posts/the-first-beta-of-android-18
- androidx tokens (`T:` below, `MotionTokens.kt` among them): https://github.com/androidx/androidx/tree/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens
- androidx components (`C:` below): https://github.com/androidx/androidx/tree/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3
- Material 3 site (JavaScript only): https://m3.material.io/
- Pixel 11 specs: https://store.google.com/product/pixel_11_specs?hl=en-US
- Material Symbols: https://developers.google.com/fonts/docs/material_symbols

## Open items
- Not published: a distance to keep from a fold, the height of the header bar in a desktop window, a maximum width for text fields (m3.material.io could not be read).
- ◌ Status bar height, cutout size and position, display corner radius for Pixel 11 family: read from the Android Studio device definition or emulator.
- Pixel 11 dp viewport is derived; Pixel 11 Pro and Pro XL default densities unknown.
- Conflicts (Compose renders the Defaults): outlined field focused border 2 (Defaults) vs 3 (token); plain tooltip max width 200 (Defaults) vs 320 (token); default button icon 18 (`ButtonDefaults.IconSize`, still marked TODO) vs 20 (`BaselineButtonTokens.IconSize`); chip icon-label gap 8 (`ChipContent`) vs 4 (`ChipsTokens` Expressive draft).
- Trunk (`androidx-main`) values may differ from the 1.5.0 tag. m3.material.io spec pages were unreadable (JavaScript only).
- High-contrast schemes: Compose Material3 has no contrast-level API or medium / high static schemes ✓ `DynamicTonalPalette.android.kt`. On API 34+ dynamic schemes read the system role colors; ◌ whether those follow the user's contrast setting is unchecked.
- ◌ The I/O 2026 "8 dp spacing system" claim could not be read (m3.material.io is JavaScript only). `T:MeasurementTokens` is still a 4 dp scale with 2 / 6 / 10 / 14 steps: keep it.
