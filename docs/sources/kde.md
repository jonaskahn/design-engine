# KDE Plasma default look — sources and open items

Maintainer notes for `skills/design-engine/extras/platforms/kde/look.md` and `extras/platforms/kde/tokens.json`. Verified as of 2026-12-15. Refresh the rows these sources back when you re-check, then bump the date in both files.

## Sources
- KDE HIG: https://develop.kde.org/hig/
- Kirigami tutorial: https://develop.kde.org/docs/getting-started/kirigami/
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

## Open items
- Union may become the default for Qt Quick in 6.9: nothing announced; check the 6.9 beta notes (2027-01-19).
- Ocean: no ship target or values published.
- Rendered push button, text field and combobox heights: only derived from source (no Qt runtime here). Measure on Plasma 6.8 at 10 pt.
- Decoration 'M' box height, so the title bar and caption button pixels: derived only. Measure a Plasma 6.8 screenshot.
- Segmented group metrics.
- Panel blur: a shell feature, not checked.
- Plasma 6.4 and 6.6 notes not read (kde.org refused by the proxy this run).
