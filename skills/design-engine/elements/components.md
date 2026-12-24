# Component checklist

Run on every component designed, built or touched. Skip rows that don't apply; never fake one. Platform values: the active profile.

## Every component

- **Anatomy:** named parts (container, label, icon, supporting text, indicator), optional ones marked.
- **States:** default, hover (pointer only, never the only signifier), focus-visible, pressed, selected or checked, disabled (reason visible or announced), pending, success, error, empty, read-only. Only those that can occur, but never omit one that can.
- **Signifier:** `UX-H3`. Web: real `<button>`, `<a>` or form control, never a clickable `div` (`div-button`).
- **Feedback:** `UX-H6`; over 1 s also block double activation.
- **Destructive variant:** `UX-H7`. **Hierarchy:** `UX-S1`.
- **Tokens:** every color, size, radius and spacing value from DESIGN.md or platform resources. No raw values.
- **Target size:** `UX-F1`. Native: drawn control follows `platforms/<platform>/look.md` → Control metrics; the hit area is larger than the drawn control only where the platform's own control does that. State is never shown by color alone (`UX-F2`).
- **Spacing:** `UX-S6`, judged on the rendered value, not the rule that set it.
- **Text:** survives 200% text, Dynamic Type accessibility sizes and Android font scale, no clipping or overlap. Long and localized strings (`TEXT.expansion`, scanner tables) wrap or truncate on purpose.
- **Fit:** content stays inside its control at every text size in the matrix. Plan each label's longest real or localized string: wrap (list rows, alerts, body), ellipsis with the full text in the accessible name (bars, buttons, chips, tabs), or more room (stacked buttons, a sheet footer turning vertical). Never `nowrap` with no overflow rule. Icon size, gap and side padding come from the control's metric and stay fixed: the label gives way, not the padding. The probe's fit check runs in every state.
- **Themes:** light, dark, high or increased contrast. Apple 27: Reduce Transparency and glass slider extremes.
- **Motion:** native where the component has one; custom motion per `elements/motion.md` → Eye comfort (tokens, interruptible, enter and exit, reduced-motion replacement).
- **Comfort:** `UX-S13` and `rules/comfort.md` → Principles. No reset, global rule or inline `style` decides the look (`cascade-floor`). Answer every scanner and probe finding: fix it, record an exception, or log it as a false positive (`extras/checks/verify.md` → Probe).
- **Icons:** `elements/icons.md`: one set, ramp size, the component's Icon slots at the project level, Icon-only, States.
- **Direction:** mirrors in RTL when localization is in scope (`elements/icons.md` → Direction).
- **Market:** dates, numbers, currency, names, addresses follow the Market line's locale.
- **Semantics:** correct role, accessible name, state exposed to assistive tech.
- **Keyboard:** reachable, operable, visible focus, logical order.
- **Slop:** no Hard tell; each soft tell used is a recorded exception; none of the ledger's rejected defaults; the scanner passes on its file.

## Per component

Component list, states, sheet tier: `extras/elements/component-sheet.md` → Catalog (`extras/scripts/sheet-check.mjs` reads it). This table adds role and keyboard, keyed by catalog id. Native equivalents (iOS, Android, Windows, GNOME, KDE): `extras/elements/components-native.md`.

