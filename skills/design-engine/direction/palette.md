# Palette

Single source for color: settled from context, picked by the user, then locked. No fixed option list: options come from an existing design, research or the derivation below, fresh for this app.

## Existing

A palette found by `intake/request.md` locks as-is: exact values, with sources. Only untouched framework defaults: treat as unset, go to Build.

Uncertain: one question, detected roles shown, **Recommended** answer (usually "keep the detected palette" or the passing fix), when:
- estimated from a screenshot or image;
- two or more conflicting palettes in the code;
- brand colors found on the web, not supplied by the user;
- a locked pair fails contrast: keep the hue, propose the nearest passing value.

Native target with system colors as-is: locked as "platform default"; only the accent is open (app tint, M3 seed, WinUI accent, Adwaita or Breeze accent): Build and Show for it alone.

## Color jobs

Before any hue: what must people tell apart? The brief's Color jobs line answers with up to four jobs, and the number of colors follows from it.

1. **Action:** the one thing to press. Never the color of the text, or of a filled bar or menu. Alone as the only filled thing on the screen, it may be.
2. **States:** good, warning, wrong, info. Beside anything else they win.
3. **Kinds** people tell apart while they scan (leave types, tanks, file types): two to six, one color each, always with a second sign: a word, an icon or a shape (`UX-F2`). More than six: make groups. Kinds nobody compares stay gray.
4. **Place:** where the product's own color lives. First the content: the open item, the lead or the data; the menu only with a reason. The three bundles differ in it.

- One color, one job, on every screen. No two jobs share a color, but the place may take a pale step of the action's hue. A job nobody needs stays empty.
- Any hue is fine once it has a job. One without a job turns gray.
- Look at it in grayscale: kinds and states still read by their second sign, and one thing still leads.
- **Native:** kinds and states take the system's own colors, the accent is the action, its tint the place. A page that is read or sells: action and place are usually enough.

## Build

New design: each bundle carries one palette built here. First read the context: subject's world and brief stub, audience, market, platform, theme strategy, brand marks.

**Research** with web tools, only what the options need; reuse findings first.
1. Brand's own colors: official site, brand guide, press kit, app icon. Found: Existing, "found on the web".
2. **Same-logic products:** 3–5 real products with the same category, task and audience (a pantry app looks at food-tracking apps, not fintech). Note how each assigns roles: neutral temperature, action color placement, status, dark mode tuning.
3. **Category crowd:** competitors' dominant colors, so one option can stand apart on purpose.
4. Audience and market: locale color meanings, sector conventions that carry meaning (finance, health, safety).
5. A chosen reference: its official tokens.

**Options:** 2–3 standalone, or one per bundle; each a complete role set.
- **From the web** (1–2): one per same-logic product or reference, **adapted, not copied**: keep hue family and role logic, re-tune every value to this app's roles, the contrast floor and both themes. Never reproduce another brand's signature color by default. Name the source URL. A confirmed mirror palette is not re-derived.
- **Built-in** (1–2): from the subject's world. No web access: all 2–3 built-in, from different hue origins.
- **Stand-apart** (optional, counts toward the 2–3): set against the crowd, one line on what it differs from.
- **Keep current:** on a change, always last; not counted in the 2–3.

Options differ visibly in hue family, neutral temperature or contrast character; never two shades of one idea.

**Derivation** (every option):
- Hue from the subject's world or the source product's logic (materials, artifacts, signage, existing marks), never from habit.
- Roles, not swatches: `surface`, `surface-raised`, `on-surface`, `muted`, `border`, `primary` (action), `on-primary` (its label), `accent` (if different), `success`, `warning`, `error`, `info`, `focus`; `kind-1` to `kind-6`, only for kinds the brief names, each with a pale step when it fills a row or a bar.
- Say how much of the screen the color covers: a touch (buttons, selection), a part (one band or panel), or most of it. One amount for every screen, and never the same amount in all bundles.
- Build in OKLCH. Tint neutrals slightly toward the brand hue. States, kinds and the action stay distinct from each other, also for color-blind eyes: differ in lightness, not in hue alone.
- Contrast: text 4.5:1, large text and UI parts 3:1, or the higher target.
- Dark theme, when it ships: own neutral ramp, elevation by lighter tone, accent re-tuned; never a mechanical inversion.
- Check against the Color tells (`rules/anti-slop.md`) and the stub: never a rejected default or its next default; any other color tell needs a reason from the stub, or it changes.

## Show

Direction pick: bundle cards and sample pages carry the palette (`direction/pick.md` → Show and ask). Standalone (color the only open slot, `tune · color`, a mirror palette to confirm): `direction/palette-change.md` → Show.

## Lock

Picked means locked (`intake/request.md` → Lock); no later step re-picks a color, only Change does. Unattended: `rules/base.md` → Unattended; stop before the pilot.

With a DESIGN.md: `colors` (`-dark` suffix for dark) and the `## Colors` `Source:` line (`delivery/design-md.md`). Build Notes: research sources, options shown and the pick, contrast fixes.

## Change

Lazy: `direction/palette-change.md`, for `tune · color` (any color request on an existing design).
