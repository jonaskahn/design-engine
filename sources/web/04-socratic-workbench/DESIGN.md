---
version: alpha
name: Socratic Workbench
description: A contract review workbench that shows which side of our own limit each changed clause lands on, and the words that prove it.
settings:
  status: confirmed 2026-12-31
  library: docs/designs/
  targets: [web]
  market: global · suggested
  density: regular
  icon-set: Tabler Icons 3.36, outline, MIT — thin round strokes match Atkinson Hyperlegible Next at 14 to 16 px
  icons: balanced
  range: safe
  borders: structural
  text-direction: ltr
  breakpoints: [640, 900, 1240, 1440, 1680]
  viewports: [320, 360, 390, 768, 1024, 1280, 1440, 1920]
  container: fluid
colors:
  desk: "#BDD5EF"
  surface: "#F4F7FB"
  surface-raised: "#FFFFFF"
  on-surface: "#16213A"
  muted: "#445270"
  border: "#CBD6E4"
  control-edge: "#5D6F8C"
  primary: "#1B4DAA"
  primary-press: "#133B86"
  on-primary: "#FFFFFF"
  primary-pale: "#DDE9F8"
  error: "#A8240D"
  past-zone: "#F3B9A9"
  kind-1: "#0A6456"
  kind-1-pale: "#CFEDE5"
  kind-2: "#8A2674"
  kind-2-pale: "#F4DCEE"
  focus: "#1B4DAA"
  desk-dark: "#17304F"
  surface-dark: "#0E1623"
  surface-raised-dark: "#1D2A3F"
  on-surface-dark: "#E7EDF7"
  muted-dark: "#AAB8CD"
  border-dark: "#33445E"
  control-edge-dark: "#7E92B0"
  primary-dark: "#93BBF7"
  primary-press-dark: "#B4D0FA"
  on-primary-dark: "#0D1B33"
  primary-pale-dark: "#27426B"
  error-dark: "#FFA48F"
  past-zone-dark: "#7A3226"
  kind-1-dark: "#74D6C2"
  kind-1-pale-dark: "#12443C"
  kind-2-dark: "#EFA9E0"
  kind-2-pale-dark: "#512349"
  focus-dark: "#93BBF7"
typography:
  change:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.015em
  title:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  small:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
  contract:
    fontFamily: STIX Two Text
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
rounded:
  paper: 4px
  control: 8px
  panel: 12px
  full: 999px
spacing:
  c1: 2px
  c2: 6px
  c3: 10px
  s1: 4px
  s2: 8px
  s3: 12px
  s4: 16px
  s5: 24px
  s6: 32px
icons:
  find: "search"
  open: "chevron-down"
  previous: "chevron-up"
  next: "chevron-down"
  change: "arrow-right"
  past-limit: "alert-triangle"
  inside-limit: "check"
  replied: "circle-check"
  waiting: "clock"
  ask: "arrow-up"
  stop: "player-stop"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    padding: 10px 16px
    height: 44px
  button:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.control}"
    padding: 8px 12px
    height: 40px
  field:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.control}"
    padding: 8px 12px
    height: 40px
  marker:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.control}"
    height: 36px
---

## Overview
Direction: Which side of our line

For commercial lawyers who check the other side's edits against their own rules, for an hour at a time and with calls in between. The screen says one thing first: from what to what, and whether that is past our limit. The contract lies as a white sheet on a blue desk. The list of changes and the questions stand on quiet panels beside it.

## Colors
Source: `index.html`, picked by the user on 2026-12-31 (bundle 1). Built from the subject: blue is the backing sheet that lawyers fold behind a contract, plum the indelible pencil of old corrections. No outside palette was used.
Jobs: action `primary` · states `error` with `past-zone` = past our limit, every other state is ink with an icon and words · kinds `kind-1` = our wording (square mark, struck or double underline), `kind-2` = their wording (round mark, struck or single underline) · place `desk` = the open clause: its desk, its row in the list, the words an answer points to.

