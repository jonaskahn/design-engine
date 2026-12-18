# Default looks

Default look per platform: what a native screen gets with no project rules and no other look named. Platform numbers live only in `platforms/<os>.md` and `platforms/<os>.tokens.json`; OS profiles (`apps/*/`) cite them.

| platform | rules | tokens | frame |
|---|---|---|---|
| iOS, iPadOS | `platforms/ios.md` | `platforms/ios.tokens.json` | `platforms/ios.preview.md` |
| Android (Material 3 Expressive) | `platforms/android.md` | `platforms/android.tokens.json` | `platforms/android.preview.md` |
| macOS | `platforms/macos.md` | `platforms/macos.tokens.json` | `platforms/macos.preview.md` |
| Windows (WinUI 3, Fluent 2) | `platforms/windows.md` | `platforms/windows.tokens.json` | `platforms/windows.preview.md` |
| GNOME (GTK 4, libadwaita) | `platforms/gnome.md` | `platforms/gnome.tokens.json` | `platforms/gnome.preview.md` |
| KDE Plasma (Breeze, Kirigami) | `platforms/kde.md` | `platforms/kde.tokens.json` | `platforms/kde.preview.md` |
| Qt (Qt Quick Controls, Widgets) | `platforms/qt.md` + each target's OS file | `platforms/qt.tokens.json` | `platforms/qt.preview.md` |
| Web (no style named) | `platforms/web.md` | `platforms/web.tokens.json` | none |
| Email (no style named) | `platforms/email.md` | none | none |

Case files beside an OS file load only in their case (`SKILL.md` → Load batches): `<os>-parts.md` (extra parts), `<os>-build.md` (native build), `<os>-changes.md` (refresh or release check), `qt-styles.md` (non-native Qt styles).

Web and email have no OS look; their files apply only when no style is named (`core/look.md` → Look question). Load a `.preview.md` only to draw or check a preview. Cross-platform frameworks: `platforms/frameworks.md`.

## When a file applies

`settings.look` in DESIGN.md decides (`templates/design-md.md`):

- `native`: these files are the platform layer; brand layer on top (`platforms/multi-target.md` → Brand layer vs platform layer).
- `reference: <name or link>`: read the look the user pointed to (`modes/mirror.md` → Extract); record it as the brand layer. Platform structure, targets and system parts still come from these files unless the user says otherwise.
- `custom`: the user's description is the brand layer. These files still supply the platform contract (`platforms/contract.md`) and control metrics as floors; structure and look are the app's own.
- `mixed`: the layers in `settings.look-scope` follow `custom`; every other layer follows `native`.

No `settings.look` and no project design rules: `core/look.md` → Look question (existing project rules always win).

## How to read a file

- **Verified as of**: date. **Current**: OS, SDK and kit versions checked. Older than about 3 months, with web tools: refresh rows the result uses (`core/research.md` → Stale files); note it in Build Notes. Never edit a row to verified from memory.
- **Status marks** on every number: ✓, *(secondary)*, ◌ (`core/rules.md` → Origin tags). Draw a ◌ number as "approximate"; list it under Build Notes → Unchecked facts.
- **Default rules**: tagged `[platform]`; craft defaults from `craft/` keep `[default]`. The user can turn any off; record the departure in DESIGN.md with its date.
- **Contract and idiom:** a line above Default rules names the contract rules, judged under every look; the rest are idiom. Tells split the same way into Behavior and Look (`quality/review/native.md` → Layers).
- **Control metrics**: size, padding, radius, icon, target per part. An unlisted part has no checked number: look it up (`core/research.md` → Missing facts) first, or draw it approximate.
- **Tokens:** `platforms/<os>.tokens.json` holds the numbers as W3C design tokens (DTCG 2025.10: `$value`, `$type`, groups). Status and source sit under `$extensions["design-engine"]`; no status means verified. The probe (`scripts/probe/`) reads the `part` group: one group per part (`button`, `icon-button`, `chip`, `fab`, `list-row`, `tab-bar`, `sheet`, …) with height, pad, radius, target, source. A miss against a secondary or unverified token is Soft, never Hard. Only iOS and Android have a `part` group now.
- **Frame**: device or window chrome, in the `.preview.md`; mobile frames also load `apps/mobile/devices.md`.

## Icons and fonts in previews

Each file names the icon set, system font, their licenses, and a stand-in where a license blocks preview or web use. For all files:

- A system font loads only by name in a font stack (`-apple-system`, `"Segoe UI Variable"`, `Roboto`, `"Adwaita Sans"`, `"Noto Sans"`). Never embed or host a font whose license forbids it.
- An icon set's license decides where it may appear. Local design-only mockups may use more than a public web page. When unsure, use the named stand-in and label it.
- One icon set per target (`craft/icons.md`).
