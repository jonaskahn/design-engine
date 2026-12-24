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
- text over `MEASURE.maxCh` on large screens (◐ `long-line`, `node <skill-dir>/scripts/slop-scan.mjs --tables`); spare width given to bigger cards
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

OS files add their own `Tells`. **Behavior tells** count under every look: each breaks a platform contract duty (`platforms/contract.md`). **Look tells** count only under `look: native`, `reference` or the native layers of `mixed` (`quality/review/native.md` → Layers). Idiom leakage and wrong glass are Hard there (`craft/anti-slop.md` → Hard tells).

### Behavior tells

- colors that ignore dark mode, contrast themes or Increase Contrast
- a custom face that ignores Dynamic Type, font scale or Bold Text
- custom transitions that ignore Reduce Motion or Remove animations
- painted blur with no solid fallback when transparency is off

### Look tells

- hand-painted glass where system bars or chrome give real material
- hard-coded colors ignoring accent or dynamic color
- web fonts (Inter, Roboto) replacing the system face. Exempt: the platform's own face (Roboto on Android, `platforms/android.md`), a fallback-only name in its stack (Inter after Adwaita Sans, `platforms/gnome.md`).
- one radius everywhere, not each platform's shape scale
- **web template in native shell:** gradient hero on settings, `rounded-2xl` shadow cards in lists, Lucide not platform icons, marketing layout in a tool
- custom transitions replacing the platform's; one transition style on every OS

## Mobile

### Behavior tells

- custom push or slide that kills the platform back gesture or system back
- **frame from memory:** guessed radius, island, status bar or safe areas (`apps/mobile/devices.md`)
- targets under the contract floor; labels clipped or spilling at large text

### Look tells

- custom push or slide replacing platform navigation
- Android fade-through on iOS tabs; iOS springy pushes on Android
- **one control set for both OSes** (idiom leakage): Material chips, fields or icons on iOS; iOS segmented controls and checkmark lists on Android
- controls under platform metric, icons too big for their button (`platforms/<platform>.md` → Control metrics)

## Desktop

### Behavior tells

- custom title bars or chrome breaking caption buttons, Snap Layouts, tiling, full screen, drag or the system menu
- Mac app with no menu bar commands; a shortcut that changes a standard meaning

### Look tells

- iOS springy pushes on Windows or GNOME; bounce on macOS window content
