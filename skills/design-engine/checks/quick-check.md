# Quick check

Contents: Runs · 1. Scan (No Node, Native code) · Nothing lost · 2. Look (Look check, Tests) · 3. Second look (Review level, Four passes, Failure walk) · Own look (Free and fixed, Four questions) · Severity · Fix loop · Report

**Runs:**
- first screen of a new direction: after the build, before it is shown;
- every page or screen after a build or fix, scoped to the change;
- `review` and a mirrored source: as a report, no fix loop.

## 1. Scan

Project root, Node 18+, no install:

```text
node <skill-dir>/scripts/slop-scan.mjs <changed files or folders>
```

Finds DESIGN.md at root, `docs/` or `design/` (or `--design <path>`) and honors its settings, exceptions and token fonts. Exit 1: an unwaived floor or Hard finding. Exit 2, "Nothing was scanned": a wrong path or no file it reads; fix the path, never report it as clean.

- **No DESIGN.md, and docs is not an output:** put the settings and token fonts in a temporary file outside the project, pass it with `--design`, delete it after. Never leave a DESIGN.md the user didn't ask for.
- **Not judged:** comments, logs, thrown messages, tests, stories, build output. About 1 serious alert in 4 is false: look before you fix.
- **After each round of edits,** with git: `--changed` instead of files. Findings on lines you just wrote come first and are yours to fix; older ones follow apart.
- Flags: `--json` · `--max-soft <n>` (CI) · `--rules` · `--density <level>` · `--platform <name>` (native preview) · `--screen <screens/<name>.md>` (its `range:`) · `--range <safe|distinct|bold>`. One surface per scan.
- Tiers: `FLOOR` (no ledger waiver; inline `slop-ok: <id> — <reason>` only records a detector false positive) · `HARD` (an inline `slop-ok` needs its reason) · `SOFT` · `CAL` (◐, shown, never counted; comfort rules report measured value, expected value, level).
- **Cascade:** `cascade-floor` (Hard) names the reset or global rule that won and the padding it took. Fix that rule, not the component (`rules/build.md` → Screen is the truth).
- **Waivers need reasons.** Never add `slop-ok` or an exception just to pass; an exception names who chose it and why.

### No Node

Search the changed files for the Hard tells and the catalog, and for placeholder-only inputs, countdowns from `Date.now()`, small explicit control sizes, reveal classes at `opacity: 0`, unnamed icon-only buttons, media queries outside `settings.breakpoints`.

### Native code

The scanner covers copy, emoji, fonts, one-sided strokes, fake glass outside Apple targets, a GTK menubar. Other idiom leakage and native target sizes: the look, below.

## Nothing lost

For every change to a screen that exists, except a `part`.

```text
node <skill-dir>/scripts/project.mjs keep <temp>/kept.json <files or folder>   before the first edit
node <skill-dir>/scripts/project.mjs lost <temp>/kept.json                     after the last one
```

It compares links, fields, actions and the names other code uses (`id`, test ids). A part that moved between the given files is not lost, so name the folder when you split a file. Each line under **Gone** gets one answer: renamed or moved (its twin is under **New**), taken out because the user asked, or put back. Put back is the default. By eye: menus built at run time, shortcuts, plain text.

No Node, or no list: read the old version (`git show HEAD:<file>`) and count. The report says `kept: 14 of 14 links · 6 of 6 fields · 11 of 11 actions`, or names what went and why. Delete the list.

## 2. Look

