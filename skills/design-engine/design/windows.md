# Windows — default look

Verified as of 2026-12-14 · Windows 11 26H2 (build 26300, GA 2026-09-29) · Windows App SDK 2.7.2 stable (2026-12-08) · WinUI 3 source `main` read 2026-12-14 · Fluent 2 (unversioned) · next check 2027-03

All sizes in epx (effective pixels). WinUI source = `microsoft/microsoft-ui-xaml` `controls/dev/`, short form "WinUI <file>".

## Sources
- WinAppSDK release channels: https://learn.microsoft.com/windows/apps/windows-app-sdk/release-channels
- Windows 11 release info: https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information
- Typography: https://learn.microsoft.com/windows/apps/design/signature-experiences/typography
- Geometry: https://learn.microsoft.com/windows/apps/design/signature-experiences/geometry
- Layering: https://learn.microsoft.com/windows/apps/design/signature-experiences/layering
- Spacing: https://learn.microsoft.com/windows/apps/design/style/spacing
- Mica / Acrylic: https://learn.microsoft.com/windows/apps/design/style/mica · https://learn.microsoft.com/windows/apps/design/style/acrylic
- Title bar design: https://learn.microsoft.com/windows/apps/design/basics/titlebar-design
- NavigationView: https://learn.microsoft.com/windows/apps/design/controls/navigationview
- Segoe Fluent Icons: https://learn.microsoft.com/windows/apps/design/style/segoe-fluent-icons-font
- Font FAQ (licensing): https://learn.microsoft.com/typography/fonts/font-faq
- WinUI source (MIT): https://github.com/microsoft/microsoft-ui-xaml · Fluent UI tokens (MIT): https://github.com/microsoft/fluentui · Fluent UI System Icons (MIT): https://github.com/microsoft/fluentui-system-icons

## When this is the default
`settings.look: native` on a Windows target: WinUI 3 on Windows App SDK, and the Windows head of .NET MAUI or Uno. Electron, Tauri, Flutter `fluent_ui`, Avalonia and Qt imitate it with these numbers; HTML previews borrow the Fluent 2 web tokens below. It does not cover Win32/WPF classic chrome, Xbox or Windows on phones.

## Default rules
1. Draw Windows 11 with WinUI 3 controls. Never draw macOS or GNOME chrome.
2. Window: 8 px corners (0 when snapped or maximized), 1 px stroke, elevation 128 (HTML: Fluent `shadow64`).
3. Background: Mica, extended into the title bar; content sits on a `LayerFillColorDefault` layer. Fallback solid `SolidBackgroundFillColorBase`.
4. Title bar 32 high: 16 px icon at x=16, title in Caption 12 16 px after it, caption buttons at the right. Go to 48 only with a centered search box or a person picture.
5. Primary navigation: left NavigationView, 320 open / 48 compact, 36 px items, 16 px icons, 3×16 accent pill on the selected item.
6. Auto pane mode follows window width: Left at ≥ 1008, LeftCompact 641 to 1007, LeftMinimal ≤ 640.
7. Top navigation only for 5 or fewer equal categories; Left for 5 to 10. Settings sits last in the pane.
8. Type: Segoe UI Variable by name in the font stack, never bundled. Semibold for emphasis; no Bold or italic. Nothing below 12 Regular or 14 Semibold.
9. Page title in Title (28/36 Semibold), 24 px content margin (12 in Minimal), 12 px between cards, 16 px from surface edge to text.
10. In-page controls: 32 high, `ControlCornerRadius` 4, Body 14/20.
11. One Accent button per view; others Default; Subtle for toolbar-style buttons; 8 px between buttons.
12. Overlays (Flyout, MenuFlyout, ContentDialog, TeachingTip) use `OverlayCornerRadius` 8. ToolTip uses 4.
13. Small parts use their source radii: 3 (item check boxes, ComboBoxItem), 1.5 (selection pills, ProgressBar), 2 (Slider track, NavigationView pill). No single "2 px" tier. No 12 to 24 px rounding.
14. ContentDialog: 320 to 548 wide, 24 padding, 8 between buttons, Smoke scrim #4D000000.
15. Acrylic only on transient light-dismiss surfaces and on nav panes that open over content. Never on the main background or edge-to-edge panes; no accent text on acrylic.
16. Colors only from theme resources (Light, Dark, HighContrast). Accent from the user, used sparingly. Status through InfoBar and `SystemFillColor*`.
17. Elevation by role: control 2, card 8, tooltip 16, flyout 32, dialog and window 128.
18. Motion: 83 / 167 / 250 ms on spline (0,0,0,1). Layout survives text scale 2.25 and contrast themes.

