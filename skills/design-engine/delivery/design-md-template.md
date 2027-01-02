# DESIGN.md template

Rules for every line: `delivery/design-md.md`. Leave out what is not decided; no angle bracket stays.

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
  range: distinct     # derived from the kind (direction/brief.md)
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
  kind-1: "<hex>"     # one per kind people tell apart, six at most; none: leave out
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
Jobs: action <role> · states <roles> · kinds <kind-1 = annual leave, with its icon; …> · place <the open item>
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

Component page: [previews/components.html](docs/designs/previews/components.html) or <folder, and address in development> · html or native <framework> · synced <date> (only when it exists)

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

**Named look:** <the user's word> → <source, year> → <thing: where>, … (only when the request named one)

**Rejected defaults:**
- <default>: <what people would miss, or "nothing"> → <what says it now>

**Conventions:**
- Job: <the one thing the primary screen must get done, for whom> · compared: <what against what> · answers first: <question> · world: <the subject's materials and artifacts>
- Tasks: <goal; top 3 tasks by frequency; must-haves, each built or missing>
- Whole app: <task · its screens · its states · works, yes or no> (one line each, until all say yes)
- Posture: <sovereign | transient | occasional · expertise>
- Use: <how often · visit · what interrupts · who shares it · connection>
- Skeleton: <nav model, back, form pattern, dialog order, settings apply model; departures picked by the user, with date>
- Skin: <where distinctiveness goes>
- Words: <term, not its rival; one line per thing, e.g. "order", not "purchase">

**Open problems:**
- <fault> · <file:line or screen> · <date>

**Deliberate exceptions:**
- `<rule-id>`: <value> — <reason> · <user | locked | platform | reference | brief> · <date>

## Do's and Don'ts
- Do: <rules that keep the design consistent>
- Don't: <the Avoid list, plus brand-specific prohibitions>
```
