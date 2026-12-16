# Component checklist

Run on every component designed, built or touched. Skip rows that don't apply; never fake one. Platform values: active profile.

## Every component

- **Anatomy:** named parts (container, label, icon, supporting text, indicator), marked optional where they are.
- **States:** default, hover (pointer only, never only signifier), focus-visible, pressed, selected or checked, disabled (reason visible or announced), pending, success, error, empty, read-only. Only those that can occur, but never omit one that can.
- **Signifier:** `UX-H3`. Web: real `<button>`, `<a>` or form control, never clickable `div` (`div-button`).
- **Feedback:** `UX-H6`; over 1 s also block double activation.
- **Destructive variant:** `UX-H7`.
- **Hierarchy:** `UX-S1`.
- **Tokens:** every color, size, radius and spacing value from DESIGN.md or platform resources. No raw values.
- **Target size:** `UX-F1`. Native: drawn control follows `platforms/<platform>.md` → Control metrics; hit area larger than drawn control only where platform's own control does that. State never by color alone (`UX-F2`).
- **Spacing:** `UX-S6`, judged on rendered value, not rule that set it.
- **Text:** survives 200% text, Dynamic Type accessibility sizes and Android font scale, no clipping or overlap. Long and localized strings (`TEXT.expansion`, scanner tables) wrap or truncate on purpose.
- **Fit:** content stays inside its control at every text size in matrix. Plan each label's longest real or localized string: wrap (list rows, alerts, body), ellipsis with full text in accessible name (bars, buttons, chips, tabs), or more room (stacked buttons, sheet footer turning vertical). Never `nowrap` with no overflow rule. Icon size, gap and side padding come from control's metric and stay fixed: label gives way, not padding. The probe's fit check runs in every state.
- **Themes:** light, dark, high or increased contrast. Apple 27: Reduce Transparency and glass slider extremes.
- **Motion:** native where component has one; custom motion per `craft/motion.md` → Eye comfort (tokens, interruptible, enter and exit, reduced-motion replacement).
- **Comfort:** `UX-S13` and `craft/comfort.md` → Principles. No reset, global rule or inline `style` decides look (`cascade-floor`). Answer scanner and probe findings or record exception (`quality/verify.md` → Probe).
- **Icons:** `craft/icons.md`: one set, ramp size, component's Icon slots at project level, Icon-only, States.
- **Direction:** mirrors in RTL when localization is in scope (`craft/icons.md` → Direction).
- **Market:** dates, numbers, currency, names, addresses follow Market line's locale.
- **Semantics:** correct role, accessible name, state exposed to assistive tech.
- **Keyboard:** reachable, operable, visible focus, logical order.
- **Slop:** no Hard tell; each soft tell used is recorded exception; ledger's rejected defaults followed; scanner passes on its file.

## Per component

Component list, states and sheet tier: `apps/web/component-sheet.md` → Catalog (`scripts/sheet-check.mjs` reads it). This table adds role, keyboard and native equivalents (iOS, Android, Windows, GNOME, KDE), keyed by catalog id.

