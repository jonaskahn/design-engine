# Versions on one page

"Show me 3 versions of this card." People pick by taste when all they see is looks. So each version is a **bet on how people use it**, and the pick says which bet is true. The project's code stays as it is until then. For one part or one screen of something that exists. A whole new look is the direction pick (`direction/pick.md`).

## Make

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

## Ask

One line per version: its bet, what changed, what it costs when the bet is wrong. One **Recommended**, from what the project shows about its users. Then: "Which one is true for your people? Pick one, or mix: 'B with the header of C'. Nothing in your code has changed yet."

They don't know: name the cheapest way to find out, such as one number in their analytics, or one question to three customers.

## After

- Picked: build that one in the project as a normal `tune`, from step Harvest, with its checks. The page is not code to paste in. DESIGN.md exists: the bet goes in its ledger, so the next change knows why.
- Mixed: check it once more; one that breaks a floor gets the closest mix that holds.
- None: ask which bet is missing, make new ones once, never the refused ones again.
- Delete the page when it is built, unless they want to keep it. Nobody to answer: leave the page and the question, change nothing.
