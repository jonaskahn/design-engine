# shadcn/ui
Lesson: copied components, semantic CSS variables
Fit: web application, dashboard, developer tools (React) · Poor fit: native apps, brand-led consumer sites, novelty
Register: quiet · Theme: both
Source: https://ui.shadcn.com/ ; repo `shadcn-ui/ui`, `apps/v4/registry/themes.ts`, MIT (published) · Verified: 2026-12-16
Colour, light (neutral theme, published): background `oklch(1 0 0)` · foreground `oklch(0.145 0 0)` · primary `oklch(0.205 0 0)` on `oklch(0.985 0 0)` · secondary, muted, accent `oklch(0.97 0 0)` · muted text `oklch(0.556 0 0)` · border and input `oklch(0.922 0 0)` · ring `oklch(0.708 0 0)` · destructive `oklch(0.577 0.245 27.325)`
Colour, dark (published): background `oklch(0.145 0 0)` · card `oklch(0.205 0 0)` · foreground `oklch(0.985 0 0)` · primary `oklch(0.922 0 0)` · muted `oklch(0.269 0 0)` · muted text `oklch(0.708 0 0)` · border `oklch(1 0 0 / 10%)` · destructive `oklch(0.704 0.191 22.216)`
Type: inherits the project font; the docs use Geist. Open fallback: a face picked by role (`direction/plan-check.md` → Next defaults).
Shape: one `--radius` of 0.625rem (10px); smaller and larger radii derive from it
Depth: 1px borders, light shadows on popovers only
Motion: short fades and zooms on overlays; respects reduced motion
Signature: a background and foreground pair per role; untinted greys; components copied into the project
Do: rebrand through the variables · keep every foreground pair · pick the base grey for the product
Don't: ship the neutral defaults · add a second radius system · colour with raw Tailwind classes
Slop overlap: untouched shadcn palettes are a tell (`rules/anti-slop.md` → Soft tells); trace it to a source
Licensing: MIT.
