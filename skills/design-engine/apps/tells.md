# Tells

Per app type. Read only your type's section.

## Web


Added to the generic catalog (`craft/anti-slop.md`). Soft unless marked. Add the ones relevant to the surface to the Avoid list.

### Platform

- div-buttons (Hard, `UX-H3`, `div-button`)
- outline removed with no replacement focus ring (Floor: `core/rules.md` → Floors)
- a fake `<select>` rebuilt from divs
- tooltips holding essential information
- auto-advancing carousels
- viewport-only breakpoints for components
- fixed headers that cover focused elements (Floor: `core/rules.md` → Floors)
- a mobile-web bottom bar without labels (Hard, `UX-H13`)

### Responsive

`apps/web/responsive.md`. Calibrating checks in brackets.
- a design shown at one width only; a desktop layout squeezed onto a phone, or a phone column stretched across 1920 px
- sideways scroll at a device-set width (◐ `page-overflow`); a fixed width wider than a phone (◐ `fixed-wide-width`)
- running text wider than the `MEASURE` limit on large screens (◐ `long-line`, `node scripts/slop-scan.mjs --tables`); spare width filled with bigger cards
- actions or details shown only on hover (◐ `hover-only`); touch decided by width instead of `pointer` and `hover`
- a full-height hero on `100vh` alone (◐ `vh-no-dvh`); sticky bars stacked on a phone
- a data table shrunk to unreadable columns on phone instead of priority columns or cards

### Application UI

- a row of KPI cards with invented green up-arrow percentages; a sparkline on every card
- decorative donut charts
- sidebars of identical icon-and-label rows with no hierarchy

### AI chat

- a purple sparkle assistant avatar
- gradient "AI" borders
- generic suggestion chips

### Marketing and content

- the stock section sequence and the hero metric layout (generic catalog → Layout)
- archetype slop guards (each archetype's own line in its surface file)

## Mobile


Added to the generic catalog (`craft/anti-slop.md`). Each OS file adds its own `Tells`. Idiom leakage and wrong glass are Hard (generic catalog).

- hand-painted glass where system bars would supply the real material
- hard-coded colors that ignore the system accent, dynamic color or the user's color scheme
- web fonts (Inter, Roboto) replacing the system face in a native app; Roboto on Android is the system face, not this tell (`platforms/android.md`)
- one radius for every platform instead of each platform's shape scale
- **a web template in a native shell:** gradient hero headers on a settings screen, `rounded-2xl` shadow cards in a list, Lucide icons instead of the platform set, marketing layouts inside a tool
- custom push or slide transitions replacing the platform's navigation motion and breaking its back gesture; one transition style on every OS
- Android-style fade-through on iOS tabs; iOS-style springy pushes on Android
- **a frame from memory:** device frames with guessed corner radius, island, status bar or safe areas, or one OS's system parts on the other (`apps/mobile/devices.md`); the system-parts swap is idiom leakage, Hard
- **one control set for both OSes:** Material chips, text fields or icons on iOS screens; iOS segmented controls and checkmark lists copied onto Android. Idiom leakage, so Hard; the scanner's ◐ `platform-icon-leak` only helps find the icon case
- controls drawn smaller than the platform's metric, icons too large for their button, labels clipped or spilling out (`platforms/<platform>.md` → Control metrics)

## Desktop


Added to the generic catalog (`craft/anti-slop.md`). Each OS file adds its own `Tells`. Idiom leakage and wrong glass are Hard (generic catalog).

- hand-painted glass on macOS where system chrome supplies the real material
- hard-coded colors that ignore the system accent or the user's color scheme
- custom title bars or window chrome that break caption buttons, Snap Layouts, tiling or full screen
- web fonts (Inter, Roboto) replacing the system face; a name that is only a fallback in the platform's own stack (Inter after Adwaita Sans on GNOME) is not this tell (`platforms/<platform>.md`)
- one radius for every platform instead of each platform's shape scale
- **a web template in a native shell:** gradient hero headers on a settings screen, `rounded-2xl` shadow cards in a list, Lucide icons instead of the platform set, marketing layouts inside a tool
- custom transitions replacing the platform's own; one transition style on every OS
- iOS-style springy pushes on Windows or GNOME; bounce on macOS window content
