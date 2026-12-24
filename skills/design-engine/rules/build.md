# Build

Rules for building and verifying. Loads with the stage 3 batch (`SKILL.md → Load batches`).

## Defaults on every result

Craft defaults, not questions. Override with a stated cost.

- Responsive or adaptive layout for the platform and device priority. Web: designed and checked at every width of the device set (`platforms/web/responsive.md`).
- Semantic structure, readable hierarchy, native controls before custom ones.
- Native by default: on a native target, every part (controls, bars, sheets, icons, system bars, device frame) looks the way its platform draws it unless the user says otherwise. Each platform's default look, with sizes and sources: `platforms/<platform>/look.md`. `settings.look` decides whether it applies (`intake/look.md` → Look question). Web and email with no named style and no direction pick use `platforms/web/look.md` and `platforms/email/look.md`. A preview of a native screen follows the same rule (`platforms/multi-target.md` → Native by default, `platforms/device-frames.md`).
- Realistic states: empty, loading, error, disabled, pending, success, and a closure state at the end of every flow (`UX-S10`).
- Feedback within the response-time limits. Undo or a named confirmation for destructive actions. Work never lost (`UX-H6`–`UX-H8`).
- Built to be left and come back to: every contract row that applies to this screen, from the first draft (`platforms/duties/all.md` → Between screens). Build Notes name the rows only the app's code can finish.
- Native-first motion fitted to the screen (`elements/motion.md`).
- Space, text and contrast fitted to the density level. The scanner checks them after the build (`rules/comfort.md`).
- One icon set per target. Placements come from the project level and component slots (`elements/icons.md`).
- Structural row dividers allowed unless `borders: strict`.

## Screen is the truth

A design choice is done when the rendered screen shows it, not when the source says it.

- **Measurable.** Every choice becomes a number someone can check on screen: from `platforms/<platform>/look.md` → Control metrics, DESIGN.md, the scanner tables, or the user's own words. "Comfortable padding" becomes "≥ the `COMFORT` floor on every side, left and right even".
- **Read the computed result.** On the rendered screen, look at inset and balance, fit, target, contrast, consistency, floating items and the cascade. In every state (default, pressed, selected, disabled, empty, loading, error, toast, sheet and menu open) and every shipped theme. The scanner is the fast check before it (`checks/quick-check.md`).
- **Cascade.** A reset or global rule never decides how a component looks. Scope a reset with `:where()`, or keep it to properties no component sets. Hard: a reset or global rule that beats a component rule and leaves a box with a background or border under its padding floor (scanner `cascade-floor`). An inline `style` never carries a component's look: a value that must stay inline gets a one-line reason.
- **Fix the source, not the symptom.** Before adding a rule, find the layer that set the wrong value: resets, globals, inline styles, then the component. Override budget: `!important`, a longer selector added only to win, or more than one override for one problem means the base layer is wrong. Fix it there. Every override that stays gets a one-line reason beside it.
- **Honest report.** Nothing rendered: **Not checked on screen**, never "passes" or "done" (`checks/quick-check.md` → Report).

## Limits

- Agent review is not user testing. For work that ships to real people, Build Notes recommend a three-user think-aloud session on the primary task.
- Taste numbers live only in the scanner tables: spacing, text size, leading, measure, motion, icon stroke and size, script reading values, text expansion, layout drift, consistency tolerance. Tables: `COMFORT`, `MEASURE`, `MOTION`, `ICONS`, `SCRIPT`, `TEXT`, `DRIFT`, `CONSIST` (`node <skill-dir>/scripts/slop-scan.mjs --tables`, or read the top of that file without Node).
- Platform measurements live in `platforms/<platform>/look.md` → Control metrics. The scanner's `TARGET` table mirrors `UX-F1` for the tools.
- Rule text cites the table. Standards keep their own numbers (target size, contrast, text spacing, flashes, timing limits). A tell may quote the default it describes.

## Implement

To the Final Prompt and DESIGN.md, whichever exist: reuse stack, components, tokens, conventions. Empty repo: scaffold the simplest sensible app for the experience and platform, native toolkit unless the user chose otherwise; state the choice. Whoever builds a part gets the ledger and the Avoid list.

## Coherence check

Before the handoff, the choices must form one system. Reconcile theme with palette, and accessibility target with the theme's contrast. Then check every choice against the locked design and the chosen reference. A conflict that would force the prompt to guess becomes one targeted question.
