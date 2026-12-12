# Component Checklist

Run for every component designed, built, or touched. A row that does not apply is skipped, not faked. Platform-specific values come from the active platform profile.

## For every component

- **Anatomy:** named parts (container, label, icon, supporting text, indicator) and which are optional.
- **States:** default, hover (pointer platforms), focus-visible, pressed, selected/checked, disabled, loading, error, empty, read-only — only those that can occur, but never omit one that can.
- **Tokens:** every color, size, radius, and spacing value comes from DESIGN.md or the platform's system resources; no raw values.
- **Target size:** 24 CSS px web minimum · 44 pt Apple touch · 48 dp Android · platform control sizes on desktop.
- **Text:** survives 200% text scale / Dynamic Type accessibility sizes / Android font scale without clipping or overlap; long and localized strings (≈ 35% longer) wrap or truncate deliberately.
- **Themes:** light, dark, high/increased contrast; on Apple 27 also Reduce Transparency and the glass slider extremes.
- **Motion:** inherits the platform's native motion where the component has one; custom motion uses DESIGN.md or platform motion tokens; can be interrupted mid-animation; enter and exit are both defined (exit faster); no overshoot on opacity or color; a reduced-motion replacement that keeps the state change visible (`motion.md` §3).
- **Direction:** mirrors correctly in RTL when localization is in scope.
- **Semantics:** correct role, accessible name, state exposed to assistive tech (ARIA on web; accessibility traits/labels natively).
- **Keyboard:** reachable, operable, visible focus, logical order.
- **Slop:** no Hard tell (a border on all four sides or none, no emoji icon, no invented proof); every soft tell it uses is in the ledger's Deliberate exceptions; it follows the ledger's rejected defaults. The scanner (`slop-gate.md` §1) passes on its file.

## Per component

| Component | Role / semantics | Keyboard and behavior | Native equivalent |
|---|---|---|---|
| Button / icon button | `button`; icon-only needs an accessible name | Enter/Space; loading keeps width and announces | SwiftUI `Button`, Compose `Button`/`IconButton`, WinUI `Button`, GTK `GtkButton`, QQC2 `Button` |
| Toggle / switch | `switch` or `aria-pressed` | Space toggles; state not by color alone | `Toggle`, `Switch`, `ToggleSwitch`, `AdwSwitchRow`, `Switch` |
| Checkbox / radio | `checkbox` (tri-state `mixed`), `radiogroup` | Space checks; arrows move within a group | platform checkbox / radio |
| Text field | real label (never placeholder-as-label), `aria-describedby` for help and error | error in text with a suggestion; autocomplete tokens; paste allowed | `TextField`, `OutlinedTextField`, `TextBox`, `AdwEntryRow`, `TextField` |
| Select / combobox | native `<select>`, or `combobox` + `listbox`, `aria-expanded`, `aria-activedescendant` | Alt+Down opens; arrows, Home/End, type-ahead; Esc closes | `Picker`/`Menu`, `ExposedDropdownMenu`, `ComboBox`, `AdwComboRow`, `ComboBox` |
| Tabs / segmented | `tablist` / `tab` / `tabpanel`, `aria-selected` | arrows move; Home/End; choose auto vs manual activation | segmented control, `TabRow`/`ButtonGroup`, `SelectorBar`/`TabView`, `AdwViewSwitcher`, `TabBar` |
| Navigation (bar, rail, drawer, sidebar) | `navigation` landmark, `aria-current="page"` | max 5 bar destinations; modal drawer traps focus | tab bar / sidebar, `NavigationBar`/`Rail`, `NavigationView`, `AdwSidebar`/`AdwViewSwitcherBar`, GlobalDrawer / PageRow |
| Dialog / sheet | `dialog` + `aria-modal`, labelled | focus in, returns on close; Esc closes; not obscured; sheets have grabber and detents | `.sheet`/`.alert`, `ModalBottomSheet`/`AlertDialog`, `ContentDialog`, `AdwDialog`/`AdwAlertDialog`, `Kirigami.Dialog` |
| Menu / menu button | `menu` / `menuitem`; trigger `aria-haspopup`, `aria-expanded` | arrows, Home/End, type-ahead; Esc returns focus | `Menu`, `DropdownMenu`, `MenuFlyout`, `GtkPopoverMenu`, `Menu` |
| Toast / snackbar | `status` (polite) or `alert` | never sole carrier of critical info; long enough or pausable; action keyboard-reachable | — , `Snackbar`, `InfoBar`, `AdwToast`, `InlineMessage`/`showPassiveNotification` |
| Table / grid / list | `table` or `grid` with headers; `listbox` when selectable | grid arrow navigation; sortable headers expose `aria-sort` | `Table`/`List`, `LazyColumn`, `ListView`/`ItemsView`, `GtkColumnView`/boxed list, `TableView`/`ListView` |
| Date picker | text input + `dialog` containing a `grid` | typing a date always allowed; arrows by day, PgUp/PgDn by month | `DatePicker`, `DatePicker`, `CalendarDatePicker`, `GtkCalendar`, `DateTimePicker` (Addons) |
| Search | `search` landmark, `searchbox` | labelled clear button; result count announced | search tab/toolbar, `SearchBar`, `AutoSuggestBox`, `GtkSearchBar`, `SearchField` |
| Tooltip | `tooltip` via `aria-describedby` | hoverable, dismissible (Esc), persistent; never the only label | `.help`, `TooltipBox`, `ToolTip`, tooltip-text, `ToolTip` |
| Progress / loading | `progressbar` with value or busy state | announces start/finish; no infinite spinner without timeout path | `ProgressView`, `LoadingIndicator`/wavy progress, `ProgressRing`, `AdwSpinner`, `BusyIndicator` |
| Empty state | heading + explanation + primary action | action focusable | `ContentUnavailableView`, — , — , `AdwStatusPage`, `PlaceholderMessage` |

## Record

For each component built or touched, record in Build Notes or the final report: which rows were checked, which were not verifiable here and why. When the project has a library, also write the result into the component file's `## Verification` section, update its `## States` table with any state added, and set its status to `verified` only when every applicable row passed.
