# KDE Breeze / Kirigami (Plasma 6, Qt 6)
Source: https://develop.kde.org/hig/ (layout and navigation, simple by default) , https://develop.kde.org/docs/getting-started/kirigami/ , https://kde.org/announcements/plasma/6/6.8.0/ , https://github.com/KDE/breeze , https://github.com/KDE/kirigami , https://github.com/KDE/breeze-icons , https://kde.org/stuff/clipart/
Verified as of: 2026-12-31
Verify at lock-in: Plasma version (6.8 current) and whether the Union style engine (beta in 6.8, off by default) is targeted.
Character: Practical, configurable, and convergent. Respects the user's color scheme and font; menus and toolbars for power users; Kirigami pages that become columns on wide windows.
Poor fit for: strongly branded consumer shells, GNOME-first apps
Numbers: `extras/platforms/kde/look.md`.
Brand layer: respect the user color scheme (`Kirigami.Theme`) and font (Noto Sans by default); spacing and durations from `Kirigami.Units`; configurable, convergent pages.
Signature moves: PageRow columns, GlobalDrawer, toolbar above the content on desktop and below it on phones, FormCard settings, InlineMessage, PlaceholderMessage, KXmlGui menus and toolbars on QtWidgets apps
Licensing: Breeze icons are LGPLv3 or later, Noto fonts SIL OFL 1.1; KDE and its logo are registered trademarks of KDE e.V.
Slop overlap: none specific; hard-coded colors that ignore the color scheme are the main tell
