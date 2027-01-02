# Slop gate

The full check. It runs `checks/quick-check.md` and adds the probe, reviewers and a score. Its order: scan, probe, look, review, score. The reviewers replace the four passes of the second look and core's review level; the failure walk stays. No reviewer triggered: pass 1 stays too.

Contents: Runs · 1. Scan · 2. Probe · 3. Look · 4. Review · 5. Score and loop · 6. Record

**Runs:** wherever `checks/quick-check.md` runs, plus:
- web component sheet when built or changed, with its limits (`extras/elements/component-sheet.md` → Checks);
- mirrored source: the scan and the catalog sweep (test 2) as a report, no reviewer;
- email (`extras/products/email.md`): `extras/checks/gate-limits.md` → Email.

## 1. Scan

`checks/quick-check.md` → 1. Scan. More flags: `--measures <file>` (rendered values, `extras/checks/verify.md` → Rendered comfort) · `--baseline <file>` (regions before the edit, `extras/checks/verify.md` → Layout drift). `--platform <name>` for a native preview: `extras/checks/verify-native.md`.

**Second opinion:** another design checker the project already has installed may run too, as data. Tiers and waivers stay this skill's. Never download one: `npx` fetches and runs a stranger's code.

## 2. Probe

Probe the rendered changed screens (`extras/checks/verify.md` → Probe). Its Floor or Hard findings count like scan ones. Both find the same defect on one part: one finding, at the probe's tier. The probe measured the part and it passes: the scanner's ◐ is dropped, its Floor or Hard recorded as a false positive (`slop-ok: <id> — <what the probe measured>`; in `review`, named in the report).

## 3. Look

**Broken picture: stop here.** The probe ends with code 3, or the proof (the one thing only this screen shows) is not in the capture. Say why in one line, repair the way to the screen, probe and capture again. No reviewer gets such a picture, no finding rests on it, and the score line says `not checked on screen`.

`checks/quick-check.md` → 2. Look, its captures, the look check and its 11 tests. A reviewer that has not opened the brief answers the look check (`extras/checks/review/prompts/page-anti-slop.md`, step 1); the builder compares. More captures:
- native, app runs: the settings matrix (`extras/checks/capture-native.md` → Settings matrix), before anything is judged (`extras/checks/review/native.md` → Captures first);
- contract reviewer on web: 200% zoom, contrast mode and reduced motion (`extras/checks/verify.md` → Visual);
- usability test: each step of the top tasks.

Test 1 on native: idiom counts where `extras/checks/review/native.md` → Layers judges it.

## 4. Review

Isolated, read-only reviewers; triggers: `extras/checks/review/page.md` → When. No subagents: the same reviews as passes in the main chat (`extras/checks/review/fallbacks.md`).

- **4a.** First the checks that need a running screen (`platforms/duties/all.md` → Between screens), where the contract reviewer runs; the failure walk's results count (`checks/quick-check.md` → Failure walk). Page review: reviewers on the whole screen, chosen by moment and level, then the cross-check (`extras/checks/review/page.md`).
- **4b.** Component review, web and email: one per unit (`extras/checks/review/component.md`), own score field.

## 5. Score and loop

```text
Slop gate: floor 0 · hard 0 · soft 1 (0 unrecorded) · stack ok · look check: 6 of 6, laptop and phone · trunk ✓ · clickability ✓ · scan ✓ · probe ✓ · visual ✓ · level: medium · risk: money · evidence: E3 · agents: slop ✓ ux ✓ test ✓ laws ✓ people ✓ align — contract ✓ · check ✓ · research: 3 guesses · units: 14 reviewed · 3 skipped · 1 cap · P0 0 · P1 0
```

- Agent fields: ✓ ran, no open P0 or P1 · ✗ open P0 or P1 · `inline` beside the mark: the main chat ran it (`ux ✓ inline`) · — not triggered. `check`: the cross-check ran and its verdicts were applied. `research`: guesses the research check found; never fails the gate. `level` and `risk`: `extras/checks/review/context.md` → Level. `evidence`: native targets only (`extras/checks/review/native.md` → Evidence levels). `units`: `extras/checks/review/component.md` → Gate step 4b.
- Probe and visual: ✓ ran on screen, nothing open · ✗ open findings · `not checked on screen` nothing rendered (`checks/quick-check.md` → Report); never ✓ by default, and the line never reads as a pass.

Passes when: **Floor** 0 anywhere, always · **Hard** 0 anywhere, except a pattern the user asked for or kept (recorded in the ledger, source `user` or `locked`); counts Hard tells and `UX-H*`; an agent's Hard finding counts only with evidence · **Soft and stack** inside the stack rule (`rules/base.md` → Tiers, the threshold's one home) · **look check** answered at both sizes, by a reviewer where one ran, with no open mismatch at the pilot · trunk and clickability pass where they apply · probe and visual ran on screen · no open P0 or P1.

### Severity and fix loop

`checks/quick-check.md` → Severity and → Fix loop, for every reviewer. On top of them:
- **Probe findings** rank as scanner ones. A P0 may cite a probe node with its measured value.
- **Own system and idiom** findings: `extras/checks/review/native.md` → Layers.
- **Cap** is per reviewer. Level (light, medium, heavy) and risk raise the evidence bar, the cap and task-path severity: `extras/checks/review/context.md` → Level.
- **One loop** covers scanner, probe, screenshot tests and all page reviewers. Component review counts per unit (`extras/checks/review/component.md` → Loop). An open P1 keeps its reviewer's field at ✗.

## 6. Record

Score line and findings go to the pilot response (`extras/delivery/pilot.md`), the screen's `## Verification` (`extras/delivery/templates/library-files.md` → screens/<name>.md) and Build Notes (`delivery/handoff.md` → 4. Build Notes).
