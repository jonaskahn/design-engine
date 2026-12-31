# Unify

"Unify our buttons", "we have five kinds of card". Many versions of one part become one component, everywhere. Runs as `tune · unify`. It touches many files: count first, ask, then change. Colors, spacing, type styles and icons go the same way.

## Steps

1. **Count.** `node <skill-dir>/scripts/project.mjs facts` lists components by use. Then search for the ones with no component: raw elements with the same classes, inline styles, copies in features. Open each version; a name proves nothing.
2. **Show the list** before any edit:

   | version | where | uses | size, color, shape | states it has | floors |
   |---|---|---|---|---|---|

3. **Group by purpose, not by looks.** Main, secondary, quiet, destructive, icon only: these are variants of one part and stay apart. Two looks for one purpose are the real doubles. Two parts that only look alike (a filter chip and a status badge) are never merged.
4. **Choose the main one:** in DESIGN.md first, else most used, with the states and floors kept (`elements/components.md`). Best looking is not a reason. The most used one breaks a floor: take it and repair it.
5. **Ask once:** "7 buttons, 64 uses in 23 files. I'd keep `Button` with 3 variants. Visible change: 12 buttons on 4 screens get 2 px rounder. Go ahead? **Recommended: yes**, one feature at a time." Unattended: give the list and the plan, change nothing.
6. **Move the uses,** one version at a time, the scan after each. Keep labels, handlers, names, test ids and disabled rules: `project.mjs keep` before, `lost` after (`checks/quick-check.md` → Nothing lost). A use that needs something the main one lacks: a variant only when it has a purpose, else it stays and is listed.
7. **Compare the screens** that changed (`modes/tune.md` → Baseline).
8. **Delete an old version only at zero uses:** search again, by name, by path and by names put together at run time. A package other projects import: mark it as outdated, don't delete it.

**Report:** `Buttons: 7 versions → 1 component, 3 variants · 64 of 66 uses moved · 2 left: the payment form comes from the provider`. DESIGN.md or a library file that lists them: update its rows.
