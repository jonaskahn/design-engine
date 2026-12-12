# Mode: fix-part

Use when the user wants to change, fix, restyle, or add one component, section, or screen inside an interface that already exists. The goal is a change that looks like it was always there — not a mini redesign.

## 1. Scope the change

From the request, name: the target (component, section, screen), the problem or goal (bug, inconsistency, new feature, "looks off"), and the boundary (what must not change). If the boundary is unclear and the change could spread (a shared button component, a global token), ask one question before editing, with the safest boundary marked **Recommended** (fold it into the routing question when there is one). When the goal or the content of the part is unclear (what a new screen holds, which features a new component carries), offer 2–4 options per `SKILL.md` → Questions before editing. A color change runs through `palette.md` §5. A density change (compact, regular, comfortable) runs the same way, scoped to density: tokens first, then only the components whose spacing or type depends on them, then DESIGN.md's `Density:` line (`comfort.md` §1). Nothing else in the design moves. When the part adds optional icons (`iconography.md` §9), list only those new placements in this same question as a short Icon Plan, **Recommended** answer included; icons the platform requires and placements the locked design already settled are not asked.

## 2. Harvest and lock

Start from the library (`design-library.md` §1–2): DESIGN.md with its Anti-slop ledger, the target's own component or screen file, and the files listed under its `Used in` or Components. A new screen first matches its parts against the Components index and reuses what fits (§2 "New screen"). Then run `existing-design.md` discovery for whatever the library leaves open, scoped to what the target touches: its tokens, the components it uses or sits next to, and the platform conventions the codebase already follows. On native platforms also read the platform's resource files (asset catalogs and `Color` sets, `colors.xml` / `Theme.kt`, XAML `ResourceDictionary`, GTK CSS, Kirigami Theme usage). Everything found is locked, the palette per `palette.md` §1, the icon set (DESIGN.md's `Icon set:` line, or the set the code already imports) and the market (its `Market:` line), and motion too: transition durations, easings, springs, and which native transitions the app already uses. New motion for the part matches them (see `motion.md`).

If the codebase itself breaks its own system (three button radii, raw hex next to tokens), do not silently "fix" the rest. A Hard tell or a Hard UX rule broken inside the scope (a one-sided accent stripe on the card being fixed, a placeholder used as the label of the field being fixed) is offered as part of the fix, marked **Recommended**; a floor failure inside the scope is fixed as part of the change, with one line saying so; outside the scope it goes to Build Notes (`anti-slop.md` → Tiers). Use the locked majority for your change and list the inconsistencies in Build Notes as optional follow-ups.

## 3. Decide only what is open

Ask only about decisions the existing design cannot answer (a new component type with no precedent, a state the system never defined). Read the platform profile for the target's native pattern and offer it as the **Recommended** option; read the experience core only for its *Required states* relevant to the part.

## 4. Handoff

Use the scoped handoff in `output-contract.md` (fix-part). The Final Prompt covers only the part, names the files and components to reuse, and states what must stay unchanged.

## 5. Build and verify

When asked to build or fix:
- change only what the scope covers; reuse existing components and tokens; add a token only when no existing one fits, and record it;
- update the library (`design-library.md` §5): the target's file, the files of every component touched, a new file for each new component, and the index rows. In a code-only design, this is the backfill: foundations plus only what this change touches;
- run the component checklist for every component touched, including states the original lacked if they are needed for the change to work (for example a loading state on a button you made async);
- run the relevant parts of `verification.md` on the containing page or screen, the slop gate's scan on the changed files included, plus the review agents the change triggers (`review-agents.md` → When each runs: context alignment whenever a design is locked, the UX lens when a flow, form, interaction, or state changed), and compare before/after screenshots to confirm nothing outside the scope moved.

## Guidance, not force

If the user wants the part to break from the existing system on purpose (a promo banner, an experiment), do it and say once that it now diverges and where.
