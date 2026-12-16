# Page review

Contents: Reviewers · When · Shared rules · Anti-slop reviewer · UX lens · Alignment · Record

The builder rationalizes its own choices; a reviewer that never saw the reasoning catches what the builder explains away. Page reviewers judge only what needs the whole screen: composition, hierarchy, flow, fit with sibling screens. Each component's anatomy, states, tokens and accessibility: `quality/review/component.md`. Cross-component consistency (every button one height and radius) is the probe's `consistency` check, not a reviewer's.

## Reviewers

| agent | asks | rubric | brief (inputs and steps) |
|---|---|---|---|
| **Anti-slop** | Specific to this product, or a default nobody chose? | `craft/anti-slop.md`, the ledger, `apps/tells.md` | `quality/review/prompts/page-anti-slop.md` |
| **UX lens** | Self-evident, scannable, forgiving? | `craft/ux-rules.md`, the profile's UX conventions | `quality/review/prompts/page-ux.md` |
| **Alignment** | Does it fit what exists, as far as the request says it should? | DESIGN.md, the library files the task touches | `quality/review/prompts/page-alignment.md` |

Separate agents, because rubrics in one head compete: the reviewer hunting gradients misses the missing undo.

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

Run in parallel when the environment allows. Reviewers never see each other's findings, nor the component reviewers'.

## Shared rules

- **Read-only.** No edit tools, no Agent tool. A reviewer reads its inputs and returns findings; the builder fixes.
- **Fixed brief.** Start each reviewer from its brief file, placeholders filled from its listed inputs and nothing else. `{units_not_reviewed}`: units no component review ran on.
- **Isolation.** Only the listed inputs: not the conversation, the build reasoning or other reviewers' findings. The role line says it sees this for the first time.
- **Whole screen only.** A defect inside one component goes to its unit reviewer. A page reviewer reports it only when no component review ran on that unit, and says so.
- **Severity, evidence, rank, cap, targeted fixes:** `quality/gate.md` → Severity.
- **Merge.** The builder merges outputs. One element flagged twice: one finding at the higher severity, both rule IDs.
- **Fix loop:** `quality/gate.md` → Fix loop; its two-loop limit covers all page reviewers together.
- **No subagent:** each pass inline, one rubric at a time. Start from the screenshots alone, write the findings, only then re-read the brief or library. Build Notes say the passes were inline.

## Anti-slop reviewer

A design director seeing the screen first. Brief: `quality/review/prompts/page-anti-slop.md`.

## UX lens

A usability evaluator meeting the screen as its user will. Brief: `quality/review/prompts/page-ux.md`.

## Alignment

A maintainer checking the new part belongs. Brief: `quality/review/prompts/page-alignment.md`.

## Record

`quality/gate.md` → Record; the score line carries one field per agent.
