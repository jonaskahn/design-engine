# Qt — Qt Quick Controls / Qt Widgets

Verified as of: 2026-12-14. Current: Qt 6.12 LTS (6.12.1 on 2026-11-24, 6.12.2 planned January 2027). No Qt 6.13 schedule published.
Sources: https://doc.qt.io/qt-6/qtquickcontrols-styles.html · https://doc.qt.io/qt-6.12/whatsnew612.html · https://www.qt.io/blog/qt-on-macos-26-tahoe

A framework profile: load it together with the OS profile of each target (`windows.md`, `macos.md`, `gnome.md`, `kde.md`, `../mobile/ios.md`, `../mobile/android.md`). Qt has no design system of its own; the OS profile decides structure and conventions, this file decides the Qt style and how far it is native.

Sizes and style facts: `design/qt.md`; the OS look: `design/<os>.md`.

## Default

Qt's own default style per OS, never one style on every OS unless the user asks for a brand shell. Colors from `QPalette` and the system accent (`QPalette::Accent`). Icons by theme name. OS window chrome kept. Brand in the accent, icon and content.

Deviate through QPalette and the style's attached properties, then StyleKit, so light, dark and high contrast keep working.

## Recent changes

- **6.9:** `Qt.ExpandedClientAreaHint`, `Qt.NoTitleBarBackgroundHint` (macOS) and the `SafeArea` attached property, for content under the title bar with native caption buttons and traffic lights.
- **6.10:** SearchField; FlexboxLayout (tech preview); `QAccessibilityHints` with `contrastPreference`; increased contrast in the Fusion, macOS and windows11 Widgets styles; FluentWinUI3 contrast themes improved.
- **6.11:** DoubleSpinBox; Qt Labs StyleKit (tech preview) for styling Qt Quick Controls; Wayland prefers server-side decorations.
- **6.12:** `QtQuick.Controls.Native`; StyleKit for QWidget apps (`QStyleKitStyle`); `motionPreference`; macOS QMainWindow unified title and toolbar drawn with effect views.
- **macOS 26:** Liquid Glass only partly handled by Qt's native styles; Qt is still investigating.

## Style per target

| target | Qt Quick Controls | Qt Widgets |
|---|---|---|
| any, one build per OS | `import QtQuick.Controls.Native` (6.12): picks the platform's style at compile time | `QApplication` default style |
| Windows | **Windows** style, the default: native, Windows only. **FluentWinUI3** is opt-in, image-based, runs everywhere and is not native | windows11 on Windows 11, WindowsVista on Windows 10 |
| macOS | **macOS** style: controls drawn by native frameworks. Lacks Switch, TabBar, BusyIndicator, RangeSlider, DelayButton, PageIndicator, Tumbler (they fall back to Fusion) | macOS style through AppKit |
| iOS | **iOS** style: 9-patch image imitation (since 6.4), pre-Liquid-Glass | n/a |
| Android | **Material**: M3 geometry with M2 default colors (Pink accent, Indigo primary). Always set `Material.accent` and `Material.primary` | n/a |
| GNOME | **Fusion**, system palette | Fusion |
| KDE | **Kirigami** with `org.kde.desktop` (Breeze); load `kde.md` | the style kdeglobals names (Breeze) |

- `Native` picks the Windows style on Windows (Fusion on Linux, macOS on macOS, Material on Android, iOS on iOS), never FluentWinUI3. Values: `design/qt.md`.
- Mark FluentWinUI3, Material and iOS as imitation in Build Notes; the Windows and macOS styles draw controls natively, but Qt's structure (no NavigationView, no native sidebar, no glass) is still imitation.

## Widgets or Quick

- **Widgets:** document-heavy desktop tools. QMainWindow with a full menu bar, toolbars, dock widgets, a central item view or editor, a status bar. QTreeView, QTableView, QDockWidget, QSplitter.
- **Quick:** touch, mobile, animated or brand-led UIs. ApplicationWindow with `menuBar`, `header`, `footer`; ToolBar, TabBar, Drawer, StackView, SplitView, ListView with ItemDelegate, Dialog. No NavigationView or nav rail: imitate the OS pattern with Drawer (modal when narrow) or SplitView plus a ListView sidebar.
- **Hybrid:** StyleKit (Labs) gives one style across both; mark it as a tech preview.

## Theming path

`QPalette` roles → the style's attached properties (`Material.*`, `Universal.*`) → `qtquickcontrols2.conf` → StyleKit → a custom style. Light and dark from `Qt.styleHints.colorScheme`; force only with `setColorScheme`.

## Required states

Light, dark and high contrast (`contrastPreference`; FluentWinUI3 switches to system colors) · reduced motion (`motionPreference`; styles hard-code durations, so gate custom animations on it) · keyboard focus · disabled · `Accessible.name` on every icon-only control · font scaling where the platform font applies · narrow and wide windows.

## Detect

`qtquickcontrols2.conf`, `QQuickStyle::setStyle`, `QT_QUICK_CONTROLS_STYLE`, `import QtQuick.Controls.<Style>`, `QApplication::setStyle(...)`, Qt style sheets.

## Icons

`QIcon::ThemeIcon` (6.7) and `icon.name` resolve to the OS set: Segoe Fluent Icons on Windows 11, SF Symbols on Apple, Material Icons on Android when the font is present, the freedesktop theme on Linux. Previews use the target OS's set or its named stand-in. Redraw Qt's style images; don't copy the PNGs.

## Dialogs

`DialogButtonBox.standardButtons` or `QDialogButtonBox`: Qt orders buttons per platform. Never a hand-ordered row.

## Verification tools

GammaRay, Accerciser and Orca on Linux (AT-SPI Collection enables Orca browse mode since 6.11), screenshots per style × light / dark / high contrast × narrow / wide.

## Tells

Add to Avoid when not chosen: one Qt style on every OS · Material with the default Pink accent · a Mica or Acrylic preview of a FluentWinUI3 window that adds no backdrop · Switch or TabBar on the Quick macOS style (Fusion fallback) · Material 3 Expressive or Liquid Glass parts on a Qt Material or iOS screen · hand-ordered dialog buttons · a custom title bar that hides native caption buttons or traffic lights · hard-coded pixel fonts on Widgets · Qt's style PNGs pasted into previews · a Fluent NavigationView imitation presented as native.
