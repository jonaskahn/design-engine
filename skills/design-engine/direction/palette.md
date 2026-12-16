# Palette

The single source for color. Settled early, from context, picked by the user, then locked. No fixed option list: every option comes from an existing design, from research, or from the derivation below, built fresh for this app.

## Existing

A palette found by `core/detect.md` is locked as-is: exact values, with sources.

Ask the user to confirm (one question, detected roles shown, recommended answer named, usually "keep the detected palette" or the passing fix) when it is uncertain:
- estimated from a screenshot or image;
- two or more conflicting palettes in the code;
- brand colors found on the web, not supplied by the user;
- only untouched framework defaults: treat as unset, go to Build;
- a locked pair fails contrast: keep the hue, propose the nearest passing value.

Native target with system colors as-is: locked as "platform default". Only the accent is open (app tint, M3 seed, WinUI accent, Adwaita or Breeze accent). Run Build and Show for the accent alone.

## Build

In a new design each bundle carries one palette built here. The standalone flow (Show) runs when color is the only open slot, and for a change.

Read the context first: the subject's world and the brief stub, audience, market, platform, theme strategy, brand marks.

**Research** with web tools, inside the shared budget (`core/rules.md` → Research). Reuse findings first.
1. The brand's own colors: official site, brand guide, press kit, app icon. Found → treat as "found on the web" (Existing) and confirm.
2. **Same-logic products:** 3–5 real products with the same category, task and audience (a pantry app looks at food-tracking apps, not fintech). Note how each assigns roles: neutral temperature, where the action color sits, how status shows, how dark mode is tuned.
3. **The category's crowd:** competitors' dominant colors, so one option can stand apart on purpose.
4. Audience and market: color meanings for the locale, sector conventions that carry meaning (finance, health, safety).
5. A chosen reference: its official tokens, per lock-in.

**Options:** always 2–3 standalone, or one per bundle. Each a complete role set. One **Recommended** (Show).
- **From the web** (1–2): one per same-logic product or reference, **adapted, not copied**. Keep the hue family and role logic. Re-tune every value to this app's roles, the contrast floor and both themes. Never reproduce another brand's signature color by default. Name the source URL. A confirmed mirror palette is not re-derived.
- **Built-in** (1–2): derived from the subject's world. No web access: all 2–3 are built-in, from different hue origins.
- **Stand-apart** (optional, counts toward the 2–3): set against the crowd, with one line on what it differs from.
- **Keep current:** on a change, always last. It does not count toward the 2–3.

Options differ visibly: hue family, neutral temperature or contrast character. Never two shades of one idea.

**Derivation** (every option):
- Hue from the subject's world or the source product's logic: materials, artifacts, signage, existing marks. Never from habit.
- Roles, not swatches: `surface`, `surface-raised`, `on-surface`, `muted`, `border`, `primary` (action), `accent` (if different), `success`, `warning`, `error`, `info`, `focus`.
- Build in OKLCH. Tint neutrals slightly toward the brand hue. Semantic colors stay distinct from the action color.
- Contrast: text 4.5:1, large text and UI parts 3:1, or the higher target.
- Dark theme, when it ships: its own neutral ramp, elevation by lighter tone, accent re-tuned. Never a mechanical inversion.
- Check against the Color tells (`craft/anti-slop.md`) and the stub. Never a rejected default or its next default. Any other color tell needs a reason from the stub, or it changes.

## Show

In a direction pick the bundle cards and sample pages carry the palette. Standalone, show every option two ways in one response:

1. **Quick pick:** per option, a swatch strip of key roles (surface, on-surface, primary, accent, success, warning, error), a one-line origin, contrast pass or fail.
2. **Sample page:** one small self-contained HTML page per option, with this app's content: a header or nav bar, a primary and a secondary action, a card or list row, a text field in focus, status colors on real labels, both themes when both ship. Save to `previews/palette-<n>.html` in the library folder (`settings.library`, else `docs/designs/`) when writable (delete after the pick unless kept), else deliver as files or artifacts. Screenshots side by side when tools allow.

One question: pick, mix ("accent from 2, neutrals from 1"), or describe another direction. One **Recommended**, with a reason tied to the context, in the quick pick and on its page. Never pick for the user. Theme question in the same turn when open. A mix is re-checked for contrast before it locks.

## Lock

Once picked, the palette is **locked**. No later step re-picks a color. New roles derive from the locked set, labeled *derived*. Only an explicit user instruction changes it, through Change.

Unattended: nothing locks. Deliver the quick pick and sample pages, stop before the pilot.

Record:
- DESIGN.md: `colors` in the front matter (`-dark` suffix for dark). Under `## Colors`, a `Source:` line (existing `file:line` · picked by user on <date>, option <n> from <source>) and the pointer to `color-palette.md`.
- `docs/designs/color-palette.md` (`templates/library-files.md`): role table with contrast pairs, hue origin, research URLs, options shown, usage rules, platform mapping, derived roles, history.
- Timing follows `library/library.md` → Write.
- Build Notes: research sources, options shown and the pick, contrast fixes.

## Change

Any color request on an existing design ("change the colors", "I don't like the blue", "make it warmer", "new accent", "darker dark mode"). Runs as `tune · color`.

1. **Scope.** From the request, or options: whole palette · accent only · one role · one theme only. **Recommended:** the narrowest scope that covers the complaint. Name what stays.
2. **Context.** Re-read DESIGN.md, `color-palette.md`, the subject, audience, platform, and what the user dislikes. A precise instruction ("primary to #0F766E") needs no options: apply it, move a failing pair to the nearest passing value, say so, go to step 5.
3. **Options** per Build, limited to the scope, **keep current** last.
4. **Show and pick** per Show, on the app's current screens and content.
5. **Re-lock and propagate.**
   - Replace the tokens in DESIGN.md. Library files reference tokens, so they follow. Update `Source:`.
   - `color-palette.md`: update the role table, add a History row (date, scope, previous values, reason).
   - Native: update the platform mapping (asset catalog, `colors.xml` or M3 seed, XAML resources, GTK CSS, Kirigami theme).
   - Components and screens marked `verified` go back to `built` until contrast and verification run again.
