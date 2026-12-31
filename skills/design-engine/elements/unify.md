# Unify

"Unify our buttons", "we have five kinds of card". Many versions of one part become one component, everywhere. Runs as `tune · unify`. It touches many files: count first, ask, then change. Colors, spacing, type styles and icons go the same way.

A difference between two versions is a sentence to the user: "this one does something else". True: keep it. Not true: it goes.

## Steps

1. **Count.** `node <skill-dir>/scripts/project.mjs facts` lists components by use, `project.mjs reach <name>` where one is used. Then search for the ones with no component: raw elements with the same classes, inline styles, copies in features. Open each version; a name proves nothing.
2. **Put them side by side,** before any edit: where, uses, size, color and shape, the states each has, floors it breaks. In a project that renders: one picture of each beside the others.
3. **Say each difference as a sentence.** "The blue one saves, the gray one leaves": true everywhere, both stay as variants. "The round one is newer": says nothing to a user, so the two become one. Two parts that only look alike (a filter chip and a status badge) are never merged: give them a difference instead.
4. **Choose the main one:** in DESIGN.md first, else most used, with the states and floors kept (`elements/components.md`). Best looking is not a reason. The most used one breaks a floor: take it and repair it.
5. **Ask once:** "7 buttons, 64 uses in 23 files. 3 differences say something, 4 don't. I'd keep `Button` with 3 variants. Visible change: 12 buttons on 4 screens get 2 px rounder. Go ahead? **Recommended: yes**, one feature at a time." Unattended: give the list and the plan, change nothing.
6. **Move the uses,** one version at a time, the scan after each. Keep labels, handlers, names, test ids and disabled rules: `project.mjs keep` before, `lost` after (`checks/quick-check.md` → Nothing lost). A use that needs something the main one lacks: a variant only when its difference is a true sentence, else it stays and is listed.
7. **Compare the screens** that changed (`modes/tune.md` → Baseline).
8. **Delete an old version only at zero uses:** `reach` again, and by names put together at run time. A package other projects import: mark it as outdated, don't delete it.

**Report:** `Buttons: 7 versions → 1 component, 3 variants · 64 of 66 uses moved · 2 left: the payment form comes from the provider`. DESIGN.md or a library file that lists them: update its rows.
