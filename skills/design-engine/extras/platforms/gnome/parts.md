# GNOME — less common parts

Metrics for parts not on most screens. Load only when a preview or build draws one of them. Main table and sources: `extras/platforms/gnome/look.md` → Control metrics. CSS px, `libadwaita-1-10` stylesheet.

## Less common parts

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| OSD button | min 32×32 | - | 9px | - | 32 | ✓ _buttons.scss |
| Rich list row | 32px min | 8px 12px, 12px gap | - | - | 32 | ✓ _lists.scss |
| Tab (AdwTabBar) | 34px (derived) | 4px | 9px | close 24px circle | 34 | ✓ _tab-view.scss |
| Toolbar / action bar | - | 6px / 7px 6px 6px 6px, 6px gap | OSD 15px | 16px | 34 | ✓ _toolbars.scss |
| Bottom sheet | full width; 30px side margins when not narrow | - | - | - | - | ✓ _dialogs.scss |
| Progress bar | trough 8px, 150px min width; `.osd` 2px | - | 99px | - | - | ✓ _progress-bar.scss |
| Preferences group header | 34px min | 6px gap | - | - | - | ✓ _preferences.scss |
