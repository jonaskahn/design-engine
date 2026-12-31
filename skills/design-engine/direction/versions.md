# Versions on one page

"Show me 3 versions of this card." The user compares them side by side; the project's code stays as it is until they choose. For one part or one screen of something that exists. A whole new look is the direction pick (`direction/pick.md`).

## Make

1. **One HTML page,** self-contained, outside the source: `previews/versions-<part>.html` in the design folder, or the place `intake/host.md` names. Three versions unless they gave a number; five at most.
2. **The real place.** Each version sits in the same piece of its real screen (shell, neighbours, the same content), at the same width, with the project's tokens, components, icons and strings. No made-up product. A native part: in its platform's shell and frame (`platforms/device-frames.md`), drawn, and said to be drawn.
3. **Each version changes one named thing:** order · layout · size of the type · which part has the color · density · how much is shown at once · the lead (`direction/first-view.md` → Lead). The name says it: "B · total first".
4. **Different at a thumbnail.** Shrink the page to a quarter. Two versions look the same: replace one. Three colors of one layout count as one version, unless color was the question.
5. **At most one** is the first that came to mind (`direction/plan-check.md` → First ideas). At least one stays close to today. Today's version stands first, marked "now", and is not counted.
6. **Light and dark** when both ship, with one switch for the whole page. Phone and wide when the part changes between them. The state that decides, such as an error or a long name, is shown in every version.
7. Every version keeps the floors, all links, fields and actions, and passes the scan. Never a weak one to make another look good. The page repeats the part, so `multiple-primary` across versions is no fault.

## Ask

One line per version: what changed, what it is good for, what it costs. One **Recommended**. Then: "Pick one, or mix: 'B with the header of C'. Nothing in your code has changed yet."

## After

- Picked: build that one in the project as a normal `tune`, from step Harvest, with its checks. The page is not code to paste in.
- Mixed: check it once more; one that breaks a floor gets the closest mix that holds.
- None: ask what is missing, make new ones once, never the refused ones again.
- Delete the page when it is built, unless they want to keep it. Nobody to answer: leave the page and the question, change nothing.
