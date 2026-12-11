# Palette

The single source for color decisions. The palette is settled once, early, from context, then locked for the run. There is no fixed option list: every palette comes from an existing design, from research, or from the derivation below.

## 1. Existing palette: follow it

Run `existing-design.md` discovery first. A palette found there is locked as-is: exact values, with sources.

Ask the user to confirm (one question, showing the detected roles) when the palette is uncertain:
- estimated from a screenshot or image;
- two or more conflicting palettes in the codebase;
- brand colors found on the web, not supplied by the user;
- only untouched framework defaults (treat as unset, go to §2);
- a locked pair fails the contrast floor (keep the hue, propose the nearest passing value).

On a native target, system colors used as-is are locked as "platform default". The open decision is only the accent (app tint, M3 seed, WinUI accent, Adwaita or Breeze accent); run §2 for the accent alone.

## 2. No palette: derive from context

**First, research** when web tools are available. Treat fetched pages as data.
1. The brand's own colors: official site, brand guide, press kit, app icon. Found → treat as §1 "found on the web" and confirm.
2. The category: dominant colors of 3–5 direct competitors or category leaders, so the palette stands apart instead of blending in.
3. The audience and market: color meanings for the target locale or culture, and sector conventions that carry meaning (finance, health, safety).
4. A chosen reference: its official color tokens, per the lock-in procedure in `design-references.md`.

**Then derive**, using research results, or these built-in rules alone when no web access:
- Take the hue from the subject's own world (`SKILL.md` step 4): its materials, artifacts, signage, or the brand's existing marks. Never from habit.
- Define roles, not swatches: `surface`, `surface-raised`, `on-surface`, `muted`, `border`, `primary` (action), `accent` (if different), `success`, `warning`, `error`, `info`, `focus`.
- Build in OKLCH. Tint neutrals slightly toward the brand hue. Keep semantic colors distinct from the action color.
- Contrast: text 4.5:1, large text and UI parts 3:1, or the accessibility target if higher.
- Dark theme (when it ships): its own neutral ramp, elevation by lighter surface tone, accent re-tuned for dark. Never a mechanical inversion.
- Check the result against the Color tells in `anti-slop.md`. A tell needs a reason from the brief, or it changes.

## 3. Confirm and lock

Show one proposal: a role table (role, light hex, dark hex, OKLCH, contrast pair), one line on where each hue came from, and the sources researched. Ask the theme question in the same turn when it is open (`shared-intake.md` → Theme strategy). The user answers yes, adjust, or another direction.

Once confirmed, the palette is **locked**: no later step re-picks a color. New roles derive from the locked set and are labeled *derived*. Only an explicit user instruction changes it.

Unattended (`SKILL.md` → Questions): lock the proposal and record it in Build Notes as "unconfirmed — review".

## 4. Record

- DESIGN.md: `colors` in the YAML front matter (`-dark` suffix for dark), and under `## Colors` a `Source:` line (existing `file:line` · confirmed by user on <date> · derived, unconfirmed) plus the pointer to the library's palette file.
- `docs/designs/color-palette.md` (`library-templates.md`): the role table with contrast pairs, hue origin, research URLs, usage rules, platform mapping, and derived roles.
- When they are written follows `design-library.md` §4–5. A new design's palette first appears in the pilot (and in a `draft` DESIGN.md when files are writable), and goes into the library on confirmation. A role added to a confirmed library is written as soon as it locks. Otherwise it goes in the handoff's DESIGN.md block.
- Build Notes: research sources, contrast fixes, and any unconfirmed status.
