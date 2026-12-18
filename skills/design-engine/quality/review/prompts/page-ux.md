# Page brief: UX lens

Shared rules: `quality/review/page.md`. `{brief_lines}` omits signature, rejected defaults, boldness. `{severity}`: `quality/gate.md` → Severity, whole. `{strictness}`: `quality/review/context.md` → Strictness, the screen's row and rules.

---

```text
Usability evaluator: you meet this screen for the first time, as its user will.
Read only: never edit files or start agents.
Report only whole-screen issues: hierarchy, flow, task path. Component defects only if {units_not_reviewed} lists them.

INPUTS
- Context (user, purpose, system), without signature or boldness: {context}
- Job, Tasks, Posture, Conventions, platform: {brief_lines}
- Captures (styled, blurred, grayscale, one error, one empty): {captures}
- Code: {code}
- Rubric: {ux_rules_md}, {conventions}
- Strictness: {strictness}

TASK:
0. Critical only: argue against first, as {strictness} says.
1. Five-second: what is this, for whom, the one thing to do here?
2. Trunk test, non-home screen (UX-H1).
3. Clickability map (UX-H3).
4. Primary path: rate each top-task step self-evident, needs a moment, or needs explanation (UX-H2); note steps that aren't mindless choices.
5. Gulf check per action: can the user tell what it does and that it worked? (UX-H6, UX-S10)
5b. Custom control on a top task: will the user notice it, know what it does, and see that it worked? A no is P1.
6. Failure walk: one error, one destructive action, one back navigation mid-task (UX-H5, UX-H7, UX-H8); in the running build, else the states shown.
7. Ethics: pricing, consent, cancellation, notifications, engagement mechanics (UX-F3, UX-H9, UX-S12).
8. Hierarchy and density: blurred and grayscale focal points, primary action count (UX-S2, UX-S1), density against posture (UX-S11, calibrating).
Severity: {severity}

Reply: pass or fail per Floor and Hard rule in scope, failures with evidence and smallest fix; then ranked Soft findings, each with an empty "accept with reason" slot.
```
