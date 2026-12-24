# Icons: native targets

Load when a target is native, or a design-only HTML preview shows a native screen. Everything else: `elements/icons.md`.

Verified as of: 2026-12-12. Sources: https://developer.apple.com/sf-symbols/ · https://developers.google.com/fonts/docs/material_symbols · https://learn.microsoft.com/windows/apps/design/style/segoe-fluent-icons-font · https://github.com/microsoft/fluentui-system-icons · https://developer.gnome.org/hig/guidelines/ui-icons.html · https://develop.kde.org/hig/ · https://www.w3.org/WAI/WCAG22/Understanding/non-text-content

## Per target

Apple, Android and Windows sets, and the rules for previews: `elements/icons.md` → Set. GNOME uses Adwaita symbolic icons, KDE uses Breeze Icons.

Qt resolves icons per target via `QIcon::fromTheme` and `QIcon::ThemeIcon`. Keep that; never one bundled set on every OS (`extras/platforms/qt/look.md`).

## Glyphs

| meaning | iOS (SF Symbols) | Android (Material Symbols) |
|---|---|---|
| back | `chevron.left` with parent title | `arrow_back` |
| share | `square.and.arrow.up` | `share` |
| more | `ellipsis` or `ellipsis.circle` | `more_vert` |
| close | `xmark` | `close` |
| add | `plus` | `add` |
| search | `magnifyingglass` | `search` |
| settings | `gearshape` | `settings` |
| delete | `trash` | `delete` |

Names are set IDs; confirm them in the current set.

## SF Symbols in code

✓ Size with `.font` and `.imageScale`. Rendering modes: monochrome, hierarchical, palette, multicolor, optional gradient; Variable Color and Variable Draw for levels. Motion: `symbolEffect` (bounce on tap, replace for a state change, draw on and off for appear). Mirroring: follow the localized symbol variants. Custom glyphs from the SF Symbols custom symbol template.
