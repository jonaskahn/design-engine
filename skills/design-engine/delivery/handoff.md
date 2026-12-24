# Handoff

Use once the direction is defined. Shape by mode:

- `sketch` new design, `reshape` with a new direction: pilot response first (`extras/delivery/pilot.md`); after confirmation, all four sections in one response.
- `sketch` on an existing design: all four sections, one response.
- `tune`: Tune handoff.
- `mirror`: report and blocking question (`modes/mirror.md`), then the target mode's handoff.
- `continue`: the resolved `tune` or `sketch` handoff.
- `review`: review report (`modes/review.md` → Report).

## 1. Selected direction

Compact bullets in plain language, not option labels or numbers, one per label that applies: **Product context**, **Structure**, **Visual system**, **Behavior**, **Constraints** (each holding what Final Prompt items 1, 3, 4, 5–6 and 7 hold) · **Range and borders** (origin, visible effect) · **Signature** (one line, plus rejected defaults) · **Usability** (top tasks, posture, skeleton conventions kept) · **Market** (Market line, origin, source note) · **Icons** (set, level, slots, exceptions; one line).

Tag each origin inline (`rules/base.md` → Origin tags). A reference used: one line naming it; its status goes in Build Notes.

## 2. Final Prompt

One self-contained prompt another design or coding agent can use without the interview. Fenced text block, in order:

1. **Task and context:** experience, audience, goal; primary action or workflow.
2. **Content and function:** real sections, data, tasks, states; labeled placeholders for missing facts or assets; copy per `elements/copy.md`.
3. **Structure and hierarchy:** composition, order, information architecture, navigation, workspace, content or task flow, emphasis; signature and where it sits.
4. **Visual system:** character, palette, theme strategy (both token sets when both ship), type, icon set (sizes, level, exceptions), component icon slots, imagery, spacing, density, controls, cards. Exact values when locked or referenced.
5. **Responsive and accessible behavior:** defaults (`rules/build.md` → Defaults on every result), device priority, accessibility target (market legal floor included), text direction and expansion in scope, market formats.
6. **Interaction and motion:** feedback timing, undo and confirmation, error and empty states, forms (`elements/forms.md`), task behavior; what is kept when the user leaves and returns, waiting, permission timing, offline (`platforms/duties/all.md`); the Motion Map.
7. **Constraints and preservation:** brand rules, preserved content, functions and assets, technical limits, privacy placeholders, defaults applied, prohibited invention.
8. **Acceptance criteria:** observable qualities, including the trunk test and top tasks done without explanation.
9. **Avoid:** the named list (`rules/anti-slop.md` → Where the result goes). Always includes one-sided borders.

With a reference: "in the spirit of <name>'s design language". One direction. Visible consequences, not adjectives. No interview commentary.

Target tool:
- none named: implementation-neutral;
- visual exploration tool: composition, states, hierarchy, visual language; no implied production code;
- coding agent in a codebase: reuse existing stack, components, tokens, conventions unless the user authorized replacement;
- native: platform, its current version, toolkit; which profile defaults apply, which were overridden;
- several targets: one shared brand section, one short section per target (`platforms/multi-target.md`);
- no framework instructions unless the framework is known.

## 3. DESIGN.md and library

- Always: one fenced `markdown` block per `delivery/design-md.md`, with indexes, also when the file is written to disk. It never ends the turn; Build Notes follow.
- When the library is written (`extras/delivery/library.md` → Write), also write the file where DESIGN.md was found, else repo root. The write never replaces the block.
- Then a **Library** list, one line per file written, updated, or left `planned` / `code only`, with status. Web: the component sheet on its own line with its score line (`extras/elements/component-sheet.md` → Checks). Paste library files only when they couldn't be written and the user asked.

## 4. Build Notes

Only practical consequences useful outside the prompt; files that add a note give its wording:
- assets or copy still to supply; privacy placeholders that must stay placeholders;
- risky responsive or interaction areas; implementation dependencies; validation priorities;
- reference status (`extras/references/index.md`); bundles shown, pick or mix; palette source, research URLs, contrast fixes; font licensing;
- gate: score line, open agent findings (unevidenced and ◐ apart), false positives, level, risk and their reason, `[assumed]` context lines, the research check's three steps, what couldn't be checked here;
- think-aloud advice for work that ships to real people (`rules/build.md`);
- ledger exceptions added this run; Hard tells in a locked design, fix offered (`rules/anti-slop.md` → Where the result goes);
- profile defaults overridden, their cost; framework limits (imitation instead of native), transitions included;
- motion risks: custom transitions replacing native ones, platform bugs to test on a device, signature moment;
- verification plan or results; what needs a device or a person;
- Unchecked facts (◌, `rules/base.md` → Origin tags); `not refreshed (budget)` items; trend and market research status (`extras/direction/trends.md`, `extras/markets/research.md`);
- last: this run's user-store writes with the undo line, or nothing.

Never repeat the direction or prompt. Nothing useful: `No additional build notes.`

## Tune handoff

One response:

1. **Change summary:** part, problem, slot and layout boundary, what changes and stays; locked values reused, with sources.
2. **Final Prompt** scoped to the part, fenced: task, files and components to reuse, shell and template it sits in, what must not move, states to cover, platform conventions, its Motion Map rows when it moves, acceptance criteria, Avoid list (from the ledger when one exists).
3. **DESIGN.md and library:** merged DESIGN.md only when tokens or settings changed, else `No token changes.`; then the Library list of files touched or created.
4. **Build Notes** as above, plus inconsistencies found in the existing design and left alone.

## Final check

Before responding:
- every section for the mode present, Build Notes last; sections agree;
- DESIGN.md tokens match the prompt's values exactly, motion tokens included;
- Library list matches what was written; no library file redefines a token;
- brief exists (or ledger reused), plan check passed, Avoid names specific patterns;
- after a build, the gate ran with the agents its triggers call, or skipped parts are named with reason;
- one final direction only.

Asked to build, implement or fix: the handoff is a midpoint. Steps: `extras/delivery/build.md`.
