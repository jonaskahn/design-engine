# Questions

Nothing is built on a guess. Every decision is one of two kinds.

- **Intent:** what the user wants. Screens, features and content, audience, top tasks and how often they happen, which part changes and how far, the direction among real alternatives, the palette, any departure from a platform convention. Never assumed. When the request, an attachment, the codebase or the library settles it, use it and tag the source. When nothing settles it, offer options before building.
- **Craft:** how to do it well. Spacing, focus rings, state coverage, feedback and undo, form mechanics, motion levels, platform conventions, the accessibility floor. Apply it, tag it `[default]`, don't ask.

**A `[default]` is never an intent decision.**

## Options

- Offer 2–4 concrete options built from the request and the detected app. Never from a fixed list. One named exception: palettes offer 3–5 (`_shared/direction/palette.md` → Build).
- Each option is one line naming what the user gets: screens, features or the visible direction.
- An option that adds a capability the product lacks says so: "adds: usage meter, new feature".
- Mark one **Recommended**, with a one-line reason tied to this app. Never "it depends". A yes/no question names its recommended answer too.
- Free text always overrides. Accept numbers, labels or free text.
- Asked outright for a recommendation: give one coherent combination and its tradeoff in one line.

Example, "add a billing screen" in a SaaS app: (1) plan and invoices · (2) payment methods and tax details · (3) both plus a usage meter (adds: usage meter). **Recommended: 1**, because the app has no payment flow yet.

Every option set the skill proposes carries a recommendation: intent, scope, references, layouts, palettes, pilot directions, next screen, a fix's boundary.

## Turns

- Ask only what changes the result. Never run a fixed questionnaire.
- Never ask what the request, an attachment, the codebase, the locked design or the profile already answers.
- **Routing question:** one turn, at most four open decisions, most consequential first. Candidates: scope and top tasks, mode, targets, surface, posture, market, the look on a native target whose look is open (Look below), the web archetype shortlist when structure is open. Reserve a line for the Market line (`_shared/markets/index.md` → Choose) on every new design and every unsettled market.
- **Overflow** intent goes on extra lines in the direction pick (in mirror: the report question). With no pick (tune, continue), or when an answer is needed to build previews, use one short second turn for the overflow only.
- Bundle conditional choices: "if you pick 2: serif display, or headlines only?".
- New design budget: routing, direction pick, pilot confirmation. One more only for overflow. Pilot revisions the user asks for are not intake.
- No pilot, final prompt or build while an intent decision is open. Unattended: `kernel/rules.md` → Unattended.

## Look

Native targets only (web has no default look). Ask once, on the first build of a project whose look is open: no `settings.look`, no confirmed DESIGN.md, no token files or theme in code, and no look in the request or attachments. Any of those settles it: use it and tag the source.

One line in the routing question:

1. **Native default (Recommended):** each platform's own look (`design/<platform>.md`), your accent and content on top.
2. **A look you point me to:** a link, Figma file, screenshots, an app or a brand. I read it and turn it into the brand layer; platform structure and system parts stay native unless you say otherwise.
3. **Describe it:** your words become the brand layer.

- Record the answer as `settings.look` (`native` · `reference: <name or link>` · `custom`). Continue and tune never ask it again; `tune · color` or a reshape can reopen it.
- Option 2 runs `modes/mirror.md` → Extract and Cluster on the reference before the direction pick. Mirror's blocking question (palette and closeness, → Report) rides in the direction-pick turn, so it adds no turn; the save offer (→ Offer to save) waits until the pilot is confirmed.
- Unattended: apply native as `[suggested]` and list the look as open in Build Notes.

## Voice

- Mirror the user's language. Bilingual only when asked or clearly useful.
- Concrete interface terms, not mood labels.
- Option catalogs (`_shared/direction/intake.md`) are decision support, not a checklist. Options combine; skip the irrelevant ones.
- Text shown to the user (questions, confirmations, option lines) is in full sentences.

## Coherence check

Before the handoff, the choices must form one system. Reconcile the theme with the palette, the accessibility target with the theme's contrast, and everything with the locked design and the chosen reference. A conflict that would force the prompt to guess becomes one targeted question.
