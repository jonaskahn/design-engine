# What Design Engine writes

[Back to the README](../README.md)

## What you get

- **Selected UI Direction:** decisions and their sources.
- **Final Prompt:** a self-contained handoff for a design or coding agent.
- **Design library:** tokens, foundations, components, and screen specifications.
- **Build Notes:** missing assets, risks, overrides, and verification results or next checks.

```text
DESIGN.md                    # tokens, settings (look, viewports), indexes, anti-slop ledger
docs/designs/
├── color-palette.md         # roles, contrast, platform mapping
├── typography.md
├── layout.md
├── motion.md
├── components/<name>.md     # anatomy, variants, states, native equivalent
├── screens/<name>.md        # structure, components, motion, status
└── previews/                # pilot and design-only previews; components.html (web component sheet)
```

On a web target, confirming the pilot also writes a **component sheet** (`previews/components.html`): one page with every standard part in the locked look and its states (hover, focus, pressed, disabled, error, loading, empty) in light and dark. It is the reference for every later screen, and `extras/scripts/sheet-check.mjs` keeps it in step with `DESIGN.md`.

Additional foundations, such as elevation, shapes, and iconography, get files when needed. Library files reference tokens in `DESIGN.md`. Later sessions load only the relevant files and track screens from planned through verified.

## Saved between projects

Confirmed preferences and researched references live outside projects and survive skill updates:

```text
~/.design-engine/            # override with DESIGN_ENGINE_HOME
├── memory.md                # standing preferences
├── index.md                 # saved-entry index
├── styles/
├── trends/
├── markets/
├── icons/
├── references/
└── facts/
```
