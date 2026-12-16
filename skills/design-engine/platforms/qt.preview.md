# Qt — preview frame

Load this only to draw a preview or check one: the window chrome a preview of a Qt screen draws around the design. Rules, foundations and control metrics are in `platforms/qt.md`; status marks and dates are the same as there.

## Frame

- Qt draws no window chrome. Title bar, caption buttons and their order, corners, minimum size and window materials come from the OS file: DWM on Windows, traffic lights on macOS, compositor decorations on Linux (Wayland prefers server-side decorations since 6.11). ✓
- Content under the title bar: `Qt.ExpandedClientAreaHint`, plus `Qt.NoTitleBarBackgroundHint` on macOS; lay out with `SafeArea.margins`. System UI wins. ApplicationWindow content, ToolBar and MenuBar already respect the safe area. ✓
- Window background: FluentWinUI3 solid `palette.window` (no Mica); Material the theme background; Fusion and Widgets `QPalette::Window`. ✓
- macOS Widgets: `setUnifiedTitleAndToolBarOnMac` gives a unified bar, drawn with effect views since 6.12. ✓
- Mobile: the same `SafeArea` covers the status bar and home indicator; device geometry from `apps/mobile/devices.md`. ✓
