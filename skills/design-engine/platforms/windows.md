# Windows — default look

Verified as of 2026-12-15 · Windows 11 26H2 (build 26300, GA 2026-09-29) · Windows App SDK 2.7.2 stable (2026-12-08) · WinUI 3 source `main` read 2026-12-15 · Fluent 2 (unversioned) · next check 2027-03

All sizes in epx (effective pixels). WinUI source = `microsoft/microsoft-ui-xaml` `controls/dev/`, short form "WinUI <file>".

## Sources
- WinAppSDK release channels: https://learn.microsoft.com/windows/apps/windows-app-sdk/release-channels
- Windows 11 release info: https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information
- Typography: https://learn.microsoft.com/windows/apps/design/signature-experiences/typography
- Geometry: https://learn.microsoft.com/windows/apps/design/signature-experiences/geometry
- Layering: https://learn.microsoft.com/windows/apps/design/signature-experiences/layering
- Spacing: https://learn.microsoft.com/windows/apps/design/style/spacing
- Mica / Acrylic: https://learn.microsoft.com/windows/apps/design/style/mica · https://learn.microsoft.com/windows/apps/design/style/acrylic
- Title bar design: https://learn.microsoft.com/windows/apps/design/basics/titlebar-design · Title bar customization: https://learn.microsoft.com/windows/apps/develop/title-bar
- NavigationView: https://learn.microsoft.com/windows/apps/design/controls/navigationview
- Dialogs: https://learn.microsoft.com/windows/apps/develop/ui/controls/dialogs-and-flyouts/dialogs
- Motion: https://learn.microsoft.com/windows/apps/design/signature-experiences/motion · Timing and easing: https://learn.microsoft.com/windows/apps/design/motion/timing-and-easing
- Targeting (touch): https://learn.microsoft.com/windows/apps/develop/input/guidelines-for-targeting
- Contrast themes: https://learn.microsoft.com/windows/apps/design/accessibility/high-contrast-themes
- Snap Layouts: https://learn.microsoft.com/windows/apps/desktop/modernize/ui/apply-snap-layout-menu
- Docs source (Markdown of the Learn pages above): https://github.com/MicrosoftDocs/windows-dev-docs, branch `docs`, `hub/apps/`
- Segoe Fluent Icons: https://learn.microsoft.com/windows/apps/design/style/segoe-fluent-icons-font
- Font FAQ (licensing): https://learn.microsoft.com/typography/fonts/font-faq
- WinUI source (MIT): https://github.com/microsoft/microsoft-ui-xaml · Fluent UI tokens (MIT): https://github.com/microsoft/fluentui · Fluent UI System Icons (MIT): https://github.com/microsoft/fluentui-system-icons

## When this is the default
`settings.look: native` on a Windows target: WinUI 3 on Windows App SDK, and the Windows head of .NET MAUI or Uno. Electron, Tauri, Flutter `fluent_ui`, Avalonia and Qt imitate it with these numbers; HTML previews borrow the Fluent 2 web tokens below. It does not cover Win32/WPF classic chrome, Xbox or Windows on phones.

