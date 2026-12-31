# Web responsive

Every web screen works on every device. Device priority (desktop first, mobile first or equal; never asked when the request settles it) picks the lead layout, never which may break.

Verified as of: 2026-12-14. Sources: https://gs.statcounter.com/screen-resolution-stats/mobile/worldwide · https://gs.statcounter.com/screen-resolution-stats/tablet/worldwide · https://gs.statcounter.com/screen-resolution-stats/desktop-ww/worldwide *(secondary, usage data)* · https://www.w3.org/TR/WCAG22/#reflow · https://tailwindcss.com/docs/responsive-design · https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes

## Device set

Design and check widths, CSS px. A project may replace them in `settings.viewports` (`delivery/design-md.md`). Usage: StatCounter, Nov 2026 *(secondary)*; refresh every 6 months.

| name | viewport | why |
|---|---|---|
| reflow floor | 320×568 | no sideways scroll (WCAG 2.2 1.4.10 ✓) |
| phone | 360×800 | narrowest common: second size (9.19%); 360×780 sixth |
| tablet portrait | 768×1024 | top iPad size (7.24% of tablets); 800×1280, 820×1180 close |
| tablet landscape | 1024×768 | same tablet turned; 1280×800 top tablet size overall (8.07%) |
| desktop small | 1280×720 | small laptops: 1280×720 (4.56%), 1366×768 (7.16%) |
| desktop medium | 1536×864 | second desktop size (8.89%): 1920 laptop at 125% scaling ◌ |
| desktop large | 1920×1080 | top desktop size (32.21%) |
| wide check | 2560×1600 | large monitors (3.67%): checks max widths; not a design target |

- Layout holds at every width, not only these (390, 393, 414 px phones fall between): drag the window 320 to 2560 once before calling a screen done: no jump, overlap or empty gap.
- Heights are the screen's; browser bars shorten it, so nothing important waits below a full-height fold.
- **Breakpoints are not the device set.** They are where this layout changes, set by content (`settings.breakpoints`). None yet: start from the stack's, Tailwind 640, 768, 1024, 1280, 1536 ✓, or Android window classes 600, 840, 1200, 1600 dp ✓ when sharing an Android target.

## Plan each screen

A documented web screen has a `## Responsive` table: column per class, row per changing region.

| region | phone | tablet | desktop S | desktop M / L |
|---|---|---|---|---|
| navigation | menu button, sheet | rail or top bar | sidebar | sidebar, wider content |
| filters | sheet behind a button | inline row | side panel | side panel |

- Omit rows with one cell everywhere. A missing region promises it doesn't change: check it.
- Primary action per class: thumb reach on phone; header or form end on desktop.
- Content order follows the task, not the desktop grid. Decide here what reads first on phone, not by source order.

## Patterns

Defaults; surface file or product's own pattern wins.

| part | phone | tablet | desktop |
|---|---|---|---|
| top navigation, 5+ items | menu button opening sheet or `<dialog>` | visible items + overflow menu | all items |
| app navigation | bottom bar with labels (3–5) or a menu | rail | sidebar, collapsible |
| data table | priority columns + expandable row, or card per row; own-box scroll only as last resort, first column fixed | priority columns | all columns |
| multi-column form | one column, labels on top | one or two columns | two only for short related fields |
| modal | full-screen sheet, visible close | centered dialog | centered dialog |
| side panel, inspector | full-screen or bottom sheet | overlay drawer | docked |
| card grid | one column; more than 6 alike: compact rows, or one group at a time with its count | two | three or more, by `minmax()`, never by device |

- Media: `srcset` and `sizes`; crop by `<picture>` when the subject would be lost. Long tab rows on phone: scroll with fades, or a select.
- Components respond to their container (`@container`, `platforms/web/basics.md` → Modern CSS); page shell to the viewport.
- Fluid widths: `max-width`, `minmax()`, `clamp()`, percentages. Fixed width over 320 px is a reflow-floor bug.
- Type scales with `clamp()`, phone to desktop size, bounded so 200% zoom reflows.

## Large screens

- Cap running text inside `MEASURE` (`max-width` in `ch`; `rules/numbers.md`), content at `settings.container`.
- Spare width buys structure (second column, docked panel, wider table), never only bigger cards or longer lines.
- Center or anchor content on purpose; background has a reason (surface color, shell). No lone content strip at 2560 px.
- Dense tools (dashboards, editors) may fill width with panels; each panel's text keeps its line length.

## Input and viewport

- Touch is not a width: `@media (pointer: coarse)` and `(hover: none)` set target size and hover. Tablets have mice; small laptops have touch.
- Nothing hover-only: hover reveals also show on focus (`:focus-within`) and stay visible or tap-reachable on touch.
- Touch targets: `UX-F1` (`rules/usability.md` → Floor). The coarse-pointer size is a floor here though WCAG lists 44 only at AAA (2.5.5).
- Full-height blocks: `dvh` or `svh`, `vh` fallback before it. `100vh` hides the bottom under a phone browser's bar.
- Sticky and fixed bars respect `env(safe-area-inset-*)` with `viewport-fit=cover` and never cover a focused field, not even in part (stricter than WCAG 2.4.11). Phone: at most one sticky bar at top, one at bottom.
- Inputs: right `type` and `inputmode` (`elements/forms.md`), text at least 16 px so iOS Safari doesn't zoom on focus ◌.
- Landscape phone (under 480 px tall, compact height class ✓): sticky headers static, dialogs scrollable.

## Previews

- Web pilot or preview: one sheet with phone, tablet, desktop small, desktop large, each in a frame that wide (`<iframe>` per width, or the screen resizing in a container). Desktop medium and reflow floor: checked, not shown, unless they look different.
- Default for every web pilot or mockup; one width only on request. Label frames with device-set name and width.

## Checks

On screen, at every device-set width:

- no sideways scroll, reflow floor included; tables and code blocks scroll only inside their own box;
- the screen's `## Responsive` table holds; unlisted regions don't change;
- navigation, primary action, filters reachable at every width;
- running text inside `MEASURE` at desktop large and the wide check;
- a page over 10 phone screens long: shorten its longest set first, never by hiding prices.