One color, one job. Green never means good, and blue never means our side. The desk covers about half of the screen; panels stay near white.
Limits, light: `border` is 1.4:1 on `surface`: quiet lines, never a control's edge. `control-edge` is 3.4:1 on `desk`, 4.7:1 on `surface`: edges, never text. `error` is 4.2:1 on `past-zone`: no text there. `past-zone` is 1.1:1 on `desk` and 1.7:1 on white: never without the outline and the limit mark. `kind-1` 4.7:1 and `kind-2` 5.3:1 on `desk`: text is fine. `kind-2` and `error` differ by only 1.1:1: always with their mark or icon.
Limits, dark: `border` 1.5:1 on `surface-raised`, `past-zone` 1.5:1 on `desk`, `control-edge` 4.2:1 on `desk`: the same rules.
Dark: its own set, not an inversion. The desk stays the bluest surface, the sheet is lighter than the panels, the action turns pale with dark text. Theme follows the system, with System, Light and Dark in the account menu.

Details: inline

## Typography
Two faces, one job each. **Atkinson Hyperlegible Next** (SIL Open Font License) speaks for the tool: its 1, l, I and 0, O can't be confused, which matters for references such as 11.1(l). **STIX Two Text** (SIL Open Font License) speaks for the contract and the playbook, wherever their words appear, so a quote never looks like the tool's own sentence. Fallbacks: system sans, Times New Roman. Numbers are tabular. The change is 44 px, 34 px on a phone, and the only text over 20 px, apart from the sent message (28 px). Contract text is 17 px, 18 px from 1680 px, at most 66 characters a line.

The gap to our limit is 24 px bold, the change above it 34 px; `change` at its full 44 px stands alone on the reply page.

Details: inline

## Layout
Three regions: changes, open clause, questions. They scroll apart; the page itself doesn't. The clause region holds, top to bottom: the change, the position scale, your reply, the contract.

| region | phone, below 900 | tablet, 900 to 1239 | from 1240 | from 1680 |
|---|---|---|---|---|
| changes | own view, "Changes" in the bottom bar | drawer from "8 changes" | 276 to 280 px | 336 px |
| open clause | own view, opens first | wide column | wide column | wide column |
| questions | own view, "Ask" | 340 px | 336 to 384 px | 480 px |
| compare with | in "Changes" | top bar | top bar | top bar |
| margin notes in the contract | under the clause, below 640 | beside | beside | beside |
| reply v5 table | one block per clause | table | table | table |

Spacing runs 4, 8, 12, 16, 24, 32. The steps 2, 6 and 10 are for the inside of controls and scales only. A panel ends where its content ends. The contract shows one part at a time, with a menu for the others and for the whole contract.

Details: inline

## Elevation & Depth
Tone, not shadow: desk, panel, sheet. Things that float (menus, sources, dialogs) have a full 1 px `control-edge` border and no shadow. The one-line message at the bottom is ink on sheet, inverted.

Details: inline

## Shapes
Paper 4 px, controls 8 px, dialogs 12 px, bars and round marks full. Our mark is a square bar, theirs a circle, your reply a rounded block: they read without color.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| position scale | — | `index.html` `.scale`, `.mini` | built |
| change row | — | `index.html` `.row` | built |
| contract sheet with redline | — | `index.html` `.paper`, `.cl` | built |
| question, answer, source link | — | `index.html` `.log`, `.cite`, `.source` | built |
| button, segmented choice, quick choice | — | `index.html` `.btn`, `.seg`, `.quick` | built |
| select | — | `index.html` `.sel` | built |
| text field, text area, checkbox | — | `index.html` `.field`, `.check` | built |
| dialog, account menu, message with undo | — | `index.html` `dialog`, `.menu`, `.toast` | built |
| reply table | — | `index.html` `.tbl` | built |

