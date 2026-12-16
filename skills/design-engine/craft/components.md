# Component checklist

Run on every component designed, built or touched. Skip a row that doesn't apply. Never fake one. Platform values come from the active profile.

## Every component

- **Anatomy:** named parts (container, label, icon, supporting text, indicator), which are optional.
- **States:** default, hover (pointer only, never the only signifier), focus-visible, pressed, selected or checked, disabled (reason visible or announced), pending, success, error, empty, read-only. Only those that can occur, but never omit one that can.
- **Signifier:** looks interactive without hover (shape, fill, underline, chevron, container). Static elements never borrow those cues (`UX-H3`). Web: a real `<button>`, `<a>` or form control, never a clickable `div` (`div-button`).
- **Feedback:** pressed or selected under 0.1 s. Over 1 s: pending state, double activation blocked. Can fail: failure state with a next step (`UX-H6`).
- **Destructive variant:** undo (preferred) or a confirmation naming object and consequence. Never default-focused. Platform destructive style (`UX-H7`).
- **Hierarchy:** at most one primary variant per view or region. Secondary and tertiary visibly quieter (`UX-S1`).
- **Tokens:** every color, size, radius and spacing value from DESIGN.md or platform resources. No raw values.
- **Target size:** `UX-F1`. On native targets the drawn control follows `platforms/<platform>.md` → Control metrics; a hit area larger than the drawn control only where the platform's own control does the same. State never by color alone (`UX-F2`).
- **Spacing:** token scale; more space between groups than within (`UX-S6`). Judged on the rendered value, after the cascade, not on the rule that set it.
- **Text:** survives 200% text, Dynamic Type accessibility sizes, Android font scale, without clipping or overlap. Long and localized strings (`TEXT.expansion` in the scanner tables) wrap or truncate on purpose.
- **Fit:** content stays inside its control at every text size in the matrix. Every label has a planned behavior for the longest real or localized string: wrap (list rows, alerts, body), truncate with an ellipsis and keep the full text in the accessible name (bars, buttons, chips, tabs), or give the control room (stacked buttons, a sheet footer that switches to vertical). Never `nowrap` with no overflow rule. Icon size, gap and side padding come from the control's metric and stay fixed while the label grows: the label gives way, not the padding. Checked on screen by the probe's fit check in every state.
- **Themes:** light, dark, high or increased contrast. Apple 27: Reduce Transparency and the glass slider extremes.
- **Motion:** native motion where the component has one. Custom motion uses tokens, is interruptible, defines enter and exit (exit faster), no overshoot on opacity or color, a reduced-motion replacement that keeps the state change visible (`craft/motion.md` → Eye comfort).
- **Comfort:** padding on every side, text size and leading from tokens, fit for the density level. Left and right inset match; an icon-only control keeps its visual inset. No pure black on pure white. No reset, global rule or inline `style` decides the component's look. Answer the scanner's findings and the probe's, or record an exception (`craft/comfort.md`, `quality/verify.md` → Probe).
- **Icons:** one set, size from its ramp. Matches the component's Icon slots at the project level: no missing glyph, no unapproved exception. Icon-only: accessible name plus pointer tooltip (`UX-F4`). Selected state changes fill or glyph, not only color (`craft/icons.md`).
- **Direction:** mirrors in RTL when localization is in scope. Directional icons mirror, media icons don't.
- **Market:** dates, numbers, currency, names, addresses follow the Market line's locale.
- **Semantics:** correct role, accessible name, state exposed to assistive tech.
- **Keyboard:** reachable, operable, visible focus, logical order.
- **Slop:** no Hard tell. Every soft tell used is a recorded exception. Follows the ledger's rejected defaults. The scanner passes on its file.

## Per component

The component list, each component's states and its sheet tier live in `apps/web/component-sheet.md` → Catalog (`scripts/sheet-check.mjs` reads it). This table adds role, keyboard and native equivalents, keyed by catalog id.

