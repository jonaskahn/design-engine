# macOS — preview frame

Window chrome for macOS previews; load only to draw or check one. Rules, metrics, status marks and dates: `platforms/macos/look.md`.

## Frame

✓ HIG Windows, HIG Toolbars unless marked.

- Above the body: title bar, optional toolbar, rarely bottom bar.
- Menu bar 24 pt ✓ HIG The menu bar. Order: Apple menu, app menu, File, Edit, Format, View, app menus, Window, Help; extras trailing.
- Split view: 1 pt divider ✓ HIG Split views. Sidebar preferred width 15% of split view ✓ `NSSplitViewItem(sidebarWithViewController:)`. Inspector 270 pt, not resizable by default ✓ `NSSplitViewItem(inspectorWithViewController:)` (macOS 14+). Pane minimums must keep the divider visible.
- Traffic lights (close, minimize, zoom) top-leading. ◌ about 12 pt circles, about 8 pt apart (pre-26): measure in UI Kit.
- Toolbar order. Leading: back or sidebar toggle, then title (optional document menu). Center: customizable items, collapsing into system overflow. Trailing: always-visible items, inspector toggle, search, More menu, one prominent action.
- Scroll edge effect under a title bar with a free-floating title: hard edge ✓ WWDC26 289.
- Inactive window: gray traffic lights, no vibrancy, dimmed icons, text (`appearsActive`) ✓ WWDC26 269.
- Corner radius: look up. Shadows: system-drawn, no values; stronger on active window in 27 *(secondary)*.
- Minimum window size: not published; look up.
- Full screen, tiling, resizing: system behavior ✓ 27 release notes. Never break them with custom chrome.
- Presentation-frame bezels: Apple Design Resources (MacBook Air M5, MacBook Pro M5, MacBook Neo, iMac) ✓.
