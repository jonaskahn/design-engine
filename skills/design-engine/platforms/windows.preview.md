# Windows — preview frame

Window chrome for Windows previews; load only to draw or check one. Rules, metrics, status marks and dates: `platforms/windows.md`.

## Frame

- **Window corners and edge:** 8; 0 snapped or maximized; 1 px stroke, elevation 128. ✓ Geometry, Layering
- **Min size:** no system value; set via window min/max API (WinAppSDK 1.7+); min width ≤ 500 for Snap Layouts, 330 or less recommended. ✓ 1.7 notes, Snap Layouts page
- **Title bar height:** 32; `TitleBar` 48 (`TitleBarExpandedHeight`) when Content, LeftHeader or RightHeader is set; custom title bar: set `TitleBarHeightOption.Tall` so caption buttons match 48. ✓ Title bar design, Title bar customization, WinUI TitleBar
- **Window icon:** 16×16, 16 from left edge (or 16 right of back button), centered. ✓ Title bar design
- **Title:** Caption 12, 16 after icon, 8 before subtitle, ellipsis; left padding 2. ✓ Title bar design, WinUI TitleBar
- **Subtitle:** Caption 12 in `TextFillColorSecondary`, 16 before content. ✓ WinUI TitleBar
- **Back button:** glyph E830 `ChromeBack` at 16, full-bleed backplate, 40 wide; pane toggle 40 wide. ✓ Title bar design, WinUI TitleBar
- **Caption buttons:** Minimize E921, Maximize E922, Restore E923, Close E8BB (Segoe Fluent Icons); right-anchored, left in RTL; full-bleed backplate; states rest, hover, pressed, active, inactive; Close hover and pressed always use the system color, app button colors don't apply. ✓ Title bar design, Title bar customization
- **Caption button order and size:** Minimize, Maximize/Restore, Close, left to right; 46 wide × title bar height; glyph 10; Close hover #C42B1C, white glyph. ◌ (system-drawn, no first-party number)
- **Inactive window:** title bar elements opacity 0.5 (`TitleBarDeactivatedOpacity`); Mica falls back to solid. ✓ WinUI TitleBar, Mica
- **Drag region:** all empty and non-interactive parts, title included; min drag width 48; double-click maximizes; right-click opens system menu. ✓ Title bar design, WinUI TitleBar, 2.1.3 notes
- **Background:** Mica extends into title bar; caption button backgrounds transparent. ✓ Title bar design
- **Optional layouts:** search box centered on window; person picture left of caption buttons; tabs in title bar on Mica Alt. ✓ Title bar design, Mica
- **Snap Layouts:** open on Maximize hover or Win+Z; must work with a custom title bar: let WinAppSDK windowing draw caption buttons (Win32: return `HTMAXBUTTON` from `WM_NCHITTEST`). ✓ Snap Layouts page
- **NavigationView pane:** open 320, compact 48; top pane 48; pane toggle 40×36; auto-suggest area 40. ✓ WinUI NavigationView
- **NavigationView page:** header 52 (page title); content margin 24, 12 in Minimal; content grid top-left 8 in Left modes. ✓ NavigationView page, WinUI NavigationView
