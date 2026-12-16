# Direction pick

One question turn settles every open visual slot of a new design. A **bundle** answers all open slots at once, grown from one reading of the subject. The user judges bundles by looking, not by reading separate choices.

## When

- `sketch` on a new design, or a pilot pending without a pick. `reshape`: reopened slots. Code-only or partial design: bundles vary only the open slots.
- Never on a confirmed library (except reshape slots), in `tune` or in `continue`. Color-only change: `direction/palette.md` → Change.
- **One open slot:** the bundles are that slot's options (palette: `direction/palette.md` → Build; reference: `references/index.md`). Still one turn, sample pages, a recommendation, mixing.
- **Native targets:** the platform system is fixed; bundles vary only the brand layer (`platforms/multi-target.md` → Brand layer vs platform layer). Bundle 1 is **Recommended**: the platform system with a brand accent, or, when `settings.look` is `reference` or `custom`, carrying that brand layer.

## Build bundles

Each stub reading (`direction/brief.md`) becomes one bundle, named for its reading ("the chart table"), never a style label. It carries one value per open slot:

| slot | bundle carries | options from |
|---|---|---|
| reference | its lesson: a reference and what it teaches, the platform system, or custom | `references/index.md` |
| palette | one complete role set, source named | `direction/palette.md` → Build |
| type | faces by role, the voice's visible consequence (x-height, contrast, weight range) | `direction/intake.md` → Typography; licensing `references/index.md` → Fonts |
| shape and density | radius scale, spacing rhythm, card usage, density level | density within the posture's range |
| composition character | visible hierarchy and emphasis | `direction/intake.md` → Composition |
| icon set (web only) | set, style, why it fits the type and shape | `craft/icons.md` → Set. Native: the platform set, locked |
| signature idea | a subject move visible in the first viewport; Bold adds a motion counterpart | the reading |

- Show the range and its origin. Count: `direction/creativity.md` → Range.
- New project: show the border policy with the direction: Structural by default, Strict **Recommended** when memory has the matching Never rule. Confirm it with the pick.
- State each locked slot once ("type locked from `src/styles/fonts.css:4`"). A locked value is identical in every bundle.

**Diversity.** Vary at least two open axes: hue or neutral temperature, type voice, shape, density, composition. Sovereign tools: prefer hue, type and shape. One open slot: vary only it, meaningfully. Never force a difference by breaking a lock.

**Not bundle axes** (identical in every bundle):
- **Theme strategy** follows the audience, not the look; asked once in the same turn. Sample pages show both themes when both could ship.
- **Layout archetype** comes from routing; each bundle may bend it.
- **Content and scope** come from routing; outstanding intent rides as extra lines. Never invent content to settle it.
- **Skeleton** follows the Conventions line. Bundles differ in composition and skin, never in how a standard task works.
- **Icon placement:** preview each set at the Recommended or locked level on matching slots, marked "icon preview"; the pilot confirms the level.
- **Market:** script, direction, color meanings and formats.

**Posture bounds density** (`craft/comfort.md` → Levels); the Market line can narrow it. Web default `regular`. Memory may make another level **Recommended**, always inside the range.

## Pre-check

Plan-check each bundle lightly before offering it (`craft/anti-slop.md` → Plan check, items 1, 3, 4, 7, 8, plus the trend and market lines). Replace one that fails; never offer slop.

## Show and ask

One response:

1. **Bundle cards:** name, lesson (with any trend or store source), palette strip with contrast pass or fail, type pair, shape and density, web icon set, signature idea. One **Recommended** (`core/ask.md` → Options); name a deciding `memory.md` line ("you chose compact density on your last two dashboards").
2. **Sample pages:** one small self-contained HTML page per bundle, with this app's content: palette sample (key roles on a nav bar, actions, a list row, a focused field, status labels), headline and paragraph in its type, shape scale on a card and a control, a few real rows at its density, a light/dark toggle, its glyphs in the icon-preview placements. Controls meet the floor: never judge a look that couldn't ship. Run `scripts/slop-scan.mjs` first; fix any Hard tell. Save to `previews/direction-<n>.html` in the library folder (`settings.library`, else `docs/designs/`) when writable, deleted after the pick unless kept; else deliver as files or artifacts. Side-by-side screenshots when tools allow.
3. **One question:** pick one · mix ("palette from 2, type from 1") · pick two to see both as pilots · describe another direction. Offer "pick two" only when two bundles are real alternatives.
4. **Same turn:** theme strategy when open (`direction/intake.md` → Theme), remaining intent (imagery and existing assets, device priority, gated topics when signaled), each with a **Recommended** answer. A question for one bundle only is a conditional line. Never ask about craft.

Re-check a mix before it locks: contrast, a type pairing that holds, no soft-tell stack. A failing mix: say so in one line, offer the closest passing mix.

## Lock

- **Reference:** `references/index.md` → Lock-in.
- **Palette:** `direction/palette.md` → Lock. `Source:` reads "picked by user on <date>, direction bundle <n>, from <source>".
- **Type, shape, density, character:** `[user]`. **Icon set** (web): `[user]`, in `settings.icon-set`.
- **Signature idea:** the full brief's candidate signature.
- **Bundles not picked:** listed in Build Notes and `color-palette.md`; never reused unless the user asks.
- **User store:** nothing saved at the pick; saved at pilot confirmation.
- **Two picked:** nothing locks; both go to the pilot, whose pick locks one, or a mix.

Locked slots are never re-picked on their own (`core/ask.md` → Lock); the user changes one at the pilot (`library/library.md` → Pilot) or later through `tune`. Unattended (`core/rules.md` → Unattended): deliver cards, sample pages and same-turn questions, then stop.

## Returning here

Pilot answer "a different direction": return with every standing decision and fresh bundles for the reopened slots. Never offer the rejected bundle again.
