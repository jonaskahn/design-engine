# Frameworks

Load only for a cross-platform framework: native looks per framework, and how to work when it imitates. Verified as of: 2026-12-31; Uno and Slint rows 2026-12-11.

## Frameworks

| who draws | framework | Apple Liquid Glass | M3 Expressive | Fluent, WinUI |
|---|---|---|---|---|
| system | SwiftUI, UIKit, AppKit | native | — | — |
| system | Jetpack Compose | — | native | — |
| system | React Native | native system bars on iOS get glass; Expo UI draws SwiftUI | Expo UI draws Jetpack Compose; other libraries imitate | RN Windows native |
| system | NativeScript | system parts, so glass comes with them | plain Android parts until the app's theme sets Material 3 | — |
| system | .NET MAUI | native on iOS, Mac Catalyst | off until the project sets `<UseMaterial3>true</UseMaterial3>` | native (WinUI head) |
| system | Uno | native on iOS, Mac Catalyst | imitation | native (WinUI head) |
| framework | Compose Multiplatform outside Android | imitation on iOS. Kotlin's own way to real glass: SwiftUI owns tabs and navigation, Compose draws each screen | Material3, may lag Android | imitation |
| framework | Flutter | imitation, also in `cupertino_ui` | official in part: `material_ui`, switched on per component; check its changelog | `fluent_ui` (imitation) |
| framework | Avalonia | imitation | imitation | Fluent theme (imitation) |
| framework | Slint | imitation | imitation | Fluent-style (imitation) |
| web view | Tauri, Electron | window effects only: Tauri has Liquid Glass, Electron vibrancy | web imitation | Mica/Acrylic backdrop + Fluent web |
| web view | Capacitor, Ionic | web imitation | web imitation | — |

**Versions, read 2026-12-31:** Compose Material3 1.5.0 · Compose Multiplatform 1.13.0 · Flutter 3.50, `material_ui` 1.14.0, `cupertino_ui` 1.1.8 · Expo SDK 58 · .NET MAUI 11 · Tauri 2.13.1.

**Flutter packages:** current Flutter deprecates `flutter/material.dart` and `flutter/cupertino.dart`. New code imports `material_ui` and `cupertino_ui`; an existing app moves with `dart fix --apply --code=migrate_design_widgets`. In an app that has not moved, widgets from a package that has ignore the app's theme with no error: look at the dark theme after every package update.

**React Native bars:** `expo-router/native-tabs` draws the system tab bar on iOS and Material tabs on Android, 5 at most there. Before SDK 58 the import is `expo-router/unstable-native-tabs`.

**Qt:** `Windows` and `macOS` styles are native; `FluentWinUI3`, iOS and Material imitate. Details: `extras/platforms/qt/look.md` → Default style per OS.

Linux: **GTK 4** (any binding) draws libadwaita natively and nothing else. Flutter community packages imitate libadwaita; Qt Fusion is a look-alike. **Breeze** is native only in Qt (`org.kde.desktop`; Union in beta, `extras/platforms/kde/look.md`). No other framework draws either.

Imitation only: say so once in Build Notes, then:
- structure and behavior first (navigation placement, back, sheets, menus), materials last;
- never fake Liquid Glass with blur + white border on non-Apple targets; on Apple targets prefer embedded native bars to painted glass;
- map tokens per platform from one source (DESIGN.md + DTCG tokens, per-platform resolver sets), never one hard-coded theme;
- honor each OS's accessibility settings via framework APIs;
- each platform's transitions, never one custom route animation everywhere:
  - **Flutter:** platform-adaptive page transitions (`CupertinoPageRoute` on Apple, `PageTransitionsTheme` with the predictive-back builder on Android);
  - **React Native:** native stack (react-native-screens) for push, sheets, back gestures; a JS-drawn stack only imitates;
  - **Compose Multiplatform, MAUI, Avalonia:** platform transition style where allowed; say where not;
  - **Electron, Tauri:** OS window animations untouched; content follows web rules.
- No native dialog or button box: imitate its order and roles; say so in Build Notes.

Own design system (`look: custom`, user's choice): not an imitation, so the list above does not apply. Then:
- one token source for every target is fine; one brand transition is fine while Reduce Motion and system back survive;
- keep every row of the contract per target (`platforms/duties/all.md` names the file), through framework APIs;
- name the system in `settings.design-system`; review judges it against itself (`extras/checks/review/native.md` → Layers).
