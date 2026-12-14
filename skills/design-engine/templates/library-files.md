# Library files

Skeletons for the files in `docs/designs/` (`_shared/library/library.md`). Every file opens with a small YAML header, so a later run reads status and source without parsing prose.

Rules for every file:
- Token values are referenced, never written out: `{colors.primary}`, `{typography.body}`, `{rounded.md}`, or a component key such as `button-primary-hover`. Motion tokens are referenced by their names in DESIGN.md's `## Motion` table. The one exception is the color role table, which may show hex values beside each token reference so contrast can be checked; DESIGN.md stays the source, and a mismatch is a sync error.
- Write `TBD` for a decision that is still open. Never invent a value to fill it.
- `source:` and `preview:` paths are relative to the repo root. Markdown links are relative to the file that contains them (`../screens/orders.md` from a component file; from DESIGN.md, whatever path reaches the library, such as `designs/…` when DESIGN.md lives in `docs/`).
- Leave out any section that does not apply instead of writing "N/A".

## Foundations

### color-palette.md

```markdown
---
name: color-palette
status: confirmed <date>
source: <file:line of the theme / tokens in code, or "none">
---

# Color palette

Source: <existing file:line · picked by user on <date>, option <n> from <source>>
Hue origin: <one line: where each hue came from — the subject's world, the brand's marks, a same-logic product>
Research: <URLs, or "none — built-in derivation">
Options shown: <n: one-line origin each; the pick marked>

## Roles

| role | token | light | dark | OKLCH (light) | contrast pair | ratio |
|---|---|---|---|---|---|---|
| surface | {colors.surface} | #… | #… | … | on-surface | 15.8:1 |
| primary | {colors.primary} | #… | #… | … | on-primary | 4.9:1 |

## Usage
<which role goes where; what the accent is never used for; how semantic colors stay distinct from the action color>

## Platform mapping
<accent → iOS app tint / M3 seed / WinUI accent / --accent-bg-color / Kirigami highlight, when native targets ship>

## Derived roles
<roles added after the lock, each labeled *derived* with the token it came from>

## History
| date | scope | previous values | reason |
|---|---|---|---|
```

### typography.md

```markdown
---
name: typography
source: <font loading file:line>
---

# Typography

Families: <family → role; license; open fallback when proprietary>

## Ramp usage

| token | use for | never for |
|---|---|---|
| {typography.display} | page titles, one per screen | buttons, table cells |

## Platform mapping
<Dynamic Type styles, M3 type scale, WinUI type ramp, Adwaita / Kirigami heading levels>

## Rules
<numerals (tabular in tables), line length, truncation, localization expansion>
```

### layout.md

```markdown
---
name: layout
---

# Layout

Grid: <columns, gutters, or the platform's adaptive layout>
Containers: <content max width (`settings.container`) and any narrower one, such as prose>
Spacing: <how {spacing.*} steps are used: inside components vs between groups vs between sections>
Breakpoints / size classes: <what changes at each; the widths live in `settings.breakpoints`>
Density: <compact | regular | comfortable, and where each applies; the project level is `settings.density`>
Archetype: <web archetype from the surface file, when one was chosen>

## Shell

Source: <file:line of the shell in code, or none>

| region | holds | size | sticky / scrolls | changes at |
|---|---|---|---|---|
| top bar | product, search, account | {spacing.xl} tall | sticky | collapses below the first breakpoint |

Navigation: <model (sidebar, tab bar, rail, header bar); destinations now; capacity and the overflow pattern past it>

## Page templates

Only templates two or more screens share. A one-off stays in its screen's Structure.

| template | regions in order | used by |
|---|---|---|
| list | page header · filter bar · table · pagination | orders, invoices |
```

### elevation.md · shapes.md · iconography.md

Write each one only when its detail runs past ~10 lines; otherwise it stays in DESIGN.md prose (`Details: inline`). Shape: header, a one-line principle, then a table of token → where it applies. Iconography names the icon set, its license, sizes, stroke or fill style, and the imagery rules.

Follows `_shared/icons.md`:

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

### motion.md (the project's, not the skill's)

```markdown
---
name: motion
---

# Motion

Character: <calm / lively; the brand's level shift, ±1 at most>
Tokens: the `## Motion` table in DESIGN.md (durations, easings, springs, or platform token names)

