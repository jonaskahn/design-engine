# Tells

Contents: Web · Native (mobile and desktop) · Mobile · Desktop

App-type tells only. The generic catalog and every tier rule live in `craft/anti-slop.md`. Read your type's section; mobile and desktop also read Native. Soft unless marked. Add the ones relevant to the surface to the Avoid list.

## Web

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
- running text wider than `MEASURE.maxCh` on large screens (◐ `long-line`, `node scripts/slop-scan.mjs --tables`); spare width filled with bigger cards
- actions or details shown only on hover (◐ `hover-only`); touch decided by width instead of `pointer` and `hover`
- a full-height hero on `100vh` alone (◐ `vh-no-dvh`); sticky bars stacked on a phone
- a data table shrunk to unreadable columns on phone instead of priority columns or cards

### Application UI

- a row of KPI cards with invented green up-arrow percentages; a sparkline on every card
- decorative donut charts
- sidebars of identical icon-and-label rows with no hierarchy

### AI chat

- a purple sparkle assistant avatar (the generic `sparkle-ai` tell, on the assistant)
- gradient "AI" borders
- generic suggestion chips

### Marketing and content

Layout tells are generic (`craft/anti-slop.md` → Soft tells). Each archetype's slop guard sits on its own line in its surface file.

## Native (mobile and desktop)

Each OS file adds its own `Tells`. Idiom leakage and wrong glass are Hard tells (`craft/anti-slop.md` → Hard tells).

- hand-painted glass where system bars or chrome supply the real material
- hard-coded colors that ignore the system accent, dynamic color or the user's color scheme
- web fonts (Inter, Roboto) replacing the system face. The platform's own face is not this tell: Roboto on Android (`platforms/android.md`), or a name that is only a fallback in the platform's stack, such as Inter after Adwaita Sans on GNOME (`platforms/gnome.md`).
- one radius for every platform instead of each platform's shape scale
- **a web template in a native shell:** gradient hero headers on a settings screen, `rounded-2xl` shadow cards in a list, Lucide icons instead of the platform set, marketing layouts inside a tool
- custom transitions replacing the platform's own; one transition style on every OS

## Mobile

- a custom push or slide replacing the platform's navigation motion and breaking its back gesture
- Android-style fade-through on iOS tabs; iOS-style springy pushes on Android
- **a frame from memory:** device frames with guessed corner radius, island, status bar or safe areas (`apps/mobile/devices.md`). One OS's system parts on the other is idiom leakage.
- **one control set for both OSes:** Material chips, text fields or icons on iOS screens; iOS segmented controls and checkmark lists copied onto Android. This is idiom leakage; the scanner's Hard `platform-icon-leak` catches the icon case.
- controls drawn smaller than the platform's metric, icons too large for their button, labels clipped or spilling out (`platforms/<platform>.md` → Control metrics)

## Desktop

- custom title bars or window chrome that break caption buttons, Snap Layouts, tiling or full screen
- iOS-style springy pushes on Windows or GNOME; bounce on macOS window content
