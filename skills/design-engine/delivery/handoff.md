# Handoff

Give only the chosen outputs (`intake/host.md` → Output), in one response, in the section order below.

| output | sections |
|---|---|
| result | Result report · Build Notes |
| mockup | the page · Result report · Build Notes |
| prompt | 1. Selected direction · 2. Final Prompt · 4. Build Notes |
| docs | 1. Selected direction · 3. DESIGN.md · 4. Build Notes |

- Several outputs: each section once. Result report replaces Selected direction when both apply.
- `tune`: Tune handoff. `mirror`: report and blocking question first (`modes/mirror.md`), then the target mode's handoff. `continue`: the resolved mode's handoff. `review`: `modes/review.md` → 4. Report, never this file.
- Output clear, nothing extra asked: end with the one question of `intake/host.md` → When to ask.

## Result report

Short, in plain words:
- what changed or was made, one line per file or screen; how to see or run it;
- a new look: 3–5 lines with origin tags;
- the check's report line (`checks/quick-check.md` → Report): the scan result, or "not scanned" and why, and what nobody checked; on a changed screen the `kept:` line, on a stress-tested one the `Stress:` line;
- a whole app: its table (`modes/sketch.md` → How much), rows not built by name; a product to replace: `must-haves: 7 of 8, missing: batch edit`;
- a look the request named: the word, its source, where it shows;
- what is open and needs the user.

## 1. Selected direction

Compact bullets, plain language, not option labels or numbers, one per label that applies: **Product context**, **Structure**, **Visual system**, **Behavior**, **Constraints** (each holding what Final Prompt items 1, 3, 4, 5–6 and 7 hold) · **Range and borders** (origin, visible effect) · **Signature** (one line, plus rejected defaults) · **Usability** (top tasks, posture, skeleton conventions kept) · **Market** (Market line, origin, source note) · **Icons** (set, level, slots, exceptions; one line).

Tag each origin inline (`rules/base.md` → Origin tags). Reference used: one line naming it; its status goes in Build Notes.

## 2. Final Prompt

One self-contained prompt that another design or coding agent can use without the interview. Fenced text block, in order:

1. **Task and context:** experience, audience, goal; primary action or workflow.
2. **Content and function:** real sections, data, tasks, states; labeled placeholders for missing facts or assets; copy per `elements/copy.md`.
3. **Structure and hierarchy:** composition, order, information architecture, navigation, workspace, content or task flow, emphasis; signature and where it sits.
4. **Visual system:** character, palette, theme strategy (both token sets when both ship), type, icon set (sizes, level, exceptions), component icon slots, imagery, spacing, density, controls, cards. Exact values when locked or referenced.
5. **Responsive and accessible behavior:** defaults (`rules/build.md` → Defaults on every result), device priority, accessibility target (market legal floor included), text direction and expansion in scope, market formats.
6. **Interaction and motion:** feedback timing, undo and confirmation, error and empty states, forms (`elements/forms.md`), task behavior; what stays when the user leaves and returns, waiting, permission timing, offline (`platforms/duties/all.md`); the Motion Map.
7. **Constraints and preservation:** brand rules, preserved content, functions and assets, technical limits, privacy placeholders, defaults applied, prohibited invention.
8. **Acceptance criteria:** observable qualities, including the trunk test and top tasks done without explanation.
9. **Avoid:** the named list (`rules/anti-slop.md` → Where the result goes), always with one-sided accent stripes.

With a reference: "in the spirit of <name>'s design language". One direction. Visible consequences, not adjectives. No interview commentary.

Target tool:
- none named: implementation-neutral;
- visual exploration tool: composition, states, hierarchy, visual language; no implied production code;
- coding agent in a codebase: reuse its stack, components, tokens, conventions unless the user authorized replacement;
- native: platform, its current version, toolkit; which profile defaults apply, which were overridden;
- several targets: one shared brand section, one short section per target (`platforms/multi-target.md`);
- no framework instructions unless the framework is known;
- native code comes next and Xcode's, Android's or Expo's own skill is installed: name it, hand it this finished design. Not installed: mention it once, never install it.

## 3. DESIGN.md

Only when docs is a chosen output, or a confirmed DESIGN.md exists and this run changed what it records.

- Permanent storage (`intake/host.md`): write it where DESIGN.md was found, else repo root; name it. No other file.
- Temporary storage or no project: one fenced `markdown` block per `delivery/design-md.md`, with indexes. It never ends the turn; Build Notes follow.
- Existing library files that changed: one line per file, with status.

## 4. Build Notes

Only practical consequences useful outside the prompt:
- assets or copy still to supply; privacy placeholders that must stay placeholders;
- risky responsive or interaction areas; implementation dependencies; validation priorities;
- reference status; bundles shown, pick or mix; palette source, research URLs, contrast fixes; font licensing;
- the check: open findings (unevidenced and ◐ apart), false positives, `[assumed]` lines, what couldn't be checked;
- levels picked this run, each with reason and origin (`intake/questions.md` → Levels);
- ledger exceptions added this run; Hard tells in a locked design, fix offered (`rules/anti-slop.md` → Where the result goes);
- profile defaults overridden, their cost; framework limits (imitation instead of native), transitions included;
- motion risks: custom transitions replacing native ones, platform bugs to test on a device, signature moment;
- verification plan or results; what needs a device or person;
- Unchecked facts (◌, `rules/base.md` → Origin tags); lookups that did not run, market ones included.

Never repeat the direction or prompt. Nothing useful: `No additional build notes.`

## Tune handoff

One response:

1. **Result report**, above, plus: problem, slot and layout boundary, what stays; reused locked values, with sources.
2. **Final Prompt**, only when prompt is a chosen output; scoped to the part, fenced: task, files and components to reuse, shell and template it sits in, what must not move, states to cover, platform conventions, its Motion Map rows when it moves, acceptance criteria, Avoid list (from the ledger when one exists).
3. **DESIGN.md:** changed lines, only when one exists or docs is chosen and tokens or settings changed. Then existing library files touched.
4. **Build Notes** as above, plus inconsistencies found in the design and left alone.

## Final check

Every section of the chosen outputs, no other, Build Notes last, one direction only. DESIGN.md tokens match the prompt's values exactly. Avoid names specific patterns. After a build the check ran, or the report names skipped parts with reason.

Asked to build, implement or fix with a prompt or docs beside it: those are midpoints. Build next (`rules/build.md` → Implement), then the Result report.
