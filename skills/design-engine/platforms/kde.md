# KDE Plasma — default look

Verified as of 2026-12-15 · Plasma 6.8 (6.8.4, 2026-12-01), Breeze style and decoration (master 6.8.80), Kirigami (Frameworks v6.33; master 6.34 read), qqc2-desktop-style 6.34, Qt 6 · next check 2027-03

Breeze is the default look. Union ("Breeze (Union)" under Application Style) is beta in 6.8 and off by default; with Breeze it is meant to look the same, so draw Breeze. Qt Quick apps get Union only when kdeglobals `widgetStyle=union` and org.kde.union is installed; otherwise QApplication apps get `org.kde.desktop` and QGuiApplication apps `org.kde.breeze` ✓ plasma-integration kdeplatformtheme.cpp. Ocean is the VDG's public, in-progress design system built on Union, unshipped with no published values: never the default look.

## Sources
- Plasma 6.8 notes: https://kde.org/announcements/plasma/6/6.8.0/
- Plasma 6.7 notes: https://kde.org/announcements/plasma/6/6.7.0/
- Plasma schedule: https://community.kde.org/Schedules/Plasma_6
- HIG Layout: https://develop.kde.org/hig/layout_and_nav/
- HIG Text: https://develop.kde.org/hig/text_and_labels/
- HIG Icons: https://develop.kde.org/hig/icons/
- HIG Accessibility: https://develop.kde.org/hig/accessibility/
- Kirigami PlatformTheme: https://api.kde.org/kirigami-platform-platformtheme.html
- Breeze source (metrics, colors, decoration): https://github.com/KDE/breeze
- Kirigami source (Units, Heading, header, Chip, Card, OverlaySheet, PageRow, GlobalDrawer): https://github.com/KDE/kirigami
- qqc2-desktop-style source (Plasma Units plugin, Switch, ToolTip, Menu, ItemDelegate): https://github.com/KDE/qqc2-desktop-style
- plasma-integration source (style choice): https://github.com/KDE/plasma-integration
- kdecoration and KWin source (caption buttons, defaults): https://github.com/KDE/kdecoration · https://github.com/KDE/kwin
- Qt dialog button layouts: https://github.com/qt/qtbase/blob/6.12/src/gui/kernel/qplatformdialoghelper.cpp
- Rounded bottom corners (6.5): https://blogs.kde.org/2025/07/19/this-week-in-plasma-rounded-bottom-corners/
- Kirigami Addons (FormCard): https://github.com/KDE/kirigami-addons
- Breeze Icons: https://develop.kde.org/frameworks/breeze-icons/
- Colors settings: https://docs.kde.org/trunk_kf6/en/plasma-workspace/kcontrol/colors/index.html

## When this is the default
`settings.look: native` for a KDE Plasma target: Kirigami (Qt Quick, qqc2-desktop-style) and QtWidgets apps under Breeze. A Qt app on other desktops takes its look from `platforms/qt.md` and that OS file. Does not cover Plasma shell parts (panels, widgets), phone-only Plasma Mobile layouts beyond the HIG placement rules, or Ocean.