## Foundations

**Type ramp** (Segoe UI Variable; `wght` 100 to 700, `opsz` automatic 8 to 36 pt, also automatic in HTML once named in CSS) ✓ Typography, WinUI TextBlock_themeresources

| style | size/line | weight | XAML style |
|---|---|---|---|
| Caption | 12/16 | Regular | `CaptionTextBlockStyle` |
| Body | 14/20 | Regular | `BodyTextBlockStyle` |
| Body Strong | 14/20 | Semibold | `BodyStrongTextBlockStyle` |
| Body Large | 18/24 | Regular | `BodyLargeTextBlockStyle` |
| Body Large Strong | 18/24 | Semibold | `BodyLargeStrongTextBlockStyle` |
| Subtitle | 20/28 | Semibold | `SubtitleTextBlockStyle` |
| Title | 28/36 | Semibold | `TitleTextBlockStyle` |
| Title Large | 40/52 | Semibold | `TitleLargeTextBlockStyle` |
| Display | 68/92 | Semibold | `DisplayTextBlockStyle` |

- Control text `ControlContentThemeFontSize` 14 ✓ WinUI generic.xaml. Sentence case, left aligned, 50 to 60 characters a line ✓ Typography. Fluent web adds 10/14, 16/22, 24/32, 32/40, which Windows lacks ✓ fluentui fonts.ts.
- Non-Latin UI fonts: Yu Gothic UI, Malgun Gothic, Microsoft YaHei UI, Microsoft JhengHei UI, Nirmala UI, Leelawadee UI, Segoe UI (Arabic, Hebrew, Armenian, Georgian), Ebrima, Gadugi, Myanmar Text ✓ Typography.

**Spacing** ✓ Spacing page: 8 between buttons, button and flyout, header and control · 12 between control and label, content areas or cards · 16 surface edge to text, control to right-aligned expander button · 32 icons in multi-line lists · 48 indent inside an expander. No base unit is named; a 4 px grid is ◌.

**Radius** ✓ WinUI CornerRadius_themeresources, Geometry page

| radius | where |
|---|---|
| 8 `OverlayCornerRadius` | windows, flyouts, ContentDialog, MenuFlyout, TeachingTip; NavigationView content grid top-left in Left modes |
| 4 `ControlCornerRadius` | in-page controls, ToolTip, list and menu items |
| 3 | ListView and ComboBox item check box, ComboBoxItem |
| 2 | Slider track, NavigationView selection pill |
| 1.5 | ListView selection indicator, ComboBox item pill, ProgressBar (track 0.5) |
| pill | ToggleSwitch track 10 (knob 7), Slider thumb 10, RadioButton circle |
| 0 | snapped or maximized windows, touching halves (SplitButton), flyout attached to its invoker, NavigationView content in Top and Minimal |

Fluent web scale (HTML chrome only): 0 · 2 · 4 · 6 · 8 · 12 · 16 · 24 · 32 · 40 · circular ✓ fluentui borderRadius.ts.

**Color** (theme resources, Light / Dark) ✓ WinUI Common_themeresources_any

| token | Light | Dark |
|---|---|---|
| TextFillColorPrimary / Secondary | #E4000000 / #9E000000 | #FFFFFF / #C5FFFFFF |
| TextFillColorTertiary / Disabled | #72000000 / #5C000000 | #87FFFFFF / #5DFFFFFF |
| ControlFillColorDefault / Secondary | #B3FFFFFF / #80F9F9F9 | #0FFFFFFF / #15FFFFFF |
| ControlStrokeColorDefault / Secondary | #0F000000 / #29000000 | #12FFFFFF / #18FFFFFF |
| CardBackgroundFillColorDefault · CardStrokeColorDefault | #B3FFFFFF · #0F000000 | #0DFFFFFF · #19000000 |
| DividerStrokeColorDefault | #0F000000 | #15FFFFFF |
| LayerFillColorDefault · LayerOnMicaBaseAltFillColorDefault | #80FFFFFF · #B3FFFFFF | #4C3A3A3A · #733A3A3A |
| SolidBackgroundFillColorBase / Secondary / Tertiary | #F3F3F3 / #EEEEEE / #F9F9F9 | #202020 / #1C1C1C / #282828 |
| SmokeFillColorDefault (dialog scrim) | #4D000000 | #4D000000 |
| SystemFillColorSuccess / Caution / Critical | #0F7B0F / #9D5D00 / #C42B1C | #6CCB5F / #FCE100 / #FF99A4 |
| FocusStrokeColorOuter / Inner | #E4000000 / #B3FFFFFF | #FFFFFF / #B3000000 |

