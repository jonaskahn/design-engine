# KDE profile — Plasma 6 / Qt 6 / Kirigami

Verified as of: 2026-12-11 · Current: Plasma 6.8.x (6.8.4 on 2026-12-01). Union (CSS-driven style engine for QtWidgets and QtQuick) is opt-in since Plasma 6.7 (Settings › Colours & Themes › Application Style › Union); Breeze remains the default. "Ocean" design-system work is unannounced — don't target it.
Official sources: https://develop.kde.org/hig/ · https://develop.kde.org/docs/getting-started/kirigami/ · https://api.kde.org/kirigami-platform-units.html

Breeze hex values and some sizes below come from unofficial mirrors and diffs — re-verify on develop.kde.org.

## Default and when to deviate

Default: Kirigami (QtQuick) for new apps, or QtWidgets with KXmlGui for document-heavy tools; Breeze style; colors from the user's color scheme via `Kirigami.Theme`; spacing from `Kirigami.Units`. Brand belongs in the icon, content, and illustration.

Deviate (custom colors, a custom style) only through Theme roles and Units so color schemes and font scaling keep working. A KDE-first app will not look native on GNOME — say so if that matters.

## Tokens

- **Units (scale with the font):** `gridUnit` = font height (18 px at Noto Sans 10) · `smallSpacing` 4 · `mediumSpacing` 6 · `largeSpacing` 8 · `cornerRadius` (KF 6.2+) · `iconSizes` set · durations `veryShortDuration` / `shortDuration` / `longDuration` / `veryLongDuration` (they follow the animation-speed setting; see `motion.md` → KDE). Never hard-code pixels or milliseconds.
- **Color roles (Kirigami.Theme):** backgroundColor, textColor, highlightColor, hoverColor, focusColor, linkColor, positive/neutral/negative text and background colors; color sets View, Window, Button, Selection, Tooltip, Complementary, Header.
- **Type:** system font (Noto Sans 10 pt default), Hack for monospace — use Kirigami/QQC2 labels and `Kirigami.Heading`, never raw `Text{}`.
- **Breeze Light reference (unofficial):** text #232629 · background #eff0f1 · highlight #3daee9 · negative #da4453 · neutral #f67400 · positive #27ae60.

## Structure

`Kirigami.ApplicationWindow` with `pageStack` (PageRow: multiple columns on wide windows, swipe on narrow) · GlobalDrawer for app-wide navigation and actions · ContextDrawer · `Kirigami.Page.actions` (rendered as toolbar or bottom actions by form factor) · ScrollablePage · FormLayout or Kirigami Addons FormCard for settings and About · Cards / CardsListView · InlineMessage · PlaceholderMessage for empty states · NavigationTabBar on mobile. QtWidgets apps: menubar plus toolbars via KXmlGui (users can hide the menubar; a hamburger menu is the fallback).

## Accessibility settings to honor

The user's color scheme (including high-contrast schemes), font size, animation speed (Units durations follow it), Orca, keyboard navigation and shortcuts.

## Implementation

- **C++:** Qt 6 + KDE Frameworks, first-class.
- **Python:** PySide6 or PyQt6 with `QT_QUICK_CONTROLS_STYLE=org.kde.desktop`; Kirigami and PySide must be built against the same Qt.
- **Rust:** cxx-qt 0.8.x + cxx-kde-frameworks (official KDE tutorial).
- **Slint / Flutter / web:** imitation only.

## Verification tools

Accerciser (AT-SPI), Orca, GammaRay for QtQuick inspection, screenshots across Breeze Light / Breeze Dark / a high-contrast scheme × font size × narrow/wide.

## UX conventions

Defaults to verify, not constants: refresh them with this profile's `Verified as of` date. Rule IDs are in `ux-principles.md`.

- **Wayfinding:** page title in the page row or breadcrumb, GlobalDrawer for app-wide navigation, ContextDrawer for local actions.
- **Signifiers:** Breeze button frames; hover highlight plus visible keyboard focus.
- **Dialog buttons:** the affirmative comes first: OK, Apply, Cancel. Qt sets this per platform layout, so always use `QDialogButtonBox` or a Kirigami dialog's `standardButtons`, never hand-ordered buttons; the same app shows the GNOME order on GNOME.
- **Destructive:** Kirigami.PromptDialog naming the object, with the destructive action styled as such; or act at once with a passive notification offering Undo.
- **Undo and recovery:** Ctrl+Z through the standard undo action; a passive notification with an Undo action for deletes.
- **Settings apply model:** explicit. System Settings modules use Apply, Reset, and Defaults; app configuration dialogs use OK, Apply, and Cancel.
- **Shortcuts:** KDE standard shortcuts, user-configurable through the shortcuts dialog in QtWidgets apps.
- **Feedback:** BusyIndicator, InlineMessage, passive notifications.

## Platform tells (add to Avoid when not chosen)

Hard-coded colors or pixel spacing instead of Theme/Units · raw `Text{}` ignoring the system font · GNOME-style header bar with no menu on a QtWidgets app · ignoring the user's color scheme · oversized radii · bundled fonts replacing the system font.
