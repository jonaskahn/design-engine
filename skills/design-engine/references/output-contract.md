# Output Contract

Use after the direction is sufficiently defined. The shape depends on the mode from `SKILL.md` Step 0.

| mode | sections |
|---|---|
| `sketch`, new design, or `reshape` with a new direction | first the pilot response (`design-library.md` §4); after confirmation, all four sections below in one response |
| `sketch` on an existing design | all four sections below, in one response |
| `tune` | the scoped handoff (see "Tune handoff") |
| `mirror` | report and blocking palette + Closeness question (`modes/mirror.md`); only saving is optional and non-blocking. After confirmation follow the target mode. |
| `continue` | handoff for the resolved tune or sketch path |


## 1. Selected UI Direction

Summarize the decisions in compact bullets under whichever labels are relevant:

- Product context: experience, audience, goal, and primary action
- Experience structure: sections, navigation, workspace, content flow, or task flow
- Visual system: character, palette, theme strategy, type, imagery, controls, and density
- Behavior: interaction, motion, device priority, responsive adaptation, and text direction or localization when in scope
- Constraints: preserved elements, assets, placeholders, privacy treatment, accessibility target when set, and the defaults applied
- Range and border policy: origin and visible effect
- Signature: the brief's signature in one line, and the rejected defaults (`anti-slop.md` → The design brief)
- Usability: top tasks, posture, and the skeleton conventions kept (`ux-principles.md` §5)
- Market: the Market line, with its origin tag and the note it came from (`markets.md` §2)
- Icons: the set, and the icon level, slots and exceptions in one line (`iconography.md` §9)

Tag each decision's origin inline — `[user]`, `[locked: source]`, `[reference: name]`, or `[default]` — so the reader can see what was chosen versus inferred. When a reference design is used, add one line naming it; its verification status belongs in Build Notes.

Convert selections into a coherent direction in plain language rather than restating option labels or numbers, and resolve compatible combinations.

## 2. Final Prompt

One self-contained prompt another design or implementation agent can use without reading the interview. Put it in a fenced text block for easy copying.

Include, in a natural order:

