# GNOME — preview frame

Load this only to draw a preview or check one: the window chrome a preview of a GNOME screen draws around the design. Rules, foundations and control metrics are in `platforms/gnome.md`; status marks and dates are the same as there.

## Frame

| item | value | status · source |
|---|---|---|
| Decorations | client-side; the header bar is the title bar | ✓ _window.scss |
| Window corners | 15px; 0 when maximized, fullscreen or tiled | ✓ css-variables, _window.scss |
| Button layout | `appmenu:close`: close only, at the trailing (right) end. No minimize, maximize | ✓ wm schema |
| Close button | 24px visible circle (16px icon + 4px) in a 34px hit area (derived); fill currentColor 10% / 15% hover / 30% active; 3px between buttons | ✓ _header-bar.scss |
| Title | system font, bold, centred, 12px side padding; subtitle smaller, dimmed | ✓ wm schema, _header-bar.scss |
| Title-bar clicks | double: maximize; right: window menu; middle: nothing | ✓ wm schema |
| Focused shadow | `0 0 14px 5px rgb(0 0 0/15%), 0 0 5px 2px rgb(0 0 0/10%), 0 0 0 1px rgb(0 0 0/5%)` | ✓ _window.scss |
| Unfocused | `0 0 14px 5px transparent, 0 0 10px 5px rgb(0 0 0/8%), 0 0 0 1px rgb(0 0 0/5%)`; header bar takes the backdrop colour, contents at 50% opacity | ✓ _window.scss, _header-bar.scss |
| Window outline | `1px solid $window_outline_color`, offset -1px | ✓ _window.scss |
| Split views | window buttons hidden in the middle of a split view | ✓ NavigationSplitView docs |
| Minimum size | desktop 1024×600px; phone-capable apps scale to 360×294px | ✓ HIG adaptive |
| Breakpoints | view switcher → bottom bar `max-width: 550sp`; sidebars collapse `400sp`; triple pane `860sp` then `500sp`; tab bar `500px`; AdwMultiLayoutView `400sp` | ✓ adaptive-layouts |
| Triple pane | outer min 470 / max 780 / fraction 0.47; inner max 260 / fraction 0.38 | ✓ adaptive-layouts |
| Materials | none: flat fills and shadows, no blur | ✓ stylesheet |
