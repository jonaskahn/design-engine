# Build

Loads with the stage 3 batch (each mode file → Load).

## Defaults on every result

Craft defaults, not questions. Override with stated cost.

- Responsive or adaptive layout for platform and device priority. Web: designed and checked at every width of the device set (`platforms/web/responsive.md`).
- Semantic structure, readable hierarchy, native before custom controls.
- Every control works, previews too (`UX-H15`): it changes what it names or goes where it says, and shows a press (web `:active`; native: the system's own, never turned off). The top task's controls are never left disabled.
- Native by default: on a native target, every part (controls, bars, sheets, icons, system bars, device frame) looks as its platform draws it unless the user says otherwise. Default looks, sizes, sources: `platforms/<platform>/look.md`. `settings.look` decides whether it applies (`intake/look.md` → Look question). Web with no named style and no direction pick uses `platforms/web/look.md`. Same for a preview of a native screen (`platforms/multi-target.md` → Native by default, `platforms/device-frames.md`).
- Realistic states: empty, loading, error, disabled, pending, success, and a closure state at the end of every flow (`UX-S10`).
- Feedback within the response-time limits. Undo or a named confirmation for destructive actions. Work never lost (`UX-H6`–`UX-H8`).
- Built to be left and come back to: every contract row for this screen, from the first draft (`platforms/duties/all.md` → Between screens). Build Notes name rows only the app's code can finish.
- Native-first motion fitted to the screen (`elements/motion.md`).
- Space, text and contrast fitted to density level. Scanner checks them after the build (`rules/comfort.md`).
- One icon set per target. Placements come from project level and component slots (`elements/icons.md`).
- Structural row dividers allowed unless `borders: strict`.

## Screen is the truth

A design choice is done when the rendered screen shows it, not when the source says it.

- **Measurable.** Every choice becomes a number checkable on screen: from `platforms/<platform>/look.md` → Control metrics, DESIGN.md, `rules/numbers.md`, or the user's own words. "Comfortable padding" becomes "≥ the `COMFORT` floor on every side, left and right even".
- **Read the computed result.** On the rendered screen, look at inset and balance, fit, target, contrast, consistency, floating items and cascade. In every state (default, pressed, selected, disabled, empty, loading, error, toast, sheet and menu open) and every shipped theme. The scanner is the fast check before it (`checks/quick-check.md`).
- **Cascade.** A reset or global rule never decides a component's look. Scope a reset with `:where()`, or keep it to properties no component sets. Hard: a reset or global rule that beats a component rule and leaves a box with a background or border under its padding floor (scanner `cascade-floor`). An inline `style` never carries a component's look: a value that must stay inline gets a one-line reason.
- **Fix the source, not the symptom.** Before adding a rule, find the layer that set the wrong value: resets, globals, inline styles, then the component. Override budget: `!important`, a longer selector added only to win, or more than one override for one problem: the base layer is wrong. Fix it there. Every remaining override gets a one-line reason beside it.
- **Honest report.** Nothing rendered: **Not checked on screen**, never "passes" or "done" (`checks/quick-check.md` → Report).

## Limits

- Agent review is not user testing. For work that ships to real people, Build Notes recommend a three-user think-aloud session on the primary task.
- Taste numbers live only in the scanner tables, printed in `rules/numbers.md`: spacing, text size, leading, measure, motion, icon stroke and size, script reading values, text expansion, layout drift, consistency tolerance.
- Platform measurements live in `platforms/<platform>/look.md` → Control metrics. `TARGET` mirrors `UX-F1` for the tools.
- Rule text cites the table. Standards keep their own numbers (target size, contrast, text spacing, flashes, timing limits). A tell may quote the default it describes.

## Implement

To the Final Prompt and DESIGN.md, whichever exist: reuse stack, components, tokens, conventions. Empty repo: scaffold the simplest sensible app for the experience and platform, native toolkit unless the user chose otherwise; state the choice. Whoever builds a part gets ledger and Avoid list.

## Coherence check

Before handoff, choices must form one system. Reconcile theme with palette, accessibility target with the theme's contrast. Then check every choice against locked design and chosen reference. A conflict that would force the prompt to guess becomes one targeted question.
