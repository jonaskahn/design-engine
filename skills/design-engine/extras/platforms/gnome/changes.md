# GNOME — recent changes

libadwaita and GTK release notes behind `extras/platforms/gnome/look.md`. Load only to refresh that file, check a fact against a release, or when the user asks what changed. Rules, metrics and status marks: `extras/platforms/gnome/look.md`.

## Recent changes

- **1.8 (GNOME 49):** AdwShortcutsDialog / AdwShortcutLabel, CSS media queries, `.document` style class, optimized window and dialog shadows (NEWS wording; values in `extras/platforms/gnome/frame.md` → Frame).
- **1.9 (GNOME 50):** AdwSidebar (sections, tooltips, context menus, drop targets) and AdwViewSwitcherSidebar (replaces GtkStackSidebar); most widgets honor the system reduced-motion preference; autoloaded `style-dark.css` / `style-hc.css` / `style-hc-dark.css` deprecated: use `style.css` with media queries.
- **1.10 (GNOME 51):** AdwCssClassBinding; `:prefix` / `:suffix` on AdwSidebar and AdwViewSwitcherSidebar; AdwOverlaySplitView's overlay sidebar gets its own style class; AdwEnumListModel deprecated (use GtkEnumList); AdwSpinnerPaintable supports icon weight.
- **GTK 4.23 (GNOME 51):** GtkSvg renders all SVG icons, GtkSpinner is an animated SVG; GtkSpinner, GtkStack and GtkRevealer respect reduced motion; CSS `font-width`; the stylesheet sets `-gtk-icon-weight`.
- **GNOME 48:** Adwaita Sans (custom Inter) and Adwaita Mono (custom Iosevka) became the system fonts; buttons and entries slightly more rounded. That they replaced Cantarell and Source Code Pro is ◌.
