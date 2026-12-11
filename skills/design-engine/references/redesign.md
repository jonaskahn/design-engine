# Redesign Overlay

Use when the user wants to improve an existing page, screen, or template. This is an overlay, not a standalone branch: read this file **plus** the core reference for the surface being redesigned (for example `ecommerce.md` for a storefront, `content-docs.md` for a documentation site, `application-ui.md` for a dashboard). The chosen core's required context, decision catalog, and required states still apply — this file adds only what redesigning changes about the interview.

## Contents

- Inspect before interviewing
- Required context
- Branch decisions
- Emphasis

## Inspect before interviewing

If the user supplied a URL, screenshot, design file, or codebase, inspect it before asking design questions: extract the design with `existing-design.md` and lock it. Also record:

- current structure and hierarchy;
- recognizable brand elements;
- content and functionality that already work;
- clarity, conversion, responsiveness, consistency, and accessibility problems;
- technical or content constraints visible in the source.

If no source is available, request one when visual fidelity or preservation matters. If the user cannot provide it, offer options for what to preserve, one marked **Recommended**, and continue only on their answer.

## Required context

Missing facts to collect:

- why the redesign is happening;
- target audience and primary action;
- what must remain unchanged;
- what may change;
- available assets and brand rules;
- desired redesign depth;
- implementation or platform constraints.

## Branch decisions

### Preserve

Allow multiple selections:

- Brand colors
- Logo or recognizable brand elements
- Existing information architecture or page structure
- Existing copy
- Existing functionality or workflows
- Nothing must be preserved

Call out conflicts between preservation requirements and the requested improvement.

### Primary improvement

- Feel more premium
- Become clearer and easier to scan
- Feel more current
- Convert more effectively
- Work better on mobile
- Improve task efficiency
- Improve accessibility
- Custom outcome

Translate subjective improvements into observable interface changes and acceptance criteria. When "Improve accessibility" is selected, escalate the gated accessibility-target question from `shared-intake.md` rather than leaving it at the silent default.

### Redesign depth

- Light refinement
- Clear redesign
- Strong visual reset
- Near-complete rebuild

### Layout direction

- More minimal
- More visually striking
- More steady and professional
- More product-like
- Preserve the current layout direction
- Custom direction

### Navigation

Ask the core's navigation decision only when navigation exists and may change; add "preserve the existing navigation" as an option.

### Color treatment

The existing palette is locked per `palette.md` §1. Ask only how far it may move (keep, refine, or redefine). A refine or redefine runs `palette.md` §2–3 with the old palette as input, and the result is confirmed before it replaces the lock.

### Typography update

- Preserve current typography
- Small refinement
- Noticeable upgrade
- Full typography reset

### Card treatment

- Reduce cards
- Keep selected cards
- Preserve the current card structure
- Make the experience more card-based

### Imagery update

- Preserve most visuals
- Replace visuals with stronger assets
- Add more visual assets
- Shift toward product-led imagery

Use the shared intake for motion and device priority. Use its other categories only where the redesign leaves those choices open.

## Emphasis

Distinguish preserved elements from changes, and never silently remove existing content or functionality.

## Library

When the redesign changes the visual system, it runs the pilot (`design-library.md` §4) on the redesigned key screen. Confirming the pilot updates DESIGN.md (overridden values marked `# overridden by user instruction`) and the foundation files. Screens not yet redesigned keep their files, and their status in the Screens index goes back to `planned`, so `continue` picks them up one by one.
