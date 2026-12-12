# KDE Breeze / Kirigami (Plasma 6, Qt 6)
Source: https://develop.kde.org/hig/ , https://develop.kde.org/docs/getting-started/kirigami/ , https://api.kde.org/kirigami-platform-units.html
Verified as of: never — stored snapshot, last edited 2026-12-11; run the lock-in procedure (`design-references.md`) before relying on values
Platform profile: `platforms/kde-kirigami.md` — for native KDE it takes precedence over this file.
Verify at lock-in: Plasma version (6.8 current) and whether the Union style engine (opt-in since 6.7) is targeted.
Character: Practical, configurable, and convergent. Respects the user's color scheme and font; menus and toolbars for power users; Kirigami pages that become columns on wide windows.
Poor fit for: strongly branded consumer shells, GNOME-first apps
Palette roles: from the user's color scheme via Kirigami.Theme (backgroundColor, textColor, highlightColor, hoverColor, focusColor, linkColor, positive/neutral/negative). Breeze Light reference, unofficial: text #232629, background #eff0f1, highlight #3daee9, negative #da4453, neutral #f67400, positive #27ae60
Typography: system font (Noto Sans 10 pt default, open), Hack for monospace; Kirigami.Heading levels
Shape & space: Kirigami.Units — gridUnit = font height (18px at default), spacing 4 / 6 / 8, `cornerRadius` (KF 6.2+); everything scales with font size
Motion: Units durations that follow the user's animation-speed setting
Signature moves: PageRow columns, GlobalDrawer, page actions that move between toolbar and bottom bar by form factor, FormCard settings, InlineMessage, PlaceholderMessage, KXmlGui menus and toolbars on QtWidgets apps
Licensing: Breeze icons and Noto fonts are open; KDE trademarks apply to the name and logo.
Slop overlap: none specific; hard-coded colors that ignore the color scheme are the main tell
