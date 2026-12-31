# Direction pick

One question turn settles every open visual slot of a new design. A **bundle** answers them all at once, grown from one reading of the subject.

## When

- `sketch` on a new design, or a pilot pending without a pick. `reshape`: reopened slots. Code-only or partial design: bundles vary only the open slots.
- Never on a confirmed library (except reshape slots), in `tune` or in `continue`. Color-only change: `direction/palette.md` → Change.
- **One open slot:** bundles are that slot's options (palette: `direction/palette.md` → Build), still with a recommendation and mixing.
- **Native targets:** the platform system is fixed; bundles vary only the brand layer (`platforms/multi-target.md` → Brand layer vs platform layer). Bundle 1 is **Recommended**: the platform system with a brand accent, or, when `settings.look` is `reference` or `custom`, carrying that brand layer.

## Build bundles

Each stub reading (`direction/brief.md`) becomes one bundle, named for its reading ("the chart table"), never a style label. It carries one value per open slot:

| slot | bundle carries | options from |
|---|---|---|
| reference | its lesson: a reference and what it teaches, the platform system, or custom | Reference, below |
| palette | one complete role set, source named | `direction/palette.md` → Build |
| type | faces by role, the voice's visible consequence (x-height, contrast, weight range) | Type, below |
| shape and density | radius scale, spacing rhythm, card usage, density level | the density the context points to |
| lead and moment | what gets the most weight in the first view, and what happens at the key step; a page without a job: visible hierarchy and emphasis | Lead, below |
| icon set (web only) | set, style, why it fits the type and shape | `elements/icon-sets.md`. Native: the platform set, locked |
| signature idea | a subject move visible in the first viewport; Bold adds a motion counterpart | the reading |

- **Reference:** a product or design system the user names, or one whose lesson fits ("Carbon: density and grid discipline"). Lessons, not looks: signature moves stay with their brand. A reference never lifts a Hard tell, even when locked. Its values come from its official source, or are marked ◌ (`rules/base.md` → Missing facts).
- **Type:** pairing (one sans · serif display with sans body · sans with monospace for technical content) and voice. Name a typeface only when the user supplied it, a lock or reference uses it, or licensing is understood and the target provides it. Never default to the reflex faces in `rules/anti-slop.md`. Proprietary or unlicensed face: an open fallback, never Inter by reflex.
- **Where to look, by voice.** Web and brand type only. Starting points under an open license ✓, never a default: calm: Source Sans 3, Nunito Sans, Literata · exact: IBM Plex Sans, Public Sans, Atkinson Hyperlegible Next · warm: Alegreya Sans, Bitter, Vollkorn · loud: Archivo at its wide end, Big Shoulders, Anybody. A different one in each bundle; your first thought needs a reason from the subject. Before you name a face, check its license file (free to use is not free to embed) and that it has every letter of the product's languages.
- Show the range with its reason and tag, so the user can change it: `Range: Distinct — [suggested] a marketing site; say Safe or Bold to change`. Count: `direction/range.md` → Range.
- New project: show and confirm the border policy with the pick (`rules/anti-slop.md` → Hard tells, item 1).
- State each locked slot once ("type locked from `src/styles/fonts.css:4`"); it is identical in every bundle.

**Diversity.** Vary at least two open axes: lead, hue or neutral temperature, type voice, shape, density. A screen with a job: lead is one of them (Lead, below). One open slot: vary only it, meaningfully. Never force a difference by breaking a lock.

**Not bundle axes** (identical in every bundle):
- **Theme strategy** follows the scene, not the look: one line on who uses it, where and in what light ("a cook, bright kitchen, wet hands": light); asked once, same turn, web only: light only · dark only · **both (Recommended)**. Both: follow the system setting with a manual override (**Recommended**) · default light with a toggle · default dark with a toggle. Skip when a lock settles it or on a native target (both themes, following the system). Sample pages show both themes when both could ship.
- **Layout archetype**, **content and scope** come from routing; a bundle may bend the archetype. Open intent rides as extra lines; never invent content to settle it.
- **Skeleton** follows the Conventions line. Bundles differ in lead, composition and skin, never in where navigation sits or how a standard task works.
- **Icon placement:** each set previews at the Recommended or locked level, marked "icon preview"; the pilot confirms the level.
- **Market:** script, direction, color meanings and formats.

