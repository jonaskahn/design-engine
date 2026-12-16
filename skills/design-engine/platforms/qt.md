# Qt — default look

Verified as of 2026-12-15 · Qt 6.12 LTS (6.12.1, 2026-11-24), style source read on the qtdeclarative and qtbase 6.12 branches · next check 2027-03

## Sources
- Qt Quick Controls styles: https://doc.qt.io/qt-6/qtquickcontrols-styles.html
- FluentWinUI3 style: https://doc.qt.io/qt-6/qtquickcontrols-fluentwinui3.html
- macOS style: https://doc.qt.io/qt-6/qtquickcontrols-macos.html
- iOS style: https://doc.qt.io/qt-6/qtquickcontrols-ios.html
- Material style: https://doc.qt.io/qt-6/qtquickcontrols-material.html
- Universal style: https://doc.qt.io/qt-6/qtquickcontrols-universal.html
- What's new in 6.12: https://doc.qt.io/qt-6.12/whatsnew612.html
- QIcon: https://doc.qt.io/qt-6/qicon.html
- Safe areas (6.9 blog): https://www.qt.io/blog/expanded-client-areas-and-safe-areas-in-qt-6.9
- Qt on macOS 26: https://www.qt.io/blog/qt-on-macos-26-tahoe
- Style source (qtdeclarative 6.12): https://raw.githubusercontent.com/qt/qtdeclarative/6.12/src/quickcontrols/
- Style source (qtbase 6.12: windows11, platform fonts, dialog layouts): https://github.com/qt/qtbase/tree/6.12/src
- KDE style choice (plasma-integration): https://github.com/KDE/plasma-integration
- Apple typography (macOS default size): https://developer.apple.com/design/human-interface-guidelines/typography
- Segoe Fluent Icons: https://learn.microsoft.com/en-us/windows/apps/design/style/segoe-fluent-icons-font

## When this is the default
- `settings.look: native` and the target is built with Qt Quick Controls or Qt Widgets, on any OS.
- Load it together with the OS file of each target (`platforms/windows.md`, `macos.md`, `gnome.md`, `kde.md`, `ios.md`, `android.md`). This file gives the style; the OS file gives the window, chrome and platform conventions.
- Qt has no design system of its own: each style borrows one (Fluent, Material, Apple, Universal) or draws with the OS.
- KDE apps built on Kirigami take their look from `platforms/kde.md`; this file covers only the Qt base under it.

## Default rules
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

**Default style per OS** ✓ (styles doc; qwindowstheme.cpp, qgnometheme.cpp, qcocoatheme.mm)

| OS | Qt Quick Controls | Qt Widgets |
|---|---|---|
| Windows 11 | Windows (native, Windows only) | windows11, then WindowsVista, then Windows |
| Windows 10 | Windows | WindowsVista, then Windows |
| macOS | macOS (drawn by native frameworks) | macOS |
| iOS | iOS (image assets, an imitation) | n/a |
| Android | Material | n/a |
| Linux | Fusion | GNOME: Fusion, then windows. KDE: kdeglobals `widgetStyle` (default breeze), then breeze, oxygen, fusion, windows |
| other | Basic | n/a |

- Opt-in: FluentWinUI3 (6.8+, runs on all platforms, "not native"), Material, Universal, Fusion, Imagine, Basic. ✓
- `import QtQuick.Controls.Native` (6.12) picks the best-suited style at compile time: Windows on Windows, macOS on macOS, Fusion on Linux, Material on Android, iOS on iOS, else Basic ✓ native/CMakeLists.txt.
- The Quick Windows style draws through its own copy of the XP visual-styles QStyle (uxtheme), or the plain Windows QStyle when themes are off; not windows11. Sizes come from uxtheme parts at run time, so there is no fixed px table ✓ qqc2qnativestyle.cpp, qquickwindowsxpstyle.cpp.
- On KDE Plasma, Qt Quick apps get `org.kde.desktop` (QApplication; `org.kde.union` when `widgetStyle=union`) or `org.kde.breeze` (QGuiApplication) ✓ plasma-integration kdeplatformtheme.cpp.
- Unsupported controls fall back: FluentWinUI3 and macOS to Fusion, iOS Tumbler to Basic. ✓

**Type** (no named ramp in any style; headings are `Label` with a larger `font.pixelSize`; no line-height tokens)

