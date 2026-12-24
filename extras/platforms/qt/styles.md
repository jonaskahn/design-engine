# Qt — opt-in and mobile styles

Foundations and control tables for FluentWinUI3, Material, Universal, Basic and the iOS style. Load only when a Qt target uses one: Material on Android, iOS on iOS, or one chosen opt-in. Rules, default styles and status marks: `extras/platforms/qt/look.md`.

## Foundations per style

### Type

✓ qquickfluentwinui3theme.cpp, qquickmaterialtheme.cpp

| style | font | sizes |
|---|---|---|
| FluentWinUI3 | Segoe UI Variable when installed | body 14 px; ToolBar and ToolTip 12 px |
| Material Normal / Dense | Roboto, then Noto, then system | system 14/13 · Button, TabBar, ToolBar 14/13 Medium · ToolTip 14/10 Medium · ItemView 14/13 Medium · ListView, Menu, MenuBar, ComboBox, TextField, TextArea, SpinBox 16/13 · Dialog title 24/16 |

### Color

- FluentWinUI3 light / dark: Window #F3F3F3 / #202020 · Text rgba(0,0,0,0.89) / #FFFFFF · secondary rgba(0,0,0,0.62) / rgba(255,255,255,0.77) · ToolTipBase #FCFCFC / #2C2C2C · accent fallback #005FB8 / #60CDFF. High contrast uses system colors only.
- Material: theme Light by default (Dark, System). Accent Pink #E91E63 / #F48FB1; primary Indigo #3F51B5 / #9FA8DA (the ToolBar background). M2 colors on M3 geometry.
- Universal: Light by default; accent Cobalt #3E65FF, 19 more named colors on the doc page.

### Radius

- FluentWinUI3: controls 4 (baked into 9-patch assets) · Dialog 8 · Menu 8 (asset, high-contrast fallback 8) · Popup 4 · ToolTip 4 · MenuItem highlight 4 · CheckIndicator 4.
- Material `RoundedScale`: NotRounded 0 · ExtraSmall 4 · Small 8 · Medium 12 · Large 16 · ExtraLarge 28 · Full = height / 2. Button Full · Menu, Popup ExtraSmall · Drawer Large · Dialog ExtraLarge (Dense Large).

### Elevation and density

- Material `Material.elevation`: Button 2 (8 pressed) · Menu, Popup 4 · Dialog 6 · ToolBar 0. FluentWinUI3 shadows are baked into images (popup shadow 16 left, 16 right, 8 top, 24 bottom). ✓
- Material Normal by default; Dense via `QT_QUICK_CONTROLS_MATERIAL_VARIANT=Dense` or `Variant=Dense` in the conf. Other styles have one density. ✓

## Control metrics per style

Implicit sizes in device-independent pixels; `extras/platforms/qt/look.md` → Control metrics.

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
