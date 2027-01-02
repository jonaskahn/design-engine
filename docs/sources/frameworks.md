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

- Component page and motion per framework (`extras/elements/component-page.md`, `extras/elements/part-sources.md`), read 2027-01-02:
  - Storybook 11.1, frameworks and lowest versions: https://storybook.js.org/docs/configure/integration/frameworks · https://storybook.js.org/docs/releases/migration-guide
  - React 19.3, `<ViewTransition>` stable, web only, no reduced motion by itself: https://react.dev/blog/2026/09/09/react-19-3 · https://react.dev/reference/react/ViewTransition
  - Vue: https://vuejs.org/guide/built-ins/transition-group · Svelte, out of reach for CSS: https://svelte.dev/docs/svelte/transition · https://svelte.dev/docs/svelte/svelte-motion
  - Angular: https://angular.dev/guide/animations · https://angular.dev/guide/animations/migration · https://angular.dev/guide/aria/overview
  - Astro: https://docs.astro.build/en/guides/view-transitions/ · Reanimated: https://docs.swmansion.com/react-native-reanimated/docs/guides/accessibility/
  - Motion, `reducedMotion` is `"never"` by default: https://motion.dev/docs/react-motion-config · https://motion.dev/docs/vue-motion-config · paid pieces: https://motion.dev/llms.txt
  - Development only: https://vite.dev/guide/env-and-mode · https://nextjs.org/docs/pages/api-reference/config/next-config-js/pageExtensions · https://nuxt.com/docs/4.x/getting-started/configuration · https://svelte.dev/docs/kit/migrating-to-sveltekit-3
  - Flutter previewer, stable since 3.47: https://docs.flutter.dev/tools/widget-previewer · Xcode previews: https://developer.apple.com/documentation/xcode/adding-previews-to-your-interface-files
  - shadcn/ui on Base UI by default since July 2026: https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default · versions and licenses: the npm registry

## Open
- Component page recipes: Angular not tried. Expo, SwiftUI, Compose and Flutter previews written from their docs, never run.
- Compose screenshot tests moved from their own plugin to AGP test suites, still experimental (https://developer.android.com/studio/preview/compose-screenshot-testing-with-testsuites): not named in the skill.
- .NET MAUI 11: Microsoft's "What's new" reads as if Material 3 were on by default; its Material page and the code (`RuntimeFeature.cs`, tag 11.0.0) say off. We follow the code.
- Liquid Glass in Flutter: only visible in open issues. Nothing released, so no date in the skill.
- Uno and Slint: not read again in 5.3.
