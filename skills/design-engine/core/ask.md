# Ask

Detect first, then ask. Detection runs on every run with a project, attachment, URL or screenshot in reach, before any question. Nothing is built on a guess.

Contents: Look · Market signals · State · Lock · User store · Inventory · Intent or craft · Options · Turns · Look question · Voice · Coherence check

## Look

Read only design-bearing files. Never open `.env`, credentials or secrets.

1. **DESIGN.md**: repo root, then `docs/`, then `design/`. Read its front matter (`settings:` and tokens), the Components index and the Screens index.
2. **Library**: the folder in `settings.library`, else `docs/designs/`. List the files. Don't read them (`library/library.md → Load`).
3. **Code**, for what DESIGN.md leaves open:
   - token files (`*.tokens.json`, Style Dictionary configs);
   - Tailwind `@theme` blocks, `tailwind.config.*`;
   - CSS custom properties on `:root` and their dark counterpart;
   - component-library themes: MUI `createTheme`, Chakra, Mantine, shadcn `components.json` with `globals.css`;
   - fonts that actually load: `@font-face`, `next/font`, `<link>`;
   - native resources: Xcode asset catalogs and Color sets, SwiftUI `Color`/`Font` extensions, `colors.xml`, `themes.xml`, Compose `Theme.kt`, XAML `ResourceDictionary` and `ThemeDictionaries`, GTK CSS, Kirigami/QML theme use, Qt style sheets and the Qt Quick Controls style (`qtquickcontrols2.conf`, `QT_QUICK_CONTROLS_STYLE`, `QQuickStyle::setStyle`, a `QtQuick.Controls.<Style>` import), Flutter `ThemeData`;
   - layout: the shell (route layouts such as `app/layout.tsx`, `_layout`, `App.vue`; root views such as `Scaffold`, `NavigationSplitView`, `NavigationView`, the main window), breakpoints and container widths (Tailwind `screens` and `container`, media queries in use, size classes), grid columns, sticky or fixed regions, which element scrolls, page patterns two or more screens share;
   - brand assets: logos, guideline PDFs, screenshots, Figma exports;
   - a live URL, when given.
4. Components and screens in code that the indexes don't list.
5. Pilot leftovers: files in `previews/`, or `settings.status: draft`.
6. Market signals, below.
7. Look signals: `settings.look`, tokens or a theme in code, a brand guide, a reference or a described look in the request. Any one settles the look question (Look question, below). None, on a native target: the look is open.

Untouched framework defaults are not a design: stock shadcn, Tailwind indigo, the Flutter or Compose template purple. Treat them as unset. Platform system colors used as-is are a design choice: lock them as "platform default".

## Market signals

Read to suggest a market, never to decide one (`markets/index.md → Choose`). Each signal keeps its basis.

- **Product** first: `settings.market`, the audience the request names, i18n config and locale files, strings and content, currency, payment methods, tax and legal terms, address and phone formats, the domain, store listings.
- **Environment** second: the time zone, the OS locale, a location the user states. A language alone, or a UTC offset shared by several countries, points nowhere.
- Never geolocate or look up an IP. Never save the raw signal. Only the chosen market, and a market the user rejected, go in DESIGN.md.

## State

| found | state | next |
|---|---|---|
| DESIGN.md with `status: confirmed <date>` | confirmed library | locked; no direction pick or pilot unless reshape reopens slots |
| design in code, no DESIGN.md | code-only design | lock it; backfill when the run writes files (`library/library.md → Write`) |
| `status: draft`, or previews without DESIGN.md | pilot pending | resume at the pilot with the recorded direction |
| nothing | new design | full `sketch` with a pilot |

## Lock

A found design is locked: suggestions extend it and never replace it. No value is invented over it.

- Record every value with its source: `file:line`, URL or attachment name.
- Exact values, never "close to".
- A missing role derives from the locked set (a dark neutral from the brand hue). Label it *derived*.
- A gap the locked set can't settle becomes one question with a **Recommended** answer.
- A conflict follows `core/rules.md → Precedence`.
- Skip every question the lock answers. State "locked from <source>".
- Locked means not re-asked, never closed. The user can reopen any locked value at any time: `tune` for one slot, `reshape` for many. State the cost once. Nothing reopens a lock on its own.
- Partial design: lock what exists. The direction pick runs only for the open slots.

The inventory captures: color roles with dark counterparts · type families, scale, weights · radius, spacing, elevation · motion (durations, easings, springs, native transitions in use) · layout: shell regions, navigation model and capacity, container widths, breakpoints, shared page templates, with paths · component conventions and signature moves · components and screens in code, with paths · logo and imagery treatment. When the run writes files, this becomes DESIGN.md and the foundation files.

## User store

After the project. Location, read rule and writes: `library/user-store.md`.

- No folder: say nothing, continue.
- Read `memory.md` and `index.md` only.
- Open an entry only when its index row matches the task on kind, app type and market.
- What the store may change: `core/rules.md → Precedence`.

## Inventory

Report before anything else. A statement, not a question.

```text
Route: tune · color · web · application · confirmed library · load 9 files
Design library — docs/designs/ · confirmed 2026-11-02
Direction: in the spirit of Linear · light + dark · web · market de-DE [user] · Phosphor regular, balanced
Foundations: palette ✓ · type ✓ · layout ✓ · motion ✓ · shapes inline
Layout: shell ✓ (sidebar + top bar, app/layout.tsx:12) · breakpoints 640/1024/1280 ✓ · templates: list ✓ · form ✓ · code only: list-detail
Components (12): button ✓ · text-field ✓ · data-table ✓ … · code only: toast, date-picker
Screens (5): orders verified · order-detail built · settings planned · billing planned
User store — memory 14 lines · 2 entries match (styles/harbour-signal, markets/de-de)
```

