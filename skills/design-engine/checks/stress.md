# Stress test

A screen makes promises: this is the total, it is saved. Does it keep them on a bad day? Run after `checks/quick-check.md`, on the top tasks' screens.

## Run it

1. **List the promises** of these screens, five to ten, in the person's words. Each number, state word, list, name and button makes one. Add "Looks right, is wrong" of the screen's comparison (`products/comparison.md`). The brief's Promises first; common ones: the rows below.
2. **Sort by what a broken one costs:** money or lost work, a wrong decision, a poor look. Out of time: leave the cheap ones untried and say so in the report.
3. **Make each one untrue** through the app's own data (fixture, mock, seed, props), never by editing the look. Take it out after. Never against live data or real accounts.
4. Look at the result. Nothing renders: read the code for it, report **Not checked on screen**.
5. A broken promise is a finding under its row's rule (`checks/quick-check.md` → Severity). Fix inside scope; list the rest.

## Edges from the data

`node <skill-dir>/scripts/project.mjs edges <data folder or file>`

Reads JSON, CSV and translation files: text length, how often a field is empty, how many digits and items, which translation grows most. Lengths and places only, never values.

Try those edges, then one step past: the field's own limit (`maxlength`, schema, column), else twice the longest. No data: ask, or guess and say so.

## Every app

| the screen promises | make it untrue | kept when | rule |
|---|---|---|---|
| this is the value | zero; nobody has it; not loaded; not confirmed; last week's | each looks and reads different, and the action on it knows | `UX-H14` |
| this is the total | a filter is on; a row has no amount; a part fails to load | it says what it counts and what is missing; the rest stays usable | `UX-H14`, `UX-S10` |
| this is everything | no item, one item, ten times the usual | first-run text, right plural, still quick to search | `UX-S10` |
| this is who I mean | the longest and shortest name; two people with one name | nothing leaves its box; the full name can be read; the two can be told apart | `UX-S13` |
| I can read this | largest text **and** longest language together; right to left | no cut letters or accents; the label gives way | `rules/base.md` → Floors, `TEXT.expansion` |
| this button does it, once | two fast presses; signed out; not allowed; somebody was faster; no answer | it happens once; the words as in `elements/copy.md` → Hard moments; input stays | `UX-H5`, `UX-H6`, `UX-H8` |
| it is saved | two people change one thing; leave halfway; the network goes | the second is told before anything is lost; the draft is there | `UX-H8` |
| it is working on it | a very slow answer, then none | something shows at once; a second try does no harm | `platforms/duties/all.md` → Between screens |
| I can take it back | undo after one more step, after Back, after a reload | all as before, totals, sliders and switches too, or it says it is too late | `UX-H7` |

## What people make, and what listens

| the app promises | make it untrue | kept when | rule |
|---|---|---|---|
| what I just made is where I look for it | press the shutter or Create, then open the library or list | the new item is there first, looking as it did | `UX-H8` |
| I change this one only | change A, open B, change B, press Undo in A's message | only A changes, or the message has gone with A | `UX-H7` |
| I can bring it back | delete, restore, wait until the message is gone | still there, still opens, same place and edits | `UX-H7` |
| my last change is saved | change A, open B and change it at once, reload | both have their change | `UX-H8` |
| it listens now, and only now | press start twice; leave while it starts; leave while it runs | one stream at most, none after leaving; each press of a shutter is one shot | `UX-H6` |
| it goes on when I return | another tab of the app, another app, lock; then back | it runs again, or one button says so; a sample or an empty picture is never saved as theirs | `UX-H6`, `UX-H8` |
| it says why it can't | refused; in use elsewhere; not there | a sentence for each, and another way in | `UX-H5` |

## Web

| the page promises | make it untrue | kept when | rule |
|---|---|---|---|
| it fits my window | zoom to 200%; a page 320 CSS px wide | nothing lost, no sideways scroll | `platforms/duties/web.md` |
| this link leads to it | the address of a deleted item | says it is gone, offers the way on | `UX-H5` |
| I am where I was | send its address to a second browser; reload mid-task | same view, same filters; input kept | `platforms/duties/web.md` |
| I moved it | let go outside the area; Escape | the item returns, nothing half done | `UX-H8` |
| Enter sends | an input method that uses Enter to choose a word | choosing a word does not send | ✓ MDN |
| the text is there | the font or a picture does not load | text at once, the space stays | `platforms/duties/web.md` |

## Phone

| the app promises | make it untrue | kept when | rule |
|---|---|---|---|
| it waits for me | the system closes the app | same place, draft kept | `platforms/duties/mobile.md` |
| it may use my camera | take the permission away in settings | the rest works; it says how to turn it on | `platforms/duties/mobile.md` |
| it goes on | a call or a lock mid-payment | paused or finished, and said | `UX-H8` |
| the upload runs | from Wi-Fi to mobile data | goes on, or starts again with the same file | `UX-H8` ✓ Apple |
| I can press it | keyboard open on the smallest phone | active field and main action in reach | `UX-H2` |
| my choice stays | rotate, fold, resize with a sheet open | sheet, selection and input survive | `platforms/duties/mobile.md` |

## Desktop

| the app promises | make it untrue | kept when | rule |
|---|---|---|---|
| my work is safe | quit with unsaved work | asked, or restored at the next start | `UX-H8` |
| this is the document | open it in two windows; another program changes it | both follow, or it offers: keep mine, take theirs, save a copy | `UX-H8` |
| it is connected | sleep and wake; the network drive is gone | reconnects or says so; nothing hangs | `UX-H6` |
| the window is where I left it | remove the second display | on a visible screen, sharp | `platforms/duties/desktop.md` |
| paste works | far more rows than the data has | progress and cancel; undone as one step | `UX-H6`, `UX-H7` |
| it fits any size | the smallest window, then a wide full screen | nothing cut, lines not endless | `platforms/duties/desktop.md` |

## Another device

The worst answer to each of the six points in `products/unknown-device.md`.

## Report

One line, then only what broke: promise, how you made it untrue, what the person sees, `file:line` or capture, rule, smallest fix.

```text
Stress: 9 promises · 6 kept · 3 broken: 2 fixed, 1 open · edges from orders.json (longest name 47) · not tried: a call (no device)
```
