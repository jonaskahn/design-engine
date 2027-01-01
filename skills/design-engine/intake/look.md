# Look question

The one place the look and platform approach are asked. Lazy: read when a target's look is open or reopened (`SKILL.md → Load batches`).

Ask once, on the first build of a project whose look is open: no `settings.look`, no confirmed DESIGN.md, no token files or theme in code, no look in the request or attachments. Any of those settles it: use it, tag the source, ask nothing. Existing project rules always win.

**Native targets**, one routing line:

1. **Native default (Recommended):** each platform's own look (`platforms/<platform>/look.md`), the user's accent and content on top.
2. **A look they point to:** link, Figma file, screenshots, an app or a brand, read into the brand layer. Platform structure and system parts stay native unless they say otherwise.
3. **Described:** their words become the brand layer.

**Several native targets**, when the request hints at sameness ("same everywhere", "our own style") or picks 2 or 3: add a conditional platform-approach line. Native per platform (**Recommended**) · shared layout with native chrome, menus and controls per platform · one custom brand shell. State the cost of the other two once (`platforms/multi-target.md` → Brand layer vs platform layer).

**Web:** no look line; the direction pick sets it (`direction/pick.md`). A look the request names is settled as a word; the pick chooses its reading (`direction/character.md` → Named look). No named style and no pick: the default look applies (`platforms/web/look.md`); say so in one line.

- Record `settings.look`: `native` · `reference: <name or link>` · `custom` · `mixed`, plus `look-source`: `user` when they answered or named it, `detected` when code or tokens settled it, `suggested` when an unattended run applied the default. `mixed` also records `look-scope`, the custom layers (`delivery/design-md.md` → Rules). Tune and resumed runs never ask again, except once while it is `suggested`. Only `reshape`, or the user naming the look, reopens it.
- Review never asks this question; it reads the look: `modes/review.md` → 1. Inputs.
- Option 2 runs `modes/mirror.md` → 2. Extract and → 3. Cluster on the reference before the direction pick. Mirror's blocking question (`modes/mirror.md` → 4. Report) rides the direction-pick turn. Its offer to keep it (`modes/mirror.md` → 5. Offer to keep it) waits for pilot confirmation.
- Unattended: `rules/base.md` → Unattended.
