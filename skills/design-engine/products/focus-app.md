# Moving by focus

Shared by TV and games with a controller: no pointer, one item is in focus, arrows move it. Read with `products/game.md` or `platforms/tv/look.md`. Verified as of: 2026-12-31.

## Rules

1. **One item has focus, always.** On open, on return and after a change. A screen with nothing in focus is broken.
2. **Seen from the sofa.** Focus changes at least two things: size, border, surface or light. Never color alone (`UX-F2`). It must read in a screenshot shrunk to a quarter.
3. **Focused is not selected.** Five looks: at rest, focused, pressed, selected, unavailable.
4. **Room to grow.** A focused item that scales covers no neighbour and no text, and is not cut at the edge of its row.
5. **Everything is reachable** with up, down, left, right, one confirm and one back. Draw the path on paper first: from each item, where does each arrow go? A dead end is written down on purpose.
6. **Predictable:** the arrow goes to the nearest item in that direction. A row remembers its place when focus comes back to it.
7. **Focus never moves by itself,** with one exception: the item it stood on is gone. Then it goes to the nearest one left.
8. **Back** goes one level up and lands on the item you came from. It never loops, and it closes a layer before it leaves a screen.
9. **An open dialog keeps focus** until it is answered. The safe choice has it first when the other one destroys something (`UX-H7`).
10. **Little typing.** Offer a list, voice, a code on the phone or the account they have. A long form belongs on another device.

## Try it

The HTML preview can run this honestly: a fixed stage, arrow keys, Enter and Esc. For each screen: press every arrow from every item, open and leave every layer, remove the focused item. Report: `focus: 24 of 24 items reached, back lands right, 0 dead ends`. Not shown by a preview: distance, the feel of the remote or stick, a real TV's picture settings. Say so.
