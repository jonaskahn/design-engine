# Desktop App Branch

Use for native desktop app windows on macOS, Windows, GNOME, or KDE — including Electron/Tauri apps for their window and chrome. Always read the platform profile(s) too; they settle chrome, controls, materials, and type.

## Required context

Missing facts to collect:

- target desktops (macOS, Windows, GNOME, KDE) and the toolkit or framework, if decided;
- the window or workflow being designed, and the app's main objects (documents, projects, items);
- user role and how long a session lasts (glance vs all-day tool);
- primary and secondary commands, and which need keyboard shortcuts;
- single-window, multi-window, or document-based;
- required states, permissions, and destructive actions;
- existing design system or codebase, if any.

The top three tasks and the posture go on the brief's Tasks and Posture lines (`ux-principles.md` §5). Desktop tools are usually sovereign: compact density, menu or accelerator shortcuts for every frequent action, and the profile's `## UX conventions` for dialogs, undo, and settings.

## Branch decisions

### Platform approach (multi-desktop)

- Native per desktop (recommended): each OS's toolkit or a faithful theme
- Shared app layout with native chrome, menus, and controls per OS
- One custom brand shell everywhere (state the cost: no automatic OS design updates; title bar, menus, and accessibility must be rebuilt per OS)

### Window structure

- Sidebar + content
- Sidebar + content + inspector
- Content + toolbar only (single-purpose utility)
- Tabbed documents
- Multi-pane workspace (editor, panels, console)
- Menu-bar / tray utility with a small popover window

### Command surfaces

- Menu bar with full command set (expected on macOS and KDE QtWidgets; optional elsewhere)
- Toolbar / header bar with primary commands, overflow menu for the rest
- Command palette for power users (in addition to, never instead of, menus)
- Context menus on objects

### Settings and secondary windows

- Separate settings window (macOS ⌘,; GNOME AdwPreferencesDialog)
- In-app settings page (WinUI NavigationView settings item; Kirigami FormCard pages)
- Inspector panel for per-object properties

### Density

- Comfortable (consumer)
- Compact (pro tools; macOS compact control metrics, WinUI compact density, GNOME `.compact` patterns)

## Required states

- First run / empty window
- Loading and long operations with progress and cancel
- Offline or service unavailable
- Unsaved changes on close / quit
- Error with recovery
- Narrow window (adaptive collapse) and full screen
- Multiple windows of the same document or app
- Permission or sandbox prompts (file access, notifications)
- Destructive-action confirmation

## Emphasis

Keyboard first: every command reachable by menu or shortcut, visible focus, standard shortcuts never overridden. Window resizing never breaks the layout. Chrome belongs to the OS — keep caption buttons, traffic lights, Snap Layouts, tiling, and full screen working. Desktop motion is faster and quieter than mobile: tools seen all day get feedback-level motion only (`motion.md`).
