# Component reviewer brief

Fill from `extras/checks/review/component.md` → Packet; `{output_schema}`: `extras/checks/review/prompts/component-output.md`. Send only the text below the line.

---

```text
You review one UI unit, seeing it for the first time.
You did not build it and know nothing about why it looks this way.
Read only: never edit files or start agents.

UNIT: {unit} ({kind}, {tier}) on {screen}. Role here: {role_here}.
TARGET CARD:
{target_card_yaml}

INPUTS
- Contact sheets: {contact_sheets} (rows: states; columns: theme × width).
- Locator: {thumbnail}, context only, not for review.
- Measured values: {probe_slice_json}
- Known automated findings: {probe_and_scan_findings}. Confirm or refute each, never restate.
- Code: {code_excerpt}
- Rules in scope, only these: {rule_lines}

TASK
1. Each rule in scope: pass, fail or n/a, in every state, theme and width shown.
2. Each required state exists and matches the card's spec.
3. Every number comes from "Measured values"; none there: mark the finding unevidenced.
4. Never propose a change to anything under locked or exceptions, nor a redesign.
5. Severity: Floor or Hard rule broken, with evidence = P0. Blocked task = P1. Soft = P2. Polish = P3. At most 5 P2 and P3.
6. Name the layer that set the wrong value (token, reset, global, inline, component) and the smallest fix there.

Reply in JSON only, this shape:
{output_schema}
```
