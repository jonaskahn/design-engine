# KDE Plasma — default look (Plasma 6, Qt 6, Kirigami)

Verified as of: 2026-12-15. Sources: docs/sources/kde.md (maintainer notes, not installed).

Current: Plasma 6.8 (6.8.4, 2026-12-01; 6.9 due 2027-02-23), Breeze style and decoration (master 6.8.80), Kirigami (Frameworks v6.33; master 6.34 read), qqc2-desktop-style 6.34, Qt 6 · next check 2027-03

Breeze is the default look. Union (a CSS-driven style engine for QtWidgets and Qt Quick) is beta in 6.8 and off by default; users pick it as "Breeze (Union)" under System Settings › Colors & Themes › Application Style. With Breeze it is meant to look the same, so draw Breeze (style selection: `platforms/kde-build.md` → Qt Quick style). Ocean is the VDG's public, in-progress design system built on Union, unshipped with no published values: never the default look.

Contents: When this is the default · Default · Default rules · Foundations · Control metrics · Structure · Native parts · Accessibility settings · Motion · Icons and fonts · Frame · Implementation · Verification tools · UX conventions · Tells

## When this is the default

`settings.look: native` for a KDE Plasma target: Kirigami (Qt Quick, qqc2-desktop-style) and QtWidgets apps under Breeze. A Qt app on other desktops: `platforms/qt.md` and that OS file. Not covered: Plasma shell parts (panels, widgets), phone-only Plasma Mobile layouts beyond the HIG placement rules, Ocean.

## Default

Kirigami (QtQuick) for new apps, or QtWidgets with KXmlGui for document-heavy tools. Breeze style. Colors from the user's scheme via `Kirigami.Theme`. Spacing from `Kirigami.Units`. Brand in the icon, content and illustration.

Deviate (custom colors or style) only through Theme roles and Units, so color schemes and font scaling keep working. A KDE-first app won't look native on GNOME: say so if that matters.

## Default rules

Contract rules (every look): 17 (animations off). The rest are idiom: judged where `quality/review/native.md` → Layers says. Contract values: `platforms/contract-desktop.md`.

