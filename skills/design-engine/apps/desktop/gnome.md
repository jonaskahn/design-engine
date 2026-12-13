# GNOME — GTK 4 / libadwaita

Verified as of: 2026-12-11. Current: GNOME 50 with libadwaita 1.9 (main branch at 1.11 alpha). GNOME 49 shipped libadwaita 1.8.
Sources: https://developer.gnome.org/hig/ · https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/ · https://release.gnome.org/50/developers/

## Default

libadwaita widgets, header bar, system accent, Adwaita Sans, adaptive layouts. Brand belongs in the app icon, illustration, content and, optionally, a fixed accent override.

Deviate (custom CSS, a brand accent) only through libadwaita's CSS variables, so dark and high contrast still work. A GNOME-first app won't look native on KDE: say so if KDE users matter.

## Recent changes

- **1.8 (GNOME 49):** AdwShortcutsDialog / AdwShortcutLabel, CSS media queries, `.document` style class (12 pt), lighter shadows.
- **1.9 (GNOME 50):** AdwSidebar (sections, tooltips, context menus, drop targets) and AdwViewSwitcherSidebar (replaces GtkStackSidebar); most widgets honor the system reduced-motion preference; autoloaded `style-dark.css` / `style-hc.css` deprecated: use media queries.
- Adwaita Sans and Adwaita Mono replaced Cantarell and Source Code Pro in GNOME 48.

## Tokens

- **Accent:** follows the system by default. Nine accents: blue #3584e4 · teal #2190a4 · green #3a944a · yellow #c88800 · orange #ed5b00 · red #e62d42 · pink #d56199 · purple #9141ac · slate #6f8396. Use `--accent-bg-color`, `--accent-fg-color`, `--accent-color` (standalone text or icon variant). Override: `:root { --accent-bg-color: var(--accent-green); }`.
- **Fonts:** Adwaita Sans (UI), Adwaita Mono; `--document-font-size` 12 pt, `--monospace-font-size` 11 pt.
- **Style classes:** `.suggested-action`, `.destructive-action`, `.flat`, `.pill`, `.circular`, `.title-1`…`.title-4`, `.heading`, `.body`, `.caption`, `.caption-heading`, `.monospace`, `.numeric`, `.dimmed`, `.boxed-list`, `.boxed-list-separate`, `.card`, `.navigation-sidebar`, `.toolbar`, `.osd`, `.linked`, `.accent` / `.success` / `.warning` / `.error`.
- **Copy:** header capitalization for titles and header buttons, sentence case elsewhere.

## Structure

AdwApplicationWindow + AdwToolbarView + AdwHeaderBar (no menubar: a primary menu plus header actions). AdwViewSwitcher / AdwViewSwitcherBar for 3–5 top-level views, AdwSidebar for more. AdwPreferencesDialog with boxed lists for settings. AdwStatusPage for empty states. AdwTabView / AdwTabOverview for documents. AdwToastOverlay for transient feedback; AdwAlertDialog for confirmation. AdwAboutDialog.

**Adaptive:** AdwBreakpoint restructures by available size; AdwNavigationSplitView collapses into AdwNavigationView; AdwOverlaySplitView turns the sidebar into an overlay; AdwBottomSheet; AdwMultiLayoutView; AdwDialog becomes a bottom sheet when narrow. Target phones (360 px wide) as well as desktops.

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

Adwaita symbolic icons (`*-symbolic`, 16 px), recolored by the theme. App-specific symbolics drawn in the same style.

## Implementation

C · Rust (gtk4-rs, libadwaita-rs, Relm4) · Python (PyGObject) · Vala · JavaScript (GJS) · Go (gotk4) · Blueprint for UI definitions. Flutter libadwaita packages and web imitations are look-alikes only.

## Verification tools

Accerciser (AT-SPI tree), Orca smoke test, GTK Inspector (Ctrl+Shift+D) for CSS and widget tree, screenshots in light / dark / high contrast × narrow / wide.

## UX conventions

Defaults to verify, refreshed with this file's date.

- **Wayfinding:** header bar title or view switcher, sidebar for many sections, back button from AdwNavigationView.
- **Signifiers:** flat buttons only in header bars and toolbars; buttons in content keep their frame.
- **Dialog buttons:** AdwAlertDialog puts the affirmative trailing (Cancel, then the action). Destructive responses use the destructive appearance; the safe response is default and close response.
- **Destructive:** prefer acting at once with an AdwToast Undo; an alert naming the object for anything irreversible.
- **Undo:** AdwToast with "Undo" for deletes; Ctrl+Z in editors.
- **Settings apply model:** AdwPreferencesDialog applies instantly. No OK or Apply.
- **Shortcuts:** GNOME standard shortcuts, listed in AdwShortcutsDialog, opened with Ctrl+?.
- **Feedback:** AdwSpinner, toasts, progress in the header bar.

## Tells

Add to Avoid when not chosen: a menubar · hard-coded colors instead of accent variables · custom CSS breaking dark or high contrast · more than one suggested-action per view · title case everywhere · hand-made 1 px bordered cards instead of `.card` or boxed lists · fixed-width windows that don't adapt · GtkStackSidebar in new code · bundled fonts replacing Adwaita Sans.
