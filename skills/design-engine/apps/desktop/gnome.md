# GNOME — GTK 4 / libadwaita

Verified as of: 2026-12-14. Current: GNOME 51 (2026-09-16) with libadwaita 1.10.0 and GTK 4.23. GNOME 50 / libadwaita 1.9 is oldstable. libadwaita `main` is 1.11.alpha; GNOME 52 is due 2027-03-17 (alpha 2027-01-09).
Sources: https://developer.gnome.org/hig/ · https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/ · https://release.gnome.org/51/developers/

Sizes, radii, type and frames: `design/gnome.md`.

## Default

libadwaita widgets, header bar, system accent, Adwaita Sans, adaptive layouts. Brand belongs in the app icon, illustration, content and, optionally, a fixed accent override.

Deviate (custom CSS, a brand accent) only through libadwaita's CSS variables, so dark and high contrast still work. A GNOME-first app won't look native on KDE: say so if KDE users matter.

## Recent changes

- **1.8 (GNOME 49):** AdwShortcutsDialog / AdwShortcutLabel, CSS media queries, `.document` style class, optimized window and dialog shadows (NEWS wording; values in `design/gnome.md`).
- **1.9 (GNOME 50):** AdwSidebar (sections, tooltips, context menus, drop targets) and AdwViewSwitcherSidebar (replaces GtkStackSidebar); most widgets honor the system reduced-motion preference; autoloaded `style-dark.css` / `style-hc.css` / `style-hc-dark.css` deprecated: use `style.css` with media queries.
- **1.10 (GNOME 51):** AdwCssClassBinding; `:prefix` / `:suffix` on AdwSidebar and AdwViewSwitcherSidebar; AdwOverlaySplitView's overlay sidebar gets its own style class; AdwEnumListModel deprecated (use GtkEnumList); AdwSpinnerPaintable supports icon weight.
- **GTK 4.23 (GNOME 51):** GtkSvg renders all SVG icons, GtkSpinner is an animated SVG; GtkSpinner, GtkStack and GtkRevealer respect reduced motion; CSS `font-width`; the stylesheet sets `-gtk-icon-weight`.
- **GNOME 48:** Adwaita Sans (custom Inter) and Adwaita Mono (custom Iosevka) became the system fonts; buttons and entries slightly more rounded. That they replaced Cantarell and Source Code Pro is `[knowledge]`.

## Tokens

- **Accent:** follows the system by default (nine accents, values in `design/gnome.md`). Use `--accent-bg-color`, `--accent-fg-color`, `--accent-color` (standalone text or icon variant). Override: `:root { --accent-bg-color: var(--accent-green); }`.
- **Fonts:** Adwaita Sans (UI), Adwaita Mono, through `--document-font-family` and `--monospace-font-family`.
- **Style classes:** `.suggested-action`, `.destructive-action`, `.flat`, `.raised`, `.pill`, `.circular`, `.title-1`…`.title-4`, `.heading`, `.body`, `.caption`, `.caption-heading`, `.document`, `.monospace`, `.numeric`, `.dimmed`, `.boxed-list`, `.boxed-list-separate`, `.card`, `.activatable`, `.frame`, `.property`, `.navigation-sidebar`, `.toolbar`, `.spacer`, `.osd`, `.linked`, `.inline`, `.round` (toggle group), `.compact` (status page), `.selection-mode`, `.icon-dropshadow` / `.lowres-icon`, `.accent` / `.success` / `.warning` / `.error`.
- **Copy:** header capitalization for titles and header buttons, sentence case elsewhere.

## Structure

AdwApplicationWindow + AdwToolbarView + AdwHeaderBar (no menubar: a primary menu plus header actions). Window controls: close only, at the trailing end (`appmenu:close`); never draw minimize or maximize by default. AdwToggleGroup for segmented choices, AdwInlineViewSwitcher for view switching inside content. AdwViewSwitcher / AdwViewSwitcherBar for 3–5 top-level views, AdwSidebar for more. AdwPreferencesDialog with boxed lists for settings. AdwStatusPage for empty states. AdwTabView / AdwTabOverview for documents. AdwToastOverlay for transient feedback; AdwAlertDialog for confirmation. AdwAboutDialog.

