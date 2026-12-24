# Qt — default look (Qt Quick Controls, Qt Widgets)

Verified as of: 2026-12-15. Sources: docs/sources/qt.md (maintainer notes, not installed).

Current: Qt 6.12 LTS (6.12.1, 2026-11-24; 6.12.2 planned January 2027), style source read on the qtdeclarative and qtbase 6.12 branches · no Qt 6.13 schedule published · next check 2027-03

Contents: When this is the default · Default · Recent changes · Default rules · Foundations · Widgets or Quick · Theming path · Required states · Control metrics · Icons and fonts · Native parts · Detect · Verification tools · Tells

## When this is the default
- `settings.look: native` and the target is built with Qt Quick Controls or Qt Widgets, on any OS.
- Load it together with the OS file of each target (`platforms/windows/look.md`, `platforms/macos/look.md`, `extras/platforms/gnome/look.md`, `extras/platforms/kde/look.md`, `platforms/ios/look.md`, `platforms/android/look.md`). This file gives the style; the OS file gives the window, chrome and platform conventions.
- Qt has no design system of its own: each style borrows one (Fluent, Material, Apple, Universal) or draws with the OS.
- KDE apps built on Kirigami take their look from `extras/platforms/kde/look.md`; this file covers only the Qt base under it.

## Default

Qt's own default style per OS, never one style on every OS unless the user asks for a brand shell. Colors from `QPalette` and the system accent (`QPalette::Accent`). Icons by theme name. OS window chrome kept. Brand in the accent, icon and content.

Deviate through QPalette and the style's attached properties, then StyleKit, so light, dark and high contrast keep working.

## Recent changes

Qt 6.9 to 6.12 and macOS 26: `extras/platforms/qt/changes.md`. Load only to refresh this file or check a release.

## Default rules

Contract rules (every look): 11 (window chrome duties), 15, 16. The rest are idiom: judged where `extras/checks/review/native.md` → Layers says. Contract values: the target's file, `platforms/duties/desktop.md` or `platforms/duties/mobile.md`.

1. Pick the style per OS from Qt's default table (Foundations). Never put one Qt style on every OS unless the user asks for a brand shell.
2. Widgets desktop tools: the platform style (windows11, macOS, Fusion, or Breeze on KDE) with a full menu bar, a toolbar, dock panels and a status bar.
3. Qt Quick on Windows 11 with a Fluent look: FluentWinUI3, buttons 32, text fields 30, control radius 4, dialog radius 8, Segoe UI Variable 14 px.
4. Draw a FluentWinUI3 window on solid #F3F3F3 (light) or #202020 (dark), no Mica or Acrylic unless the app adds its own backdrop. Use the system accent; #005FB8 / #60CDFF is only the fallback.
5. Qt Quick on macOS: the macOS style and a native menu bar. No Switch, TabBar or BusyIndicator there (they fall back to Fusion); use a CheckBox or a segmented ButtonGroup.
6. Qt on macOS 26: label Liquid Glass surfaces as approximate; Qt's styles only partly support them.
7. Qt Quick on Linux: Fusion on GNOME (buttons 24, radius 2, square checkboxes, system palette); Kirigami with Breeze (`org.kde.desktop`) on KDE.
8. Material style: always set `Material.accent` and `Material.primary` from the brand. Never ship the Pink accent and Indigo primary defaults.
9. Material sizes: buttons 40 with full radius, list rows 48, toolbar 48, dialog radius 28. For desktop use the Dense variant: buttons 32, rows 40, dialog radius 16.
10. Never draw Material 3 Expressive or Liquid Glass parts on a Qt Material or iOS-style screen.
11. Keep the OS window chrome. For content in the title area use `Qt.ExpandedClientAreaHint` and lay out by `SafeArea.margins`.
12. Order dialog buttons with `DialogButtonBox.standardButtons` or `QDialogButtonBox`. Never hand-order them. On Linux with no theme layout Qt uses the KDE order (OK left of Cancel); the GNOME theme gives the GNOME order.
13. Icons come from `QIcon::ThemeIcon` or `icon.name`, so previews show the target OS's set, at the style's size: 16 FluentWinUI3 and Fusion, 24 Material and Basic, 20 Universal.
14. Brand theming goes through QPalette and the style's attached properties first, then StyleKit for one style across Widgets and Quick. Mark StyleKit as a tech preview.
15. Honor `colorScheme`, `contrastPreference` and `motionPreference`. Previews show light, dark and high contrast.
16. Never hard-code pixel font sizes on Widgets; use the platform font and `QFont` roles.
17. State once in Build Notes that Qt imitates platform structure (no NavigationView, no native sidebar) even where controls are drawn natively.

