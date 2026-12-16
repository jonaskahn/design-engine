# Frameworks

Load this only when the target is built with a cross-platform framework. It says which platform looks each framework draws natively and how to work when it can only imitate. Verified as of: 2026-12-11.

## Frameworks

| framework | Apple Liquid Glass | M3 Expressive | Fluent / WinUI | libadwaita | Breeze |
|---|---|---|---|---|---|
| SwiftUI / UIKit / AppKit | native | — | — | — | — |
| Jetpack Compose | — | native (1.5.0) | — | — | — |
| Compose Multiplatform | imitation on iOS (can embed UIKit views) | Material3, lags Android | imitation | no | no |
| Flutter | imitation (Cupertino is pre-glass) | not official; `material_ui` in progress | `fluent_ui` (imitation) | community packages (imitation) | no |
| React Native | native system bars on iOS get glass | partial via libraries | RN Windows native | no | no |
| .NET MAUI / Uno | native on iOS / Mac Catalyst | imitation | native (WinUI head) | no | no |
| Avalonia | imitation | imitation | Fluent theme (imitation) | no | no |
| Tauri / Electron | window vibrancy only | web imitation | Mica/Acrylic backdrop + Fluent web | no | no |
| Qt | macOS: Quick `macOS` style draws natively (no Switch, TabBar: Fusion fallback); iOS style is an image imitation | Material style: M3 baseline, M2 default colours (set the accent) | native `Windows` style by default; `FluentWinUI3` opt-in imitation, no Mica | Fusion (look-alike) | native via Breeze / `org.kde.desktop`; Union in beta |
| Slint | imitation | imitation | Fluent-style (imitation) | no | no |
| GTK 4 (any binding) | no | no | no | native | no |

When the framework can only imitate, say so once in Build Notes, then:
- imitate structure and behavior first (navigation placement, back, sheets, menus), materials last;
- never fake Liquid Glass with blur + white border on non-Apple targets; on Apple targets prefer embedding native bars over painting glass;
- map tokens per platform from one source (DESIGN.md + DTCG tokens with per-platform resolver sets), not one hard-coded theme;
- honor each OS's accessibility settings through the framework's APIs;
- use each platform's transitions, never one custom route animation everywhere:
  - **Flutter:** platform-adaptive page transitions (`CupertinoPageRoute` on Apple, `PageTransitionsTheme` with the predictive-back builder on Android);
  - **React Native:** a native stack (react-native-screens) gives native push, sheets and back gestures; a JS-drawn stack only imitates;
  - **Compose Multiplatform, MAUI, Avalonia:** each platform's transition style where the framework allows; say where it can't;
  - **Electron, Tauri:** OS window animations untouched; content follows the web rules.
- A framework that can't render a platform's dialog or button box natively imitates its order and roles. Build Notes say so.
