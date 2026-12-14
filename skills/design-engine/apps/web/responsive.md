# Web responsive

Every web screen works on every device: phone, tablet, desktop small, medium and large. Device priority (`_shared/direction/intake.md` → Device priority) decides which layout leads, never which layouts may break. Read this with `apps/web/profile.md` for every web route.

Verified as of: 2026-12-14. Sources: https://gs.statcounter.com/screen-resolution-stats/mobile/worldwide · https://gs.statcounter.com/screen-resolution-stats/tablet/worldwide · https://gs.statcounter.com/screen-resolution-stats/desktop-ww/worldwide *(secondary, usage data)* · https://www.w3.org/TR/WCAG22/#reflow · https://tailwindcss.com/docs/responsive-design · https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes

## Device set

The widths every web screen is designed and checked at, in CSS px. A project can replace them in `settings.viewports` (`templates/design-md.md`), for example from its own analytics. Refresh the usage rows every 6 months.

| name | viewport | why | source |
|---|---|---|---|
| reflow floor | 320 × 568 | content reflows with no sideways scroll at 320 CSS px | WCAG 2.2 1.4.10 ✓ |
| phone | 360 × 800 | narrowest common phone: 360 × 800 is the second size (9.19%), 360 × 780 sixth | StatCounter mobile, Nov 2026 *(secondary)* |
| tablet portrait | 768 × 1024 | top iPad size (7.24% of tablets); 800 × 1280 and 820 × 1180 close behind | StatCounter tablet, Nov 2026 *(secondary)* |
| tablet landscape | 1024 × 768 | the same tablet turned; 1280 × 800 is the top tablet size overall (8.07%) | StatCounter tablet, Nov 2026 *(secondary)* |
| desktop small | 1280 × 720 | small laptops: 1280 × 720 (4.56%) and 1366 × 768 (7.16%) | StatCounter desktop, Nov 2026 *(secondary)* |
| desktop medium | 1536 × 864 | second desktop size (8.89%): a 1920 laptop at 125% scaling ◌ | StatCounter desktop, Nov 2026 *(secondary)* |
| desktop large | 1920 × 1080 | top desktop size (32.21%) | StatCounter desktop, Nov 2026 *(secondary)* |
| wide check | 2560 × 1600 | large monitors (3.67%): checks the max widths, not a design target | StatCounter desktop, Nov 2026 *(secondary)* |

- The common phones between (390, 393, 414 px) sit between the phone and tablet rows. A layout must hold at every width, not only at these points: drag the window from 320 to 2560 once before you call a screen done.
- Heights are the screen's. A browser's own bars make the real viewport shorter, so nothing important waits below a fold drawn at the full height.
- **Breakpoints are not the device set.** Breakpoints are where this layout changes, set by its content (`settings.breakpoints`). With none yet, start from the stack's own: Tailwind 640 / 768 / 1024 / 1280 / 1536 ✓, or the Android window classes 600 / 840 / 1200 / 1600 dp ✓ for an app that shares an Android target.

## Plan each screen

Every web screen file has a `## Responsive` table (`templates/library-files.md` → screens), one column per class, one row per region that changes:

| region | phone | tablet | desktop S | desktop M / L |
|---|---|---|---|---|
| navigation | menu button, sheet | rail or top bar | sidebar | sidebar, wider content |
| data table | key columns + row detail | key columns | all columns | all columns, max width |
| filters | sheet behind a button | inline row | side panel | side panel |

- A row with the same cell everywhere is left out. A region missing from the table is a promise that it doesn't change: check it.
- Decide where the primary action sits at each class: thumb reach on phone, the header or the form's end on desktop.
- Content order follows the task, not the desktop grid. What reads first on phone is decided here, not left to the source order.

## Patterns

Defaults. A surface file or the product's own pattern wins.

| part | phone | tablet | desktop |
|---|---|---|---|
| top navigation, 5+ items | menu button opening a sheet or `<dialog>` | visible items + overflow menu | all items |
| app navigation | bottom bar with labels (3–5) or a menu | rail | sidebar, collapsible |
| data table | priority columns + expandable row, or a card per row; scroll inside its own box only as a last resort, with the first column fixed | priority columns | all columns |
| multi-column form | one column, labels on top | one or two columns | two columns only for short related fields |
| modal | full-screen sheet with a visible close | centered dialog | centered dialog |
| side panel, inspector | full-screen or bottom sheet | overlay drawer | docked |
| card grid | one column | two | three or more, by `minmax()`, never by device |
| media | `srcset` and `sizes`; crop by `<picture>` when the subject would be lost | | |
| long tab rows | scroll with fades, or a select | | |

- Components respond to their container (`@container`, `apps/web/profile.md` → Modern CSS); the page shell responds to the viewport.
- Widths are fluid: `max-width`, `minmax()`, `clamp()`, percentages. A fixed width wider than 320 px is a bug at the reflow floor.
- Type scales with `clamp()` between a phone and a desktop size, bounded so 200% zoom still reflows.

## Large screens

- Cap running text inside the `MEASURE` range (`max-width` in `ch`; `node scripts/slop-scan.mjs --tables`), and the content at `settings.container`.
- Use spare width for structure: a second column, a docked panel, a wider table. Never only for bigger cards or longer lines.
- Center or anchor the content block on purpose, and give the background a reason (surface color, the shell). No lone strip of content in a 2560 px window.
- Dense tools (dashboards, editors) may fill the width with panels; text inside each still keeps its line length.

## Input and viewport

- Touch is not a width. Use `@media (pointer: coarse)` and `(hover: none)` for target sizes and hover behavior; a tablet with a mouse and a small laptop with touch both exist.
- Nothing only on hover: every hover reveal also shows on focus (`:focus-within`) and stays visible or reachable by tap on touch.
- Touch targets: 24 × 24 CSS px everywhere (WCAG 2.5.8), and 44 × 44 on coarse pointers. Both are floors here (`kernel/rules.md` → Floors, `UX-F1`), even though WCAG lists 44 only at AAA (2.5.5).
- Full-height blocks use `dvh` or `svh` (with `vh` as the fallback before it): `100vh` hides the bottom under a phone browser's bar.
- Sticky and fixed bars respect `env(safe-area-inset-*)` with `viewport-fit=cover`, and never cover focused fields (WCAG 2.4.11). On phone, at most one sticky bar at the top and one at the bottom.
- Inputs use the right `type` and `inputmode`, with text at least 16 px so iOS Safari doesn't zoom on focus ◌.
- Landscape phones: a short viewport (under 480 px tall, the compact height class ✓) drops sticky headers to static and keeps dialogs scrollable.

## Previews

- A web pilot or preview shows the screen at phone, tablet, desktop small and desktop large in one preview sheet: one page with each width in a labelled frame of that width (an `<iframe>` per width, or the screen built to resize inside a container). Desktop medium and the reflow floor are checked, not shown, unless they look different.
- The sheet is the default for every web pilot (`_shared/library/library.md` → Pilot). One width only when the user asks.
- Each frame is labelled with its device set name and width, so a reader knows what they look at.

## Checks

- `measure.mjs <page> --viewports` loads the page at every width of the device set and records sideways scroll, line length and overflow; `slop-scan.mjs --measures` reports ◐ `page-overflow`, ◐ `long-line` and ◐ `content-overflow` with the width.
- Static checks: ◐ `vh-no-dvh`, ◐ `hover-only`, ◐ `fixed-wide-width`, `off-scale-breakpoint`.
- Visual pass (`_shared/quality/verify.md` → Responsive).
- Tells (`apps/web/tells.md`).
