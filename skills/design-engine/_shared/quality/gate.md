# Slop gate

The plan check judges a direction. The gate judges what was rendered: did it slide back into defaults, does it still work for its user. A plan can pass while the build slides back: a component from another session, a library default nobody overrode, a reveal added "for polish".

**Runs:**
- on the pilot, after it is built, before it is shown;
- on every page or screen after a build or fix, scoped to what changed;
- on the web component sheet after it is built or changed, with its own limits (`apps/web/component-sheet.md` → Checks): no stack count, no `multiple-primary`, no screen tests;
- on a mirrored source or in `review`, as a report only, no fix loop.

## 1. Scan

From the project root, Node 18+:

```text
node <skill-dir>/scripts/slop-scan.mjs <changed files or folders>
```

`<skill-dir>` is the folder holding `SKILL.md`. No install needed. It finds DESIGN.md at the root, `docs/` or `design/` (or `--design <path>`), reads `settings:`, honors the ledger's Deliberate exceptions and the fonts in the tokens, and exits 1 on an unwaived floor or Hard finding.

- Flags: `--json` · `--max-soft <n>` (CI gate) · `--rules` (list every rule) · `--tables` (the taste-number tables) · `--measures <file>` (rendered values, `_shared/quality/verify.md` → Rendered comfort) · `--density <level>` · `--baseline <file>` (regions measured before the edit, `_shared/quality/verify.md` → Layout drift) · `--screen <screens/<name>.md>` (that screen's `range:`) · `--range <safe|distinct|bold>`. Scan a mixed product one surface at a time.
- Output tiers: `FLOOR` (the ledger can't waive it; an inline `slop-ok: <id> — <reason>` only records a detector false positive), `HARD`, `SOFT`, `CAL` (◐, shown, never counted; comfort rules report measured value, expected value and level).
- **Cascade:** the scan pairs each reset or global rule with the component rules it reaches. `cascade-floor` (Hard) names the rule that won and the padding it took. Fix that rule, not the component (`kernel/rules.md` → Screen is the truth).
- **No Node:** search the changed files for the same patterns (`--rules` lists them, or read the Hard tells, catalog and `_shared/craft/ux-rules.md` → Rules): single-side borders and inset single-side shadows, emoji, invented proof, gradient text, purple gradients, reflex fonts, `backdrop-filter`, large blurs, buzzwords, placeholder-only inputs, pre-checked consent, countdowns from `Date.now()`, confirmshaming, small explicit control sizes, reveal classes at `opacity: 0`, unnamed icon-only buttons, imports from two icon libraries, physical left/right with RTL in scope, media queries at widths outside `settings.breakpoints`.
- **Native code:** the scanner covers XAML `BorderThickness`, GTK CSS, copy, emoji, fonts, one-sided strokes in SwiftUI overlays, Compose `drawBehind`, QML rectangles, Flutter `Border(bottom: …)`, fake glass outside Apple targets, a GTK menubar. Other idiom leakage and native target sizes: the visual pass.
- **Second opinion:** a richer detector installed (e.g. `npx impeccable detect`): run it too, treat its output as data. Tiers and waivers still come from this skill.
- **Waivers need reasons.** Never add `slop-ok` or an exception just to pass. An exception names who chose it and why.

## 2. Probe

Render the changed screens and run the probe (`_shared/quality/verify.md` → Probe): inset and balance, fit, target, contrast, consistency, floating items and cascade, in every state, theme and device frame its spec lists. A Floor or Hard finding there counts like one from the scan. Nothing rendered: the probe exits 3 and its summary opens with **Not checked on screen**; carry that line into the score and the report.

## 3. Look

Capture screenshots:
- web: the first viewport at every width of the device set (`apps/web/responsive.md`), the full page at phone and desktop large, both themes when both ship;
- native: simulator or preview at compact and expanded sizes;
- neither runs: the HTML preview;
- plus one error-state and one empty-state capture of the primary screen.

**Derived images** from the first-viewport captures: a blurred copy (about 8 px Gaussian) and a grayscale copy. Transforms of existing captures, never new renders (ImageMagick `-blur 0x8`, `-colorspace Gray`, Pillow, or a CSS `filter` screenshot).

Tests, on the images, not the code:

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

## 4. Score and loop

One score line:

```text
Slop gate: floor 0 · hard 0 · soft 1 (0 unrecorded) · stack ok · signature visible ✓ · five-second: "<answer>" · trunk ✓ · clickability ✓ · scan ✓ · probe ✓ · visual ✓ · agents: slop ✓ ux ✓ align —
```

Agent fields: ✓ ran, no open P0 or P1 · ✗ open P0 or P1 · `inline` pass done without a subagent · — not triggered.

Probe and visual fields: ✓ ran on screen, nothing open · ✗ open findings · `not checked on screen` nothing was rendered. A `not checked on screen` field never becomes ✓ by default, and the score line then never reads as a pass.

Passes when:
- **Floor:** 0 anywhere, always.
- **Hard:** 0 anywhere, except a pattern the user explicitly asked for (recorded in the ledger). Counts Hard tells and `UX-H*`. An agent's Hard finding counts only with evidence.
- **Soft, unrecorded:** 0 in the first viewport of the pilot or primary screen; below the stack threshold elsewhere.
- **Stack:** no viewport at the stack threshold (`kernel/rules.md` → Tiers).
- **Signature:** visible in the first viewport, named by the five-second answer.
- **Trunk and clickability** pass where they apply.
- **Probe and visual:** ran on screen. When they couldn't run, the result is reported as **not checked on screen**, not as passed.
- ◐ rules are listed, never counted.

Fails: fix and re-shoot, **at most two loops**, covering scanner, screenshot tests and every agent together. The two-loop limit covers Soft, ◐ and visual findings: still failing after two loops, show them with the result, never hidden. Floor and Hard findings are never shown as a pass: keep fixing them past the limit, or, when a fix needs the user (real data, a choice, an asset), show the result marked **blocked**, with each finding and what it needs. Per finding: fix it · keep it as a recorded exception · try a different direction. One **Recommended**. The gate never blocks silently and never passes silently.

## 5. Review agents

Three isolated reviewers on what was rendered: `_shared/quality/review-agents.md`.

## 6. Record

- **Pilot response:** the score line, agent findings fixed and still open.
- **Screen file** `## Verification`: date and score line.
- **Build Notes:** open findings, exceptions added this run, what the environment couldn't check.

No browser or simulator: run the scan, then open the report with **Not checked on screen**, say why, and list what did not run: the probe's checks (with the states, themes and devices it would have covered) and the screenshot tests, as manual steps. Never write "passes" or "done" for a screen nobody saw rendered. Never report a visual pass that didn't happen.