- Accent: `AccentFillColorDefaultBrush` = `SystemAccentColorDark1` (Light), `SystemAccentColorLight2` (Dark), `SystemColorWindowColor` (HighContrast) ✓. Default Windows blue #0078D4, Dark1 #005FB8, Light2 #60CDFF ◌.
- HighContrast dictionaries map to `SystemColor*Color` keys ✓ XAML theme resources page.
- Fluent web (HTML chrome only): neutral background 1 #ffffff / dark #292929, foreground 1 #242424 / dark #ffffff, stroke 1 #d1d1d1, brand #0f6cbd ✓ fluentui tokens.

**Elevation** (each with a 1 px stroke) ✓ Layering page: window 128 · dialog 128 · flyout 32 · tooltip 16 · card 8 · control 2 (pressed 1) · layer 1. No CSS given.
- HTML shadows ✓ fluentui shadows.ts: `shadowN` = `0 0 2px ambient, 0 (N/2)px Npx key` for N = 2, 4, 8, 16; `shadow28` = `0 0 8px ambient, 0 14px 28px key`; `shadow64` = `0 0 8px ambient, 0 32px 64px key`. Light ambient rgba(0,0,0,.12), key .14; Dark ambient .24, key .28. Mapping 32 → shadow28 and 128 → shadow64 is ◌.

**Materials** ✓ Mica and Acrylic pages
- Mica: opaque, samples the wallpaper once; base layer of long-lived windows, extended into the title bar. Content layer `LayerFillColorDefault` as one surface (Standard) or cards (Card).
- Mica Alt: stronger tint, for tabbed title bars. Three layers: Mica Alt base, commanding layer `LayerOnMicaBaseAltFillColorDefault`, content `LayerFillColorDefault`.
- One backdrop per app; keep layers between it and content transparent.
- Mica falls back to `SolidBackgroundFillColorBase` (Mica Alt: `SolidBackgroundFillColorBaseAlt`, hex: look up) when transparency is off, Battery Saver is on, on low-end hardware, when the window is inactive, or on builds below 22000. HighContrast shows the user's background.
- Acrylic: background acrylic for menus, flyouts, popups; in-app acrylic for NavigationView Compact and Minimal panes over content. Same fallbacks, plus window deactivated for background acrylic.

