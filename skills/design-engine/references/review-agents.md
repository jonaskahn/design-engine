# Review Agents

The builder rationalizes its own choices. A reviewer that never saw the build reasoning catches what the builder explains away. Three isolated reviewers, each with one job and its own inputs, replace the single fresh-eyes review of 2.5.x:

| agent | asks | rubric |
|---|---|---|
| **Anti-slop reviewer** | Is it specific to this product, or a default nobody chose? | `anti-slop.md`, the ledger |
| **UX lens** | Is it self-evident, scannable, and forgiving? | `ux-principles.md`, the profile's UX conventions |
| **Context alignment** | Does it fit the logic and context of what already exists, as far as the user's intent says it should? | DESIGN.md, the library files the task touches |

Separate agents, because rubrics in one head compete for attention: the reviewer that hunts gradients misses the missing undo.

## When each runs

| moment | anti-slop | UX lens | alignment |
|---|---|---|---|
| pilot of a new design (`design-library.md` §4) | ✓ | ✓ | only when the new design must fit something existing (a partial or code-only design, a product the request names) |
| pilot of a reshape | ✓ | ✓ | ✓, checking what the user asked to keep |
| mirror turned into a new design | ✓ | ✓ | — |
| mirror as a report | — (the gate's scan and sweep only) | — | — |
| `tune`, including `continue` and new screens on a confirmed library | when a foundation changes (palette, type, shape, layout grid) or the part adds a new component | when a flow, form, interaction, navigation, or state changes. Not for a pure color or type restyle. | whenever a locked design or library exists |
| build of the remaining screens after confirmation | per screen, by the `tune` row | per screen, by the `tune` row | per screen |

Run the agents in parallel when the environment allows. They never see each other's findings.

## Shared rules

- **Isolation.** An agent gets only its listed inputs: not the conversation, not the build reasoning, not the other agents' findings. Its role line says it is seeing this for the first time.
- **Severity.** P0 a floor or Hard rule broken, with evidence · P1 a blocked or confusing task, stacked or generic structure, a conflict with existing logic · P2 a single Soft issue · P3 polish. (The source research's 0–4 scale maps 4→P0, 3→P1, 2→P2, 1→P3.)
- **Evidence rule.** An agent's Hard or floor finding names three things: the rule ID, the element (component name, selector, or visible label text), and the screenshot region (capture file and area). A finding missing any of them is recorded as P2 and marked *unevidenced*. Scanner findings already carry `file:line` and need nothing more.
- **Targeted fixes only.** Every finding comes with the smallest fix that would resolve it. Agents never propose a reshape and never re-pick a locked decision (direction, palette, type, a deliberate exception). A deliberate exception in the ledger is never a finding.
- **Rank and cap.** P0 and P1 are listed in full. P2 and P3: at most five per agent, worst first. ◐ calibrating rules (`ux-principles.md`) go in a separate list that never fails the gate.
- **Merge.** The builder merges the three outputs. The same element flagged by two agents is one finding at the higher severity, with both rule IDs.
- **Fix loop.** The slop gate's limit of two fix loops covers all agents together (`slop-gate.md` §3). P0 and P1 are fixed; P2 and P3 are listed. Whatever still fails after two loops is shown with options (fix · keep and record it as an exception · try a different direction), one **Recommended**.
- **Without a subagent.** Do each pass inline, one rubric at a time: start from the screenshots alone, write the findings down, and only then re-read the brief or the library. Say in Build Notes that the passes were inline.

## 1. Anti-slop reviewer

**Inputs:** the styled captures (`slop-gate.md` §2), DESIGN.md with its Anti-slop ledger, the brief (with its Market line), the icon level, its exceptions and the component icon slots (`iconography.md` §9), `anti-slop.md`.

**Role:** a design director seeing this for the first time.

**Procedure:** Hard tells drawn any way (stripes from pseudo-elements, overlays, or images; emoji; proof the user never supplied; idiom leakage; wrong glass; two icon sets) → catalog sweep and stack count per viewport, including icons placed by reflex and cultural costume (`markets.md` §5) → five-second test → swap test → silhouette test (composition only, `ux-principles.md` §1) → wave test → desire → over-correction.

**Output:** ranked findings, its five-second answer, and the one change that would make the screen more memorable.

## 2. UX lens

**Inputs:** the brief's Job, Tasks, Posture, and Conventions lines and the platform (not the signature, the rejected defaults, or the boldness note); the styled, blurred, and grayscale captures, plus an error-state and an empty-state capture; the code of the screen and its components; `ux-principles.md`; the active profile's `## UX conventions`.

**Role:** a usability evaluator meeting this screen the way its user will.

**Procedure,** in this order:

1. **Five-second pass:** what is this, who is it for, what is the one thing to do here?
2. **Trunk test** on a non-home screen (UX-H1).
3. **Clickability map:** list everything that looks tappable, then compare with the real handlers in the code (UX-H3). Every icon-only control is conventional for its action and has an accessible name (UX-F4); navigation keeps the labels its platform expects (UX-H13).
4. **Primary-path walk:** for each of the top tasks, rate every step self-evident, needs a moment, or needs explanation (UX-H2), and note any step that is not a mindless choice (P6).
5. **Gulf check** per action: can the user tell what it will do, and can they tell that it worked? (UX-H6, UX-S10)
6. **Failure walk:** trigger one error, one destructive action, and one back navigation mid-task, in the build when one runs, else in the states shown (UX-H5, UX-H7, UX-H8).
7. **Ethics sweep:** pricing, consent, cancellation, notifications, engagement mechanics (UX-F3, UX-H9, UX-S12).
8. **Hierarchy and density:** blurred and grayscale top three focal points (UX-S2), primary action count (UX-S1), density against posture (UX-S11 ◐), and the scanner's comfort findings (UX-S13 ◐) read against the screenshots: a ◐ finding the capture contradicts is noted as a false positive for the evals.

**Output:** pass or fail per Hard and floor rule in scope, each failure with its evidence and smallest fix; then the ranked Soft list, each with an "accept with reason" slot the user can fill to record a deliberate exception.

## 3. Context alignment

**Inputs:** the user's request (it says what may change: extend, fix, or reshape); DESIGN.md and its ledger; the library files the task touches (the Components and Screens indexes, the touched component and screen files, the files under their `Used in`); a capture of one existing neighboring screen and the captures of the new work; the code of the new part.

**Role:** a maintainer of this product who knows the existing app and checks that the new part belongs to it.

**Procedure:**

1. **Scope:** nothing outside what the request asked for changed; in a reshape, what the user asked to keep is kept and what they asked to change did change.
2. **Reuse:** existing components and tokens are used; no near-duplicate component, no raw value that a token covers (`design-library.md` §3).
3. **Logic and data:** names of objects, statuses, units, fields, and states match the existing app ("Archived" stays "Archived", not "Closed"); flows that already exist are entered, exited, and confirmed the same way; business rules visible in the existing screens still hold.
4. **Interaction consistency:** the same task works the same way as elsewhere in the product (P2), with the same feedback, confirmation, and undo patterns.
5. **Navigation:** the new screen's entry, exit, and place in the hierarchy match the Screens index.
6. **Words and motion:** one name per action through the flow (`copy.md`), and the existing motion vocabulary reused (`motion.md`).
7. **Icons and market:** the project's one icon set, sizes from its ramp, and no icon outside the level’s rules or component slots without an exception (P1), no missing icon where the level places one (P2); formats, script, and color meanings that match the Market line in DESIGN.md (P1 when a meaning is contradicted, for example falling prices drawn red for a market where red means up).

**Output:** ranked findings, each naming the existing file or screen it conflicts with. P0 when the new part breaks existing logic (a wrong status, a contradicting duplicate flow, a locked token overridden); P1 for an inconsistent pattern for the same task.

## Record

- **Pilot response:** the gate's score line with one field per agent, plus the findings fixed and those still open.
- **Screen file** `## Verification`: the date, the score line, and which agents ran (or ran inline).
- **Build Notes:** open findings, *unevidenced* findings, calibrating-rule findings, and the think-aloud recommendation from `ux-principles.md` §7 when the work ships to real users.
