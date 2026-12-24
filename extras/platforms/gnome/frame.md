# GNOME — preview frame

Window chrome for GNOME previews; load only to draw or check one. Rules, metrics, status marks and dates: `extras/platforms/gnome/look.md`.

## Frame

- **Decorations:** client-side; header bar is the title bar ✓ _window.scss
- **Window corners:** 15px; 0 maximized, fullscreen or tiled ✓ css-variables, _window.scss
- **Button layout:** `appmenu:close`: close only, trailing (right). No minimize, maximize ✓ wm schema
- **Close button:** 24px visible circle (16px icon + 4px), 34px hit area (derived); fill currentColor 10%, 15% hover, 30% active; 3px between buttons ✓ _header-bar.scss
- **Title:** system font, bold, centred, 12px side padding; subtitle smaller, dimmed ✓ wm schema, _header-bar.scss
- **Title-bar clicks:** double maximizes; right opens window menu; middle nothing ✓ wm schema
- **Focused shadow:** `0 0 14px 5px rgb(0 0 0/15%), 0 0 5px 2px rgb(0 0 0/10%), 0 0 0 1px rgb(0 0 0/5%)` ✓ _window.scss
- **Unfocused:** `0 0 14px 5px transparent, 0 0 10px 5px rgb(0 0 0/8%), 0 0 0 1px rgb(0 0 0/5%)`; header bar in backdrop colour, contents 50% opacity ✓ _window.scss, _header-bar.scss
- **Window outline:** `1px solid $window_outline_color`, offset -1px ✓ _window.scss
- **Split views:** window buttons hidden mid-split ✓ NavigationSplitView docs
- **Minimum size:** desktop 1024×600px; phone-capable apps scale to 360×294px ✓ HIG adaptive
- **Breakpoints:** view switcher to bottom bar `max-width: 550sp`; sidebars collapse `400sp`; triple pane `860sp`, `500sp`; tab bar `500px`; AdwMultiLayoutView `400sp` ✓ adaptive-layouts
- **Triple pane:** outer min 470, max 780, fraction 0.47; inner max 260, fraction 0.38 ✓ adaptive-layouts
- **Materials:** none: flat fills, shadows, no blur ✓ stylesheet