## Control metrics

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Button, ToggleButton | 32 high (derived ◌) | 11,5,11,6 | 4 | 16 ◌ | n/a | ✓ · WinUI Button, ToggleButton |
| SplitButton, DropDownButton | parts 35 wide | 11,6,11,7 | 4, inner edges 0 | n/a | n/a | ✓ · WinUI SplitButton, Geometry |
| AppBarButton | 68 wide; label 12 | inner margin 2,6,2,6 | 4 | 16 ◌ | n/a | ✓ · WinUI AppBarButton |
| TextBox, PasswordBox, NumberBox | min 32 high; min 64 wide (NumberBox 120) | 10,5,6,6; border 1, focused bottom 2 | 4 | inner glyph 12 | n/a | ✓ · WinUI TextBox, NumberBox, generic.xaml |
| ComboBox (item) | min 32 high, min 64 wide; popup max 15 items | 12,5,0,7 (item 11,5,11,7) | 4 (item 3; pill 3×16 r1.5) | n/a | n/a | ✓ · WinUI ComboBox |
| CheckBox | min 32 high, min 120 wide; box 20 | 8,5,0,0 | 4 | check E73E 12 | 32 high | ✓ · WinUI CheckBox |
| RadioButton | min 32 high, min 120 wide; circle 20, dot 12 (hover 14, pressed 10) | 8,6,0,0 | circle | n/a | 32 high | ✓ · WinUI RadioButton |
| ToggleSwitch | track 40×20; knob 12 (hover 14, pressed 17 wide); min 154 wide | content margin 10 | track 10, knob 7 | n/a | n/a | ✓ · WinUI ToggleSwitch |
| Slider | 32 high; track 4 or 2 (Open items); thumb 18, inner 12 | pre/post 14 | track 2, thumb 10 | n/a | 32 | ✓ · WinUI Slider |
| SelectorBar item | pill 3 high; items 8 apart | 12,10,12,7; bar 0,4 | 4 ◌ | scale 0.8 | n/a | ✓ · WinUI SelectorBar |
| ListView item (GridView) | min 40 high, min 88 wide | 16,0,12,0 | 4; check box 3; indicator 1.5 (GridView selected border 2) | n/a | 40 | ✓ · WinUI ListViewItem, GridViewItem |
| MenuFlyout item | min 32; icon column 28 (56 double) | 11,8,11,9 (narrow 11,4,11,5); margin 4,2 | 4; presenter 8 | 16 ◌ | 32 | ✓ · WinUI MenuFlyout |
| TabView item | min 32 high, max 240 wide; close and add 32×24 | 8,3,4,3 (selected 9,3,5,4) | 8 top ◌ | 16 | n/a | ✓ · WinUI TabView; label 12 |
| CommandBar | 48 or 40 (Open items); open min 64; overflow 160 to 480 wide | overflow margin 0,4 | overflow 8 ◌ | n/a | n/a | ✓ · WinUI CommandBar, generic.xaml |
| NavigationView item | min 36; icon box 40×16 | margin 4,2 | 4; pill 3×16 r2 | 16 | 36 | ✓ · WinUI NavigationView |
| ContentDialog | min 320×184, max 548×756 | 24; title bottom 12; buttons 8 apart | 8 | n/a | n/a | ✓ · WinUI ContentDialog; title style ◌ |
| Flyout | min 96×40, max 456×758 | 16,15,16,17 | 8 | n/a | n/a | ✓ · WinUI FlyoutPresenter |
| TeachingTip | 320 to 336 wide, max 520 high; tail 8 | content 12; close 40 | 8 (Open items) | close 16 | n/a | ✓ · WinUI TeachingTip, Geometry |
| ToolTip | max 320 wide; text 12 | 9,6,9,8 | 4 | n/a | n/a | ✓ · WinUI ToolTip |
| InfoBar | min 48; close 38 | content left 16; icon margin 0,16,14,16 | 4 ◌ | 16 | n/a | ✓ · WinUI InfoBar; title weight ◌ |
| Expander | header min 48; chevron button 32 | header 16,0,0,0; content 16 | 4 | chevron 12 | 48 | ✓ · WinUI Expander |
| ProgressBar | min 3; track 1 | n/a | 1.5 (track 0.5) | n/a | n/a | ✓ · WinUI ProgressBar |
| ProgressRing | 32×32, min 16; stroke 4 | n/a | n/a | n/a | n/a | ✓ · WinUI ProgressRing |

- Control headers sit 8 above the box (ToggleSwitch and Slider: 4) ✓ WinUI TextBox, ToggleSwitch, Slider.
- No WinUI control for icon button (Button or AppBarButton with a FontIcon, 32×32 ◌), chips or tags, status bar ◌.
- Fluent web buttons (HTML only): small min 64 wide, 12/16; medium min 96, padding 5×12, 14/20; large 16/22; icon-only 24 / 32 / 40, icon 20 (24 large); radius 4 ✓ fluentui useButtonStyles.

## Frame

| part | value | status · source |
|---|---|---|
| Window corners and edge | 8; 0 when snapped or maximized; 1 px stroke, elevation 128 | ✓ Geometry, Layering |
| Min size | no system value; set with the window min/max API (WinAppSDK 1.7+) | ✓ 1.7 notes |
| Title bar height | 32; 48 with search box or person picture (`TitleBarHeightOption.Tall` with `ExtendsContentIntoTitleBar`) | ✓ Title bar design |
| Window icon | 16×16, 16 from the left edge (or 16 right of the back button), centered | ✓ Title bar design |
| Title | Caption 12, 16 after the icon, ellipsis; left padding 2 | ✓ Title bar design, WinUI TitleBar |
| Back button | glyph E830 `ChromeBack` at 16, full-bleed backplate, 40 wide; pane toggle 40 wide | ✓ Title bar design, WinUI TitleBar |
| Caption buttons | Minimize E921, Maximize E922, Restore E923, Close E8BB (Segoe Fluent Icons); right-anchored, left in RTL; full-bleed backplate; states rest, hover, pressed, active, inactive | ✓ Title bar design |
| Caption button order and size | Minimize, Maximize/Restore, Close, left to right; 46 wide × title bar height; glyph 10; Close hover #C42B1C, white glyph | ◌ |
| Inactive window | title bar elements at opacity 0.5 (`TitleBarDeactivatedOpacity`); Mica falls back to solid | ✓ WinUI TitleBar, Mica |
| Drag region | all empty space and non-interactive parts, title included; min drag width 48; double-click maximizes; right-click opens the system menu | ✓ Title bar design, WinUI TitleBar, 2.1.3 notes |
| Background | Mica extended into the title bar; caption button backgrounds transparent | ✓ Title bar design |
| Optional layouts | search box centered to the window; person picture left of caption buttons; tabs in the title bar on Mica Alt | ✓ Title bar design, Mica |
| Snap Layouts | must keep working with a custom title bar (hover on Maximize) | ◌ (page not read) |
| NavigationView pane | open 320, compact 48; top pane 48; pane toggle 40×36; auto-suggest area 40 | ✓ WinUI NavigationView |
| NavigationView page | header 52 high (page title); content margin 24, 12 in Minimal; content grid top-left 8 in Left modes | ✓ NavigationView page, WinUI NavigationView |

