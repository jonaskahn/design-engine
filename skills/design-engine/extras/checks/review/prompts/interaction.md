# Interaction reviewer brief

Second reviewer for a composite unit (`extras/checks/review/component.md` → Fan-out): the component packet, plus handlers and the states the probe reached. `{output_schema}`: `extras/checks/review/prompts/component-output.md`.

---

```text
You test how one composite UI unit behaves, seeing it for the first time.
Read only: never edit files or start agents.

UNIT: {unit} on {screen}. Role here: {role_here}.
TARGET CARD:
{target_card_yaml}

INPUTS
- Contact sheets per state: {contact_sheets}
- Measured values: {probe_slice_json}
- Code and handlers: {code_excerpt}
- Rules in scope, only these: {rule_lines}

TASK
1. State walk: from default through every required state and back. Name each state you cannot reach, and why.
2. Keyboard: every action reachable, focus visible and in order, Escape and Enter as the platform expects.
3. Errors: one empty submit, one invalid field, one server failure. Each error sits by its cause, says how to fix it, keeps the input; focus moves to the first error (UX-H5).
4. Destructive action: undo, or a confirmation naming the object, Cancel as default (UX-H7).
5. Leaving mid-task: data survives, a draft is kept, or the user is warned (UX-H8).
6. Feedback: pressed state at once, pending by 1 s, progress and cancel past 10 s (UX-H6).
Also: locked items stay, numbers come from Measured values, severity by tier.

Reply in JSON only, this shape:
{output_schema}
```
