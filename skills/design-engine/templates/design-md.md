# DESIGN.md template

Contents: Rules · Skeleton

The entry point of the project's library (`library/library.md`). Follows the Google Labs DESIGN.md spec (open-sourced April 2026, Apache-2.0, `version: alpha`, still changing; check https://github.com/google-labs-code/design.md before relying on details).

CLI available: validate with `npx @google/design.md spec --rules-only`. Export W3C Design Tokens (DTCG 2025.10) with `npx @google/design.md export --format dtcg` when another tool needs `tokens.json`.

## Rules

- Front matter holds normative token values and project `settings:`. Prose explains how to apply them. Both agree.
- Token values live only here (`library/library.md` → Sync rules). Each section's prose stays short and ends with `Details:` pointing to its library file, or `Details: inline`.
- Section order is fixed: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, then the three extra sections Motion, Screens, Anti-slop ledger, then Do's and Don'ts. Omit a section entirely or not at all. Never repeat a heading: a duplicate rejects the file.
- **`settings:`** (the scanner reads it; unknown keys are preserved):

  | key | values | read by |
  |---|---|---|
  | `status` | `draft` · `confirmed <date>` | detection (`core/ask.md` → Detect) |
  | `library` | folder, default `docs/designs/` | detection |
  | `targets` | e.g. `[web]`, `[ios, android]`; lead target first | routing (`SKILL.md`) |
  | `market` | locale or `global`, then `· rejected <locale>` for each market the user turned down | everything market-bound |
  | `density` | `compact` · `regular` · `comfortable` (default regular) | scanner (`COMFORT` row) |
  | `icon-set` | set, style, license — reason; or `platform` (one native set per target), plus `· web <set, …>` when a web target ships too | scanner (no `icon-reflex` for the named set; with `platform`, native previews are left out of `mixed-icon-sets`, web files are still checked) |
  | `icons` | `none` · `essential` · `balanced` · `rich` (default balanced) | scanner (`icon-missing`) |
  | `range` | `safe` · `distinct` · `bold` (project baseline, derived from the kind: `direction/creativity.md`; the scanner reads distinct when unset) | scanner (stack threshold) |
  | `borders` | `structural` · `strict` (default structural) | scanner (`one-sided-divider`) |
  | `text-direction` | `ltr` · `ltr + rtl` · `rtl` | scanner (`rtl-physical`) |
  | `breakpoints` | widths in px, smallest first, e.g. `[640, 1024, 1280]`; native: `platform` (size classes, window classes) | scanner (`off-scale-breakpoint`), `layout.md` |
  | `viewports` | web device set in CSS px, smallest first, e.g. `[320, 360, 768, 1024, 1280, 1536, 1920]`; default: `apps/web/responsive.md` → Device set | previews, `measure.mjs --viewports`, verify |
  | `container` | content max width, e.g. `1200px`; or `fluid` | `layout.md`, alignment review |
  | `look` | `native` · `reference: <name or link>` · `custom` (set by the look question, `core/look.md` → Look question) | routing (`platforms/<platform>.md`), direction |
  | `preview-devices` | named devices previews draw, one per target and form factor, e.g. `[iPhone 18 Pro, Pixel 11]` | `apps/mobile/devices.md` |

  One `key: value` per line, indented under `settings:`. A screen file's own `range:` overrides `range` for that screen.
