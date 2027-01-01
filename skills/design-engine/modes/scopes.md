# Scopes of tune

Contents: New screen · Finish · Unify · Versions

Read only the heading of your scope.

## New screen

A screen the product doesn't have yet. A `planned` screen already in code is not new: keep its content, flow and entry, and restyle it with the new tokens and components.

1. **Template.** Match the screen to a page template (`intake/project.md` → Load). **Recommended:** the template of the closest sibling screen in the same navigation section. No template recorded: that sibling's code is the template. A new template only when none fits, with one line why (web: the surface's heading of `products/web/layouts.md`). Never a new shell.
2. **Entry.** How the user arrives and leaves: navigation destination, link, deep link, back path. A new destination is a shell change (`modes/tune.md` → Scope).
3. **Content.** Its comparison (`products/index.md` → Comparison) says what stands side by side; `direction/first-view.md` how large, where, and which question it answers first. Unclear: 2–4 options first (`intake/questions.md` → Options).
4. **States:** the Required states of the surface or `products/<type>-app.md`, the Watch for of the surface, and the duties of its app type (`platforms/duties/all.md`): coming back to the same place, waiting, permissions, offline.

The screen file records `template:` and its Entry line.

### Next screen

A resumed run ("next screen", "continue") routes here from `intake/request.md → Continue`.

- No screen named: offer the `planned` screens of the Screens index as options in one question (`intake/questions.md` → Options). **Recommended:** the one the others depend on, or the next in the primary flow. Unattended: deliver the question, stop.
- The picked screen runs as above.
- On a confirmed library: reuse its tokens, icon level and component slots. Ask only for out-of-level icon exceptions, in the scope question. No direction pick, no pilot.

## Finish

Repair of what exists before it goes out: no new features, no new look. Runs as `tune · finish`.

**Scope:** the screens named, else those of the top three tasks.

### Order

One question sorts the work: **can we still fix it tomorrow?** Four groups; close one before the next.

1. **It is gone.** Money, messages, mails, exports, deletions, anything published in a person's name. Do each once with test data and read what the other side gets: words, amounts, language, sender.
2. **It stays with the person.** What they typed, saved and chose, an address they shared, a promise in a notification. Stop halfway, go back, undo, return the next day. A screen that shows people's or live data, or keeps, records or sends something: `checks/stress.md`.
3. **It waits for a new version.** In a store app every screen, word and picture, because review and update take days: Required states, each language, light, dark, large text. On the web: only what is stored, printed or installed.
4. **We can change it tomorrow.** The rest, by `checks/quick-check.md`, all four passes: states, widths, themes, own tokens and components (`intake/project.md` → Facts first). Two versions of one thing: list it, offer `tune · unify`.

A Floor or Hard finding is fixed in any group. Once for all, search for what was never meant to go out: `[draft copy]`, `[needs real data]`, sample names, test accounts, console output, dead links, a preview page.

Fix what lies in scope and needs no choice. A missing fact, a text only the owner can write, a change of behavior: list it with what it needs.

### Answer

First line, one of three, never a mark:

- **Ready:** no Floor, Hard, P0 or P1 open, and it was seen running in every shipped theme and width.
- **Ready except:** the short list, each with who must do what, and if it can wait for tomorrow.
- **Not ready:** what cannot be taken back first, then what blocks a top task.

Not seen running: never "ready". Say **Not checked on screen** and what somebody has to look at. Then `Fixed:`, `Open:` and the check's line.

## Unify

"Unify our buttons", "we have five kinds of card". Many versions of one part become one component, everywhere. Runs as `tune · unify`. It touches many files: count first, ask, then change. Colors, spacing, type styles and icons go the same way.

A difference between two versions is a sentence to the user: "this one does something else". True: keep it. Not true: it goes.

### Steps

