# Ask

Detect before any question whenever a project, attachment, URL or screenshot is in reach. Nothing is built on a guess.

Contents: Detect · Market signals · State · Continue · Lock · Inventory · Intent or craft · Options · Levels · Redesign · Plain words · Turns · Skipped or "you choose" · Voice

## Detect

Read only design-bearing files. Never open `.env`, credentials or secrets.

1. **DESIGN.md**: repo root, then `docs/`, then `design/`. Read front matter (`settings:`, tokens), Components index, Screens index.
2. **Library**: the folder in `settings.library`, else `docs/designs/`. List the files, don't read them (`intake/project.md → Load`).
3. **Code**, for what DESIGN.md leaves open: `intake/project.md → Facts first`, then its Scan list, in one more batch.
4. Components and screens in code that the indexes don't list.
5. Pilot leftovers: files in `previews/` other than `versions-*`, or `settings.status: draft`.
6. Market signals, below.
7. Look signals: `settings.look`, tokens or a theme in code, a brand guide, a reference or a described look in the request. Any one settles the look. None, on a native target: the look is open; read `intake/look.md`.

Untouched framework defaults are unset, not a design: stock shadcn, Tailwind indigo, the Flutter or Compose template purple. Platform system colors used as-is are a design choice: lock them as "platform default".

## Market signals

Signals suggest a market, never decide one (`intake/market.md → Choose`). Each keeps its basis.

- **Product** first: `settings.market`, the audience named, i18n config and locale files, strings, currency, payment methods, tax and legal terms, address and phone formats, the domain, store listings.
- **Environment** second: time zone, OS locale, a location the user states. A language alone, or a UTC offset several countries share, points nowhere.
- Never geolocate or look up an IP. Never save the raw signal. Only the chosen market and a rejected one go in DESIGN.md.

## State

| found | state | next |
|---|---|---|
| DESIGN.md with `status: confirmed <date>`, no `previews/direction.md` | confirmed library | locked; no direction pick or pilot unless reshape reopens slots |
| design in code, no DESIGN.md; or a DESIGN.md with no `status` | code-only design | lock it (Lock, below) |
| `status: draft`, pilot previews without DESIGN.md, or `previews/direction.md` | pilot pending | resume at the pilot with the recorded direction |
| nothing | new design | full `sketch` with a pilot |

## Continue

By the state above; batches follow the resolved mode. A new screen in a confirmed library or code-only design routes here too; `sketch` only if the user gives it its own direction, shell kept unless reopened.

- New design: `sketch` from the start.
- Code-only design: `tune` on the requested screen.
- Pilot pending: `sketch` at the pilot, recorded direction; none picked: at the direction pick. A reshape's pilot (`previews/direction.md`, or a draft that says so): `modes/reshape.md` too.
- Named screen `planned` in the Screens index, or not in it: `tune` (`modes/tune.md → New screen`); build it when asked.
- Named screen `designed`, `built`, `verified` or `code only`: `tune` to finish or change it.
- No screen named: `tune`, asking which planned screen (`modes/tune.md → Next screen`).

## Lock

A found design is locked: suggestions extend it, never replace it. No value is invented over it.

- Record exact values, never "close to", each with its source (`file:line`, URL or attachment name).
- A missing role derives from the locked set (a dark neutral from the brand hue), labeled *derived*. A gap it can't settle: one question, **Recommended** answer.
- Conflicts: `rules/base.md → Precedence`. Skip every question the lock answers; say "locked from <source>".
- Locked means not re-asked, never closed. The user can reopen any locked value any time: `tune` for one slot, `reshape` for many; state the cost once. Nothing reopens a lock on its own.
- Partial design: lock what exists. The direction pick runs only for open slots.

Capture: color roles with dark counterparts · type families, scale, weights · radius, spacing, elevation · motion (durations, easings, springs, native transitions) · layout with paths: shell regions, navigation model and capacity, container widths, breakpoints, shared page templates · component conventions, signature moves · components and screens in code, with paths · logo and imagery treatment. Only a run whose output is docs writes this down (`delivery/design-md.md`).

## Inventory

Report first, as a statement, headed by the route line (`SKILL.md → Route line`).

```text
Design library — docs/designs/ · confirmed 2026-11-02
Direction: in the spirit of Linear · light + dark · web · market de-DE [user] · Phosphor regular, balanced
Foundations: palette ✓ · type ✓ · layout ✓ · motion ✓ · shapes inline
Layout: shell ✓ (sidebar + top bar, app/layout.tsx:12) · breakpoints 640/1024/1280 ✓ · templates: list ✓ · form ✓ · code only: list-detail
Components (12): button ✓ · text-field ✓ · data-table ✓ … · code only: toast, date-picker
Screens (5): orders verified · order-detail built · settings planned · billing planned
```

Mark items ✓ documented, *code only* or *missing*. Nothing found: one line, "No existing design". The market always shows its origin. Signals pointing to another market than the library's: add once `market de-DE [user] · signals suggest vi-VN (time zone) · change with tune · market`.

## Intent or craft

- **Intent:** what the user wants: screens, features, content, audience, top tasks and their frequency, which part changes and how far, direction among real alternatives, palette, look, any departure from a platform convention. Never assumed. Take it from the request, an attachment, the codebase or the library, tagged with its source; else offer options before building.
- **Craft:** how to do it well: spacing, focus rings, state coverage, feedback and undo, form mechanics, transitions, platform conventions, the accessibility floor. Apply it, tag `[default]` (never intent, `rules/base.md → Origin tags`), don't ask.