| Component | Role / semantics | Keyboard and behavior | Native equivalent |
|---|---|---|---|
| Button / icon button (`button`, `icon-button`) | `button`; icon-only needs accessible name | Enter/Space; loading keeps width and announces | SwiftUI `Button`, Compose `Button`/`IconButton`, WinUI `Button`, GTK `GtkButton`, QQC2 `Button` |
| Toggle / switch (`switch`) | `switch` or `aria-pressed` | Space toggles; state not by color alone | `Toggle`, `Switch`, `ToggleSwitch`, `AdwSwitchRow`, `Switch` |
| Checkbox / radio (`checkbox`, `radio`) | `checkbox` (tri-state `mixed`), `radiogroup` | Space checks; arrows move within group | platform checkbox / radio |
| Text field (`text-field`, `textarea`) | visible label (never placeholder-as-label, `UX-H4`), required/optional in text, `aria-describedby` for help and error, `aria-invalid` | `craft/forms.md` | `TextField`, `OutlinedTextField`, `TextBox`, `AdwEntryRow`, `TextField` |
| Select / combobox (`select`, `combobox`) | native `<select>`, or `combobox` + `listbox`, `aria-expanded`, `aria-activedescendant` | Alt+Down opens; arrows, Home/End, type-ahead; Esc closes | `Picker`/`Menu`, `ExposedDropdownMenu`, `ComboBox`, `AdwComboRow`, `ComboBox` |
| Tabs / segmented (`tabs`, `segmented`) | `tablist` / `tab` / `tabpanel`, `aria-selected` | arrows move; Home/End; choose auto vs manual activation | segmented control, `TabRow`/`ButtonGroup`, `SelectorBar`/`TabView`, `AdwViewSwitcher`, `TabBar` |
| Navigation (`top-bar`, `bottom-bar`, `sidebar`, `drawer`) | `navigation` landmark, `aria-current="page"` | tab or bottom bar: platform's destination count (`platforms/<os>.md`); menus and sidebars uncapped (`craft/ux-rules.md` → Rulings); modal drawer traps focus | tab bar / sidebar, `NavigationBar`/`Rail`, `NavigationView`, `AdwSidebar`/`AdwViewSwitcherBar`, GlobalDrawer / PageRow |
| Dialog / sheet (`dialog`) | `dialog` + `aria-modal`, labelled | focus in, returns on close; Esc closes; not obscured; sheets have grabber and detents; buttons in platform order via its own button box; destructive confirmation names object, repeats verb on its button, and Cancel takes default focus | `.sheet`/`.alert`, `ModalBottomSheet`/`AlertDialog`, `ContentDialog`, `AdwDialog`/`AdwAlertDialog`, `Kirigami.Dialog` |
| Menu / menu button (`menu`) | `menu` / `menuitem`; trigger `aria-haspopup`, `aria-expanded` | arrows, Home/End, type-ahead; Esc returns focus | `Menu`, `DropdownMenu`, `MenuFlyout`, `GtkPopoverMenu`, `Menu` |
| Toast / snackbar (`toast`) | `status` (polite) or `alert` | never sole carrier of critical info; long enough or pausable (pauses on hover and focus); action keyboard-reachable; Undo toast lasts at least platform default; costly delete stays recoverable elsewhere | — , `Snackbar`, `InfoBar`, `AdwToast`, `InlineMessage`/`showPassiveNotification` |
| Table / grid / list (`table`, `list`) | `table` or `grid` with headers; `listbox` when selectable | grid arrow navigation; sortable headers expose `aria-sort` | `Table`/`List`, `LazyColumn`, `ListView`/`ItemsView`, `GtkColumnView`/boxed list, `TableView`/`ListView` |
| Date picker (`date-picker`) | text input + `dialog` holding a `grid` | typing date always allowed; arrows by day, PgUp/PgDn by month | `DatePicker`, `DatePicker`, `CalendarDatePicker`, `GtkCalendar`, `DateTimePicker` (Addons) |
| Search (`search`) | `search` landmark, `searchbox` | labelled clear button; result count announced | search tab/toolbar, `SearchBar`, `AutoSuggestBox`, `GtkSearchBar`, `SearchField` |
| Tooltip (`tooltip`) | `tooltip` via `aria-describedby` | hoverable, dismissible (Esc), persistent; never only label | `.help`, `TooltipBox`, `ToolTip`, tooltip-text, `ToolTip` |
| Progress / loading (`progress`, `spinner`) | `progressbar` with value or busy state | announces start/finish; no infinite spinner without timeout path | `ProgressView`, `LoadingIndicator`/wavy progress, `ProgressRing`, `AdwSpinner`, `BusyIndicator` |
| Empty state (`empty-state`) | heading + explanation + primary action | action focusable; first run, no results and cleared list each have own copy | `ContentUnavailableView`, — , — , `AdwStatusPage`, `PlaceholderMessage` |
| Link (`link`) | `link`; underlined in running text | Enter activates (not Space); visited state where returning matters; same tab unless user chose otherwise | `Link`, `LinkAnnotation`, `HyperlinkButton`, `GtkLinkButton`, `Kirigami.UrlButton` |
| Accordion / disclosure (`accordion`) | `<details>`/`<summary>`, or a `button` with `aria-expanded` and `aria-controls` | Enter/Space toggles; content stays findable by page search; state not by chevron alone | `DisclosureGroup`, — , `Expander`, `GtkExpander`/`AdwExpanderRow`, — |
| Popover (`popover`) | `popover` attribute or non-modal `dialog`, labelled | Esc and light dismiss close; focus returns to trigger; anchored, flips at edge | `.popover`, `Popup`, `Flyout`, `GtkPopover`, `Popup` |
| Breadcrumb (`breadcrumb`) | `nav` labelled "Breadcrumb", `aria-current="page"` on last item | links; long trails truncate in middle, full path reachable | — , — , `BreadcrumbBar`, — , — |
| Pagination (`pagination`) | labelled `nav`, `aria-current="page"`, named Previous/Next | current page not link; disabled ends say why or hide; phone shows Previous, page n of m, Next | — |
| Slider / range (`range`) | `<input type=range>`, or `slider` with `aria-valuenow` and `aria-valuetext` | arrows, PgUp/PgDn, Home/End; value shown in text; typed field beside it when precision matters | `Slider`, `Slider`, `Slider`, `GtkScale`, `Slider` |
| File upload (`file-upload`) | `<input type=file>` behind visible button | drop zone adds to button, never replaces it; progress, error and remove per file; type and size limits said before pick | `.fileImporter`, platform picker, `FileOpenPicker`, `GtkFileDialog`, `FileDialog` |
| Alert / banner (`alert`) | `status`; `alert` only when it must interrupt | never leaves on timer; icon and text, not color alone; its action is real button | — , — , `InfoBar`, `AdwBanner`, `Kirigami.InlineMessage` |
| Badge / status (`badge`) | text that says state; count badge has name ("3 unread") | not focusable unless it acts; never color alone | `.badge`, `Badge`, `InfoBadge`, — , — |
| Card (`card`) | `article` or list item; whole-card link is one `<a>` stretched over card | other controls inside stay reachable and named; focus ring on whole card; hover adds, never only signifier | — |
| Steps (`steps`) | `ol`, `aria-current="step"` | done steps link back without losing input; step count and name in text | — |
| Form (`form`) | `form` with labelled submit; error summary for long forms | `craft/forms.md` | `Form`, — , `StackPanel` + header controls, `AdwPreferencesPage`, `FormLayout` / FormCard |

## Data views

Every list, table, grid, chart, feed or dashboard region (`UX-S10`):

- **empty** with why and first action; **loading** as skeleton or progress (no bright shimmer); **error** with what happened and retry; **partial** (some rows failed or still loading); **success**;
- **overflow:** long names, many items, huge numbers, missing values, each with planned treatment (wrap, truncate with full text available, paginate or virtualize, em dash for empty);
- flow that ends here ends in closure state.

## Record

Per component built or touched, in Build Notes or report: rows checked, rows not verifiable here and why. The isolated component review checks same rows (`quality/review/component.md`). With library, also write result into component file's `## Verification`, add new states to its `## States` table, and set `status: verified` only when every applicable row passed.
