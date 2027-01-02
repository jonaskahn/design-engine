# Web motion

Read with `elements/motion.md` whenever a web result moves. Lazy part of `platforms/web/basics.md`.

Rungs: `elements/motion.md` → Stance: native first. Rung 1 APIs: same-document `document.startViewTransition()`, cross-document `@view-transition { navigation: auto; }`, forwards and backwards types via `:active-view-transition-type()` (Baseline 2026), `view-transition-name: match-element` for lists; `<dialog>` and `popover` entry and exit with `@starting-style` + `transition-behavior: allow-discrete`; `<details>` via `::details-content`. A framework's own is rung 1 too: React `<ViewTransition>`, Vue `<Transition>`, Svelte `transition:`, Angular `animate.enter`. None follows reduced motion by itself; CSS never reaches Svelte's. Rung 2: the reference's tokens (Material, Fluent, Carbon, Polaris); none: these defaults (Material's standard easing family).

Durations are `MOTION.web` (`rules/numbers.md`); the block below is filled from it. `xs`–`lg` stay inside `MOTION.timing` for the surface. `xl` is page-level spatial motion, full-screen only, never past `MOTION.fullScreen`.

```css
:root {
  --motion-duration-xs: 100ms; /* press, hover color */
  --motion-duration-sm: 150ms; /* menus, tooltips, small enters */
  --motion-duration-md: 200ms; /* expand, toasts, crossfades */
  --motion-duration-lg: 300ms; /* panels, sheets, view transitions */
  --motion-duration-xl: 400ms; /* page-level spatial, full-screen only */
  --motion-ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --motion-ease-enter: cubic-bezier(0, 0, 0, 1);
  --motion-ease-exit: cubic-bezier(0.3, 0, 1, 1);
}
@media (prefers-reduced-motion: no-preference) { /* author spatial motion here */ }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*) { animation-name: none; } /* no travel; old/new still crossfade */
}
```

- View transitions for continuity (list → detail, thumbnail → closeup, step → step), never page-load decoration.
- Scroll animation driven by the subject (a chart building its story, pinned media changing), never every heading.
- Content visible at rest. Scroll-driven effects only add motion, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Nothing needs JS or a timeline to reach `opacity: 1`.
- Springs via `linear()` only, on spatial properties, for brands that use them; overshoot limits: `elements/motion.md` → Eye comfort.
- Hover: color, background or elevation only, within `MOTION.web.hover`.
- Test: DevTools › Rendering › emulate `prefers-reduced-motion`; Animations panel at 10%.
