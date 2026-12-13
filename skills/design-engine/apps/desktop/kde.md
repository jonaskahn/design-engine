# KDE — Plasma 6 / Qt 6 / Kirigami

Verified as of: 2026-12-11. Current: Plasma 6.8.x (6.8.4 on 2026-12-01). Union (CSS-driven style engine for QtWidgets and QtQuick) is opt-in since Plasma 6.7 (Settings › Colours & Themes › Application Style › Union); Breeze stays default. "Ocean" design-system work is unannounced: don't target it.
Sources: https://develop.kde.org/hig/ · https://develop.kde.org/docs/getting-started/kirigami/ · https://api.kde.org/kirigami-platform-units.html

Breeze hex values and some sizes come from unofficial mirrors: re-verify on develop.kde.org.

## Default

Kirigami (QtQuick) for new apps, or QtWidgets with KXmlGui for document-heavy tools. Breeze style. Colors from the user's scheme via `Kirigami.Theme`. Spacing from `Kirigami.Units`. Brand in the icon, content and illustration.

Deviate (custom colors or style) only through Theme roles and Units, so color schemes and font scaling keep working. A KDE-first app won't look native on GNOME: say so if that matters.

## Tokens

- **Units** (scale with the font): `gridUnit` = font height (18 px at Noto Sans 10) · `smallSpacing` 4 · `mediumSpacing` 6 · `largeSpacing` 8 · `cornerRadius` (KF 6.2+) · `iconSizes` set. Never hard-code pixels or milliseconds.
- **Color roles** (Kirigami.Theme): backgroundColor, textColor, highlightColor, hoverColor, focusColor, linkColor, positive/neutral/negative text and background; color sets View, Window, Button, Selection, Tooltip, Complementary, Header.
- **Type:** system font (Noto Sans 10 pt default), Hack for monospace. Kirigami/QQC2 labels and `Kirigami.Heading`, never raw `Text{}`.
- **Breeze Light reference** (unofficial): text #232629 · background #eff0f1 · highlight #3daee9 · negative #da4453 · neutral #f67400 · positive #27ae60.

## Structure

`Kirigami.ApplicationWindow` with `pageStack` (PageRow: columns on wide windows, swipe on narrow) · GlobalDrawer for app-wide navigation and actions · ContextDrawer · `Kirigami.Page.actions` (toolbar or bottom actions by form factor) · ScrollablePage · FormLayout or Kirigami Addons FormCard for settings and About · Cards / CardsListView · InlineMessage · PlaceholderMessage for empty states · NavigationTabBar on mobile. QtWidgets apps: menubar plus toolbars via KXmlGui (users can hide the menubar; a hamburger menu is the fallback).

## Accessibility settings

The user's color scheme (high-contrast schemes included), font size, animation speed (Units durations follow it), Orca, keyboard navigation and shortcuts.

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

Breeze through theme icon names (`Kirigami.Icon`). Follow the user's icon theme. Never bundle a replacement theme.

## Implementation

- **C++:** Qt 6 + KDE Frameworks, first-class.
- **Python:** PySide6 or PyQt6 with `QT_QUICK_CONTROLS_STYLE=org.kde.desktop`; Kirigami and PySide built against the same Qt.
- **Rust:** cxx-qt 0.8.x + cxx-kde-frameworks (official KDE tutorial).
- **Slint / Flutter / web:** imitation only.

## Verification tools

Accerciser (AT-SPI), Orca, GammaRay for QtQuick, screenshots across Breeze Light / Breeze Dark / a high-contrast scheme × font size × narrow/wide.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** page title in the page row or breadcrumb, GlobalDrawer for app-wide navigation, ContextDrawer for local actions.
- **Signifiers:** Breeze button frames; hover highlight plus visible keyboard focus.
- **Dialog buttons:** affirmative first: OK, Apply, Cancel. Qt sets this per platform: always `QDialogButtonBox` or a Kirigami dialog's `standardButtons`, never hand-ordered. The same app shows the GNOME order on GNOME.
- **Destructive:** Kirigami.PromptDialog naming the object, destructive action styled as such; or act at once with a passive notification offering Undo.
- **Undo:** Ctrl+Z through the standard undo action; a passive notification with Undo for deletes.
- **Settings apply model:** explicit. System Settings modules use Apply, Reset, Defaults; app configuration dialogs use OK, Apply, Cancel.
- **Shortcuts:** KDE standard shortcuts, user-configurable in QtWidgets apps.
- **Feedback:** BusyIndicator, InlineMessage, passive notifications.

## Tells

Add to Avoid when not chosen: hard-coded colors or pixel spacing instead of Theme and Units · raw `Text{}` ignoring the system font · GNOME-style header bar with no menu on a QtWidgets app · ignoring the user's color scheme · oversized radii · bundled fonts replacing the system font.
