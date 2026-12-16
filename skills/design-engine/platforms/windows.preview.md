# Windows — preview frame

Load this only to draw a preview or check one: the window chrome a preview of a Windows screen draws around the design. Rules, foundations and control metrics are in `platforms/windows.md`; status marks and dates are the same as there.

## Frame

| part | value | status · source |
|---|---|---|
| Window corners and edge | 8; 0 when snapped or maximized; 1 px stroke, elevation 128 | ✓ Geometry, Layering |
| Min size | no system value; set with the window min/max API (WinAppSDK 1.7+); min width ≤ 500 for Snap Layouts, 330 or less recommended | ✓ 1.7 notes, Snap Layouts page |
| Title bar height | 32; `TitleBar` goes to 48 (`TitleBarExpandedHeight`) whenever Content, LeftHeader or RightHeader is set; on a custom title bar set `TitleBarHeightOption.Tall` so caption buttons match 48 | ✓ Title bar design, Title bar customization, WinUI TitleBar |
| Window icon | 16×16, 16 from the left edge (or 16 right of the back button), centered | ✓ Title bar design |
| Title | Caption 12, 16 after the icon, 8 before the subtitle, ellipsis; left padding 2 | ✓ Title bar design, WinUI TitleBar |
| Subtitle | Caption 12 in `TextFillColorSecondary`, 16 before the content | ✓ WinUI TitleBar |
| Back button | glyph E830 `ChromeBack` at 16, full-bleed backplate, 40 wide; pane toggle 40 wide | ✓ Title bar design, WinUI TitleBar |
| Caption buttons | Minimize E921, Maximize E922, Restore E923, Close E8BB (Segoe Fluent Icons); right-anchored, left in RTL; full-bleed backplate; states rest, hover, pressed, active, inactive; Close hover and pressed always use the system color, app button colors do not apply | ✓ Title bar design, Title bar customization |
| Caption button order and size | Minimize, Maximize/Restore, Close, left to right; 46 wide × title bar height; glyph 10; Close hover #C42B1C, white glyph | ◌ (system-drawn, no first-party number) |
| Inactive window | title bar elements at opacity 0.5 (`TitleBarDeactivatedOpacity`); Mica falls back to solid | ✓ WinUI TitleBar, Mica |
| Drag region | all empty space and non-interactive parts, title included; min drag width 48; double-click maximizes; right-click opens the system menu | ✓ Title bar design, WinUI TitleBar, 2.1.3 notes |
| Background | Mica extended into the title bar; caption button backgrounds transparent | ✓ Title bar design |
| Optional layouts | search box centered to the window; person picture left of caption buttons; tabs in the title bar on Mica Alt | ✓ Title bar design, Mica |
| Snap Layouts | open on hover over Maximize or Win+Z; must keep working with a custom title bar: let WinAppSDK windowing draw the caption buttons (Win32: return `HTMAXBUTTON` from `WM_NCHITTEST`) | ✓ Snap Layouts page |
| NavigationView pane | open 320, compact 48; top pane 48; pane toggle 40×36; auto-suggest area 40 | ✓ WinUI NavigationView |
| NavigationView page | header 52 high (page title); content margin 24, 12 in Minimal; content grid top-left 8 in Left modes | ✓ NavigationView page, WinUI NavigationView |
