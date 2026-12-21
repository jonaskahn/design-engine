---
name: design-engine
description: Design user interfaces for web, mobile, desktop and email. Use it to sketch a new page, screen or app; change, restyle or add one part of an existing product; make a design look like a URL, screenshot or app; overhaul a product's look; or critique and score a UI. Covers browsers, iOS, Android, macOS, Windows, GNOME, KDE, Qt and email clients. Reads the request and the project first, asks only what changes the result, then gives a platform-correct direction, a DESIGN.md library, a reusable prompt and builds checked on the rendered screen. Not for implementing a complete spec as written.
argument-hint: "[what to design, change or review]"
---

Load and follow the Design Engine skill at `${CLAUDE_PLUGIN_ROOT}/skills/design-engine/SKILL.md`. Treat this invocation as `/design-engine` and keep all runtime references anchored to that skill directory.

The text after the command is the request: $ARGUMENTS

No text: ask in one line what to design, change or review, naming the modes (sketch, tune, mirror, continue, reshape, review). Load nothing before the answer.
