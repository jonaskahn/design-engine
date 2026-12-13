# Component Checklist

Run for every component designed, built, or touched. A row that does not apply is skipped, not faked. Platform-specific values come from the active platform profile.

## For every component

- **Anatomy:** named parts (container, label, icon, supporting text, indicator) and which are optional.
- **States:** default, hover (pointer platforms only, never the only signifier), focus-visible, pressed, selected/checked, disabled (with the reason visible or announced), pending, success, error, empty, read-only — only those that can occur, but never omit one that can.
- **Signifier:** looks interactive without hover, through shape, fill, underline, chevron, or container; a static element never borrows those cues (`UX-H3`). On web it is a real `<button>`, `<a>`, or form control, not a clickable `div` (scanner `div-button`).
- **Feedback:** a pressed or selected state under 0.1 s; an action that can take over 1 s shows a pending state and blocks double activation; one that can fail shows a failure state with a next step (`UX-H6`).
- **Destructive variant:** undo (preferred) or a confirmation naming the object and consequence, with the destructive control never default-focused and styled the platform's destructive way (`UX-H7`).
- **Hierarchy:** at most one primary variant per view or region; secondary and tertiary variants are visibly quieter (`UX-S1`).
- **Tokens:** every color, size, radius, and spacing value comes from DESIGN.md or the platform's system resources; no raw values.
- **Target size:** 24 CSS px web minimum · 44 pt Apple touch · 48 dp Android · platform control sizes on desktop (`UX-F1`). State is never carried by color alone (`UX-F2`).
- **Spacing:** values from the token scale; space between groups larger than space within them (`UX-S6`).
- **Text:** survives 200% text scale / Dynamic Type accessibility sizes / Android font scale without clipping or overlap; long and localized strings (≈ 35% longer) wrap or truncate deliberately.
- **Themes:** light, dark, high/increased contrast; on Apple 27 also Reduce Transparency and the glass slider extremes.
- **Motion:** inherits the platform's native motion where the component has one; custom motion uses DESIGN.md or platform motion tokens; can be interrupted mid-animation; enter and exit are both defined (exit faster); no overshoot on opacity or color; a reduced-motion replacement that keeps the state change visible (`motion.md` §3).
- **Comfort:** padding on every side, text size, and leading come from the project's tokens and fit its density level; text and background avoid the pure black and white extremes (`comfort.md`). The scanner's ◐ findings for the component are read and answered, or recorded as a deliberate exception.
- **Icons:** from the project's one set at a size from its ramp; every icon matches the component’s Icon slots at the project’s level, with no missing glyph or unapproved exception; an icon-only control has an accessible name and a tooltip on pointer platforms (`UX-F4`); a selected state changes fill or glyph, not only color (`iconography.md`).
- **Direction:** mirrors correctly in RTL when localization is in scope, directional icons included and media icons not.
- **Market:** dates, numbers, currency, names, and addresses follow the Market line's locale (`markets.md`).
- **Semantics:** correct role, accessible name, state exposed to assistive tech (ARIA on web; accessibility traits/labels natively).
- **Keyboard:** reachable, operable, visible focus, logical order.
- **Slop:** no Hard tell (a border on all four sides or none, no emoji icon, no invented proof); every soft tell it uses is in the ledger's Deliberate exceptions; it follows the ledger's rejected defaults. The scanner (`slop-gate.md` §1) passes on its file.

## Per component