| style | font | sizes | status · source |
|---|---|---|---|
| FluentWinUI3 | Segoe UI Variable when installed | body 14 px; ToolBar and ToolTip 12 px | ✓ qquickfluentwinui3theme.cpp |
| Material Normal / Dense | Roboto, then Noto, then system | system 14/13 · Button, TabBar, ToolBar 14/13 Medium · ToolTip 14/10 Medium · ItemView 14/13 Medium · ListView, Menu, MenuBar, ComboBox, TextField, TextArea, SpinBox 16/13 · Dialog title 24/16 | ✓ qquickmaterialtheme.cpp |
| Windows, macOS, Fusion, Basic | platform font from the platform theme | Windows: message font, typically Segoe UI 9 pt (fixed: Courier New, same size); macOS: system UI font, 13 pt | ✓ qwindowsfontdatabasebase.cpp, qwindowstheme.cpp, qcoretextfontdatabase.mm, Apple HIG Typography |

**Color** ✓ (QPalette, QStyleHints, style source)
- `QPalette` roles: Window, WindowText, Base, AlternateBase, ToolTipBase, ToolTipText, PlaceholderText, Text, Button, ButtonText, BrightText, Light, Midlight, Dark, Mid, Shadow, Highlight, Accent (6.6, defaults to Highlight), HighlightedText, Link, LinkVisited.
- Scheme: `Qt.styleHints.colorScheme` (6.5), `setColorScheme` / `unsetColorScheme` (6.8). Contrast: `contrastPreference` (6.10).
- FluentWinUI3 light / dark: Window #F3F3F3 / #202020 · Text rgba(0,0,0,0.89) / #FFFFFF · secondary rgba(0,0,0,0.62) / rgba(255,255,255,0.77) · ToolTipBase #FCFCFC / #2C2C2C · accent fallback #005FB8 / #60CDFF. High contrast uses system colors only.
- Material: theme Light by default (Dark, System). Accent Pink #E91E63 / #F48FB1; primary Indigo #3F51B5 / #9FA8DA (the ToolBar background). M2 colors on M3 geometry.
- Universal: Light by default; accent Cobalt #3E65FF, 19 more named colors on the doc page.
- macOS and iOS styles follow the system theme; iOS honors only the text palette roles.

**Radius** ✓
- FluentWinUI3: controls 4 (baked into 9-patch assets) · Dialog 8 · Menu 8 (asset, high-contrast fallback 8) · Popup 4 · ToolTip 4 · MenuItem highlight 4 · CheckIndicator 4. Widgets windows11: top level (popups, menus) 8 · second level (push button, hovered menu item) 4.
- Material `RoundedScale`: NotRounded 0 · ExtraSmall 4 · Small 8 · Medium 12 · Large 16 · ExtraLarge 28 · Full = height / 2. Button Full · Menu, Popup ExtraSmall · Drawer Large · Dialog ExtraLarge (Dense Large).
- Fusion 2 (CheckBox square, radio circle) · Basic square (Switch 16, slider handle circle) · Universal square (Switch 10) · iOS Button and TextField background 4.

**Spacing:** no scale. Each control carries its own padding (tables below). Material uses multiples of 4 and 8. Layouts: RowLayout, ColumnLayout, GridLayout, FlexboxLayout (tech preview, 6.10). ✓

**Elevation:** Material `Material.elevation`: Button 2 (8 pressed) · Menu, Popup 4 · Dialog 6 · ToolBar 0. FluentWinUI3 shadows are baked into images (popup shadow 16 left, 16 right, 8 top, 24 bottom). ✓

**Density:** Material Normal by default; Dense via `QT_QUICK_CONTROLS_MATERIAL_VARIANT=Dense` or `Variant=Dense` in the conf. Other styles have one density. ✓

## Control metrics

Sizes are implicit sizes in device-independent pixels. Height is the background's implicit height; insets can make the control taller.

