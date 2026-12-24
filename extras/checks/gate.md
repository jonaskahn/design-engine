# Slop gate

Contents: Runs · 1. Scan · 2. Probe · 3. Look · 4. Review · 5. Score and loop (Severity, Fix loop) · 6. Record

Judges what rendered. Did it slide back to defaults? Does it still work for its user? A passing plan can still slide back (a component from another session, a library default nobody overrode, a reveal added "for polish").

**Runs:**
- pilot: after build, before it is shown;
- every page or screen after a build or fix, scoped to the change;
- web component sheet when built or changed, with its limits (`extras/elements/component-sheet.md` → Checks);
- mirrored source: the scan and the catalog sweep (3. Look, test 2) as a report, no reviewer, no fix loop;
- `review`: report only, no fix loop;
- email (`products/email.md`): `extras/checks/gate-limits.md` → Email.

## 1. Scan

Project root, Node 18+, no install (`<skill-dir>` holds `SKILL.md`):

```text
node <skill-dir>/scripts/slop-scan.mjs <changed files or folders>
```

Finds DESIGN.md at root, `docs/` or `design/` (or `--design <path>`), reads `settings:`, honors the ledger's Deliberate exceptions and token fonts. Exit 1: an unwaived floor or Hard finding. Exit 2, "Nothing was scanned": a wrong path or no file it reads; fix the path, never report it as clean.

- Flags: `--json` · `--max-soft <n>` (CI gate) · `--rules` (every rule) · `--tables` (taste-number tables) · `--measures <file>` (rendered values, `extras/checks/verify.md` → Rendered comfort) · `--density <level>` · `--platform <name>` (native preview, `extras/checks/verify-native.md`) · `--baseline <file>` (regions before the edit, `extras/checks/verify.md` → Layout drift) · `--screen <screens/<name>.md>` (its `range:`) · `--range <safe|distinct|bold>`. One surface per scan.
- Tiers: `FLOOR` (no ledger waiver; inline `slop-ok: <id> — <reason>` only records a detector false positive) · `HARD` (an inline `slop-ok` needs its reason) · `SOFT` · `CAL` (◐, shown, never counted; comfort rules report measured value, expected value, level).
- **Cascade:** `cascade-floor` (Hard) names the reset or global rule that won and the padding it took. Fix that rule, not the component (`rules/build.md` → Screen is the truth).
- **No Node**, or what the scanner covers in **native code:** `extras/checks/gate-limits.md` → No Node, Native code.
- **Second opinion:** a richer installed detector (e.g. `npx impeccable detect`) runs as data. Tiers and waivers stay this skill's.
- **Waivers need reasons.** Never add `slop-ok` or an exception just to pass; an exception names who chose it and why.

## 2. Probe

Probe the rendered changed screens (`extras/checks/verify.md` → Probe). Its Floor or Hard findings count like scan ones. Both find the same defect on one part: one finding, at the probe's tier. The probe measured the part and it passes: the scanner's ◐ is dropped, its Floor or Hard recorded as a false positive (`slop-ok: <id> — <what the probe measured>`; in `review`, named in the report).

## 3. Look

Capture: web, first viewport at every device-set width (`platforms/web/responsive.md`), full page at phone and desktop large; native, simulator or preview at compact and expanded, plus the settings matrix when the app runs (`extras/checks/capture-native.md` → Settings matrix); neither runs, the HTML preview. Both themes when both ship. Plus one error and one empty capture of the primary screen. Contract reviewer on web: also 200% zoom, contrast mode and reduced motion (`extras/checks/verify.md` → Visual). Usability test: each step of the top tasks. Native: `extras/checks/review/native.md` → Captures first.

**Derived:** from first-viewport captures, a blurred copy (about 8 px Gaussian) and a grayscale copy. Transforms, never new renders (ImageMagick `-blur 0x8`, `-colorspace Gray`, Pillow, or a CSS `filter` screenshot).

Tests run on images, not code; reviewers cite them by number.

1. **Hard tells drawn any way:** stripes from pseudo-elements, overlays or images; emoji; proof never supplied; idiom leakage and wrong glass where `extras/checks/review/native.md` → Layers judges idiom.
2. **Catalog sweep:** soft tells by category; stack count per viewport.
3. **Five-second:** first viewport only. What is it, for whom, what is remembered? The third answer should be the signature. "A gradient", "clean", "modern" fail.
4. **Swap:** still works with a competitor's name? Copy and signature aren't specific yet.
5. **Silhouette:** blurred full page matches the brief's silhouette, not the stock sequence. Skeleton exempt: it should look conventional.
6. **Wave:** two or more traits from one wave.
7. **Desire:** would this user want to look? At least one moment of craft: signature, real data rendered well, a type detail. Zero tells and no pull: the brief failed; revisit its signature and boldness.
8. **Over-correction:** a cliché from de-slopping (grain or hairlines everywhere, hard brutal borders, all gray and left-aligned)? A broken convention (control no longer looks clickable, navigation moved)?
9. **Trunk test** (`UX-H1`) on a non-home screen.
10. **Clickability map** (`UX-H3`): what looks tappable against real handlers. A miss either way is a finding.
11. **Hierarchy** (`UX-S2`, `UX-S1`): on blurred and grayscale copies, the top three focal points are title, primary content, primary action; one action dominates.
12. **Color independence** (`UX-F2`): every state distinguishable in grayscale.
13. **States** (`UX-S10`, `UX-H5`): error and empty captures say what happened and what to do, beside the cause.
14. **Icons:** missing and extra glyphs against level, slots and exceptions (proposed values at the pilot); one set, one stroke per size; icon-only controls conventional and named; navigation labels kept (`UX-H13`); RTL mirrors directional glyphs, not media glyphs.
15. **Market:** Market line's formats, script, color meanings. No cultural costume.