## Foundations

### Default style per OS

✓ styles doc; qwindowstheme.cpp, qgnometheme.cpp, qcocoatheme.mm

| OS | Qt Quick Controls | Qt Widgets |
|---|---|---|
| Windows 11 | Windows (native, Windows only). FluentWinUI3 is opt-in: image-based, runs everywhere, not native | windows11, then WindowsVista, then Windows |
| Windows 10 | Windows | WindowsVista, then Windows |
| macOS | macOS (drawn by native frameworks). Lacks Switch, TabBar, BusyIndicator, RangeSlider, DelayButton, PageIndicator, Tumbler: they fall back to Fusion | macOS, through AppKit |
| iOS | iOS (9-patch image imitation since 6.4, pre-Liquid-Glass) | n/a |
| Android | Material: M3 geometry with M2 default colors (rule 8) | n/a |
| Linux, GNOME | Fusion, system palette | Fusion, then windows |
| Linux, KDE | Kirigami with `org.kde.desktop` (Breeze); load `extras/platforms/kde/look.md` | kdeglobals `widgetStyle` (default breeze), then breeze, oxygen, fusion, windows |
| other | Basic | n/a |
| any, one build per OS | `import QtQuick.Controls.Native` (6.12), below | the `QApplication` default style |

- Opt-in: FluentWinUI3 (6.8+, runs on all platforms, "not native"), Material, Universal, Fusion, Imagine, Basic. ✓
- `import QtQuick.Controls.Native` (6.12) picks the best-suited style at compile time: Windows on Windows, macOS on macOS, Fusion on Linux, Material on Android, iOS on iOS, else Basic; never FluentWinUI3 ✓ native/CMakeLists.txt.
- The Quick Windows style draws through its own copy of the XP visual-styles QStyle (uxtheme), or the plain Windows QStyle when themes are off; not windows11. Sizes come from uxtheme parts at run time, so there is no fixed px table ✓ qqc2qnativestyle.cpp, qquickwindowsxpstyle.cpp.
- On KDE Plasma, Qt Quick apps get `org.kde.desktop` (QApplication; `org.kde.union` when `widgetStyle=union`) or `org.kde.breeze` (QGuiApplication) ✓ plasma-integration kdeplatformtheme.cpp.
- Unsupported controls fall back: FluentWinUI3 and macOS to Fusion, iOS Tumbler to Basic. ✓
- In Build Notes, mark FluentWinUI3, Material and iOS as imitation. The Windows and macOS styles draw controls natively, but Qt's structure (no NavigationView, no native sidebar, no glass) is still imitation (rule 17).

### Type

No named ramp in any style; headings are `Label` with a larger `font.pixelSize`; no line-height tokens.

| style | font | sizes | status · source |
|---|---|---|---|
| Windows, macOS, Fusion, Basic | platform font from the platform theme | Windows: message font, typically Segoe UI 9 pt (fixed: Courier New, same size); macOS: system UI font, 13 pt | ✓ qwindowsfontdatabasebase.cpp, qwindowstheme.cpp, qcoretextfontdatabase.mm, Apple HIG Typography |

### Color