## Options

Every option set (intent, scope, references, layouts, palettes, pilot directions, next screen, a fix's boundary) marks one **Recommended**, with a one-line reason tied to this app, never "it depends". Yes/no questions name the recommended answer too.

- 2–4 concrete options from the request and the detected app, never a fixed list. Palettes: always 2–3 (`direction/palette.md → Build`).
- One line each: what the user gets (screens, features, visible direction). Flag a capability the product lacks: "adds: usage meter, new feature".
- Accept numbers, labels or free text. Free text always overrides.
- Asked outright for a recommendation: one coherent combination and its tradeoff, one line.

Example, "add a billing screen" in a SaaS app: (1) plan and invoices · (2) payment methods and tax details · (3) both plus a usage meter (adds: usage meter). **Recommended: 1**: the app has no payment flow yet.

## Levels

Five choices come in levels: creative range (`direction/range.md`), density (`rules/comfort.md`), icons (`elements/icons.md`), motion (`elements/motion.md`) and review (`checks/quick-check.md` → Review level). The tables there are starting points; the context decides: who uses it, how often, how long, on which device, with what content, market and existing design.

- **Named or locked:** use it. State its cost once, when it has one.
- **Confident:** the signals point to one level and none points elsewhere. Pick it, don't ask, and say it in one line with the reason: `Density: compact — [suggested] a work tool used all day; say regular to change`. A level outside its table's usual row says why.
- **Unsure:** two levels fit. Suggest one as **Recommended**, with its reason and what the other would change. All unsure levels share one question, one decision (Turns, below), and ride one you ask anyway. None to ride on: ask only when the user would notice the difference, else take the **Recommended** one and say so. Unattended: the **Recommended** one, `[suggested]`, listed as open.
- **Review:** unsure is medium in the full edition, complete in core, without a question. Heavy always waits for a yes, unless the user named it.
- Name only the levels this task sets. A confirmed level stays; the context has changed: suggest another, never switch in silence.

**Never a level to choose:** floors, Hard, Soft and stack tiers, precedence (`rules/base.md`), the severity of a finding (P0 to P3), and how much was proven on a real screen. Reduced motion, text scaling, contrast and target size hold at every level.

## Redesign

"Redesign", "make it better", "modernize" and "refresh" name no depth. Never pick one in silence. The rest of the request doesn't settle it: one question, before the work.

1. **Keep the look, fix the problems** (`tune`): name the two or three you see.
2. **New look for this screen only** (`reshape · screen`): the other screens stay as they are.
3. **New look for the whole product** (`reshape`).

**Recommended:** the smallest one that fixes the reason they gave; no reason given: 1. No design docs come with any of them unless the user asks (`intake/host.md` → Output).

## Plain words

Everyday words that name a scope of `tune`.

| they say | scope |
|---|---|
| bolder, louder, "too boring", "make it pop" | `louder` |
| calmer, quieter, "too much" | `quieter` |
| simpler, cleaner, "too busy", "too crowded" | `simpler` |
| "ready to ship?", polish, finish, final pass | `finish` |
| "stress test", "edge cases", "will it hold up?" | `stress` |
| "it's for Germany" | `market` |
| "unify our buttons", "make them all the same" | `unify` |
| "show me 3 versions", options, variants of a part | `versions` |

Said about the whole product: Redesign, above. "Less colorful": `color`. Two rows fit: the one that fixes their reason; say which.

## Turns

- Ask only what changes the result; never a fixed questionnaire. Never ask what the request, an attachment, the codebase, the locked design or the profile answers.
- **Routing question:** one turn, at most four open decisions, most consequential first: scope and top tasks, mode, targets, surface, posture, market, the look (`intake/look.md`), unsure levels, the output when unclear (`intake/host.md` → When to ask), the web archetype shortlist (structure open).
- Every decision line counts toward the four, the Market line included. The Market line (`intake/market.md → Choose`) takes one on a new design, and on a reshape with no settled market. `tune` asks it only for `tune · market`, or for a part bound to a market (formats, script, payment, color meaning) with no `settings.market`, or one still `detected` or `suggested`. Over four: scope first, then the most consequential; the rest is overflow.
- **Overflow** intent rides extra lines in the direction pick (mirror: the report question). No pick (tune), or previews need the answer: one short second turn, overflow only.
- Bundle conditional choices: "if you pick 2: serif display, or headlines only?".
- New design budget: routing, direction pick, pilot confirmation. One more only for overflow. Pilot revisions the user asks for are not intake.
- No pilot, final prompt or build while an intent decision is open. Unattended: `rules/base.md → Unattended`.

## Skipped or "you choose"

- **A line the reply skips** comes back once, as a statement the user can stop: "I'll go with Vietnam (vi-VN), from your time zone. Tell me if it should be global." It is `[suggested]` until they answer. Never ask a third time.
- **"You choose", "up to you", "surprise me":** take the **Recommended** option, tag it `[delegated]`, and show it in the next message with its reason in one line. It counts as decided; the user can still change it. It covers only what was asked, never a floor, a Hard rule, a claim about the business, or a step that deletes or publishes.
- **Nothing silent.** Every `[suggested]` and `[delegated]` choice is visible before anything is built on it.

## Voice

- Mirror the user's language. Bilingual only when asked or clearly useful.
- Concrete interface terms, not mood labels. Questions, confirmations and option lines in full sentences.
- Options combine; skip irrelevant ones.
