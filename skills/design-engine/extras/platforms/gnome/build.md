# GNOME — native build

APIs, style classes and test tools for a GTK 4 / libadwaita build. Load only when a native build is asked. Rules, metrics and status marks: `extras/platforms/gnome/look.md`.

## Motion APIs

| relationship | API |
|---|---|
| hierarchy | `AdwNavigationView` (swipe-back) |
| peers | `AdwViewStack` (crossfade only with `enable-transitions`) |
| sequence | `AdwCarousel` |
| temporary task | `AdwDialog` |
| anchored transient | `GtkPopover` |
| in-place change | `AdwTimedAnimation` |
| list change | `GtkListView` model changes |
| content arrival | `AdwSpinner`, then content |
| gesture | `AdwSwipeTracker` + `AdwSpringAnimation` |

- Tune with `AdwTimedAnimation` (duration + `AdwEasing` such as `ADW_EASE_OUT_CUBIC`) for system-triggered changes; `AdwSpringAnimation` with `AdwSpringParams` (damping ratio, mass, stiffness; `clamp` forbids overshoot) for gestures.
- Switch: Settings › Accessibility › Reduce Animation (`gtk-enable-animations`). Adwaita animations skip themselves; libadwaita 1.9 widgets honor reduced motion.
- Test: the switch on, and GTK Inspector.

## Style classes

`.suggested-action`, `.destructive-action`, `.flat`, `.raised`, `.pill`, `.circular`, `.title-1`…`.title-4`, `.heading`, `.body`, `.caption`, `.caption-heading`, `.document`, `.monospace`, `.numeric`, `.dimmed`, `.boxed-list`, `.boxed-list-separate`, `.card`, `.activatable`, `.frame`, `.property`, `.navigation-sidebar`, `.toolbar`, `.spacer`, `.osd`, `.linked`, `.inline`, `.round` (toggle group), `.compact` (status page), `.selection-mode`, `.icon-dropshadow` / `.lowres-icon`, `.accent` / `.success` / `.warning` / `.error`.

## Implementation

C · Rust (gtk4-rs, libadwaita-rs, Relm4) · Python (PyGObject) · Vala · JavaScript (GJS) · Go (gotk4) · Blueprint for UI definitions. Flutter libadwaita packages and web imitations are look-alikes only.

## Verification tools

Accerciser (AT-SPI tree), Orca smoke test, GTK Inspector (Ctrl+Shift+D) for CSS and widget tree, screenshots in light / dark / high contrast × narrow / wide. Commands, settings matrix and tree dumps: `extras/checks/capture-native.md`.
