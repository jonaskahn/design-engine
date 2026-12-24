# Mode: reshape

Full overhaul. One bounded change is `tune`.

## Inspect before asking

Source supplied (URL, screenshot, design file, codebase): inspect and lock it first (`intake/request.md` → Lock). Record structure and hierarchy, brand elements, working content and functions, problems (clarity, conversion, responsiveness, consistency, accessibility), visible technical or content constraints.

No source and fidelity matters: ask for one. None: offer preserve options, one **Recommended**; continue only on the answer.

## Route in one question

Carry explicit answers forward; ask only what is missing:

- **Preserve** (multi-select): brand colors · logo and brand elements · page structure and navigation · copy · workflows · icons · the native or own look (native target) · nothing. Recommend what still works, with the reason. "Nothing" releases visual locks only, never floors or functions.
- **Icons**: keep (locks placements, infers the level) · upgrade (the posture's Recommended level, `elements/icons.md` → Density) · none (`icons: none`; required icons stay, `elements/icons.md` → Plan). An unrecorded Lucide import: offer "keep Lucide (record it)" or "switch to <bundle set>", never drop it silently.
- **Depth**: light refine · clear redesign · strong reset · near-complete rebuild. **Recommended:** the depth that fixes the stated reason.
- **Primary improvement**: from the request, else one line of concrete alternatives from inspection. Question full (`intake/request.md` → Turns): it rides the direction pick.

## Reopen only what the answer permits

- List preserved values and reopened slots.
- Run `modes/sketch.md` steps 4–9 on reopened slots, trend check included, even on a confirmed library. The old ledger keeps the rest.
- Layout, type, card treatment, imagery and color are bundle axes, not five interviews. Preserved values are locked in every bundle, subject to the contrast floor.
- Depth sets bundle range: light refine at most two slots · clear redesign the stated problem · strong reset all open slots · near-complete rebuild also unpreserved structure.
- Open web structure: silhouette test and `products/web/page-structures.md`.

## Pilot and library

Before any edit, capture the key screen and its siblings at the widths and themes of `extras/checks/verify.md` → Visual, beside the pilot in `previews/`. The reviewers get them. Delete them on confirmation.

Until the user confirms:
- No DESIGN.md yet: write a `draft` one with the preserved values and the brief; its Overview says it is a reshape. A confirmed one stays as it is: the preserve list, the brief and the picked bundle go in `previews/direction.md`, deleted on confirmation.
- In real code, new values apply to the pilot screen only, never to tokens that other screens share.

Pilot the key screen against the preserve list and primary improvement (`extras/delivery/pilot.md`); alignment review checks what was kept.

On confirmation: write or update DESIGN.md, affected foundations, slots and screen files; mark user overrides `# overridden by user instruction`. Screens awaiting the new direction keep their files, index status reset to `planned` for `continue`.
