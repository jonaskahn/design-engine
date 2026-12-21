# Ask

Detect before any question whenever a project, attachment, URL or screenshot is in reach. Nothing is built on a guess.

Contents: Detect · Market signals · State · Lock · User store · Inventory · Intent or craft · Options · Turns · Mockup · Voice

## Detect

Read only design-bearing files. Never open `.env`, credentials or secrets.

1. **DESIGN.md**: repo root, then `docs/`, then `design/`. Read front matter (`settings:`, tokens), Components index, Screens index.
2. **Library**: the folder in `settings.library`, else `docs/designs/`. List the files, don't read them (`library/library.md → Load`).
3. **Code**, for what DESIGN.md leaves open: `core/detect.md`, in one more batch.
4. Components and screens in code that the indexes don't list.
5. Pilot leftovers: files in `previews/`, or `settings.status: draft`.
6. Market signals, below.
7. Look signals: `settings.look`, tokens or a theme in code, a brand guide, a reference or a described look in the request. Any one settles the look. None, on a native target: the look is open; read `core/look.md`.
8. Skill settings: `.design-engine/settings.md` front matter (`templates/project-settings.md`). Missing: defaults.

Untouched framework defaults are unset, not a design: stock shadcn, Tailwind indigo, the Flutter or Compose template purple. Platform system colors used as-is are a design choice: lock them as "platform default".

## Market signals

Signals suggest a market, never decide one (`markets/index.md → Choose`). Each keeps its basis.

- **Product** first: `settings.market`, the audience named, i18n config and locale files, strings, currency, payment methods, tax and legal terms, address and phone formats, the domain, store listings.
- **Environment** second: time zone, OS locale, a location the user states. A language alone, or a UTC offset several countries share, points nowhere.
- Never geolocate or look up an IP. Never save the raw signal. Only the chosen market and a rejected one go in DESIGN.md.

## State

| found | state | next |
|---|---|---|
| DESIGN.md with `status: confirmed <date>` | confirmed library | locked; no direction pick or pilot unless reshape reopens slots |
| design in code, no DESIGN.md | code-only design | lock it; backfill when the run writes files (`library/library.md → Write`) |
| `status: draft`, or previews without DESIGN.md | pilot pending | resume at the pilot with the recorded direction |
| nothing | new design | full `sketch` with a pilot |

## Lock

A found design is locked: suggestions extend it, never replace it. No value is invented over it.

- Record exact values, never "close to", each with its source (`file:line`, URL or attachment name).
- A missing role derives from the locked set (a dark neutral from the brand hue), labeled *derived*. A gap it can't settle: one question, **Recommended** answer.
- Conflicts: `core/rules.md → Precedence`. Skip every question the lock answers; say "locked from <source>".
- Locked means not re-asked, never closed. The user can reopen any locked value any time: `tune` for one slot, `reshape` for many; state the cost once. Nothing reopens a lock on its own.
- Partial design: lock what exists. The direction pick runs only for open slots.

Capture: color roles with dark counterparts · type families, scale, weights · radius, spacing, elevation · motion (durations, easings, springs, native transitions) · layout with paths: shell regions, navigation model and capacity, container widths, breakpoints, shared page templates · component conventions, signature moves · components and screens in code, with paths · logo and imagery treatment. Writing runs turn this into DESIGN.md and the foundation files.

## User store

After the project (`library/user-store.md`). No folder: say nothing. Read `memory.md` and `index.md` only. Open an entry only when its index row matches the task's kind, app type and market. Its reach: `core/rules.md → Precedence`.

## Inventory

Report first, as a statement, headed by the route line (`SKILL.md → Route line`).

```text
Design library — docs/designs/ · confirmed 2026-11-02
Direction: in the spirit of Linear · light + dark · web · market de-DE [user] · Phosphor regular, balanced
Foundations: palette ✓ · type ✓ · layout ✓ · motion ✓ · shapes inline
Layout: shell ✓ (sidebar + top bar, app/layout.tsx:12) · breakpoints 640/1024/1280 ✓ · templates: list ✓ · form ✓ · code only: list-detail
Components (12): button ✓ · text-field ✓ · data-table ✓ … · code only: toast, date-picker
Screens (5): orders verified · order-detail built · settings planned · billing planned
User store — memory 14 lines · 2 entries match (styles/harbour-signal, markets/de-de)
```

Mark items ✓ documented, *code only* or *missing*. Nothing found: one line, "No existing design". No store: no store line. The market always shows its origin. Signals pointing to another market than the library's: add once `market de-DE [user] · signals suggest vi-VN (time zone) · change with tune · market`.

