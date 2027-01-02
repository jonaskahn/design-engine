# Direction pick

One question turn settles every open visual slot. A **bundle** answers them all at once, grown from one reading of the subject.

## When

- `sketch` on a new design, or a pilot pending without a pick. `reshape`: reopened slots. Code-only or partial design: bundles vary only the open slots.
- Never on a confirmed library (except reshape slots), in `tune` or in `continue`. Color-only change: `direction/palette-change.md` → Change.
- **One open slot:** bundles are that slot's options (palette: `direction/palette.md` → Build), still with a recommendation and mixing.
- **Native targets:** the platform system is fixed; bundles vary only the brand layer (`platforms/multi-target.md` → Brand layer vs platform layer). Bundle 1 is **Recommended**, with gray drafts only after them (`direction/first-view.md` → Drafts): the platform system with a brand accent, or, when `settings.look` is `reference`, `custom` or `mixed`, carrying that brand layer. The request names a look: all three are readings of it in the brand layer, none is the plain system.

## Build bundles

Each stub reading (`direction/brief.md`) becomes one bundle, named for its reading ("who is still here"), never a style label. The request names a look: the bundles are three readings of that word, never that word beside two looks nobody asked for (`direction/character.md` → Named look). Each carries one value per open slot:

| slot | bundle carries | options from |
|---|---|---|
| reference | its lesson: a reference and what it teaches, the platform system, or custom | Reference, below |
| palette | one complete role set, source named | `direction/palette.md` → Build |
| type | faces by role, the voice's visible consequence (x-height, contrast, weight range) | Type, below |
| shape and density | radius scale, spacing rhythm, card usage, density level | the density the context points to |
| first answer | the question the first view answers, and what follows; a page without a comparison: hierarchy and emphasis | `direction/first-view.md` |
| icon set (web only) | set, style, why it fits the type and shape | Open icon sets, below. Native: the platform set, locked |
| signature idea | a subject move visible in the first viewport; on a screen with a comparison it draws that; Bold adds a motion counterpart | the reading |

- **Reference:** a product or design system the user names, or one whose lesson fits ("Carbon: density and grid discipline"). Lessons, not looks: signature moves stay with their brand. A reference never lifts a Hard tell, even when locked. Its values come from its official source, or are marked ◌ (`rules/base.md` → Missing facts).
- **Type:** pairing (one sans · serif display with sans body · sans with monospace for technical content) and voice. Name a typeface only when the user supplied it, a lock or reference uses it, or licensing is understood and the target provides it. Never default to the reflex faces in `rules/anti-slop.md`. Proprietary or unlicensed face: an open fallback, never Inter by reflex.
- **Where to look, by voice.** Web and brand type only. Starting points under an open license ✓, never a default: calm: Source Sans 3, Nunito Sans, Literata · exact: IBM Plex Sans, Public Sans, Atkinson Hyperlegible Next · warm: Alegreya Sans, Bitter, Vollkorn · loud: Archivo at its wide end, Big Shoulders, Anybody. A different one in each bundle; your first thought needs a reason from the subject. Before you name a face, check its license file (free to use is not free to embed) and that it has every letter of the product's languages.
- Show the Range line (`direction/brief.md` → Range), with "say Safe or Bold to change"; it sets the count.
- New project: show and confirm the border policy with the pick (`rules/anti-slop.md` → Hard tells, item 1).
- State each locked slot once ("type locked from `src/styles/fonts.css:4`"); it is identical in every bundle.

**Diversity.** Vary at least two open axes: first answer, hue or neutral temperature, where the color lives, type voice, shape, density. A screen with a comparison: the first answer is one of them (`direction/first-view.md` → First answer). One open slot: vary only it, meaningfully. Never force a difference by breaking a lock.

**Not bundle axes** (identical in every bundle):
- **Theme strategy** is the person's, not the look's: their device already says it. Asked once, same turn, web only: **both, following the system setting, with a switch (Recommended)** · light only · dark only. One theme alone needs a reason: nobody there can change it (a wall screen, a till), or pictures are judged on a dark surround. Then: mostly text is light, which most people read faster (NN/g). Never dark because the product is technical. Skip when a lock settles it or on a native target (both themes, following the system). Sample pages show both themes when both could ship.
- **Layout archetype**, **content and scope** come from routing; a bundle may bend the archetype. Open intent rides as extra lines; never invent content to settle it.
- **Skeleton** follows the Conventions line. Bundles differ in first answer, composition and skin, never in where navigation sits or how a standard task works.
- **Icon placement:** each set previews at the Recommended or locked level, marked "icon preview"; the pilot confirms the level.
- **Market:** script, direction, color meanings and formats.

