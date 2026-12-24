# Component reviewer output

Fills `{output_schema}` in `extras/checks/review/prompts/component.md` and `extras/checks/review/prompts/interaction.md`. Rules: `extras/checks/review/component.md` → Output.

```json
{
  "unit": "button/primary",
  "verdict": "pass | fail | blocked | not-checked-on-screen",
  "rules": { "UX-F1": "pass", "UX-H6": "fail", "UX-S1": "n/a" },
  "findings": [{
    "rule": "UX-F1", "severity": "P0",
    "state": "pressed", "theme": "dark", "viewport": 360,
    "evidence": { "sheet": 2, "region": [412, 96, 88, 40], "probe_node": "main > form > button.btn",
                  "measured": "hit 80x20", "expected": ">= 44x44 coarse" },
    "layer": "token | reset | global | inline | component",
    "fix": "min-block-size on .btn under (pointer: coarse)",
    "fix_scope": "component", "confidence": "high"
  }],
  "states_missing": ["pending"],
  "not_checkable": ["screen reader announcement"],
  "calibrating": []
}
```
