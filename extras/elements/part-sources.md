# Where a part comes from

Contents: Order · Trusted · Look it up · Motion · Ask before a package

For a part or a motion the project lacks, in a known framework: on a component page, in a build, in a plan. Not in `part` mode.

## Order

Stop at the first step that gives the part with its states, keyboard and name (`elements/components.md` → Per component).

1. **Project's own.** `project.mjs facts`, then one search by job ("date", "picker").
2. **UI kit in use.** Read its docs for the installed version, not from memory. shadcn/ui and the like copy the file into the project: own code from then on.
3. **Built in.** The browser (`<dialog>`, `popover`, `<details>`, `<select>`), the framework (→ Motion), the platform on a native target (`extras/elements/components-native.md`).
4. **Trusted library,** with the user's yes.
5. **Build it,** on the nearest element of step 3, from the project's tokens.

A second UI kit beside the first is never an answer. One part of a headless library is. Say the step in one line per part: `date-picker: Reka UI, kit has none · toast: own, 40 lines`.

## Trusted

All of these, read today on its own site, repository or registry page:

- supports the installed framework version;
- last release within a year, or finished and said so;
- license the project can use; no paid tier for the piece you need;
- keyboard and screen reader behavior documented for this part;
- takes the project's tokens and classes, ships no look of its own.

Package name copied from that page, never guessed. One fails: next candidate, or step 5.

Headless starting points, a place to look and never a pick by name: React: Base UI, React Aria Components, Radix · Vue: Reka UI · Svelte: Bits UI · Solid: Kobalte · Angular: Angular Aria, CDK.

## Look it up

Only when steps 1 to 3 leave a part open. At most 3 searches and 3 pages a run, for all open parts together, out of `extras/intake/research.md` → Budget. Framework's and library's own pages first. Search by general words, never by project name or code. No web, or budget spent: step 5, and Build Notes say `not looked up`.

## Motion

`elements/motion.md` decides what moves and how much. This table says what draws it. Same order: project's own motion, then kit, then built in, then library. Verified as of: 2027-01-02.

| framework | enter and leave | list, shared element | reduced motion |
|---|---|---|---|
| React 19.3+ | `<ViewTransition>`, state changed in `startTransition`; web only | same `name` on both states; a list item in its own `<ViewTransition>` | not handled: write the media query |
| React before 19.3 | CSS with `@starting-style` | `document.startViewTransition` | same |
| Vue 3 | `<Transition>` | `<TransitionGroup>` with its `-move` class, leaving item `position: absolute` | not handled: write the media query |
| Svelte 5 | `transition:`, `in:`, `out:` | `animate:flip`; `Spring`, `Tween` | **CSS can't reach them:** read `prefersReducedMotion` from `svelte/motion` |
| Angular 20.2+ | `animate.enter`, `animate.leave` with CSS classes; `@angular/animations` is deprecated | none built in: view transition | not handled: write the media query |
| Astro | `transition:animate` with `<ClientRouter />`, or the browser's `@view-transition` | `transition:name` | `<ClientRouter />` follows the setting; your own CSS doesn't |
| Solid 2 | none in core: CSS with `@starting-style` | view transition | write the media query |
| React Native | Reanimated `entering`, `exiting`, when the project has it | its layout transitions | animations follow the system by default; try the layout ones |

SwiftUI, Compose: `extras/platforms/<os>/build.md` → Motion APIs. Flutter and the rest: `extras/platforms/frameworks.md`.

- **Library only for what this can't do:** a drag released with its own speed, an interruptible spring, a layout that morphs. Motion (`motion` for React, `motion-v` for Vue) ignores the system setting until `<MotionConfig reducedMotion="user">` wraps the app. Motion+ pieces are paid.
- Library already in the project: use it, don't add a second way to move things.

## Ask before a package

One question for all of them, before any is added. Name, version, license and what the other choice costs:

"Two parts are missing. Date picker: 1. add `reka-ui` 2.13, MIT, for this part only (**Recommended**, keyboard and screen reader work is done) · 2. build our own: no package, more code to look after. Carousel: the browser's scroll snap is enough, nothing to add."

No yes, or unattended: step 5 for what a screen needs, the rest listed as open. Yes covers only the packages named.
