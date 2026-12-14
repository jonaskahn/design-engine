# KDE Plasma — default look

Verified as of 2026-12-14 · Plasma 6.8 (6.8.4, 2026-12-01), Breeze style and decoration, Kirigami (Units read at v6.23 snapshot), Qt 6 · next check 2027-03

Breeze is the default look. Union ("Breeze (Union)" under Application Style) is beta in 6.8 and off by default; with Breeze it is meant to look the same, so draw Breeze. Ocean is the VDG's public, in-progress design system built on Union, unshipped with no published values: never the default look.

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
- Kirigami source (Heading, header): https://github.com/KDE/kirigami
- Breeze Icons: https://develop.kde.org/frameworks/breeze-icons/
- Colors settings: https://docs.kde.org/trunk_kf6/en/plasma-workspace/kcontrol/colors/index.html

## When this is the default
`settings.look: native` for a KDE Plasma target: Kirigami (Qt Quick, qqc2-desktop-style) and QtWidgets apps under Breeze. A Qt app on other desktops takes its look from `design/qt.md` and that OS file. Does not cover Plasma shell parts (panels, widgets), phone-only Plasma Mobile layouts beyond the HIG placement rules, or Ocean.

## Default rules
1. Target Plasma 6.8 with Breeze. Treat "Breeze (Union)" as the same look; never draw Ocean.
2. Take every color from the user's scheme through `Kirigami.Theme` roles. Preview in Breeze Light and Breeze Dark with the values below.
3. Lists and content on the View set; window chrome and forms on the Window set; toolbars and page headers on the Header set.
4. Highlight (#3daee9) marks selection, focus and hover. A custom or wallpaper accent replaces it when the user sets one.
5. All text Noto Sans 10 pt; Hack 10 pt for code; nothing under 8 pt. Headers with `Kirigami.Heading`, text with QQC2 `Label`, never raw `Text`.
6. Title Case for buttons, menu items, tabs, headings, window titles. Sentence case for checkbox, radio and combobox item labels, labels beside fields, tooltips, placeholders, subtitles, status text.
7. "…" (U+2026) only when the action always needs more input. Menu buttons show a down arrow, not "…".
8. Space with Units only: 4 inside a group, 6 between toolbar items, 8 between groups and at element edges, 0 at the edge of frameless views. Fixed sizes and window sizes are multiples of gridUnit.
9. Buttons, fields and frames round at 5 px (`cornerRadius`); checkbox 4; radio a circle. No larger radii.
10. Push buttons at least 80 px wide. 16 px icons in raised buttons and menu items, 22 px in flat and toolbar buttons.
11. One-line list rows: 22 px symbolic icon. Rows with subtitle: 32 px full-color icon. Selection highlights are rounded.
12. Window frame is the Breeze decoration (Frame): app icon left, centered title, minimize, maximize, close right, circular fill on hover only, red close hover, no side borders, 1 px outline, rounded corners, Large shadow.
13. Desktop placement: menubar between title bar and toolbar, toolbar above content, sidebar leading, context panel trailing, status bar below content. Phones: toolbar and tab bar below content, no status bar.
14. Up to 5 destinations: `NavigationTabBar`. More: `GlobalDrawer`, pinned (`modal: false`) on wide windows. Linear flows: PageStack with breadcrumbs.
15. Hamburger (`application-menu`) only with about 15 items or fewer, else a menubar. No Quit or Minimize in a hamburger. Disable static menu items, don't hide them.
16. Status with InlineMessage, empty views with PlaceholderMessage, deletes followed by a passive notification with Undo. Destructive delete uses red `edit-delete`.
17. Animate only with Units durations. With animations off, every transition is instant or static.
18. Shortcuts are modifier + alphanumeric, never a bare function key.
19. Lines of text at most 85 characters; leave 50 % room for translated strings.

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

Secondary headings render at opacity 0.75 ✓. Point sizes in brackets are arithmetic, not a published ramp. No published line height (Qt font metrics). Default Heading level: ◌ 1.

**Spacing and grid** (Kirigami Units)

| unit | value | use (HIG) | status · source |
|---|---|---|---|
| gridUnit | 18 | fixed sizes, default and minimum window sizes | ✓ Kirigami units.cpp, HIG Layout |
| smallSpacing | 4 | title group to content, items within a group | ✓ units.cpp, HIG Layout |
| mediumSpacing | 6 | between toolbar items | ✓ units.cpp, HIG Layout |
| largeSpacing | 8 | between groups, edge padding of non-frameless elements | ✓ units.cpp, HIG Layout |
| QtWidgets layout | top-level margin 10, child margin 6, spacing 6 | | ✓ breezemetrics.h |

Title to subtitle 0; frameless container edge padding 0 ✓ HIG Layout. On Plasma the platform plugin recomputes Units from the font: ◌.

**Radius**: `Units.cornerRadius` 5 (KF 6.2+) ✓ units.cpp · Breeze `Frame_FrameRadius` 5, checkbox 4, radio circle ✓ breezemetrics.h · list and grid highlights rounded since 6.7 ✓ 6.7 notes (value ◌ cornerRadius) · window corners in Frame.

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

Selection-set text roles (both): link #fdbc4b, negative #b03745, neutral #c65c00, positive #176839 ✓. Accent: from scheme, from wallpaper, or custom; optional accent-colored title bars and headers ✓ Colors settings. No high-contrast token set found; Plasma scheme names ◌.

**Materials**: flat. Frames are 1 px outlines blended from text and background (`Blend_Value` 0.3) ✓ breezemetrics.h. Menus, tooltips, popups: shadow overlap 2 ✓ breezemetrics.h. Panel blur is a shell feature, not an app material ◌.

**Motion** (Kirigami Units, ms) ✓ units.cpp

| veryShort | short | long | veryLong | humanMoment | toolTipDelay |
|---|---|---|---|---|---|
| 50 | 100 | 200 | 400 | 2000 (a wait, never an animation) | 700 |

veryShort: hint of smoothness; short: hover and accent; long: screen-covering dialogs ✓. Scaling by the animation-speed slider ◌.

## Control metrics
Breeze QStyle metrics, px at 1×. Heights come from font metrics plus these margins; heights not shown were not readable. Target: KDE publishes no minimum target size ✓ HIG Accessibility.

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Push button (one size) | min width 80 | margin 6, item spacing 4, frame 2 | 5 | 16 | none published | ✓ breezemetrics.h, HIG Layout |
| Default button | same; emphasis from highlight (look ◌) | 6 | 5 | 16 | none published | ✓ breezemetrics.h |
| Tool / flat button | content + margins | margin 6, item spacing 4, menu indicator 12 | 5 | 22 | none published | ✓ breezemetrics.h, HIG Layout |
| Menu button indicator | width 20 | | 5 | | | ✓ breezemetrics.h |
| Text field | font height + frame | frame 6 | 5 | | | ✓ breezemetrics.h |
| Combobox | | frame 6, item margin 3 | 5 | | | ✓ breezemetrics.h |
| Spinbox | arrow button width 20 | frame 6 | 5 | | | ✓ breezemetrics.h |
| Checkbox | indicator 20×20, row min 20 | focus margin 2, item spacing 4 | 4 | | | ✓ breezemetrics.h, breezestyle.cpp |
| Radio | indicator 20×20 | focus margin 2, item spacing 4 | circle (◌) | | | ✓ breezemetrics.h |
| Slider | groove 6, handle 20, tick 8 | tick margin 2 | groove ◌ rounded | | | ✓ breezemetrics.h |
| Tab | min height 30 (static 34), min width 80 | margin 4 × 8, item spacing 8, active indicator 3 | | ◌ 16 | | ✓ breezemetrics.h |
| List row | | item margin 1 to 2, padding 2 | rounded (◌ 5) | 22, or 32 with subtitle | | ✓ HIG Layout, breezemetrics.h |
| Menu item | font height + 8 | margin 4 × 4, highlight gap 4, text left 8, accelerator space 16 | ◌ | 16 | | ✓ breezemetrics.h, HIG Layout |
| Menubar item | font height + 12 | margin width 10, height 6 | | | | ✓ breezemetrics.h |
| Toolbar (QtWidgets) | separator 8, extension 20 | item margin 6, item spacing 0 | | 22 | | ✓ breezemetrics.h |
| Kirigami page header | height not found | items 6 apart | | 22 | | ✓ HIG Layout, AbstractApplicationHeader.qml |
| Sidebar / GlobalDrawer | width not found | edges 8 | | 22 | | ✓ HIG Layout |
| Tooltip | delay 700 ms | frame 3 | ◌ 5 | | | ✓ breezemetrics.h, units.cpp |
| Progress bar | thickness 6, busy indicator 14 | item spacing 4 | ◌ rounded | | | ✓ breezemetrics.h |
| Scrollbar | extent 21, slider 8, min slider 20 | no-button end 3 | ◌ rounded | | | ✓ breezemetrics.h |
| Group box | title margin 4 | | 5 | | | ✓ breezemetrics.h |
| Column header | arrow 10 | margin 6, item spacing 4 | | | | ✓ breezemetrics.h |
| Splitter | 1 | | | | | ✓ breezemetrics.h |
| Dialog | size in gridUnits | top-level margin 10 (QtWidgets) | window radius | | | ✓ breezemetrics.h |

Switch, segmented group, chip, OverlaySheet: no checked metrics. Look up before drawing.

## Frame
Breeze decoration drawn by KWin; Breeze is the default decoration ✓ docs.kde.org kwindecoration.

- Decoration units: gridUnit = height of the title font's 'M' box, rounded up to even; smallSpacing = max(2, gridUnit / 4) ✓ kdecoration decorationsettings.cpp. Title font: Noto Sans 10 pt Regular ✓ kwin settings.cpp.
- Corner radius: 2.5 × smallSpacing, snapped to pixels; rounded corners on by default ✓ breeze.h, kcfg.
- Title bar: top, bottom and side margins 2 × smallSpacing each; button spacing 2 × smallSpacing ✓ breeze.h, breezedecoration.cpp.
- Caption buttons: square, gridUnit × 2 (Default; Tiny 1, Small 1.5, Large 2.5, Very large 3.5). Glyph only; filled circle on hover and press, in text color; close hover red (Negative role), press darker red ✓ breezebutton.cpp, kcfg.
- Button order (KWin default): left Menu (app icon), On all desktops, Exclude from capture; right Context help, Minimize, Maximize, Close ✓ kwin settings.cpp. Usual visible result: app icon left, minimize, maximize, close right ◌.
- Title centered on the full title bar width ✓ kcfg.
- Borders: none at sides and bottom; no gradient; none when maximized ✓ kcfg. Title bar color = WM background (table above); the Kirigami header on the Header set sits below it (visual merge ◌).
- Outline on by default: Frame color mixed with text by `frameContrast`; not drawn when maximized ✓ kcfg, breezedecoration.cpp.
- Shadow Large (default), black, strength 255: offset (0, 12) blur 48 at 0.8, plus offset (0, −6) blur 24 at 0.2; overlap 3 px ✓ breezedecoration.cpp. Small, Medium and Very large exist; see the research file.
- Approximate pixels at defaults (not measured, ◌): decoration gridUnit 10, smallSpacing 2, window radius 5, caption buttons 20, title bar about 28 to 30. Label frames drawn from these "approximate frame".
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
- Settings and forms: `Kirigami.FormLayout` (label beside field), Kirigami Addons FormCard ◌.
- Confirm or destructive: `Kirigami.PromptDialog` ◌; dialogs `Kirigami.Dialog`; QtWidgets `QDialogButtonBox`.
- Status and empty states: InlineMessage, PlaceholderMessage ◌; passive notification with Undo.
- Collections: Cards, CardsListView ◌; ListView with Breeze rounded highlight.
- Text: QQC2 `Label`, `Kirigami.Heading`.

## Open items
- Union may become the default for Qt Quick in 6.9: nothing announced; check the 6.9 beta notes (2027-01-19).
- Ocean: no ship target or values published.
- Kirigami Units read at v6.23; current Frameworks (◌ 6.33) unchecked. On Plasma, Units derive from the font ◌.
- Rendered push button and text field heights (◌ about 30 to 34 px): `pushButtonSizeFromContents` not read.
- Decoration pixel sizes and title bar height: measure a Plasma 6.8 screenshot.
- Visible left-side caption buttons by default ◌.
- Switch, Chip, OverlaySheet, Card, NavigationTabBar metrics; page header height; GlobalDrawer width.
- Highlight radius on lists and menus; tooltip, slider, progress and scrollbar rounding.
- High-contrast scheme names in 6.8; Plasma 6.4 to 6.6 changes (◌ 6.5 rounded bottom window corners).
- Dialog button order (affirmative first) ◌, not re-verified.
- Signature component names InlineMessage, PlaceholderMessage, Card, PromptDialog, FormCard ◌ this run.
