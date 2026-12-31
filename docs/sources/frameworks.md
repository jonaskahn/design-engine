# Frameworks: sources and open items

Maintainer notes for `extras/platforms/frameworks.md` and the framework lines in `extras/platforms/android/build.md` and `extras/platforms/ios/build.md`. Read 2026-12-31. Framework facts change monthly: re-check before each release.

## Sources
- Flutter, Material and Cupertino as packages (3.50, `dart fix`, theme mismatch): https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui
- `material_ui` changelog (Expressive per component, read up to 1.14.0): https://pub.dev/packages/material_ui/changelog
- Expo UI stable since SDK 56: https://expo.dev/blog/expo-ui-stable-sdk-56
- Expo native tabs (SDK 58 import, 5 tabs on Android): https://docs.expo.dev/router/advanced/native-tabs/
- Tauri 2.12.0 (Liquid Glass window effects): https://v2.tauri.app/release/tauri/v2.12.0/
- Compose Multiplatform 1.13.0 (Material3 1.5.0): https://kotlinlang.org/docs/multiplatform/whats-new-compose-113.html

- Who draws, read 2026-12-31, mostly in the vendors' own repositories because their sites were not reachable: Flutter https://docs.flutter.dev/resources/architectural-overview · Expo UI https://docs.expo.dev/versions/v58.0.0/sdk/ui/ · NativeScript https://docs.nativescript.org/ui/button · .NET MAUI https://learn.microsoft.com/dotnet/maui/user-interface/controls/ and https://learn.microsoft.com/dotnet/maui/user-interface/material-design · Avalonia https://docs.avaloniaui.net · Capacitor, Ionic, Tauri, Electron: their README files on GitHub
- Glass with Compose Multiplatform (SwiftUI shell): https://kotlinlang.org/docs/multiplatform/ios-liquid-glass.html
- `cupertino_ui` changelog (no word of glass up to 1.1.8): https://pub.dev/packages/cupertino_ui/changelog

## Open
- .NET MAUI 11: Microsoft's "What's new" reads as if Material 3 were on by default; its Material page and the code (`RuntimeFeature.cs`, tag 11.0.0) say off. We follow the code.
- Liquid Glass in Flutter: only visible in open issues. Nothing released, so no date in the skill.
- Uno and Slint: not read again in 5.3.
