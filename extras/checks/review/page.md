# Page review

A builder rationalizes its own choices; a reviewer that never saw the reasoning catches what the builder explains away. Page reviewers judge only what needs the whole screen: composition, hierarchy, flow, fit with sibling screens. Each component's anatomy, states, tokens and accessibility: `extras/checks/review/component.md`. Cross-component consistency (every button one height and radius) is the probe's `consistency` check, not a reviewer's.

## Reviewers

Separate agents, because rubrics in one head compete: the reviewer hunting gradients misses the missing undo. Role line, inputs and steps: each brief.

| agent | asks | rubric | brief |
|---|---|---|---|
| **Anti-slop** | Specific to this product, or a default nobody chose? | `rules/anti-slop.md` (websites: `rules/website-tells.md` too), the ledger, `checks/app-tells.md` (email: `extras/platforms/email/look.md` → Tells) | `extras/checks/review/prompts/page-anti-slop.md` |
| **UX lens** | Self-evident, scannable, forgiving? | `rules/usability.md`, the profile's UX conventions | `extras/checks/review/prompts/page-ux.md` |
| **Alignment** | Does it fit what exists, as far as the request says it should? | DESIGN.md, the library files the task touches | `extras/checks/review/prompts/page-alignment.md` |
| **Usability test** | Can this user finish the top tasks, thinking aloud? | the packet's User, Use and Purpose lines; the walker (`extras/checks/review/context.md` → Walkers) | `extras/checks/review/prompts/page-usability.md` |
| **Laws of UX** | Where does known psychology predict this user slips? | `extras/rules/psychology.md` | `extras/checks/review/prompts/page-laws.md` |
| **Perception** | What will this user miss, misread or forget? | `extras/rules/perception.md` | `extras/checks/review/prompts/page-perception.md` |
| **Research check** | Which choices rest on guesses about the user? | the packet's origin tags | `extras/checks/review/prompts/page-research.md` |
| **Platform contract** | Does it keep its platform's duties, whatever its look? | `platforms/duties/all.md` | `extras/checks/review/prompts/page-contract.md` |

Every reviewer gets the context packet (`extras/checks/review/context.md`). The research check never blocks: its table goes to the report and Build Notes, never into the merge.

## When

`tune`, `continue`, new screens on a library, building the remaining screens, `review`: `extras/checks/review/page-later.md`. Mirror as a report: no reviewer.

| moment | anti-slop | UX lens | alignment | component review |
|---|---|---|---|---|
| pilot of a new design | ✓ | ✓ | only when it must fit something existing (partial or code-only design, a product the request names) | context tier, every unit |
| pilot of a reshape | ✓ | ✓ | ✓, checking what the user asked to keep | context tier, every unit |
| mirror turned into a new design | ✓ | ✓ | — | context tier, every unit |
| component sheet built or changed (pilot confirmed, library write, token change) | — | — | — | isolation tier: the sections the change touches; every section on a token or `settings` change |
| a new component, in any mode | by its mode's row | by its mode's row | by its mode's row | isolation tier on its sheet section when a sheet exists, context tier on each screen that uses it |

Component review runs on web and email only (`extras/checks/review/component.md`).

Wherever the UX lens runs, its companions join by the screen's level (`extras/checks/review/context.md` → Level):

| level | usability test | Laws of UX | perception | platform contract | research check | cross-check |
|---|---|---|---|---|---|---|
| light | builds only, one walker | — | — | native builds only | pilot of a new design or reshape | — |
| medium | ✓ one walker | ✓ | ✓ | ✓ | pilot of a new design or reshape; risk screen of a build | ✓ |
| heavy | ✓ two walkers | ✓ | ✓ | ✓ | ✓ | ✓ |

"Builds only": every mode except `review`. A light `review` runs the anti-slop and UX lens alone, with no component review, and its report names what did not run.

The platform contract reviewer runs on every app type, with the target's contract file. On native screens the anti-slop reviewer gets only the tells the look allows (`extras/checks/review/native.md` → Layers). Under `custom` or `mixed`: alignment judges the own system against `settings.design-system` or the app's repeated components; the UX lens walks each custom control on a top task.

Run in parallel when the host has subagents and permits them; else one after another in the main chat (`extras/checks/review/fallbacks.md` → Passes). Reviewers never see each other's findings, nor the component reviewers'. Only the cross-check sees them, after the merge.

## Shared rules

- **Read-only.** No edit tools, no Agent tool. A reviewer reads its inputs and returns findings; the builder fixes.
- **Fixed brief.** Start each reviewer from its brief file. Fill placeholders from its listed inputs, nothing else. `{units_not_reviewed}`: units no component review ran on.
- **Context packet.** `{context}` in every brief. Fill it once per screen, before any reviewer starts.
- **Isolation.** A fresh agent with only the listed inputs (`extras/checks/review/context.md` → Fresh start). The role line says it sees this for the first time.
- **Whole screen only.** A defect inside one component goes to its unit reviewer. A page reviewer reports it only when no component review ran on that unit, and says so.
- **Severity, evidence, rank, cap, targeted fixes:** `checks/quick-check.md` → Severity.
- **Merge.** The builder merges outputs. One element flagged twice: one finding at the higher severity, both rule IDs.
- **Fix loop:** `checks/quick-check.md` → Fix loop; its two-loop limit covers all page reviewers together.
- **No subagents,** because the host cannot create them or does not permit them: the main chat runs the same reviews, `extras/checks/review/fallbacks.md`.

### Failed subagent

One that starts and then errors, times out, comes back empty or ignores its reply shape has failed. That is not "no subagents": the others go on. Start it once more, fresh, with the same brief. The same rule covers component, cross-check and web research agents.

It fails again: ask what to do next. Let the others finish first, then one question for all that failed, each with its reason:

1. **Review it in this chat** (**Recommended**): `extras/checks/review/fallbacks.md` → Rules for each pass.
2. **Try again** with a new subagent, once more.
3. **Skip it.** The report lists it as **not done**, never as a pass, and the score line shows `—`.

Unattended, or no answer: 1, and the report says so.

## Cross-check

A fresh auditor after the merge, at medium and heavy (`extras/checks/review/context.md` → Level): `extras/checks/review/prompts/page-crosscheck.md`.

- **Inputs:** the packet, the captures, the merged findings with reviewer names removed, and what each reviewer and check covered.
- **Evidence, not taste.** It keeps, drops, downgrades, raises or merges findings, and names gaps no reviewer covered. A new finding needs full evidence.
- **The builder applies every verdict.** Only a probe number overrules one; the loser goes in Build Notes as a false positive.
- **Needs source:** the builder looks the rule up, or lowers the finding (`extras/intake/research.md` → Review).
- **Once per loop,** on that loop's merged findings. Its raises and new findings join the fix loop.

## Record

`extras/checks/gate.md` → Record; the score line carries one field per agent.
