# Qt — preview frame

Window chrome for Qt previews; load only to draw or check one. Rules, metrics, status marks and dates: `extras/platforms/qt/look.md`.

## Frame

- Qt draws no window chrome. Title bar, caption buttons and order, corners, minimum size, window materials come from the OS file: DWM (Windows), traffic lights (macOS), compositor decorations (Linux; Wayland prefers server-side since 6.11). ✓
- Content under the title bar: `Qt.ExpandedClientAreaHint`, plus `Qt.NoTitleBarBackgroundHint` on macOS; lay out with `SafeArea.margins`. System UI wins. ApplicationWindow content, ToolBar, MenuBar already respect the safe area. ✓
- Window background: FluentWinUI3 solid `palette.window` (no Mica); Material theme background; Fusion, Widgets `QPalette::Window`. ✓
- macOS Widgets: `setUnifiedTitleAndToolBarOnMac` gives a unified bar (effect views since 6.12). ✓
- Mobile: same `SafeArea` covers status bar and home indicator; device geometry: `platforms/device-frames.md`. ✓