### FluentWinUI3 (Quick) · source Config.qml and control QML, light, normal state

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Button (flat: icon 20) | 32 | 12 h · 5 v · spacing 8 | 4 asset | 16 | - | ✓ Config `button`, `flatbutton` |
| ToolButton | 32 | 11 h · 8 v · spacing 8 | 4 asset | 16 | - | ✓ Config `toolbutton` |
| TextField | 30 (grows with text) | 12 h · 5 v | 4 asset | - | - | ✓ Config `textfield` |
| ComboBox | 32 | 12 h · 5 v | 4 asset | 16 chevron | - | ✓ Config `combobox` |
| SpinBox | 34; buttons 30×26 | 12 left · 5 right | asset | - | - | ✓ Config `spinbox` |
| CheckBox / RadioButton | row 32 / 36; box 20 / indicator 24 | 4 l · 8 r · 5 t 7 b / 6 v · spacing 8 | asset / circle | - | - | ✓ Config `checkbox`, `radiobutton` |
| Switch | row 32; track 40×20; knob 12 | 4 l · 10 r · 6 v · spacing 12 | full | - | - | ✓ Config `switch_` |
| Slider | 20; groove 4; handle 22 | 8 h · 2 v | full | - | - | ✓ Config `slider` |
| TabBar / TabButton | bar 48; tab 40 | bar 4; tab 12 h · 10 v · spacing 8 | asset | 20 | - | ✓ Config `tabbar` |
| ToolBar | 48 | 8 · spacing 2 | - | - | - | ✓ Config `toolbar` |
| ItemDelegate (row) | 36 | 12 h · 8 v · spacing 12 | 4 asset | 16 | - | ✓ ItemDelegate.qml |
| Menu / MenuItem | item area 30; width 200; item content + 3 + 3; MenuBarItem 30 | menu 5 · spacing 4; item 12 h · 3 v · spacing 6 | menu 8, item highlight 4 | 16 | - | ✓ Menu.qml, MenuItem.qml, MenuBarItem.qml, popup-background asset |
| Popup | content | 16 | 4 | - | - | ✓ Config `popup`, Popup.qml |
| Dialog | content | 24 h · 12 t · 23 b | 8 | - | - | ✓ Dialog.qml |
| DialogButtonBox | 81 (80 + 1 px top line) | 24 · spacing 8 | - | - | - | ✓ DialogButtonBox.qml |
| ToolTip | 30 | 8 | 4 | - | - | ✓ ToolTip.qml |
| ProgressBar | track 3; groove 1 | 0 | height / 2 | - | - | ✓ ProgressBar.qml |

Not in this style (Fusion fallback): Dial, Drawer, HeaderViews, SplitView, StackView, SwipeDelegate, SwipeView, TreeViewDelegate, Tumbler. ✓

### Material (Quick) · Normal / Dense · source qquickmaterialstyle.cpp and control QML

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Button (`flat` = text) | 40 / 32, inset 6 v | text 24 / 12 h; icon 16 / 8 lead, 24 / 12 trail; flat 12 / 6; v 14 / 10; spacing 8 | Full | 24 | 48 / 44 | ✓ Button.qml |
| RoundButton | 40 / 32, inset 6 | 12 | Full | 24 | 48 / 44 | ✓ RoundButton.qml |
| ToolButton / TabButton | 48 / 44 | tool 6; tab 12 · spacing 6 | - | 24 | 48 / 44 | ✓ ToolButton.qml, TabButton.qml |
| TextField | 56 / 44 | 16 / 12 h · 8 / 4 v | 4; default Outlined (border 1, 2 focused); Filled rounds the top corners only | - | - | ✓ TextField.qml, qquickmaterialtextcontainer.cpp |
| CheckBox / RadioButton | box 18 / indicator 20 | 8 · v 15 / 14 · spacing 8 | 2 / circle | - | - | ✓ CheckIndicator.qml, RadioIndicator.qml |
| Switch | track 52×32 / 40×22; handle 16 off, 24 on, 28 max (Dense 10 / 16 / 18) | 8 · spacing 8 | Full | 16 | - | ✓ Switch.qml |
| Slider | 48; handle 22 | 6 | full | - | - | ✓ Slider.qml |
| ItemDelegate (row) | 48 / 40 | 16 h · 8 v · spacing 16 | - | 24 | - | ✓ ItemDelegate.qml |
| Menu / MenuItem | item 48 / 32; width 200 | menu 8 v; item 16 h · 12 / 8 v · spacing 16 | 4 | 24 | - | ✓ Menu.qml |
| ToolBar | 48 | spacing 16 | - | - | - | ✓ ToolBar.qml |
| Drawer / Popup | Drawer width 360 | Popup 12 | Drawer 16 · Popup 4 | - | - | ✓ Drawer.qml, Popup.qml |
| Dialog | button box 52 / 48 | 24 · top 16 | 28 (Dense 16) | - | - | ✓ Dialog.qml |
| ToolTip | 32 / 22 | 16 h · 8 v | 2 | - | - | ✓ ToolTip.qml |
| ProgressBar | 4 | - | - | - | - | ✓ ProgressBar.qml |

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

### Universal, Basic, iOS (Quick) · all ✓, source `{universal,basic,ios}/*.qml`

| part | Universal | Basic | iOS |
|---|---|---|---|
| Button | 32; 8 h · 4 v; icon 20 | 40, min width 100; 8 h · 6 v; icon 24 | padding 4; icon 17; radius 4 |
| TextField | 28; 12 h · 5 top | 6 · left 10 | 34; 6 h · 7 v; radius 4 |
| CheckBox / Radio | 20; border 2 | 28 | image |
| Switch | 44×20, radius 10, knob 10 | 56×28 | image |
| List row | padding 12 · spacing 12 · icon 20 | 40; padding 12; icon 24 | 44; 16 h · 7 v; spacing 14; icon 29 |
| MenuItem | 40; padding 12; icon 20 | 40; padding 6; icon 24 | 44, width 250; 12 h · 11 v; icon 19 |
| ToolBar / TabBar | ToolBar 48 | 40 / 40 | 49 / 49; tab icon 25 |
| Dialog padding | 24 h · 18 v | 12 | 16 h · 23 v |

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

