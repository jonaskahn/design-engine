# KDE — Plasma 6 / Qt 6 / Kirigami

Verified as of: 2026-12-14. Current: Plasma 6.8 (6.8.4 on 2026-12-01); 6.9 due 2027-02-23. Breeze is the default style. Union (CSS-driven style engine for QtWidgets and QtQuick) is beta since 6.8, off by default, picked as "Breeze (Union)" under System Settings › Colors & Themes › Application Style; with Breeze it should look the same. Ocean is the VDG's public, in-progress design system built on Union, with no ship date or published values: don't target it.
Sources: https://develop.kde.org/hig/ · https://develop.kde.org/docs/getting-started/kirigami/ · https://kde.org/announcements/plasma/6/6.8.0/

Sizes, radii, type and frames: `design/kde.md`.

## Default

Kirigami (QtQuick) for new apps, or QtWidgets with KXmlGui for document-heavy tools. Breeze style. Colors from the user's scheme via `Kirigami.Theme`. Spacing from `Kirigami.Units`. Brand in the icon, content and illustration.

Deviate (custom colors or style) only through Theme roles and Units, so color schemes and font scaling keep working. A KDE-first app won't look native on GNOME: say so if that matters.

## Tokens

- **Units** (`Kirigami.Units`; on Plasma sizes stay fixed and only durations follow the animation-speed setting): gridUnit, small/medium/largeSpacing, `cornerRadius` (KF 6.2+), `iconSizes`, durations. Never hard-code pixels or milliseconds. Values: `design/kde.md`.
- **Color roles** (`Kirigami.Theme`): backgroundColor, textColor, highlightColor, hoverColor, focusColor, linkColor, positive/neutral/negative text and background; color sets View, Window, Button, Selection, Tooltip, Complementary, Header. Breeze Light and Dark values: `design/kde.md`.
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

Breeze through theme icon names (`Kirigami.Icon`). Follow the user's icon theme. Never bundle a replacement theme. License (LGPL-3) and preview webfont: `design/kde.md`.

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
