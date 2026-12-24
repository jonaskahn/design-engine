# Motion

Contents: Stance: native first · Read the screen · Pick by relationship · Eye comfort · Elegance · Motion Map

Single source for motion rules. Native APIs, tokens and switches: each profile's `Motion`. Read whenever the result moves: a build, a fix to an interactive part, a mirror of captured motion, an animation request.

Verified as of: 2026-12-11. Sources: https://developer.apple.com/design/human-interface-guidelines/motion · https://m3.material.io/styles/motion/overview · https://learn.microsoft.com/windows/apps/design/motion/ · https://developer.mozilla.org/docs/Web/API/View_Transition_API · https://www.w3.org/TR/WCAG22/#seizures-and-physical-reactions

## Stance: native first

Suggest per screen, never one fixed style. Stop at the first rung that does the job:

1. **Inherit.** System navigation, containers and controls bring the platform's transitions, gestures, interruption and reduced-motion handling free. Never re-implement or override them to look "smoother".
2. **Tune.** Something custom must move: drive it with the platform's motion tokens.
3. **Compose.** Custom choreography only for one product-specific moment, built from rung-2 tokens, justified in Build Notes. Safe and Distinct may spend their one signature on motion. Bold pairs one visual signature with one motion moment.

Web has no OS motion: rung 1 is browser-native behavior (view transitions, `<dialog>`, `popover`, `<details>`); rung 2 is the reference's tokens, else `platforms/web/motion.md`.

A locked design's motion (durations and easings in code) outranks this file. Numbers: scanner table `MOTION` (`node <skill-dir>/scripts/slop-scan.mjs --tables`). Standards keep their own (flashes, auto-motion).

## Read the screen

State each screen's **motion profile** with its level. The level is a starting point: `intake/request.md` → Levels says when to pick another and when to ask.

- **Task mode:** operating (tables, tools, forms, settings) · reading (articles, docs, chat history) · browsing (feeds, galleries, catalogs) · immersive (media, games, canvas) · moment (onboarding, first run, success, empty state).
- **Repetition:** a few times, or hundreds a day. Each repeat costs the duration again, so repetition shrinks motion.
- **Surface and input:** phone touch · tablet · desktop pointer and keyboard · large display. Pointer users expect faster responses. Large surfaces need shorter travel.

| task mode | starting level | what may move | character | usually left out |
|---|---|---|---|---|
| operating | 1 — feedback | press, toggle, selection, row insert/remove, panel open | standard, no overshoot, fast tokens | staggered rows, hover lifts, overshoot, motion on live-data ticks |
| reading | 1 — feedback | navigation in and out; nothing inside text | standard, default tokens | animated text, parallax, scroll-linked effects on prose |
| browsing | 2 — orientation | element → detail continuity, filter reflow, image fade-in | standard; expressive only on brand-led consumer apps | transform on every hover, reveal-on-scroll for every tile |
| immersive | 2–3 | content itself, gesture-driven chrome | the medium's feel; springs on gestures | chrome motion competing with content |
| moment | 3 — expressive | the one thing the moment is about | expressive allowed, once | confetti or loops blocking next action; replay on every visit |

- Page types: marketing page = browsing, its hero or conversion confirmation = moment; dashboard or settings = operating; docs and articles = reading.
- **What moves the level.** Down: used all day, dense or live data, fast keyboard work, long reading. Up: seen once, a brand that lives on motion, a result worth a moment. Every repeat costs its time again, so an operating or reading screen above 1 needs a reason the user would agree with, said in the profile line.
- **Bold** usually lifts browsing to 3 for the signature moment, and leaves operating and reading at 1. This line is the one home of what Bold does to motion.
- Levels set how much may move, not who authors it. Level 3 still uses rungs 1 and 2. Rung-3 choreography stays one moment per product.
- Level 0 when the user or brand asks, or for kiosk and accessibility-first products.
- Brand character usually moves a screen by one level. A dense screen in a playful brand usually stays at 1.
- Whatever the level: Eye comfort's safety lines hold (flashes, scroll, text being read, pause and stop, reduced motion).

## Pick by relationship

Pick the pattern from how two states relate, never from taste. Native APIs: profile's Motion. No native pattern: crossfade or nothing.

| relationship | pattern | web |
|---|---|---|
| hierarchy (list → detail, drill in/out) | push / pop following hierarchy | view transition with `forwards` / `backwards` types |
| object persists (card, thumbnail, FAB → its detail) | container transform / shared element | matching `view-transition-name` on both states |
| peers (tabs, top-level nav) | none, or fade through | none, or short crossfade (`MOTION.peerFade`) |
| sequence (steps, pages, months) | shared axis following direction | view transition types, mirrored in RTL |
| temporary task | system modal | `<dialog>.showModal()` with `@starting-style` |
| anchored transient (menu, popover, tooltip) | grow from anchor + fade | `popover` + anchor positioning; slight scale-up (`MOTION.popoverScale` → 1) from anchor side |
| in-place change (toggle, expand, select, filter) | morph element; animate size, crossfade content | CSS transition; `interpolate-size` (Chromium) or grid-rows for height |
| list change (insert, remove, reorder) | items move to their new place | FLIP or per-item view transitions |
| content arrival | crossfade at final size | skeleton → content crossfade, no layout shift |
| gesture (drag, swipe, sheet pull, pinch) | track 1:1, release into a spring with the finger's velocity | Pointer Events + Web Animations, interruptible |
| feedback (press, success, error) | instant state change, optional haptic | `:active` within `MOTION.press`; never delay the action |