Mark each item ✓ documented, *code only* or *missing*. Nothing found: "No existing design", one line. No store: no store line.
The market always shows with its origin. When the signals point to another market than the library's, add it once: `market de-DE [user] · signals suggest vi-VN (time zone) · change with tune · market`.

## Intent or craft

Every decision is one of two kinds.

- **Intent:** what the user wants. Screens, features and content, audience, top tasks and how often they happen, which part changes and how far, the direction among real alternatives, the palette, the look, any departure from a platform convention. Never assumed. When the request, an attachment, the codebase or the library settles it, use it and tag the source. When nothing settles it, offer options before building.
- **Craft:** how to do it well. Spacing, focus rings, state coverage, feedback and undo, form mechanics, motion levels, platform conventions, the accessibility floor. Apply it, tag it `[default]`, don't ask.

**A `[default]` is never an intent decision.**

## Options

- Offer 2–4 concrete options built from the request and the detected app. Never from a fixed list. Palettes keep their own count (`direction/palette.md → Build`).
- Each option is one line naming what the user gets: screens, features or the visible direction.
- An option that adds a capability the product lacks says so: "adds: usage meter, new feature".
- Mark one **Recommended**, with a one-line reason tied to this app. Never "it depends". A yes/no question names its recommended answer too.
- Free text always overrides. Accept numbers, labels or free text.
- Asked outright for a recommendation: give one coherent combination and its tradeoff in one line.

Example, "add a billing screen" in a SaaS app: (1) plan and invoices · (2) payment methods and tax details · (3) both plus a usage meter (adds: usage meter). **Recommended: 1**, because the app has no payment flow yet.

Every option set the skill proposes carries a recommendation: intent, scope, references, layouts, palettes, pilot directions, next screen, a fix's boundary.

## Turns

- Ask only what changes the result. Never run a fixed questionnaire.
- Never ask what the request, an attachment, the codebase, the locked design or the profile already answers.
- **Routing question:** one turn, at most four open decisions, most consequential first. Candidates: scope and top tasks, mode, targets, surface, posture, market, the look (Look question), a kind's Ask lines, the web archetype shortlist when structure is open.
- **What counts toward the four:** every decision line, the Market line and each kind Ask line included. The Market line is shown on every new design and every unsettled market (`markets/index.md → Choose`), so it always takes one of the four. Over four: keep scope first, then the most consequential; the rest is overflow. Kind Ask lines go to overflow before the scope, target, surface and look lines.
- **Overflow** intent goes on extra lines in the direction pick (in mirror: the report question). With no pick (tune), or when an answer is needed to build previews, use one short second turn for the overflow only.
- Bundle conditional choices: "if you pick 2: serif display, or headlines only?".
- New design budget: routing, direction pick, pilot confirmation. One more only for overflow. Pilot revisions the user asks for are not intake.
- No pilot, final prompt or build while an intent decision is open. Unattended: `core/rules.md → Unattended`.

## Look question

The one place the look and the platform approach are asked. Other files point here.

**When:** once, on the first build of a project whose look is open: no `settings.look`, no confirmed DESIGN.md, no token files or theme in code, and no look in the request or attachments. Any of those settles it: use it and tag the source. Existing rules in the project always win and need no question.

**Native targets:** one line in the routing question.

1. **Native default (Recommended):** each platform's own look (`platforms/<platform>.md`), your accent and content on top.
2. **A look you point me to:** a link, Figma file, screenshots, an app or a brand. I read it and turn it into the brand layer; platform structure and system parts stay native unless you say otherwise.
3. **Describe it:** your words become the brand layer.

**Several native targets** add one conditional line, the platform approach: native per platform (**Recommended**) · shared layout with native chrome, menus and controls per platform · one custom brand shell. State the cost of the other two once (`platforms/multi-target.md → Brand layer vs platform layer`). Ask it only when the targets are several and the request hints at sameness ("same everywhere", "our own style") or picks option 2 or 3.

**Web and email:** no look line. The direction pick sets the look (`direction/direction.md`). When the user names no style and no pick runs, the default look applies (`platforms/web.md`, `platforms/email.md`): say so in one line.

- Record the answer as `settings.look` (`native` · `reference: <name or link>` · `custom`). Tune and a resumed run never ask it again; `tune · color` or a reshape can reopen it.
- Option 2 runs `modes/mirror.md → 2. Extract` and `modes/mirror.md → 3. Cluster` on the reference before the direction pick. Mirror's blocking question (palette and closeness, `modes/mirror.md → 4. Report`) rides in the direction-pick turn, so it adds no turn. The save offer (`modes/mirror.md → 5. Offer to save`) waits until the pilot is confirmed.
- Unattended: apply native as `[suggested]` and list the look as open in Build Notes (`core/rules.md → Unattended`).

## Voice

- Mirror the user's language. Bilingual only when asked or clearly useful.
- Concrete interface terms, not mood labels.
- Option catalogs (`direction/intake.md`) are decision support, not a checklist. Options combine; skip the irrelevant ones.
- Text shown to the user (questions, confirmations, option lines) is in full sentences.

## Coherence check

Before the handoff, the choices must form one system. Reconcile the theme with the palette, the accessibility target with the theme's contrast, and everything with the locked design and the chosen reference. A conflict that would force the prompt to guess becomes one targeted question.
