# Mode: reshape

Full overhaul of an existing experience. One bounded change is `tune`.

## Inspect before asking

Source supplied (URL, screenshot, design file, codebase): inspect it first. Lock it with `kernel/detect.md`. Also record:
- current structure and hierarchy;
- recognizable brand elements;
- content and functions that already work;
- problems: clarity, conversion, responsiveness, consistency, accessibility;
- technical or content constraints visible in the source.

No source and fidelity matters: ask for one. User can't give one: offer options for what to preserve, one **Recommended**, and continue only on their answer.

## Route in one question

Carry forward explicit answers. Ask only for what is missing:

- **Preserve** (multi-select): brand colors · logo and brand elements · page structure and navigation · copy · workflows · icons (keep / upgrade / none) · nothing. Recommend what still works, with the reason. "Nothing" releases visual locks only, never floors or functions.
- **Depth**: light refine · clear redesign · strong reset · near-complete rebuild. **Recommended:** the depth that fixes the stated reason.
- **Primary improvement**: from the request, else one line of concrete alternatives from the inspection.

Icons: "keep" locks placements and infers the level from them. "Upgrade" offers the posture's Recommended level (`_shared/icons.md` → Density). "None" sets `icons: none`. An unrecorded Lucide import: offer "keep Lucide (record it)" or "switch to <bundle set>" inside the icon choice. Never drop it silently. Native requirements and status cues stay at every level.

## Reopen only what the answer permits

- List preserved values and reopened slots.
- Run `modes/sketch.md` steps 3–9 on the reopened slots, trend check included, even on a confirmed library. Keep the old ledger for everything else.
- Layout, type, card treatment, imagery and color are bundle axes, not five interviews.
- Depth sets how far bundles vary: light refine at most two slots · clear redesign targets the stated problem · strong reset all open slots · near-complete rebuild also the unpreserved structure.
- Open web structure: the silhouette test and `apps/web/archetypes.md`.
- Never vary standard task conventions.
- Palette through the bundles. Preserved colors are identical in every bundle, subject to the contrast floor.

## Pilot and library

Pilot the key screen against the preserve list and the primary improvement (`_shared/library/library.md` → Pilot). Alignment review checks what the user asked to keep.

On confirmation: update DESIGN.md, the affected foundations, slots and screen files. Mark user overrides `# overridden by user instruction`. Screens waiting for the new direction keep their files, but their index status resets to `planned` for `continue`.
