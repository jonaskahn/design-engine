# Motion and Transitions

Verified as of: 2026-12-11 · The single source for motion in this skill. Platform profiles name only their motion APIs and point here.
Official sources: https://developer.apple.com/design/human-interface-guidelines/motion · https://developer.apple.com/videos/play/wwdc2023/10158/ (Animate with springs) · https://m3.material.io/styles/motion/overview · https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md · https://learn.microsoft.com/windows/apps/design/motion/ · https://fluent2.microsoft.design/motion · https://gnome.pages.gitlab.gnome.org/libadwaita/doc/1-latest/ · https://api.kde.org/kirigami-platform-units.html · https://developer.mozilla.org/docs/Web/API/View_Transition_API · https://www.w3.org/TR/WCAG22/#seizures-and-physical-reactions

Read whenever the result moves: a build, a fix to an interactive part, a mirror that captured motion, or a request about animation or transitions.

## Stance: native first, then fit the screen

Motion is suggested per screen, never applied as one fixed style. Go down this ladder and stop at the first rung that does the job:

1. **Inherit.** Use the system navigation, containers, and controls. They bring the platform's own transitions, gestures, interruption, and reduced-motion handling for free. Never re-implement or override them to look "smoother".
2. **Tune.** When something custom must move, drive it with the platform's motion tokens (its springs, durations, curves) so it feels like the OS it runs on.
3. **Compose.** Custom choreography only for a product-specific moment, built from rung-2 tokens and justified in Build Notes. Count signatures per `creativity.md` §1: Safe and Distinct can spend their single signature on motion; Bold pairs one visual signature with one motion moment (`anti-slop.md` → The design brief).

The web has no OS motion. There, rung 1 is browser-native behavior (view transitions, `<dialog>`, `popover`, `<details>`), and rung 2 is the chosen reference's motion tokens, else the web defaults below.

A locked design's motion (durations and easings found in code) outranks this file, the same as any locked token.

## 1. Read the screen

Before suggesting motion for a screen, classify it on three inputs. The answer is a **motion profile** that you state, not a question you ask.

- **Task mode:** operating (tables, tools, forms, settings) · reading (articles, docs, chat history) · browsing (feeds, galleries, catalogs) · immersive (media, games, creative canvas) · moment (onboarding, first run, success, empty state).
- **Repetition:** seen a few times, or hundreds of times a day. Every repeat costs the user the animation's duration again, so repetition shrinks motion.
- **Surface and input:** phone touch · tablet · desktop pointer and keyboard · large display. Pointer and keyboard users expect faster responses; large surfaces need shorter travel, not longer.

| task mode | level | what may move | spring / curve character | never |
|---|---|---|---|---|
| operating | 1 — feedback | press, toggle, selection, row insert/remove, panel open | standard (no overshoot), fast tokens | staggered rows, hover lifts, overshoot, motion on live-data ticks |
| reading | 1 — feedback | navigation in and out of the text; nothing inside it | standard, default tokens | animating text being read, parallax, scroll-linked effects on prose |
| browsing | 2 — orientation | element → detail continuity, filter reflow, image load fade | standard; expressive only on brand-led consumer apps | a transform on every hover, reveal-on-scroll for every tile |
| immersive | 2–3 | the content itself, gesture-driven chrome | the medium's own feel; springs on gestures | chrome motion that competes with the content |
| moment | 3 — expressive | the one thing the moment is about (the completed item, the new space) | expressive allowed, once | confetti or loops that block the next action, motion repeated on each visit |

Page types map onto task modes: a marketing or landing page is browsing, with its hero or conversion confirmation as the moment; a dashboard or settings screen is operating; docs and articles are reading.

Bold raises browsing to a ceiling of 3 for a signature moment, not for repeated interactions. Operating and reading stay at 1. Levels set how much may move, not who authors it. Level 3 still uses rung-1 and rung-2 motion; rung-3 custom choreography stays one signature moment per product.

Level 0 (none) is right when the user or brand asked for it, or for kiosk and accessibility-first products. Brand character moves a screen one level up or down at most. A dense screen inside a playful brand stays at level 1.

The intake's Motion options are override vocabulary on top of this (see `shared-intake.md`).

## 2. Pick the transition by relationship

Choose the pattern from how the two states relate, never from taste. Use the native column for each target; "—" means there is no native pattern, so fall back to a crossfade or to no animation.