- **Position scale.** Steps run from best to worst for us, left to right, on every clause. Our limit is always the middle step, also when the steps are not even; uneven steps say "not to scale" beside the limit, and rows name the distance in the clause's own unit. It is a real range input; the marker shows its value. In lists and tables the small form keeps the limit in line across all rows.
- **Redline.** Struck and colored: words taken out. Single underline on pale plum: theirs. Double underline on pale green: your reply. Moving the marker rewrites the clause at once.
- **Primary button.** Its words are the reply: "Keep 24 months", "Counter at 18 months", "Accept 12 months", "Ask sign-off for 15 months". One filled button on the screen, dialogs aside.
- **Fields.** All share 40 px (44 on touch), 1 px `control-edge`, 8 px corners, a 3 px blue focus ring. Open menus use the same border, corners and pale blue row, with a check on the chosen one.
- **Source link.** Names the place ("11.2", "Playbook 6.1"), not a number. On a wide screen a contract source marks the words in the sheet; rules, deals, and every source on a phone open a small card beside the answer.

## Motion
Operating, used all day: level 1.

| what | duration | easing |
|---|---|---|
| hover, press | 100 ms | cubic-bezier(.2,0,0,1) |
| marker moves to a step, menu opens | 150 ms | same |
| message appears | 200 ms | same |

Answers appear a paragraph at a time and never move what is being read. Reduced motion: no travel, no fades, instant changes.

Details: inline

## Screens
| screen | file | source | status |
|---|---|---|---|
| Open clause | — | `index.html#11.2` | built |
| Reply v5, and sent | — | `index.html#reply` | built |

## Anti-slop ledger
**Signature:** the position scale. Our limit stands in the middle, their edit is drawn as a move across it, and dragging your reply rewrites the clause.

**Rejected defaults:**
- navy with gold: nothing → the desk color marks the open clause
- risk score in a ring, 0 to 100: how bad it is → the distance from our own limit, in the clause's own unit
- sparkle assistant with gradient borders: that a machine answers → "Answers can be wrong. Check the cited words." and links that name the clause
- three gray panes: which part is being worked on → the open clause owns the color
- row of number tiles on top: how much is left → one line, "5 of 8 past our limit"

**Conventions:**
- Job: judge each clause the other side changed, for a commercial lawyer · compared: their edit against our own limit · answers first: which side of our limit is it, and by how much? · world: redlines, backing sheets, playbooks, clause references
- Tasks: get a safe v5 out; 1 judge a changed clause, 2 ask what it means and check the source, 3 set the reply and send it
- Posture: sovereign · expert
- Use: daily in deal weeks · 30 to 60 minutes · calls interrupt · replies, place and theme are kept in the browser
- Skeleton: list, open item, side panel · Back returns to the last clause · decisions have undo, sending is confirmed · primary button last in dialogs · own listbox for every select, open and closed, the user's wish
- Skin: the scale, the desk color, contract type against tool type
- Words: "reply", for what we decide on a clause, not "answer" · "answer", only for what the assistant writes · "past our limit", not "high risk" · "ours" and "theirs", not "party A" · "sign-off", not "approval" · "playbook", for our own rules

**Open problems:**
- The questions are a fixed set with word matching, not a model · `index.html` · 2026-12-31
- On a phone the redline of the open clause starts just below the first view · `index.html` · 2026-12-31
- The send dialog offers to show our reason under each counter, but nobody can write such a reason yet · `index.html`, send dialog · 2027-01-01

**Deliberate exceptions:**
- `off-scale-spacing`: 40px — room for the search icon and the clear button inside the field, not a gap · brief · 2026-12-31
- `off-scale-spacing`: 64px — height of the phone's bottom bar, kept free under the page · brief · 2026-12-31

## Do's and Don'ts
- Do: put the change first, from what to what, in the clause's own unit.
- Do: say the consequence in money, time or days, next to the number.
- Do: keep our limit in the middle of every scale.
- Do: give every state an icon and words beside its color.
- Do: say when the contract doesn't hold the answer.
- Don't: use one-sided colored stripes, on cards, quotes, rows or tabs.
- Don't: show a risk score, a ring or a heat map.
- Don't: use sparkles, gradient borders or a chat avatar for the assistant.
- Don't: fill a second button with the action color.
- Don't: set the contract's words in the tool's typeface, or the tool's in the contract's.
- Don't: use the browser's own select menu, or a field without a visible label or heading.
- Don't: use green for "good" or plum for anything but the other side.
