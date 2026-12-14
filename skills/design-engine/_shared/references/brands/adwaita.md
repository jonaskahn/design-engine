# GNOME Adwaita (GTK 4 / libadwaita)
Source: https://developer.gnome.org/hig/ , https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/
Verified as of: never — stored snapshot, last edited 2026-12-11; run the lock-in procedure (`_shared/references/index.md` → Lock-in) before relying on values
Verify at lock-in: libadwaita version (1.10 with GNOME 51, `design/gnome.md`) and accent palette.
Character: Plain, calm, and adaptive. Header bars instead of menubars, boxed lists, generous spacing, one suggested action per view; the same app scales from phone to desktop.
Poor fit for: dense pro tools that need full menubars, flashy marketing, KDE-first apps
Profile: `apps/desktop/gnome.md` holds accents, variables, style classes and structure, and wins on GNOME.
Brand layer: plain calm surfaces, boxed lists, one suggested action per view; Adwaita Sans and Mono (SIL OFL 1.1).
Signature moves: AdwHeaderBar with primary menu, boxed-list preferences, AdwStatusPage empty states, toasts, AdwNavigationSplitView collapsing to a stack, AdwSidebar, bottom-sheet dialogs on narrow windows
Licensing: Adwaita fonts are SIL OFL 1.1; adwaita-icon-theme is LGPLv3 or CC BY-SA 3.0 US, credit "GNOME Project" (`design/gnome.md`); GNOME trademarks apply to the name and logo.
Slop overlap: rounded cards (legitimate as `.card` / boxed lists; hand-made bordered cards are a tell)
