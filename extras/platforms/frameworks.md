# Frameworks

Load only for a cross-platform framework: native looks per framework, and how to work when it imitates. Verified as of: 2026-12-11; Flutter, React Native, Tauri and Compose Multiplatform rows 2026-12-30.

## Frameworks

| framework | Apple Liquid Glass | M3 Expressive | Fluent, WinUI |
|---|---|---|---|
| SwiftUI, UIKit, AppKit | native | — | — |
| Jetpack Compose | — | native (1.5.0) | — |
| Compose Multiplatform | imitation on iOS (can embed UIKit views) | Material3 1.5.0 in 1.13.0; may lag Android | imitation |
| Flutter | imitation (Cupertino is pre-glass) | official in part: `material_ui`, per component (icon button first); check its changelog | `fluent_ui` (imitation) |
| React Native | native system bars on iOS get glass; Expo UI draws SwiftUI | Expo UI draws Jetpack Compose; other libraries imitate | RN Windows native |
| .NET MAUI, Uno | native on iOS, Mac Catalyst | imitation | native (WinUI head) |
| Avalonia | imitation | imitation | Fluent theme (imitation) |
| Tauri, Electron | window effects only: Tauri 2.12 has Liquid Glass, Electron vibrancy | web imitation | Mica/Acrylic backdrop + Fluent web |
| Slint | imitation | imitation | Fluent-style (imitation) |

**Flutter packages:** Flutter 3.50 deprecates `flutter/material.dart` and `flutter/cupertino.dart`. New code imports `material_ui` and `cupertino_ui`; an existing app moves with `dart fix --apply --code=migrate_design_widgets`. In an app that has not moved, widgets from a package that has ignore the app's theme with no error: look at the dark theme after every package update.

**React Native bars:** `expo-router/native-tabs` (SDK 58) draws the system tab bar on iOS and Material tabs on Android, 5 at most there. Expo UI is stable since SDK 56.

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
