# Mode: reshape

A new look. One bounded change is `tune`. Depth unclear: `intake/questions.md` → Redesign.

## Load

Stage 1 and the words profile, surface, check and preview files: `SKILL.md → Load batches`.

- **2–4**: stages 2–4 of `modes/sketch.md` → Load (its steps 4–13), reopened slots only. Web structure reopened: `products/web/page-structures.md` joins stage 2

## One screen or the whole product

- **`reshape · screen`:** one screen gets a new look; the rest of the product stays. New values live in that screen only, never in tokens or components other screens share. No new library or DESIGN.md; an existing one keeps its tokens, and only the screen's own row says that its look departs. Say once: "This screen will look different from the others until they follow."
- **`reshape`:** the whole product. The steps below, then the other screens.

## Inspect before asking

Source supplied (URL, screenshot, design file, codebase): inspect and lock it first (`intake/request.md` → Lock). Record structure and hierarchy, brand elements, working content and functions, problems (clarity, conversion, responsiveness, consistency, accessibility), visible technical or content constraints.

No source and fidelity matters: ask for one. None: offer preserve options, one **Recommended**; continue only on the answer.

## Route in one question

Carry explicit answers forward; ask only what is missing:

- **Preserve** (multi-select): brand colors · logo and brand elements · page structure and navigation · copy · workflows · icons · the native or own look (native target) · nothing. Recommend what still works, with the reason. "Nothing" releases visual locks only, never floors or functions.
- **Icons**: keep (locks placements, infers the level) · upgrade (the level the context points to, `elements/icons.md` → Density) · none (`icons: none`; required icons stay, `elements/icons.md` → Plan). An unrecorded Lucide import: offer "keep Lucide (record it)" or "switch to <bundle set>", never drop it silently.
- **Depth**: light refine · clear redesign · strong reset · near-complete rebuild. **Recommended:** the depth that fixes the stated reason.
- **Primary improvement**: from the request, else one line of concrete alternatives from inspection. Question full (`intake/request.md` → Turns): it rides the direction pick.

## Reopen only what the answer permits

- List preserved values and reopened slots.
- Run `modes/sketch.md` steps 4–9 on reopened slots, even on a confirmed library. The old ledger keeps the rest.
- Layout, type, card treatment, imagery and color are bundle axes, not five interviews. Preserved values are locked in every bundle, subject to the contrast floor.
- Depth sets bundle range: light refine at most two slots · clear redesign the stated problem · strong reset all open slots · near-complete rebuild also unpreserved structure.
- Open web structure: silhouette test and `products/web/page-structures.md`.

## Pilot and library

Before any edit, capture the key screen and its siblings at the widths and themes of `checks/quick-check.md` → 2. Look. Keep them beside the pilot and delete them on confirmation. Count the first view (`modes/tune.md` → Baseline): a new look never pushes the numbers people came for below it without their yes. In real code, also list what the screens can do (`checks/quick-check.md` → Nothing lost): a new look removes no link, field or action by accident.

Until the user confirms:
- No DESIGN.md yet, docs chosen: write a `draft` one with the preserved values and the brief; its Overview says it is a reshape. A confirmed one stays as it is: the preserve list, the brief and the picked bundle go in `previews/direction.md`, deleted on confirmation.
- In real code, new values apply to the pilot screen only, never to tokens that other screens share.

Pilot the key screen (`modes/sketch.md` → Pilot) against the preserve list and primary improvement; check that everything on the list is still there, and that nothing was lost.

On confirmation: write DESIGN.md when docs is an output, update it and existing library files otherwise; mark user overrides `# overridden by user instruction`. Screens awaiting the new direction keep their files, index status reset to `planned` for `continue`.
