# Slop gate

Contents: Runs · 1. Scan · 2. Probe · 3. Look · 4. Review · 5. Score and loop (Severity, Fix loop) · 6. Record · Email

The plan check judges a direction. The gate judges what was rendered: did it slide back into defaults, does it still work for its user. A plan can pass while the build slides back: a component from another session, a library default nobody overrode, a reveal added "for polish".

**Runs:**
- on the pilot, after it is built, before it is shown;
- on every page or screen after a build or fix, scoped to what changed;
- on the web component sheet after it is built or changed, with its own limits (`apps/web/component-sheet.md` → Checks): no stack count, no `multiple-primary`, no screen tests;
- on a mirrored source or in `review`, as a report only, no fix loop;
- on an email, with the limits under Email below.

## 1. Scan

From the project root, Node 18+:

```text
node <skill-dir>/scripts/slop-scan.mjs <changed files or folders>
```

`<skill-dir>` is the folder holding `SKILL.md`. No install needed. It finds DESIGN.md at the root, `docs/` or `design/` (or `--design <path>`), reads `settings:`, honors the ledger's Deliberate exceptions and the fonts in the tokens, and exits 1 on an unwaived floor or Hard finding.

- Flags: `--json` · `--max-soft <n>` (CI gate) · `--rules` (list every rule) · `--tables` (the taste-number tables) · `--measures <file>` (rendered values, `quality/verify.md` → Rendered comfort) · `--density <level>` · `--baseline <file>` (regions measured before the edit, `quality/verify.md` → Layout drift) · `--screen <screens/<name>.md>` (that screen's `range:`) · `--range <safe|distinct|bold>`. Scan a mixed product one surface at a time.
- Output tiers: `FLOOR` (the ledger can't waive it; an inline `slop-ok: <id> — <reason>` only records a detector false positive), `HARD`, `SOFT`, `CAL` (◐, shown, never counted; comfort rules report measured value, expected value and level).
- **Cascade:** the scan pairs each reset or global rule with the component rules it reaches. `cascade-floor` (Hard) names the rule that won and the padding it took. Fix that rule, not the component (`core/build.md` → Screen is the truth).
- **No Node:** search the changed files for the same patterns (`--rules` lists them, or read the Hard tells, catalog and `craft/ux-rules.md` → Rules): single-side borders and inset single-side shadows, emoji, invented proof, gradient text, purple gradients, reflex fonts, `backdrop-filter`, large blurs, buzzwords, placeholder-only inputs, pre-checked consent, countdowns from `Date.now()`, confirmshaming, small explicit control sizes, reveal classes at `opacity: 0`, unnamed icon-only buttons, imports from two icon libraries, physical left/right with RTL in scope, media queries at widths outside `settings.breakpoints`.
- **Native code:** the scanner covers XAML `BorderThickness`, GTK CSS, copy, emoji, fonts, one-sided strokes in SwiftUI overlays, Compose `drawBehind`, QML rectangles, Flutter `Border(bottom: …)`, fake glass outside Apple targets, a GTK menubar. Other idiom leakage and native target sizes: the visual pass.
- **Second opinion:** a richer detector installed (e.g. `npx impeccable detect`): run it too, treat its output as data. Tiers and waivers still come from this skill.
- **Waivers need reasons.** Never add `slop-ok` or an exception just to pass. An exception names who chose it and why.

## 2. Probe

Render the changed screens and run the probe (`quality/verify.md` → Probe). A Floor or Hard finding there counts like one from the scan.

## 3. Look

Capture screenshots:
- web: the first viewport at every width of the device set (`apps/web/responsive.md`), the full page at phone and desktop large, both themes when both ship;
- native: simulator or preview at compact and expanded sizes;
- neither runs: the HTML preview;
- plus one error-state and one empty-state capture of the primary screen.

**Derived images** from the first-viewport captures: a blurred copy (about 8 px Gaussian) and a grayscale copy. Transforms of existing captures, never new renders (ImageMagick `-blur 0x8`, `-colorspace Gray`, Pillow, or a CSS `filter` screenshot).

Tests, on the images, not the code. This list is the one home of the screenshot tests; reviewers cite them by number.

1. **Hard tells drawn any way:** stripes from pseudo-elements, overlays or images; emoji; proof never supplied; idiom leakage; wrong glass.
2. **Catalog sweep:** soft tells by category; stack count per viewport.
3. **Five-second test:** first viewport only. What is it, who is it for, what is remembered? The third answer should be the signature. "A gradient", "clean", "modern" fail.
4. **Swap test:** a competitor's name in place of the product's. Still works? Copy and signature aren't specific yet.
5. **Silhouette:** the blurred full page matches the brief's silhouette, not the stock sequence. The skeleton is exempt: it should look conventional.
6. **Wave test:** two or more traits from one wave.
7. **Desire:** would this user want to look at it? At least one moment of craft: the signature, real data rendered well, a type detail. Zero tells and no pull means the brief failed. Go back to its signature and boldness.
8. **Over-correction:** did de-slopping add its own cliché (grain everywhere, hairlines everywhere, hard brutal borders, everything gray and left-aligned)? Did it break a convention (a control no longer looks clickable, navigation moved)?
9. **Trunk test** (`UX-H1`) on a non-home screen.
10. **Clickability map** (`UX-H3`): mark everything that looks tappable, compare with the real handlers. A miss either way is a finding.
11. **Hierarchy** (`UX-S2`, `UX-S1`): on the blurred and grayscale copies, title, primary content and primary action are the top three focal points; one action dominates.
12. **Color independence** (`UX-F2`): on the grayscale copy every state stays distinguishable.
13. **States** (`UX-S10`, `UX-H5`): error and empty captures say what happened and what to do, next to the cause.
14. **Icons:** missing and extra glyphs against level, slots and exceptions (proposed values at the pilot); one set, one stroke per size; icon-only controls conventional and named; navigation labels kept (`UX-H13`); in RTL, directional glyphs mirrored, media glyphs not.
15. **Market:** captures use the Market line's formats, script and color meanings. No cultural costume.

## 4. Review

Isolated, read-only reviewers on what was rendered. Triggers: `quality/review/page.md` → When.

- **4a. Page review:** three reviewers on the whole screen (`quality/review/page.md`).
- **4b. Component review:** one reviewer per unit (`quality/review/component.md`), with its own score field.

## 5. Score and loop

One score line:

```text
Slop gate: floor 0 · hard 0 · soft 1 (0 unrecorded) · stack ok · signature visible ✓ · five-second: "<answer>" · trunk ✓ · clickability ✓ · scan ✓ · probe ✓ · visual ✓ · agents: slop ✓ ux ✓ align — · units: 14 reviewed · 3 skipped · 1 cap · P0 0 · P1 0
```

Agent fields: ✓ ran, no open P0 or P1 · ✗ open P0 or P1 · `inline` pass done without a subagent · — not triggered. The `units` field: `quality/review/component.md` → Gate step 4b.

Probe and visual fields: ✓ ran on screen, nothing open · ✗ open findings · `not checked on screen` nothing was rendered (`quality/verify.md` → Report). A `not checked on screen` field never becomes ✓ by default, and the score line then never reads as a pass.

Passes when:
- **Floor:** 0 anywhere, always.
- **Hard:** 0 anywhere, except a pattern the user explicitly asked for (recorded in the ledger). Counts Hard tells and `UX-H*`. An agent's Hard finding counts only with evidence (Severity below).
- **Soft and stack:** inside the stack rule of `core/rules.md` → Tiers, the one home of the threshold.
- **Signature:** visible in the first viewport, named by the five-second answer.
- **Trunk and clickability** pass where they apply.
- **Probe and visual:** ran on screen.
- **Reviewers:** no open P0 or P1.
- ◐ rules are listed, never counted.

### Severity

One scale for every reviewer. Scanner and probe tiers map onto it.

| level | means | scanner and probe tier |
|---|---|---|
| P0 | a Floor or Hard rule broken, with evidence | Floor, Hard |
| P1 | a blocked or confusing task; stacked or generic structure; a conflict with existing logic | — |
| P2 | one Soft issue; a P0 claim without full evidence, marked *unevidenced* | Soft |
| P3 | polish | — |

- **Existing logic.** A conflict with existing logic is P1 in every reviewer: a wrong status name, a contradicting duplicate flow, a locked token overridden, the shell changed outside the request. It is P0 only when it also breaks a Floor or Hard rule.
- **Evidence.** A P0 names the rule ID, the element (component, selector or visible label) and where it shows: a screenshot region (capture file and area) or a probe node with its measured value. Missing any: P2, marked *unevidenced*. Scanner findings already carry `file:line`.
- **Rank and cap.** P0 and P1 in full. P2 and P3: at most five per reviewer, worst first. ◐ findings in a separate list that never fails the gate.
- **Targeted fixes only.** Every finding gets the smallest fix. Reviewers never propose a reshape and never re-pick a locked decision (direction, palette, type, a recorded exception). A recorded exception is never a finding.

### Fix loop

Fails: fix and re-check, **at most two loops**. One loop covers the scanner, the probe, the screenshot tests and every page reviewer together. Component review counts two loops per unit (`quality/review/component.md` → Loop). Per finding the options are: fix it · keep it as a recorded exception · try a different direction. One **Recommended**.

| finding | in the loop | still open after loop 2 |
|---|---|---|
| Floor, Hard, P0 | fixed | keep fixing past the limit. When a fix needs the user (real data, a choice, an asset), show the result marked **blocked**, with each finding and what it needs. Never shown as a pass |
| P1 | fixed | shown with the result, each with its options and one **Recommended**. The reviewer field stays ✗; the gate does not pass until the user picks |
| Soft unrecorded, visual findings at their tier | fixed until the pass conditions hold | shown with the result, never hidden |
| P2, P3 | listed | listed |
| ◐ | listed apart | listed apart, never counted |

The gate never blocks silently and never passes silently.

## 6. Record

- **Pilot response:** the score line, reviewer findings fixed and still open.
- **Screen file** `## Verification`: date, score line, which reviewers ran (or inline).
- **Build Notes:** open, *unevidenced* and ◐ findings, exceptions added this run, what the environment couldn't check, and the think-aloud recommendation when the work ships to real users (`core/build.md` → Limits).
- **Nothing rendered:** the report follows `quality/verify.md` → Report.

## Email

An email (`apps/email/app.md`) runs the same gate with these limits:

- **Scan** the HTML as sent. Floor and Hard 0.
- **Probe** with its own spec (`templates/probe-spec.md`): devices at 600 px and at 360 px with `touch: true`; themes light and dark; states `default` and `images off` (`{ attr: ['img', 'src', null] }`, so alt text shows). Every other state goes in `noStates`: an email has no pressed, menu or sheet state to reach. The dark run shows only the email's own dark styles, never a client's forced inversion.
- **Look:** tests 1–8 and 11–15. Trunk (9) does not apply; the clickability map (10) covers links and buttons only.
- **Review:** page reviewers by the When table; component review in the context tier only (no sheet).
- **Clients:** the probe renders in one browser, not in Gmail, Apple Mail or Outlook. Client renders, forced dark inversion, the plain-text part and the clip size come from `apps/email/app.md` → Verification tools. Not run: list them under **Not checked on screen** (`quality/verify.md` → Report).
