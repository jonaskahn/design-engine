# UX laws

Load only inside the Laws of UX reviewer's packet (`extras/checks/review/prompts/page-laws.md`). Psychology that predicts where users slip, as screen tests. Ideas from Jon Yablonski's Laws of UX, rewritten (`docs/SOURCES.md`).

## Use

- **A law is a prediction, not a rule.** Report a finding only when the captures show the predicted slip on a top task or a state the screen reaches.
- **Severity comes from the rule it maps to** (`checks/quick-check.md` → Severity). Mapped to none: P1 when it blocks or confuses a top-task step, else P2; P3 for polish.
- **Rulings win.** A law never overrides `rules/usability.md` → Rulings: menu length, choice count, response times, polish hides flaws.

## Laws

| law | predicts | test on the captures | maps to |
|---|---|---|---|
| Jakob's law | users expect this screen to work like the ones they already use | standard task drawn a standard way for this platform and product | UX-H12 |
| Mental model | users act on what they believe the system does | labels, states and outcomes match the user's words for the task, not the database's | UX-S4 |
| Fitts's law | small or far targets cost time and slips | primary and frequent actions large and near the hand or pointer; destructive ones away from them | size: UX-F1; distance: none |
| Hick's law | more unfamiliar choices slow a decision | unfamiliar choices on the primary path grouped, defaulted or staged; known navigation exempt | UX-H2, UX-S8 |
| Choice overload | too many equal options stall or lower confidence | comparisons show differences, not just options; a recommended or default choice where one fits | UX-H2 |
| Miller's law | people hold a few chunks in working memory | nothing the user must remember across steps; codes and numbers chunked (card, IBAN, OTP) | none |
| Working memory | facts needed to act fade off screen | what the user needs to decide is visible where they decide | none |
| Cognitive load | extra effort steals from the task | no decoding of icons, jargon or layout before acting; one primary action | UX-S1, UX-S5 |
| Chunking | grouped content is scanned faster | long content broken into labelled groups; forms grouped by meaning | UX-S3, UX-S6 |
| Proximity | near things read as related | labels sit closer to their own field than to the next one; actions near what they act on | UX-S6 |
| Common region | things inside one boundary read as a group | a card, panel or row holds one thing; no container joining unrelated items | UX-S6 |
| Similarity | alike things read as alike in function | same look, same behaviour; a link never styled as body text, static text never styled as a link | UX-H3 |
| Uniform connectedness | connected things read as one | steps, tabs and related controls visibly joined; unrelated ones not | UX-S6 |
| Prägnanz | the simplest reading wins | the blurred capture reads in one simple shape: title, content, action | UX-S2 |
| Von Restorff | the one different item is remembered | the item made distinct is the one that matters (primary action, error, current step), and only one | UX-S1, UX-S2 |
| Serial position | first and last items are remembered best | key navigation and actions at the ends of lists and bars, not the middle | none |
| Selective attention | users filter out what looks like ads or noise | key messages never styled as banners, promos or decoration | UX-H5, UX-F3 |
| Aesthetic-usability | polish makes users forgive flaws, in a test too | judge the grayscale and blurred captures, not the styled ones alone | Rulings → Polish |
| Doherty threshold | flow breaks when responses lag | pressed state at once; pending state on every slow action; nothing waits silently | UX-H6 |
| Goal-gradient | effort rises near a visible goal | multi-step flows show progress and remaining steps | UX-S10 |
| Zeigarnik effect | unfinished tasks stay on the mind | interrupted work is saved and shown as unfinished, with the way back | UX-H8 |
| Peak-end rule | the hardest moment and the end define the memory | errors, waits and the closure state designed with the same care as the happy path | UX-H5, UX-S10 |
| Postel's law | strict input loses users | input tolerates formats, spaces and case; output is consistent | UX-S9 |
| Tesler's law | complexity moves, it never vanishes | the system carries what it can (defaults, autofill, inference), not the user | UX-S9 |
| Occam's razor | every extra element costs | no element that serves no task; removal changes nothing for the user | none |
| Pareto principle | most use falls on few features | top tasks get the space and the first position; rare ones are reachable, not prominent | UX-S8 |
| Paradox of the active user | users act without reading | the screen works with instructions skipped; help sits in context, at the point of need | UX-S5 |
| Parkinson's law | tasks fill the time they are given | short flows; no forced steps the task doesn't need; autofill over typing | UX-S9 |
| Flow | challenge matched to skill keeps users absorbed | expert paths (shortcuts, bulk actions) for sovereign posture; guidance for novice | UX-S11 |
