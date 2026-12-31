# Desktop kinds

Verified as of: 2026-12-13. Sources: https://learn.microsoft.com/windows/apps/design/ · https://developer.apple.com/design/human-interface-guidelines/designing-for-macos · https://developer.gnome.org/hig/ · https://develop.kde.org/hig/

Contents: Document and office editor · Code editor and IDE · Creative canvas: design, photo, video, audio · Media library and player · File manager and utilities · Communication: chat, mail, meetings · Menu bar and tray utility · Terminal and developer tools · Launcher and command palette · Monitoring dashboard · Installer and setup · AI assistant

How a kind works, Look up adding to 3–5 tools of the same category: `products/index.md` → Kind. Base: `platforms/<os>/look.md` (menus, window controls, shortcuts, dialogs).

## Document and office editor

- **Ask:** Documents (text, sheets, slides, forms)? Local, cloud or both? Simultaneous co-editing? File formats to open and save?
- **Look up:** OS pages on documents, file dialogs, autosave, versions.
- **Watch for:** never lose work (`UX-H8`) · undo and redo everywhere (`UX-H7`) · OS save, print, share flows · keyboard access to every command.
- **Borrow:** `products/desktop-app.md`, sovereign posture.

## Code editor and IDE

- **Ask:** Languages, project sizes? Built-in terminal, debugger, version control? Extensions?
- **Look up:** OS guidance on command menus and shortcuts.
- **Watch for:** shortcuts not fighting the OS · themes keeping syntax contrast (`rules/base.md` → Floors) · status and errors never by color alone (`UX-F2`).
- **Borrow:** `products/desktop-app.md`, sovereign posture.

## Creative canvas: design, photo, video, audio

- **Ask:** Medium? Pen, mouse, trackpad or keyboard first? Large files, layers, timelines? File formats in and out?
- **Look up:** OS pages on pen and pressure input, color management, drag and drop.
- **Watch for:** canvas as focus, hideable panels · undo history (`UX-H7`) · never lose work (`UX-H8`) · market color meaning in exports.
- **Borrow:** `products/desktop-app.md`, sovereign posture.

## Media library and player

- **Ask:** Music, video, photos, podcasts? Local, service or both? Mini player, media keys?
- **Look up:** OS pages on media controls and now-playing.
- **Watch for:** media keys and system controls · captions · large libraries stay fast to search.
- **Borrow:** `products/desktop-app.md`.

## File manager and utilities

- **Ask:** Job (find, sync, clean, compress, back up)? OS features replaced or extended?
- **Look up:** OS pages on file access, permissions, sandboxing.
- **Watch for:** destructive actions protected (`UX-H7`) · progress and cancel on long jobs (`UX-H6`) · permission prompts with a reason.
- **Borrow:** `products/desktop-app.md`.

## Communication: chat, mail, meetings

- **Ask:** Channels? Work or personal? Notifications, presence, calls, screen sharing?
- **Look up:** OS notifications, do not disturb, camera and microphone permission; clients the market uses.
- **Watch for:** notifications respecting focus modes · drafts kept (`UX-H8`) · reading position kept · status never by color alone (`UX-F2`).
- **Borrow:** Community flow; web ai-chat for conversation views.

## Menu bar and tray utility

- **Ask:** What one thing does it show or do? A window too? Starts at login?
- **Look up:** OS menu bar or notification area page, icon rules.
- **Watch for:** icon in OS style, light and dark menus · a way to quit · start at login only when the user asks.
- **Borrow:** `products/desktop-app.md`, transient posture.

## Terminal and developer tools

- **Ask:** Terminal, git client, database tool, API client? Who uses it, how often?
- **Look up:** OS guidance on tabs, split views, shortcuts.
- **Watch for:** selectable, copyable text · shortcuts not fighting shell or OS · destructive commands confirmed (`UX-H7`).
- **Borrow:** `products/desktop-app.md`, sovereign posture. An app that runs inside a terminal: `products/terminal-app.md`.

## Launcher and command palette

- **Ask:** Searches what (apps, files, commands, web)? Third-party commands? Which global shortcut?
- **Look up:** the OS's own search and its shortcut rules.
- **Watch for:** global shortcut not clashing with the OS · results reachable by keyboard only · what leaves the computer, said plainly.
- **Borrow:** `products/desktop-app.md`, transient posture.

## Monitoring dashboard

- **Ask:** What is watched; what happens when it goes wrong? Live or snapshots? Wall screen or working window?
- **Look up:** OS pages on notifications.
- **Watch for:** status never by color alone (`UX-F2`) · data age shown · no motion on live ticks (`elements/motion.md`) · acknowledgeable alerts.
- **Borrow:** web application Required context.

## Installer and setup

- **Ask:** Which OS installers or stores? First-run setup? Uninstall path?
- **Look up:** OS packaging and store guidance.
- **Watch for:** the OS's own installer before a custom one · no pre-checked extras (`UX-F3`) · clear permission requests · uninstall no harder than install (`UX-H9`).
- **Borrow:** Onboarding flow for first run.

## AI assistant

- **Ask:** Sees what (screen, files, other apps)? Window, panel or global shortcut? Can it act?
- **Look up:** OS pages on accessibility and screen access permissions.
- **Watch for:** what it can see, said plainly · actions confirmed first (`UX-H7`) · stoppable at any time.
- **Borrow:** web ai-chat Required context.