Capture. Web: first viewport at every device-set width (`platforms/web/responsive.md`), full page at phone and desktop large. Native: simulator or preview at compact and expanded; neither runs, the HTML preview. Both themes when both ship. Plus one error and one empty capture of the primary screen. **Is it the right picture?** First name a thing only this screen shows (a customer's name, the open tab) and find it in the picture. Not there: it proves nothing, take it again. Look for clipping, overlap, spilling text or icons, broken alignment. Text on a picture: look at the lightest and the darkest place behind it.

**Derived:** from first-viewport captures, a blurred copy (about 8 px Gaussian) and a grayscale copy. Transforms, never new renders (ImageMagick `-blur 0x8`, `-colorspace Gray`, or Pillow).

### Look check

For the first view of every new screen or changed look, laptop and phone, a line for each (laptop: 1280 × 720); an app for one device: its sizes. Answer from the picture alone, the blurred copy at the size of a stamp first, before you read the brief again. Five short answers, written down:

1. **Leads:** what is seen first, second, third? How many filled buttons? One action dominates (`UX-S1`, `UX-S2`).
2. **A yes changes:** which value, from what to what? Nothing to decide: what the person does next.
3. **Colors:** each strong color, and what it means.
4. **Empty:** the biggest empty piece; inside a panel, how much of it.
5. **Without words:** all text and numbers covered, what do the shapes and pictures still tell about this work, or this place? "One bar is much shorter than the rest" is an answer. Nothing left: write "nothing".

Then open the brief and compare: 1 and 2 with First answer (a page: `rules/website-tells.md` → First view of a page), 3 with Color jobs, 4 with `direction/first-view.md` → Empty space, 5 with the Signature: the shapes tell the deciding value or the subject, whole in the first view at both sizes. They tell only the category: a familiar one is named so in the reply. The full page matches the brief's silhouette, not the stock sequence; the skeleton may be conventional. No brief: compare with what the screen is for.

- **An answer that doesn't match** is P1 at the pilot, so it is repaired inside the two loops, and shown as open after them. On later screens, and in `tune` and `review`, P2; a locked look is never a finding.
- Answer 5 is "nothing" and no tell was found: the brief failed, not the build. Revisit its Compared line and signature.
- **Not answered** for one of the two sizes: the report says "look check not run", never "visible" or a check mark.

### Tests

On images; findings cite them by number.

1. **Hard tells drawn any way:** stripes from pseudo-elements, overlays or images; emoji; proof never supplied; idiom leakage and wrong glass, unless the look is the app's own (Own look, below).
2. **Catalog sweep:** soft tells by category; stack count per viewport.
3. **Own words:** point at the word in the headline, and the shape in the signature, that only this product could show. None: not specific yet (P2). The plain name of an app screen passes.
4. **Wave:** two or more traits from one wave.
5. **Empty places:** take away each line, frame and tint in thought: who misses it? Nobody: out. Did a convention go missing (a control that no longer looks clickable, navigation moved)?
6. **Trunk test** (`UX-H1`) on a non-home screen.
7. **Clickability map** (`UX-H3`): what looks tappable against real handlers.
8. **Color independence** (`UX-F2`): every state distinguishable in grayscale.
9. **States** (`UX-S10`, `UX-H5`): error and empty captures say what happened and what to do, beside the cause.
10. **Icons:** missing and extra glyphs against level, slots and exceptions; one set, one stroke per size; icon-only controls conventional and named; navigation labels kept (`UX-H13`); RTL mirrors directional glyphs only.
11. **Market:** Market line's formats, script, color meanings. No cultural costume.

## 3. Second look

Forget why you built it and review the screen here, in this chat.

### Review level

How many of the four passes run, said in one line with its reason (`intake/questions.md` → Levels); unclear is complete.

| level | starts for | passes |
|---|---|---|
| short | a small fix, a restyle, a copy change; the flow stays | the walk-through, plus each pass that covers what changed |
| complete | a form, a flow, navigation, a new screen or look, money or personal data, `review` | all four |

Light, medium and heavy, with separate reviewers, are the full edition's own scale. Asked for medium or heavy in core: say in one line that it needs the full edition, then run complete.

### Four passes

One at a time, in this order. Before each: one short line ("Pass 2 of 4: UX"), then open the captures again, or the code when nothing rendered. Write a pass's findings before the next one starts; change nothing on the screen until all have run. Then merge: one element found twice is one finding, at the higher severity.

1. **Walk-through,** before any rule file: be the user of the top tasks, three at most. Say what you see, do and expect next. Note each stop, wrong turn, doubt and lost input. Then write the strongest case that the screen fails its first task, five sentences at most. A claim that holds on the captures is a finding; drop the rest.
2. **UX:** `rules/usability.md`, Floor and Hard rules first, then Soft. Each step of the top tasks: clear without explanation? The surface's Watch for.
3. **Anti-slop:** `rules/anti-slop.md` (a page that is read or sells: `rules/website-tells.md` too) and `checks/app-tells.md` with the look check and tests 1–5 above. Hierarchy, rhythm, type and color: name the weakest, and why.
4. **Platform rules:** `platforms/duties/all.md` and the target's own duties file, row by row: kept, broken, or not checked.

The report gives the level and names a pass that did not run.

### Failure walk

In the running build, against `UX-H5`, `UX-H7`, `UX-H8`. Once:
- submit each form empty, with one invalid field, valid: focus on the first error;
- one destructive action: undo, or a confirmation as `UX-H7` asks;
- go back or away mid-task, then return (`platforms/duties/all.md` → Between screens);
- one action offline or with the server failing: the failure state says what happened, offers a retry;
- each kept test of this screen (`modes/review.md` → Kept tests).

Then walk one top task to its end, not only to "saved":
- after success: the next useful action is there and can be reached;
- after undo: everything is as before, totals and counts too;
- while a message shows: it covers no control the user needs next;
- after going back: same place, same filter, same focus.

## Own look

An app's own style is a choice, never a fault by itself. Familiar behavior must stay. A kit or framework with its default colors, radius and type is stock, not an own look.

### Free and fixed

| may change freely | always stays |
|---|---|
| color, heading type, shapes, pictures, one icon style, voice, motion character, content layout | back and close, where navigation sits, what common icons mean, text size setting, contrast, light and dark setting, target size, keyboard and screen reader, motion setting |

### Four questions

Under an own look, ask these for each unusual choice, in order.

1. **Is it repeated?** The same part looks and works the same on every screen. No: an inconsistency, P2; on a top task, P1.
2. **Does it work as people expect?** Noticed, understood, seen to work. No, on a top task: P1.
3. **Does it keep its duties?** The right column above. No: a contract finding, whatever the style (`platforms/duties/all.md` → Judging).
4. **Does it serve the content,** or only replace a plain control? Only replaces: one optional tip, not counted.

- Passes the first three: never a fault. List it under what works and should stay. A soft tell among them counts as a recorded exception for this review.
- Only one screen to look at: question 1 has no answer, so at most P2.
- Never look taste up on the web.

## Severity

| level | means | scanner tier |
|---|---|---|
| P0 | a Floor or Hard rule broken, or a contract duty whose loss blocks a task, with evidence | Floor, Hard |
| P1 | a blocked or confusing task; stacked or generic structure; a conflict with existing logic; an open look check at the pilot | — |
| P2 | one Soft issue; a P0 claim without full evidence, marked *unevidenced*; a platform claim without a source, marked *unverified* | Soft |
| P3 | polish | — |

- **Contract findings,** on every app type, rank by `platforms/duties/all.md` → Judging.
- **Existing logic** conflict (P1): wrong status name, contradicting duplicate flow, locked token overridden, shell changed outside the request. P0 only when it also breaks a Floor or Hard rule.
- **Evidence.** A P0 names rule ID, element (component, selector or visible label) and where: `file:line`, a capture region, or a measured value. Any missing: P2, *unevidenced*.
- **How often it hurts.** Within a level, rank by how often the user meets it, how hard it is to get past, whether it returns at every visit. A P3 repeated in a daily task counts as P2. Meeting a problem only once never lowers a Floor, a Hard rule or a blocked task.
- **Rank and cap.** P0 and P1 in full. P2 and P3: at most five, worst first. ◐ in a separate list that never fails the check.
- **Targeted fixes only.** Smallest fix each. Never propose a reshape, never re-pick a locked decision (direction, palette, type, a recorded exception). A valid recorded exception is never a finding: none lifts a Floor, and a Hard rule lifts only with source `user` or `locked` (`rules/base.md` → Precedence).

## Fix loop

Fails: fix and re-check, **at most two loops**. Floor, Hard, P0 and P1 fixed · Soft unrecorded and visual findings (at their tier) fixed until the stack rule holds (`rules/base.md` → Tiers) · P2, P3 listed · ◐ listed apart.

| finding | still open after loop 2 |
|---|---|
| Floor, Hard, P0 | keep fixing past the limit. Fix needs the user (real data, a choice, an asset): show the result marked **blocked**, each finding with what it needs. Never shown as a pass |
| P1 | shown with the result, each with options and one **Recommended**. Not a pass until the user picks |
| Soft unrecorded, visual findings at their tier | shown with the result, never hidden |
| P2, P3 | listed |
| ◐ | listed apart, never counted |

## Report

What was checked, with which tool; what failed and was fixed; what stays open; what nobody checked, and why. One line first:

```text
Check: floor 0 · hard 0 · soft 1 (0 unrecorded) · stack ok · looked at: 1280, 360, dark · review: complete, 4 of 4 passes, 2 found, 2 fixed · P0 0 · P1 0
```

```text
Look check, laptop: leads "2 of 5 left on site" · filled buttons 1 · a yes changes "5 → 4" · colors "green = approve, blue, violet, sand = kinds" · empty "a tenth of the panel" · without words "one person taken out of a row of five"
Look check, phone: leads "2 of 5 left" · filled buttons 1 · a yes changes "5 → 4" · colors the same · empty nothing · without words "the short row"
```

**Not checked on screen** is the one wording for work nobody saw rendered: no browser, simulator or preview that loads. Run the scan; open the report with that line and why; list as manual steps what did not run: states, themes, devices and the tests above. Never write "passes" or "done" for what was not seen, or report a visual pass that didn't happen.