**Adaptive:** AdwBreakpoint restructures by available size; AdwNavigationSplitView collapses into AdwNavigationView; AdwOverlaySplitView turns the sidebar into an overlay; AdwBottomSheet; AdwMultiLayoutView; AdwDialog becomes a bottom sheet when narrow. Target phone sizes as well as desktop sizes; express breakpoints in sp so they follow text size (minimums and breakpoints in `design/gnome.md`).

**Header bar:** start = main actions (new, add, open, back); centre = title or view switcher; end = menus. Few controls, flat, each with a tooltip. No label-only, suggested or linked buttons in the main header bar; group with `.spacer` separators, not `.linked`. Leave blank space for dragging.

## Accessibility settings

High contrast, large text, reduced motion, system dark style, Orca, keyboard navigation and mnemonics, the user's accent.

## Motion

Inherit `AdwNavigationView` push and pop with swipe, `AdwNavigationSplitView` collapse, `AdwDialog` (bottom sheet when narrow), `AdwToast`, `AdwTabOverview`, `AdwCarousel`, `AdwBottomSheet`.

| relationship | API |
|---|---|
| hierarchy | `AdwNavigationView` (swipe-back) |
| peers | `AdwViewStack` (crossfade only with `enable-transitions`) |
| sequence | `AdwCarousel` |
| temporary task | `AdwDialog` |
| anchored transient | `GtkPopover` |
| in-place change | `AdwTimedAnimation` |
| list change | `GtkListView` model changes |
| content arrival | `AdwSpinner` → content |
| gesture | `AdwSwipeTracker` + `AdwSpringAnimation` |

- Tune with `AdwTimedAnimation` (duration + `AdwEasing` such as `ADW_EASE_OUT_CUBIC`) for system-triggered changes; `AdwSpringAnimation` with `AdwSpringParams` (damping ratio, mass, stiffness; `clamp` forbids overshoot) for gestures.
- Switch: Settings › Accessibility › Reduce Animation (`gtk-enable-animations`). Adwaita animations skip themselves; libadwaita 1.9 widgets honor reduced motion.
- Test: the switch on, and GTK Inspector.

## Icons

Adwaita symbolic icons (`*-symbolic`), recolored by the theme. App-specific symbolics drawn in the same style; copy glyphs from the Icon Development Kit and browse them with the Icon Library app. Full-colour icons only for the app icon and large content items. Sizes and licenses: `design/gnome.md`.

## Implementation

C · Rust (gtk4-rs, libadwaita-rs, Relm4) · Python (PyGObject) · Vala · JavaScript (GJS) · Go (gotk4) · Blueprint for UI definitions. Flutter libadwaita packages and web imitations are look-alikes only.

## Verification tools

Accerciser (AT-SPI tree), Orca smoke test, GTK Inspector (Ctrl+Shift+D) for CSS and widget tree, screenshots in light / dark / high contrast × narrow / wide.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** header bar title or view switcher, sidebar for many sections, back button from AdwNavigationView.
- **Signifiers:** flat buttons only in header bars and toolbars; buttons in content keep their frame.
- **Dialog buttons** (not re-verified 2026-12-14): AdwAlertDialog puts the affirmative trailing (Cancel, then the action). Destructive responses use the destructive appearance; the safe response is default and close response.
- **Destructive:** prefer acting at once with an AdwToast Undo; an alert naming the object for anything irreversible.
- **Undo:** AdwToast with "Undo" for deletes; Ctrl+Z in editors.
- **Settings apply model:** AdwPreferencesDialog applies instantly. No OK or Apply.
- **Shortcuts:** GNOME standard shortcuts, listed in AdwShortcutsDialog, opened with Ctrl+? (not re-verified 2026-12-14).
- **Feedback:** AdwSpinner, toasts, progress in the header bar.

## Tells

Add to Avoid when not chosen: a menubar · hard-coded colors instead of accent variables · custom CSS breaking dark or high contrast · more than one suggested-action per view · title case everywhere · hand-made 1 px bordered cards instead of `.card` or boxed lists · fixed-width windows that don't adapt · GtkStackSidebar in new code · bundled fonts replacing Adwaita Sans · minimize and maximize buttons in the default chrome · a row of linked buttons instead of AdwToggleGroup · round window corners when maximized or tiled · deprecated classes: `.flat` on header bars (1.4, use AdwToolbarView), `.dim-label` (1.7, use `.dimmed`), `.opaque` (1.6), `.large-title` (1.2), `.content`, `.sidebar`, `.app-notification` · AdwEnumListModel in new code (1.10, use GtkEnumList).
