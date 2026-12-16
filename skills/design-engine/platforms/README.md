# Default looks

One file per platform. Each is the look a native screen gets when the project has no design rules and the user has not pointed to another look. The OS profiles (`apps/*/<os>.md`) keep the workflow: structure, required states, tells. The numbers live here, once.

| platform | file | profile that loads it |
|---|---|---|
| iOS, iPadOS | `platforms/ios.md` | `platforms/ios.md` |
| Android (Material 3 Expressive) | `platforms/android.md` | `platforms/android.md` |
| macOS | `platforms/macos.md` | `platforms/macos.md` |
| Windows (WinUI 3, Fluent 2) | `platforms/windows.md` | `platforms/windows.md` |
| GNOME (GTK 4, libadwaita) | `platforms/gnome.md` | `platforms/gnome.md` |
| KDE Plasma (Breeze, Kirigami) | `platforms/kde.md` | `platforms/kde.md` |
| Qt (Qt Quick Controls, Widgets) | `platforms/qt.md` | `platforms/qt.md`, with the OS file of each target |

Web has no default look: a web product's look is always an intent decision (`core/questions.md`).

## When a file applies

`settings.look` in DESIGN.md decides (`templates/design-md.md`):

- `native`: these files are the look. The brand layer on top is the one `platforms/multi-target.md` → Brand layer defines; everything in its platform layer comes from these files.
- `reference: <name or link>`: the user pointed to a look. Read it (`modes/mirror.md` → Extract) and record it as the brand layer. These files still give the platform's structure, targets and system parts, which the reference never overrides unless the user says so.
- `custom`: the user described a look. Same as reference: their words are the brand layer.

No `settings.look` and no design rules in the project (no confirmed DESIGN.md, no token files, no theme in code): ask the look question once (`core/questions.md` → Look). Existing rules in the project always win and need no question.

## How to read a file

- **Verified as of** gives the date and the OS, SDK and kit versions checked. Older than about 3 months, with web tools: refresh the rows the result uses (`core/rules.md` → Research), and note it in Build Notes. Never edit a row to verified from memory.
- **Status marks** on every number:
  - ✓ read this check in an official doc, kit or first-party source code;
  - *(secondary)* from a named third-party source;
  - ◌ model knowledge, not checked. Use it as "approximate" and list it under Build Notes → Unchecked facts.
- **Default rules** are platform defaults, tagged `[platform]` (craft defaults from `_shared/` keep `[default]`). The user can turn any of them off; record the departure in DESIGN.md with its date.
- **Control metrics** give size, padding, radius, icon and target per part. A part not listed has no checked number: look it up (`core/rules.md` → Missing facts) before you draw it, or draw it as approximate.
- **Tokens:** `platforms/<os>.tokens.json` holds the same numbers as W3C design tokens (DTCG 2025.10: `$value`, `$type`, groups); status and source sit under `$extensions["design-engine"]`. Its `part` group is what the probe (`scripts/probe/`) reads: one group per part (`button`, `icon-button`, `chip`, `fab`, `list-row`, `tab-bar`, `sheet`, …) with height, pad, radius, target and a source. The probe reports a miss against a token whose status is secondary or unverified as Soft, never Hard. iOS and Android have a `part` group now; the others add one when their numbers are re-checked. Change the table and the tokens together.
- **Frame** gives the device or window chrome a preview draws. Mobile frames load `apps/mobile/devices.md` for the rules.

## Icons and fonts in previews

Each file names the platform's icon set and system font, their license, and a stand-in when the license blocks use in a preview or on the web. Rules for all files:

- A system font loads only by name in a font stack (`-apple-system`, `"Segoe UI Variable"`, `Roboto`, `"Adwaita Sans"`, `"Noto Sans"`). Never embed or host a font whose license forbids it.
- An icon set's license decides where it may appear. Local design-only mockups can use more than a public web page can. When unsure, use the named stand-in and label it.
- One icon set per target (`craft/icons.md`).

## Keeping these files true

- Change a number only with a source of the level the row claims. Write the source in the row.
- Bump **Verified as of** when you re-check, and the next-check date.
- Keep rules short and testable. A rule that only repeats a number belongs in the table.
