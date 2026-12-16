# Cloudflare Kumo
Lesson: compact semantic product UI
Fit: application · Poor fit: marketing, editorial, playful consumer
Register: dense · Theme: both, via CSS `light-dark()`
Source: https://github.com/cloudflare/kumo ; `@cloudflare/kumo` 2.21.0 on npm, MIT (published) · Verified: 2026-12-16
Colour, light: canvas `oklch(98.75% 0 0)` · base and controls `#ffffff` · raised `oklch(98% 0 0)` · recessed `oklch(96% 0 0)` · ink `oklch(21% 0.006 285.885)` · subtle text `oklch(55.6% 0 0)` · line `oklch(14.5% 0 0 / 0.1)` · brand action `oklch(57.72% 0.2324 260)` · brand text Cloudflare orange `#f6821f` · danger `oklch(63.7% 0.237 25.331)` · success `oklch(59.6% 0.145 163.225)` · warning and link in the tokens file
Colour, dark: canvas `oklch(10% 0 0)` · base `oklch(17% 0 0)` · ink `oklch(97% 0 0)` · subtle `oklch(70.8% 0 0)` · line `oklch(32% 0 0)` · brand action `oklch(51.948% 0.2324 260)`
Type: inherits the host font; no brand face ships (observed in the package). Pick a neutral UI face by role.
Shape: Tailwind v4 scale, mostly `rounded-lg` (8px) and `rounded-md`, pills for badges and toggles (observed in compiled classes); compact control heights
Depth: tonal steps (recessed, base, raised) and 10% lines; shadows only on overlays
Motion: short state transitions; no decorative motion
Signature: semantic tokens only, never raw palette classes; built on Base UI with Phosphor icons; layer cards, command palette, meters
Do: semantic token names in every class · `light-dark()` instead of `dark:` variants · one icon set (Phosphor)
Don't: raw Tailwind colours · orange as an action colour · hand-built dark overrides
Slop overlap: Tailwind defaults look generic; the semantic layer is the lesson
Licensing: MIT.