| relationship | pattern | Apple (iOS / macOS) | Android | Windows | GNOME | KDE | Web |
|---|---|---|---|---|---|---|---|
| hierarchy (list → detail, drill in/out) | push / pop following the hierarchy | `NavigationStack` push with swipe-back; macOS split views swap content in place | Navigation (Navigation3) transitions + predictive back; shared axis X | `DrillInNavigationTransitionInfo` | `AdwNavigationView` (swipe-back) | `pageStack` column push / swipe | view transition with `forwards` / `backwards` types |
| object persists (card, thumbnail, FAB → its detail) | container transform / shared element | `.navigationTransition(.zoom(sourceID:in:))` + `matchedTransitionSource` (iOS 18+); `matchedGeometryEffect` | `SharedTransitionLayout` + `sharedElement()`; `MaterialContainerTransform` (Views) | `ConnectedAnimationService` | — | — | matching `view-transition-name` on both states |
| peers (tabs, top-level nav items) | none or fade through | tab switches do not animate content | fade through | `EntranceNavigationTransitionInfo` (page refresh) | `AdwViewStack` (crossfade only with `enable-transitions`) | instant | none, or a crossfade ≤ 150 ms |
| sequence (steps, pages, months) | shared axis following direction | paged `TabView` | shared axis X | `SlideNavigationTransitionInfo` FromLeft / FromRight | `AdwCarousel` | `SwipeView` | view transition types; mirrored in RTL |
| temporary task | the system modal | `.sheet` (detents) / `.alert`; macOS sheets on the window | `ModalBottomSheet` / dialogs | `ContentDialog` | `AdwDialog` (bottom sheet when narrow) | `Kirigami.Dialog` | `<dialog>.showModal()` with `@starting-style` |
| anchored transient (menu, popover, tooltip) | grow from the anchor + fade | `Menu`, `.popover` | `DropdownMenu`, tooltips | `MenuFlyout`, `TeachingTip` | `GtkPopover` | `Menu` | `popover` + anchor positioning; scale 0.96 → 1 from the anchor side |
| in-place change (toggle, expand, select, filter) | morph the element; animate size, crossfade content | implicit SwiftUI animation; glass morph via `glassEffectID` | `animateContentSize`, `AnimatedContent`, shape morph | implicit / theme transitions (`RepositionThemeTransition`) | `AdwTimedAnimation` | `Behavior on` with Units durations | CSS transition; `interpolate-size` (Chromium) or a grid-rows trick for height |
| list change (insert, remove, reorder) | items move to their new place | `List` / `ForEach` diffing | `Modifier.animateItem()` | `AddDeleteThemeTransition` | `GtkListView` model changes | `ListView` `add` / `remove` transitions | FLIP or view transitions per item |
| content arrival (loading → loaded) | crossfade at final size | `.redacted` placeholder → content | placeholder → content crossfade | `ProgressRing` → content | `AdwSpinner` → content | `BusyIndicator` → content | skeleton → content crossfade, no layout shift |
| gesture (drag, swipe, sheet pull, pinch) | track 1:1, release into a spring with the finger's velocity | system gestures; `Spring` with initial velocity | `AnchoredDraggable`, predictive back | manipulation + Composition springs | `AdwSwipeTracker` + `AdwSpringAnimation` | `DragHandler` + `SpringAnimation` | Pointer Events + Web Animations; keep it interruptible |
| feedback (press, success, error) | instant state change, optional haptic | button styles, `sensoryFeedback`, SF Symbols `symbolEffect` | ripple / state layer, shape squaring on press | built-in pressed states | built-in | built-in | `:active` within 100 ms; never delay the action |

Values that change in place, such as counts and prices, use a content transition (`contentTransition(.numericText())` on Apple, `AnimatedContent` on Compose, a short crossfade elsewhere). Never count up from zero.

## 3. Eye comfort

The rules below protect people who look at the screen all day and people who are sensitive to motion.

