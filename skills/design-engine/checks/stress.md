# Stress test

Does the finished screen survive real people, real data and a bad day? Runs after `checks/quick-check.md`, on the screens of the top tasks. It reports only what broke.

Contents: Run it · Every app · Web · Phone · Desktop · Another device · Report

## Run it

1. List the values, lists, actions and waits of the screen. Take only the rows that meet one of them; name the groups you left out in the report. Add the Hard case of the screen's job (`products/jobs.md`).
2. Put the hard value in through the app's own data (fixture, mock, seed, props), never by editing the look. Take it out afterwards. Never against live data, real accounts or a paid service.
3. Look at the result. Nothing renders: read the code for the case that handles it and report **Not checked on screen**.
4. A row that breaks is a finding under the rule in its last column, ranked by `checks/quick-check.md` → Severity. Fix inside the scope; the rest is listed.

## Every app

| do this | this must hold | rule |
|---|---|---|
| a name of 100 characters, one of a single letter, one with accents, one with an emoji | nothing overlaps or leaves its box; the full name can be read somewhere | `UX-S13` |
| a word with no space: a mail address, a file name, a German compound | wraps or is cut on purpose; the page never scrolls sideways | `UX-S13` |
| 0 · missing · not loaded yet · waiting · last week's value | five different looks, each named | `UX-H14` |
| a very large, a negative and a tiny number | unit, sign and columns stay; no "0%" for a real 0.04% | `UX-H14` |
| no item, one item, 1,000 items | first-run text, right plural, still quick to scroll and search | `UX-S10` |
| one long language (German), one right to left (Arabic), one without spaces (Japanese), one with stacked accents (Vietnamese) | no cut letters or accents, layout mirrored where it should be, dates and numbers in the locale | `TEXT.expansion` |
| the largest text size **and** the longest language together | the label gives way, never the control | `rules/base.md` → Floors |
| press the main action twice, fast | it happens once | `UX-H6` |
| the server says: not signed in · not allowed · already deleted · too many tries · no answer at all | each says what happened and the next step; typed input is kept; "we don't know if it went through" is said, with a safe way to find out | `UX-H5`, `UX-H8` |
| very slow, then offline halfway | something shows at once, what is loaded stays, the action can be repeated safely | `platforms/duties/all.md` → Between screens |
| two people change the same thing | the second is told before anything is lost | `UX-H8` |
| part of a list fails to load | the rest stays usable; the gap is named and can be retried | `UX-S10` |

## Web

| do this | this must hold | rule |
|---|---|---|
| zoom to 200%, then a page 320 CSS px wide | nothing is lost, no sideways scroll | `platforms/duties/web.md` |
| open an old address of a deleted item | says it is gone and offers the way on, not a blank page | `UX-H5` |
| reload, Back and open in a new tab in the middle of a task | same view, same filters, input kept | `platforms/duties/web.md` → Between screens |
| let go of a drag outside its area, or cancel it | the item returns; nothing half done | `UX-H8` |
| type with an input method (Japanese, Chinese, Vietnamese) in search and in a field where Enter sends | choosing a suggestion with Enter does not send | ◌ |
| the font or a picture does not load | text shows at once, the space stays | `platforms/duties/web.md` → Between screens |

## Phone

| do this | this must hold | rule |
|---|---|---|
| let the system close the app in the background, then return | same place, draft kept | `platforms/duties/mobile.md` → Between screens |
| take a permission away in system settings | the rest works; the feature says how to turn it on | `platforms/duties/mobile.md` → Between screens |
| a call or a lock in the middle of a payment, recording or upload | paused or finished, and said | `UX-H8` |
| change from Wi-Fi to mobile data during an upload | goes on, or can be started again without choosing the file anew | ◌ |
| keyboard open on the smallest phone | the active field and the main action can be reached | `UX-H2` |
| rotate, fold or resize with a sheet open | sheet, selection and input survive | `platforms/duties/mobile.md` |

## Desktop

| do this | this must hold | rule |
|---|---|---|
| close or quit with unsaved work | asked, or restored at the next start | `UX-H8` |
| the same document in two windows | both follow, or the second says it is read-only | `UX-H8` |
| another program changes or deletes the open file | said, with keep mine, take theirs or save a copy | `UX-H8` |
| sleep and wake; the network drive is gone | reconnects or says so; nothing hangs | `UX-H6` |
| remove the second display, change its scale | the window is on a visible screen and sharp | `platforms/duties/desktop.md` |
| paste 10,000 rows | progress and cancel past the limit; undone as one step | `UX-H6`, `UX-H7` |
| the smallest window, then full screen on a wide display | nothing cut, lines not endless | `platforms/duties/desktop.md` |

Rows marked ◌ come from practice, not from a guide: a break there is at most P2.

## Another device

From the six points of `products/unknown-device.md`, try the worst answer of each: the farthest eye, the weakest input, the smallest screen, no network, the next person in front of it.

## Report

One line, then only the breaks: what was done, what happened, `file:line` or capture, rule, smallest fix.

```text
Stress: 14 cases tried · 3 broke · 2 fixed, 1 open · not tried: phone calls (no device), Arabic (left to right only by decision)
```