## Default rules
1. Target Plasma 6.8 with Breeze. Treat "Breeze (Union)" as the same look; never draw Ocean.
2. Take every color from the user's scheme through `Kirigami.Theme` roles. Preview in Breeze Light and Breeze Dark with the values below. Breeze ships no high-contrast scheme.
3. Lists and content on the View set; window chrome and forms on the Window set; toolbars and page headers on the Header set.
4. Highlight (#3daee9) marks selection, focus and hover. A custom or wallpaper accent replaces it when the user sets one.
5. All text Noto Sans 10 pt; Hack 10 pt for code; nothing under 8 pt. Headers with `Kirigami.Heading`, text with QQC2 `Label`, never raw `Text`.
6. Title Case for buttons, menu items, tabs, headings, window titles. Sentence case for checkbox, radio and combobox item labels, labels beside fields, tooltips, placeholders, subtitles, status text.
7. "…" (U+2026) only when the action always needs more input. Menu buttons show a down arrow, not "…".
8. Space with Units only: 4 inside a group, 6 between toolbar items, 8 between groups and at element edges, 0 at the edge of frameless views. Fixed sizes and window sizes are multiples of gridUnit.
9. Buttons, fields, frames, menus, tooltips and cards round at 5 px (`cornerRadius`); list and menu highlights 4.5; checkbox 4; slider and progress grooves 3; scrollbar handle 4; radio and slider handle circles. No larger radii.
10. Push buttons at least 80 px wide. 16 px icons in raised buttons and menu items, 22 px in flat and toolbar buttons.
11. One-line list rows: 22 px symbolic icon. Rows with subtitle: 32 px full-color icon. Selection is a 4.5 px rounded fill with a 1 px outline in the focus color.
12. Window frame is the Breeze decoration (Frame): app icon left, centered title, minimize, maximize, close right, circular fill on hover only, red close hover, no side borders, 1 px outline, rounded corners top and bottom, Large shadow.
13. Desktop placement: menubar between title bar and toolbar, toolbar above content, sidebar leading, context panel trailing, status bar below content. Phones: toolbar and tab bar below content, no status bar.
14. Up to 5 destinations: `NavigationTabBar`. More: `GlobalDrawer`, pinned (`modal: false`) on wide windows, never wider than 80 % of the window. Linear flows: PageStack with breadcrumbs, 360 px columns, two columns from 720 px.
15. Hamburger (`application-menu`) only with about 15 items or fewer, else a menubar. No Quit or Minimize in a hamburger. Disable static menu items, don't hide them.
16. Status with InlineMessage, empty views with PlaceholderMessage, deletes followed by a passive notification with Undo. Destructive delete uses red `edit-delete`.
17. Animate only with Units durations; they follow the Animation speed slider. With animations off, every transition is instant or static.
18. Shortcuts are modifier + alphanumeric, never a bare function key.
19. Lines of text at most 85 characters; leave 50 % room for translated strings.
20. Dialog buttons in the KDE order: Help and Reset at the left, then right-aligned Yes, No, actions, OK, Apply, destructive, Cancel last. Let `QDialogButtonBox` or `standardButtons` place them.

## Foundations

**Type** (defaults; users override)

| role | font | size | weight | status · source |
|---|---|---|---|---|
| General, toolbar, menu, window title, taskbar | Noto Sans | 10 pt | Regular | ✓ plasma-integration kfontsettingsdata.cpp |
| Fixed width | Hack | 10 pt | Regular | ✓ kfontsettingsdata.cpp |
| Smallest readable | Noto Sans | 8 pt | Regular | ✓ kfontsettingsdata.cpp |
| Heading level 1 | Noto Sans | × 1.35 (13.5 pt at 10) | DemiBold if Primary, else Normal | ✓ Kirigami Heading.qml |
| Heading level 2 | Noto Sans | × 1.20 (12 pt) | same | ✓ Heading.qml |
| Heading level 3 | Noto Sans | × 1.15 (11.5 pt) | same | ✓ Heading.qml |
| Heading level 4 | Noto Sans | × 1.10 (11 pt) | same | ✓ Heading.qml |
| Heading level 5+ | Noto Sans | × 1.0 (10 pt) | same | ✓ Heading.qml |

Secondary headings render at opacity 0.75 ✓. Point sizes in brackets are arithmetic, not a published ramp. No published line height (Qt font metrics). Default Heading: level 1, type Normal ✓ Heading.qml.

**Spacing and grid** (Kirigami Units)

| unit | value | use (HIG) | status · source |
|---|---|---|---|
| gridUnit | 18 | fixed sizes, default and minimum window sizes | ✓ Kirigami units.cpp, HIG Layout |
| PageRow column | 360 (gridUnit × 20); two columns when width ≥ 720 and depth ≥ 2 | page columns | ✓ PageRow.qml |
| smallSpacing | 4 | title group to content, items within a group | ✓ units.cpp, HIG Layout |
| mediumSpacing | 6 | between toolbar items | ✓ units.cpp, HIG Layout |
| largeSpacing | 8 | between groups, edge padding of non-frameless elements | ✓ units.cpp, HIG Layout |
| QtWidgets layout | top-level margin 10, child margin 6, spacing 6 | | ✓ breezemetrics.h |

Title to subtitle 0; frameless container edge padding 0 ✓ HIG Layout. On Plasma the Units plugin sets only durations: gridUnit 18, spacings 4 / 6 / 8 and cornerRadius 5 stay fixed whatever the font ✓ qqc2-desktop-style plasmadesktopunits.cpp.

**Radius**: `Units.cornerRadius` 5 (KF 6.2+) ✓ units.cpp · Breeze `Frame_FrameRadius` 5, checkbox 4, radio circle ✓ breezemetrics.h, breezehelper.cpp · list, tree and menu-item highlight 4.5 (5 − ½ px pen), 1 px outline in the focus color ✓ breezehelper.cpp `renderFocusRect` · menu and tooltip frames 5 with compositing, square without ✓ `renderMenuFrame` · slider and progress grooves 3, scrollbar handle 4 ✓ breezehelper.cpp · QQC2 ToolTip, Menu and MenuItem highlight 5 ✓ qqc2-desktop-style · window corners in Frame.

**Color** (exact values, Breeze `.colors`) ✓ breeze colors/BreezeLight.colors, BreezeDark.colors

| role | Breeze Light | Breeze Dark |
|---|---|---|
| Window bg (alt) | #eff0f1 (#e3e5e7) | #202326 (#292c30) |
| View bg (alt) | #ffffff (#f7f7f7) | #141618 (#1d1f22) |
| Button bg (alt) | #fcfcfc (#a3d4fa) | #292c30 (#1e5774) |
| Header bg (alt) | #dee0e2 (#eff0f1) | #292c30 (#202326); inactive #202326 |
| Tooltip bg | #f7f7f7 | #292c30 |
| Complementary bg (alt) | #2a2e32 (#1b1e20) | #202326 |
| Text | #232629 | #fcfcfc |
| Inactive text | #707d8a | #a1a9b1 |
| Highlight, focus, hover | #3daee9 | #3daee9 |
| Selected text | #ffffff | #fcfcfc |
| Link / visited | #2980b9 / #9b59b6 | #1d99f3 / #9b59b6 |
| Negative / neutral / positive text | #da4453 / #f67400 / #27ae60 | #da4453 / #f67400 / #27ae60 |
| Title bar active bg / fg | #e3e5e7 / #232629 | #272c31 / #fcfcfc |
| Title bar inactive bg / fg | #eff0f1 / #707d8a | #202428 / #a1a9b1 |

Selection-set text roles (both): link #fdbc4b, negative #b03745, neutral #c65c00, positive #176839 ✓. Accent: from scheme, from wallpaper, or custom; optional accent-colored title bars and headers ✓ Colors settings. Breeze ships three schemes: Breeze Classic, Breeze Light, Breeze Dark; no high-contrast scheme ✓ breeze colors/CMakeLists.txt.

**Materials**: flat. Frames are 1 px outlines blended from text and background (`Blend_Value` 0.3) ✓ breezemetrics.h. Menus, tooltips, popups: shadow overlap 2 ✓ breezemetrics.h. Raised buttons get a small shadow; flat, pressed and checked do not ✓ breezehelper.cpp. Panel blur is a shell feature, not an app material ◌.

**Motion** (Kirigami Units, ms) ✓ units.cpp

| veryShort | short | long | veryLong | humanMoment | toolTipDelay |
|---|---|---|---|---|---|
| 50 | 100 | 200 | 400 | 2000 (a wait, never an animation) | 700 |

veryShort: hint of smoothness; short: hover and accent; long: screen-covering dialogs ✓. On Plasma only durations rescale, by the Animation speed slider (kdeglobals `AnimationDurationFactor`, default 1.0): long = round(200 × factor), at least 1; veryShort long / 4, short long / 2, veryLong long × 2. At Instant: long 1, short and veryShort 0. humanMoment and toolTipDelay do not scale ✓ qqc2-desktop-style plasmadesktopunits.cpp, animationspeedprovider.cpp.

## Control metrics
Breeze QStyle metrics, px at 1×, and Kirigami / qqc2-desktop-style QML. Heights come from font metrics plus these margins; a height marked "derived" is arithmetic from source, not rendered. Target: KDE publishes no minimum target size ✓ HIG Accessibility.

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Push button (one size) | min width 80; height text + 16 (◌ derived from source, not rendered: about 34 to 36 at 10 pt) | margin 6, item spacing 4, frame 2 | 5 | 16 | none published | ✓ breezemetrics.h, breezestyle.cpp `pushButtonSizeFromContents`, HIG Layout |
| Default button | same | 6 | 5 | 16 | none published | ✓ breezehelper.cpp `renderButtonFrame` (look below) |
| Tool / flat button | content + margins | margin 6, item spacing 4, menu indicator 12 | 5 | 22 | none published | ✓ breezemetrics.h, HIG Layout |
| Menu button indicator | width 20 | | 5 | | | ✓ breezemetrics.h |
| Text field | font height + 14 (◌ derived from source, not rendered: about 32 to 34) | frame 6; QQC2 padding 6 | 5 | | | ✓ breezestyle.cpp `lineEditSizeFromContents`, qqc2 TextField.qml |
| Combobox | max(text, 20) + 12 (◌ derived from source, not rendered) | frame 6, item margin 3 | 5 | | | ✓ breezemetrics.h, `comboBoxSizeFromContents` |
| Spinbox | arrow button width 20 | frame 6 | 5 | | | ✓ breezemetrics.h |
| Checkbox | indicator 20×20, row min 20 | focus margin 2, item spacing 4 | 4 | | | ✓ breezemetrics.h, breezestyle.cpp |
| Radio | indicator 20×20 | focus margin 2, item spacing 4 | circle | | | ✓ breezemetrics.h, breezehelper.cpp |
| Switch (QQC2) | indicator 36×18; track 36×12 (3 px inset top and bottom); handle 18 circle | control padding 1, label spacing 4 | track 6 | | | ✓ qqc2 SwitchIndicator.qml, Switch.qml |
| Slider | groove 6, handle 20 circle, tick 8 | tick margin 2 | groove 3 | | | ✓ breezemetrics.h, breezehelper.cpp |
| Tab | min height 30 (static 34), min width 80 | margin 4 × 8, item spacing 8, active indicator 3 | | ◌ 16 | | ✓ breezemetrics.h |
| List row | QtWidgets: content; QQC2 ItemDelegate: content | highlight margin 2 left and right, 1 top and bottom (2 on the first row); QQC2 padding 10, spacing 6, bottom 4 except the last row | highlight 4.5, 1 px outline | 22, or 32 with subtitle | | ✓ HIG Layout, breezehelper.cpp, qqc2 ItemDelegate.qml |
| Menu | QQC2 min width 144 (gridUnit × 8) | | 5 (QtWidgets: square without compositing) | | | ✓ breezehelper.cpp `renderMenuFrame`, qqc2 Menu.qml |
| Menu item | font height + 8 | margin 4 × 4, highlight gap 4, text left 8, accelerator space 16; QQC2 padding 4 | highlight 4.5 (QQC2 5) | 16 | | ✓ breezemetrics.h, breezehelper.cpp, qqc2 MenuItem.qml, HIG Layout |
| Menubar item | font height + 12 | margin width 10, height 6 | | | | ✓ breezemetrics.h |
| Toolbar (QtWidgets) | separator 8, extension 20 | item margin 6, item spacing 0 | | 22 | | ✓ breezemetrics.h |
| Kirigami page header | 46 (40 + 6); Material style 64; standalone ToolBarPageHeader min 40 | 6 each side, items 6 apart | | 22 | | ✓ PageRowGlobalToolBarStyleGroup.qml, AbstractApplicationHeader.qml, HIG Layout |
| Sidebar / GlobalDrawer | content width, capped at 80 % of the window; no fixed width | edges 8 | | 22 | | ✓ GlobalDrawer.qml, HIG Layout |
| NavigationTabButton | 54 (gridUnit × 3) with icon over text; text beside icon: content + 8 | padding 4, spacing 4, insets 4 | highlight 5 | 22 (16 beside text) | | ✓ NavigationTabButton.qml, NavigationTabBar.qml |
| Chip | label + padding (no fixed height) | 4 each side (8 on a side with no icon or close button), spacing 4 | 5, 1 px border | 16 | | ✓ Chip.qml, DefaultChipBackground.qml |
| Card | content | 8 | 5, 1 px border | | | ✓ AbstractCard.qml, DefaultCardBackground.qml |
| OverlaySheet | content width, capped at the parent; top at least 54 below the parent top | content 8, header 8 (close button + 4) | 5 (Card background); phone drag handle 54×5, fully rounded | | | ✓ OverlaySheet.qml |
| InlineMessage | content | border margin + 4 | 5 inline, 0 as header or footer | | | ✓ InlineMessage.qml |
| PlaceholderMessage | text width parent − 32 | spacing 8, action button 18 below | | | | ✓ PlaceholderMessage.qml |
| Tooltip | delay 700 ms; QQC2 3 px above the anchor | frame 3; QQC2 padding 6 | 5 (QtWidgets: square without compositing) | | | ✓ breezemetrics.h, breezehelper.cpp, qqc2 ToolTip.qml, units.cpp |
| Progress bar | thickness 6, busy indicator 14 | item spacing 4 | 3 | | | ✓ breezemetrics.h, breezehelper.cpp |
| Scrollbar | extent 21, slider 8, min slider 20 | no-button end 3 | handle 4 (pill) | | | ✓ breezemetrics.h, breezehelper.cpp |
| Group box | title margin 4 | | 5 | | | ✓ breezemetrics.h |
| Column header | arrow 10 | margin 6, item spacing 4 | | | | ✓ breezemetrics.h |
| Splitter | 1 | | | | | ✓ breezemetrics.h |
| Dialog | Kirigami.Dialog: content, at most window − 8 each side; list dialogs 288 wide; PageRow dialog windows 900×540, min 360×270 | top-level margin 10 (QtWidgets) | Kirigami.Dialog 5 in window | | | ✓ breezemetrics.h, Dialog.qml, PageRow.qml |

Default button look (active window, raised): fill = mix(button bg, highlight, 0.2), border = mix(highlight, frame, 0.5); hover and focus border = highlight; pressed fill = mix(button bg, highlight, 0.3). Flat default: highlight at 12.5 % ✓ breezehelper.cpp. Switch: handle on the Button set with a 1 px frame border, hover and focus border in the hover color; checked track border highlight and fill highlight at 50 % up to the handle; handle moves with shortDuration ✓. Chip: checked fill highlight 20 %, border 90 %; pressed 30 % / 70 % ✓. Card: shadow size 18, rgba(0,0,0,0.05), y-offset 2 ✓.

Segmented group: no checked metrics. Look up before drawing.

## Frame
Breeze decoration drawn by KWin; Breeze is the default decoration ✓ docs.kde.org kwindecoration.

- Decoration units: gridUnit = height of the title font's 'M' box, rounded up to even; smallSpacing = max(2, gridUnit / 4) ✓ kdecoration decorationsettings.cpp. Title font: Noto Sans 10 pt Regular ✓ kwin settings.cpp.
- Corner radius: 2.5 × smallSpacing, snapped to pixels; rounded corners on by default (`RoundedCorners` true) ✓ breeze.h, kcfg. Since Plasma 6.5 KWin also rounds the bottom corners of Breeze-decorated windows, on by default ✓ blogs.kde.org 6.5 post.
- Title bar: top, bottom and side margins 2 × smallSpacing each; button spacing 2 × smallSpacing; height = max(title font height, button size) + 4 × smallSpacing ✓ breeze.h, breezedecoration.cpp.
- Caption buttons: square, gridUnit × 2 (Default; Tiny 1, Small 1.5, Large 2.5, Very large 3.5). Glyph only; filled circle on hover and press, in text color; close hover red (Negative role), press darker red ✓ breezebutton.cpp, kcfg.
- Button order (KWin default): left Menu (app icon), On all desktops, Exclude from capture; right Context help, Minimize, Maximize, Close ✓ kwin settings.cpp. Visible by default: app icon left; minimize, maximize, close right. On all desktops shows only with more than one virtual desktop (default 1), Context help only when the window offers it, Exclude from capture only when set ✓ kdecoration decorationbutton.cpp, kwin settings.cpp, virtualdesktops.cpp.
- Title centered on the full title bar width ✓ kcfg.
- Borders: none at sides and bottom; no gradient; none when maximized ✓ kcfg. Title bar color = WM background (table above); the Kirigami header on the Header set sits below it (visual merge ◌).
- Outline on by default: Frame color mixed with text by `frameContrast`; not drawn when maximized ✓ kcfg, breezedecoration.cpp.
- Shadow Large (default), black, strength 255: offset (0, 12) blur 48 at 0.8, plus offset (0, −6) blur 24 at 0.2; overlap 3 px ✓ breezedecoration.cpp. Small, Medium and Very large exist; see the research file.
- Pixels at defaults, derived from the formulas with decoration gridUnit 10 (◌ the 'M' box height is not rendered): smallSpacing 2, window radius 5, caption buttons 20, title bar 28. Label frames drawn from these "approximate frame".
- Minimum window size: multiples of gridUnit; no number published ✓ HIG Layout.
- Wayland-first: X11 Plasma sessions are being retired in 6.8 ✓ 6.8 notes. CSD windows can get outlines, shadows and rounded corners through window rules since 6.8 ✓.

## Icons and fonts in previews
- Set: Breeze Icons (Breeze Dark variant on dark schemes), theme names via `Kirigami.Icon` ✓ breeze-icons README.
- Sizes: small 16, smallMedium 22, medium 32, large 48, huge 64, enormous 128 ✓ units.cpp. 16 and 22 symbolic (`-symbolic` suffix), 32 and up full color ✓ HIG Icons. Directional icons have `-rtl` variants ✓ HIG Layout.
- License: LGPL-3.0 (policy: LGPL-3.0-only OR LicenseRef-KDE-Accepted-LGPL) ✓ Breeze Icons page, kde-devel list.
- Where allowed: previews and web pages, with the credit "copyright KDE and licenced under the GNU LGPL version 3 or later" in the preview notes ✓.
- Webfont: KDE's official `https://cdn.kde.org/breeze-icons/icons.css` (Actions category), or Breeze SVGs ✓. No stand-in needed. Offline only: a monochrome 1.5 to 2 px stroke set ◌, labelled "stand-in for Breeze".
- Font stack: `"Noto Sans", sans-serif`; code `Hack, monospace`. Load by name only.

## Native parts
- App-wide navigation, more than 5 destinations: `Kirigami.GlobalDrawer` (pinned on wide windows); QtWidgets: QDockWidget sidebar.
- 5 or fewer destinations: `Kirigami.NavigationTabBar`.
- Hierarchy and drill-down: `pageStack` (PageRow columns on wide windows, swipe on narrow), breadcrumbs.
- Page actions: `Kirigami.Page.actions` in the header; ContextDrawer for local actions; secondary toolbar under the main one for view controls.
- Menus: menubar (QtWidgets via KXmlGui; KHamburgerMenu for both), or `application-menu` hamburger under 15 items.
- Settings and forms: `Kirigami.FormLayout` (label beside field), Kirigami Addons FormCard ✓.
- Confirm or destructive: `Kirigami.PromptDialog`; dialogs `Kirigami.Dialog`, `MenuDialog`, `SearchDialog`; QtWidgets `QDialogButtonBox` ✓.
- Status and empty states: InlineMessage, PlaceholderMessage ✓; passive notification with Undo.
- Collections: Card, CardsListView, CardsLayout ✓; ListView with Breeze rounded highlight. Tags and filters: `Kirigami.Chip` ✓.
- Text: QQC2 `Label`, `Kirigami.Heading`.

## Open items
- Union may become the default for Qt Quick in 6.9: nothing announced; check the 6.9 beta notes (2027-01-19).
- Ocean: no ship target or values published.
- Rendered push button, text field and combobox heights: only derived from source (no Qt runtime here). Measure on Plasma 6.8 at 10 pt.
- Decoration 'M' box height, so the title bar and caption button pixels: derived only. Measure a Plasma 6.8 screenshot.
- Segmented group metrics.
- Panel blur: a shell feature, not checked.
- Plasma 6.4 and 6.6 notes not read (kde.org refused by the proxy this run).


<!-- merged from platforms/kde.md -->

# KDE — Plasma 6 / Qt 6 / Kirigami

Verified as of: 2026-12-14. Current: Plasma 6.8 (6.8.4 on 2026-12-01); 6.9 due 2027-02-23. Breeze is the default style. Union (CSS-driven style engine for QtWidgets and QtQuick) is beta since 6.8, off by default, picked as "Breeze (Union)" under System Settings › Colors & Themes › Application Style; with Breeze it should look the same. Ocean is the VDG's public, in-progress design system built on Union, with no ship date or published values: don't target it.
Sources: https://develop.kde.org/hig/ · https://develop.kde.org/docs/getting-started/kirigami/ · https://kde.org/announcements/plasma/6/6.8.0/

Sizes, radii, type and frames: `platforms/kde.md`.

## Default

Kirigami (QtQuick) for new apps, or QtWidgets with KXmlGui for document-heavy tools. Breeze style. Colors from the user's scheme via `Kirigami.Theme`. Spacing from `Kirigami.Units`. Brand in the icon, content and illustration.

Deviate (custom colors or style) only through Theme roles and Units, so color schemes and font scaling keep working. A KDE-first app won't look native on GNOME: say so if that matters.

## Tokens

- **Units** (`Kirigami.Units`; on Plasma sizes stay fixed and only durations follow the animation-speed setting): gridUnit, small/medium/largeSpacing, `cornerRadius` (KF 6.2+), `iconSizes`, durations. Never hard-code pixels or milliseconds. Values: `platforms/kde.md`.
- **Color roles** (`Kirigami.Theme`): backgroundColor, textColor, highlightColor, hoverColor, focusColor, linkColor, positive/neutral/negative text and background; color sets View, Window, Button, Selection, Tooltip, Complementary, Header. Breeze Light and Dark values: `platforms/kde.md`.
- **Type:** the system font through QQC2 `Label` and `Kirigami.Heading`, never raw `Text{}`.

## Structure

`Kirigami.ApplicationWindow` with `pageStack` (PageRow: columns on wide windows, swipe on narrow) · GlobalDrawer for app-wide navigation and actions · ContextDrawer · `Kirigami.Page.actions` (toolbar or bottom actions by form factor) · ScrollablePage · FormLayout or Kirigami Addons FormCard for settings and About · Cards / CardsListView · InlineMessage · PlaceholderMessage for empty states · NavigationTabBar for 5 or fewer destinations (above content on desktop, below on phones), GlobalDrawer for more. QtWidgets apps: menubar plus toolbars via KXmlGui (users can hide the menubar; a hamburger menu is the fallback only with about 15 items or fewer).

## Accessibility settings

The user's color scheme (Breeze ships none for high contrast; a user can install one), font size, animation speed (Units durations follow it), Orca, keyboard navigation and shortcuts.

## Motion

Inherit `pageStack` column push and swipe on narrow windows, drawers, `Kirigami.Dialog`, QQC2 controls under Breeze.

| relationship | API |
|---|---|
| hierarchy | `pageStack` column push / swipe |
| peers | instant |
| sequence | `SwipeView` |
| temporary task | `Kirigami.Dialog` |
| anchored transient | `Menu` |
| in-place change | `Behavior on` with Units durations |
| list change | `ListView` `add` / `remove` transitions |
| content arrival | `BusyIndicator` → content |
| gesture | `DragHandler` + `SpringAnimation` |

- Tune only with `Kirigami.Units.veryShortDuration` / `shortDuration` / `longDuration` / `veryLongDuration` in `Behavior` and `NumberAnimation`. They follow the user's animation-speed setting. `humanMoment` is a waiting time, not an animation duration.
- Switch: System Settings › Animation speed (Instant turns motion off). Test at both ends of the slider.

## Icons

Breeze through theme icon names (`Kirigami.Icon`). Follow the user's icon theme. Never bundle a replacement theme. License (LGPL-3) and preview webfont: `platforms/kde.md`.

## Implementation

- **C++:** Qt 6 + KDE Frameworks, first-class.
- **Python:** PySide6 or PyQt6 with `QT_QUICK_CONTROLS_STYLE=org.kde.desktop`; Kirigami and PySide built against the same Qt.
- **Rust:** cxx-qt 0.8.x + cxx-kde-frameworks (official KDE tutorial).
- **Slint / Flutter / web:** imitation only.

## Verification tools

Accerciser (AT-SPI), Orca, GammaRay for QtQuick, screenshots across Breeze Light / Breeze Dark / Breeze Classic, plus any high-contrast scheme the user installs × font size × narrow/wide.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** page title in the page row or breadcrumb, GlobalDrawer for app-wide navigation, ContextDrawer for local actions.
- **Signifiers:** Breeze button frames; hover highlight plus visible keyboard focus.
- **Dialog buttons:** affirmative first: OK, Apply, Cancel [knowledge], not re-verified 2026-12-14. Qt sets this per platform: always `QDialogButtonBox` or a Kirigami dialog's `standardButtons`, never hand-ordered. The same app shows the GNOME order on GNOME.
- **Destructive:** Kirigami.PromptDialog naming the object, destructive action styled as such; or act at once with a passive notification offering Undo.
- **Undo:** Ctrl+Z through the standard undo action; a passive notification with Undo for deletes.
- **Settings apply model:** explicit. System Settings modules use Apply, Reset, Defaults; app configuration dialogs use OK, Apply, Cancel.
- **Shortcuts:** KDE standard shortcuts, user-configurable in QtWidgets apps.
- **Feedback:** BusyIndicator, InlineMessage, passive notifications.

## Tells

Add to Avoid when not chosen: hard-coded colors or pixel spacing instead of Theme and Units · raw `Text{}` ignoring the system font · GNOME-style header bar with no menu on a QtWidgets app · ignoring the user's color scheme · oversized radii · bundled fonts replacing the system font.
