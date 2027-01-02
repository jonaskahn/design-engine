# Palette: standalone pick and change

Lazy: load when color is the only open slot, for `tune · color` (any color request on an existing design), for `tune · density` (Change), or when mirror confirms a palette. Context, options and lock: `direction/palette.md`.

## Show

One response:

1. **Quick pick,** always: swatch strip of key roles (surface, on-surface, primary, accent, success, warning, error), one-line origin, contrast pass or fail.
2. **Sample page,** only when the user asks to see it, or asked for a mockup or preview: one small self-contained HTML page per option, with this app's content: header or nav bar, primary and secondary action, card or list row, focused text field, status colors on real labels, both themes when both ship. Scan it first (`checks/quick-check.md` → 1. Scan) and fix any Hard tell. In a project: `previews/palette-<n>.html` in the design folder; else the place `intake/host.md` names. Delete after the pick unless kept.

One question: pick, mix ("accent from 2, neutrals from 1"), or describe another direction. **Recommended** (`intake/questions.md` → Options) in the quick pick, and on its page when there is one. Never pick unasked ("you choose": `intake/questions.md` → Skipped or "you choose"). Theme question in the same turn when open. Re-check a mix for contrast before it locks.

## Change

Any color request on an existing design ("change the colors", "I don't like the blue", "make it warmer", "new accent", "darker dark mode").

1. **Scope.** From the request, or options: whole palette · accent only · one role · one theme only. **Recommended:** the narrowest scope that covers the complaint. Name what stays.
2. **Context.** Re-read DESIGN.md, `color-palette.md`, the subject, audience, platform, and what the user dislikes. A precise instruction ("primary to #0F766E") needs no options: apply it, move a failing pair to the nearest passing value, say so, go to step 5.
3. **Options** per `direction/palette.md` → Build, limited to the scope, **keep current** last.
4. **Show and pick** per Show, on the app's current screens and content.
5. **Re-lock and propagate.**
   - Replace the tokens in DESIGN.md; library files reference tokens, so they follow. Update `Source:`.
   - `color-palette.md`: update the role table, add a History row (date, scope, previous values, reason).
   - Native: update the platform mapping (asset catalog, `colors.xml` or M3 seed, XAML resources, GTK CSS, Kirigami theme).
   - Components and screens marked `verified` go back to `built` until contrast and verification run again.
