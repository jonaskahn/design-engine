# Review fallbacks

Loaded with `extras/checks/review/page.md` and `extras/checks/review/component.md` when the host cannot create subagents or does not permit them, or when nothing rendered. One case more: a subagent failed twice and the user chose this chat (`extras/checks/review/page.md` → Failed subagent); then only that reviewer's pass runs here.

Contents: When the main chat reviews · Passes · Rules for each pass · Research, cross-check, components · Report · Nothing rendered

## When the main chat reviews

The same reviews run in this chat, one after another. Fewer agents never means fewer checks.

- **Cannot create** or **not permitted** count the same. A host that allows subagents only when the user asks: offer them once, in one line, without waiting. Until a yes, review here. Never start them silently.
- **Level:** a `review` runs at medium. Light or heavy only when the user names it. Builds keep their own pick (`extras/checks/review/context.md` → Level): a small fix that is light stays light.
- **Who runs:** the same tables (`extras/checks/review/page.md` → When). Leave out only what the level or moment leaves out there.

## Passes

In this order, only those the level calls for. The least informed eye goes first: what you read for one pass colors the next.

| pass | starts from |
|---|---|
| Usability test | the packet and the captures alone; no code and no rubric before its log is written. Heavy: one pass per walker |
| Perception | the captures, then its rubric |
| UX lens | the captures, then its rubric; the walk results |
| Laws of UX | the captures, then its rubric |
| Anti-slop | the captures, then DESIGN.md and its rubric |
| Platform contract | the contract rows, then captures, tree and code |
| Alignment | DESIGN.md and sibling screens, then the captures |
| Research check | the packet's origin tags |

## Rules for each pass

1. **One brief at a time.** Open the pass's own brief (`extras/checks/review/page.md` → Reviewers) when its turn comes, never all at once. Take its role, inputs, task and reply shape. A rubric still in view is not loaded again.
2. **Say where you are,** one short line: "Review 3 of 8: UX lens".
3. **Look again.** Open the captures anew for each pass. Judge the screen, never your memory of why it was built.
4. **Write before you move on.** The pass's findings, in its reply shape, before the next brief opens. No edits to the screen, and none to an earlier pass's list. A finding made twice stays twice until the merge.
5. **Risk or heavy:** argue against first, in every pass whose brief asks for it.
6. **Chat runs short of room:** finish the pass you are in. Name the passes left as `not run (no room)` and offer to go on. Never thin the rest out, never skip one silently.

## Research, cross-check, components

- **Heavy research:** the three questions of `extras/checks/review/prompts/research-web.md` one after another, same page limit, before any screen is judged. No web tools: `extras/intake/research.md` → Heavy research.
- **Cross-check:** after the merge, as its own pass with its own brief. List the merged findings without pass names, then find each P0 and P1 on its capture region as if someone else wrote it. Drop what does not hold. Then walk the top tasks for gaps.
- **Component review:** same units, order, skips and cap as with subagents (`extras/checks/review/component.md` → Fan-out). A group takes an agent's place: one unit, or up to 4 atoms; the interaction brief is a group of its own. Crops and probe slice first, then the card; findings before the code. The reply may be a list with the same fields in place of JSON.
- **Fix loop:** unchanged. A second round re-runs only passes with an open finding, from new captures.

## Report

- First line: "Reviewed in this chat, in separate passes, without separate reviewers."
- Score fields carry `inline` beside their mark (`extras/checks/gate.md` → 5. Score and loop).
- Medium by default, and the app points to heavy (`extras/checks/review/context.md` → Suggest one): one line at the end says why, and that a heavy review runs here too on request.
- A pass by the builder is weaker than a fresh reviewer: Build Notes say so once, and never call it independent.

## Nothing rendered

Component review: code and tokens only; verdict `not-checked-on-screen`; never a pass (`checks/quick-check.md` → Report). Page passes that need a capture: `not checked on screen`; the others read the code.