1. **Task and context** — what to design, for whom, why, and the primary action or workflow.
2. **Required content or functionality** — real sections, content, data, tasks, and states; retain labeled placeholders where facts or assets are missing; copy per `copy.md` (draft copy marked, facts never drafted).
3. **Structure and hierarchy** — composition, narrative order, information architecture, navigation, and emphasis, with the signature element and where it sits.
4. **Visual system** — palette, theme strategy (both light and dark token sets when both ship), typography, the icon set with its sizes, the icon level with its exceptions, and the component icon slots, imagery, spacing, controls, cards, and other treatments. Give exact values when locked or referenced.
5. **Responsive and accessible behavior** — the Baselines from SKILL.md, plus device priority and adaptations, the accessibility conformance target when set (a market's legal floor included), text direction and expansion tolerance when localization is in scope, and the market's formats for dates, numbers, currency, names, and addresses.
6. **Interaction and motion** — feedback timing, undo and confirmation, error and empty states, forms (`forms.md`), filtering, details, or task-specific behavior; then the Motion Map from `motion.md`: each screen's motion profile, its moments with pattern, native source or token, and the reduced-motion replacement.
7. **Constraints and preservation** — brand rules, existing content or functionality, technical constraints, privacy-safe placeholders, and prohibited invention.
8. **Acceptance criteria** — observable qualities that indicate the result satisfies the selected direction, including the trunk test and the top tasks completed without explanation.
9. **Avoid** — the named list for this surface, per `anti-slop.md` → "Where the result goes": the relevant Hard tells (always including one-sided borders), the rejected defaults with their next defaults, and the platform profile's tells.

When a reference design is used, say "in the spirit of <name>'s design language".

Write directly: one direction, visible consequences instead of adjectives, no interview commentary.

### Target-tool adaptation

- If no tool is named, keep the prompt implementation-neutral.
- For a visual exploration tool, emphasize composition, states, content hierarchy, and visual language; do not imply production code.
- For a coding agent with a codebase, require reuse of the existing stack, components, tokens, and conventions unless the user authorized replacement.
- Do not add framework-specific instructions unless the framework is known.
- For a native platform target, name the platform, its current version, and the toolkit; state which profile defaults apply (system bars, materials, type ramp, accessibility settings) and which were deliberately overridden.
- For several platform targets, write one shared brand section and one short section per platform.

## 3. DESIGN.md and library

Always present: one fenced `markdown` block following `design-md-template.md` and the Google Labs DESIGN.md spec, with its Components and Screens indexes.

The block is emitted even when the file is also written to disk, and section 4 follows it in the same response. This section never ends the turn, and neither does a tool call that writes the file.

Tell the user to save it where an existing DESIGN.md was found, else at the repo root as `DESIGN.md`. When the library is written per `design-library.md` §5, write the file there yourself — the write satisfies the save, never the block, and never the response.

After the block, give a **Library** list: each file in `docs/designs/` written, updated, or left as `planned` / `code only`, one line each with its status. Don't paste the library files themselves when they were written to disk; paste them only when they could not be written and the user asked for them.

## 4. Build Notes

Only practical consequences useful outside the final prompt:

- assets or copy the user still needs to supply;
- risky responsive or interaction areas;
- implementation dependencies implied by the choices;
- privacy-sensitive placeholders that must remain placeholders;
- validation priorities;
- reference verification status (verified against <URL> on <date>, or "stored tokens, unverified");
- the direction bundles shown and the pick or mix (`direction.md` §4), the palette source, research URLs, and contrast fixes (`palette.md` §4);
- font licensing notes;
- the slop gate result: the score line, the review agents' findings still open (unevidenced and calibrating ones listed apart), and what could not be checked here;
- for work that ships to real people: a three-user think-aloud session on the primary task (`ux-principles.md` §7);
- deliberate exceptions added to the ledger in this run, and Hard tells found in a locked design (with the fix offered);
- platform profile defaults overridden, and what each override costs;
- framework limits (imitation instead of native rendering), per `platforms/cross-platform.md`, including transitions the framework can only imitate;
- motion risks: custom transitions that replace a native one and what they cost, known platform transition bugs to test on a device, and a signature moment if one was chosen;
- verification plan or results: which checklist rows and verification steps ran, and what needs a device or person;
- `not refreshed (budget)` items; trend findings used, with URL and date, or "trend snapshot from <date>, not refreshed" (`trends.md` §2); market note used, researched, or "market research not run" (`markets.md` §4);
- last: the user-store writes of this run, with the undo line (`user-store.md` §5), or nothing when there were none.

Do not repeat the selected direction or restate the full prompt. If no extra note is useful, write `No additional build notes.`

## Tune handoff

Return, in one response:

1. **Change Summary** — the part, the problem, what changes and what stays untouched; locked values reused with their sources.
2. **Final Prompt** — scoped to the part, in a fenced text block: task, files and components to reuse, states to cover, platform conventions, the part's Motion Map rows when it moves, acceptance criteria, Avoid list (from the ledger when one exists).
3. **DESIGN.md and library** — the merged DESIGN.md only when tokens were added or changed, otherwise the line `No token changes.`; then the Library list of component and screen files touched or created.
4. **Build Notes** — as above, plus inconsistencies found in the existing design that were left alone.

## Final quality check

Before responding, verify:

- all sections for the mode are present, with Build Notes last — DESIGN.md was not the last thing said;
- the four sections agree with each other;
- DESIGN.md tokens match the Final Prompt values exactly, motion tokens included;
- the Library list matches what was written, and no library file redefines a token value;
- the brief exists (or the ledger was reused), the plan check passed, and item 9 names specific patterns;
- after a build, the slop gate ran with the review agents its triggers call for, or its skipped parts are stated with the reason;
- only one final direction is delivered.
