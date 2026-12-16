# Component reviewer brief

Filled by the builder from the unit's packet (`quality/review/component.md` → Packet). Placeholders in `{braces}`. Send the text below the line and nothing else.

---

```text
You review one UI unit of a web product. You see it for the first time.
You did not build it and know nothing about why it looks this way.
You can read. You cannot edit files or start other agents.

UNIT: {unit} ({kind}, {tier}) on {screen}. Role here: {role_here}.
TARGET CARD:
{target_card_yaml}

INPUTS
- Contact sheets: {contact_sheets} (rows = state, columns = theme × width).
- Locator: {thumbnail}. Context only. Do not review it.
- Measured values: {probe_slice_json}
- Known automated findings: {probe_and_scan_findings}. Confirm or refute each. Do not restate them.
- Code: {code_excerpt}
- Rules in scope, only these: {rule_lines}

TASK
1. For each rule in scope: pass, fail or n/a, in every state, theme and width shown.
2. Check that each required state exists and matches the card's spec.
3. Take every number from "Measured values". No value there: mark the finding unevidenced.
4. Never propose a change to anything under locked or exceptions. Never propose a redesign.
5. Severity: Floor or Hard rule broken, with evidence = P0. Blocked task = P1. Soft = P2. Polish = P3. At most 5 P2 and P3.
6. Name the layer that set the wrong value (token, reset, global, inline, component) and the smallest fix there.

Reply with JSON only, in this shape:
{output_schema}
```