The macOS table is Qt's size-hint table, not macOS 26 sizes: AppKit draws at runtime, so take heights from `platforms/macos.md`. Only Material sets a minimum target.

## Frame
- Qt draws no window chrome. Title bar, caption buttons and their order, corners, minimum size and window materials come from the OS file: DWM on Windows, traffic lights on macOS, compositor decorations on Linux (Wayland prefers server-side decorations since 6.11). ✓
- Content under the title bar: `Qt.ExpandedClientAreaHint`, plus `Qt.NoTitleBarBackgroundHint` on macOS; lay out with `SafeArea.margins`. System UI wins. ApplicationWindow content, ToolBar and MenuBar already respect the safe area. ✓
- Window background: FluentWinUI3 solid `palette.window` (no Mica); Material the theme background; Fusion and Widgets `QPalette::Window`. ✓
- macOS Widgets: `setUnifiedTitleAndToolBarOnMac` gives a unified bar, drawn with effect views since 6.12. ✓
- Mobile: the same `SafeArea` covers the status bar and home indicator; device geometry from `apps/mobile/devices.md`. ✓

## Icons and fonts in previews
- Qt has no icon set. `QIcon::ThemeIcon` (6.7) resolves to Segoe Fluent Icons (Windows 11), Segoe MDL2 Assets (Windows 10), SF Symbols (Apple), Material Icons (Android, when the font is present) or the freedesktop theme (Linux). ✓
- Segoe Fluent Icons: design and development use only, may not ship to another platform. Stand-in for Windows-targeted previews: Fluent UI System Icons (MIT). ✓
- SF Symbols and Material Symbols: terms as in `craft/icons.md` (not re-checked here).
- Qt's style PNGs are LGPL/GPL/commercial: redraw controls, don't copy the images. ✓
- Font stack: Windows `"Segoe UI Variable", "Segoe UI"`; Material `Roboto, "Noto Sans"`; macOS `-apple-system`; Linux the OS file's stack.

## Native parts

Qt Quick Controls has no NavigationView, sidebar or nav rail; build the OS pattern from these parts. ✓
- App frame: ApplicationWindow `menuBar`, `header`, `footer`. Widgets: QMainWindow with menu bar, toolbars, dock widgets, central widget, status bar.
- Commands: MenuBar, ToolBar, Menu, ContextMenu (MenuItem shows the Action's shortcut, 6.12).
- Side navigation: Drawer (modal when narrow, `modal: false` when wide) or SplitView with a ListView sidebar. Widgets: QDockWidget, QSplitter.
- Pages: TabBar, StackView, SwipeView. Lists and data: ListView with ItemDelegate; Widgets QTreeView, QTableView.
- Input: SearchField (6.10), DoubleSpinBox (6.11). Dialogs: Dialog with DialogButtonBox `standardButtons`, or QDialogButtonBox.

## Open items
- Rendered px of the Quick Windows style: taken from uxtheme at run time; measure on Windows 10 and 11.
- ◌ Material and iOS styles look pre-Expressive and pre-Liquid-Glass; no Qt statement says they will change.
- Open: real macOS 26 heights of Qt-drawn controls.
- Open: Qt 6.13 schedule and any style roadmap.


<!-- merged from platforms/qt.md -->

# Qt — Qt Quick Controls / Qt Widgets

Verified as of: 2026-12-14. Current: Qt 6.12 LTS (6.12.1 on 2026-11-24, 6.12.2 planned January 2027). No Qt 6.13 schedule published.
Sources: https://doc.qt.io/qt-6/qtquickcontrols-styles.html · https://doc.qt.io/qt-6.12/whatsnew612.html · https://www.qt.io/blog/qt-on-macos-26-tahoe

A framework profile: load it together with the OS profile of each target (`windows.md`, `macos.md`, `gnome.md`, `kde.md`, `../mobile/ios.md`, `../mobile/android.md`). Qt has no design system of its own; the OS profile decides structure and conventions, this file decides the Qt style and how far it is native.

Sizes and style facts: `platforms/qt.md`; the OS look: `platforms/<os>.md`.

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

- `Native` picks the Windows style on Windows (Fusion on Linux, macOS on macOS, Material on Android, iOS on iOS), never FluentWinUI3. Values: `platforms/qt.md`.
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
