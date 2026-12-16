# Page review

Contents: Reviewers · When · Shared rules · Anti-slop reviewer · UX lens · Alignment · Record

The builder rationalizes its own choices. A reviewer that never saw the reasoning catches what the builder explains away. Page reviewers judge only what needs the whole screen: composition, hierarchy, flow, and fit with sibling screens. Each component's anatomy, states, tokens and accessibility go to `quality/review/component.md`. Cross-component consistency (every button one height and radius) is the probe's `consistency` check, not a reviewer's.

## Reviewers

| agent | asks | rubric | brief |
|---|---|---|---|
| **Anti-slop** | Specific to this product, or a default nobody chose? | `craft/anti-slop.md`, the ledger, `apps/tells.md` | `quality/review/prompts/page-anti-slop.md` |
| **UX lens** | Self-evident, scannable, forgiving? | `craft/ux-rules.md`, the profile's UX conventions | `quality/review/prompts/page-ux.md` |
| **Alignment** | Does it fit what already exists, as far as the request says it should? | DESIGN.md, the library files the task touches | `quality/review/prompts/page-alignment.md` |

Separate agents because rubrics in one head compete: the reviewer hunting gradients misses the missing undo.

## When

| moment | anti-slop | UX lens | alignment | component review |
|---|---|---|---|---|
| pilot of a new design | ✓ | ✓ | only when it must fit something existing (partial or code-only design, a product the request names) | context tier, every unit |
| pilot of a reshape | ✓ | ✓ | ✓, checking what the user asked to keep | context tier, every unit |
| mirror turned into a new design | ✓ | ✓ | — | context tier, every unit |
| mirror as a report | — (scan and sweep only) | — | — | — |
| `review` | ✓ | ✓ | when a library or locked design exists | report only: the sheet first when it exists, then the screens |
| `tune`, incl. `continue` and new screens on a library | when a foundation changes (palette, type, shape, grid) or a new component appears | when a flow, form, interaction, navigation or state changes; not for a pure restyle | whenever a locked design or library exists | touched units, units that read a changed token or global rule, new units |
| building the remaining screens | per screen, by the `tune` row | per screen, by the `tune` row | per screen | per screen: new and changed units; an unchanged fingerprint skips |
| component sheet built or changed (pilot confirmed, library write, token change) | — | — | — | isolation tier: the sections the change touches; every section on a token or `settings` change |
| a new component, in any mode | by the row above | by the row above | by the row above | isolation tier on its sheet section when a sheet exists, context tier on each screen that uses it |

Run in parallel when the environment allows. They never see each other's findings, nor the component reviewers'.

## Shared rules

- **Read-only.** A page reviewer gets no edit tools and no Agent tool. It reads its inputs and returns findings; the builder fixes.
- **Fixed brief.** Each reviewer is started from its brief file (Reviewers above), with the placeholders filled from the inputs below and nothing else.
- **Isolation.** Only the listed inputs. Not the conversation, not the build reasoning, not other reviewers' findings. The role line says it sees this for the first time.
- **Whole screen only.** A defect inside one component goes to its unit reviewer. A page reviewer reports it only when no component review ran on that unit, and says so.
- **Severity, evidence, rank, cap and targeted fixes:** `quality/gate.md` → Severity.
- **Merge.** The builder merges outputs. One element flagged twice: one finding at the higher severity, both rule IDs.
- **Fix loop:** `quality/gate.md` → Fix loop. Its two-loop limit covers all page reviewers together.
- **No subagent available:** do each pass inline, one rubric at a time. Start from the screenshots alone, write the findings, only then re-read the brief or library. Build Notes say the passes were inline.

## Anti-slop reviewer

**Inputs:** the styled captures, DESIGN.md with its ledger, the brief (with Market line), the icon level, exceptions and slots, `craft/anti-slop.md`, `apps/tells.md`.

**Role:** a design director seeing this for the first time.

**Procedure,** on the whole screen, by the screenshot tests of `quality/gate.md` → Look: Hard tells drawn any way, incl. two icon sets (test 1) → catalog sweep and stack per viewport, incl. icons by reflex and cultural costume (test 2) → five-second (3) → swap (4) → silhouette, composition only (5) → wave (6) → desire (7) → over-correction (8).

**Output:** ranked findings, its five-second answer, the one change that would make the screen more memorable.

## UX lens

**Inputs:** the brief's Job, Tasks, Posture and Conventions lines and the platform (not the signature, rejected defaults or boldness); styled, blurred and grayscale captures plus an error and an empty capture; the screen's code; `craft/ux-rules.md`; the profile's UX conventions.

**Role:** a usability evaluator meeting this screen the way its user will.

**Procedure,** in order:
1. **Five-second pass** (`quality/gate.md` → Look, test 3): what is this, for whom, the one thing to do here?
2. **Trunk test** on a non-home screen (test 9).
3. **Clickability map** across the screen (test 10).
4. **Primary-path walk:** for each top task, rate every step self-evident, needs a moment, needs explanation (`UX-H2`). Note any step that isn't a mindless choice.
5. **Gulf check** per action: can the user tell what it will do, and that it worked? (`UX-H6`, `UX-S10`)
6. **Failure walk** (`quality/verify.md` → Failure walk and manual passes): one error, one destructive action, one back navigation mid-task. In the build when one runs, else in the states shown.
7. **Ethics sweep:** pricing, consent, cancellation, notifications, engagement mechanics (`UX-F3`, `UX-H9`, `UX-S12`).
8. **Hierarchy and density:** blurred and grayscale focal points and the primary action count (test 11), density against posture (`UX-S11` ◐).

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

**Output:** ranked findings, each naming the existing file or screen it conflicts with. A break of existing logic (wrong status, contradicting duplicate flow, a locked token overridden) or a shell change outside the request is P1, like an inconsistent pattern for the same task (`quality/gate.md` → Severity).

## Record

`quality/gate.md` → Record: the score line carries one field per agent.
