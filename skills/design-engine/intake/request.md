# Ask

Detect before any question whenever a project, attachment, URL or screenshot is in reach. Nothing is built on a guess.

Contents: Detect · Market signals · State · Continue · Lock · Inventory · Intent or craft · Plain words · Turns · Voice

## Detect

Read only design-bearing files. Never open `.env`, credentials or secrets.

1. **DESIGN.md**: repo root, then `docs/`, then `design/`. Read front matter (`settings:`, tokens), Components index, Screens index.
2. **Library**: the folder in `settings.library`, else `docs/designs/`. List the files, don't read them (`intake/project.md → Load`).
3. **Code**, for what DESIGN.md leaves open: `intake/project.md → Facts first`, then its Scan list, in one more batch.
4. **PRODUCT.md**, repo root or `docs/`, when there is one: `intake/project.md → Someone else's PRODUCT.md`.
5. Components and screens in code that the indexes don't list.
6. Pilot leftovers: files in `previews/` other than `versions-*`, or `settings.status: draft`.
7. Market signals, below.
8. Look signals: `settings.look`, tokens or a theme in code, a brand guide, a reference or a described look in the request. Any one settles the look. None, on a native target: the look is open; read `intake/look.md`. A word alone ("retro", "playful") settles what they want, not how: `sketch` and `reshape` read `direction/character.md` → Named look. Native target: `settings.look: mixed`, `user`, scope content and controls; system parts stay native.
9. **A product to replace or follow:** "an alternative to X", "like X, but", "our own X". What people can do there, never how it looks: `intake/questions.md` → A product to replace.

Untouched framework defaults are unset, not a design: stock shadcn, Tailwind indigo, the Flutter or Compose template purple. Platform system colors used as-is are a design choice: lock them as "platform default".

## Market signals

Signals suggest a market, never decide one (`intake/market.md → Choose`). Each keeps its basis.

- **Product** first: `settings.market`, the audience named, i18n config and locale files, strings, currency, payment methods, tax and legal terms, address and phone formats, the domain, store listings.
- **Environment** second: time zone, OS locale, a location the user states. A language alone, or a UTC offset several countries share, points nowhere.
- Never geolocate or look up an IP. Never save the raw signal. Only the chosen market and a rejected one go in DESIGN.md.
- **Does the country change the result?** Money, addresses, law, script or the product's language depend on it (a shop, booking, delivery, payment, tax, health, government): `intake/market.md`. Else one line, tagged `[suggested]`, and no file: `Market: global (en-US), nothing here depends on a country. Say so if it does.`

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
- Named screen `planned` in the Screens index, or not in it: `tune` (`modes/scopes.md → New screen`); build it when asked.
- Named screen `designed`, `built`, `verified` or `code only`: `tune` to finish or change it.
- No screen named: `tune`, asking which planned screen (`modes/scopes.md → Next screen`).

## Lock

A found design is locked: suggestions extend it, never replace it. No value is invented over it.

- Record exact values, never "close to", each with its source (`file:line`, URL or attachment name).
- A missing role derives from the locked set (a dark neutral from the brand hue), labeled *derived*. A gap it can't settle: one question, **Recommended** answer.
- Conflicts: `rules/base.md → Precedence`. Skip every question the lock answers; say "locked from <source>".
- Locked means not re-asked, never closed. The user can reopen any locked value any time: `tune` for one slot, `reshape` for many; state the cost once. Nothing reopens a lock on its own.
- Partial design: lock what exists. The direction pick runs only for open slots.

## Inventory

Report first, as a statement, headed by the route line (`SKILL.md → Route line`). Nothing found: one line, "No existing design". A found design: the form in `intake/project.md` → Inventory. The market always shows its origin.

## Intent or craft

- **Intent:** what the user wants: screens, features, content, audience, top tasks and their frequency, which part changes and how far, direction among real alternatives, palette, look, any departure from a platform convention. Never assumed. Take it from the request, an attachment, the codebase or the library, tagged with its source; else offer options before building.
- **Craft:** how to do it well: spacing, focus rings, state coverage, feedback and undo, form mechanics, transitions, platform conventions, the accessibility floor. Apply it, tag `[default]` (never intent, `rules/base.md → Origin tags`), don't ask.

## Plain words

Everyday words that name a scope of `tune`.

| they say | scope |
|---|---|
| too boring, too much, too busy; bolder, calmer, simpler, "make it pop" | `order` |
| "ready to ship?", polish, finish, final pass | `finish` |
| "stress test", "edge cases", "will it hold up?" | `stress` |
| "it's for Germany" | `market` |
| "unify our buttons", "make them all the same" | `unify` |
| "show me 3 versions", options, variants of a part | `versions` |

Said about the whole product: `intake/questions.md` → Redesign. "Less colorful": `color`. Two rows fit: the one that fixes their reason; say which.

## Turns

- Ask only what changes the result; never a fixed questionnaire. Never ask what the request, an attachment, the codebase, the locked design or the profile answers.
- **Routing question:** one turn, at most four open decisions, most consequential first: scope and top tasks (with the three groups of a product to replace), mode, targets, surface, posture, market, the look (`intake/look.md`), unsure levels, the output when unclear (`intake/host.md` → When to ask), the web archetype shortlist (structure open).
- Every decision line counts toward the four, a Market line too (when to ask it: Market signals). `tune` asks it only for `tune · market`, or for a part bound to a market with no `settings.market`, or one still `detected` or `suggested`. Over four: scope first, then the most consequential; the rest is overflow.
- **Overflow** intent rides extra lines in the direction pick (mirror: the report question). No pick (tune), or previews need the answer: one short second turn, overflow only.
- Bundle conditional choices: "if you pick 2: serif display, or headlines only?".
- New design budget: routing, direction pick, pilot confirmation. One more only for overflow. Pilot revisions the user asks for are not intake.
- No pilot, final prompt or build while an intent decision is open. Unattended: `rules/base.md → Unattended`.

## Voice

- Mirror the user's language. Bilingual only when asked or clearly useful.
- Concrete interface terms, not mood labels; the user's own word for the look stays beside them. Questions, confirmations and option lines in full sentences.
- Options combine; skip irrelevant ones.