- Motion has no token group in the spec. `## Motion` holds the motion token table (durations, easings, springs, or platform token names), between Components and Screens. Keep motion out of the YAML. In `tokens.json` motion goes in DTCG `duration` and `cubicBezier`. Per-screen Motion Maps live in screen files.
- `## Screens` holds the Screens index. `## Components` opens with the Components index. Both match files on disk; status values: `library/library.md` → Status values.
- Token groups: `colors` (define at least `primary`), `typography` (`fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `fontFeature`, `fontVariation`), `rounded`, `spacing`, `icons` (semantic slot → glyph ID, never artwork), `components`. Dimensions in `px`, `em` or `rem`.
- Component properties: `backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`, `height`, `width`. Variants are separate keys (`button-primary-hover`).
- Reference tokens as `{colors.primary}`. Outside `components`, a reference points to one value, not a group.
- Locked values copied exactly. Undecided values: `library/library.md` → Sync rules.
- Token values match the Final Prompt exactly.
- `## Anti-slop ledger` holds four labeled lists: **Signature**, **Rejected defaults** (each with its next default and what replaced it), **Conventions** (Tasks, Posture, skeleton kept, departures the user picked, skin slots), **Deliberate exceptions**, one per line as `` - `<rule-id>`: <value> — <reason> · <source> · <date> `` (the scanner reads these as waivers). Never an exception without reason and source.
- `Do's and Don'ts` is the same list as the Final Prompt's Avoid item.
- Existing DESIGN.md: output the merged file. Keep every token unless a higher precedence level overrides it. Mark additions `# added`, overrides `# overridden by user instruction`.
- Both themes ship: `-dark` color keys (`surface-dark`), mapping described under Colors.
- Several targets: a `## Platform mapping` table under Colors and Typography (`platforms/multi-target.md` → Library).

## Skeleton

```markdown
---
version: alpha
name: <project name>
description: <one sentence>
settings:
  status: draft
  library: docs/designs/
  targets: [web]
  look: native        # native targets only; leave out on a web-only product (platforms/README.md)
  market: global
  density: regular
  icon-set: <set, style, license — reason>
  icons: balanced
  range: distinct     # derived from the kind (direction/creativity.md)
  borders: structural
  text-direction: ltr
  breakpoints: [640, 1024, 1280]
  container: 1200px
colors:
  primary: "<hex>"
  secondary: "<hex>"
  neutral: "<hex>"
  surface: "<hex>"
  on-surface: "<hex>"
  accent: "<hex>"
  error: "<hex>"
typography:
  display:
    fontFamily: <family>
    fontSize: <px>
    fontWeight: <number>
    lineHeight: <number>
    letterSpacing: <em>
  body:
    fontFamily: <family>
    fontSize: <px>
    fontWeight: <number>
    lineHeight: <number>
rounded:
  sm: <px>
  md: <px>
spacing:
  sm: <px>
  md: <px>
  lg: <px>
icons:
  filter: "<glyph ID in the chosen set>"
  expand: "<glyph ID in the chosen set>"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: <px>
---

## Overview
Direction: <picked bundle name; both names while two pilots are pending>

<character, audience, what the interface should feel like, in visible terms>

## Colors
Source: <existing file:line · picked by user on <date>, direction bundle <n> from <source>>
<light/dark mapping in a few lines>

Details: [docs/designs/color-palette.md](docs/designs/color-palette.md)

## Typography
<families, licensing and fallback, hierarchy, reading character>

Details: [docs/designs/typography.md](docs/designs/typography.md)

## Layout
<grid, spacing scale, density, responsive behavior, shell, page templates>

Details: [docs/designs/layout.md](docs/designs/layout.md)

## Elevation & Depth
<how surfaces separate: tone, border or shadow>

Details: inline

## Shapes
<radius scale and where each applies>

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| button | [components/button.md](docs/designs/components/button.md) | <path> | <designed / built / verified / removed> |
| toast | — | <path> | code only |

Sheet: [previews/components.html](docs/designs/previews/components.html) · synced <date> (web; `apps/web/component-sheet.md`)

<shared conventions across components, in a few lines>

## Motion
<motion token table; reduced-motion replacements in one line>

Details: [docs/designs/motion.md](docs/designs/motion.md) · per-screen Motion Maps in screen files

## Screens
| screen | file | source | status |
|---|---|---|---|
| <name> | [screens/<name>.md](docs/designs/screens/<name>.md) | <route or path> | <planned / designed / built / verified / code only> |

## Anti-slop ledger
**Signature:** <subject-specific visual move; add the motion counterpart on Bold>

**Rejected defaults:**
- <default> (and its next default: <next>) → <what replaced it>

**Conventions:**
- Tasks: <goal; top 3 tasks by frequency>
- Posture: <sovereign | transient | occasional · expertise>
- Skeleton: <nav model, back, form pattern, dialog order, settings apply model; departures picked by the user, with date>
- Skin: <where distinctiveness goes>

**Deliberate exceptions:**
- `<rule-id>`: <value> — <reason> · <user | locked | platform | reference | brief> · <date>

## Do's and Don'ts
- Do: <rules that keep the design consistent>
- Don't: <the Avoid list, plus brand-specific prohibitions>
```

Markdown links are relative to DESIGN.md's own location (`designs/…` when DESIGN.md lives in `docs/`).
