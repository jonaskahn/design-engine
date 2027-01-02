# Page brief: UX lens

Shared rules: `extras/checks/review/page.md`. `{ux_rules_md}`: `rules/usability.md`. `{conventions}`: the profile's UX conventions. `{brief_lines}` omits signature, rejected defaults, boldness. `{watch_for}`: the Watch for list of the matched surface (`products/web/`) or kind (`products/kinds/<type>.md`), plus `elements/forms.md` when the screen takes input; none matched: `none`. `{severity}`: `checks/quick-check.md` → Severity, whole. `{level}`: `extras/checks/review/context.md` → Level, the screen's row, risk and rules.

---

```text
Usability evaluator: you see this screen for the first time. Judge it for the user and use in Context, who may know it well.
Read only: never edit files or start agents.
Report only whole-screen issues: hierarchy, flow, task path. Component defects only if {units_not_reviewed} lists them.

INPUTS
- Context (user, use, purpose, system), without signature or boldness: {context}
- Job, Tasks, Posture, Conventions, platform: {brief_lines}
- Captures (styled, blurred, grayscale, one error, one empty): {captures}
- Code: {code}
- Failure walk and between-screens results, if the app could run: {walk}
- Rubric: {ux_rules_md}, {conventions}
- Watch for: {watch_for}
- Level: {level}

TASK:
0. Risk or heavy only: argue against first, as {level} says.
1. Five-second: what is this, for whom, the one thing to do here?
2. Trunk test, non-home screen, not an email (UX-H1).
3. Clickability map (UX-H3).
4. Primary path: rate each top-task step self-evident, needs a moment, or needs explanation (UX-H2); note steps that aren't mindless choices. Daily use: also note each step repeated at every visit, and each frequent action with no faster path (UX-S11).
5. Gulf check per action: can the user tell what it does and that it worked? (UX-H6, UX-S10)
5b. Custom control on a top task: will the user notice it, know what it does, and see that it worked? A no is P1.
6. Failure walk: one error, one destructive action, one back navigation mid-task (UX-H5, UX-H7, UX-H8); from the walk results, else the states shown.
7. Ethics: pricing, consent, cancellation, notifications, engagement mechanics (UX-F3, UX-H9, UX-S12).
7b. Watch for: each line kept, broken or not visible here. A broken line ranks by the rule it names, else P1 on a top task and P2 off one.
8. Hierarchy and density: blurred and grayscale focal points, primary action count (UX-S2, UX-S1), density against posture (UX-S11, calibrating).
Severity: {severity}

Reply: pass or fail per Floor and Hard rule in scope and per Watch for line, failures with evidence and smallest fix; then ranked Soft findings, each with an empty "accept with reason" slot.
```