| Component | Role / semantics | Keyboard and behavior | Native equivalent |
|---|---|---|---|
| Button / icon button | `button`; icon-only needs an accessible name | Enter/Space; loading keeps width and announces | SwiftUI `Button`, Compose `Button`/`IconButton`, WinUI `Button`, GTK `GtkButton`, QQC2 `Button` |
| Toggle / switch | `switch` or `aria-pressed` | Space toggles; state not by color alone | `Toggle`, `Switch`, `ToggleSwitch`, `AdwSwitchRow`, `Switch` |
| Checkbox / radio | `checkbox` (tri-state `mixed`), `radiogroup` | Space checks; arrows move within a group | platform checkbox / radio |
| Text field | real visible label (never placeholder-as-label, `UX-H4`), required/optional in text, `aria-describedby` for help and error, `aria-invalid` | right input type, `inputmode`, and autocomplete tokens; tolerant formats; validate on blur for high-error fields only; error next to the field in text with a fix, input kept; paste allowed (`forms.md`) | `TextField`, `OutlinedTextField`, `TextBox`, `AdwEntryRow`, `TextField` |
| Select / combobox | native `<select>`, or `combobox` + `listbox`, `aria-expanded`, `aria-activedescendant` | Alt+Down opens; arrows, Home/End, type-ahead; Esc closes | `Picker`/`Menu`, `ExposedDropdownMenu`, `ComboBox`, `AdwComboRow`, `ComboBox` |
| Tabs / segmented | `tablist` / `tab` / `tabpanel`, `aria-selected` | arrows move; Home/End; choose auto vs manual activation | segmented control, `TabRow`/`ButtonGroup`, `SelectorBar`/`TabView`, `AdwViewSwitcher`, `TabBar` |
| Navigation (bar, rail, drawer, sidebar) | `navigation` landmark, `aria-current="page"` | max 5 bar destinations; modal drawer traps focus | tab bar / sidebar, `NavigationBar`/`Rail`, `NavigationView`, `AdwSidebar`/`AdwViewSwitcherBar`, GlobalDrawer / PageRow |
| Dialog / sheet | `dialog` + `aria-modal`, labelled | focus in, returns on close; Esc closes; not obscured; sheets have grabber and detents; buttons in the platform's order via its own button box; a destructive confirmation names the object and repeats the verb on its button, and Cancel is the default focus | `.sheet`/`.alert`, `ModalBottomSheet`/`AlertDialog`, `ContentDialog`, `AdwDialog`/`AdwAlertDialog`, `Kirigami.Dialog` |
| Menu / menu button | `menu` / `menuitem`; trigger `aria-haspopup`, `aria-expanded` | arrows, Home/End, type-ahead; Esc returns focus | `Menu`, `DropdownMenu`, `MenuFlyout`, `GtkPopoverMenu`, `Menu` |
| Toast / snackbar | `status` (polite) or `alert` | never sole carrier of critical info; long enough or pausable (pauses on hover and focus); action keyboard-reachable; an Undo toast lasts at least the platform default, and a costly delete stays recoverable elsewhere | — , `Snackbar`, `InfoBar`, `AdwToast`, `InlineMessage`/`showPassiveNotification` |
| Table / grid / list | `table` or `grid` with headers; `listbox` when selectable | grid arrow navigation; sortable headers expose `aria-sort` | `Table`/`List`, `LazyColumn`, `ListView`/`ItemsView`, `GtkColumnView`/boxed list, `TableView`/`ListView` |
| Date picker | text input + `dialog` containing a `grid` | typing a date always allowed; arrows by day, PgUp/PgDn by month | `DatePicker`, `DatePicker`, `CalendarDatePicker`, `GtkCalendar`, `DateTimePicker` (Addons) |
| Search | `search` landmark, `searchbox` | labelled clear button; result count announced | search tab/toolbar, `SearchBar`, `AutoSuggestBox`, `GtkSearchBar`, `SearchField` |
| Tooltip | `tooltip` via `aria-describedby` | hoverable, dismissible (Esc), persistent; never the only label | `.help`, `TooltipBox`, `ToolTip`, tooltip-text, `ToolTip` |
| Progress / loading | `progressbar` with value or busy state | announces start/finish; no infinite spinner without timeout path | `ProgressView`, `LoadingIndicator`/wavy progress, `ProgressRing`, `AdwSpinner`, `BusyIndicator` |
| Empty state | heading + explanation + primary action | action focusable; first run, no results, and cleared list each have their own copy | `ContentUnavailableView`, — , — , `AdwStatusPage`, `PlaceholderMessage` |
| Form | `form` with a labelled submit; error summary for long forms | one primary action named by outcome; pending state and no double submit; focus moves to the first error; closure state after success (`forms.md`) | `Form`, — , `StackPanel` + header controls, `AdwPreferencesPage`, `FormLayout` / FormCard |

## Data views

Every list, table, grid, chart, feed, or dashboard region (`UX-S10`):

- **empty** with why and the first action; **loading** as a skeleton or progress (no bright shimmer, `anti-slop.md`); **error** with what happened and a retry; **partial** (some rows failed or still loading); **success**;
- **overflow:** long names, many items, huge numbers, and missing values each have a planned treatment (wrap, truncate with full text available, paginate or virtualize, an em dash for empty);
- a flow that ends here ends in a closure state (P9).

## Record

For each component built or touched, record in Build Notes or the final report: which rows were checked, which were not verifiable here and why. When the project has a library, also write the result into the component file's `## Verification` section, update its `## States` table with any state added, and set its status to `verified` only when every applicable row passed.
