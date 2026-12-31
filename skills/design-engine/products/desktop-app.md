# Desktop app

Desktop windows on macOS, Windows, GNOME, KDE; Electron and Tauri chrome too (content: `platforms/web/basics.md`). Always load the OS files (`platforms/<os>/look.md`): they settle chrome, controls, materials, type, motion, icons. Tells: `checks/app-tells.md`.

Browser dashboards are web, application surface.

## Required context

Collect only what is missing: target desktops, toolkit or framework if decided · window or workflow, main objects (documents, projects, items) · role, session length (glance or all-day) · primary and secondary commands, which need shortcuts · single-window, multi-window or document-based · states, permissions, destructive actions · design system or codebase.

Posture leans sovereign; confirm by task frequency. Every frequent action gets a menu or accelerator shortcut; dialogs, undo, settings per the OS file's UX conventions.

## Decisions

**Look and platform approach:** one question, `intake/look.md` → Look question. A custom brand shell loses automatic OS design updates and rebuilds title bar, menus, accessibility per OS.

**Window structure:** sidebar + content · sidebar + content + inspector · content + toolbar (single-purpose utility) · tabbed documents · multi-pane workspace (editor, panels, console) · menu-bar or tray popover.

**Command surfaces:** menu bar with full command set (expected on macOS, KDE QtWidgets) · toolbar or header bar with primary commands, rest in overflow · power-user command palette (besides menus, never instead) · object context menus.

**Settings and secondary windows:** separate settings window (macOS ⌘,; GNOME AdwPreferencesDialog) · in-app page (WinUI NavigationView settings item; Kirigami FormCard pages) · per-object inspector.

**Density:** platform metrics; comfortable for consumer, compact for pro tools (macOS compact control metrics, WinUI compact density).

**First start:** a new app: flow First run (`products/index.md` → Flow). Create or open, never a tour first.

## Required states

First run or empty window · loading, long operations with progress, cancel · offline, service unavailable · unsaved changes on close or quit · error with recovery · narrow window (adaptive collapse), full screen · several windows of one document or app · permission, sandbox prompts (file access, notifications) · destructive confirmation.

## Emphasis

Keyboard first: every command by menu or shortcut, visible focus, standard shortcuts never overridden. Resizing never breaks layout. Chrome is the OS's: caption buttons, traffic lights, Snap Layouts, tiling, full screen keep working. Motion faster, quieter than mobile; all-day tools get feedback-level motion only.
