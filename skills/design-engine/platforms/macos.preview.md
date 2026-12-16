# macOS — preview frame

Load this only to draw a preview or check one: the window chrome a preview of a macOS screen draws around the design. Rules, foundations and control metrics are in `platforms/macos.md`; status marks and dates are the same as there.

## Frame

Window chrome a preview draws (✓ HIG Windows, HIG Toolbars unless marked):
- Frame above the body: title bar plus optional toolbar, rarely a bottom bar.
- Menu bar: 24 pt tall ✓ HIG The menu bar. Order: Apple menu, app menu, File, Edit, Format, View, app-specific menus, Window, Help; menu bar extras trailing.
- Split view: thin divider, 1 pt ✓ HIG Split views. Sidebar preferred width 15% of the split view ✓ `NSSplitViewItem(sidebarWithViewController:)`. Inspector 270 pt, not resizable by default ✓ `NSSplitViewItem(inspectorWithViewController:)` (macOS 14+). Set pane minimums that keep the divider visible.
- Traffic lights close, minimize, zoom at the top-leading edge. ◌ about 12 pt circles about 8 pt apart (pre-26): measure in the UI Kit.
- Toolbar order: leading = back or sidebar toggle, then title (optional document menu); center = customizable items that collapse into the system overflow menu; trailing = always-visible items, inspector toggle, search, More menu, the one prominent action.
- Scroll edge effect under a title bar with a free-floating title resolves to hard edge ✓ WWDC26 289.
- Inactive window: gray traffic lights, no vibrancy, dimmed icons and text (`appearsActive`) ✓ WWDC26 269.
- Corner radius: look up. Shadows: system-drawn, no values; stronger on the active window in 27 *(secondary)*.
- Minimum window size: not published, look up.
- Full screen, tiling and resizing are system behavior ✓ 27 release notes. Never break them with custom chrome.
- Device bezels for presentation frames: Mac product bezels in Apple Design Resources (MacBook Air M5, MacBook Pro M5, MacBook Neo, iMac) ✓.