| id | role / semantics | keyboard and behavior |
|---|---|---|
| `button`, `icon-button` | `button`; icon-only needs accessible name | Enter/Space; loading keeps width and announces |
| `switch` | `switch` or `aria-pressed` | Space toggles; state not by color alone |
| `checkbox`, `radio` | `checkbox` (tri-state `mixed`), `radiogroup` | Space checks; arrows move within group |
| `text-field`, `textarea` | visible label (never placeholder-as-label, `UX-H4`), required/optional in text, `aria-describedby` for help and error, `aria-invalid` | `elements/forms.md` |
| `select`, `combobox` | native `<select>`, or `combobox` + `listbox`, `aria-expanded`, `aria-activedescendant` | Alt+Down opens; arrows, Home/End, type-ahead; Esc closes |
| `tabs`, `segmented` | `tablist` / `tab` / `tabpanel`, `aria-selected` | arrows move; Home/End; choose auto vs manual activation |
| `top-bar`, `bottom-bar`, `sidebar`, `drawer` | `navigation` landmark, `aria-current="page"` | tab or bottom bar: platform's destination count (`platforms/<os>/look.md`); menus and sidebars uncapped (`rules/usability.md` → Rulings); modal drawer traps focus |
| `dialog` (dialog, sheet) | `dialog` + `aria-modal`, labelled | focus in, returns on close; Esc closes; not obscured; sheets have grabber and detents; buttons in platform order via its own button box; a destructive confirmation (`UX-H7`) repeats the verb on its button |
| `menu` | `menu` / `menuitem`; trigger `aria-haspopup`, `aria-expanded` | arrows, Home/End, type-ahead; Esc returns focus |
| `toast` | `status` (polite) or `alert` | never the sole carrier of critical info; long enough or pausable (pauses on hover and focus); action keyboard-reachable; an Undo toast lasts at least the platform default; a costly delete stays recoverable elsewhere |
| `table`, `list` | `table` or `grid` with headers; `listbox` when selectable | grid arrow navigation; sortable headers expose `aria-sort` |
| `date-picker` | text input + `dialog` holding a `grid` | typing a date is always allowed; arrows by day, PgUp/PgDn by month |
| `search` | `search` landmark, `searchbox` | labelled clear button; result count announced |
| `tooltip` | `tooltip` via `aria-describedby` | hoverable, dismissible (Esc), persistent; never the only label |
| `progress`, `spinner` | `progressbar` with value or busy state | announces start/finish; no infinite spinner without a timeout path |
| `empty-state` | heading + explanation + primary action | action focusable; first run, no results and cleared list each have their own copy |
| `link` | `link`; underlined in running text | Enter activates (not Space); visited state where returning matters; same tab unless the user chose otherwise |
| `accordion` | `<details>`/`<summary>`, or a `button` with `aria-expanded` and `aria-controls` | Enter/Space toggles; content stays findable by page search; state not by chevron alone |
| `popover` | `popover` attribute or non-modal `dialog`, labelled | Esc and light dismiss close; focus returns to trigger; anchored, flips at edge |
| `breadcrumb` | `nav` labelled "Breadcrumb", `aria-current="page"` on last item | links; long trails truncate in middle, full path reachable |
| `pagination` | labelled `nav`, `aria-current="page"`, named Previous/Next | the current page is not a link; disabled ends say why or hide; phone shows Previous, page n of m, Next |
| `range` | `<input type=range>`, or `slider` with `aria-valuenow` and `aria-valuetext` | arrows, PgUp/PgDn, Home/End; value shown in text; a typed field beside it when precision matters |
| `file-upload` | `<input type=file>` behind visible button | the drop zone adds to the button, never replaces it; progress, error and remove per file; type and size limits said before the pick |
| `alert` (alert, banner) | `status`; `alert` only when it must interrupt | never leaves on a timer; icon and text, not color alone; its action is a real button |
| `badge` | text that says state; count badge has name ("3 unread") | not focusable unless it acts; never color alone |
| `card` | `article` or list item; whole-card link is one `<a>` stretched over card | other controls inside stay reachable and named; focus ring on whole card; hover adds, never the only signifier |
| `steps` | `ol`, `aria-current="step"` | done steps link back without losing input; step count and name in text |
| `form` | `form` with labelled submit; error summary for long forms | `elements/forms.md` |

## Data views

Every list, table, grid, chart, feed or dashboard region (`UX-S10`):

- **empty** with why and first action; **loading** as skeleton or progress (no bright shimmer); **error** with what happened and retry; **partial** (some rows failed or still loading); **success**;
- **overflow:** long names, many items, huge numbers, missing values, each with a planned treatment (wrap, truncate with full text available, paginate or virtualize, em dash for empty);
- a flow that ends here ends in a closure state.

## Record

Per component built or touched, in Build Notes or the report: rows checked, rows not verifiable here and why. Isolated component review checks the same rows (`extras/checks/review/component.md`). With a library, also write the result into the component file's `## Verification` and add new states to its `## States` table. Set `status: verified` only when every applicable row passed.
