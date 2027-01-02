# What Design Engine writes

[Back to the README](../README.md)

## You choose the output

| output | what it is | how to ask |
|---|---|---|
| **result** | the changed code or screen, with a short report | “fix”, “build”, “restyle”, in a project |
| **mockup** | one HTML page to look at | “show me”, “mockup”, “preview”; “show me 3 versions of this card” gives them side by side on one page |
| **prompt** | a self-contained prompt for another design or coding tool | “just the prompt”, “for Figma” |
| **docs** | `DESIGN.md` | “document it”, “design system” |

- Not clear: the skill asks before it starts, with a suggestion.
- Clear: it does the work, then asks once if you also want one of the others. Say “only” or “just” to skip that question.
- The HTML mockup is optional and comes last, when scope, content, look and platform are settled.
- Every answer ends with what was checked and what was not.

## After a review

A review changes nothing. Say yes at the end and it keeps its findings in `review.md` in the design folder (`docs/designs/`), each with a number and a status. The next review says what is fixed, partly fixed, still open, back again or new. There is no score.

## With a DESIGN.md

A confirmed `DESIGN.md` is kept up to date by later runs. In the full edition you can also have a library with a file per part:

```text
DESIGN.md                    # tokens, settings (look, viewports), indexes, anti-slop ledger
docs/designs/
├── color-palette.md         # roles, contrast, platform mapping
├── typography.md
├── layout.md
├── motion.md
├── components/<name>.md     # anatomy, variants, states, native equivalent
├── screens/<name>.md        # structure, components, motion, status
└── previews/                # pilot and design-only previews; components.html (component page, HTML form)
```

Once a design is settled, the full edition can also make a **component page**: every part in the locked look and its states (hover, focus, pressed, disabled, error, loading, empty) in light and dark. You pick the form, and it recommends one:

- **Native,** when it finds your framework or you name one: your real components, in your Storybook or on a page that runs only in development. It can't drift from the app, and a check proves it is not in the build.
- **HTML,** when there is no framework: one file, `previews/components.html`, that opens anywhere. `extras/scripts/sheet-check.mjs` keeps it in step with `DESIGN.md`.

Quick mockups stay HTML either way. SwiftUI, Compose and Flutter apps use the platform's own previews; without that system at hand the report says **Not checked on screen**.

**A part you don't have yet** is looked for first: your own code, your UI kit, what the browser or framework has built in, then a trusted library, and only then built. Motion goes the same way. It asks before it adds a package, and searches the web only for what the first three leave open.

Additional foundations, such as elevation, shapes, and iconography, get files when needed. Library files reference tokens in `DESIGN.md`. Later sessions load only the relevant files and track screens from planned through verified.

## Saved between projects

Full edition only. Confirmed preferences and researched references live outside projects and survive skill updates:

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