1. Target Plasma 6.8 with Breeze. Treat "Breeze (Union)" as the same look; never draw Ocean.
2. Take every color from the user's scheme through `Kirigami.Theme` roles. Preview in Breeze Light and Breeze Dark with the values below. Breeze ships no high-contrast scheme.
3. Lists and content on the View set; window chrome and forms on the Window set; toolbars and page headers on the Header set.
4. Highlight (#3daee9) marks selection, focus and hover. A custom or wallpaper accent replaces it when the user sets one. White text on it is 2.49:1, under the contrast floor (`core/rules.md` → Floors): use a darker fill or dark text and say so in Build Notes.
5. All text Noto Sans 10 pt; Hack 10 pt for code; nothing under 8 pt. Headers with `Kirigami.Heading`, text with QQC2 `Label`, never raw `Text`.
6. Title Case for buttons, menu items, tabs, headings, window titles. Sentence case for checkbox, radio and combobox item labels, labels beside fields, tooltips, placeholders, subtitles, status text.
7. "…" (U+2026) only when the action always needs more input. Menu buttons show a down arrow, not "…".
8. Space with Units only: 4 inside a group, 6 between toolbar items, 8 between groups and at element edges, 0 at the edge of frameless views. Fixed sizes and window sizes are multiples of gridUnit.
9. Buttons, fields, frames, menus, tooltips and cards round at 5 px (`cornerRadius`); list and menu highlights 4.5; checkbox 4; slider and progress grooves 3; scrollbar handle 4; radio and slider handle circles. No larger radii.
10. Push buttons at least 80 px wide. 16 px icons in raised buttons and menu items, 22 px in flat and toolbar buttons.
11. One-line list rows: 22 px symbolic icon. Rows with subtitle: 32 px full-color icon. Selection is a 4.5 px rounded fill with a 1 px outline in the focus color.
12. Window frame is the Breeze decoration (Frame): app icon left, centered title, minimize, maximize, close right, circular fill on hover only, red close hover, no side borders, 1 px outline, rounded corners top and bottom, Large shadow.
13. Desktop placement: menubar between title bar and toolbar, toolbar above content, sidebar leading, context panel trailing, status bar below content. Phones: toolbar and tab bar below content, no status bar.
14. 5 or fewer destinations: `NavigationTabBar`. More: `GlobalDrawer`, pinned (`modal: false`) on wide windows, never wider than 80 % of the window. Linear flows: PageStack with breadcrumbs, 360 px columns, two columns from 720 px.
15. Hamburger (`application-menu`) only with about 15 items or fewer, else a menubar. No Quit or Minimize in a hamburger. Disable static menu items, don't hide them.
16. Status with InlineMessage, empty views with PlaceholderMessage, deletes followed by a passive notification with Undo. Destructive delete uses red `edit-delete`.
17. Animate only with Units durations; they follow the Animation speed slider. With animations off, every transition is instant or static.
18. Shortcuts are modifier + alphanumeric, never a bare function key.
19. Lines of text stay within the KDE measure in the scanner's MEASURE table (`MEASURE.maxChBy.kde`, `scripts/slop-scan.mjs --tables`); leave 50 % room for translated strings.
20. Dialog buttons in the KDE order: Help and Reset at the left, then right-aligned Yes, No, actions, OK, Apply, destructive, Cancel last. Let `QDialogButtonBox` or `standardButtons` place them.

## Foundations

On Plasma, take these through `Kirigami.Units` and `Kirigami.Theme`; never hard-code pixels, milliseconds or colors. Units: gridUnit, small / medium / largeSpacing, `cornerRadius` (KF 6.2+), `iconSizes`, durations.

### Type

Defaults; users override.

| role | font | size | weight | status · source |
|---|---|---|---|---|
| General, toolbar, menu, window title, taskbar | Noto Sans | 10 pt | Regular | ✓ plasma-integration kfontsettingsdata.cpp |
| Fixed width | Hack | 10 pt | Regular | ✓ kfontsettingsdata.cpp |
| Smallest readable | Noto Sans | 8 pt | Regular | ✓ kfontsettingsdata.cpp |
| Heading level 1 / 2 / 3 / 4 / 5+ | Noto Sans | × 1.35 / 1.20 / 1.15 / 1.10 / 1.0 (13.5 pt / 12 pt / 11.5 pt / 11 pt / 10 pt at 10) | DemiBold if Primary, else Normal | ✓ Kirigami Heading.qml |

Secondary headings render at opacity 0.75 ✓. Point sizes in brackets are arithmetic, not a published ramp. No published line height (Qt font metrics). Default Heading: level 1, type Normal ✓ Heading.qml.

### Spacing and grid

Kirigami Units ✓ units.cpp, HIG Layout: gridUnit 18 (fixed sizes, default and minimum window sizes) · smallSpacing 4 (title group to content, items within a group) · mediumSpacing 6 (between toolbar items) · largeSpacing 8 (between groups, edge padding of non-frameless elements).
- PageRow column 360 (gridUnit × 20); two columns when width ≥ 720 and depth ≥ 2 ✓ PageRow.qml.
- QtWidgets layout: top-level margin 10, child margin 6, spacing 6 ✓ breezemetrics.h.

Title to subtitle 0; frameless container edge padding 0 ✓ HIG Layout. On Plasma the Units plugin sets only durations: gridUnit 18, spacings 4 / 6 / 8 and cornerRadius 5 stay fixed whatever the font ✓ qqc2-desktop-style plasmadesktopunits.cpp.

### Radius

Values: rule 9. Sources ✓: `Units.cornerRadius` 5 (KF 6.2+) units.cpp; Breeze `Frame_FrameRadius` 5, checkbox 4, radio breezemetrics.h, breezehelper.cpp; highlight 4.5 = 5 − ½ px pen, with its 1 px focus outline, `renderFocusRect`; grooves and scrollbar handle breezehelper.cpp. Menu and tooltip frames are square without compositing (`renderMenuFrame`). QQC2 ToolTip, Menu and MenuItem highlight 5 ✓ qqc2-desktop-style. Window corners in Frame.

### Color

Roles (`Kirigami.Theme`): backgroundColor, textColor, highlightColor, hoverColor, focusColor, linkColor, positive / neutral / negative text and background. Color sets: View, Window, Button, Selection, Tooltip, Complementary, Header.

Exact Breeze Light / Dark values ✓ breeze colors/BreezeLight.colors, BreezeDark.colors: `platforms/kde.tokens.json` → `color`, for window, view, button, header, tooltip and complementary backgrounds with alternates, text, inactive text, highlight (focus and hover too), selected text, link, visited, negative, neutral, positive, and title bars active and inactive. Dark header inactive bg #202326. Read it only to draw a preview.

Selection-set text roles (both): `color.selectionSet` ✓. Accent: from scheme, from wallpaper, or custom; optional accent-colored title bars and headers ✓ Colors settings. Breeze ships three schemes: Breeze Classic, Breeze Light, Breeze Dark; no high-contrast scheme ✓ breeze colors/CMakeLists.txt.

### Materials

flat. Frames are 1 px outlines blended from text and background (`Blend_Value` 0.3) ✓ breezemetrics.h. Menus, tooltips, popups: shadow overlap 2 ✓ breezemetrics.h. Raised buttons get a small shadow; flat, pressed and checked do not ✓ breezehelper.cpp. Panel blur is a shell feature, not an app material ◌.

### Durations

Kirigami Units, ms ✓ units.cpp: veryShort 50 · short 100 · long 200 · veryLong 400 · humanMoment 2000 (a wait, never an animation) · toolTipDelay 700.

veryShort: hint of smoothness; short: hover and accent; long: screen-covering dialogs ✓. On Plasma only durations rescale, by the Animation speed slider (kdeglobals `AnimationDurationFactor`, default 1.0): long = round(200 × factor), at least 1; veryShort long / 4, short long / 2, veryLong long × 2. At Instant: long 1, short and veryShort 0. humanMoment and toolTipDelay do not scale ✓ qqc2-desktop-style plasmadesktopunits.cpp, animationspeedprovider.cpp.

## Control metrics
Breeze QStyle metrics, px at 1×, and Kirigami / qqc2-desktop-style QML. Heights come from font metrics plus these margins; a height marked "derived" is arithmetic from source, not rendered. Target: KDE publishes no minimum target size ✓ HIG Accessibility; the floor is the target row of `platforms/contract-desktop.md`.

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| Push button (one size) | min width 80; height text + 16 (◌ derived from source, not rendered: about 34 to 36 at 10 pt) | margin 6, item spacing 4, frame 2 | 5 | 16 | none published | ✓ breezemetrics.h, breezestyle.cpp `pushButtonSizeFromContents`, HIG Layout |
| Default button | same | 6 | 5 | 16 | none published | ✓ breezehelper.cpp `renderButtonFrame` (look below) |
| Tool / flat button | content + margins | margin 6, item spacing 4, menu indicator 12 | 5 | 22 | none published | ✓ breezemetrics.h, HIG Layout |
| Text field | font height + 14 (◌ derived from source, not rendered: about 32 to 34) | frame 6; QQC2 padding 6 | 5 | | | ✓ breezestyle.cpp `lineEditSizeFromContents`, qqc2 TextField.qml |
| Combobox | max(text, 20) + 12 (◌ derived from source, not rendered) | frame 6, item margin 3 | 5 | | | ✓ breezemetrics.h, `comboBoxSizeFromContents` |
| Checkbox | indicator 20×20, row min 20 | focus margin 2, item spacing 4 | 4 | | | ✓ breezemetrics.h, breezestyle.cpp |
| Radio | indicator 20×20 | focus margin 2, item spacing 4 | circle | | | ✓ breezemetrics.h, breezehelper.cpp |
| Switch (QQC2) | indicator 36×18; track 36×12 (3 px inset top and bottom); handle 18 circle | control padding 1, label spacing 4 | track 6 | | | ✓ qqc2 SwitchIndicator.qml, Switch.qml |
| Slider | groove 6, handle 20 circle, tick 8 | tick margin 2 | groove 3 | | | ✓ breezemetrics.h, breezehelper.cpp |
| Tab | min height 30 (static 34), min width 80 | margin 4 × 8, item spacing 8, active indicator 3 | | ◌ 16 | | ✓ breezemetrics.h |
| List row | QtWidgets: content; QQC2 ItemDelegate: content | highlight margin 2 left and right, 1 top and bottom (2 on the first row); QQC2 padding 10, spacing 6, bottom 4 except the last row | highlight 4.5, 1 px outline | 22, or 32 with subtitle | | ✓ HIG Layout, breezehelper.cpp, qqc2 ItemDelegate.qml |
| Menu | QQC2 min width 144 (gridUnit × 8) | | 5 (QtWidgets: square without compositing) | | | ✓ breezehelper.cpp `renderMenuFrame`, qqc2 Menu.qml |
| Menu item | font height + 8 | margin 4 × 4, highlight gap 4, text left 8, accelerator space 16; QQC2 padding 4 | highlight 4.5 (QQC2 5) | 16 | | ✓ breezemetrics.h, breezehelper.cpp, qqc2 MenuItem.qml, HIG Layout |
| Kirigami page header | 46 (40 + 6); Material style 64; standalone ToolBarPageHeader min 40 | 6 each side, items 6 apart | | 22 | | ✓ PageRowGlobalToolBarStyleGroup.qml, AbstractApplicationHeader.qml, HIG Layout |
| Sidebar / GlobalDrawer | content width, capped at 80 % of the window; no fixed width | edges 8 | | 22 | | ✓ GlobalDrawer.qml, HIG Layout |
| NavigationTabButton | 54 (gridUnit × 3) with icon over text; text beside icon: content + 8 | padding 4, spacing 4, insets 4 | highlight 5 | 22 (16 beside text) | | ✓ NavigationTabButton.qml, NavigationTabBar.qml |
| Chip | label + padding (no fixed height) | 4 each side (8 on a side with no icon or close button), spacing 4 | 5, 1 px border | 16 | | ✓ Chip.qml, DefaultChipBackground.qml |
| Card | content | 8 | 5, 1 px border | | | ✓ AbstractCard.qml, DefaultCardBackground.qml |
| InlineMessage | content | border margin + 4 | 5 inline, 0 as header or footer | | | ✓ InlineMessage.qml |
| Tooltip | delay 700 ms; QQC2 3 px above the anchor | frame 3; QQC2 padding 6 | 5 (QtWidgets: square without compositing) | | | ✓ breezemetrics.h, breezehelper.cpp, qqc2 ToolTip.qml, units.cpp |
| Progress bar | thickness 6, busy indicator 14 | item spacing 4 | 3 | | | ✓ breezemetrics.h, breezehelper.cpp |
| Dialog | Kirigami.Dialog: content, at most window − 8 each side; list dialogs 288 wide; PageRow dialog windows 900×540, min 360×270 | top-level margin 10 (QtWidgets) | Kirigami.Dialog 5 in window | | | ✓ breezemetrics.h, Dialog.qml, PageRow.qml |

Less common parts (spinbox, menubar, toolbar, overlay sheet, placeholder message, scrollbar, column header, splitter): `platforms/kde-parts.md`, only when drawn.

Default button look (active window, raised): fill = mix(button bg, highlight, 0.2), border = mix(highlight, frame, 0.5); hover and focus border = highlight; pressed fill = mix(button bg, highlight, 0.3). Flat default: highlight at 12.5 % ✓ breezehelper.cpp. Switch: handle on the Button set with a 1 px frame border, hover and focus border in the hover color; checked track border highlight and fill highlight at 50 % up to the handle; handle moves with shortDuration ✓. Chip: checked fill highlight 20 %, border 90 %; pressed 30 % / 70 % ✓. Card: shadow size 18, rgba(0,0,0,0.05), y-offset 2 ✓.

Segmented group: no checked metrics. Look up before drawing.

## Structure

`Kirigami.ApplicationWindow` with `pageStack` (PageRow: columns on wide windows, swipe on narrow) · GlobalDrawer for app-wide navigation and actions · ContextDrawer · `Kirigami.Page.actions` (toolbar or bottom actions by form factor) · ScrollablePage · FormLayout or Kirigami Addons FormCard for settings and About · Cards / CardsListView · InlineMessage · PlaceholderMessage for empty states · NavigationTabBar for 5 or fewer destinations (above content on desktop, below on phones), GlobalDrawer for more. QtWidgets apps: menubar plus toolbars via KXmlGui (users can hide the menubar; a hamburger menu is the fallback only with about 15 items or fewer).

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

## Accessibility settings

The user's color scheme (Breeze ships none for high contrast; a user can install one), font size, animation speed (Units durations follow it), Orca, keyboard navigation and shortcuts.

Review: the HIG accessibility procedure: system font at 14, keyboard only, pointer only, touch only, an unfamiliar color scheme, audio muted, Orca reads "label, type", animations off ✓. Its steps are the readiness table. Flathub's quality guidelines cover the store listing only (icon, name, screenshots, release notes) ✓, so they never judge the app.

## Motion

Inherit `pageStack` column push and swipe on narrow windows, drawers, `Kirigami.Dialog`, QQC2 controls under Breeze.

Tune only with Units durations (Foundations → Durations) in `Behavior` and `NumberAnimation`; they follow the Animation speed slider (Instant turns motion off). `humanMoment` is a wait, not an animation. API per relationship and tests: `platforms/kde-build.md` → Motion APIs.

## Icons and fonts
- Icons follow the user's icon theme through theme names; never bundle a replacement theme.
- Set: Breeze Icons (Breeze Dark variant on dark schemes), theme names via `Kirigami.Icon` ✓ breeze-icons README.
- Sizes: small 16, smallMedium 22, medium 32, large 48, huge 64, enormous 128 ✓ units.cpp. 16 and 22 symbolic (`-symbolic` suffix), 32 and up full color ✓ HIG Icons. Directional icons have `-rtl` variants ✓ HIG Layout.
- License: LGPL-3.0 (policy: LGPL-3.0-only OR LicenseRef-KDE-Accepted-LGPL) ✓ Breeze Icons page, kde-devel list.
- Where allowed: previews and web pages, with the credit "copyright KDE and licenced under the GNU LGPL version 3 or later" in the preview notes ✓.
- Webfont: KDE's official `https://cdn.kde.org/breeze-icons/icons.css` (Actions category), or Breeze SVGs ✓. No stand-in needed. Offline only: a monochrome 1.5 to 2 px stroke set ◌, labelled "stand-in for Breeze".
- Font stack: `"Noto Sans", sans-serif`; code `Hack, monospace`. Load by name only.

## Frame

The window chrome a preview draws: `platforms/kde.preview.md` → Frame. Load it only to draw or check a preview.

## Implementation

`platforms/kde-build.md` → Implementation, only when a native build is asked.

## Verification tools

`platforms/kde-build.md` → Verification tools (native build).

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** page title in the page row or breadcrumb, GlobalDrawer for app-wide navigation, ContextDrawer for local actions.
- **Signifiers:** Breeze button frames; hover highlight plus visible keyboard focus.
- **Dialog buttons:** the KDE order in rule 20. Qt sets the order per platform: always `QDialogButtonBox` or a Kirigami dialog's `standardButtons`, never hand-ordered. The same app shows the GNOME order on GNOME.
- **Destructive:** Kirigami.PromptDialog naming the object, destructive action styled as such; or act at once with a passive notification offering Undo.
- **Undo:** Ctrl+Z through the standard undo action; a passive notification with Undo for deletes.
- **Settings apply model:** explicit. System Settings modules use Apply, Reset, Defaults; app configuration dialogs use OK, Apply, Cancel.
- **Shortcuts:** KDE standard shortcuts, user-configurable in QtWidgets apps.
- **Feedback:** BusyIndicator, InlineMessage, passive notifications.

## Tells

Add to Avoid when not chosen.

- **Behavior** (every look): raw `Text{}` ignoring the system font.
- **Look** (where idiom is judged): hard-coded colors or pixel spacing instead of Theme and Units · GNOME-style header bar with no menu on a QtWidgets app · ignoring the user's color scheme · oversized radii · bundled fonts replacing the system font.
