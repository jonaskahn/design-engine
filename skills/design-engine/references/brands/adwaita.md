# GNOME Adwaita (GTK 4 / libadwaita)
Source: https://developer.gnome.org/hig/ , https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/
Verified as of: never — stored snapshot, last edited 2026-12-11; run the lock-in procedure (`design-references.md`) before relying on values
Platform profile: `platforms/gnome-adwaita.md` — for native GNOME it takes precedence over this file.
Verify at lock-in: libadwaita version (1.9 with GNOME 50) and accent palette.
Character: Plain, calm, and adaptive. Header bars instead of menubars, boxed lists, generous spacing, one suggested action per view; the same app scales from phone to desktop.
Poor fit for: dense pro tools that need full menubars, flashy marketing, KDE-first apps
Palette roles: system accent by default — blue #3584e4, teal #2190a4, green #3a944a, yellow #c88800, orange #ed5b00, red #e62d42, pink #d56199, purple #9141ac, slate #6f8396; CSS variables `--accent-bg-color`, `--accent-fg-color`, `--accent-color`, plus window/view/card/headerbar background variables; dark and high-contrast via media queries
Typography: Adwaita Sans and Adwaita Mono (open, since GNOME 48); style classes `.title-1`…`.title-4`, `.heading`, `.body`, `.caption`; document text 12 pt, monospace 11 pt; header capitalization for titles, sentence case elsewhere
Shape & space: rounded cards and boxed lists, pill and circular button classes, 6px toolbar spacing, adaptive breakpoints
Motion: restrained; honors the system reduced-motion preference (libadwaita 1.9)
Signature moves: AdwHeaderBar with primary menu, boxed-list preferences, AdwStatusPage empty states, toasts, AdwNavigationSplitView collapsing to a stack, AdwSidebar, bottom-sheet dialogs on narrow windows
Licensing: Adwaita fonts and icons are open; GNOME trademarks apply to the name and logo.
Slop overlap: rounded cards (legitimate as `.card` / boxed lists; hand-made bordered cards are a tell)
