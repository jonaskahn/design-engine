# GNOME default look — sources and open items

Maintainer notes for `skills/design-engine/extras/platforms/gnome/look.md` and `extras/platforms/gnome/tokens.json`. Verified as of 2026-12-15. Refresh the rows these sources back when you re-check, then bump the date in both files.

## Sources
- HIG: https://developer.gnome.org/hig/
- HIG adaptive: https://developer.gnome.org/hig/guidelines/adaptive.html
- HIG UI icons: https://developer.gnome.org/hig/guidelines/ui-icons.html
- HIG header bars: https://developer.gnome.org/hig/patterns/containers/header-bars.html
- libadwaita docs: https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/
- libadwaita CSS variables: https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/css-variables.html
- libadwaita adaptive layouts: https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/adaptive-layouts.html
- libadwaita stylesheet 1.10: https://gitlab.gnome.org/GNOME/libadwaita/-/tree/libadwaita-1-10/src/stylesheet
- GNOME 51 developers: https://release.gnome.org/51/developers/
- wm schema: https://gitlab.gnome.org/GNOME/gsettings-desktop-schemas/-/raw/master/schemas/org.gnome.desktop.wm.preferences.gschema.xml.in
- Icon theme license: https://gitlab.gnome.org/GNOME/adwaita-icon-theme/-/raw/master/COPYING
- libadwaita source 1.10 (AdwClamp, `_colors.scss`, `_lists.scss`, NEWS): https://github.com/GNOME/libadwaita/tree/libadwaita-1-10/src
- GtkSwitch measure: https://github.com/GNOME/gtk/blob/main/gtk/gtkswitch.c
- Adwaita fonts license: https://raw.githubusercontent.com/GNOME/adwaita-fonts/main/LICENSE
- Inter license: https://raw.githubusercontent.com/rsms/inter/master/LICENSE.txt

## Open items
- Rendered GtkSwitch and boxed-list row sizes: derived from source only. Confirm in GTK Inspector.
- Open: pt-to-px (11pt ≈ 14.67px assumes 96 dpi at scale 1); Icon Development Kit COPYING.md text (only GitLab's detection read).
- Open: AdwAlertDialog left-to-right response order; the source docs only say buttons stack vertically at medium sizes.
- Recheck libadwaita 1.11 (GNOME 52) after 52.alpha on 2027-01-09.