## Icons and fonts in previews
- Segoe Fluent Icons: system icon font (`SymbolThemeFontFamily` = "Segoe Fluent Icons, Segoe MDL2 Assets"); sizes 16, 20, 24, 32, 40, 48, 64 ✓. License: download for design and development only, never shipped to another platform ✓. Never host it or embed it on the web; name it in CSS only, and it renders only on Windows.
- Segoe UI Variable: not licensable or usable outside Microsoft products or off Windows ✓ Font FAQ. Web pages may name Windows fonts in a font stack ✓; never self-host or convert to WOFF ✓. Stack: `"Segoe UI Variable Text", "Segoe UI Variable", "Segoe UI", system-ui, sans-serif` (family names "Text" and "Display" ◌).
- Fluent web stack: `'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif` ✓.
- Stand-in: Fluent UI System Icons, MIT ✓. `@fluentui/svg-icons`, files `{name}_{size}_{style}.svg`; sizes 10, 12, 16, 20, 24, 28, 32, 48; styles regular, filled, light (some icons); `color` deprecated; not every size and style exists; recolor with `fill: currentColor` ✓. Off Windows, label it "Fluent System Icons, stand-in for Segoe Fluent Icons".
- Regular at rest, Filled for the selected state ◌; nav, menu and button glyphs 16 ◌.

## Native parts
- App shell and title: `TitleBar` control (WinAppSDK 1.7+) with `ExtendsContentIntoTitleBar`.
- Top-level navigation: NavigationView (Left, LeftCompact, LeftMinimal, Top, Auto). Hierarchy ideally 2 levels or fewer.
- Documents: TabView; tabs in the title bar on Mica Alt.
- Commands: CommandBar, AppBarButton, CommandBarFlyout; SplitButton and DropDownButton for a default plus options.
- Segmented choice: SelectorBar.
- Menus: MenuFlyout. Anchored transient content: Flyout. Coach marks: TeachingTip. Temporary task or confirmation: ContentDialog.
- Status and errors: InfoBar. Waits: ProgressRing, ProgressBar.
- Settings rows: Expander and card rows; SettingsCard and SettingsExpander are Windows Community Toolkit, not WinUI ◌.
- Numbers: NumberBox. Search: AutoSuggestBox. Dates: CalendarDatePicker, DatePicker.
- Backdrop on a region: `SystemBackdropElement` (WinAppSDK 2.0+). Experimental, not default: TableView, Chart.

## Open items
- TeachingTip radius: Geometry page says 8; `TeachingTip_themeresources.xaml` sets `ControlCornerRadius` (4). Template `TeachingTip.xaml` not read.
- CommandBar compact height: CommonStyles 48 vs dxaml generic.xaml 40. Which a WinUI 3 app gets needs a Gallery check.
- Slider track: 4 in one theme dictionary, 2 in another; confirm which theme gets which.
- Bars: Geometry page says 4 px for ProgressBar, ScrollBar, Slider; source has ProgressBar 1.5 and Slider track 2. Draw the source values.
- NavigationView compact threshold: docs text says 640, NavigationView.idl `CompactModeThresholdWidth` 641.
- Unchecked ◌: caption button size and glyph size, Close hover color, default accent hexes, 16 px icons in buttons and menus, Button rendered height 32, TabView, SelectorBar, InfoBar and CommandBar overflow radii, dialog and TeachingTip title styles, InfoBar title weight, `XamlAutoFontFamily` resolving to Segoe UI Variable.
- Not found or not read: Compact density dictionary values, `SolidBackgroundFillColorBaseAlt` hex, 26H2 visible UI changes (official article body unreadable), Figma Windows UI Kit version and date.
