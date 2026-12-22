# Page review

A builder rationalizes its own choices; a reviewer that never saw the reasoning catches what the builder explains away. Page reviewers judge only what needs the whole screen: composition, hierarchy, flow, fit with sibling screens. Each component's anatomy, states, tokens and accessibility: `quality/review/component.md`. Cross-component consistency (every button one height and radius) is the probe's `consistency` check, not a reviewer's.

## Reviewers

Separate agents, because rubrics in one head compete: the reviewer hunting gradients misses the missing undo. Role line, inputs and steps: each brief.

| agent | asks | rubric | brief |
|---|---|---|---|
| **Anti-slop** | Specific to this product, or a default nobody chose? | `craft/anti-slop.md`, the ledger, `apps/tells.md` | `quality/review/prompts/page-anti-slop.md` |
| **UX lens** | Self-evident, scannable, forgiving? | `craft/ux-rules.md`, the profile's UX conventions | `quality/review/prompts/page-ux.md` |
| **Alignment** | Does it fit what exists, as far as the request says it should? | DESIGN.md, the library files the task touches | `quality/review/prompts/page-alignment.md` |
| **Usability test** | Can this user finish the top tasks, thinking aloud? | the packet's User, Use and Purpose lines; the walker (`quality/review/context.md` → Walkers) | `quality/review/prompts/page-usability.md` |
| **Laws of UX** | Where does known psychology predict this user slips? | `craft/ux-laws.md` | `quality/review/prompts/page-laws.md` |
| **Perception** | What will this user miss, misread or forget? | `craft/ux-people.md` | `quality/review/prompts/page-perception.md` |
| **Research check** | Which choices rest on guesses about the user? | the packet's origin tags | `quality/review/prompts/page-research.md` |
| **Platform contract** | Does it keep its platform's duties, whatever its look? | `platforms/contract.md` | `quality/review/prompts/page-contract.md` |

Every reviewer gets the context packet (`quality/review/context.md`). The research check never blocks: its table goes to the report and Build Notes, never into the merge.

### Alignment

The maintainer's check that a new part belongs: `quality/review/prompts/page-alignment.md`.

## When

`tune`, `continue`, new screens on a library, building the remaining screens, `review`, mirror as a report: `quality/review/page-later.md`.

| moment | anti-slop | UX lens | alignment | component review |
|---|---|---|---|---|
| pilot of a new design | ✓ | ✓ | only when it must fit something existing (partial or code-only design, a product the request names) | context tier, every unit |
| pilot of a reshape | ✓ | ✓ | ✓, checking what the user asked to keep | context tier, every unit |
| mirror turned into a new design | ✓ | ✓ | — | context tier, every unit |
| component sheet built or changed (pilot confirmed, library write, token change) | — | — | — | isolation tier: the sections the change touches; every section on a token or `settings` change |
| a new component, in any mode | by its mode's row | by its mode's row | by its mode's row | isolation tier on its sheet section when a sheet exists, context tier on each screen that uses it |

Wherever the UX lens runs, its companions join by the screen's level (`quality/review/context.md` → Level):

| level | usability test | Laws of UX | perception | platform contract | research check | cross-check |
|---|---|---|---|---|---|---|
| light | builds only, one walker | — | — | native builds only | pilot of a new design or reshape | — |
| medium | ✓ one walker | ✓ | ✓ | ✓ | pilot of a new design or reshape; risk screen of a build | ✓ |
| heavy | ✓ two walkers | ✓ | ✓ | ✓ | ✓ | ✓ |

"Builds only": every mode except `review`. A light `review` runs the anti-slop and UX lens alone, with no component review, and its report names what did not run.

The platform contract reviewer runs on every app type, with the target's contract file. On native screens the anti-slop reviewer gets only the tells the look allows (`quality/review/native.md` → Layers). Under `custom` or `mixed`, alignment judges the own system against `settings.design-system` or the app's repeated components, and the UX lens walks each custom control on a top task.

Run in parallel when the environment allows. Reviewers never see each other's findings, nor the component reviewers'. Only the cross-check sees them, after the merge.

## Shared rules

- **Read-only.** No edit tools, no Agent tool. A reviewer reads its inputs and returns findings; the builder fixes.
- **Fixed brief.** Start each reviewer from its brief file, placeholders filled from its listed inputs and nothing else. `{units_not_reviewed}`: units no component review ran on.
- **Context packet.** `{context}` in every brief: user, purpose, system, design (`quality/review/context.md`). Fill it once per screen, before any reviewer starts.
- **Isolation.** A fresh agent with only the listed inputs (`quality/review/context.md` → Fresh start). The role line says it sees this for the first time.
- **Whole screen only.** A defect inside one component goes to its unit reviewer. A page reviewer reports it only when no component review ran on that unit, and says so.
- **Severity, evidence, rank, cap, targeted fixes:** `quality/gate.md` → Severity.
- **Merge.** The builder merges outputs. One element flagged twice: one finding at the higher severity, both rule IDs.
- **Fix loop:** `quality/gate.md` → Fix loop; its two-loop limit covers all page reviewers together.
- **No subagent:** inline passes, `quality/review/fallbacks.md`.

## Cross-check

A fresh auditor after the merge, at medium and heavy (`quality/review/context.md` → Level): `quality/review/prompts/page-crosscheck.md`.

- **Inputs:** the packet, the captures, the merged findings with reviewer names removed, and what each reviewer and check covered.
- **Evidence, not taste.** It keeps, drops, downgrades, raises or merges findings, and names gaps no reviewer covered. A new finding needs full evidence.
- **The builder applies every verdict.** Only a probe number overrules one; the loser is logged as an eval false positive.
- **Needs source:** the builder looks the rule up, or lowers the finding (`core/research.md` → Review).
- **Once per loop,** on that loop's merged findings. Its raises and new findings join the fix loop.

## Record

`quality/gate.md` → Record; the score line carries one field per agent.