**Levels** (range, density, icons, motion): confident ones are stated here with their reason; unsure ones share one line of this turn (`intake/questions.md` → Levels). A density bundles vary on stays one the context supports (`rules/comfort.md` → Levels).

## Open icon sets

For a web target whose set is still open. Each bundle names one, matched to its type and shape:
- **stroke** near the body text's stem weight at icon size: pairing in `ICONS` (`rules/numbers.md`); heavier type wants a heavier stroke or the filled style;
- **corners and terminals** follow the shape scale: rounded joins with rounded radii, mitred with square;
- **filled companion** exists when selected states need one.

Open sets (confirm license before shipping):
- Material Symbols (Apache 2.0): variable fill, weight, grade, optical size; broadest coverage.
- Phosphor (MIT): six weights incl. duotone; friendly.
- Tabler (MIT): 2 px stroke, technical.
- Heroicons (MIT): outline, solid, mini; small and tight.
- Fluent UI System Icons (MIT), Carbon icons (Apache 2.0), Iconoir (MIT), Remix Icon (its own license since January 2026: read it), Radix Icons (MIT, 15 px grid, small).
- Lucide (ISC): good, and the shadcn default. Needs a reason (`elements/icons.md` → Per target).

A lock, or a reference with its own set (Carbon, Polaris, Primer Octicons, Spectrum, Atlassian, Gestalt), uses that set. Never copy a brand's proprietary set into another product.

## Pre-check

Plan-check each bundle lightly before offering it (`direction/plan-check.md` → Plan check, items 1, 3, 4, 7, 8, 9, plus the trend and market lines). Replace one that fails; never offer slop.

## Show and ask

One response:

1. **Bundle cards,** as text: name, lesson (with its source), palette with roles, hex and contrast pass or fail, first answer, type pair, shape and density, web icon set, signature idea. One **Recommended** (`intake/questions.md` → Options). A new app's main screen: the three gray first views beside the cards (`direction/first-view.md` → Drafts), the recommended one in color too. Else a small sample of the recommended one: the part that shows its first answer, no frame around it. Say that color pulls the choice: "I colored the one I'd pick, which makes it look stronger. Want all three in color?" No place to show a picture: cards only.
2. **Sample pages** of every bundle, only when the user asks to see them, or asked for a mockup or preview at the start: one small self-contained HTML page per bundle, with this app's content: key color roles on a nav bar, actions, a focused field and status labels; headline and paragraph in its type; a card and a control; real rows at its density; a light/dark toggle; its glyphs in icon-preview placements. Controls meet the floor: never judge a look that couldn't ship. Scan them first (`checks/quick-check.md` → 1. Scan); fix any Hard tell. Show them in the place `intake/host.md` names. In a project: `previews/direction-<n>.html` in the design folder (`settings.library`, else `docs/designs/`), deleted after the pick unless kept; the drafts the same, as `previews/drafts.html`.
3. **One question:** pick one · mix ("palette from 2, type from 1") · pick two to see both as pilots · describe another direction. Offer "pick two" only for real alternatives.
4. **Same turn:** theme strategy when open, remaining intent (imagery and existing assets, device priority, gated topics when signaled), each with a **Recommended** answer. Never ask about craft.

Re-check a mix before it locks (readings of a named look: one source leads, the other gives single values): contrast, a type pairing that holds, no soft-tell stack. Failing: say so in one line, offer the closest passing mix.

## Lock

- **Reference:** its lesson, and only values read at its official source; the rest stays ◌.
- **Palette:** `direction/palette.md` → Lock; `Source:` names the bundle (`delivery/design-md.md`).
- **Type, shape, density, first answer:** `[user]`. **Icon set** (web): `[user]`, in `settings.icon-set`.
- **Signature idea:** the full brief's candidate signature.
- **Bundles not picked:** listed in Build Notes and `color-palette.md`; never reused unless the user asks.
- **Two picked:** nothing locks; both go to the pilot, whose pick locks one, or a mix.

Locked slots are never re-picked on their own (`intake/request.md` → Lock); the user changes one at the pilot (`modes/sketch.md` → Pilot) or later through `tune`. Unattended (`rules/base.md` → Unattended): deliver cards, drafts and same-turn questions without the color sample, then stop.

## Returning here

Pilot answer "a different direction": return with every standing decision and fresh bundles for the reopened slots. Never offer the rejected bundle again.
