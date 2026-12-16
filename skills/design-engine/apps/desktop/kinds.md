# Desktop kinds

Verified as of: 2026-12-13. Sources: https://learn.microsoft.com/windows/apps/design/ · https://developer.apple.com/design/human-interface-guidelines/designing-for-macos · https://developer.gnome.org/hig/ · https://develop.kde.org/hig/

How a kind works: `apps/web/kinds.md` → How a kind works. Base: `platforms/<os>.md`, which settles menus, window controls, shortcuts and dialogs.

## Document and office editor

- **Ask:** Which documents (text, sheets, slides, forms)? Local files, cloud, or both? Alone or with others at the same time? Which file formats must open and save?
- **Look up:** the OS pages on documents, file dialogs, autosave and versions; 3–5 editors for the same documents.
- **Watch for:** never lose work (`UX-H8`) · undo and redo everywhere (`UX-H7`) · the OS's own save, print and share flows · keyboard access to every command.
- **Borrow:** `apps/desktop/app.md`, sovereign posture.

## Code editor and IDE

- **Ask:** Which languages and project sizes? Built-in terminal, debugger, version control? Extensions?
- **Look up:** 3–5 editors people use for the same languages; the OS guidance on command menus and shortcuts.
- **Watch for:** shortcuts that don't fight the OS · themes that keep syntax contrast (`core/rules.md` → Floors) · status and errors never by color alone (`UX-F2`).
- **Borrow:** `apps/desktop/app.md`, sovereign posture.

## Creative canvas: design, photo, video, audio

- **Ask:** Which medium? Pen, mouse, trackpad or keyboard first? Large files, layers, timelines? Which file formats in and out?
- **Look up:** the OS pages on pen and pressure input, color management and drag and drop; 3–5 tools for the same medium.
- **Watch for:** the canvas as the focus, with panels that can hide · undo history (`UX-H7`) · never lose work (`UX-H8`) · color meaning in the market for exported work.
- **Borrow:** `apps/desktop/app.md`, sovereign posture.

## Media library and player

- **Ask:** Music, video, photos, podcasts? Local files, a service, or both? Mini player, media keys?
- **Look up:** the OS pages on media controls and the now-playing system; 3–5 players for the same media.
- **Watch for:** media keys and system controls · captions · large libraries that stay fast to search.
- **Borrow:** `apps/desktop/app.md`.

## File manager and utilities

- **Ask:** Which job (find, sync, clean, compress, back up)? Which OS features does it replace or extend?
- **Look up:** the OS pages on file access, permissions and sandboxing; 3–5 utilities with the same job.
- **Watch for:** destructive actions protected (`UX-H7`) · progress and cancel on long jobs (`UX-H6`) · permission prompts with a reason.
- **Borrow:** `apps/desktop/app.md`.

## Communication: chat, mail, meetings

- **Ask:** Which channels? Work or personal? Notifications, presence, calls, screen sharing?
- **Look up:** the OS pages on notifications, do not disturb and camera and microphone permission; 3–5 clients used in the market.
- **Watch for:** notifications that respect focus modes · drafts kept (`UX-H8`) · reading position kept · status never by color alone (`UX-F2`).
- **Borrow:** the community-social variant; web ai-chat for conversation views.

## Menu bar and tray utility

- **Ask:** What one thing does it show or do? Does it also have a window? Does it start at login?
- **Look up:** the OS page for the menu bar or the notification area, and its rules on icons; 3–5 utilities that live there.
- **Watch for:** an icon that follows the OS style and light or dark menus · a way to quit · start at login only when the user asks.
- **Borrow:** `apps/desktop/app.md`, transient posture.

## Terminal and developer tools

- **Ask:** Terminal, git client, database tool, API client? Who uses it, and how often?
- **Look up:** 3–5 tools of the same kind; the OS guidance on tabs, split views and shortcuts.
- **Watch for:** text the user can select and copy · shortcuts that don't fight the shell or the OS · destructive commands confirmed (`UX-H7`).
- **Borrow:** `apps/desktop/app.md`, sovereign posture.

## Launcher and command palette

- **Ask:** What does it search (apps, files, commands, the web)? Can others add commands? Which global shortcut?
- **Look up:** the OS's own search and its shortcut rules; 3–5 launchers.
- **Watch for:** a global shortcut that doesn't clash with the OS · results reachable by keyboard only · what is sent off the computer, said plainly.
- **Borrow:** `apps/desktop/app.md`, transient posture.

## Monitoring dashboard

- **Ask:** What is watched, and what does someone do when it goes wrong? Live data or snapshots? A wall screen or a working window?
- **Look up:** 3–5 tools that watch the same systems; the OS pages on notifications.
- **Watch for:** status never by color alone (`UX-F2`) · data age shown · no motion on live ticks (`craft/motion.md`) · alerts that can be acknowledged.
- **Borrow:** web application Required context.

## Installer and setup

- **Ask:** Which OS installers or stores? What must be set up on first run? Is there an uninstall path?
- **Look up:** the OS packaging and store guidance; 3–5 installers of similar apps.
- **Watch for:** the OS's own installer before a custom one · no pre-checked extras (`UX-F3`) · clear permission requests · uninstall no harder than install (`UX-H9`).
- **Borrow:** the saas-onboarding variant for first run.

## AI assistant

- **Ask:** What can it see (screen, files, other apps)? A window, a panel, or a global shortcut? Can it take actions?
- **Look up:** the OS pages on accessibility and screen access permissions; 3–5 desktop assistants.
- **Watch for:** what it can see, said plainly · actions confirmed before they happen (`UX-H7`) · a way to stop it at any time.
- **Borrow:** web ai-chat Required context.
