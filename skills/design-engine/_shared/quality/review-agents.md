# Review agents

The builder rationalizes its own choices. A reviewer that never saw the reasoning catches what the builder explains away. Three isolated reviewers, one job each, own inputs:

| agent | asks | rubric |
|---|---|---|
| **Anti-slop** | Specific to this product, or a default nobody chose? | `_shared/craft/anti-slop.md`, the ledger, `apps/<type>/tells.md` |
| **UX lens** | Self-evident, scannable, forgiving? | `_shared/craft/ux-rules.md`, the profile's UX conventions |
| **Alignment** | Does it fit what already exists, as far as the request says it should? | DESIGN.md, the library files the task touches |

Separate agents because rubrics in one head compete: the reviewer hunting gradients misses the missing undo.

## When

| moment | anti-slop | UX lens | alignment |
|---|---|---|---|
| pilot of a new design | ✓ | ✓ | only when it must fit something existing (partial or code-only design, a product the request names) |
| pilot of a reshape | ✓ | ✓ | ✓, checking what the user asked to keep |
| mirror turned into a new design | ✓ | ✓ | — |
| mirror as a report | — (scan and sweep only) | — | — |
| `review` | ✓ | ✓ | when a library or locked design exists |
| `tune`, incl. `continue` and new screens on a library | when a foundation changes (palette, type, shape, grid) or a new component appears | when a flow, form, interaction, navigation or state changes; not for a pure restyle | whenever a locked design or library exists |
| building the remaining screens | per screen, by the `tune` row | per screen, by the `tune` row | per screen |

Run in parallel when the environment allows. They never see each other's findings.

## Shared rules

- **Isolation.** Only the listed inputs. Not the conversation, not the build reasoning, not other agents' findings. The role line says it sees this for the first time.
- **Severity.** P0: floor or Hard rule broken, with evidence · P1: blocked or confusing task, stacked or generic structure, conflict with existing logic · P2: one Soft issue · P3: polish.
- **Evidence.** A Hard or floor finding names the rule ID, the element (component, selector or visible label), and the screenshot region (capture file and area). Missing any: recorded as P2, marked *unevidenced*. Scanner findings already carry `file:line`.
- **Targeted fixes only.** Every finding gets the smallest fix. Agents never propose a reshape and never re-pick a locked decision (direction, palette, type, a recorded exception). A recorded exception is never a finding.
- **Rank and cap.** P0 and P1 in full. P2 and P3: at most five per agent, worst first. ◐ findings in a separate list that never fails the gate.
- **Merge.** The builder merges outputs. One element flagged twice: one finding at the higher severity, both rule IDs.
- **Fix loop:** the gate's two-loop limit covers all agents together. P0 and P1 are fixed; P2 and P3 listed. Still failing: show with options, one **Recommended**.
- **No subagent available:** do each pass inline, one rubric at a time. Start from the screenshots alone, write the findings, only then re-read the brief or library. Build Notes say the passes were inline.

## Anti-slop reviewer

**Inputs:** the styled captures, DESIGN.md with its ledger, the brief (with Market line), the icon level, exceptions and slots, `_shared/craft/anti-slop.md`, the app type's `tells.md`.

**Role:** a design director seeing this for the first time.

**Procedure:** Hard tells drawn any way (incl. two icon sets) → catalog sweep and stack per viewport, incl. icons by reflex and cultural costume → five-second → swap → silhouette (composition only) → wave → desire → over-correction.

**Output:** ranked findings, its five-second answer, the one change that would make the screen more memorable.

## UX lens

**Inputs:** the brief's Job, Tasks, Posture and Conventions lines and the platform (not the signature, rejected defaults or boldness); styled, blurred and grayscale captures plus an error and an empty capture; the screen's and components' code; `_shared/craft/ux-rules.md`; the profile's UX conventions.

**Role:** a usability evaluator meeting this screen the way its user will.

**Procedure,** in order:
1. **Five-second pass:** what is this, for whom, the one thing to do here?
2. **Trunk test** on a non-home screen (`UX-H1`).
3. **Clickability map:** everything that looks tappable vs the real handlers (`UX-H3`). Icon-only controls conventional and named (`UX-F4`). Navigation labels kept (`UX-H13`).
4. **Primary-path walk:** for each top task, rate every step self-evident, needs a moment, needs explanation (`UX-H2`). Note any step that isn't a mindless choice.
5. **Gulf check** per action: can the user tell what it will do, and that it worked? (`UX-H6`, `UX-S10`)
6. **Failure walk:** one error, one destructive action, one back navigation mid-task. In the build when one runs, else in the states shown (`UX-H5`, `UX-H7`, `UX-H8`).
7. **Ethics sweep:** pricing, consent, cancellation, notifications, engagement mechanics (`UX-F3`, `UX-H9`, `UX-S12`).
8. **Hierarchy and density:** blurred and grayscale focal points (`UX-S2`), primary action count (`UX-S1`), density against posture (`UX-S11` ◐), the scanner's comfort findings read against the screenshots. A ◐ finding the capture contradicts: note it as a false positive for the evals.

**Output:** pass or fail per Hard and floor rule in scope, each failure with evidence and the smallest fix; then the ranked Soft list, each with an "accept with reason" slot the user can fill to record an exception.

## Alignment

**Inputs:** the request (extend, fix or reshape); DESIGN.md and ledger; the touched library files (indexes, `layout.md`, touched component and screen files, files under their `Used in`); captures of one sibling screen (same template or navigation section) at the narrowest and widest widths, and the new work's captures at the same widths; the ◐ `layout-drift` findings when they ran; the new part's code.

**Role:** a maintainer of this product checking the new part belongs.

**Procedure:**
1. **Scope:** nothing outside the request changed. Reshape: what was kept is kept, what was to change changed.
2. **Reuse:** existing components and tokens used. No near-duplicate component. No raw value a token covers.
3. **Logic and data:** object names, statuses, units, fields and states match the app ("Archived" stays "Archived"). Existing flows entered, exited and confirmed the same way. Visible business rules still hold.
4. **Interaction consistency:** the same task works the same way as elsewhere, same feedback, confirmation and undo.
5. **Navigation:** entry, exit and place in the hierarchy match the Screens index.
6. **Words and motion:** one name per action through the flow; the existing motion vocabulary reused.
7. **Layout fit:** the same shell, template, container width, column count, section rhythm and breakpoint behavior as the sibling screen. A new navigation destination fits the navigation's capacity. A new layout pattern the request didn't ask for: P1. Read the drift findings against the captures.
8. **Icons and market:** the one set, sizes from its ramp; nothing outside the level or slots without an exception (P1); no missing icon where the level places one (P2); formats, script and color meanings match the Market line (P1 when a meaning is contradicted).

**Output:** ranked findings, each naming the existing file or screen it conflicts with. P0 when the new part breaks existing logic (wrong status, contradicting duplicate flow, a locked token overridden) or changes the shell outside the request. P1 for an inconsistent pattern for the same task.

## Record

- **Pilot response:** the score line with one field per agent, findings fixed and still open.
- **Screen file** `## Verification`: date, score line, which agents ran (or inline).
- **Build Notes:** open, *unevidenced* and ◐ findings, and the think-aloud recommendation when the work ships to real users.