✓ QPalette, QStyleHints, style source
- `QPalette` roles: Window, WindowText, Base, AlternateBase, ToolTipBase, ToolTipText, PlaceholderText, Text, Button, ButtonText, BrightText, Light, Midlight, Dark, Mid, Shadow, Highlight, Accent (6.6, defaults to Highlight), HighlightedText, Link, LinkVisited.
- Scheme: `Qt.styleHints.colorScheme` (6.5), `setColorScheme` / `unsetColorScheme` (6.8). Contrast: `contrastPreference` (6.10).
- FluentWinUI3, Material and Universal colors: `extras/platforms/qt/styles.md` → Foundations per style.
- macOS and iOS styles follow the system theme; iOS honors only the text palette roles.

### Radius

✓
- Widgets windows11: top level (popups, menus) 8 · second level (push button, hovered menu item) 4. FluentWinUI3 and Material radii: `extras/platforms/qt/styles.md` → Foundations per style.
- Fusion 2 (CheckBox square, radio circle) · Basic square (Switch 16, slider handle circle) · Universal square (Switch 10) · iOS Button and TextField background 4.

### Spacing

No scale. Each control carries its own padding (tables below). Material uses multiples of 4 and 8. Layouts: RowLayout, ColumnLayout, GridLayout, FlexboxLayout (tech preview, 6.10). ✓

### Elevation

Material and FluentWinUI3 only: `extras/platforms/qt/styles.md` → Foundations per style.

### Density

One density per style, except Material Normal and Dense (`extras/platforms/qt/styles.md` → Foundations per style).

## Widgets or Quick

- **Widgets:** document-heavy desktop tools. QMainWindow with a full menu bar, toolbars, dock widgets, a central item view or editor, a status bar. QTreeView, QTableView, QDockWidget, QSplitter.
- **Quick:** touch, mobile, animated or brand-led UIs. ApplicationWindow with `menuBar`, `header`, `footer`; ToolBar, TabBar, Drawer, StackView, SplitView, ListView with ItemDelegate, Dialog. No NavigationView or nav rail: imitate the OS pattern with Drawer (modal when narrow) or SplitView plus a ListView sidebar.
- **Hybrid:** StyleKit (Labs) gives one style across both; mark it as a tech preview.

## Theming path

`QPalette` roles → the style's attached properties (`Material.*`, `Universal.*`) → `qtquickcontrols2.conf` → StyleKit → a custom style. Light and dark from `Qt.styleHints.colorScheme`; force only with `setColorScheme`.

## Required states

Light, dark and high contrast (`contrastPreference`; FluentWinUI3 switches to system colors) · reduced motion (`motionPreference`; styles hard-code durations, so gate custom animations on it) · keyboard focus · disabled · `Accessible.name` on every icon-only control · font scaling where the platform font applies · narrow and wide windows.

## Control metrics

Sizes are implicit sizes in device-independent pixels. Height is the background's implicit height; insets can make the control taller.

### FluentWinUI3, Material, Universal, Basic, iOS (Quick)

Tables for these styles: `extras/platforms/qt/styles.md`. Load only when a target uses one (Material on Android, iOS on iOS, or one chosen opt-in).

### Fusion (Quick, Linux default) · source fusion/*.qml

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Button | 24, min width 80 | 4 · spacing 6 | 2 | 16 | - | ✓ ButtonPanel.qml |
| TextField | content | 4 | 2 | - | - | ✓ TextField.qml, TextFieldBackground.qml |
| CheckBox / RadioButton | indicator 14 | 6 · spacing 6 | 0 (square) / circle | - | - | ✓ CheckIndicator.qml, RadioIndicator.qml |
| Switch | 16; handle 20×16 | 6 · spacing 6 | 2 | - | - | ✓ SwitchIndicator.qml |
| ItemDelegate / MenuItem | 20; Menu width 200 | 6 · spacing 6; Menu 1 | - | 16 | - | ✓ ItemDelegate.qml, Menu.qml |
| TabButton | 21 | 4 h · 2 v | - | 16 | - | ✓ TabButton.qml |
| ToolBar | 26 | 6 h | - | - | - | ✓ ToolBar.qml |
| Dialog / ToolTip | - | 6 | 2 / - | - | - | ✓ Dialog.qml |
| ProgressBar | 24 | - | 2 | - | - | ✓ ProgressBar.qml |