1. **Count.** `node <skill-dir>/scripts/project.mjs facts` lists components by use, `project.mjs reach <name>` where one is used. Then search for the ones with no component: raw elements with the same classes, inline styles, copies in features. Open each version; a name proves nothing.
2. **Put them side by side,** before any edit: where, uses, size, color and shape, the states each has, floors it breaks. In a project that renders: one picture of each beside the others.
3. **Say each difference as a sentence.** "The blue one saves, the gray one leaves": true everywhere, both stay as variants. "The round one is newer": says nothing to a user, so the two become one. Two parts that only look alike (a filter chip and a status badge) are never merged: give them a difference instead.
4. **Choose the main one:** in DESIGN.md first, else most used, with the states and floors kept (`elements/components.md`). Best looking is not a reason. The most used one breaks a floor: take it and repair it.
5. **Ask once:** "7 buttons, 64 uses in 23 files. 3 differences say something, 4 don't. I'd keep `Button` with 3 variants. Visible change: 12 buttons on 4 screens get 2 px rounder. Go ahead? **Recommended: yes**, one feature at a time." Unattended: give the list and the plan, change nothing.
6. **Move the uses,** one version at a time, the scan after each. Keep labels, handlers, names, test ids and disabled rules: `project.mjs keep` before, `lost` after (`checks/quick-check.md` → Nothing lost). A use that needs something the main one lacks: a variant only when its difference is a true sentence, else it stays and is listed.
7. **Compare the screens** that changed (`modes/tune.md` → Baseline).
8. **Delete an old version only at zero uses:** `reach` again, and by names put together at run time. A package other projects import: mark it as outdated, don't delete it.

**Report:** `Buttons: 7 versions → 1 component, 3 variants · 64 of 66 uses moved · 2 left: the payment form comes from the provider`. DESIGN.md or a library file that lists them: update its rows.

## Versions

"Show me 3 versions of this card." People pick by taste when all they see is looks. So each version is a **bet on how people use it**, and the pick says which bet is true. The project's code stays as it is until then. For one part or one screen of something that exists. A whole new look is the direction pick (`direction/pick.md`).

### Make

1. **Name what is open,** in one sentence: "Do people come to compare prices, or to order the same again?" Nothing is open: say so, show one better version beside today's, and stop there.
2. **One bet per version:** "B wins if most people order the same again." Two to four, or the number they gave, five at most. At least one stays close to today. Today's version stands first, marked "now", with the bet it makes; it is not counted.
3. **The kind of bet says what may change,** and nothing else does:

   | the bet is about | what changes |
   |---|---|
   | what people compare | what stands side by side, and what the first view answers (`direction/first-view.md`) |
   | how often they come | what is open at once, what is one step away |
   | how sure they are | how much is explained, how much is asked before the last tap |
   | where they are | size, and what the thumb or the pointer reaches first |

   Two versions with the same bet: replace one. A new color is no bet, unless color was the question.
4. **One HTML page,** self-contained, outside the source: `previews/versions-<part>.html` in the design folder, or the place `intake/host.md` names. Every version shows the same person at the same moment, with the same content, in the same piece of its real screen, at the same width, with the project's tokens, components, icons and strings. A native part: in its platform's shell and frame (`platforms/device-frames.md`), drawn, and said to be drawn.
5. **Light and dark** when both ship, with one switch for the whole page. Phone and wide when the part changes between them. The state that decides, such as an error or a long name, in every version.
6. Every version keeps the floors, all links, fields and actions, and passes the scan. Never a weak one to make another look good. The page repeats the part, so `multiple-primary` across versions is no fault.

### Ask

One line per version: its bet, what changed, what it costs when the bet is wrong. One **Recommended**, from what the project shows about its users. Then: "Which one is true for your people? Pick one, or mix: 'B with the header of C'. Nothing in your code has changed yet."

They don't know: name the cheapest way to find out, such as one number in their analytics, or one question to three customers.

### After

- Picked: build that one in the project as a normal `tune`, from step Harvest, with its checks. The page is not code to paste in. DESIGN.md exists: the bet goes in its ledger, so the next change knows why.
- Mixed: check it once more; one that breaks a floor gets the closest mix that holds.
- None: ask which bet is missing, make new ones once, never the refused ones again.
- Delete the page when it is built, unless they want to keep it. Nobody to answer: leave the page and the question, change nothing.