## Vocabulary
<the ~5 patterns this product uses, each with its trigger and token, e.g. "drill in → push, inherit NavigationStack">

## Screen profiles

| screen type | task mode | level | character |
|---|---|---|---|
| tables, settings | operating | 1 | standard, fast tokens |

## Signature moment
<the one product-specific moment and the source of its movement in the subject's world, or "none">

## Reduced motion
<the replacements this product uses (`_shared/motion.md` → Eye comfort)>
```

Each screen's own Motion Map table lives in its screen file, not here.

## components/<name>.md

```markdown
---
name: <kebab-case>
status: designed | built | verified
source: <path in code, or none>
platforms: [web | ios | android | macos | windows | gnome | kde | email]
tokens: [<component keys in DESIGN.md, e.g. button-primary, button-primary-hover>]
---

# <Component name>

<one line: what it is for. When to use it instead of a similar component, and when not to use it.>

## Anatomy
<named parts: container, label, icon, supporting text, indicator; which are optional>

## Icon slots
| slot | glyph | shown at | label rule |
|---|---|---|---|
| leading | `{icons.filter}` | balanced+ | keeps label |
| trailing | `{icons.expand}` | essential+ | keeps label |
| icon-only variant | `{icons.filter}` | rich | accessible name and pointer tooltip; replaces leading when space is tight |

Keep only applicable rows, with each slot's minimum density; write “none” for a component without icons.

## Variants

| variant | tokens | use for |
|---|---|---|
| primary | button-primary | the single main action per view |

## States

| state | change | token |
|---|---|---|
| hover | surface tint | button-primary-hover |
| pressed | tone step, under 0.1 s | button-primary-pressed |
| pending | spinner replaces label, width kept, double activation blocked | — |
| error | message next to it with the fix; never color alone | — |

## Behavior
<keyboard, semantics / role and accessible name, focus, what happens on long or localized text; signifier without hover; destructive variant: undo or named confirmation, never default-focused>

## Motion
<rows from the Motion Map: moment, pattern, inherit / tune, token or API, reduced-motion replacement>

## Native equivalent
<per target: SwiftUI `Button`, Compose `Button`, WinUI `Button`, … or "custom: <reason>">

## Used in
- [screens/<screen>.md](../screens/<screen>.md)

## Verification
<date · checklist rows checked · rows not verifiable here and why>
```

## screens/<name>.md

```markdown
---
name: <kebab-case>
status: planned | designed | built | verified
source: <route or file in code, or none>
preview: <previews/<name>.html or screenshot path, or none>
platforms: [...]
profile: <task mode> · <repetition> · <surface> → level <n>
template: <name from layout.md → Page templates, or none>
range: <safe | distinct | bold>   # this screen's effective range; the scanner reads it with --screen
---

# <Screen name>

Range origin: <surface and reason>
Purpose: <who uses it and the one primary action>
Tasks: <which of the brief's top tasks this screen serves>
Entry: <how the user arrives (route, tab, deep link), and where they go next>
Wayfinding: <title, place in the hierarchy, back or up path: what the trunk test reads>

## Structure
<regions in order: top to bottom, or leading to trailing; navigation; emphasis>

## Components

| component | variant / role here | new? |
|---|---|---|
| [data-table](../components/data-table.md) | main region, sortable | |
| [status-chip](../components/status-chip.md) | per-row status | new in this screen |

## Content and data
<real fields and sections; labeled placeholders for anything not supplied>

## States
<empty, loading, error, partial, success, and closure when the screen ends a flow: what each one shows>

## Responsive
<web: the table of `apps/web/responsive.md` → Plan each screen, one column per device class (phone, tablet, desktop S, desktop M / L), one row per region that changes; native: what changes per size class or window width>

## Motion Map

| moment | trigger | pattern | source | token / API | reduced motion |
|---|---|---|---|---|---|

## Verification
<date · tools · matrix captured · slop gate score line · review agents run (or inline) · failure walk · failures fixed · open items needing a device or person>
```

## Multi-target screens

A screen that differs per target holds one `## Structure` and one `## Motion Map` block per target, headed `### <target>`. `platforms:` lists every target the screen ships on.
