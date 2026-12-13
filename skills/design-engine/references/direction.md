# Direction Pick

One question turn settles every open visual slot of a new design together. It replaces what used to be separate turns: a reference offer, palette options, the theme question, the visual half of the interview, and the "two directions?" question before the pilot.

A **bundle** is one coherent answer to all of the open slots at once: a reference lesson, a palette, a type pairing, shape and density, and a signature idea, all grounded in one reading of the subject's world. The user judges bundles by looking at them, not by reading a list of separate choices.

## When

- `sketch` on a new design or a pending pilot without a pick; `reshape` when Preserve and Depth reopen slots (`SKILL.md` step 5).
- A **code-only** or partial design with open slots: the bundles vary only those slots.
- Skip on confirmed libraries except for reopened slots in reshape. No pick in tune or continue on a locked design. Color-only changes use `palette.md` §5.

**One open slot.** When only one slot is open, the bundles are simply that slot's options: palette options per `palette.md` §2–3 when only color is open (use the range count for a direction pick), or references per `design-references.md` when only the reference is open. Everything else here still holds: one turn, sample pages, a recommendation, mixing.

**Native targets.** The platform's own system is fixed and **Recommended** (`design-references.md`). Bundles vary only the brand layer (accent, type for brand moments, illustration, density where the platform allows it), and bundle 1 is the platform system with a brand accent.

## 1. List the open slots

| slot | where its options come from |
|---|---|
| reference | `design-references.md`, offered as the lesson it teaches; "custom" is valid |
| palette | `palette.md` §2: one complete role set per bundle |
| type | pairing and voice (`shared-intake.md` → Typography); faces by role, licensing per `design-references.md` → Lock-in |
| shape and density | radius scale, density within the posture's range (below), card usage (`shared-intake.md` → Composition) |
| composition character | `shared-intake.md` → Composition → Character |
| icon set (web only) | `iconography.md` §2: one set per bundle, matched to its type and shape. Native targets use the platform set, which is locked. |

Show the range and origin. For new projects show the proposed border policy with the direction: structural by default, strict Recommended for a matching Never rule (`anti-slop.md` → Hard tell 1). Confirm it with the pick.

State every locked slot once ("type locked from `src/styles/fonts.css:4`"). A locked value is identical in every bundle.

**Not a bundle axis:**
- **Theme strategy.** It depends on the audience, not on the look, so it is asked once in the same turn (§3). Each sample page shows both themes when both could ship.
- **Layout archetype.** It is picked in step 3 and shared by all bundles. Each bundle may bend it differently (`layouts/index.md` → Bend it).
- **Content and scope.** Use the routing answers. Include outstanding intent as extra lines per `SKILL.md` → Questions, never invent content to settle it.
- **The skeleton.** Navigation model, standard task flows, forms, and dialogs follow the brief's Conventions line in every bundle (`ux-principles.md` §1). Bundles differ in composition and skin, never in how a standard task works.
- **Icon placement.** Preview each set at the Recommended level (or locked level) on matching component slots. Mark it “icon preview”; confirm the level at the pilot (`iconography.md` §9).
- **The market.** The stub's Market line (`markets.md` §2) holds for every bundle: script, direction, color meanings, and formats never vary between bundles.

**Posture bounds density.** The stub's Posture line sets the range of levels bundles may use (`ux-principles.md` UX-S11, `comfort.md` §1): sovereign tools may run compact to comfortable, transient tools stay quick and focused, occasional and marketing surfaces may run comfortable. On the web `regular` is the default; `compact` and `comfortable` are options a bundle or the user may carry, and the user's memory may make one **Recommended**, always inside the range. The Market line can narrow it further (a market where dense reads as trustworthy, or one that expects one question per screen). Bundles vary only inside that range.

## 2. Build bundles by range

Start from the brief stub (`anti-slop.md` → Brief stub). Each of its readings becomes one bundle.

Each bundle has:

- **Name**: its reading of the subject's world ("the chart table", "the harbour signal board", "the logbook"), never a style label like "editorial" or "brutalist";
- **Lesson**: the reference and what it teaches ("Carbon: density and grid discipline"), the platform system, or custom;
- **Palette**: built per `palette.md` §2, with its source named (a URL, or the hue origin);
- **Type**: faces by role, with the voice's visible consequence (x-height, contrast, weight range);
- **Shape and density**: radius scale, spacing rhythm, card usage, and the density level (`comfort.md` §1), recorded as `Density:` in DESIGN.md;
- **Icon set** (web): the set and its style, and why it fits this bundle's type and shape (`iconography.md` §2);
- **Signature idea**: a subject-specific move visible in the first viewport, plus a motion counterpart for Bold (`creativity.md` §1).

