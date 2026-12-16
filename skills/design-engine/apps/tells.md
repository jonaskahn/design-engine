# Tells

App-type tells; catalog and tiers: `craft/anti-slop.md`. Read your type's section; mobile and desktop add Native. Soft unless marked. Fitting tells go on the Avoid list.

## Web

### Platform

- div-buttons (Hard, `UX-H3`, `div-button`)
- outline removed with no focus ring; fixed headers covering focused elements (`core/rules.md` → Floors)
- fake `<select>` rebuilt from divs; essential information in tooltips; auto-advancing carousels
- viewport-only breakpoints for components
- mobile-web bottom bar without labels (Hard, `UX-H13`)

### Responsive

`apps/web/responsive.md`; scanner ids in brackets.
- one width only; desktop squeezed onto phone, or phone column across 1920 px
- sideways scroll at a device-set width (◐ `page-overflow`); fixed width over phone width (◐ `fixed-wide-width`)
- text over `MEASURE.maxCh` on large screens (◐ `long-line`, `node scripts/slop-scan.mjs --tables`); spare width given to bigger cards
- hover-only actions or details (◐ `hover-only`); touch decided by width, not `pointer` and `hover`
- full-height hero on `100vh` alone (◐ `vh-no-dvh`); sticky bars stacked on a phone
- phone table squeezed unreadable, not priority columns or cards

### Application UI

- KPI card row with invented green up-arrow percentages; sparkline per card
- decorative donut charts; sidebar of identical icon-and-label rows, no hierarchy

### AI chat

- purple sparkle assistant avatar (`sparkle-ai`); gradient "AI" borders; generic suggestion chips

### Marketing and content

Generic layout tells (`craft/anti-slop.md` → Soft tells); slop guard per archetype in its surface file.

## Native

OS files add their own `Tells`. Idiom leakage and wrong glass are Hard (`craft/anti-slop.md` → Hard tells).

- hand-painted glass where system bars or chrome give real material
- hard-coded colors ignoring accent, dynamic color or color scheme
- web fonts (Inter, Roboto) replacing the system face. Exempt: the platform's own face (Roboto on Android, `platforms/android.md`), a fallback-only name in its stack (Inter after Adwaita Sans, `platforms/gnome.md`).
- one radius everywhere, not each platform's shape scale
- **web template in native shell:** gradient hero on settings, `rounded-2xl` shadow cards in lists, Lucide not platform icons, marketing layout in a tool
- custom transitions replacing the platform's; one transition style on every OS

## Mobile

- custom push or slide replacing platform navigation and its back gesture
- Android fade-through on iOS tabs; iOS springy pushes on Android
- **frame from memory:** guessed radius, island, status bar or safe areas (`apps/mobile/devices.md`)
- **one control set for both OSes** (idiom leakage): Material chips, fields or icons on iOS; iOS segmented controls and checkmark lists on Android
- controls under platform metric, icons too big for their button, labels clipped or spilling (`platforms/<platform>.md` → Control metrics)

## Desktop

- custom title bars or chrome breaking caption buttons, Snap Layouts, tiling, full screen
- iOS springy pushes on Windows or GNOME; bounce on macOS window content
