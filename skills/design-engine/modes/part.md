# Mode: part

A small fix or restyle of one part that already exists. The part ends up right, nothing else looks changed, the user reads three lines. Short form of `modes/tune.md`, which stays closed.

## Where it ends

Size is not the question; who else notices is. Ask the code before the first edit, for the class, component or token that sets the value:

`node <skill-dir>/scripts/project.mjs reach <.class | Component | --token> <source folder>`

| who notices | go on |
|---|---|
| this part only, or neighbours that get back a style the project already wrote for them | here |
| other screens too, and the user wants them all to change | `tune`: a scoped one for color, density, motion or icons |
| other screens too, and nobody asked for that | here, at this part alone; step 3 says when to ask first. The report names the others |
| nobody yet, because something is still missing: a new token, component or screen, or a choice the user has not made | `tune` |

It turns out later that others notice: one line about it, then `tune` from its stage 1 (`SKILL.md → Load batches`), without the files already open. No Node: search the names by hand.

Here means no inventory, no question about output or levels, and no offer at the end.

## Load

One call: this file, `rules/base.md`, `rules/numbers.md`, and the project's own files: DESIGN.md when it exists, the part, the styles that reach it. More only when the part needs it:

| the part | add |
|---|---|
| takes input | `elements/forms.md` |
| moves, opens or closes, and that changes | `elements/motion.md`, `platforms/web/motion.md` (web) |
| gets another icon | `elements/icons.md` |
| is a chart | `elements/charts.md` |
| gets new words | `elements/copy.md` |
| is a dialog, menu, tab, table or picker whose behavior changes | `elements/components.md` |
| is native, and no project value covers it | that heading of `platforms/<os>/look.md`: Control metrics or Native parts, not the whole file |
| cannot be scanned: no Node | `rules/usability.md` |

## Steps

1. **Find the cause.** What sets the value on screen: resets and global rules, then inline `style`, then the component. Name the rule that wins, with `file:line`.
2. **Lock.** The project's own values win: DESIGN.md tokens and its ledger, else what sibling parts use most. No raw color, size or radius beside a token that fits.
3. **Fix it at the cause,** never with one more rule on top: never `!important`, never a longer selector added to win. Then the reach decides:
   - nothing else changes on screen: fix it;
   - a neighbour changes too, only back to a style the project already wrote for it (its own rule was losing, or DESIGN.md gives the value): fix it, and name each neighbour that changes;
   - a neighbour would change a look somebody chose, such as a shared button or a token: ask once, this part alone **Recommended**. Nobody to answer: this part alone, the rest listed.
4. **Neighbours stay.** The shell, the parts in the same row or stack, the primary action and the text never move, except as step 3 allows. Other faults you see: one line in the report, not fixed.
5. **Try every state it has:** hover, focus, pressed, selected, disabled, pending, error; each shipped theme; a long label at 200% text. Floors hold in all of them (`rules/base.md` → Floors): contrast, visible focus, a name on every control, a target at least `TARGET`, color never the only sign.
6. **Scan** the changed files: `node <skill-dir>/scripts/slop-scan.mjs <files>`. The hint of a finding is its rule: no rule file is opened for it. A Floor or Hard finding on the part is fixed. An older one elsewhere in the file is counted, not touched. Never add a waiver to pass. No scan possible: the last line says "not scanned" and why.
7. **Look at it** when the project renders here. It does not: write **Not checked on screen**, never "works" or "looks right".

A confirmed DESIGN.md that records the changed value: update that line. No other design file, and never a new one.

## Report

Three lines, and a fourth only for a question:

```text
Fixed: Save had no side padding. The reset in app/globals.css:12 beat .btn; it is scoped with :where() now.
Also changes: Cancel and Delete get back the padding that .btn gives them. Nothing else moves.
Check: scan floor 0 · hard 0, 2 older findings left alone · Not checked on screen: no browser here
```