**Diversity.** Vary at least two open axes (hue or neutral temperature, type voice, shape, density, composition or another reopened slot). On sovereign tools prefer hue, type and shape. With one open slot, vary only that slot meaningfully. Never force a difference by breaking a lock.

- **Safe:** three bundles; at most one labelled “closest to the category”.
- **Distinct:** three; none close to the category.
- **Bold:** three distinct directions plus a fourth labelled **Outlier**. Never recommend it unless the user asked for bold. Pre-check all four.

**Pre-check before offering.** Run a light plan check (`anti-slop.md` → The plan check) on each bundle:
- no Hard tell;
- none of the stub's rejected defaults, and none of the next defaults they slide to;
- below the stack threshold (`creativity.md` §1), with a recorded reason for each soft tell;
- no two traits from one wave, and no two bundles from the same wave;
- the skeleton matches the Conventions line, and the density sits in the posture's range;
- nothing the trend check put on the Rejected line (`trends.md` §3), no cultural costume (`markets.md` §5), no color that contradicts a meaning on the Market line, and no icon set by reflex (`icon-reflex`).

A bundle that fails is replaced before it is offered. The user is never offered slop to choose from.

## 3. Show and ask, in one response

1. **Bundle cards.** Per bundle: name, lesson (with the trend or store source when one shaped it), palette quick-pick strip with contrast pass or fail (`palette.md` §3 item 1), type pair, shape and density, icon set on the web, signature idea. One bundle is marked **Recommended**, with a reason tied to this app's audience and content; when a `memory.md` line decided it, the reason says so in a few words ("you chose compact density on your last two dashboards").
2. **Sample pages.** One small self-contained HTML page per bundle, filled with this app's own content. It holds what the palette sample page holds (`palette.md` §3 item 2), plus a headline and a body paragraph in the bundle's type, the shape scale on a card and a control, a few real rows at the bundle's density, and a light/dark toggle. Render the actual bundle glyphs in the §1 placements labelled “icon preview”. Its controls follow the floor (target sizes, visible labels on its text field, states not by color alone), so the user never judges a look that could not ship. Run `scripts/slop-scan.mjs` on the pages before showing them; a Hard tell is fixed first. Save to `docs/designs/previews/direction-<n>.html` when files are writable (deleted after the pick unless the user wants to keep them), otherwise deliver them as files or artifacts. Add side-by-side screenshots when tools allow.
3. **One question.** Pick one · mix ("palette from 2, type from 1") · pick two to see both as pilots · describe another direction. Offer "pick two" only when two bundles are real alternatives. The Recommended path is one bundle unless the context truly splits.
4. **In the same turn**, add remaining intent and routing overflow, each with a **Recommended** answer:
   - theme strategy, when open (`shared-intake.md` → Theme strategy);
   - remaining intent decisions from `shared-intake.md`: imagery and which assets exist, device priority, and the gated topics when signaled.

   A question that only matters for one bundle is asked as a conditional line ("if you pick 2: serif display, or keep it for headlines only?"), so the pick never needs a turn of its own. Craft defaults are never asked (`SKILL.md` → Questions).

Accept numbers, labels, or free text. A mix is re-checked before it locks: contrast per `palette.md` §3, a type pairing that still holds together, and no soft-tell stack. When a mix fails, say so in one line and give the closest passing mix.

## 4. Lock

- **Reference**: run the lock-in procedure in `design-references.md` for the picked bundle's reference.
- **Palette**: locked per `palette.md` §3–4. The `Source:` line reads "picked by user on <date>, direction bundle <n>, from <source>".
- **Type, shape, density, character**: become direction decisions tagged `[user]`.
- **Icon set** (web): locked as `[user]`, recorded on DESIGN.md's `Icon set:` line (`design-md-template.md`).
- **Signature idea**: becomes the candidate signature for the full brief (`SKILL.md` step 9).
- **Bundles not picked**: listed in Build Notes and in `color-palette.md` under the options shown. They are never reused unless the user asks for one.
- **User store**: nothing is saved at the pick. The picked bundle is saved when the pilot is confirmed (`user-store.md` §5).
- **Two bundles picked**: nothing locks yet. Both go to the pilot (`design-library.md` §4), and the pick there locks one of them, or a mix.

Once locked, no later step re-picks a slot. Only an explicit user instruction changes one, through `tune` (color through `palette.md` §5).

## Unattended

Nothing locks. Deliver the bundle cards, the sample pages, and the same-turn decisions as the open question, then stop (`SKILL.md` → Questions).

## Returning here

When the pilot's answer is "a different direction" (`design-library.md` §4), come back here with every decision that still stands. Build fresh bundles for the slots it reopens, and never offer the rejected bundle again.
