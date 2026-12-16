# Direction pick

One question turn settles every open visual slot of a new design. A **bundle** answers all open slots at once (reference lesson, palette, type pairing, shape and density, web icon set, signature idea), grown from one reading of the subject. The user judges bundles by looking, not by reading separate choices.

## When

- `sketch` on a new design, or a pilot pending without a pick. `reshape` for reopened slots. Code-only or partial design: bundles vary only the open slots.
- Never on a confirmed library (except reshape slots). Never in `tune` or `continue`. Color-only change: `direction/palette.md` → Change.
- **One open slot:** the bundles are that slot's options (palette: `direction/palette.md` → Build; reference: `references/index.md`). Still one turn, sample pages, a recommendation, mixing.
- **Native targets:** the platform system is fixed and **Recommended**; bundles vary only the brand layer (`platforms/multi-target.md` → Brand layer vs platform layer). Bundle 1, the Recommended one, is the platform system with a brand accent, or, when `settings.look` is `reference` or `custom`, carrying that brand layer.

## Slots

| slot | options come from |
|---|---|
| reference | `references/index.md`, offered as its lesson; "custom" is valid |
| palette | `direction/palette.md` → Build: one complete role set per bundle |
| type | pairing and voice (`direction/intake.md` → Typography); faces by role, licensing per `references/index.md` → Lock-in |
| shape and density | radius scale; density within the posture's range; card usage |
| composition character | `direction/intake.md` → Composition |
| icon set (web only) | `craft/icons.md` → Set: one per bundle, matched to its type and shape. Native: the platform set, locked |

- Show the range and its origin.
- New project: show the border policy with the direction: Structural by default, Strict **Recommended** when memory has the matching Never rule. Confirm it with the pick.
- State each locked slot once ("type locked from `src/styles/fonts.css:4`"). A locked value is identical in every bundle.

**Not bundle axes** (identical in every bundle):
- **Theme strategy** follows the audience, not the look; asked once in the same turn. Sample pages show both themes when both could ship.
- **Layout archetype** comes from routing; each bundle may bend it.
- **Content and scope** come from routing; outstanding intent rides as extra lines. Never invent content to settle it.
- **Skeleton** follows the Conventions line. Bundles differ in composition and skin, never in how a standard task works.
- **Icon placement:** preview each set at the Recommended or locked level on matching slots, marked "icon preview"; the pilot confirms the level.
- **Market:** script, direction, color meanings and formats.

**Posture bounds density** (`craft/comfort.md` → Levels); the Market line can narrow it. Web default `regular`. Memory may make another level **Recommended**, always inside the range.

## Build bundles

Each stub reading (`direction/brief.md`) becomes one bundle:

- **Name:** its reading ("the chart table", "the harbour signal board"), never a style label.
- **Lesson:** a reference and what it teaches ("Carbon: density and grid discipline"), the platform system, or custom.
- **Palette:** per `direction/palette.md` → Build, source named.
- **Type:** faces by role, with the voice's visible consequence (x-height, contrast, weight range).
- **Shape and density:** radius scale, spacing rhythm, card usage, density level.
- **Icon set** (web): set, style, and why it fits the bundle's type and shape.
- **Signature idea:** a subject move visible in the first viewport; Bold adds a motion counterpart.

**Diversity.** Vary at least two open axes: hue or neutral temperature, type voice, shape, density, composition. Sovereign tools: prefer hue, type and shape. One open slot: vary only it, meaningfully. Never force a difference by breaking a lock.

Count: Safe and Distinct 3; Bold 3 plus an **Outlier** (`direction/creativity.md` → Range).

## Pre-check

Plan-check each bundle lightly before offering it (`craft/anti-slop.md` → Plan check, items 1, 3, 4, 7, 8, plus the trend and market lines). Replace one that fails; never offer slop.

## Show and ask

One response:

1. **Bundle cards:** name, lesson (with any trend or store source), palette strip with contrast pass or fail, type pair, shape and density, web icon set, signature idea. One **Recommended**, with a reason tied to this app; name a deciding `memory.md` line ("you chose compact density on your last two dashboards").
2. **Sample pages:** one small self-contained HTML page per bundle, with this app's content: palette sample (`direction/palette.md` → Show), headline and paragraph in its type, shape scale on a card and a control, a few real rows at its density, a light/dark toggle, its glyphs in the icon-preview placements. Controls meet the floor: never judge a look that couldn't ship. Run `scripts/slop-scan.mjs` first; fix any Hard tell. Save to `previews/direction-<n>.html` in the library folder (`settings.library`, else `docs/designs/`) when writable, deleted after the pick unless kept; else deliver as files or artifacts. Side-by-side screenshots when tools allow.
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

Once locked, no later step re-picks a slot on its own. The user can change one at the pilot (`library/library.md` → Pilot) or later through `tune` (`core/ask.md` → Lock).

Unattended: nothing locks. Deliver cards, sample pages and same-turn questions, then stop.

## Returning here

Pilot answer "a different direction": return with every standing decision and fresh bundles for the reopened slots. Never offer the rejected bundle again.
