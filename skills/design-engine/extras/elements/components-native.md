# Components: native equivalents

Load when a target is native. Keyed by catalog id (`elements/components.md` → Per component). Columns: iOS, Android, Windows, GNOME, KDE; — means no direct equivalent. macOS: `platforms/macos/look.md` → Native parts.

Under a custom look, a custom part replaces the native one but keeps its duties: role, name, states, target size, focus and keyboard (`platforms/duties/all.md`).

## Native equivalents

| id | iOS | Android | Windows | GNOME | KDE |
|---|---|---|---|---|---|
| `button`, `icon-button` | SwiftUI `Button` | Compose `Button`/`IconButton` | WinUI `Button` | GTK `GtkButton` | QQC2 `Button` |
| `switch` | `Toggle` | `Switch` | `ToggleSwitch` | `AdwSwitchRow` | `Switch` |
| `text-field`, `textarea` | `TextField` | `OutlinedTextField` | `TextBox` | `AdwEntryRow` | `TextField` |
| `select`, `combobox` | `Picker`/`Menu` | `ExposedDropdownMenu` | `ComboBox` | `AdwComboRow` | `ComboBox` |
| `tabs`, `segmented` | segmented control | `TabRow`/`SegmentedButton` | `SelectorBar`/`TabView` | `AdwViewSwitcher`/`AdwToggleGroup` | `TabBar` |
| `top-bar`, `bottom-bar`, `sidebar`, `drawer` | tab bar / sidebar | `ShortNavigationBar`/`WideNavigationRail` | `NavigationView` | `AdwSidebar`/`AdwViewSwitcherBar` | GlobalDrawer / PageRow |
| `dialog` | `.sheet`/`.alert` | `ModalBottomSheet`/`AlertDialog` | `ContentDialog` | `AdwDialog`/`AdwAlertDialog` | `Kirigami.Dialog` |
| `menu` | `Menu` | `DropdownMenu` | `MenuFlyout` | `GtkPopoverMenu` | `Menu` |
| `toast` | — | `Snackbar` | `InfoBar` | `AdwToast` | `InlineMessage`/`showPassiveNotification` |
| `table`, `list` | `Table`/`List` | `LazyColumn` | `ListView`/`ItemsView` | `GtkColumnView`/boxed list | `TableView`/`ListView` |
| `date-picker` | `DatePicker` | `DatePicker` | `CalendarDatePicker` | `GtkCalendar` | `DateTimePicker` (Addons) |
| `search` | search tab/toolbar | `SearchBar` | `AutoSuggestBox` | `GtkSearchBar` | `SearchField` |
| `tooltip` | `.help` | `TooltipBox` | `ToolTip` | tooltip-text | `ToolTip` |
| `progress`, `spinner` | `ProgressView` | `LoadingIndicator`/wavy progress | `ProgressRing` | `AdwSpinner` | `BusyIndicator` |
| `empty-state` | `ContentUnavailableView` | — | — | `AdwStatusPage` | `PlaceholderMessage` |
| `link` | `Link` | `LinkAnnotation` | `HyperlinkButton` | `GtkLinkButton` | `Kirigami.UrlButton` |
| `accordion` | `DisclosureGroup` | — | `Expander` | `GtkExpander`/`AdwExpanderRow` | — |
| `popover` | `.popover` | `Popup` | `Flyout` | `GtkPopover` | `Popup` |
| `breadcrumb` | — | — | `BreadcrumbBar` | — | `pageStack` breadcrumbs |
| `card` | — | `Card`/`ElevatedCard`/`OutlinedCard` | — | `.card` style class | `Kirigami.Card` |
| `range` | `Slider` | `Slider` | `Slider` | `GtkScale` | `Slider` |
| `file-upload` | `.fileImporter` | platform picker | `FileOpenPicker` | `GtkFileDialog` | `FileDialog` |
| `alert` | — | — | `InfoBar` | `AdwBanner` | `Kirigami.InlineMessage` |
| `badge` | `.badge` | `Badge` | `InfoBadge` | — | — |
| `form` | `Form` | — | `StackPanel` + header controls | `AdwPreferencesPage` | `FormLayout` / FormCard |

`checkbox`, `radio`: platform checkbox / radio on every target but iOS. iOS has neither: `Toggle` for on/off, checkmark list rows or `Picker` for one of many (`platforms/ios/look.md` → Control metrics). `pagination`, `steps`: no native equivalent listed.