- **Small area, short distance.** Motion over large areas is the vestibular trigger. For in-page changes, prefer opacity plus a translate of about 4–16 px over full-surface slides. Large travel is reserved for real navigation, and the system already handles it.
- **One focus at a time.** Only the element the user acted on, or the one that needs their attention, should move. Nothing loops in peripheral vision. A spinner sits where the content will appear, never in a corner.
- **No flashes, no luminance jumps.** No more than three flashes in any second (WCAG 2.3.1). In dark themes, never fade through a bright surface. Crossfades between a light and a dark surface pass through the darker one, and skeletons pulse gently instead of sweeping a bright sheen.
- **The scroll belongs to the user.** No scroll-jacking, smooth-scroll libraries that change the wheel's feel, parallax, zoom-on-scroll, or spinning content.
- **Leave reading alone.** Text someone is reading never moves or re-flows. No typewriter headings. AI responses stream in whole words or lines with the scroll position anchored, and the view never jumps to the bottom while the user is reading higher up.
- **Auto-motion can be stopped.** Anything that moves on its own for more than 5 seconds gets pause, stop, or hide controls (WCAG 2.2.2). Prefer not to autoplay at all.
- **Bounded timing.** UI motion runs about 100–400 ms on phones and 80–300 ms on desktop. Only full-screen spatial transitions go up to about 500 ms. Exits run about 20–30% faster than entries.
- **Overshoot is narrow.** Overshoot belongs only on spatial properties (position, size, shape), on small elements, at level 3 or on an expressive brand. Opacity, color, blur, and large surfaces never overshoot.
- **Don't animate blur.** Animating blur on large areas smears and drops frames. Platform materials (Liquid Glass, Mica, Acrylic) animate themselves.

### Reduced motion: replace, don't just delete

When the platform's reduce-motion or animations-off setting is on:

- spatial moves (push, slide, zoom, shared element, parallax) become a crossfade or an instant change;
- state feedback stays: color, icon, and text changes are still shown, only without travel;
- progress indicators keep running, because they carry information;
- springs and gestures still track the finger, and the release settles without overshoot;
- auto-advancing and decorative loops stop.

Use the platform's switch (below) or the framework's binding to it. Never make reduced motion an in-app setting only.

## 4. Elegance

- **Motion explains.** Every animation answers one question: where did this come from, where did it go, or what changed. If it answers none, remove it.
- **One vocabulary.** The same action gets the same motion everywhere. A product needs about five patterns, not one per screen.
- **Continuity.** When the same object persists across two states, keep its identity through a shared element. When it doesn't, don't fake a connection.
- **Physics where hands are.** Anything the user can touch, drag, or interrupt uses springs and can be retargeted mid-flight. Time-based curves are fine for system-triggered fades. Never queue animations, and never block input during a non-modal transition.
- **Direction from cause.** Enter from the anchor, the tapped item, or the edge the gesture came from. Decelerate on the way in and accelerate on the way out.
- **Choreography.** The acted-on element leads, and the rest follows within about one beat (≈ 50 ms). Stagger rarely: at most the first ~5 items, ≤ 30 ms apart, ≤ 200 ms in total.
- **Cheap to render.** On the web, animate only `transform` and `opacity` (and `filter` on small elements), and keep layout shift at zero. On native platforms, avoid effects that force offscreen rendering every frame. Hold 60 fps, or 120 fps where the display offers it.
- **Icons move only as feedback** for the action that touched them, never at rest or on every hover (`iconography.md` §6).
- **Grounded signature.** The single signature moment, if any, comes from the subject's own world named in the grounding step: how its objects actually move, settle, or stack.

## 5. Native motion map

What to inherit, which tokens to tune with, the user's switch, and how to test. API names are current as of the date above. Values marked *(third-party)* come from libraries, not the vendor, so read them from the API instead of hard-coding them.

**iOS / iPadOS.** Inherit `NavigationStack` push and swipe-back, sheets with detents, tab bar minimize on scroll, Liquid Glass morphing (`glassEffectID` inside a `GlassEffectContainer`), context-menu previews, SF Symbols `symbolEffect` (bounce, pulse, wiggle, breathe, rotate, and draw in SF Symbols 7), and `sensoryFeedback` for haptics paired with state changes. Tune with SwiftUI springs: `.smooth` (no bounce, the default for UI), `.snappy` (small bounce, quick controls), and `.bouncy` (level-3 moments only), or `Spring(duration:bounce:)`. `withAnimation` without an argument has been a spring since iOS 17. UIKit uses the spring form of `UIView.animate(…bounce:)`. Switch: `@Environment(\.accessibilityReduceMotion)`, `UIAccessibility.isReduceMotionEnabled`, and `prefersCrossFadeTransitions`. Test with Simulator › Debug › Slow Animations and with Reduce Motion on. The zoom transition has open interactive swipe-back glitches on iOS 26 (Apple forums, FB21078443), so test the back gesture on a device.

