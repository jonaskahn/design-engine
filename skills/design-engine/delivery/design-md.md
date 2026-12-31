# DESIGN.md template

Contents: When · Rules · Status values · Skeleton

The project's design in one file: every token, `settings:`, conventions and the ledger. Follows the Google Labs DESIGN.md spec (open-sourced April 2026, Apache-2.0, `version: alpha`, still changing; check https://github.com/google-labs-code/design.md before relying on details). The project has its CLI: validate with `npx --no-install @google/design.md spec --rules-only`; another tool needs `tokens.json`: export W3C Design Tokens (DTCG 2025.10) with `npx --no-install @google/design.md export --format dtcg`. Never download it.

## When

- Written when the output is docs (`intake/host.md` → Output), or when a confirmed DESIGN.md exists and the run changed what it records.
- First write into a design that lives in code: from the locked inventory, with `file:line` sources; only the components and screens this run touches. The rest of the code: `code only` index rows.
- Nothing writable: give the block in the response.

## Rules

- Front matter holds normative token values and project `settings:`; prose says how to apply them. Both agree.
- Token values live only here. Locked values are copied exactly. Open decision: `TBD` in prose, the key stays out of the YAML; never invent a value, hex or typeface to fill it. Each section's prose is short and ends with `Details: inline`, or `Details:` pointing to a library file that exists.
- Fixed section order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, then extras Motion, Screens, Anti-slop ledger, then Do's and Don'ts. Omit a section entirely or not at all. Never repeat a heading: a duplicate rejects the file.
- **`settings:`**, one indented `key: value` per line. The scanner reads it; unknown keys are kept. A screen file's own `range:` overrides `range` for that screen.

  | key | values | read by |
  |---|---|---|
  | `status` | `draft` · `confirmed <date>` | detection (`intake/request.md` → Detect) |
  | `library` | folder, default `docs/designs/` | detection |
  | `targets` | e.g. `[web]`, `[ios, android]`; lead target first | routing (`SKILL.md`) |
  | `market` | locale or `global`, then its origin (`· user`, `· detected` or `· suggested`), then `· rejected <locale>` per market the user turned down | everything market-bound |
  | `density` | `compact` · `regular` · `comfortable` (default regular) | scanner (`COMFORT` row) |
  | `icon-set` | set, style, license — reason; or `platform` (one native set per target), plus `· web <set, …>` when a web target ships too | scanner: no `icon-reflex` for the named set; with `platform`, `mixed-icon-sets` skips native previews, checks web files |
  | `icons` | `none` · `essential` · `balanced` · `rich` (default balanced) | scanner (`icon-missing`) |
  | `range` | `safe` · `distinct` · `bold`: project baseline from the kind (`direction/range.md`); unset reads distinct | scanner (stack threshold) |
  | `borders` | `structural` · `strict` (default structural) | scanner (`strict`: Hard) |
  | `text-direction` | `ltr` · `ltr + rtl` · `rtl` | scanner (`rtl-physical`) |
  | `breakpoints` | px widths, smallest first, e.g. `[640, 1024, 1280]`; native: `platform` (size classes, window classes) | scanner (`off-scale-breakpoint`), `layout.md` |
  | `viewports` | web device set in CSS px, smallest first, e.g. `[320, 360, 768, 1024, 1280, 1536, 1920]`; default `platforms/web/responsive.md` → Device set | previews, checks |
  | `container` | content max width, e.g. `1200px`; or `fluid` | `layout.md`, alignment review |
  | `look` | `native` · `reference: <name or link>` · `custom` · `mixed`, set by the look question (`intake/look.md` → Look question) | routing (`platforms/<platform>/look.md`), direction, review |
  | `look-source` | `user` · `detected` · `suggested` (unattended): where the look came from | review (tag of the look reading; findings resting on a `suggested` one stay P2) |
  | `look-scope` | `mixed` only: custom layers, e.g. `[content, controls]`; the rest stay native. Layers: `content`, `controls`, `navigation`, `chrome`, `motion` | review layers, scanner (idiom rules) |
  | `design-system` | path of the app's own system (tokens, components, docs), e.g. `packages/ui` | alignment review under `custom` or `mixed` |
  | `preview-devices` | named devices previews draw, one per target and form factor, e.g. `[iPhone 18 Pro, Pixel 11]` | `platforms/device-frames.md` |

