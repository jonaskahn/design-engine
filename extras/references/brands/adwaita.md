# GNOME Adwaita (GTK 4 / libadwaita)
Source: https://developer.gnome.org/hig/ (principles, header bars, menus, buttons, boxed lists) , https://github.com/GNOME/libadwaita (docs and stylesheet) , https://release.gnome.org/51/developers/ , https://github.com/GNOME/adwaita-fonts , https://github.com/GNOME/adwaita-icon-theme , https://foundation.gnome.org/legal-and-trademarks/
Verified as of: 2026-12-31
Verify at lock-in: libadwaita version (1.10 with GNOME 51, `extras/platforms/gnome/look.md`) and accent palette.
Character: Plain, calm, and adaptive. Header bars with a primary menu, boxed lists, generous spacing, one suggested or destructive button per view; the same app scales from phone to desktop.
Poor fit for: dense pro tools that need full menubars, flashy marketing, KDE-first apps
Numbers: `extras/platforms/gnome/look.md`.
Brand layer: plain calm surfaces, boxed lists, one suggested action per view; Adwaita Sans (from Inter) and Adwaita Mono (from Iosevka), both SIL OFL 1.1.
Signature moves: AdwHeaderBar with primary menu at the end, boxed-list preferences, AdwStatusPage empty states, toasts, AdwNavigationSplitView collapsing to a stack, AdwSidebar, bottom-sheet dialogs on narrow windows
Licensing: Adwaita fonts are SIL OFL 1.1; adwaita-icon-theme is LGPLv3 or CC BY-SA 3.0 US, credit "GNOME Project" (`extras/platforms/gnome/look.md`); GNOME, GTK and the foot logo are registered trademarks.
Slop overlap: rounded cards (legitimate as `.card` / boxed lists; hand-made bordered cards are a tell)
