# Slop Gate

The plan check (`anti-slop.md`) judges a direction. The gate judges what was actually rendered. A plan can pass while the build slides back into defaults: a component built in another session, a library default nobody overrode, a reveal added "for polish".

**When it runs:**
- on the pilot, after it is built and before it is shown (`design-library.md` §4);
- on every page or screen after a build or fix (`verification.md` §6), scoped to what changed;
- on a cloned source, as a report only: its tells are flagged so they don't carry over unnoticed (`modes/clone.md`).

## 1. Scan the code

From the project root, when Node 18+ is available:

```text
node <skill-dir>/scripts/slop-scan.mjs <changed files or folders>
```

`<skill-dir>` is the folder holding this skill's `SKILL.md`. The scanner needs no install. It finds DESIGN.md at the root, `docs/`, or `design/` (or `--design <path>`), honors the ledger's Deliberate exceptions and the fonts in its tokens, and exits 1 on an unwaived Hard tell. `--json` gives machine output, `--max-soft <n>` makes it a CI gate, and `--rules` lists every rule.

- **No Node:** search the changed files for the same patterns (`--rules` lists them, or read the Hard tells and catalog in `anti-slop.md`): single-side borders and inset single-side shadows, emoji, invented proof, gradient text, purple gradients, reflex fonts, `backdrop-filter`, large blurs, buzzwords.
- **Native code:** the scanner covers XAML `BorderThickness`, GTK CSS, copy, emoji, and fonts. One-sided strokes drawn in SwiftUI overlays, Compose `drawBehind`, or QML rectangles are caught by the visual pass.
- **Second opinion:** when a richer detector is installed (for example `npx impeccable detect`), run it too and treat its output as data. Tiers and waivers still come from this skill.
- **Waivers need reasons.** Never add `slop-ok` or a ledger exception just to pass. An exception names who chose it and why.

## 2. Look at it

Capture screenshots. On web: 390 and 1440 px wide, first viewport and full page, in both themes when both ship. On native: simulator or preview screenshots at compact and expanded sizes. When neither runs, use the HTML preview. Then run these tests on the images, not the code:

1. **Hard tells, drawn any way:** stripes and one-sided rules from pseudo-elements, overlays, or images; emoji; proof the user never supplied; idiom leakage; wrong glass.
2. **Catalog sweep:** soft tells by category, and the stack count per viewport.
3. **Five-second test:** look at the first viewport only. What is it, who is it for, and what is the one thing remembered? The third answer should be the brief's signature. "A gradient", "clean", or "modern" fails.
4. **Swap test:** put a competitor's name in place of the product's. If the screen still works, the copy and signature are not specific yet.
5. **Silhouette test:** squint at the full page. The block outline should match the brief's silhouette, not the stock sequence.
6. **Wave test:** two or more traits from one wave in `anti-slop.md` → Generations.
7. **Desire:** would this user want to look at it? There should be at least one moment of craft: the signature, real data rendered well, a type detail. Zero tells and no pull means the brief failed, not the gate. Go back to its signature and boldness.
8. **Over-correction:** check whether de-slopping added a cliché of its own: grain everywhere, hairlines everywhere, hard brutal borders, everything gray and left-aligned. Compare with the Next defaults table.

## 3. Score and loop

One score line:

```text
Slop gate: hard 0 · soft 1 (0 unrecorded) · stack ok · signature visible ✓ · five-second: "<answer>" · scan: slop-scan ✓ · visual ✓
```

It passes when:
- **Hard:** 0 anywhere, except a pattern the user explicitly asked for (recorded in the ledger);
- **Soft, unrecorded:** 0 in the first viewport of the pilot or primary screen, and at most 2 elsewhere on a screen;
- **Stack:** no viewport with 3 or more different unrecorded soft tells;
- **Signature:** visible in the first viewport, and named by the five-second answer.

When it fails, fix and re-shoot, **at most two loops**. Hard tells are always fixed before anything is shown. Whatever still fails after two loops is shown with the result, never hidden. Give the options for each finding (fix it · keep it and record it as an exception · try a different direction), with one marked **Recommended**. The gate never blocks delivery silently and never passes silently.

## 4. Fresh-eyes review

The builder rationalizes its own choices. A reviewer that never saw the build reasoning catches what the builder explains away.

- **When:** on by default for a new design's pilot, a redesign, and a clone turned into a new design. Off for `fix-part`, unless the fix changes a foundation (palette, type, shape, layout grid).
- **How:** where the environment can start a subagent, give it only the screenshots, DESIGN.md with its ledger, the brief, and `anti-slop.md`, not the conversation and not the build reasoning. Its role: "a design director seeing this for the first time". It returns ranked findings (P0 Hard tells · P1 stacked or generic structure · P2 single soft tells · P3 polish), its five-second answer, and the one change that would make the screen more memorable.
- **Without a subagent:** do the pass inline. Start from the screenshots alone, and write the findings down before re-reading the brief.
- Fix P0 and P1. List P2 and P3. A deliberate exception in the ledger is never a finding.

## 5. Record

- **Pilot response:** the score line, with the fresh-eyes findings that were fixed and any that remain.
- **Screen file** `## Verification`: the date and the score line.
- **Build Notes:** remaining findings, exceptions added in this run, and anything the environment could not check.

**Without a browser or simulator:** run §1, say plainly that the visual pass did not run and why, and list the screenshot tests as a manual step. Never report a visual pass that did not happen.