### Qt Widgets · windows11 (qwindows11style.cpp) and macOS (qmacstyle_mac.mm Aqua table)

| part | windows11 | macOS | status |
|---|---|---|---|
| Push button | content + 6 h margin each side; radius 4 (rect inset 1.5); default button: accent 1 px border on the normal fill | regular 20 · small 17 · mini 16 | ✓ |
| Check / radio | 16×16; label spacing 8 | radio 18 · small 15 · mini 11 | ✓ |
| Line edit | content + 4 v; radius 4 | bezel radius 4.0 (Liquid Glass) | ✓ |
| Slider handle | 16 circle | 22 · small 15 · mini 12 | ✓ |
| Menu bar item | 32; margin 12 · padding 22 h | native NSMenu | ✓ |
| Menu item · popups | item font height + 8, radius 4; popups and menus radius 8 | native | ✓ |
| Progress bar | no chunks | 12 regular · 16 large | ✓ |
| Scroll bar · focus ring | scroll bar 12 | focus ring 3.5 wide | ✓ |

The macOS table is Qt's size-hint table, not macOS 26 sizes: AppKit draws at runtime, so take heights from `platforms/macos/look.md`. Only Material sets a minimum target.

## Icons and fonts
- Qt has no icon set. `QIcon::ThemeIcon` (6.7) and `icon.name` resolve to Segoe Fluent Icons (Windows 11), Segoe MDL2 Assets (Windows 10), SF Symbols (Apple), Material Icons (Android, when the font is present) or the freedesktop theme (Linux). Previews use the target OS's set or its named stand-in. ✓
- Segoe Fluent Icons: design and development use only, may not ship to another platform. Stand-in for Windows-targeted previews: Fluent UI System Icons (MIT). ✓
- SF Symbols and Material Symbols: terms as in `elements/icons.md` (not re-checked here).
- Qt's style PNGs are LGPL/GPL/commercial: redraw controls, don't copy the images. ✓
- Font stack: Windows `"Segoe UI Variable", "Segoe UI"`; Material `Roboto, "Noto Sans"`; macOS `-apple-system`; Linux the OS file's stack.

## Native parts

Qt Quick Controls has no NavigationView, sidebar or nav rail; build the OS pattern from these parts. ✓
- App frame: ApplicationWindow `menuBar`, `header`, `footer`. Widgets: QMainWindow with menu bar, toolbars, dock widgets, central widget, status bar.
- Commands: MenuBar, ToolBar, Menu, ContextMenu (MenuItem shows the Action's shortcut, 6.12).
- Side navigation: Drawer (modal when narrow, `modal: false` when wide) or SplitView with a ListView sidebar. Widgets: QDockWidget, QSplitter.
- Pages: TabBar, StackView, SwipeView. Lists and data: ListView with ItemDelegate; Widgets QTreeView, QTableView.
- Input: SearchField (6.10), DoubleSpinBox (6.11). Dialogs: Dialog with DialogButtonBox `standardButtons`, or QDialogButtonBox.

## Detect

`qtquickcontrols2.conf`, `QQuickStyle::setStyle`, `QT_QUICK_CONTROLS_STYLE`, `import QtQuick.Controls.<Style>`, `QApplication::setStyle(...)`, Qt style sheets.

## Verification tools

GammaRay, Accerciser and Orca on Linux (AT-SPI Collection enables Orca browse mode since 6.11), screenshots per style × light / dark / high contrast × narrow / wide.

## Tells

Add to Avoid when not chosen.

- **Behavior** (every look): a custom title bar that hides native caption buttons or traffic lights · hard-coded pixel fonts on Widgets.
- **Look** (where idiom is judged): one Qt style on every OS · Material with the default Pink accent · a Mica or Acrylic preview of a FluentWinUI3 window that adds no backdrop · Switch or TabBar on the Quick macOS style (Fusion fallback) · Material 3 Expressive or Liquid Glass parts on a Qt Material or iOS screen · hand-ordered dialog buttons · Qt's style PNGs pasted into previews · a Fluent NavigationView imitation presented as native.
