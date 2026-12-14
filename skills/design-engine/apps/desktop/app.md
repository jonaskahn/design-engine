# Desktop app

Native desktop windows on macOS, Windows, GNOME or KDE, including Electron and Tauri for their window and chrome (content follows `apps/web/profile.md`). Always load the OS files too: `macos.md`, `windows.md`, `gnome.md`, `kde.md`. They settle chrome, controls, materials, type, motion and icons. Tells: `apps/desktop/tells.md`.

A browser dashboard is not this type: it is web, application surface.

## Required context

Collect only what is missing:
- target desktops and the toolkit or framework, if decided;
- the window or workflow being designed, and the app's main objects (documents, projects, items);
- user role and session length (glance vs all-day tool);
- primary and secondary commands; which need keyboard shortcuts;
- single-window, multi-window or document-based;
- states, permissions, destructive actions;
- an existing design system or codebase.

Posture leans sovereign; confirm it by task frequency. Density follows the platform metrics (Density, below). Menu or accelerator shortcuts for every frequent action, the OS file's UX conventions for dialogs, undo and settings.

## Decisions

**Platform approach (several desktops):** native per desktop (**Recommended**) · shared layout with native chrome, menus and controls per OS · one custom brand shell (state the cost: no automatic OS design updates; title bar, menus and accessibility rebuilt per OS).

**Window structure:** sidebar + content · sidebar + content + inspector · content + toolbar (single-purpose utility) · tabbed documents · multi-pane workspace (editor, panels, console) · menu-bar or tray utility with a small popover.

**Command surfaces:** menu bar with the full command set (expected on macOS and KDE QtWidgets) · toolbar or header bar with primary commands, overflow for the rest · command palette for power users (in addition to menus, never instead) · context menus on objects.

**Settings and secondary windows:** separate settings window (macOS ⌘,; GNOME AdwPreferencesDialog) · in-app settings page (WinUI NavigationView settings item; Kirigami FormCard pages) · inspector for per-object properties.

**Density:** follows the platform metrics: comfortable for consumer tools; compact for pro tools (macOS compact control metrics, WinUI compact density, on GNOME the standard Adwaita metrics, since its `.compact` class is for status pages only: `apps/desktop/gnome.md`).

## Required states

First run or empty window · loading and long operations with progress and cancel · offline or service unavailable · unsaved changes on close or quit · error with recovery · narrow window (adaptive collapse) and full screen · several windows of the same document or app · permission or sandbox prompts (file access, notifications) · destructive confirmation.

## Emphasis

Keyboard first: every command by menu or shortcut, visible focus, standard shortcuts never overridden. Window resizing never breaks the layout. Chrome belongs to the OS: caption buttons, traffic lights, Snap Layouts, tiling and full screen keep working. Desktop motion is faster and quieter than mobile: tools seen all day get feedback-level motion only.
