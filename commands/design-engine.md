---
name: design-engine
description: Design user interfaces for web, mobile, desktop and email. Use it to sketch a new page, screen or app; change, restyle or add one part of an existing product; make a design look like a URL, screenshot or app; give a screen or a whole product a new look; or critique and score a UI. Covers browsers, iOS, Android, macOS, Windows and email clients (GNOME, KDE and Qt with the full edition). Reads the request and the project first, asks only what changes the result, then gives only the output the user wants, such as the changed screen, an HTML mockup, a prompt for another tool, or a DESIGN.md. Not for implementing a complete spec as written.
argument-hint: "[what to design, change or review]"
---

Load and follow the Design Engine skill at `${CLAUDE_PLUGIN_ROOT}/skills/design-engine/SKILL.md`. Treat this invocation as `/design-engine` and keep all runtime references anchored to that skill directory.

The text after the command is the request: $ARGUMENTS

No text: ask in one line what to design, change or review, naming the modes (sketch, tune, mirror, continue, reshape, review). Load nothing before the answer.