## 4. Review

Isolated, read-only reviewers; triggers: `extras/checks/review/page.md` → When.

- **4a.** First the checks that need a running screen (`platforms/duties/all.md` → Between screens), where the contract reviewer runs; the failure walk's results count (`extras/checks/verify.md` → Failure walk and manual passes). Page review: reviewers on the whole screen, chosen by moment and level, then the cross-check (`extras/checks/review/page.md`).
- **4b.** Component review, web and email: one per unit (`extras/checks/review/component.md`), own score field.

## 5. Score and loop

```text
Slop gate: floor 0 · hard 0 · soft 1 (0 unrecorded) · stack ok · signature visible ✓ · five-second: "<answer>" · trunk ✓ · clickability ✓ · scan ✓ · probe ✓ · visual ✓ · level: medium · risk: money · evidence: E3 · agents: slop ✓ ux ✓ test ✓ laws ✓ people ✓ align — contract ✓ · check ✓ · research: 3 guesses · units: 14 reviewed · 3 skipped · 1 cap · P0 0 · P1 0
```

- Agent fields: ✓ ran, no open P0 or P1 · ✗ open P0 or P1 · `inline` done without a subagent · — not triggered. `check`: the cross-check ran and its verdicts were applied. `research`: guesses the research check found; never fails the gate. `level` and `risk`: `extras/checks/review/context.md` → Level. `evidence`: native targets only (`extras/checks/review/native.md` → Evidence levels). `units`: `extras/checks/review/component.md` → Gate step 4b.
- Probe and visual: ✓ ran on screen, nothing open · ✗ open findings · `not checked on screen` nothing rendered (`extras/checks/verify.md` → Report); never ✓ by default, and the line never reads as a pass.

Passes when: **Floor** 0 anywhere, always · **Hard** 0 anywhere, except a pattern the user explicitly asked for (recorded in the ledger); counts Hard tells and `UX-H*`; an agent's Hard finding counts only with evidence · **Soft and stack** inside the stack rule (`rules/base.md` → Tiers, the threshold's one home) · **signature** visible in the first viewport, named by the five-second answer · trunk and clickability pass where they apply · probe and visual ran on screen · no open P0 or P1.

### Severity

| level | means (every reviewer) | scanner and probe tier |
|---|---|---|
| P0 | a Floor or Hard rule broken, or a contract duty whose loss blocks a task, with evidence | Floor, Hard |
| P1 | a blocked or confusing task; stacked or generic structure; a conflict with existing logic | — |
| P2 | one Soft issue; a P0 claim without full evidence, marked *unevidenced*; a platform claim without a source, marked *unverified* | Soft |
| P3 | polish | — |

- **Layers:** contract findings, on every app type, rank by `platforms/duties/all.md` → Judging; own system and idiom findings by `extras/checks/review/native.md` → Layers. A custom look is never a finding by itself, on any app type (`extras/checks/review/look.md` → Four questions).
- **Existing logic** conflict (P1): wrong status name, contradicting duplicate flow, locked token overridden, shell changed outside the request. P0 only when it also breaks a Floor or Hard rule.
- **Evidence.** A P0 names rule ID, element (component, selector or visible label) and where: screenshot region (capture file and area) or probe node with measured value. Any missing: P2, *unevidenced*. Scanner findings carry `file:line`.
- **Level** (light, medium, heavy) and risk raise the evidence bar, the cap and task-path severity: `extras/checks/review/context.md` → Level.
- **How often it hurts.** Within a level, rank by three things: how often the user meets the problem, how hard it is to get past, whether it returns at every visit. A P3 repeated in a daily task counts as P2. Meeting a problem only once never lowers a Floor, a Hard rule or a blocked task.
- **Rank and cap.** P0 and P1 in full. P2 and P3: at most five per reviewer, worst first. ◐ in a separate list that never fails the gate.
- **Targeted fixes only.** Smallest fix each. Reviewers never propose a reshape and never re-pick a locked decision (direction, palette, type, a recorded exception). A valid recorded exception is never a finding: none lifts a Floor, and a Hard rule lifts only with source `user` or `locked` (`rules/base.md` → Precedence).

### Fix loop

Fails: fix and re-check, **at most two loops**. One loop covers scanner, probe, screenshot tests and all page reviewers; component review counts per unit (`extras/checks/review/component.md` → Loop). Options per finding: fix · recorded exception · different direction; one **Recommended**.

In the loop: Floor, Hard, P0, P1 fixed · Soft unrecorded and visual findings (at their tier) fixed until pass conditions hold · P2, P3 listed · ◐ listed apart, never counted.

Anything still open after loop 2: `extras/checks/gate-open.md`.

## 6. Record

Score line and findings go to the pilot response (`extras/delivery/pilot.md`), the screen's `## Verification` (`extras/delivery/templates/library-files.md` → screens/<name>.md) and Build Notes (`delivery/handoff.md` → 4. Build Notes).
