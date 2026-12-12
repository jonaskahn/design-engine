# Existing Design Discovery

Run this whenever the request includes or implies a codebase, URL, screenshot, design file, brand guide, or attachment. A design found here is **locked**: suggestions extend it and never replace it, and no value is invented over it.

In a project, `design-library.md` §1 calls this file for whatever DESIGN.md and its library leave open. Its inventory feeds the library's backfill (§5).

## Where to look

Read only design-bearing files. Never open `.env`, credentials, or secrets.

1. `DESIGN.md` at the repo root, `docs/`, or `design/` (YAML tokens plus prose sections), and the library its `Library:` line points to (default `docs/designs/`). Read library files only as `design-library.md` §2 allows.
2. Token files: W3C Design Tokens (`*.tokens.json`), Style Dictionary configs.
3. Tailwind `@theme` blocks in CSS, `tailwind.config.*`.
4. CSS custom properties on `:root` and a dark-theme counterpart.
5. Component-library themes: MUI `createTheme`, Chakra, Mantine, shadcn `components.json` with `globals.css`.
6. Fonts that actually load: `@font-face`, `next/font`, `<link>` tags.
7. Native resources: Xcode asset catalogs and Color sets, SwiftUI `Color`/`Font` extensions; Android `colors.xml`, `themes.xml`, Compose `Theme.kt` / `ColorScheme`; WinUI/XAML `ResourceDictionary` and `ThemeDictionaries`; GTK CSS and `style.css` overrides; Kirigami/QML theme usage and Qt style sheets; Flutter `ThemeData`.
8. Brand assets: logos, brand-guideline PDFs, attached screenshots or Figma exports.
9. A live URL, when given.

Untouched framework default palettes (stock shadcn, Tailwind indigo, the Flutter/Compose template purple) are not a design; treat them as unset. Platform system colors and styles used as-is (iOS semantic colors, M3 dynamic color, WinUI theme resources, Adwaita accent) are a design choice: lock them as "platform default".

## Extract a locked inventory

Record each value with its source `file:line` (or URL, or attachment name). When the run writes files, this inventory becomes DESIGN.md plus the library's foundation files, and the components and screens found are listed in its indexes as `code only` (`design-library.md` §5):

- colors with roles: background, surface, text, muted, accent, semantic states, dark counterparts;
- type families, scale, weights;
- radius, spacing, elevation, motion;
- component conventions and signature moves, plus the components and screens that exist in code, with their paths;
- logo and imagery treatment.

## Locking rules

- Color is locked and confirmed per `palette.md` §1.

- Use exact values; never "close to".
- Derive a missing role from the locked set (a dark neutral from the brand hue, for example) and label it *derived*.
- A gap the locked set cannot settle becomes one question with a **Recommended** answer, not an invention.
- A conflict with the locked design follows the precedence order in `SKILL.md`: an explicit instruction is applied and stated once, and a request that only implies a conflict becomes one question.
- Skip every interview question the locked design already answers, and state it as "locked from <source>".

## Partial designs

When only some slots exist (a palette without type, for example), lock what exists and run the direction pick for the open slots only, compatible with the locked values (`SKILL.md` step 5, `direction.md`). The handoff's DESIGN.md section is then a merged update: see `design-md-template.md`.
