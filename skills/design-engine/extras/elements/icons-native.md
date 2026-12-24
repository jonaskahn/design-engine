# Icons: native targets

Load when a target is native, or a design-only HTML preview shows a native screen. Everything else: `elements/icons.md`.

Verified as of: 2026-12-12. Sources: https://developer.apple.com/sf-symbols/ · https://developers.google.com/fonts/docs/material_symbols · https://learn.microsoft.com/windows/apps/design/style/segoe-fluent-icons-font · https://github.com/microsoft/fluentui-system-icons · https://developer.gnome.org/hig/guidelines/ui-icons.html · https://develop.kde.org/hig/ · https://www.w3.org/WAI/WCAG22/Understanding/non-text-content

## Per target

A native target uses its platform set, fixed and **Recommended** (profile → Icons). Several native targets: one set per target, never one set on all:

| target | set |
|---|---|
| Apple | SF Symbols |
| Android | Material Symbols |
| Windows | Segoe Fluent Icons or Fluent UI System Icons |
| GNOME | Adwaita symbolic icons |
| KDE | Breeze Icons |

- License and preview stand-in: `platforms/<platform>/look.md` → Icons and fonts.
- Qt resolves icons per target via `QIcon::fromTheme` and `QIcon::ThemeIcon`. Keep that; never one bundled set on every OS (`extras/platforms/qt/look.md`).
- Record `settings.icon-set: platform`. Placement and meaning are shared (brand layer); glyphs are each platform's.
- A web target in the same product picks one open set as usual (`elements/icons.md` → Set) and records it after the keyword: `platform · web <set, style, license — reason>`. No colon after `web`, so the YAML stays one value.

## Previews

A design-only HTML preview of a native screen (direction pick, mockup, sample page) shows each target's own glyphs; the wrong set reads as the wrong platform:

- **Apple:** SF Symbols only where `platforms/ios/look.md` → Icons and fonts allows (check the current license text first; never in a web build). Else that section's stand-in, labelled "stand-in for SF Symbols" in the caption and Build Notes.
- **Android:** Material Symbols, in the profile's style.
- **Fonts:** a system font loads only by name in the font stack (`-apple-system`, `"Segoe UI Variable"`, `Roboto`). Never embed or host a font whose license forbids it.
- **License unclear:** use the platform file's stand-in and label it. A local mockup may use more than a public page.
- **System bars** (time, signal, Wi-Fi, battery, home indicator or gesture handle) drawn as that OS draws them: never another OS's glyphs, never the product's set.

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
