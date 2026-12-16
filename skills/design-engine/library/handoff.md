# Handoff

Contents: 1. Selected direction · 2. Final Prompt · 3. DESIGN.md and library · 4. Build Notes · Tune handoff · Final check · Build

Use once the direction is defined. The shape depends on the mode.

| mode | sections |
|---|---|
| `sketch` new design, `reshape` with a new direction | the pilot response first (`library/library.md` → Pilot); after confirmation, all four sections in one response |
| `sketch` on an existing design | all four sections, one response |
| `tune` | Tune handoff (below) |
| `mirror` | the report and blocking question (`modes/mirror.md`); then the target mode's handoff |
| `continue` | the resolved `tune` or `sketch` handoff |
| `review` | the review report (`modes/review.md` → Report) |

## 1. Selected direction

Compact bullets, under whichever labels apply:

- **Product context:** experience, audience, goal, primary action.
- **Structure:** sections, navigation, workspace, content or task flow.
- **Visual system:** character, palette, theme strategy, type, imagery, controls, density.
- **Behavior:** interaction, motion, device priority, responsive adaptation, text direction and localization when in scope.
- **Constraints:** preserved elements, assets, placeholders, privacy, accessibility target, defaults applied.
- **Range and borders:** origin and visible effect.
- **Signature:** one line, plus the rejected defaults.
- **Usability:** top tasks, posture, skeleton conventions kept.
- **Market:** the Market line, origin, source note.
- **Icons:** set, level, slots and exceptions, one line.

Tag every decision's origin inline (`core/rules.md` → Origin tags). A reference used: one line naming it; its verification status goes in Build Notes. Plain language, not option labels or numbers.

## 2. Final Prompt

One self-contained prompt another design or coding agent can use without the interview. In a fenced text block. In a natural order:

1. **Task and context:** what, for whom, why, the primary action or workflow.
2. **Content and function:** real sections, data, tasks and states. Labeled placeholders for missing facts or assets. Copy per `craft/copy.md`.
3. **Structure and hierarchy:** composition, order, information architecture, navigation, emphasis; the signature and where it sits.
4. **Visual system:** palette, theme strategy (both token sets when both ship), type, icon set with sizes, level and exceptions, component icon slots, imagery, spacing, controls, cards. Exact values when locked or referenced.
5. **Responsive and accessible behavior:** the defaults (`core/build.md` → Defaults on every result), device priority, the accessibility target (market legal floor included), text direction and expansion when in scope, the market's formats.
6. **Interaction and motion:** feedback timing, undo and confirmation, error and empty states, forms (`craft/forms.md`), task-specific behavior; the Motion Map.
7. **Constraints and preservation:** brand rules, existing content and functions, technical limits, privacy placeholders, prohibited invention.
8. **Acceptance criteria:** observable qualities, including the trunk test and the top tasks done without explanation.
9. **Avoid:** the named list (`craft/anti-slop.md` → Where the result goes). Always includes one-sided borders.

With a reference: "in the spirit of <name>'s design language". One direction. Visible consequences, not adjectives. No interview commentary.

Target tool:
- no tool named: implementation-neutral;
- visual exploration tool: composition, states, hierarchy, visual language; no implied production code;
- coding agent in a codebase: reuse the existing stack, components, tokens and conventions unless the user authorized replacement;
- no framework instructions unless the framework is known;
- native target: name the platform, its current version and the toolkit; say which profile defaults apply and which were overridden;
- several targets: one shared brand section and one short section per target (`platforms/multi-target.md`).

## 3. DESIGN.md and library

- Always present: one fenced `markdown` block per `templates/design-md.md`, with its indexes. Emitted even when the file is also written to disk. It never ends the turn; Build Notes follow.
- Save location: where DESIGN.md was found, else the repo root. When the library is written (`library/library.md` → Write), write the file yourself. The write never replaces the block.
- Then a **Library** list: each file written, updated, or left `planned` / `code only`, one line each with status. A web library names its component sheet on its own line with the sheet's score line (`apps/web/component-sheet.md` → Checks). Don't paste written library files. Paste them only when they couldn't be written and the user asked.

## 4. Build Notes

Only practical consequences useful outside the prompt:
- assets or copy the user still needs to supply;
- risky responsive or interaction areas; implementation dependencies;
- privacy placeholders that must stay placeholders;
- validation priorities;
- reference status: verified against <URL> on <date>, or "stored tokens, unverified";
- bundles shown and the pick or mix; palette source, research URLs, contrast fixes;
- font licensing;
- the gate result: score line, open agent findings (unevidenced and ◐ listed apart), what couldn't be checked here;
- shipping to real people: the three-user think-aloud recommendation;
- exceptions added to the ledger in this run; Hard tells found in a locked design, with the fix offered;
- profile defaults overridden and their cost;
- framework limits (imitation instead of native), including transitions;
- motion risks: custom transitions replacing native ones, known platform bugs to test on a device, the signature moment;
- verification plan or results; what needs a device or a person;
- `not refreshed (budget)` items; trend findings used, or "trend snapshot from <date>, not refreshed"; market note used, researched, or "market research not run";
- last: the user-store writes of this run with the undo line, or nothing.

Never repeat the direction or the prompt. Nothing useful: `No additional build notes.`

## Tune handoff

One response:

1. **Change summary:** the part, the problem, its slot and layout boundary, what changes and what stays; locked values reused, with sources.
2. **Final Prompt**, scoped to the part, in a fenced block: task, files and components to reuse, the shell and template it sits in, what must not move, states to cover, platform conventions, the part's Motion Map rows when it moves, acceptance criteria, Avoid list (from the ledger when one exists).
3. **DESIGN.md and library:** the merged DESIGN.md only when tokens or settings changed, else `No token changes.`; then the Library list of files touched or created.
4. **Build Notes** as above, plus inconsistencies found in the existing design and left alone.

## Final check

Before responding:
- every section for the mode is present, Build Notes last;
- the sections agree with each other;
- DESIGN.md tokens match the prompt's values exactly, motion tokens included;
- the Library list matches what was written; no library file redefines a token;
- the brief exists (or the ledger was reused), the plan check passed, Avoid names specific patterns;
- after a build, the gate ran with the agents its triggers call for, or skipped parts are stated with the reason;
- one final direction only.

## Build

When the request asked to build, implement or fix, the handoff is a midpoint. Then:

1. **Write** or merge DESIGN.md and the library (`library/library.md` → Write). A new design did this at pilot confirmation. In `tune`, update the touched component and screen files, and DESIGN.md when tokens, settings or index rows changed.
2. **Implement** with the Final Prompt and DESIGN.md as the spec. Any subagent or later session that builds a part gets the ledger (with Conventions) and the Avoid list in its instructions. Review agents get only their listed inputs. Reuse the stack, components, tokens and conventions. Empty repo: scaffold the simplest sensible app for the experience and platform, on the native toolkit unless the user chose otherwise, and state the choice.
3. **Verify:** `craft/components.md` on every component built or touched, `quality/verify.md` on each screen (gate included), then the library sync check. Fix and re-check. Set each verified item's status in its file.
4. **Report:** what was built, how to run it, what was verified and how, what couldn't be verified here ("VoiceOver pass needs a device"), library files written or changed, store writes, Build Notes that affected the build.
