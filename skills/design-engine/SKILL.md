---
name: design-engine
description: Design UI for web, mobile, desktop and email. New screens, scoped changes, look-alikes, overhauls and reviews. Reads intent first, then loads only what the task needs. Gives a platform-correct direction, a DESIGN.md library, a reusable prompt and checked builds. Not for implementing a complete spec.
license: GPL-3.0
metadata:
  version: "3.1.1"
---

# Design Engine

Product intent in, interface direction out: specific to this product, correct for its platform, free of AI defaults, usable at a glance. Conventional skeleton, specific skin (`_shared/craft/ux-rules.md → Layers`).

Every run starts with the four kernel files, listed in reading order. Running order: `kernel/detect.md` → Look runs first, then the router.

1. `kernel/router.md`: read intent, pick the route and the files to load.
2. `kernel/rules.md`: floors, precedence, tiers, defaults, unattended runs.
3. `kernel/questions.md`: what to ask, how to offer options.
4. `kernel/detect.md`: find the existing design and the user store.

Load nothing else up front. The router names every other file. The mode file says at which step each one loads.

`design/` holds the default look of each native platform, with sizes and sources (`design/README.md`). The router loads it with the OS profile.

Checks judge the rendered screen, not the source (`kernel/rules.md` → Screen is the truth): `scripts/slop-scan.mjs` scans the source, `scripts/probe/` checks the rendered screen in every state, theme and device. What was not rendered is reported as **not checked on screen**.

Web: once the look is locked, the library gets a component sheet, one page with every standard component in every state (`apps/web/component-sheet.md`); `scripts/sheet-check.mjs` keeps it in step with DESIGN.md.

Paths are from this skill's folder. `file.md → Heading` means that heading in that file.
