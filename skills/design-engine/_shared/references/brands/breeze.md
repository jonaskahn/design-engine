# KDE Breeze / Kirigami (Plasma 6, Qt 6)
Source: https://develop.kde.org/hig/ , https://develop.kde.org/docs/getting-started/kirigami/ , https://api.kde.org/kirigami-platform-units.html
Verified as of: never — stored snapshot, last edited 2026-12-11; run the lock-in procedure (`_shared/references/index.md` → Lock-in) before relying on values
Verify at lock-in: Plasma version (6.8 current) and whether the Union style engine (opt-in since 6.7) is targeted.
Character: Practical, configurable, and convergent. Respects the user's color scheme and font; menus and toolbars for power users; Kirigami pages that become columns on wide windows.
Poor fit for: strongly branded consumer shells, GNOME-first apps
Profile: `apps/desktop/kde.md` holds Theme roles, Units, structure and the Breeze reference colors, and wins on KDE.
Brand layer: respect the user color scheme and font; configurable, convergent pages.
Signature moves: PageRow columns, GlobalDrawer, page actions that move between toolbar and bottom bar by form factor, FormCard settings, InlineMessage, PlaceholderMessage, KXmlGui menus and toolbars on QtWidgets apps
Licensing: Breeze icons and Noto fonts are open; KDE trademarks apply to the name and logo.
Slop overlap: none specific; hard-coded colors that ignore the color scheme are the main tell
