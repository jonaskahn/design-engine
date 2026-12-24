# Library files: optional and multi-target

Loaded with `extras/delivery/templates/library-files.md` only to write `elevation.md`, `shapes.md` or `iconography.md`, or a screen that differs per target.

## elevation.md · shapes.md · iconography.md

Written only past ~10 lines of detail (`extras/delivery/library.md`). Elevation and shapes: header, a one-line principle, then a table: token, where it applies. Iconography follows `elements/icons.md`:

```markdown
---
name: iconography
---

# Iconography

Set: <name, style, license> — <why it fits the type and shape, or "platform set">
Sizes: <icon size ↔ text size pairs from the type ramp>
Stroke / fill: <stroke per size; filled variant for selected states>
Mirroring: <RTL rules, when RTL is in scope>

Level: `settings.icons` · Exceptions: <where and why, or none>

## Exceptions (confirmed <date>)
| # | where | icon | why | label |
|---|---|---|---|---|

Already approved: <platform-required glyphs and locked placements, one line>
Custom glyphs: <file, grid, and who asked for it; or none>

## Imagery
<imagery rules>
```

## Multi-target screens

A screen that differs per target holds one `## Structure` and one `## Motion Map` block per target, headed `### <target>`. `platforms:` lists every target it ships on.
