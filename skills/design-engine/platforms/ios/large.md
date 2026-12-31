# iPad and iPhone Duo

Read beside `platforms/ios/look.md` when an iPad, an iPhone Duo or a window that people resize is in scope. Sizes: `platforms/ios/frame.md` → Frame. Verified as of: 2026-12-31. Sources: docs/sources/ios.md (maintainer notes, not installed).

Both screens of a Duo and every iPad window are one app: same functions, same state ✓. Folding, resizing or moving a window never loses typed text, the scroll position or an open sheet.

## iPad

- **Navigation:** a top tab bar that people can turn into a sidebar (`.sidebarAdaptable`), split views, inspectors. Tab bar and toolbar may share one line ✓.
- **Two ways to show:** full screen or in a window, and the person chooses ✓. Draw and check both.
- **Window controls** sit at the leading end of the toolbar, only in a window ✓. System bars move their own items inward ✓. A custom bar does it itself: a layout guide with horizontal corner adaptation (`UIView.LayoutRegion.margins(cornerAdaptation:)`, iPadOS 26) ✓. Same line as the controls, never an empty strip above it ✓. Apple gives no width for them: mark it ◌ in a preview.
- **Too many toolbar items:** the system adds the overflow menu. Never build one ✓.
- **Front window:** the system colors its controls and lifts it with a shadow ✓. Custom bars dim in the other windows (`appearsActive`).
- **Menu bar** for commands (27 shows few icons; `labelStyle(.titleAndIcon)` keeps one). Pointer and keyboard work everywhere.

## iPhone Duo

- **Two layouts, by size class:** compact on the outer display, regular on the inner. No third layout for a pose ✓.
- **Folding moves little:** shift only what must stay visible and easy to reach. Never rearrange the screen ✓.
- **Where bars go** ✓: tab bar, toolbar, status bar and Dynamic Island stand upright when the phone is closed, open in landscape, or folded like a book. They stay horizontal on the inner display in portrait, flat or half folded on a table.
- **Which side:** the camera's side. That can be the left, and it does not flip in right-to-left languages ✓. Back or Close at the top, then the prominent action. Items that don't fit overflow from the bottom up.
- **Which bar gives way** ✓: in a screen for moving around, the toolbar goes into the overflow menu and the tab bar stays (the default). In a screen for doing a task, the tab bar shrinks to one control and the toolbar stays: ask for it with `toolbarVerticalCompressionBehavior` (SwiftUI) or `verticalBarCompressionBehavior` (UIKit).
- **Every toolbar item has a title and a symbol**, unless it is text only. An item without a symbol is never drawn in an upright bar ✓.
- **Camera and fold:** the outer camera always takes a corner. The inner camera counts only while in use, the fold only while partly open. The system moves alerts, menus and sheets away from the fold ✓. Custom parts use `ReservedRegion`. Grids have an even number of columns ✓.
- **Two panes:** arrangement views, split or overlay. In Split View each app keeps its bars on its outer edge.
