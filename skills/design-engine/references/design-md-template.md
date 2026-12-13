# DESIGN.md Template

Skeleton for DESIGN.md, the entry point of the project's design library (`design-library.md`), following the Google Labs DESIGN.md spec (open-sourced April 2026, Apache-2.0, `version: alpha`, still changing; check https://github.com/google-labs-code/design.md before relying on details).

When the CLI is available, validate with `npx @google/design.md spec --rules-only` and export a W3C Design Tokens (DTCG 2025.10) file with `npx @google/design.md export --format dtcg` when another tool needs `tokens.json`. For native targets, add a short per-platform mapping under Colors and Typography (for example `accent` → iOS app tint, M3 seed, WinUI accent override, `--accent-bg-color`, Kirigami highlight) instead of inventing per-platform tokens.

## Rules

- YAML front matter holds the normative token values; prose explains how to apply them. Both must agree.
- DESIGN.md is the only place token values are defined. Library files in `docs/designs/` reference them and never redefine them. Each section's prose stays short and ends with a `Details:` pointer to its library file, or `Details: inline` when the detail fits here (`library-templates.md` → DESIGN.md pointers and indexes).
- Section order is fixed: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Do's and Don'ts. The three extra sections, Motion, Screens, and Anti-slop ledger, sit between Components and Do's and Don'ts (see below). Omit a section only by omitting it entirely, and never repeat a heading (a duplicate heading rejects the file).
- Motion has no token group in the spec, but unknown sections are preserved without error. Add a `## Motion` section between Components and Do's and Don'ts, holding the motion tokens (durations, easings, springs, or the platform token names used). Keep motion out of the YAML front matter; when `tokens.json` is exported, put motion there as DTCG `duration` and `cubicBezier` tokens. The project's per-screen Motion Maps live in the screen files; `## Motion` holds the token table plus a pointer to `docs/designs/motion.md`.
- `## Screens` is the second unknown section. It sits after `## Motion` and holds the Screens index (screen, file, source, status). `## Components` opens with the Components index. Both indexes must match the files on disk (`design-library.md` §5).
- Token groups: `colors` (any CSS color; define at least `primary`), `typography` (`fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `fontFeature`, `fontVariation`), `rounded`, `spacing`, `components`. Dimensions use `px`, `em`, or `rem`.
- Component properties: `backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`, `height`, `width`. Variants are separate keys such as `button-primary-hover`.
- Reference tokens as `{colors.primary}`. Outside `components`, a reference must point to a single value, not a group.
- Locked values are copied exactly. Values not yet decided are written `TBD` in prose and left out of the YAML; never invent a hex value or typeface to fill a gap.
- Token values must match the Final Prompt's visual system exactly.
- `## Anti-slop ledger` is the third unknown section, after `## Screens`. It holds four labeled lists: **Signature** (one line from the brief), **Rejected defaults** (each with the next default it slides to, and what replaced it), **Conventions** (the brief's Tasks, Posture, and Conventions lines: the skeleton kept, any departure the user picked, and the skin slots), and **Deliberate exceptions**. Each exception is one line in the form `` - `<rule-id>`: <value> — <reason> · <source> · <date> ``, which Also set `Icons:` (scanner fallback balanced), `Range:` (Bold raises the stack threshold to 4) and `Borders:` (default structural). `icons.<name>` maps each semantic slot token to its glyph ID, not artwork. `scripts/slop-scan.mjs` reads as a waiver (`anti-slop.md` → Where the result goes). Every later session and subagent reads this section before building. Never add an exception without a reason and a source.
- `## Overview` opens with two fixed lines. The first names the library, status, and direction. The second holds `Market:` (from the brief's Market line, `markets.md` §2), `Density:` (`compact`, `regular`, or `comfortable`, `comfort.md` §1), `Icon set:` (set, style, license, and the reason: `iconography.md` §2), and `Text direction:` (`ltr`, `ltr + rtl`, or `rtl`). Also set `Icons:` (scanner fallback balanced), `Range:` (Bold raises the stack threshold to 4) and `Borders:` (default structural). `icons.<name>` maps each semantic slot token to its glyph ID, not artwork. `scripts/slop-scan.mjs` reads `Density:` (it picks the comfort thresholds, default `regular`), `Icon set:` (a recorded set is a choice, not `icon-reflex`) and `Text direction:` (RTL in scope turns on `rtl-physical`).
- The `Do's and Don'ts` list is the same anti-slop list as the Final Prompt's Avoid item — same items, not a second list.
- When a DESIGN.md already exists, output the merged file: preserve every existing token unless a higher-precedence rule in `SKILL.md` overrides it, and mark each addition with a trailing YAML comment (`# added`). An overridden value gets a comment naming the source (`# overridden by user instruction`). The spec defines no marker of its own; YAML comments are legal in the front matter.
- Dark theme: add `colors` entries with a `-dark` suffix (for example `surface-dark`) when both themes ship, and describe the mapping under Colors.

## Skeleton

```markdown
---
version: alpha
name: <project name>
description: <one sentence>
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
Library: docs/designs/ · Status: <draft | confirmed <date>> · Direction: <picked bundle name, from the direction pick; both names while two pilots are pending>
Market: <locale · script · legal floor, or "global default"> · Density: <compact | regular | comfortable> · Icon set: <set, style, license — reason; or the platform set> · Icons: <none | essential | balanced | rich> · Range: <Safe | Distinct | Bold> · Borders: <strict | structural> · Text direction: <ltr | ltr + rtl | rtl>

<character, audience, what the interface should feel like, in visible terms>

## Colors
<Source: existing file:line · picked by user on <date>, direction bundle <n> (or option <n>) from <source>. Light/dark mapping in a few lines.>

Details: [docs/designs/color-palette.md](docs/designs/color-palette.md)

## Typography
<families, licensing/fallback, hierarchy, reading character>

Details: [docs/designs/typography.md](docs/designs/typography.md)

## Layout
<grid, spacing scale, density, responsive behavior>

Details: [docs/designs/layout.md](docs/designs/layout.md)

## Elevation & Depth
<how surfaces separate: tone, border, or shadow>

Details: inline

## Shapes
<radius scale and where each applies>

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| button | [components/button.md](docs/designs/components/button.md) | <path> | <designed / built / verified> |

<shared conventions across components, in a few lines>

## Motion
<motion tokens table: durations, easings, springs, or the platform's token names; reduced-motion replacements in one line>

Details: [docs/designs/motion.md](docs/designs/motion.md) · per-screen Motion Maps in each screen file

## Screens
| screen | file | source | status |
|---|---|---|---|
| <name> | [screens/<name>.md](docs/designs/screens/<name>.md) | <route or path> | <planned / designed / built / verified> |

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
- Don't: <the unchosen anti-slop tells from the Final Prompt's Avoid list, plus brand-specific prohibitions>
```
