# Direction pick

One question turn settles every open visual slot of a new design together.

A **bundle** is one coherent answer to all open slots: a reference lesson, a palette, a type pairing, shape and density, an icon set on the web, and a signature idea, all grown from one reading of the subject. The user judges bundles by looking, not by reading a list of separate choices.

## When

- `sketch` on a new design or a pilot pending without a pick. `reshape` for reopened slots.
- A code-only or partial design: bundles vary only the open slots.
- Never on a confirmed library (except reshape slots). Never in `tune` or `continue`. Color-only change: `_shared/direction/palette.md` → Change.
- **One open slot:** the bundles are that slot's options. Palette only: `_shared/direction/palette.md` → Build. Reference only: `_shared/references/index.md`. Still one turn, sample pages, a recommendation, mixing.
- **Native targets:** the platform system is fixed and **Recommended**. Bundles vary only the brand layer (`_shared/multi-target.md` → Brand layer). Bundle 1 is the platform system with a brand accent, or, when `settings.look` is `reference` or `custom`, the platform system carrying that brand layer; that bundle is the Recommended one.

## Slots

| slot | options come from |
|---|---|
| reference | `_shared/references/index.md`, offered as the lesson it teaches; "custom" is valid |
| palette | `_shared/direction/palette.md` → Build: one complete role set per bundle |
| type | pairing and voice (`_shared/direction/intake.md` → Typography); faces by role, licensing per `_shared/references/index.md` → Lock-in |
| shape and density | radius scale; density within the posture's range; card usage |
| composition character | `_shared/direction/intake.md` → Composition |
| icon set (web only) | `_shared/icons.md` → Set: one per bundle, matched to its type and shape. Native: the platform set, locked |

- Show the range and its origin.
- New project: show the border policy with the direction. Structural by default. Strict **Recommended** when memory has the matching Never rule. Confirm it with the pick.
- State every locked slot once: "type locked from `src/styles/fonts.css:4`". A locked value is identical in every bundle.

**Not bundle axes:**
- **Theme strategy** depends on the audience, not the look. Asked once in the same turn. Sample pages show both themes when both could ship.
- **Layout archetype** is picked in routing and shared by all bundles. Each bundle may bend it differently.
- **Content and scope** come from routing. Outstanding intent rides as extra lines. Never invent content to settle it.
- **The skeleton** follows the Conventions line in every bundle. Bundles differ in composition and skin, never in how a standard task works.
- **Icon placement:** preview each set at the Recommended or locked level on matching slots, marked "icon preview". The level is confirmed at the pilot.
- **The market:** script, direction, color meanings and formats never vary between bundles.

**Posture bounds density.** The Posture line sets the levels bundles may use (`_shared/craft/comfort.md` → Levels). The Market line can narrow it. Web default `regular`. Memory may make another level **Recommended**, always inside the range.

## Build bundles

Each of the stub's readings becomes one bundle (`_shared/direction/brief.md`). Each bundle has:

- **Name:** its reading ("the chart table", "the harbour signal board"). Never a style label.
- **Lesson:** the reference and what it teaches ("Carbon: density and grid discipline"), the platform system, or custom.
- **Palette:** built per `_shared/direction/palette.md` → Build, source named.
- **Type:** faces by role, with the voice's visible consequence (x-height, contrast, weight range).
- **Shape and density:** radius scale, spacing rhythm, card usage, density level.
- **Icon set** (web): set, style, and why it fits this bundle's type and shape.
- **Signature idea:** a subject move visible in the first viewport. Bold adds a motion counterpart.

**Diversity.** Vary at least two open axes: hue or neutral temperature, type voice, shape, density, composition. Sovereign tools: prefer hue, type and shape. One open slot: vary only that slot, meaningfully. Never force a difference by breaking a lock.

Count by range (`_shared/direction/creativity.md` → Range): Safe and Distinct 3, Bold 3 plus an **Outlier** (never Recommended unless the user asked for bold).

## Pre-check

A light plan check on each bundle before it is offered (`_shared/craft/anti-slop.md` → Plan check, items 1, 3, 4, 7, 8, plus the trend and market lines). A bundle that fails is replaced. The user is never offered slop to choose from.

## Show and ask

One response:

1. **Bundle cards.** Name, lesson (with the trend or store source when one shaped it), palette strip with contrast pass or fail, type pair, shape and density, icon set on the web, signature idea. One **Recommended**, with a reason tied to this app. When a `memory.md` line decided it, say so: "you chose compact density on your last two dashboards".
2. **Sample pages.** One small self-contained HTML page per bundle, with this app's own content: the palette sample (`_shared/direction/palette.md` → Show), a headline and paragraph in the bundle's type, the shape scale on a card and a control, a few real rows at the bundle's density, a light/dark toggle, the bundle's glyphs in the icon-preview placements. Controls meet the floor, so the user never judges a look that couldn't ship. Run `scripts/slop-scan.mjs` on the pages first; fix any Hard tell. Save to `previews/direction-<n>.html` in the library folder (`settings.library`, else `docs/designs/`) when writable (delete after the pick unless the user keeps them), else deliver as files or artifacts. Side-by-side screenshots when tools allow.
3. **One question.** Pick one · mix ("palette from 2, type from 1") · pick two to see both as pilots · describe another direction. Offer "pick two" only when two bundles are real alternatives.
4. **Same turn:** theme strategy when open (`_shared/direction/intake.md` → Theme), remaining intent (imagery and existing assets, device priority, gated topics when signaled), each with a **Recommended** answer. A question that matters for one bundle only is a conditional line. Craft is never asked.

A mix is re-checked before it locks: contrast, a type pairing that holds, no soft-tell stack. A failing mix: say so in one line, give the closest passing mix.

## Lock

- **Reference:** `_shared/references/index.md` → Lock-in.
- **Palette:** `_shared/direction/palette.md` → Lock. `Source:` reads "picked by user on <date>, direction bundle <n>, from <source>".
- **Type, shape, density, character:** `[user]`.
- **Icon set** (web): `[user]`, written to `settings.icon-set`.
- **Signature idea:** the candidate signature for the full brief.
- **Bundles not picked:** listed in Build Notes and `color-palette.md`. Never reused unless the user asks.
- **User store:** nothing saved at the pick. Saved at pilot confirmation.
- **Two picked:** nothing locks yet. Both go to the pilot. The pilot pick locks one, or a mix.

Once locked, no later step re-picks a slot on its own. The user can change one at the pilot (`_shared/library/library.md` → Pilot) or later through `tune` (`kernel/detect.md` → Lock).

Unattended: nothing locks. Deliver the cards, sample pages and same-turn questions, stop.

## Returning here

The pilot's answer is "a different direction": come back with every decision that still stands. Fresh bundles for the reopened slots. Never offer the rejected bundle again.