- Token groups: `colors` (at least `primary`), `typography` (`fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `fontFeature`, `fontVariation`), `rounded`, `spacing`, `icons` (semantic slot → glyph ID, never artwork), `components`. Dimensions in `px`, `em` or `rem`.
- Component properties: `backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`, `height`, `width`. Variants are separate keys (`button-primary-hover`).
- Reference tokens as `{colors.primary}`. Outside `components`, a reference points to one value, not a group.
- Motion has no token group in the spec: keep it out of the YAML. `## Motion` holds the motion token table (durations, easings, springs, or platform token names); `tokens.json` puts it in DTCG `duration` and `cubicBezier`. Per-screen Motion Maps: screen files.
- `## Components` opens with the Components index; `## Screens` holds the Screens index. Both match files on disk; without a library folder the file column holds `—`.
- `## Anti-slop ledger`: labeled lists **Signature**, **Rejected defaults** (each with its next default and what replaced it), **Conventions** (Job with its lead, Tasks, Posture, Use, skeleton kept, departures the user picked, skin slots), **Deliberate exceptions**, one per line as `` - `<rule-id>`: <value> — <reason> · <source> · <date> `` (the scanner reads these as waivers). Never an exception without reason and source.
- `Do's and Don'ts` is the Final Prompt's Avoid list (`rules/anti-slop.md` → Where the result goes).
- Existing DESIGN.md: output the merged file. Keep every token unless a higher precedence level overrides it. Mark additions `# added`, overrides `# overridden by user instruction`.
- Both themes ship: `-dark` color keys (`surface-dark`), mapping described under Colors.
- Several targets: a `## Platform mapping` table under Colors and Typography (`platforms/multi-target.md` → Library).

## Status values

- DESIGN.md `settings.status`: `draft` · `confirmed <date>`
- screens: `planned` (not drawn yet, or built and waiting for a reshape's new direction) · `designed` (preview only) · `built` · `verified` · `code only`
- components: `designed` · `built` · `verified` · `code only` · `removed`
- `verified`: passed `elements/components.md` or `checks/quick-check.md` on the date in the file.
- `code only`: in code, no library file yet (index row only, backfill).
- `removed`: gone from code. Mark it in the index; the row stays. Delete the file only when the user asks.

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
  look: native        # native targets only; leave out on a web-only product (intake/look.md)
  market: <locale or global> · <user | detected | suggested>
  density: regular
  icon-set: <set, style, license — reason>
  icons: balanced
  range: distinct     # derived from the kind (direction/range.md)
  borders: structural
  text-direction: ltr
  breakpoints: [640, 1024, 1280]
  container: 1200px
colors:
  # roles: direction/palette.md → Build
  surface: "<hex>"
  surface-raised: "<hex>"
  on-surface: "<hex>"
  muted: "<hex>"
  border: "<hex>"
  primary: "<hex>"
  on-primary: "<hex>"
  accent: "<hex>"     # only if it differs from primary
  success: "<hex>"
  warning: "<hex>"
  error: "<hex>"
  info: "<hex>"
  focus: "<hex>"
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
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: <px>
---

## Overview
Direction: <picked bundle name; both while two pilots are pending>

<character, audience, how the interface should feel, in visible terms>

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

Sheet: [previews/components.html](docs/designs/previews/components.html) · synced <date> (web, only when the sheet exists)

<shared conventions across components, in a few lines>

## Motion
<motion token table; reduced-motion replacements in one line>

Details: [docs/designs/motion.md](docs/designs/motion.md) · per-screen Motion Maps in screen files

## Screens
| screen | file | source | status |
|---|---|---|---|
| <name> | [screens/<name>.md](docs/designs/screens/<name>.md) | <route or path> | <planned / designed / built / verified / code only> |

## Anti-slop ledger
**Signature:** <subject-specific visual move; motion counterpart on Bold>

**Rejected defaults:**
- <default> (and its next default: <next>) → <what replaced it>

**Conventions:**
- Job: <the one thing the primary screen must get done, for whom> · <its job> · leads with: <lead> · world: <the subject's materials and artifacts>
- Tasks: <goal; top 3 tasks by frequency>
- Posture: <sovereign | transient | occasional · expertise>
- Use: <how often · visit · what interrupts · who shares it · connection>
- Skeleton: <nav model, back, form pattern, dialog order, settings apply model; departures picked by the user, with date>
- Skin: <where distinctiveness goes>

**Deliberate exceptions:**
- `<rule-id>`: <value> — <reason> · <user | locked | platform | reference | brief> · <date>

## Do's and Don'ts
- Do: <rules that keep the design consistent>
- Don't: <the Avoid list, plus brand-specific prohibitions>
```