Values changing in place (counts, prices): content transition or short crossfade. Never count up from zero.

## Eye comfort

For people who look at screens all day and people sensitive to motion.

- **Small area, short distance.** Large-area motion triggers vestibular issues. In-page: opacity plus small translate (`MOTION.travel`). Large travel only for real navigation, which the system handles.
- **One focus at a time.** Only the element acted on, or the one needing attention, moves. Nothing loops in peripheral vision. A spinner sits where the content will appear.
- **No flashes, no luminance jumps.** At most three flashes a second (WCAG 2.3.1). In dark themes never fade through a bright surface. Skeletons pulse gently, no bright sheen.
- **Scroll belongs to the user.** No scroll-jacking, wheel-changing smooth scroll, parallax, zoom-on-scroll, spinning content.
- **Leave reading alone.** Text being read never moves or reflows. No typewriter headings. AI responses stream in whole words or lines, with the scroll position anchored. Never jump to the bottom while the user reads higher up.
- **Auto-motion can stop.** Anything moving on its own over 5 s gets pause, stop or hide (WCAG 2.2.2). Prefer no autoplay.
- **Bounded timing.** Durations stay inside `MOTION.timing` for the surface; pointer surfaces run shorter. Only full-screen spatial transitions reach `MOTION.fullScreen`. Exits are faster than entries (`MOTION.exitFaster`).
- **Overshoot is narrow.** Only on spatial properties (position, size, shape), small elements, level 3 or expressive brand. Opacity, color, blur and large surfaces never overshoot.
- **Don't animate blur** on large areas. Platform materials animate themselves.

**Reduced motion: replace, don't only delete.** When reduce-motion or animations-off is on:
- spatial moves (push, slide, zoom, shared element) become crossfade or instant change;
- state feedback stays: color, icon and text changes still show, without travel;
- progress indicators keep running: they carry information;
- gestures still track the finger; release settles without overshoot;
- auto-advance and decorative loops stop.

Use the platform's switch. Never make reduced motion an in-app setting only.

## Elegance

- **Motion explains** where something came from, where it went, or what changed. Explains none of these: remove it.
- **One vocabulary.** Same action, same motion everywhere. About five patterns per product.
- **Continuity.** The same object in two states keeps its identity with a shared element. Not the same object: don't fake a connection.
- **Physics where hands are.** Anything touched, dragged or interrupted uses springs and retargets mid-flight. Time curves are fine for system-triggered fades. Never queue animations. Never block input during a non-modal transition.
- **Direction from cause.** Enter from the anchor, the tapped item or the gesture's edge. Decelerate in, accelerate out.
- **Choreography.** The acted-on element leads; the rest follows within `MOTION.follow`. Stagger rarely, inside `MOTION.stagger`.
- **Cheap to render.** Web: only `transform` and `opacity` (and `filter` on small elements), zero layout shift. Native: avoid per-frame offscreen rendering. Hold 60 fps, 120 where the display offers it.
- **Icons move only as feedback** for the action that touched them (`elements/icons.md` → Motion).
- **Grounded signature.** The one signature moment comes from the subject's world: how its objects move, settle or stack.

## Motion Map

The handoff. Per screen in scope: the profile in one line, then the table. In `tune`, only the moments the part touches. Each row is one microinteraction: **trigger**, **pattern**, and **feedback** seen, heard or felt. A row with no visible feedback is incomplete. Timing follows `UX-H6`.

```text
Orders table — operating · high repetition · desktop pointer → level 1, standard, fast tokens

| moment        | trigger       | pattern                | source  | token / API                        | reduced motion |
| open order    | row click     | detail swaps in place  | inherit | split-view selection, short fade   | instant swap   |
| status change | server update | cell tint, short fade  | tune    | effects default / ease-standard    | tint, no fade  |
| bulk delete   | confirm       | rows collapse in place | tune    | spatial fast / animateItem         | rows disappear |
```

Where it goes: Final Prompt's Interaction and motion item; each screen file's `## Motion Map`; motion tokens in DESIGN.md `## Motion`; vocabulary, screen profiles and signature moment in `docs/designs/motion.md`. Exported `tokens.json`: DTCG `duration` and `cubicBezier` types, springs as a documented group.

Motion tells: `rules/anti-slop.md` → Soft tells → Motion. Motion checks: `elements/components.md`.