## Default rules
1. Draw Windows 11 with WinUI 3 controls. Never draw macOS or GNOME chrome.
2. Window: 8 px corners (0 when snapped or maximized), 1 px stroke, elevation 128 (HTML: Fluent `shadow64`).
3. Background: Mica, extended into the title bar; content sits on a `LayerFillColorDefault` layer. Fallback solid `SolidBackgroundFillColorBase`.
4. Title bar 32 high: 16 px icon at x=16, title in Caption 12 16 px after it, optional subtitle in Caption `TextFillColorSecondary`, caption buttons at the right. The `TitleBar` control goes to 48 as soon as it holds any custom content (search box, person picture, headers).
5. Primary navigation: left NavigationView, 320 open / 48 compact, 36 px items, 16 px icons, 3×16 accent pill on the selected item.
6. Auto pane mode follows window width: Left at ≥ 1008, LeftCompact 641 to 1007, LeftMinimal ≤ 640 (`CompactModeThresholdWidth` 641; the docs' "640" is stale text).
7. Top navigation only for 5 or fewer equal categories; Left for 5 to 10. Settings sits last in the pane.
8. Type: Segoe UI Variable by name in the font stack, never bundled. Semibold for emphasis; no Bold or italic. Nothing below 12 Regular or 14 Semibold.
9. Page title in Title (28/36 Semibold), 24 px content margin (12 in Minimal), 12 px between cards, 12 px between Title, Subtitle and Body text blocks, 16 px from surface edge to text.
10. In-page controls: 32 high, `ControlCornerRadius` 4, Body 14/20.
11. One Accent button per view; others Default; Subtle for toolbar-style buttons; 8 px between buttons.
12. Overlays (Flyout, MenuFlyout, ContentDialog, TeachingTip, CommandBar overflow) use `OverlayCornerRadius` 8. ToolTip, InfoBar, SelectorBar, CommandBar and the TeachingTip close button use 4.
13. Small parts use their source radii: 3 (item check boxes, ComboBoxItem, ScrollBar), 1.5 (selection pills, ProgressBar), 2 (Slider track, NavigationView pill). No single "2 px" tier. No 12 to 24 px rounding.
14. ContentDialog: 320 to 548 wide, 24 padding, title 20 Semibold, 8 between buttons, Smoke scrim #4D000000. "Do it" buttons leftmost, the safe Close button rightmost.
15. Acrylic only on transient light-dismiss surfaces and on nav panes that open over content. Never on the main background or edge-to-edge panes; no accent text on acrylic.
16. Colors only from theme resources (Light, Dark, HighContrast). Accent from the user, used sparingly. Status through InfoBar, `SystemFillColor*` and their `*Background` fills.
17. Elevation by role: control 2, card 8, tooltip 16, flyout 32, dialog and window 128.
18. Motion: 83 / 167 / 250 ms; entrances and point-to-point moves decelerate, gentle exits accelerate on (1,0,1,1), fades linear 83 (table below). Layout survives text scale 2.25 and contrast themes.
19. Focus: two-stroke focus visual, 2 px outer `FocusStrokeColorOuter` around 1 px inner `FocusStrokeColorInner`, 3 px outside the control. Never hide it.
20. Touch targets 7.5 mm, about 40 × 40 epx. Window min width ≤ 500 epx so Snap Layouts work (330 or less recommended).
21. Contrast themes: draw only the `SystemColor*` pairs (Color); flyout borders go to 2.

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

- Line heights are the Typography page's; the XAML styles set none (`LineStackingStrategy` MaxHeight) ✓. Optical variants per the page: Caption Small, Body and Body Large Text, Subtitle and larger Display ✓ Typography.
- Control text `ControlContentThemeFontSize` 14 ✓ WinUI generic.xaml. Sentence case, left aligned, 50 to 60 characters a line ✓ Typography. Fluent web adds 10/14, 16/22, 24/32, 32/40, which Windows lacks ✓ fluentui fonts.ts.
- `XamlAutoFontFamily` resolves to Segoe UI Variable only when the UI language's script is Latin; other scripts get Segoe UI with font fallback, Japanese and Korean their UI font ✓ WinUI PALFontAndScriptServices.cpp.
- Non-Latin UI fonts: Yu Gothic UI, Malgun Gothic, Microsoft YaHei UI, Microsoft JhengHei UI, Nirmala UI, Leelawadee UI, Segoe UI (Arabic, Hebrew, Armenian, Georgian), Ebrima, Gadugi, Myanmar Text ✓ Typography.

**Spacing** ✓ Spacing page: 8 between buttons, button and flyout, header and control · 12 between control and label, content areas or cards, and between Title, Subtitle and Body text blocks · 16 surface edge to text, control to right-aligned expander button · 32 icons in multi-line lists · 48 indent inside an expander. No base unit is named; a 4 px grid is ◌.
- Touch target 7.5 mm square, 40 × 40 epx at 135 PPI and 1.0x; WinUI controls mostly align with it ✓ Targeting.

**Radius** ✓ WinUI CornerRadius_themeresources, Geometry page

| radius | where |
|---|---|
| 8 `OverlayCornerRadius` | windows, flyouts, ContentDialog, MenuFlyout, TeachingTip, CommandBar overflow, CalendarDatePicker flyout; TabView item top corners; NavigationView content grid top-left in Left modes |
| 4 `ControlCornerRadius` | in-page controls, ToolTip, InfoBar, SelectorBar item, CommandBar, date and time pickers, TeachingTip close button, list, tree and menu items |
| 3 | ListView and ComboBox item check box, ComboBoxItem, ScrollBar |
| 2 | Slider track, NavigationView selection pill |
| 1.5 | ListView selection indicator, ComboBox item pill, ProgressBar (track 0.5) |
| pill | ToggleSwitch track 10 (knob 7), Slider thumb 10, RadioButton circle, InfoBadge |
| 0 | snapped or maximized windows, touching halves (SplitButton), flyout attached to its invoker, NavigationView content in Top and Minimal |

- The Geometry page's "4 px" for bar elements (ProgressBar, ScrollBar, Slider) is a radius claim, not a thickness. Source radii differ (1.5, 3, 2); draw the source.
- Selected TabView item: 8 top corners plus 4 px outward curves at the bottom where it meets the content ✓ WinUI TabViewItem.cpp.

Fluent web scale (HTML chrome only): 0 · 2 · 4 · 6 · 8 · 12 · 16 · 24 · 32 · 40 · circular ✓ fluentui borderRadius.ts.

**Color** (theme resources, Light / Dark) ✓ WinUI Common_themeresources_any

| token | Light | Dark |
|---|---|---|
| TextFillColorPrimary / Secondary | #E4000000 / #9E000000 | #FFFFFF / #C5FFFFFF |
| TextFillColorTertiary / Disabled | #72000000 / #5C000000 | #87FFFFFF / #5DFFFFFF |
| ControlFillColorDefault / Secondary | #B3FFFFFF / #80F9F9F9 | #0FFFFFFF / #15FFFFFF |
| ControlStrokeColorDefault / Secondary | #0F000000 / #29000000 | #12FFFFFF / #18FFFFFF |
| ControlStrongStrokeColorDefault | #72000000 | #8BFFFFFF |
| CardBackgroundFillColorDefault · CardStrokeColorDefault | #B3FFFFFF · #0F000000 | #0DFFFFFF · #19000000 |
| DividerStrokeColorDefault | #0F000000 | #15FFFFFF |
| SurfaceStrokeColorFlyout | #0F000000 | #33000000 |
| LayerFillColorDefault · LayerOnMicaBaseAltFillColorDefault | #80FFFFFF · #B3FFFFFF | #4C3A3A3A · #733A3A3A |
| LayerOnAcrylicFillColorDefault | #40FFFFFF | #09FFFFFF |
| SolidBackgroundFillColorBase / Secondary / Tertiary | #F3F3F3 / #EEEEEE / #F9F9F9 | #202020 / #1C1C1C / #282828 |
| SolidBackgroundFillColorBaseAlt (Mica Alt fallback) | #DADADA | #0A0A0A |
| SmokeFillColorDefault (dialog scrim) | #4D000000 | #4D000000 |
| SystemFillColorSuccess / Caution / Critical / Neutral | #0F7B0F / #9D5D00 / #C42B1C / #72000000 | #6CCB5F / #FCE100 / #FF99A4 / #8BFFFFFF |
| SystemFillColorSuccess / Caution / Critical Background | #DFF6DD / #FFF4CE / #FDE7E9 | #393D1B / #433519 / #442726 |
| SystemFillColorAttentionBackground · NeutralBackground | #80F6F6F6 · #06000000 | #08FFFFFF · #08FFFFFF |
| TextOnAccentFillColorPrimary / Secondary / Disabled | #FFFFFF / #B3FFFFFF / #FFFFFF | #000000 / #80000000 / #87FFFFFF |
| AccentFillColorDisabled · AccentTextFillColorDisabled | #37000000 · #5C000000 | #28FFFFFF · #5DFFFFFF |
| FocusStrokeColorOuter / Inner | #E4000000 / #B3FFFFFF | #FFFFFF / #B3000000 |

- Accent: `AccentFillColorDefaultBrush` = `SystemAccentColorDark1` (Light), `SystemAccentColorLight2` (Dark), `SystemColorWindowColor` (HighContrast) ✓; Secondary and Tertiary are the same color at opacity 0.9 and 0.8 ✓. Accent text (`AccentTextFillColorPrimary` / `Secondary` / `Tertiary`): Light Dark2 / Dark3 / Dark1, Dark Light3 / Light3 / Light2, HighContrast WindowText ✓. Selected text on accent #FFFFFF ✓. Default Windows blue #0078D4, Dark1 #005FB8, Light2 #60CDFF ◌ (the OS generates the shades; no official hex).
- HighContrast dictionaries map to `SystemColor*Color` keys ✓ XAML theme resources page. Pairs ✓ Contrast themes page: WindowText on Window (pages, panes, popups, windows, text, borders) · Hotlight on Window, hyperlinks only · GrayText on Window, disabled only, never secondary or hint text · HighlightText on Highlight for selected, hover, pressed and in-progress UI (ListView items too) · ButtonText on ButtonFace for interactive UI. Flyout border 2 in HighContrast, 1 otherwise ✓ WinUI FlyoutPresenter_themeresources; InfoBar and ContentDialog borders 2 too ✓ WinUI InfoBar, ContentDialog.
- Fluent web (HTML chrome only): neutral background 1 #ffffff / dark #292929, foreground 1 #242424 / dark #ffffff, stroke 1 #d1d1d1, brand #0f6cbd ✓ fluentui tokens.

**Elevation** (each with a 1 px stroke) ✓ Layering page: window 128 · dialog 128 · flyout 32 · tooltip 16 · card 8 · control 2 (pressed 1) · layer 1. No CSS given.
- HTML shadows ✓ fluentui shadows.ts: `shadowN` = `0 0 2px ambient, 0 (N/2)px Npx key` for N = 2, 4, 8, 16; `shadow28` = `0 0 8px ambient, 0 14px 28px key`; `shadow64` = `0 0 8px ambient, 0 32px 64px key`. Light ambient rgba(0,0,0,.12), key .14; Dark ambient .24, key .28. Mapping 32 → shadow28 and 128 → shadow64 is ◌.

**Materials** ✓ Mica and Acrylic pages
- Mica: opaque, samples the wallpaper once; base layer of long-lived windows, extended into the title bar. Content layer `LayerFillColorDefault` as one surface (Standard) or cards (Card).
- Mica Alt: stronger tint, for tabbed title bars. Three layers: Mica Alt base, commanding layer `LayerOnMicaBaseAltFillColorDefault`, content `LayerFillColorDefault`.
- One backdrop per app; keep layers between it and content transparent.
- Mica falls back to `SolidBackgroundFillColorBase` (Mica Alt: `SolidBackgroundFillColorBaseAlt` #DADADA / #0A0A0A) when transparency is off, Battery Saver is on, on low-end hardware, when the window is inactive, or on builds below 22000. HighContrast shows the user's background.
- Acrylic: background acrylic for menus, flyouts, popups; in-app acrylic for NavigationView Compact and Minimal panes over content. Same fallbacks, plus window deactivated for background acrylic.

**Motion** ✓ Motion page, Timing and easing page, WinUI Common_themeresources_any

| purpose | easing | ms | for |
|---|---|---|---|
| Direct entrance | (0,0,0,1) | 167, 250, 333 | position, scale, rotation |
| Existing elements, point to point | (0.55,0.55,0,1) | 167, 250, 333 | position, scale, rotation |
| Direct exit | (0,0,0,1) | 167 | position, scale, rotation; always with a fade out |
| Gentle exit | (1,0,1,1) | 167 | position, scale |
| Bare minimum | linear | 83 | opacity |
| Strong entrance | 3 keyframes: (0.85,0,0,1) · (0.85,0,0.75,1) · (0.85,0,0,1) | 167 · 167 · 333 | position, scale |

- Resources: `ControlFasterAnimationDuration` 83, `ControlFastAnimationDuration` 167, `ControlNormalAnimationDuration` 250, `ControlFastOutSlowInKeySpline` (0,0,0,1). Fast Out Slow In (0,0,0,1) for things entering; Slow Out Fast In (1,0,1,1) for things exiting.

## Control metrics

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Button, ToggleButton | 32 high (derived ◌) | 11,5,11,6 | 4 | 16 ◌ (no icon slot) | n/a | ✓ · WinUI Button, ToggleButton |
| SplitButton, DropDownButton | parts 35 wide | 11,6,11,7 | 4, inner edges 0 | n/a | n/a | ✓ · WinUI SplitButton, Geometry |
| AppBarButton | 68 wide; label 12 | inner margin 2,6,2,6 | 4 | 16 | n/a | ✓ · WinUI AppBarButton, generic.xaml |
| TextBox, PasswordBox, NumberBox | min 32 high; min 64 wide (NumberBox 120) | 10,5,6,6; border 1, focused bottom 2 | 4 | inner glyph 12 | n/a | ✓ · WinUI TextBox, NumberBox, generic.xaml |
| AutoSuggestBox | TextBox inside | inner buttons margin 1,3; query button 3,2; header 8 above | 4 | query glyph 12 | n/a | ✓ · WinUI AutoSuggestBox |
| ComboBox (item) | min 32 high, min 64 wide; popup max 15 items | 12,5,0,7 (item 11,5,11,7) | 4 (item 3; pill 3×16 r1.5) | n/a | n/a | ✓ · WinUI ComboBox |
| CheckBox | min 32 high, min 120 wide; box 20 | 8,5,0,0 | 4 | check E73E 12 | 32 high | ✓ · WinUI CheckBox |
| RadioButton | min 32 high, min 120 wide; circle 20, dot 12 (hover 14, pressed 10) | 8,6,0,0 | circle | n/a | 32 high | ✓ · WinUI RadioButton |
| ToggleSwitch | track 40×20; knob 12 (hover 14, pressed 17 wide); min 154 wide | content margin 10 | track 10, knob 7 | n/a | n/a | ✓ · WinUI ToggleSwitch |
| Slider | 32 high; track 4 (2 in HighContrast), tick bar 4; thumb 18, inner 12 | pre/post 14 | track 2, thumb 10 | n/a | 32 | ✓ · WinUI Slider |
| SelectorBar item | pill 3 high; items 8 apart | 12,10,12,7; bar 0,4 | 4 | scale 0.8 | n/a | ✓ · WinUI SelectorBar |
| ListView item (GridView) | min 40 high, min 88 wide | 16,0,12,0 | 4; check box 3; indicator 1.5 (GridView selected border 2) | n/a | 40 | ✓ · WinUI ListViewItem, GridViewItem |
| TreeView item | min 28 high | n/a | 4 | n/a | n/a | ✓ · WinUI TreeView |
| MenuFlyout item | min 32; icon column 28 (56 double) | 11,8,11,9 (narrow 11,4,11,5); margin 4,2 | 4; presenter 8 | 16 | 32 | ✓ · WinUI MenuFlyout |
| TabView item | min 32 high, 100 to 240 wide; close and add 32×24, glyph 12; separator 1 (margin 0,8) | 8,3,4,3 (selected 9,3,5,4) | 8 top; selected adds 4 outward curves at the bottom | 16, 10 before label | n/a | ✓ · WinUI TabView, TabViewItem.cpp; label 12 |
| CommandBar | 48 closed (Compact), 64 open; Minimal 24; overflow 160 (touch 240) to 480 wide | 4,0,0,0; overflow margin 0,4 | 4; overflow 8 | n/a | n/a | ✓ · WinUI CommandBar_themeresources, generic.xaml |
| NavigationView item | min 36; icon box 40×16 | margin 4,2 | 4; pill 3×16 r2 | 16 | 36 | ✓ · WinUI NavigationView |
| ContentDialog | min 320×184, max 548×756 | 24; title 20 Semibold, 12 below; buttons 8 apart | 8 | n/a | n/a | ✓ · WinUI ContentDialog |
| Flyout | min 96×40, max 456×758 | 16,15,16,17 | 8 | n/a | n/a | ✓ · WinUI FlyoutPresenter |
| TeachingTip | 320 to 336 wide, 40 to 520 high; tail 20 wide × 10 deep | content 12; buttons 12 below, 4 apart | 8; close button 4 | close E711 16 in 40×40 | n/a | ✓ · WinUI TeachingTip; title 14 Semibold, subtitle Regular |
| ToolTip | max 320 wide; text 12 | 9,6,9,8 | 4 | n/a | n/a | ✓ · WinUI ToolTip |
| InfoBar | min 48; close 38; border 1 | content left 16; icon margin 0,16,14,16; message 12 after title; action 16 after | 4 | 16 | n/a | ✓ · WinUI InfoBar; title 14 Semibold, message 14 Regular |
| InfoBadge | dot min 4×4; max 16 high; value text 11 | value margin 4,0,4,2; icon margin 4 | pill | icon 12×8 (Light 12×9) | n/a | ✓ · WinUI InfoBadge |
| Expander | header min 48; chevron button 32 | header 16,0,0,0; content 16 | 4 | chevron 12 | 48 | ✓ · WinUI Expander |
| ScrollBar | 12 wide; thumb 8, min 30 long | arrow margins 4 | 3 | arrow glyph 8 | n/a | ✓ · WinUI ScrollBar |
| CalendarDatePicker | as TextBox | header 8 above | 4; flyout 8 | glyph in TextFillColorSecondary | n/a | ✓ · WinUI CalendarDatePicker |
| DatePicker, TimePicker | DatePicker 296 to 456 wide, TimePicker 242 to 456; flyout rows 40 | n/a | 4 | n/a | n/a | ✓ · WinUI DatePicker, TimePicker |
| ProgressBar | min 3; track 1 | n/a | 1.5 (track 0.5) | n/a | n/a | ✓ · WinUI ProgressBar |
| ProgressRing | 32×32, min 16; stroke 4 | n/a | n/a | n/a | n/a | ✓ · WinUI ProgressRing |

- Control headers sit 8 above the box (ToggleSwitch and Slider: 4) ✓ WinUI TextBox, ToggleSwitch, Slider.
- CommandBar is 48 closed because `XamlControlsResources` merges the WinUI theme resources (`AppBarThemeCompactHeight` 48, `AppBarThemeMinHeight` 64) at app scope over the framework generic.xaml (40, 56). Without `XamlControlsResources` it is 40 ✓ WinUI XamlControlsResources.cpp, CommandBar_themeresources.
- Focus visual: `FocusVisualPrimaryThickness` 2, `FocusVisualSecondaryThickness` 1, `UseSystemFocusVisuals` on; Button `FocusVisualMargin` -3 (3 px outside), SelectorBar item -2 ✓ WinUI DependencyProperty.cpp, Button_themeresources.
- ScrollBar expands after 0.4 s of hover, contracts after 2 s; expand and contract 167 ms on (0,0,0,1), color 83 ms ✓ WinUI ScrollBar_themeresources. Rest-state (collapsed) indicator width ◌.
- Compact density (`Microsoft.UI.Xaml/DensityStyles/Compact.xaml`): TextBox min 24 (padding 2,2,6,1), ComboBox min 24 (padding 12,1,0,3), ListView item 32, TreeView item 24, NavigationView left item 32, Date/TimePicker host padding 0,1,0,2; buttons and toggles unchanged ✓ WinUI Compact.xaml.
- ContentDialog: `SolidBackgroundFillColorBase` background; content area `LayerFillColorAlt` with a 1 px `CardStrokeColorDefault` line above the command area ✓ WinUI ContentDialog_themeresources.
- No WinUI control for icon button (Button or AppBarButton with a FontIcon, 32×32 ◌), chips or tags, status bar ◌.
- Fluent web buttons (HTML only): small min 64 wide, 12/16; medium min 96, padding 5×12, 14/20; large 16/22; icon-only 24 / 32 / 40, icon 20 (24 large); radius 4 ✓ fluentui useButtonStyles.

## Frame

| part | value | status · source |
|---|---|---|
| Window corners and edge | 8; 0 when snapped or maximized; 1 px stroke, elevation 128 | ✓ Geometry, Layering |
| Min size | no system value; set with the window min/max API (WinAppSDK 1.7+); min width ≤ 500 for Snap Layouts, 330 or less recommended | ✓ 1.7 notes, Snap Layouts page |
| Title bar height | 32; `TitleBar` goes to 48 (`TitleBarExpandedHeight`) whenever Content, LeftHeader or RightHeader is set; on a custom title bar set `TitleBarHeightOption.Tall` so caption buttons match 48 | ✓ Title bar design, Title bar customization, WinUI TitleBar |
| Window icon | 16×16, 16 from the left edge (or 16 right of the back button), centered | ✓ Title bar design |
| Title | Caption 12, 16 after the icon, 8 before the subtitle, ellipsis; left padding 2 | ✓ Title bar design, WinUI TitleBar |
| Subtitle | Caption 12 in `TextFillColorSecondary`, 16 before the content | ✓ WinUI TitleBar |
| Back button | glyph E830 `ChromeBack` at 16, full-bleed backplate, 40 wide; pane toggle 40 wide | ✓ Title bar design, WinUI TitleBar |
| Caption buttons | Minimize E921, Maximize E922, Restore E923, Close E8BB (Segoe Fluent Icons); right-anchored, left in RTL; full-bleed backplate; states rest, hover, pressed, active, inactive; Close hover and pressed always use the system color, app button colors do not apply | ✓ Title bar design, Title bar customization |
| Caption button order and size | Minimize, Maximize/Restore, Close, left to right; 46 wide × title bar height; glyph 10; Close hover #C42B1C, white glyph | ◌ (system-drawn, no first-party number) |
| Inactive window | title bar elements at opacity 0.5 (`TitleBarDeactivatedOpacity`); Mica falls back to solid | ✓ WinUI TitleBar, Mica |
| Drag region | all empty space and non-interactive parts, title included; min drag width 48; double-click maximizes; right-click opens the system menu | ✓ Title bar design, WinUI TitleBar, 2.1.3 notes |
| Background | Mica extended into the title bar; caption button backgrounds transparent | ✓ Title bar design |
| Optional layouts | search box centered to the window; person picture left of caption buttons; tabs in the title bar on Mica Alt | ✓ Title bar design, Mica |
| Snap Layouts | open on hover over Maximize or Win+Z; must keep working with a custom title bar: let WinAppSDK windowing draw the caption buttons (Win32: return `HTMAXBUTTON` from `WM_NCHITTEST`) | ✓ Snap Layouts page |
| NavigationView pane | open 320, compact 48; top pane 48; pane toggle 40×36; auto-suggest area 40 | ✓ WinUI NavigationView |
| NavigationView page | header 52 high (page title); content margin 24, 12 in Minimal; content grid top-left 8 in Left modes | ✓ NavigationView page, WinUI NavigationView |

## Icons and fonts in previews
- Segoe Fluent Icons: system icon font (`SymbolThemeFontFamily` = "Segoe Fluent Icons, Segoe MDL2 Assets"); sizes 16, 20, 24, 32, 40, 48, 64 ✓. License: download for design and development only, never shipped to another platform ✓. Never host it or embed it on the web; name it in CSS only, and it renders only on Windows.
- Segoe UI Variable: not licensable or usable outside Microsoft products or off Windows ✓ Font FAQ. Web pages may name Windows fonts in a font stack ✓; never self-host or convert to WOFF ✓. Stack: `"Segoe UI Variable Text", "Segoe UI Variable", "Segoe UI", system-ui, sans-serif`. The Typography page names Small, Text and Display variants ✓; the CSS family-name strings are ◌.
- Fluent web stack: `'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif` ✓.
- Stand-in: Fluent UI System Icons, MIT ✓. `@fluentui/svg-icons`, files `{name}_{size}_{style}.svg`; sizes 10, 12, 16, 20, 24, 28, 32, 48; styles regular, filled, light (some icons); `color` deprecated; not every size and style exists; recolor with `fill: currentColor` ✓. Off Windows, label it "Fluent System Icons, stand-in for Segoe Fluent Icons".
- Glyphs 16 in menu items, AppBarButton, tabs, NavigationView and InfoBar ✓ WinUI; in a plain Button 16 ◌. Regular at rest, Filled for the selected state ◌.

## Native parts
- App shell and title: `TitleBar` control (WinAppSDK 1.7+) with `ExtendsContentIntoTitleBar`.
- Top-level navigation: NavigationView (Left, LeftCompact, LeftMinimal, Top, Auto). Hierarchy ideally 2 levels or fewer.
- Documents: TabView; tabs in the title bar on Mica Alt.
- Commands: CommandBar, AppBarButton, CommandBarFlyout; SplitButton and DropDownButton for a default plus options.
- Segmented choice: SelectorBar.
- Menus: MenuFlyout. Anchored transient content: Flyout. Coach marks: TeachingTip. Temporary task or confirmation: ContentDialog.
- Status and errors: InfoBar; counts and dots: InfoBadge. Waits: ProgressRing, ProgressBar.
- Settings rows: Expander and card rows; SettingsCard and SettingsExpander are Windows Community Toolkit, not WinUI ◌.
- Numbers: NumberBox. Search: AutoSuggestBox. Dates: CalendarDatePicker, DatePicker.
- Backdrop on a region: `SystemBackdropElement` (WinAppSDK 2.0+). Experimental, not default: TableView, Chart.

## Open items
- Caption buttons: 46 wide, glyph 10 and Close hover #C42B1C are system-drawn; no first-party number found (docs say only "system-defined color").
- Default accent hexes (#0078D4, #005FB8, #60CDFF): the OS generates them; no official listing.
- Button rendered height 32 is derived (1 + 5 + text line + 6 + 1), no MinHeight setter; plain Button icon size 16.
- ScrollBar rest-state indicator width; 4 px grid (not named on the Spacing page); 2 px contrast-theme borders on cards (only flyout, InfoBar and ContentDialog checked).
- Compact density is a resource dictionary; `XamlControlsResources.UseCompactResources` throws outside experimental builds.
- Not found or not read: 26H2 visible UI changes (official article body unreadable), Figma Windows UI Kit version and date; Fluent web rows not re-checked 2026-12-15.


<!-- merged from platforms/windows.md -->

# Windows — WinUI 3 / Windows App SDK / Fluent 2

Verified as of: 2026-12-15. Current: Windows 11 26H2 (build 26300, 2026-09-29; 26H1, build 28000, ships on new devices only). Windows App SDK 2.x (2.0 shipped 2026-04-29, first SemVer release; 2.7.2 latest stable at 2026-12-08; 2.0 serviced to 2027-04-29). WinUI 3 Gallery is the living reference.
Sources: https://learn.microsoft.com/windows/apps/design/ · https://learn.microsoft.com/windows/apps/windows-app-sdk/release-channels · https://learn.microsoft.com/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0 · https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information · https://learn.microsoft.com/windows/apps/develop/ui/controls/dialogs-and-flyouts/dialogs · https://learn.microsoft.com/windows/apps/design/motion/timing-and-easing · https://fluent2.microsoft.design/ · https://github.com/microsoft/WinUI-Gallery

## Default

WinUI 3 controls, Mica window, theme resources only, Segoe UI Variable, standard title bar or the `TitleBar` control with `ExtendsContentIntoTitleBar`. Brand goes into the accent override (sparingly: the user's accent is the norm), iconography and content.

Deviate for branded consumer apps that want a custom shell. Keep caption buttons, Snap Layouts (min window width ≤ 500 epx), high contrast and keyboard behavior working.

## Recent changes

Windows App SDK 1.7: the `TitleBar` control (icon, title, subtitle, back button, custom content, caption buttons; 48 high once it holds custom content) and window min/max size. 2.1.3: only interactive TitleBar content is non-draggable (`IsDragRegion`, `RecomputeDragRegions()`). 2.x: XAML conditionals, modern storage pickers, popup and anchoring APIs (Microsoft.UI.Content), experimental CMake for C++, touchpad and mouse haptics, and **`SystemBackdropElement`**: Mica or Acrylic on selected regions inside a window.

## Materials

- **Mica:** base for long-lived app windows; picks up the wallpaper tint.
- **Mica Alt:** tabbed title bars (TabView in the title bar).
- **Mica Alt layers:** Mica Alt base, then `LayerOnMicaBaseAltFillColorDefault` for commanding, then `LayerFillColorDefault` for content. One backdrop per app; layers between stay transparent.
- **Acrylic:** background acrylic for transient light-dismiss surfaces (flyouts, menus, popups); in-app acrylic for NavigationView Compact or Minimal panes that open over content. Never on the main background or edge-to-edge panes.
- Fall back to solid colors when transparency is off, on Battery Saver, on low-end hardware, when the window is inactive, or on builds below 22000; high contrast shows the user's background. Built-in backdrops do this; custom effects must too.

## Tokens

Sizes, radii, type and frames: `platforms/windows.md`.

- **Color:** theme resources only (`AccentFillColorDefaultBrush`, `CardBackgroundFillColorDefaultBrush`, `TextFillColorPrimaryBrush`…) so Light, Dark, High Contrast and the user's accent work.
- **Focus:** system two-stroke focus visual (`FocusStrokeColorOuter` 2 px, `Inner` 1 px, 3 px outside the control); keep `UseSystemFocusVisuals` on.

## Structure

NavigationView (left, top, or auto with compact or minimal on narrow windows) · TabView for documents · CommandBar / CommandBarFlyout · settings page from SettingsCard rows (Windows Community Toolkit, not WinUI `[knowledge]`) and Expanders · BreadcrumbBar for hierarchy. Respond to window width (narrow → compact pane), not device.

**Signature controls:** TitleBar · TabView · SelectorBar · InfoBar · TeachingTip · ContentDialog · Expander · NumberBox · AutoSuggestBox · CalendarDatePicker · ToggleSwitch · ProgressRing · SplitButton · ItemsView / ListView / GridView with selection.

## Accessibility settings

Contrast themes (only the `SystemColor*` pairs: WindowText on Window, Hotlight for links, GrayText for disabled only, HighlightText on Highlight, ButtonText on ButtonFace), text scaling (`TextScaleFactor` 1 to 2.25; the title bar grows with it), transparency effects off, animation effects off, Narrator, keyboard and access keys, accent color. Touch targets 7.5 mm, about 40 × 40 epx.

## Motion

Inherit `Frame` navigation (`NavigationThemeTransition` with page refresh by default), theme transitions and control animations.

| relationship | API |
|---|---|
| hierarchy | `DrillInNavigationTransitionInfo` |
| object persists | `ConnectedAnimationService` (pass `SuppressNavigationTransitionInfo` to the frame) |
| peers | `EntranceNavigationTransitionInfo` (page refresh) |
| sequence | `SlideNavigationTransitionInfo` FromLeft / FromRight |
| temporary task | `ContentDialog` |
| anchored transient | `MenuFlyout`, `TeachingTip` |
| in-place change | implicit and theme transitions (`RepositionThemeTransition`) |
| list change | `AddDeleteThemeTransition` |
| content arrival | `ProgressRing` → content |
| gesture | manipulation + Composition springs |

- Tune with `ControlFasterAnimationDuration` 83 ms · `ControlFastAnimationDuration` 167 ms · `ControlNormalAnimationDuration` 250 ms; enter on `cubic-bezier(0, 0, 0, 1)` (`ControlFastOutSlowInKeySpline`); exit on `cubic-bezier(1, 0, 1, 1)`; point to point on `cubic-bezier(0.55, 0.55, 0, 1)`; fades linear 83 ms. Purpose table: `platforms/windows.md` → Motion. Theme transitions: `EntranceThemeTransition`, `RepositionThemeTransition`, `AddDeleteThemeTransition`, `ContentThemeTransition`.
- Fluent web content (Fluent UI React v9, Web Components): `durationUltraFast` … `durationUltraSlow` (50–500 ms), `curveDecelerateMax` `cubic-bezier(0.1, 0.9, 0.2, 1)`, `curveDecelerateMid` `(0, 0, 0, 1)`, `curveAccelerateMid` `(1, 0, 1, 1)`.
- Switch: Settings › Accessibility › Visual effects › Animation effects (`UISettings.AnimationsEnabled`). XAML theme transitions honor it; custom Composition animations must check it.

## Icons

Segoe Fluent Icons is the system icon font: use it for design and development only. It may not be shipped to another platform or hosted on the web; name it in CSS and it renders only on Windows. Fluent UI System Icons (MIT) is the stand-in when bundling or off Windows (`color` style deprecated). Segoe UI Variable is not hostable: font stack only. Regular at rest, Filled when selected `[knowledge]`. Sizes and stack: `platforms/windows.md`.

## Implementation

- **C# / C++/WinRT:** first-class WinUI 3.
- **.NET MAUI / Uno:** WinUI is the Windows head.
- **React Native Windows:** native controls.
- **Rust:** `windows-rs` covers Win32/WinRT (DWM Mica on a window); WinUI 3 XAML from Rust is community-only.
- **Electron / Tauri:** Mica or Acrylic backdrop + Fluent UI Web Components or Fluent UI React v9: looks close, behaves web.
- **Flutter:** `fluent_ui` (imitation; implements the type ramp).
- **Qt:** the `Windows` style is the native default; `FluentWinUI3` is an opt-in imitation that paints a solid window, no Mica (`platforms/qt.md`).
- **Avalonia:** Fluent-style theme (imitation).

## Verification tools

Accessibility Insights for Windows (FastPass), UI Automation tree, WinAppDriver or Appium UI tests, screenshots at light/dark/high-contrast × 100%/200% text, Narrator pass, keyboard-only pass.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** NavigationView selection and page header, BreadcrumbBar for hierarchy, app name in the title bar.
- **Signifiers:** hover and pressed states from control templates; visible focus visuals.
- **Dialog buttons:** ContentDialog lays out PrimaryButton, SecondaryButton, CloseButton leading to trailing: "do it" actions first, the required safe CloseButton last (Dialogs page). No default button unless set; `DefaultButton` gets the Accent style, Enter and initial focus. Set it on the primary only when safe; for a destructive confirmation, Close (Cancel) is default `[knowledge]`.
- **Destructive:** a ContentDialog naming object and consequence, or the action with an InfoBar offering Undo.
- **Undo:** Ctrl+Z for edits; an InfoBar with Undo for deletes.
- **Settings apply model:** WinUI settings pages (SettingsCard rows) apply immediately. Classic OK, Cancel, Apply only where the app already uses them.
- **Shortcuts:** KeyboardAccelerators and AccessKeys (Alt), shown in tooltips and menus.
- **Feedback:** ProgressRing or ProgressBar for waits, InfoBar for status.

## Tells

Add to Avoid when not chosen: macOS traffic lights or centered window titles · custom title bar breaking Snap Layouts or caption buttons · Acrylic on everything · 16–24 px radii · one 2 px radius for every small part (source uses 3, 2 and 1.5) · Inter or Roboto instead of Segoe UI Variable · bundling Segoe fonts (license violation) · hamburger-only nav on wide windows · ignoring high contrast · raw hex instead of theme resources.
