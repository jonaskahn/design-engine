# Default looks

One file per platform. Each is the look a native screen gets when the project has no design rules and the user has not pointed to another look. The OS profiles (`apps/*/<os>.md`) keep the workflow: structure, required states, tells. The numbers live here, once.

| platform | file | profile that loads it |
|---|---|---|
| iOS, iPadOS | `design/ios.md` | `apps/mobile/ios.md` |
| Android (Material 3 Expressive) | `design/android.md` | `apps/mobile/android.md` |
| macOS | `design/macos.md` | `apps/desktop/macos.md` |
| Windows (WinUI 3, Fluent 2) | `design/windows.md` | `apps/desktop/windows.md` |
| GNOME (GTK 4, libadwaita) | `design/gnome.md` | `apps/desktop/gnome.md` |
| KDE Plasma (Breeze, Kirigami) | `design/kde.md` | `apps/desktop/kde.md` |
| Qt (Qt Quick Controls, Widgets) | `design/qt.md` | `apps/desktop/qt.md`, with the OS file of each target |

Web has no default look: a web product's look is always an intent decision (`kernel/questions.md`).

## When a file applies

`settings.look` in DESIGN.md decides (`templates/design-md.md`):

- `native`: these files are the look. The brand layer on top is the one `_shared/multi-target.md` → Brand layer defines; everything in its platform layer comes from these files.
- `reference: <name or link>`: the user pointed to a look. Read it (`modes/mirror.md` → Extract) and record it as the brand layer. These files still give the platform's structure, targets and system parts, which the reference never overrides unless the user says so.
- `custom`: the user described a look. Same as reference: their words are the brand layer.

No `settings.look` and no design rules in the project (no confirmed DESIGN.md, no token files, no theme in code): ask the look question once (`kernel/questions.md` → Look). Existing rules in the project always win and need no question.

## How to read a file

- **Verified as of** gives the date and the OS, SDK and kit versions checked. Older than about 3 months, with web tools: refresh the rows the result uses (`kernel/rules.md` → Research), and note it in Build Notes. Never edit a row to verified from memory.
- **Status marks** on every number:
  - ✓ read this check in an official doc, kit or first-party source code;
  - *(secondary)* from a named third-party source;
  - ◌ model knowledge, not checked. Use it as "approximate" and list it under Build Notes → Unchecked facts.
- **Default rules** are platform defaults, tagged `[platform]` (craft defaults from `_shared/` keep `[default]`). The user can turn any of them off; record the departure in DESIGN.md with its date.
- **Control metrics** give size, padding, radius, icon and target per part. A part not listed has no checked number: look it up (`kernel/rules.md` → Missing facts) before you draw it, or draw it as approximate.
- **Machine-readable metrics:** a fenced ```` ```json metrics ```` block under Control metrics holds the same numbers for the probe (`scripts/probe/`): one entry per part (`button`, `icon-button`, `chip`, `fab`, `list-row`, `tab-bar`, `sheet`, …) with `height`, `pad`, `radius`, `target`, a `source`, and an `unconfirmed` list of the fields not marked ✓. The probe reports a miss against an unconfirmed field as Soft, never Hard. iOS and Android have the block now; the other files add it when their numbers are re-checked. Change the table and the block together.
- **Frame** gives the device or window chrome a preview draws. Mobile frames load `apps/mobile/devices.md` for the rules.

## Icons and fonts in previews

Each file names the platform's icon set and system font, their license, and a stand-in when the license blocks use in a preview or on the web. Rules for all files:

- A system font loads only by name in a font stack (`-apple-system`, `"Segoe UI Variable"`, `Roboto`, `"Adwaita Sans"`, `"Noto Sans"`). Never embed or host a font whose license forbids it.
- An icon set's license decides where it may appear. Local design-only mockups can use more than a public web page can. When unsure, use the named stand-in and label it.
- One icon set per target (`_shared/icons.md`).

## Keeping these files true

- Change a number only with a source of the level the row claims. Write the source in the row.
- Bump **Verified as of** when you re-check, and the next-check date.
- Keep rules short and testable. A rule that only repeats a number belongs in the table.
