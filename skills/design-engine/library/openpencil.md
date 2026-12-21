# OpenPencil mockups

Design-only screens as an editable `.fig`, drawn in OpenPencil (open source, reads and writes Figma files). Opt-in: `mockup` in `templates/project-settings.md`. HTML-only projects never load this file.

Contents: Covers · Detect · Install · Tools · Draw · Component page · Build from a .fig · Review and mirror · Check · Fallback

## Covers

- `openpencil`: design-only screens go to the `.fig` only. Pilot (`library/pilot.md`), `tune` and `continue` previews, the web component sheet (Component page).
- `both`: the `.fig` first, then the HTML preview from the same tokens and structure. More tokens per screen; the user chose it.
- Direction and palette sample pages stay HTML: they are deleted after the pick.
- A build is code in the target stack under every setting. A `.fig` the screens were designed in is its spec (Build from a .fig).
- File: `previews/<project>.fig` in the library folder (`settings.library`, else `docs/designs/`). `<project>` is DESIGN.md `name` in kebab-case. One page per screen, plus a `Components` page on web.

## Detect

One parallel call, at the mockup question (`core/ask.md` → Mockup) or when a `.fig` is the input. Never install to detect.

| piece | check |
|---|---|
| CLI | `openpencil --version` |
| MCP | an `open-pencil` server among the agent's tools; `list_documents` answers |
| app, macOS | `/Applications/OpenPencil.app`, or `brew list --cask openpencil` |
| app, Windows | `Get-StartApps OpenPencil` lists it |
| app, Linux | `OpenPencil` or `openpencil` on `PATH`, or an `OpenPencil*.AppImage` the user names |

Report one line: `OpenPencil: app ✓ · CLI ✓ · MCP —`.

## Install

Only after the user picked `openpencil` or `both`; that answer named the install. Show each command before it runs. Never `sudo`, never edit a shell profile.

| piece | macOS | Windows | Linux |
|---|---|---|---|
| app | `brew install --cask openpencil` | installer from the releases page | `.AppImage`, `.deb` or `.rpm` from the releases page |
| CLI | `bun add -g @open-pencil/cli`, else `npm install -g @open-pencil/cli` | same | same |
| MCP | `bun add -g @open-pencil/mcp`, else `npm install -g @open-pencil/mcp` | same | same |

- Releases page: https://github.com/open-pencil/open-pencil/releases/latest. The user runs a downloaded installer; the agent never runs it.
- Register the MCP server in Claude Code: `claude mcp add open-pencil -- bunx -p @open-pencil/mcp openpencil-mcp`. With the global install: `claude mcp add --scope user open-pencil -- openpencil-mcp`. Other clients: https://openpencil.dev/programmable/mcp-server.
- The unscoped npm package `openpencil-mcp` is not OpenPencil's. Never install it.
- MCP tools appear after the client restarts: say so once. The CLI works at once.
- No Homebrew, no bun or npm, or a failed step: say which, then Fallback.

## Tools

- Prefer the running app with MCP: the user watches the file being drawn. Else the CLI on the file (headless).
- Tool schemas from the connected server are the truth; versions differ. Never copy a tool list from memory.
- Headless call: `openpencil tool call <tool> <file> --args '<json>' --write`.
- Headless edits an existing file only. A new file needs the app or MCP: `create_document {}`, then `save_document { path }`.
- MCP reads and writes inside its root only (app: Settings › MCP; server: `OPENPENCIL_MCP_ROOT`). The library folder must sit inside it.
- Pass `document_id` and `page_id` on every MCP call. Leave the user's selection and viewport alone.

## Draw

Native first: editable layers a designer would keep.

1. Read `get_authoring_reference` once per session before writing JSX.
2. **Tokens first:** `defineVars` collections for the locked palette (`defineMode` for dark), spacing, radius and type sizes. Layers bind them with `designVar`; no raw value where a token exists.
3. **Frames:** one top-level frame per screen, width or device and theme, named `<screen> · <width or device> · <theme>`. Web widths: `apps/web/responsive.md` → Previews. Native sizes: `apps/mobile/devices.md`, or the window size from the target's profile.
4. **Layout:** auto-layout (`flex`, `gap`, `p`), `w="fill"` and `h="hug"` over fixed sizes. Every frame named for its role.
5. **Content:** text in `Text`; icons as `Icon` from the locked set (`craft/icons.md`). Never emoji, never inline `<svg>` for UI.
6. **Parts:** `Component` and `ComponentSet` with a variant per state; screens place `Instance`s.
7. **States:** a frame per non-default state the screen shows (`library/pilot.md` → Shows), packed with `arrange`.
8. Save: `save_document`, or `--write` headless.

Never `import_web_page` or `openpencil import` for a mockup: both give flat layers. They are for reading a source (Review and mirror).

## Component page

Web with `openpencil`: the sheet (`apps/web/component-sheet.md`) is the `Components` page of the same `.fig`. Same sections, order and catalog. Each component is a main component with its state variants, both themes as modes. `previews/components.html` is not written; `sheet-check.mjs` does not run on it. With `both`, both are written.

## Build from a .fig

1. Call `get_codegen_prompt` once. Read tokens: `openpencil tokens <file> --format dtcg --out <temp>`. They must match DESIGN.md front matter; DESIGN.md wins, report each mismatch.
2. Per screen: `get_jsx` of its frame for structure. React, Vue or HTML stack: start from `export_code`.
3. Verify the built screen against `export_image` of its frame, same width and theme. A difference is a finding, unless DESIGN.md or the user changed it since.

## Review and mirror

- `review` of a given `.fig`: scan it (Check), then `export_image` per frame for the Look tests and page review. Read-only: never save.
- `mirror` of a `.fig` (Figma files included): `openpencil analyze colors`, `typography` and `spacing`, plus `tokens`. Values read from the file are exact, never *estimated*.

## Check

- **Scan:** `node <skill-dir>/scripts/slop-scan.mjs <file>.fig`. Without a CLI: run the script from `slop-scan.mjs --fig-dump` through the MCP `eval` tool, save its JSON, scan it with `--fig-json <tree.json>`.
- **Measures:** `node <skill-dir>/scripts/measure-fig.mjs <file>.fig measures.json` (or `--fig-json`), for `--measures` and `--baseline`.
- **Images:** `export_image` per frame at scale 2, each shipped theme. They stand in for captures in `quality/gate.md` → Look and Review.
- Gate limits: `quality/gate-limits.md` → OpenPencil.

## Fallback

Any OpenPencil step fails: write the HTML preview for this run. Add one Build Notes line: `OpenPencil: <step> failed (<reason>) · HTML preview used`. The setting stays. OpenPencil never fails the gate.
