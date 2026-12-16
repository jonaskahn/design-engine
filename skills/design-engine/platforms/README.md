# Default looks

One set of files per platform: the look a native screen gets when the project has no design rules and the user has not pointed to another look. Platform numbers live here once, in `platforms/<os>.md` and its `platforms/<os>.tokens.json`. The OS profiles (`apps/*/`) keep the workflow and cite these files.

| platform | rules and values | tokens | preview frame |
|---|---|---|---|
| iOS, iPadOS | `platforms/ios.md` | `platforms/ios.tokens.json` | `platforms/ios.preview.md` |
| Android (Material 3 Expressive) | `platforms/android.md` | `platforms/android.tokens.json` | `platforms/android.preview.md` |
| macOS | `platforms/macos.md` | `platforms/macos.tokens.json` | `platforms/macos.preview.md` |
| Windows (WinUI 3, Fluent 2) | `platforms/windows.md` | `platforms/windows.tokens.json` | `platforms/windows.preview.md` |
| GNOME (GTK 4, libadwaita) | `platforms/gnome.md` | `platforms/gnome.tokens.json` | `platforms/gnome.preview.md` |
| KDE Plasma (Breeze, Kirigami) | `platforms/kde.md` | `platforms/kde.tokens.json` | `platforms/kde.preview.md` |
| Qt (Qt Quick Controls, Widgets) | `platforms/qt.md`, with the OS file of each target | `platforms/qt.tokens.json` | `platforms/qt.preview.md` |
| Web (no style named) | `platforms/web.md` | `platforms/web.tokens.json` | none |
| Email (no style named) | `platforms/email.md` | none | none |

Web and email have no OS look. When the user names no style and the project has no rules, a web target takes `platforms/web.md` and an email takes `platforms/email.md`; say so in one line. Any named style or reference wins (`core/look.md` → Look question).

Load a `.preview.md` file only to draw or check a preview. Cross-platform frameworks: `platforms/frameworks.md`.

## When a file applies

`settings.look` in DESIGN.md decides (`templates/design-md.md`):

- `native`: these files are the look. The brand layer on top is the one `platforms/multi-target.md` → Brand layer vs platform layer defines; everything in its platform layer comes from these files.
- `reference: <name or link>`: the user pointed to a look. Read it (`modes/mirror.md` → Extract) and record it as the brand layer. These files still give the platform's structure, targets and system parts, which the reference never overrides unless the user says so.
- `custom`: the user described a look. Same as reference: their words are the brand layer.

No `settings.look` and no design rules in the project (no confirmed DESIGN.md, no token files, no theme in code): ask the look question once (`core/look.md` → Look question). Existing rules in the project always win and need no question.

## How to read a file

- **Verified as of** gives the date; **Current** gives the OS, SDK and kit versions checked. Older than about 3 months, with web tools: refresh the rows the result uses (`core/research.md` → Stale files), and note it in Build Notes. Never edit a row to verified from memory.
- **Status marks** on every number: ✓, *(secondary)* and ◌, as `core/rules.md` → Origin tags defines them. Draw a ◌ number as "approximate" and list it under Build Notes → Unchecked facts.
- **Default rules** are platform defaults, tagged `[platform]`. Craft defaults from `craft/` keep `[default]` (`core/rules.md` → Origin tags). The user can turn any rule off; record the departure in DESIGN.md with its date.
- **Control metrics** give size, padding, radius, icon and target per part. A part not listed has no checked number: look it up (`core/research.md` → Missing facts) before you draw it, or draw it as approximate.
- **Tokens:** `platforms/<os>.tokens.json` holds the same numbers as W3C design tokens (DTCG 2025.10: `$value`, `$type`, groups). Status and source sit under `$extensions["design-engine"]`; a token with no status is verified. Its `part` group is what the probe (`scripts/probe/`) reads: one group per part (`button`, `icon-button`, `chip`, `fab`, `list-row`, `tab-bar`, `sheet`, …) with height, pad, radius, target and a source. The probe reports a miss against a secondary or unverified token as Soft, never Hard. iOS and Android have a `part` group now.
- **Frame** points to the device or window chrome in the `.preview.md` file. Mobile frames also load `apps/mobile/devices.md` for the rules.

## Icons and fonts in previews

Each file names the platform's icon set and system font, their license, and a stand-in when the license blocks use in a preview or on the web. Rules for all files:

- A system font loads only by name in a font stack (`-apple-system`, `"Segoe UI Variable"`, `Roboto`, `"Adwaita Sans"`, `"Noto Sans"`). Never embed or host a font whose license forbids it.
- An icon set's license decides where it may appear. Local design-only mockups can use more than a public web page can. When unsure, use the named stand-in and label it.
- One icon set per target (`craft/icons.md`).
