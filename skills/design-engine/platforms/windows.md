# Windows — default look (WinUI 3, Fluent 2)

Verified as of: 2026-12-15. Sources: docs/sources/windows.md (maintainer notes, not installed).

Current: Windows 11 26H2 (build 26300, GA 2026-09-29; 26H1, build 28000, ships on new devices only) · Windows App SDK 2.x (2.0 shipped 2026-04-29, first SemVer release, serviced to 2027-04-29; 2.7.2 latest stable, 2026-12-08) · WinUI 3 source `main` read 2026-12-15 · Fluent 2 (unversioned) · next check 2027-03

All sizes in epx (effective pixels). WinUI source = `microsoft/microsoft-ui-xaml` `controls/dev/`, short form "WinUI <file>". WinUI 3 Gallery is the living reference.

Contents: When this is the default · Default · Recent changes · Default rules · Foundations · Control metrics · Structure · Native parts · Accessibility settings · Motion · Icons and fonts · Frame · Implementation · Verification tools · UX conventions · Tells

## When this is the default

`settings.look: native` on a Windows target: WinUI 3 on Windows App SDK, and the Windows head of .NET MAUI or Uno. Electron, Tauri, Flutter `fluent_ui`, Avalonia and Qt imitate it with these numbers; HTML previews borrow the Fluent 2 web tokens below. Not covered: Win32/WPF classic chrome, Xbox, Windows on phones.

## Default

