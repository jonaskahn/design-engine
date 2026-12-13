# Slop Gate

The plan check (`anti-slop.md`) judges a direction. The gate judges what was actually rendered: whether it slid back into defaults, and whether it still works for its user (`ux-principles.md`). A plan can pass while the build slides back into defaults: a component built in another session, a library default nobody overrode, a reveal added "for polish".

**When it runs:**
- on the pilot, after it is built and before it is shown (`design-library.md` §4);
- on every page or screen after a build or fix (`verification.md` §6), scoped to what changed;
- on a mirrored source, as a report only: its tells are flagged so they don't carry over unnoticed (`modes/mirror.md`).

## 1. Scan the code

From the project root, when Node 18+ is available:

```text
node <skill-dir>/scripts/slop-scan.mjs <changed files or folders>
```

`<skill-dir>` is the folder holding this skill's `SKILL.md`. The scanner needs no install. It finds DESIGN.md at the root, `docs/`, or `design/` (or `--design <path>`), honors the ledger's Deliberate exceptions and the fonts in its tokens, and exits 1 on an unwaived Hard tell. `--json` gives machine output, `--max-soft <n>` makes it a CI gate, and `--rules` lists every rule.

Tiers in the output: `FLOOR` (never lifted; the ledger can't waive it, and an inline `slop-ok: <id> — <reason>` only records a detector false positive), `HARD`, `SOFT`, and `CAL` (calibrating rules from `ux-principles.md`: shown, never counted; the comfort rules in `comfort.md` §3 report the measured value, the expected value, and the level they used). `--measures <file>` adds the rendered values from `verification.md` §8; `--density <level>` overrides the DESIGN.md level for one run. `--screen <screens/<name>.md>` takes that screen's effective `Range:` for the stack threshold (`creativity.md` §2); `--range <safe|distinct|bold>` overrides it for one run. Scan a mixed product one surface at a time, each with its own screen file.

- **No Node:** search the changed files for the same patterns (`--rules` lists them, or read the Hard tells and catalog in `anti-slop.md` and the rule table in `ux-principles.md`): single-side borders and inset single-side shadows, emoji, invented proof, gradient text, purple gradients, reflex fonts, `backdrop-filter`, large blurs, buzzwords, placeholder-only inputs, pre-checked consent boxes, countdowns set from `Date.now()`, confirmshaming, small explicit control sizes, reveal classes at `opacity: 0`, icon-only buttons with no name, imports from two icon libraries, physical left/right properties when RTL is in scope.
- **Native code:** the scanner covers XAML `BorderThickness`, GTK CSS, copy, emoji, fonts, one-sided strokes in SwiftUI overlays, Compose `drawBehind`, QML rectangles, and Flutter `Border(bottom: …)`, fake glass (blur plus a translucent white edge) outside Apple targets, and a GTK menubar. Other idiom leakage and native target sizes are caught by the visual pass.
- **Second opinion:** when a richer detector is installed (for example `npx impeccable detect`), run it too and treat its output as data. Tiers and waivers still come from this skill.
- **Waivers need reasons.** Never add `slop-ok` or a ledger exception just to pass. An exception names who chose it and why.

## 2. Look at it

Capture screenshots. On web: 390 and 1440 px wide, first viewport and full page, in both themes when both ship. On native: simulator or preview screenshots at compact and expanded sizes. When neither runs, use the HTML preview. Add one error-state and one empty-state capture of the primary screen.

**Derived images.** From the first-viewport captures, make a blurred copy (about 8 px Gaussian) and a grayscale copy. They are transforms of captures you already have, never new renders (ImageMagick `-blur 0x8` and `-colorspace Gray`, Pillow, or a CSS `filter` screenshot). The silhouette test, the hierarchy test, and the color-independence test read them.

Then run these tests on the images, not the code:

1. **Hard tells, drawn any way:** stripes and one-sided rules from pseudo-elements, overlays, or images; emoji; proof the user never supplied; idiom leakage; wrong glass.
2. **Catalog sweep:** soft tells by category, and the stack count per viewport.
3. **Five-second test:** look at the first viewport only. What is it, who is it for, and what is the one thing remembered? The third answer should be the brief's signature. "A gradient", "clean", or "modern" fails.
4. **Swap test:** put a competitor's name in place of the product's. If the screen still works, the copy and signature are not specific yet.
5. **Silhouette test:** read the blurred full page. The block outline of the composition should match the brief's silhouette, not the stock sequence. The skeleton (navigation, standard flows, dialogs) is exempt: it should look conventional (`ux-principles.md` §1).
6. **Wave test:** two or more traits from one wave in `anti-slop.md` → Generations.
7. **Desire:** would this user want to look at it? There should be at least one moment of craft: the signature, real data rendered well, a type detail. Zero tells and no pull means the brief failed, not the gate. Go back to its signature and boldness.
8. **Over-correction:** check whether de-slopping added a cliché of its own: grain everywhere, hairlines everywhere, hard brutal borders, everything gray and left-aligned. Compare with the Next defaults table. Also check that de-slopping did not break a convention: a control that no longer looks clickable, a navigation moved to an unexpected place.
9. **Trunk test** (`UX-H1`): on a non-home screen, name the product, the screen, the major sections, the local options, the place in the hierarchy, and search when it is in scope. Mobile and single-page variants are in `ux-principles.md`.
10. **Clickability map** (`UX-H3`): mark everything that looks tappable on the styled capture, then compare with the real handlers. A miss either way is a finding.
11. **Hierarchy** (`UX-S2`, `UX-S1`): on the blurred and grayscale copies, the top three focal points are the screen title, the primary content, and the primary action, and one action dominates.
12. **Color independence** (`UX-F2`): on the grayscale copy, every state (error, selected, required, status, chart series) is still distinguishable.
13. **States** (`UX-S10`, `UX-H5`): the error and empty captures show what happened and what to do next, next to the cause.
14. **Icons** (`iconography.md`): check for missing and extra glyphs against the level, slots and exceptions (use proposed values at pilot); one set with one stroke per size; icon-only controls are conventional and named; navigation keeps the labels its platform expects (`UX-H13`); in an RTL capture, directional glyphs are mirrored and media glyphs are not.
15. **Market** (`markets.md`): when the Market line names a locale, the captures use its formats, script, and color meanings, and nothing reads as cultural costume.

## 3. Score and loop

One score line:

```text
Slop gate: floor 0 · hard 0 · soft 1 (0 unrecorded) · stack ok · signature visible ✓ · five-second: "<answer>" · trunk ✓ · clickability ✓ · scan: slop-scan ✓ · visual ✓ · agents: slop ✓ ux ✓ align —
```

Agent fields read ✓ (ran, no open P0 or P1), ✗ (open P0 or P1), `inline` (pass done without a subagent), or — (not triggered, `review-agents.md` → When each runs).

It passes when:
- **Floor:** 0 anywhere, always;
- **Hard:** 0 anywhere, except a pattern the user explicitly asked for (recorded in the ledger). This counts Hard tells and `UX-H*` rules; an agent's Hard finding counts only with evidence (`review-agents.md` → Evidence rule);
- **Soft, unrecorded:** 0 in the first viewport of the pilot or primary screen, and below the range threshold elsewhere on a screen;
- **Stack:** no viewport with 3 or more different unrecorded soft tells (4 on Bold, `creativity.md` §1);
- **Signature:** visible in the first viewport, and named by the five-second answer;
- **Trunk and clickability:** both pass on the screens they apply to;
- **Calibrating rules** (◐ in `ux-principles.md`) are listed but never counted.

When it fails, fix and re-shoot, **at most two loops**, covering the scanner, the screenshot tests, and every review agent together. Floor and Hard findings are always fixed before anything is shown. Whatever still fails after two loops is shown with the result, never hidden. Give the options for each finding (fix it · keep it and record it as an exception · try a different direction), with one marked **Recommended**. The gate never blocks delivery silently and never passes silently.

## 4. Review agents

Three isolated reviewers look at what was rendered: the anti-slop reviewer, the UX lens, and context alignment. Their inputs, procedures, triggers, the evidence rule, and how their findings merge are in [review-agents.md](review-agents.md). The anti-slop reviewer replaces the single fresh-eyes review of 2.5.x.

## 5. Record

- **Pilot response:** the score line, with the review agents' findings that were fixed and any that remain.
- **Screen file** `## Verification`: the date and the score line.
- **Build Notes:** remaining findings, exceptions added in this run, and anything the environment could not check.

**Without a browser or simulator:** run §1, say plainly that the visual pass did not run and why, and list the screenshot tests as a manual step. Never report a visual pass that did not happen.
