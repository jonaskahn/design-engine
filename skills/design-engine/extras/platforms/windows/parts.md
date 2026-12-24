# Windows — less common parts, compact density, non-Latin fonts

Metrics for parts not on most screens, the compact density dictionary, and UI fonts for non-Latin scripts. Load only when a preview or build draws one of these parts, uses compact density, or has a non-Latin UI language. Main table and sources: `platforms/windows/look.md` → Control metrics. epx.

## Less common parts

| part | size | padding | radius | icon | target | status · source |
|---|---|---|---|---|---|---|
| SplitButton, DropDownButton | parts 35 wide | 11,6,11,7 | 4, inner edges 0 | n/a | n/a | ✓ · WinUI SplitButton, Geometry |
| AutoSuggestBox | TextBox inside | inner buttons margin 1,3; query button 3,2; header 8 above | 4 | query glyph 12 | n/a | ✓ · WinUI AutoSuggestBox |
| TreeView item | min 28 high | n/a | 4 | n/a | n/a | ✓ · WinUI TreeView |
| TeachingTip | 320 to 336 wide, 40 to 520 high; tail 20 wide × 10 deep | content 12; buttons 12 below, 4 apart | 8; close button 4 | close E711 16 in 40×40 | n/a | ✓ · WinUI TeachingTip; title 14 Semibold, subtitle Regular |
| InfoBadge | dot min 4×4; max 16 high; value text 11 | value margin 4,0,4,2; icon margin 4 | pill | icon 12×8 (Light 12×9) | n/a | ✓ · WinUI InfoBadge |
| ScrollBar | 12 wide; thumb 8, min 30 long | arrow margins 4 | 3 | arrow glyph 8 | n/a | ✓ · WinUI ScrollBar |
| CalendarDatePicker | as TextBox | header 8 above | 4; flyout 8 | glyph in TextFillColorSecondary | n/a | ✓ · WinUI CalendarDatePicker |
| DatePicker, TimePicker | DatePicker 296 to 456 wide, TimePicker 242 to 456; flyout rows 40 | n/a | 4 | n/a | n/a | ✓ · WinUI DatePicker, TimePicker |

- ScrollBar expands after 0.4 s of hover, contracts after 2 s; expand and contract 167 ms on (0,0,0,1), color 83 ms ✓ WinUI ScrollBar_themeresources. Rest-state (collapsed) indicator width ◌.

## Compact density

`Microsoft.UI.Xaml/DensityStyles/Compact.xaml`: TextBox min 24 (padding 2,2,6,1), ComboBox min 24 (padding 12,1,0,3), ListView item 32, TreeView item 24, NavigationView left item 32, Date/TimePicker host padding 0,1,0,2; buttons and toggles unchanged ✓ WinUI Compact.xaml.

## Non-Latin UI fonts

- `XamlAutoFontFamily` resolves to Segoe UI Variable only when the UI language's script is Latin; other scripts get Segoe UI with font fallback, Japanese and Korean their UI font ✓ WinUI PALFontAndScriptServices.cpp.
- Non-Latin UI fonts: Yu Gothic UI, Malgun Gothic, Microsoft YaHei UI, Microsoft JhengHei UI, Nirmala UI, Leelawadee UI, Segoe UI (Arabic, Hebrew, Armenian, Georgian), Ebrima, Gadugi, Myanmar Text ✓ Typography.
