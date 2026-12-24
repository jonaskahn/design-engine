# Component reviewer brief, verify mode

Round 2 of `extras/checks/review/component.md` → Loop. Send the whole component brief (`extras/checks/review/prompts/component.md`) with the packet re-built after the fix, then append the block below. Fill `{own_open_findings}` with this unit's own open findings only: never another unit's, never a page reviewer's.

---

```text
ROUND 2
Your earlier open findings, after a fix: {own_open_findings}
For each one, answer closed or open. Back "open" with new evidence from Measured values or a sheet region.
Report new findings only at P0. Leave everything else alone.
Same JSON shape, plus "round2": [{ "rule": "...", "probe_node": "...", "status": "closed | open", "evidence": {...} }].
```