**Android (M3 Expressive).** Inherit Navigation transitions, predictive back (system back-to-home and cross-activity animations, plus in-app through Navigation or `PredictiveBackHandler`), and Material components, which read the theme's `MotionScheme`. Also inherit `AnimatedContent`, `animateContentSize`, `Modifier.animateItem()`, and shared elements (`SharedTransitionLayout`; check its stability for your Compose version). Tune with `MaterialTheme.motionScheme.{fast|default|slow}{Spatial|Effects}Spec()` rather than raw specs. Standard springs (MDC Android, damping / stiffness): spatial 0.9 / 1400 · 700 · 300 (fast · default · slow) and effects 1.0 / 3800 · 1600 · 800. Expressive spatial springs have lower damping and overshoot *(third-party: fast ≈ 0.6 / 800, default ≈ 0.8 / 380)*. Use spatial springs for position, size, and shape, and effects springs for color and opacity. Views transitions follow the four Material patterns: container transform, shared axis, fade through, fade. Switch: "Remove animations" sets the animator duration scale to 0 and Compose animations jump to their end. Custom loops and Lottie must check `Settings.Global.ANIMATOR_DURATION_SCALE`. Test with Developer options › Animator duration scale at 5× and off.

**macOS.** Mac motion is quieter than iOS. Inherit window open, close, full screen, and tiling, sheets, popovers, toolbar and sidebar collapse, list selection, and glass morphing. Content in split views changes in place or crossfades and never pushes. Tune with SwiftUI `.smooth`, or AppKit `NSAnimationContext.runAnimationGroup` with `allowsImplicitAnimation`, staying in the desktop band (about 150–250 ms). Switch: `NSWorkspace.shared.accessibilityDisplayShouldReduceMotion`. Test with System Settings › Accessibility › Display › Reduce motion.

**Windows (WinUI 3 / Fluent 2).** Inherit `Frame` navigation, which uses `NavigationThemeTransition` with page refresh by default. Pass `DrillInNavigationTransitionInfo` for hierarchy, `SlideNavigationTransitionInfo` for peers in a sequence, and `SuppressNavigationTransitionInfo` when a `ConnectedAnimation` takes over. Theme transitions (`EntranceThemeTransition`, `RepositionThemeTransition`, `AddDeleteThemeTransition`, `ContentThemeTransition`) and control animations come built in. Tune with `ControlFasterAnimationDuration` 83 ms · `ControlFastAnimationDuration` 167 ms · `ControlNormalAnimationDuration` 250 ms, entering on `cubic-bezier(0, 0, 0, 1)` and exiting on `cubic-bezier(1, 0, 1, 1)`. Fluent web content (Fluent UI React v9 / Web Components) uses `durationUltraFast` … `durationUltraSlow` (50–500 ms) and curves such as `curveDecelerateMax` `cubic-bezier(0.1, 0.9, 0.2, 1)`, `curveDecelerateMid` `(0, 0, 0, 1)`, and `curveAccelerateMid` `(1, 0, 1, 1)`. Switch: Settings › Accessibility › Visual effects › Animation effects (`UISettings.AnimationsEnabled`). XAML theme transitions honor it, but custom Composition animations must check it themselves.

**GNOME (libadwaita).** Inherit `AdwNavigationView` push and pop with swipe, `AdwNavigationSplitView` collapse, `AdwDialog` (a bottom sheet when narrow), `AdwToast`, `AdwTabOverview`, `AdwCarousel`, and `AdwBottomSheet`. Tune with `AdwTimedAnimation` (duration plus an `AdwEasing` such as `ADW_EASE_OUT_CUBIC`) for system-triggered changes, and `AdwSpringAnimation` with `AdwSpringParams` (damping ratio, mass, stiffness; set `clamp` to forbid overshoot) for gestures. Switch: Settings › Accessibility › Reduce Animation (`gtk-enable-animations`). Adwaita animations skip themselves, and libadwaita 1.9 widgets honor the reduced-motion preference. Test with the switch on and with GTK Inspector.