WinUI 3 controls, Mica window, theme resources only, Segoe UI Variable, standard title bar or the `TitleBar` control with `ExtendsContentIntoTitleBar`. Brand goes into the accent override (sparingly: the user's accent is the norm), iconography and content.

Deviate for branded consumer apps that want a custom shell. Keep caption buttons, Snap Layouts (rule 20), high contrast and keyboard behavior working.

## Recent changes

Windows App SDK 1.7 to 2.x (`TitleBar` control, drag regions, `SystemBackdropElement`): `platforms/windows-changes.md`. Load only to refresh this file or check a release.

## Default rules

Contract rules (every look): 16 (contrast themes), 18 (layout survives text scaling), 19 (focus stays visible), 20, 21. The rest are idiom: judged where `quality/review/native.md` → Layers says. Contract values: `platforms/contract-desktop.md`.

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
12. Overlays use `OverlayCornerRadius` 8; ToolTip, InfoBar, SelectorBar, CommandBar and the TeachingTip close button use 4 (Foundations → Radius).
13. Small parts use their source radii, 3, 2 or 1.5 (Foundations → Radius). No single "2 px" tier. No 12 to 24 px rounding.
14. ContentDialog: 320 to 548 wide, 24 padding, title 20 Semibold, 8 between buttons, Smoke scrim #4D000000. "Do it" buttons leftmost, the safe Close button rightmost.
15. Acrylic only on transient light-dismiss surfaces and on nav panes that open over content. Never on the main background or edge-to-edge panes; no accent text on acrylic.
16. Colors only from theme resources (Light, Dark, HighContrast). Accent from the user, used sparingly. Status through InfoBar, `SystemFillColor*` and their `*Background` fills.
17. Elevation by role: control 2, card 8, tooltip 16, flyout 32, dialog and window 128.
18. Motion: 83 / 167 / 250 / 333 ms; entrances and point-to-point moves decelerate, gentle exits accelerate on (1,0,1,1), fades linear 83 (table below). Layout survives text scale 2.25 and contrast themes.
19. Focus: two-stroke focus visual, 2 px outer `FocusStrokeColorOuter` around 1 px inner `FocusStrokeColorInner`, 3 px outside the control. Never hide it.
20. When touch is supported, targets 7.5 mm, about 40 × 40 epx. Window min width ≤ 500 epx so Snap Layouts work (330 or less recommended).
21. Contrast themes: draw only the `SystemColor*` pairs (Color); flyout borders go to 2.

## Foundations

### Type ramp

Segoe UI Variable; `wght` 100 to 700, `opsz` automatic 8 to 36 pt, also automatic in HTML once named in CSS ✓ Typography, WinUI TextBlock_themeresources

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
- Segoe UI Variable applies only to Latin-script UI languages. Other scripts: `platforms/windows-parts.md` → Non-Latin UI fonts.

### Spacing

✓ Spacing page: 8 between buttons, button and flyout, header and control · 12 between control and label, content areas or cards, and between Title, Subtitle and Body text blocks · 16 surface edge to text, control to right-aligned expander button · 32 icons in multi-line lists · 48 indent inside an expander. No base unit is named; a 4 px grid is ◌.
- Touch target (rule 20) is measured at 135 PPI and 1.0x; WinUI controls mostly align with it ✓ Targeting.

### Radius

✓ WinUI CornerRadius_themeresources, Geometry page

| radius | where |
|---|---|
| 8 `OverlayCornerRadius` | windows, flyouts, ContentDialog, MenuFlyout, TeachingTip, CommandBar overflow, CalendarDatePicker flyout; TabView item top corners; NavigationView content grid top-left in Left modes |
| 4 `ControlCornerRadius` | in-page controls, ToolTip, InfoBar, SelectorBar item, CommandBar, date and time pickers, TeachingTip close button, list, tree and menu items |
| 3 | ListView and ComboBox item check box, ComboBoxItem, ScrollBar |
| 2 | Slider track, NavigationView selection pill |
| 1.5 | ListView selection indicator, ComboBox item pill, ProgressBar (track 0.5) |
| pill | ToggleSwitch track 10 (knob 7), Slider thumb 10, RadioButton circle, InfoBadge |
| 0 | snapped or maximized windows, touching halves (SplitButton), flyout attached to its invoker, NavigationView content in Top and Minimal |

- The Geometry page's "4 px" for bar elements (ProgressBar, ScrollBar, Slider) is a radius, not a thickness, and differs from the source radii: draw the source.
- Selected TabView item: 8 top corners plus 4 px outward curves at the bottom where it meets the content ✓ WinUI TabViewItem.cpp.

Fluent web scale (HTML chrome only): 0 · 2 · 4 · 6 · 8 · 12 · 16 · 24 · 32 · 40 · circular ✓ fluentui borderRadius.ts.

### Color

Theme resources only (`AccentFillColorDefaultBrush`, `CardBackgroundFillColorDefaultBrush`, `TextFillColorPrimaryBrush`…), so Light, Dark, High Contrast and the user's accent work.

- Values, Light / Dark ✓ WinUI Common_themeresources_any: `platforms/windows.tokens.json` → `color`, for text, control fill and stroke, card, divider, flyout stroke, layer, solid background, smoke, system fill and background, text on accent, disabled accent and focus stroke. JSON hex is #RRGGBBAA; XAML writes #AARRGGBB. Read it only to draw a preview.
- Accent: `AccentFillColorDefaultBrush` = `SystemAccentColorDark1` (Light), `SystemAccentColorLight2` (Dark), `SystemColorWindowColor` (HighContrast) ✓; Secondary and Tertiary are the same color at opacity 0.9 and 0.8 ✓. Accent text (`AccentTextFillColorPrimary` / `Secondary` / `Tertiary`): Light Dark2 / Dark3 / Dark1, Dark Light3 / Light3 / Light2, HighContrast WindowText ✓. Selected text on accent #FFFFFF ✓. Default Windows blue #0078D4, Dark1 #005FB8, Light2 #60CDFF ◌ (the OS generates the shades; no official hex).
- HighContrast dictionaries map to `SystemColor*Color` keys ✓ XAML theme resources page. Pairs ✓ Contrast themes page: WindowText on Window (pages, panes, popups, windows, text, borders) · Hotlight on Window, hyperlinks only · GrayText on Window, disabled only, never secondary or hint text · HighlightText on Highlight for selected, hover, pressed and in-progress UI (ListView items too) · ButtonText on ButtonFace for interactive UI. Flyout border 2 in HighContrast, 1 otherwise ✓ WinUI FlyoutPresenter_themeresources; InfoBar and ContentDialog borders 2 too ✓ WinUI InfoBar, ContentDialog.
- Fluent web (HTML chrome only): neutral background 1 #ffffff / dark #292929, foreground 1 #242424 / dark #ffffff, stroke 1 #d1d1d1, brand #0f6cbd ✓ fluentui tokens.

### Elevation

✓ Layering page: levels by role in rule 17, plus control pressed 1, layer 1; each level has a 1 px stroke. No CSS given.
- HTML shadows ✓ fluentui shadows.ts: `shadowN` = `0 0 2px ambient, 0 (N/2)px Npx key` for N = 2, 4, 8, 16; `shadow28` = `0 0 8px ambient, 0 14px 28px key`; `shadow64` = `0 0 8px ambient, 0 32px 64px key`. Light ambient rgba(0,0,0,.12), key .14; Dark ambient .24, key .28. Mapping 32 → shadow28 and 128 → shadow64 is ◌.

### Materials

✓ Mica and Acrylic pages
- Mica: opaque, samples the wallpaper once and picks up its tint; base layer of long-lived app windows, extended into the title bar. Content layer `LayerFillColorDefault` as one surface (Standard) or cards (Card).
- Mica Alt: stronger tint, for tabbed title bars (TabView in the title bar). Three layers: Mica Alt base, commanding layer `LayerOnMicaBaseAltFillColorDefault`, content `LayerFillColorDefault`.
- One backdrop per app; keep layers between it and content transparent.
- Mica falls back to `SolidBackgroundFillColorBase` (Mica Alt: `SolidBackgroundFillColorBaseAlt` #DADADA / #0A0A0A) with transparency off, Battery Saver on, low-end hardware, an inactive window, or builds below 22000. HighContrast shows the user's background. Built-in backdrops do this; custom effects must too.
- Acrylic (rule 15): background acrylic for transient light-dismiss surfaces (menus, flyouts, popups); in-app acrylic for NavigationView Compact and Minimal panes that open over content. Same fallbacks, plus window deactivated for background acrylic.

### Timing and easing

✓ Motion page, Timing and easing page, WinUI Common_themeresources_any

| purpose | easing | ms | for |
|---|---|---|---|
| Direct entrance | (0,0,0,1) | 167, 250, 333 | position, scale, rotation |
| Existing elements, point to point | (0.55,0.55,0,1) | 167, 250, 333 | position, scale, rotation |
| Direct exit | (0,0,0,1) | 167 | position, scale, rotation; always with a fade out |
| Gentle exit | (1,0,1,1) | 167 | position, scale |
| Bare minimum | linear | 83 | opacity |
| Strong entrance | 3 keyframes: (0.85,0,0,1) · (0.85,0,0.75,1) · (0.85,0,0,1) | 167 · 167 · 333 | position, scale |

- Resources: `ControlFasterAnimationDuration` 83, `ControlFastAnimationDuration` 167, `ControlNormalAnimationDuration` 250, `ControlFastOutSlowInKeySpline` (0,0,0,1): Fast Out Slow In for entering, Slow Out Fast In (1,0,1,1) for exiting.

## Control metrics

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Button, ToggleButton | 32 high (derived ◌) | 11,5,11,6 | 4 | 16 ◌ (no icon slot) | n/a | ✓ · WinUI Button, ToggleButton |
| AppBarButton | 68 wide; label 12 | inner margin 2,6,2,6 | 4 | 16 | n/a | ✓ · WinUI AppBarButton, generic.xaml |
| TextBox, PasswordBox, NumberBox | min 32 high; min 64 wide (NumberBox 120) | 10,5,6,6; border 1, focused bottom 2 | 4 | inner glyph 12 | n/a | ✓ · WinUI TextBox, NumberBox, generic.xaml |
| ComboBox (item) | min 32 high, min 64 wide; popup max 15 items | 12,5,0,7 (item 11,5,11,7) | 4 (item 3; pill 3×16 r1.5) | n/a | n/a | ✓ · WinUI ComboBox |
| CheckBox | min 32 high, min 120 wide; box 20 | 8,5,0,0 | 4 | check E73E 12 | 32 high | ✓ · WinUI CheckBox |
| RadioButton | min 32 high, min 120 wide; circle 20, dot 12 (hover 14, pressed 10) | 8,6,0,0 | circle | n/a | 32 high | ✓ · WinUI RadioButton |
| ToggleSwitch | track 40×20; knob 12 (hover 14, pressed 17 wide); min 154 wide | content margin 10 | track 10, knob 7 | n/a | n/a | ✓ · WinUI ToggleSwitch |
| Slider | 32 high; track 4 (2 in HighContrast), tick bar 4; thumb 18, inner 12 | pre/post 14 | track 2, thumb 10 | n/a | 32 | ✓ · WinUI Slider |
| SelectorBar item | pill 3 high; items 8 apart | 12,10,12,7; bar 0,4 | 4 | scale 0.8 | n/a | ✓ · WinUI SelectorBar |
| ListView item (GridView) | min 40 high, min 88 wide | 16,0,12,0 | 4; check box 3; indicator 1.5 (GridView selected border 2) | n/a | 40 | ✓ · WinUI ListViewItem, GridViewItem |
| MenuFlyout item | min 32; icon column 28 (56 double) | 11,8,11,9 (narrow 11,4,11,5); margin 4,2 | 4; presenter 8 | 16 | 32 | ✓ · WinUI MenuFlyout |
| TabView item | min 32 high, 100 to 240 wide; close and add 32×24, glyph 12; separator 1 (margin 0,8) | 8,3,4,3 (selected 9,3,5,4) | 8 top; selected adds 4 outward curves at the bottom | 16, 10 before label | n/a | ✓ · WinUI TabView, TabViewItem.cpp; label 12 |
| CommandBar | 48 closed (Compact), 64 open; Minimal 24; overflow 160 (touch 240) to 480 wide | 4,0,0,0; overflow margin 0,4 | 4; overflow 8 | n/a | n/a | ✓ · WinUI CommandBar_themeresources, generic.xaml |
| NavigationView item | min 36; icon box 40×16 | margin 4,2 | 4; pill 3×16 r2 | 16 | 36 | ✓ · WinUI NavigationView |
| ContentDialog | min 320×184, max 548×756 | 24; title 20 Semibold, 12 below; buttons 8 apart | 8 | n/a | n/a | ✓ · WinUI ContentDialog |
| Flyout | min 96×40, max 456×758 | 16,15,16,17 | 8 | n/a | n/a | ✓ · WinUI FlyoutPresenter |
| ToolTip | max 320 wide; text 12 | 9,6,9,8 | 4 | n/a | n/a | ✓ · WinUI ToolTip |
| InfoBar | min 48; close 38; border 1 | content left 16; icon margin 0,16,14,16; message 12 after title; action 16 after | 4 | 16 | n/a | ✓ · WinUI InfoBar; title 14 Semibold, message 14 Regular |
| Expander | header min 48; chevron button 32 | header 16,0,0,0; content 16 | 4 | chevron 12 | 48 | ✓ · WinUI Expander |
| ProgressBar | min 3; track 1 | n/a | 1.5 (track 0.5) | n/a | n/a | ✓ · WinUI ProgressBar |
| ProgressRing | 32×32, min 16; stroke 4 | n/a | n/a | n/a | n/a | ✓ · WinUI ProgressRing |

- Control headers sit 8 above the box (ToggleSwitch and Slider: 4) ✓ WinUI TextBox, ToggleSwitch, Slider.
- CommandBar is 48 closed because `XamlControlsResources` merges WinUI theme resources (`AppBarThemeCompactHeight` 48, `AppBarThemeMinHeight` 64) over the framework generic.xaml (40, 56); without it, 40 ✓ WinUI XamlControlsResources.cpp, CommandBar_themeresources.
- Focus visual: `FocusVisualPrimaryThickness` 2, `FocusVisualSecondaryThickness` 1, `UseSystemFocusVisuals` on; Button `FocusVisualMargin` -3 (3 px outside), SelectorBar item -2 ✓ WinUI DependencyProperty.cpp, Button_themeresources.
- Less common parts (SplitButton, DropDownButton, AutoSuggestBox, TreeView, TeachingTip, InfoBadge, ScrollBar, date and time pickers) and compact density: `platforms/windows-parts.md`, only when drawn or used.
- ContentDialog: `SolidBackgroundFillColorBase` background; content area `LayerFillColorAlt` with a 1 px `CardStrokeColorDefault` line above the command area ✓ WinUI ContentDialog_themeresources.
- No WinUI control for icon button (Button or AppBarButton with a FontIcon, 32×32 ◌), chips or tags, status bar ◌.
- Fluent web buttons (HTML only): small min 64 wide, 12/16; medium min 96, padding 5×12, 14/20; large 16/22; icon-only 24 / 32 / 40, icon 20 (24 large); radius 4 ✓ fluentui useButtonStyles.

## Structure

NavigationView (left, top, or auto with compact or minimal on narrow windows; rules 5 to 7) · TabView for documents · CommandBar / CommandBarFlyout · settings page from card rows and Expanders · BreadcrumbBar for hierarchy. Respond to window width (narrow → compact pane), not device.Lists with selection: ItemsView / ListView / GridView.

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
- Backdrop on a region: `SystemBackdropElement` (WinAppSDK 2.0+). Toggles: ToggleSwitch. Experimental, not default: TableView, Chart.

## Accessibility settings

Contrast themes (only the `SystemColor*` pairs: Foundations → Color), text scaling (`TextScaleFactor` 1 to 2.25; the title bar grows with it), transparency effects off, animation effects off, Narrator, keyboard and access keys, accent color. Touch targets: rule 20.

Review: FastPass on each key window; a move between monitors of different DPI; Snap flyout from the maximize button. Store policy 10.1 (accurate screenshots) and 10.4 (starts promptly, stays responsive) are the readiness table ✓.

## Motion

Inherit `Frame` navigation, theme transitions and control animations. Tune with Foundations → Timing and easing. Settings › Accessibility › Visual effects › Animation effects turns motion off. API per relationship and the switch: `platforms/windows-build.md` → Motion APIs.

- Fluent web content (Fluent UI React v9, Web Components): `durationUltraFast` … `durationUltraSlow` (50–500 ms), `curveDecelerateMax` `cubic-bezier(0.1, 0.9, 0.2, 1)`, `curveDecelerateMid` `(0, 0, 0, 1)`, `curveAccelerateMid` `(1, 0, 1, 1)`.

## Icons and fonts
- Segoe Fluent Icons: system icon font (`SymbolThemeFontFamily` = "Segoe Fluent Icons, Segoe MDL2 Assets"); sizes 16, 20, 24, 32, 40, 48, 64 ✓. License: download for design and development only, never shipped to another platform ✓. Never host it or embed it on the web; name it in CSS only, and it renders only on Windows.
- Segoe UI Variable: not licensable or usable outside Microsoft products or off Windows ✓ Font FAQ. Web pages may name Windows fonts in a font stack ✓; never self-host or convert to WOFF ✓. Stack: `"Segoe UI Variable Text", "Segoe UI Variable", "Segoe UI", system-ui, sans-serif`. The Typography page names Small, Text and Display variants ✓; the CSS family-name strings are ◌.
- Fluent web stack: `'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif` ✓.
- Stand-in: Fluent UI System Icons, MIT ✓. `@fluentui/svg-icons`, files `{name}_{size}_{style}.svg`; sizes 10, 12, 16, 20, 24, 28, 32, 48; styles regular, filled, light (some icons); `color` deprecated; not every size and style exists; recolor with `fill: currentColor` ✓. Off Windows, label it "Fluent System Icons, stand-in for Segoe Fluent Icons".
- Glyphs 16 in menu items, AppBarButton, tabs, NavigationView and InfoBar ✓ WinUI; in a plain Button 16 ◌. Regular at rest, Filled for the selected state ◌.

## Frame

`platforms/windows.preview.md` → Frame, only to draw or check a preview.

## Implementation

`platforms/windows-build.md` → Implementation: WinUI languages, MAUI, Uno, React Native, Rust, Electron, Tauri, Flutter, Qt, Avalonia. Only when a native build is asked.

## Verification tools

`platforms/windows-build.md` → Verification tools (native build).

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** NavigationView selection and page header, BreadcrumbBar for hierarchy, app name in the title bar.
- **Signifiers:** hover and pressed states from control templates; visible focus visuals.
- **Dialog buttons:** ContentDialog lays out PrimaryButton, SecondaryButton, CloseButton leading to trailing (rule 14, Dialogs page). No default button unless set; `DefaultButton` gets the Accent style, Enter and initial focus. Set it on the primary only when safe; for a destructive confirmation, Close (Cancel) is default ◌.
- **Destructive:** a ContentDialog naming object and consequence, or the action with an InfoBar offering Undo.
- **Undo:** Ctrl+Z for edits; an InfoBar with Undo for deletes.
- **Settings apply model:** WinUI settings pages (SettingsCard rows) apply immediately. Classic OK, Cancel, Apply only where the app already uses them.
- **Shortcuts:** KeyboardAccelerators and AccessKeys (Alt), shown in tooltips and menus.
- **Feedback:** ProgressRing or ProgressBar for waits, InfoBar for status.

## Tells

Add to Avoid when not chosen.

- **Behavior** (every look): custom title bar breaking Snap Layouts or caption buttons · bundling Segoe fonts (license violation) · ignoring high contrast.
- **Look** (where idiom is judged): macOS traffic lights or centered window titles · Acrylic on everything · 16–24 px radii · one 2 px radius for every small part (source uses 3, 2 and 1.5) · Inter or Roboto instead of Segoe UI Variable · hamburger-only nav on wide windows · raw hex instead of theme resources.