**Levels** (range, density, icons, motion): confident ones are stated here with their reason; unsure ones share one line of this turn (`intake/questions.md` → Levels). A density bundles vary on stays one the context supports (`rules/comfort.md` → Levels).

## Lead

For every screen with a job (`products/index.md` → Job). The lead comes from the job's Can lead line. The moment is what the person sees just before or after the last tap.

- **Work tools, dashboards and app screens:** at least two of the three bundles lead with something different. Three re-colored copies are one option.
- **Navigation stays:** the shell, menu, back, form pattern, tables, dialogs and shortcuts are identical in every bundle (Not bundle axes, above). On a native target the lead changes the content area only.
- Whatever leads, the top three tasks stay as close as before, and the other parts stay on the screen or one labelled step away.
- The small screen shows the lead first, not a squeezed desktop. Say what comes first there.
- Only one lead makes sense: say so in one line and vary the moment instead. Never force a worse lead to look different.
- On the card: "Leads with the next patient; finishing one brings the next to the same place."

## Pre-check

Plan-check each bundle lightly before offering it (`direction/plan-check.md` → Plan check, items 1, 3, 4, 7, 8, 9, plus the trend and market lines). Replace one that fails; never offer slop.

## Show and ask

One response:

1. **Bundle cards,** as text: name, lesson (with its source), palette with roles, hex and contrast pass or fail, lead and moment, type pair, shape and density, web icon set, signature idea. One **Recommended** (`intake/questions.md` → Options). The recommended one also comes as a small sample: one part of the screen that shows its lead, with palette, type and shape, no frame around it. Say in the same line that a picture pulls the choice: "I drew the one I'd pick. That makes it look stronger than the others, so say if you want all three drawn the same way." Nothing can show a picture here: cards only.
2. **Sample pages** of every bundle, only when the user asks to see them, or asked for a mockup or preview at the start: one small self-contained HTML page per bundle, with this app's content: key color roles on a nav bar, actions, a list row, a focused field and status labels; headline and paragraph in its type; shape scale on a card and a control; real rows at its density; a light/dark toggle; its glyphs in icon-preview placements. Controls meet the floor: never judge a look that couldn't ship. Scan them first (`checks/quick-check.md` → 1. Scan); fix any Hard tell. Show them in the place `intake/host.md` names. In a project: `previews/direction-<n>.html` in the design folder (`settings.library`, else `docs/designs/`), deleted after the pick unless kept.
3. **One question:** pick one · mix ("palette from 2, type from 1") · pick two to see both as pilots · describe another direction. Offer "pick two" only when two bundles are real alternatives.
4. **Same turn:** theme strategy when open, remaining intent (imagery and existing assets, device priority, gated topics when signaled), each with a **Recommended** answer. A question for one bundle only is a conditional line. Never ask about craft.

Re-check a mix before it locks: contrast, a type pairing that holds, no soft-tell stack. Failing: say so in one line, offer the closest passing mix.

## Lock

- **Reference:** its lesson, and only values read at its official source; the rest stays ◌.
- **Palette:** `direction/palette.md` → Lock; `Source:` names the bundle (`delivery/design-md.md`).
- **Type, shape, density, lead:** `[user]`. **Icon set** (web): `[user]`, in `settings.icon-set`.
- **Signature idea:** the full brief's candidate signature.
- **Bundles not picked:** listed in Build Notes and `color-palette.md`; never reused unless the user asks.
- **Two picked:** nothing locks; both go to the pilot, whose pick locks one, or a mix.

Locked slots are never re-picked on their own (`intake/request.md` → Lock); the user changes one at the pilot (`modes/sketch.md` → Pilot) or later through `tune`. Unattended (`rules/base.md` → Unattended): deliver cards and same-turn questions without the sample, then stop.

## Returning here

Pilot answer "a different direction": return with every standing decision and fresh bundles for the reopened slots. Never offer the rejected bundle again.
