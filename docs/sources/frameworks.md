# Frameworks: sources and open items

Maintainer notes for `extras/platforms/frameworks.md` and the framework lines in `extras/platforms/android/build.md` and `extras/platforms/ios/build.md`. Read 2026-12-31. Framework facts change monthly: re-check before each release.

## Sources
- Flutter, Material and Cupertino as packages (3.50, `dart fix`, theme mismatch): https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui
- `material_ui` changelog (Expressive, copy of 2026-10-25, up to 1.8.0): https://pub.dev/packages/material_ui/changelog
- Expo UI stable since SDK 56: https://expo.dev/blog/expo-ui-stable-sdk-56
- Expo native tabs (SDK 58 import, 5 tabs on Android): https://docs.expo.dev/router/advanced/native-tabs/
- Tauri 2.12.0 (Liquid Glass window effects): https://v2.tauri.app/release/tauri/v2.12.0/
- Compose Multiplatform 1.13.0 (Material3 1.5.0): https://kotlinlang.org/docs/multiplatform/whats-new-compose-113.html

## Open
- Which components have Expressive in `material_ui` after 1.8.0. The changelog names only the icon button up to there.
- .NET MAUI 11 on Android: which controls use Material 3 by default. Not read.