## Intent or craft

- **Intent:** what the user wants: screens, features, content, audience, top tasks and their frequency, which part changes and how far, direction among real alternatives, palette, look, any departure from a platform convention. Never assumed. Take it from the request, an attachment, the codebase or the library, tagged with its source; else offer options before building.
- **Craft:** how to do it well: spacing, focus rings, state coverage, feedback and undo, form mechanics, motion levels, platform conventions, the accessibility floor. Apply it, tag `[default]` (never intent, `core/rules.md → Origin tags`), don't ask.

## Options

Every option set (intent, scope, references, layouts, palettes, pilot directions, next screen, a fix's boundary) marks one **Recommended**, with a one-line reason tied to this app, never "it depends". Yes/no questions name the recommended answer too.

- 2–4 concrete options from the request and the detected app, never a fixed list. Palettes: always 2–3 (`direction/palette.md → Build`).
- One line each: what the user gets (screens, features, visible direction). Flag a capability the product lacks: "adds: usage meter, new feature".
- Accept numbers, labels or free text. Free text always overrides.
- Asked outright for a recommendation: one coherent combination and its tradeoff, one line.

Example, "add a billing screen" in a SaaS app: (1) plan and invoices · (2) payment methods and tax details · (3) both plus a usage meter (adds: usage meter). **Recommended: 1**: the app has no payment flow yet.

## Turns

- Ask only what changes the result; never a fixed questionnaire. Never ask what the request, an attachment, the codebase, the locked design or the profile answers.
- **Routing question:** one turn, at most four open decisions, most consequential first: scope and top tasks, mode, targets, surface, posture, market, the look (`core/look.md`), a kind's Ask lines, the web archetype shortlist (structure open).
- Every decision line counts toward the four, Market and kind Ask lines included. The Market line shows on every new design and unsettled market (`markets/index.md → Choose`), so it always takes one. Over four: scope first, then the most consequential; the rest is overflow. Kind Ask lines overflow before scope, target, surface and look lines.
- **Overflow** intent rides extra lines in the direction pick (mirror: the report question). No pick (tune), or previews need the answer: one short second turn, overflow only.
- Bundle conditional choices: "if you pick 2: serif display, or headlines only?".
- New design budget: routing, direction pick, pilot confirmation. One more only for overflow. Pilot revisions the user asks for are not intake.
- No pilot, final prompt or build while an intent decision is open. Unattended: `core/rules.md → Unattended`.

## Mockup

Design-only screens are always drawn and checked in HTML. The setting says whether the checked HTML is also converted to an OpenPencil `.fig`. A build is code under every answer.

- **When:** the first design-only screen of a project with no `mockup` key: a design-only pilot, a `tune` or `continue` preview. Never for a build, `review` or `mirror`. Unattended: HTML, nothing saved.
- **Check first,** one call, no guide loaded: `openpencil --version`. No CLI: not installed.
- **Line:** rides the routing question. It counts toward the four and overflows first, before kind Ask lines.
- **Options:** (1) HTML preview, as today · (2) OpenPencil `.fig` converted from the checked HTML, editable in OpenPencil or Figma; not installed: "installs the OpenPencil CLI first" · (3) both delivered and reviewed, more review per screen.
- **Say how it works,** one plain line with the options: every screen is drawn and checked in HTML first, one screen at a time, and only screens the user asks for; option 2 or 3 converts each screen right after it passes; under option 1 the user can still ask to convert any screen later ("convert the checkout screen to fig"), which costs nothing until asked.
- **Recommended:** a saved `Mockups:` line in the user store (`library/user-store.md` → memory.md), marked as saved. Else OpenPencil when installed, else HTML.
- **Answer:** write `.design-engine/settings.md` (`templates/project-settings.md`), then the store line (`library/user-store.md` → Write). "OpenPencil" alone means `openpencil`. Picking 2 or 3 loads `library/openpencil.md`, which installs on this answer.
- The key exists: never asked again. The user changes it any time in words ("back to HTML"): rewrite the key, say so.
- "Convert this screen to fig" is a conversion ask, whatever the key: `library/openpencil.md` → One pipeline. It doesn't change the key.

## Voice

- Mirror the user's language. Bilingual only when asked or clearly useful.
- Concrete interface terms, not mood labels. Questions, confirmations and option lines in full sentences.
- Option catalogs (`direction/intake.md`) support decisions, not a checklist. Options combine; skip irrelevant ones.