| Component | Role / semantics | Keyboard and behavior | Native equivalent |
|---|---|---|---|
| Button / icon button (`button`, `icon-button`) | `button`; icon-only needs an accessible name | Enter/Space; loading keeps width and announces | SwiftUI `Button`, Compose `Button`/`IconButton`, WinUI `Button`, GTK `GtkButton`, QQC2 `Button` |
| Toggle / switch (`switch`) | `switch` or `aria-pressed` | Space toggles; state not by color alone | `Toggle`, `Switch`, `ToggleSwitch`, `AdwSwitchRow`, `Switch` |
| Checkbox / radio (`checkbox`, `radio`) | `checkbox` (tri-state `mixed`), `radiogroup` | Space checks; arrows move within a group | platform checkbox / radio |
| Text field (`text-field`, `textarea`) | real visible label (never placeholder-as-label, `UX-H4`), required/optional in text, `aria-describedby` for help and error, `aria-invalid` | right input type, `inputmode`, and autocomplete tokens; tolerant formats; validate on blur for high-error fields only; error next to the field in text with a fix, input kept; paste allowed (`craft/forms.md`) | `TextField`, `OutlinedTextField`, `TextBox`, `AdwEntryRow`, `TextField` |
| Select / combobox (`select`, `combobox`) | native `<select>`, or `combobox` + `listbox`, `aria-expanded`, `aria-activedescendant` | Alt+Down opens; arrows, Home/End, type-ahead; Esc closes | `Picker`/`Menu`, `ExposedDropdownMenu`, `ComboBox`, `AdwComboRow`, `ComboBox` |
| Tabs / segmented (`tabs`, `segmented`) | `tablist` / `tab` / `tabpanel`, `aria-selected` | arrows move; Home/End; choose auto vs manual activation | segmented control, `TabRow`/`ButtonGroup`, `SelectorBar`/`TabView`, `AdwViewSwitcher`, `TabBar` |
| Navigation (`top-bar`, `bottom-bar`, `sidebar`, `drawer`) | `navigation` landmark, `aria-current="page"` | tab or bottom bar: the platform's destination count (`platforms/<os>.md`); menus and sidebars uncapped (`craft/ux-rules.md` → Rulings); modal drawer traps focus | tab bar / sidebar, `NavigationBar`/`Rail`, `NavigationView`, `AdwSidebar`/`AdwViewSwitcherBar`, GlobalDrawer / PageRow |
| Dialog / sheet (`dialog`) | `dialog` + `aria-modal`, labelled | focus in, returns on close; Esc closes; not obscured; sheets have grabber and detents; buttons in the platform's order via its own button box; a destructive confirmation names the object and repeats the verb on its button, and Cancel is the default focus | `.sheet`/`.alert`, `ModalBottomSheet`/`AlertDialog`, `ContentDialog`, `AdwDialog`/`AdwAlertDialog`, `Kirigami.Dialog` |
| Menu / menu button (`menu`) | `menu` / `menuitem`; trigger `aria-haspopup`, `aria-expanded` | arrows, Home/End, type-ahead; Esc returns focus | `Menu`, `DropdownMenu`, `MenuFlyout`, `GtkPopoverMenu`, `Menu` |
| Toast / snackbar (`toast`) | `status` (polite) or `alert` | never sole carrier of critical info; long enough or pausable (pauses on hover and focus); action keyboard-reachable; an Undo toast lasts at least the platform default, and a costly delete stays recoverable elsewhere | — , `Snackbar`, `InfoBar`, `AdwToast`, `InlineMessage`/`showPassiveNotification` |
| Table / grid / list (`table`, `list`) | `table` or `grid` with headers; `listbox` when selectable | grid arrow navigation; sortable headers expose `aria-sort` | `Table`/`List`, `LazyColumn`, `ListView`/`ItemsView`, `GtkColumnView`/boxed list, `TableView`/`ListView` |
| Date picker (`date-picker`) | text input + `dialog` containing a `grid` | typing a date always allowed; arrows by day, PgUp/PgDn by month | `DatePicker`, `DatePicker`, `CalendarDatePicker`, `GtkCalendar`, `DateTimePicker` (Addons) |
| Search (`search`) | `search` landmark, `searchbox` | labelled clear button; result count announced | search tab/toolbar, `SearchBar`, `AutoSuggestBox`, `GtkSearchBar`, `SearchField` |
| Tooltip (`tooltip`) | `tooltip` via `aria-describedby` | hoverable, dismissible (Esc), persistent; never the only label | `.help`, `TooltipBox`, `ToolTip`, tooltip-text, `ToolTip` |
| Progress / loading (`progress`, `spinner`) | `progressbar` with value or busy state | announces start/finish; no infinite spinner without timeout path | `ProgressView`, `LoadingIndicator`/wavy progress, `ProgressRing`, `AdwSpinner`, `BusyIndicator` |
| Empty state (`empty-state`) | heading + explanation + primary action | action focusable; first run, no results, and cleared list each have their own copy | `ContentUnavailableView`, — , — , `AdwStatusPage`, `PlaceholderMessage` |
| Link (`link`) | `link`; in running text underlined | Enter activates (not Space); visited state where returning matters; opens in the same tab unless the user chose otherwise | `Link`, `LinkAnnotation`, `HyperlinkButton`, `GtkLinkButton`, `Kirigami.UrlButton` |
| Accordion / disclosure (`accordion`) | `<details>`/`<summary>`, or a `button` with `aria-expanded` and `aria-controls` | Enter/Space toggles; content stays findable by page search; state not by the chevron alone | `DisclosureGroup`, — , `Expander`, `GtkExpander`/`AdwExpanderRow`, — |
| Popover (`popover`) | `popover` attribute or a non-modal `dialog`, labelled | Esc and light dismiss close; focus returns to the trigger; anchored, flips at the edge | `.popover`, `Popup`, `Flyout`, `GtkPopover`, `Popup` |
| Breadcrumb (`breadcrumb`) | `nav` labelled "Breadcrumb", `aria-current="page"` on the last item | links; long trails truncate in the middle with the full path reachable | — , — , `BreadcrumbBar`, — , — |
| Pagination (`pagination`) | `nav` labelled, `aria-current="page"`, Previous/Next with names | current page not a link; disabled ends say why or hide; phone shows Previous, page n of m, Next | — |
| Slider / range (`range`) | `<input type=range>`, or `slider` with `aria-valuenow` and `aria-valuetext` | arrows, PgUp/PgDn, Home/End; value shown in text; a typed field beside it when precision matters | `Slider`, `Slider`, `Slider`, `GtkScale`, `Slider` |
| File upload (`file-upload`) | `<input type=file>` behind a visible button | drop zone adds to the button, never replaces it; progress, error and remove per file; type and size limits said before the pick | `.fileImporter`, platform picker, `FileOpenPicker`, `GtkFileDialog`, `FileDialog` |
| Alert / banner (`alert`) | `status`; `alert` only when it must interrupt | never leaves on a timer; icon and text, not color alone; its action is a real button | — , — , `InfoBar`, `AdwBanner`, `Kirigami.InlineMessage` |
| Badge / status (`badge`) | text that says the state; a count badge has a name ("3 unread") | not focusable unless it acts; never color alone | `.badge`, `Badge`, `InfoBadge`, — , — |
| Card (`card`) | `article` or a list item; a whole-card link is one `<a>` stretched over the card | other controls inside stay reachable and named; focus ring on the whole card; hover adds, never the only signifier | — |
| Steps (`steps`) | `ol`, `aria-current="step"` | done steps link back without losing input; the step count and name in text | — |
| Form (`form`) | `form` with a labelled submit; error summary for long forms | one primary action named by outcome; pending state and no double submit; focus moves to the first error; closure state after success (`craft/forms.md`) | `Form`, — , `StackPanel` + header controls, `AdwPreferencesPage`, `FormLayout` / FormCard |

## Data views

Every list, table, grid, chart, feed or dashboard region (`UX-S10`):

- **empty** with why and the first action; **loading** as skeleton or progress (no bright shimmer); **error** with what happened and a retry; **partial** (some rows failed or still loading); **success**;
- **overflow:** long names, many items, huge numbers, missing values, each with a planned treatment (wrap, truncate with full text available, paginate or virtualize, an em dash for empty);
- a flow that ends here ends in a closure state.

## Record

Per component built or touched, in Build Notes or the report: rows checked, rows not verifiable here and why. The isolated component review checks the same rows (`quality/review/component.md`). With a library, also write the result into the component file's `## Verification`, add new states to its `## States` table, and set `status: verified` only when every applicable row passed.
