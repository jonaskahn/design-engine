# Mode: reshape

Use for a full overhaul, with the surface's core, platform profile and required states. For one bounded change use [tune](tune.md).

## Inspect before interviewing

If the user supplied a URL, screenshot, design file, or codebase, inspect it before asking design questions: extract the design with `existing-design.md` and lock it. Also record:

- current structure and hierarchy;
- recognizable brand elements;
- content and functionality that already work;
- clarity, conversion, responsiveness, consistency, and accessibility problems;
- technical or content constraints visible in the source.

If no source is available, request one when visual fidelity or preservation matters. If the user cannot provide it, offer options for what to preserve, one marked **Recommended**, and continue only on their answer.

## Route in one question

Carry forward explicit answers. Ask only for the missing parts:

- **Preserve** (multi-select): brand colors · logo and brand elements · page structure and navigation · copy · workflows · icons (keep current / upgrade / none) · nothing (exclusive of keeps). Recommend what still works and say why. Choosing “nothing” releases visual locks, not floors or functionality.
- **Depth**: light refine (polish) · clear redesign (targeted visual changes) · strong reset (the visual language is wrong) · near-complete rebuild (the structure also fails). Mark the depth that addresses the stated reason **Recommended**.
- **Primary improvement**: use the request, else add one line of concrete alternatives based on the inspection.

**Icons:** keep locks placements and infers the level from them; upgrade offers the posture's Recommended level (`iconography.md` §9a); none sets `Icons: none`. For an unrecorded Lucide import offer “keep Lucide (record it)” or “switch to <bundle set>” within the icon choice. Don't drop it silently. Keep native requirements and status cues at every level.

## Reopen only what the answer permits

List preserved values and reopened slots. Use `SKILL.md` steps 3–9 on the latter, including the trend check even with a confirmed library. Keep the old ledger for everything else. Layout direction, type, card treatment, imagery and color are bundle axes, not five interviews. A light refine varies at most two slots; the second depth targets the stated problem; a strong reset varies all open slots; a near-complete rebuild can also vary unpreserved structure. Use the silhouette test and `layouts/index.md` for open web structure. Never vary standard task conventions. Apply `palette.md` §1–5 through the bundles; preserved colors are identical across them, subject to the contrast floor.

## Pilot and library

Pilot the key screen against the preserve list and primary improvement (`design-library.md` §4). On confirmation update DESIGN.md, the affected foundations, slots and screen files. Mark user overrides `# overridden by user instruction`. Keep files for screens awaiting the new direction but reset their Screens index status to `planned` for `continue`.
