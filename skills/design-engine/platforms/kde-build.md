# KDE Plasma — native build

APIs, style selection and test tools for a Kirigami or QtWidgets build. Load only when a native build is asked. Rules, metrics and status marks: `platforms/kde.md`.

## Qt Quick style

Qt Quick apps get Union only when kdeglobals `widgetStyle=union` and org.kde.union is installed; otherwise QApplication apps get `org.kde.desktop` and QGuiApplication apps `org.kde.breeze` ✓ plasma-integration kdeplatformtheme.cpp.

## Motion APIs

Inherited motion: `platforms/kde.md` → Motion.

| relationship | API |
|---|---|
| hierarchy | `pageStack` column push / swipe |
| peers | instant |
| sequence | `SwipeView` |
| temporary task | `Kirigami.Dialog` |
| anchored transient | `Menu` |
| in-place change | `Behavior on` with Units durations |
| list change | `ListView` `add` / `remove` transitions |
| content arrival | `BusyIndicator`, then content |
| gesture | `DragHandler` + `SpringAnimation` |

- Tune only with `Kirigami.Units.veryShortDuration` / `shortDuration` / `longDuration` / `veryLongDuration` in `Behavior` and `NumberAnimation`. They follow the user's animation-speed setting. `humanMoment` is a waiting time, not an animation duration.
- Switch: System Settings › Animation speed (Instant turns motion off). Test at both ends of the slider.

## Implementation

- **C++:** Qt 6 + KDE Frameworks, first-class.
- **Python:** PySide6 or PyQt6 with `QT_QUICK_CONTROLS_STYLE=org.kde.desktop`; Kirigami and PySide built against the same Qt.
- **Rust:** cxx-qt 0.8.x + cxx-kde-frameworks (official KDE tutorial).
- **Slint / Flutter / web:** imitation only.

## Verification tools

Accerciser (AT-SPI), Orca, GammaRay for QtQuick, screenshots across Breeze Light / Breeze Dark / Breeze Classic, plus any high-contrast scheme the user installs × font size × narrow/wide. Commands, settings matrix and tree dumps: `quality/capture-native.md`.
