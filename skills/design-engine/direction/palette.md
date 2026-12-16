# Palette

The single source for color: settled early from context, picked by the user, then locked. No fixed option list: every option comes from an existing design, research or the derivation below, built fresh for this app.

## Existing

A palette found by `core/ask.md` is locked as-is: exact values, with sources.

When it is uncertain, ask one question (detected roles shown, recommended answer named, usually "keep the detected palette" or the passing fix):
- estimated from a screenshot or image;
- two or more conflicting palettes in the code;
- brand colors found on the web, not supplied by the user;
- only untouched framework defaults: treat as unset, go to Build;
- a locked pair fails contrast: keep the hue, propose the nearest passing value.

Native target with system colors as-is: locked as "platform default". Only the accent is open (app tint, M3 seed, WinUI accent, Adwaita or Breeze accent); run Build and Show for it alone.

## Build

In a new design each bundle carries one palette built here. The standalone flow (Show) runs when color is the only open slot, and for a change.

Read the context first: subject's world and brief stub, audience, market, platform, theme strategy, brand marks.

**Research** with web tools, inside the shared budget (`core/research.md` → Budget); reuse findings first.
1. The brand's own colors: official site, brand guide, press kit, app icon. Found: treat as "found on the web" (Existing) and confirm.
2. **Same-logic products:** 3–5 real products with the same category, task and audience (a pantry app looks at food-tracking apps, not fintech). Note how each assigns roles: neutral temperature, where the action color sits, how status shows, how dark mode is tuned.
3. **The category's crowd:** competitors' dominant colors, so one option can stand apart on purpose.
4. Audience and market: locale color meanings, sector conventions that carry meaning (finance, health, safety).
5. A chosen reference: its official tokens, per lock-in.

**Options:** 2–3 standalone, or one per bundle; each a complete role set, one **Recommended**.
- **From the web** (1–2): one per same-logic product or reference, **adapted, not copied**. Keep the hue family and role logic; re-tune every value to this app's roles, the contrast floor and both themes. Never reproduce another brand's signature color by default. Name the source URL. A confirmed mirror palette is not re-derived.
- **Built-in** (1–2): from the subject's world. No web access: all 2–3 built-in, from different hue origins.
- **Stand-apart** (optional, counts toward the 2–3): set against the crowd, with one line on what it differs from.
- **Keep current:** on a change, always last; not counted in the 2–3.

Options differ visibly in hue family, neutral temperature or contrast character. Never two shades of one idea.

**Derivation** (every option):
- Hue from the subject's world or the source product's logic (materials, artifacts, signage, existing marks), never from habit.
- Roles, not swatches: `surface`, `surface-raised`, `on-surface`, `muted`, `border`, `primary` (action), `accent` (if different), `success`, `warning`, `error`, `info`, `focus`.
- Build in OKLCH. Tint neutrals slightly toward the brand hue. Semantic colors stay distinct from the action color.
- Contrast: text 4.5:1, large text and UI parts 3:1, or the higher target.
- Dark theme, when it ships: own neutral ramp, elevation by lighter tone, accent re-tuned; never a mechanical inversion.
- Check against the Color tells (`craft/anti-slop.md`) and the stub. Never a rejected default or its next default. Any other color tell needs a reason from the stub, or it changes.

## Show

In a direction pick the bundle cards and sample pages carry the palette. Standalone, show every option two ways in one response:

1. **Quick pick:** per option, a swatch strip of key roles (surface, on-surface, primary, accent, success, warning, error), a one-line origin, contrast pass or fail.
2. **Sample page:** one small self-contained HTML page per option, with this app's content: header or nav bar, primary and secondary action, card or list row, focused text field, status colors on real labels, both themes when both ship. Save and deliver as `direction/direction.md` → Show and ask step 2, at `previews/palette-<n>.html`.

One question: pick, mix ("accent from 2, neutrals from 1"), or describe another direction. One **Recommended**, with a reason tied to the context, in the quick pick and on its page. Never pick for the user. Theme question in the same turn when open. Re-check a mix for contrast before it locks.

## Lock

Once picked, the palette is **locked**; no later step re-picks a color. New roles derive from the locked set, labeled *derived*. Only an explicit user instruction changes it, through Change.

Unattended: nothing locks. Deliver the quick pick and sample pages, stop before the pilot.

Record:
- DESIGN.md: `colors` in the front matter (`-dark` suffix for dark). Under `## Colors`, a `Source:` line (existing `file:line` · picked by user on <date>, option <n> from <source>) and the pointer to `color-palette.md`.
- `docs/designs/color-palette.md` (`templates/library-files.md`): role table with contrast pairs, hue origin, research URLs, options shown, usage rules, platform mapping, derived roles, history.
- Timing: `library/library.md` → Write.
- Build Notes: research sources, options shown and the pick, contrast fixes.

## Change

Any color request on an existing design ("change the colors", "I don't like the blue", "make it warmer", "new accent", "darker dark mode") runs as `tune · color`.

1. **Scope.** From the request, or options: whole palette · accent only · one role · one theme only. **Recommended:** the narrowest scope that covers the complaint. Name what stays.
2. **Context.** Re-read DESIGN.md, `color-palette.md`, the subject, audience, platform, and what the user dislikes. A precise instruction ("primary to #0F766E") needs no options: apply it, move a failing pair to the nearest passing value, say so, go to step 5.
3. **Options** per Build, limited to the scope, **keep current** last.
4. **Show and pick** per Show, on the app's current screens and content.
5. **Re-lock and propagate.**
   - Replace the tokens in DESIGN.md; library files reference tokens, so they follow. Update `Source:`.
   - `color-palette.md`: update the role table, add a History row (date, scope, previous values, reason).
   - Native: update the platform mapping (asset catalog, `colors.xml` or M3 seed, XAML resources, GTK CSS, Kirigami theme).
   - Components and screens marked `verified` go back to `built` until contrast and verification run again.