**KDE (Kirigami).** Inherit `pageStack` column push and swipe on narrow windows, drawers, `Kirigami.Dialog`, and QQC2 controls under Breeze. Tune only with `Kirigami.Units.veryShortDuration` / `shortDuration` / `longDuration` / `veryLongDuration` in `Behavior` and `NumberAnimation`. They follow the user's animation-speed setting, so never hard-code milliseconds. `humanMoment` is a waiting time, not an animation duration. Switch: System Settings › Animation speed (Instant turns motion off). Test at both ends of the slider.

**Web.** Inherit view transitions: same-document `startViewTransition()` and cross-document `@view-transition { navigation: auto; }`, with types (`:active-view-transition-type()`, Baseline 2026) for forwards and backwards, and `view-transition-name: match-element` for lists. Entry and exit for `<dialog>` and `popover` use `@starting-style` plus `transition-behavior: allow-discrete`, and `<details>` uses `::details-content`. Tune with the chosen reference's tokens (Material, Fluent, Carbon productive or expressive, Polaris). With no reference, use these neutral defaults, borrowed from Material's standard easing family:

```css
:root {
  --motion-duration-xs: 100ms;  /* press, hover color */
  --motion-duration-sm: 150ms;  /* menus, tooltips, small enters */
  --motion-duration-md: 200ms;  /* expand, toasts, crossfades */
  --motion-duration-lg: 300ms;  /* panels, sheets, view transitions */
  --motion-duration-xl: 400ms;  /* page-level spatial, rare */
  --motion-ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --motion-ease-enter: cubic-bezier(0, 0, 0, 1);
  --motion-ease-exit: cubic-bezier(0.3, 0, 1, 1);
}
@media (prefers-reduced-motion: no-preference) { /* author spatial motion here */ }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*) { animation-name: none; } /* no travel; old/new still crossfade */
}
```

Spring feel through `linear()` is only for spatial properties on brands that use springs. Hover motion on the web is limited to color, background, or elevation changes within 100–150 ms. Test with DevTools › Rendering › emulate `prefers-reduced-motion`, and slow animations to 10% in the Animations panel.

## 6. Cross-platform

The brand shares the motion *character* (calm or lively, which level each screen type gets) and the signature moment. Transitions and tokens belong to each platform layer (see `platforms/cross-platform.md`).

- **Flutter:** platform-adaptive page transitions (`CupertinoPageRoute` on Apple; `PageTransitionsTheme` with the predictive-back builder on Android). One custom route animation on every platform is the motion version of a custom shell.
- **React Native:** a native stack (react-native-screens) gives native push, sheets, and back gestures. A JS-drawn stack only imitates them.
- **Compose Multiplatform / MAUI / Avalonia:** take each platform's transition style where the framework allows it, and say in Build Notes where it can't.
- **Electron / Tauri:** OS window animations stay untouched; the content follows the web rules.

## 7. The Motion Map (handoff)

For each screen in scope, state its profile in one line, then a short table. In `tune` mode, cover only the moments the part touches.

Each row is a microinteraction (Saffer): a **trigger** (what starts it), a **rule** (what it changes; carried by the pattern column), and **feedback** (what the user sees, hears, or feels that tells them it worked). A row with no visible feedback is incomplete. Feedback timing follows `ux-principles.md` P8: under 0.1 s for the acknowledgement, a pending state by 1 s.

```text
Orders table — operating · high repetition · desktop pointer → level 1, standard, fast tokens

| moment            | trigger        | pattern                 | source  | token / API                          | reduced motion   |
| open order        | row click      | detail swaps in place   | inherit | split-view selection, 150 ms fade    | instant swap     |
| status change     | server update  | cell tint fades, 1.5 s  | tune    | effects default / ease-standard      | tint, no fade    |
| bulk delete       | confirm        | rows collapse in place  | tune    | spatial fast / animateItem           | rows disappear   |
```

The Motion Map goes in the Final Prompt's *Interaction and motion* item and, in the project's library, into each screen file's `## Motion Map` section. The motion tokens go in DESIGN.md's `## Motion` section, and the product's vocabulary, screen profiles, and signature moment go in `docs/designs/motion.md` (see `design-md-template.md` and `library-templates.md`). When `tokens.json` is exported, motion tokens use DTCG 2025.10's `duration` and `cubicBezier` types (springs as a documented group, since DTCG has no spring type).

Motion slop lives in `anti-slop.md` → Motion, and motion checks live in `component-checklist.md` and `verification.md`.
