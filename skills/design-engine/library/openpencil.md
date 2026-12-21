# OpenPencil mockups

An editable `.fig` of a design-only screen, converted from its checked HTML preview by OpenPencil (open source, reads and writes Figma files). Loaded when `mockup` is not `html` (`templates/project-settings.md`), when the user asks to convert a screen, or when a `.fig` is the input. HTML-only projects never load this file.

Contents: One pipeline · Detect · Install · Tools · Convert · Mark components · Font gate · Pixel check · Component sheet · Build from a .fig · Review and mirror · Check · Fallback

## One pipeline

Every screen is drawn once, in HTML, under the same rules and gate as an HTML-only project. The `.fig` is only ever a conversion of that checked HTML. Never draw or redraw a screen in OpenPencil (`render`, `create_shape`, `batch_update`): a redraw drifts from the approved screen in fonts, spacing and native parts.

- **When:** after the gate passes, for each design-only screen, when `mockup` is `openpencil` or `both`. Also any time the user asks ("convert this screen to fig"), in any mode, whatever the setting.
- **An HTML the gate never saw** (the user's own file, an old preview): run the gate on it first (`quality/gate.md`), report the score line, then convert. A failing gate is reported, never hidden; convert only on the user's yes.
- `openpencil`: the `.fig` is the mockup the user gets. The HTML stays beside it as its source.
- `both`: both are delivered and reviewed.
- Direction and palette sample pages are not converted: they are deleted after the pick.
- A build is code in the target stack under every setting. A `.fig` the screens were designed in is its spec (Build from a .fig).
- File: `previews/<screen>.fig` beside `previews/<screen>.html` in the library folder (`settings.library`, else `docs/designs/`).

## Detect

One parallel call, at the mockup question (`core/ask.md` → Mockup), at a conversion ask, or when a `.fig` is the input. Never install to detect.

| piece | check |
|---|---|
| CLI | `openpencil --version` |
| MCP | an `open-pencil` server among the agent's tools; `list_documents` answers |
| app, macOS | `/Applications/OpenPencil.app`, or `brew list --cask openpencil` |
| app, Windows | `Get-StartApps OpenPencil` lists it |
| app, Linux | `OpenPencil` or `openpencil` on `PATH`, or an `OpenPencil*.AppImage` the user names |

Report one line: `OpenPencil: app ✓ · CLI ✓ · MCP —`. Conversion needs the CLI; the app and MCP only open and inspect the result.

## Install

Only after the user picked `openpencil` or `both`, or asked to convert; that answer named the install. Show each command before it runs. Never `sudo`, never edit a shell profile.

| piece | macOS | Windows | Linux |
|---|---|---|---|
| CLI | `bun add -g @open-pencil/cli`, else `npm install -g @open-pencil/cli` | same | same |
| app (to open the file) | `brew install --cask openpencil` | installer from the releases page | `.AppImage`, `.deb` or `.rpm` from the releases page |
| MCP (optional) | `bun add -g @open-pencil/mcp`, else `npm install -g @open-pencil/mcp` | same | same |

- Releases page: https://github.com/open-pencil/open-pencil/releases/latest. The user runs a downloaded installer; the agent never runs it.
- Register the MCP server in Claude Code: `claude mcp add open-pencil -- bunx -p @open-pencil/mcp openpencil-mcp`. With the global install: `claude mcp add --scope user open-pencil -- openpencil-mcp`. Other clients: https://openpencil.dev/programmable/mcp-server.
- The unscoped npm package `openpencil-mcp` is not OpenPencil's. Never install it.
- No bun or npm, or a failed step: say which, then Fallback.

## Tools

- The CLI converts and checks; it needs no app. `OPENPENCIL_BIN` names another binary.
- MCP tool schemas from the connected server are the truth; versions differ. Use MCP to open the result (`open_document`) and export images, never to change layers.
- MCP reads and writes inside its root only (app: Settings › MCP; server: `OPENPENCIL_MCP_ROOT`). The library folder must sit inside it.

## Convert

One command per screen. It imports, runs the font gate and, with `--compare`, the pixel check:

```text
node <skill-dir>/scripts/fig-convert.mjs previews/<screen>.html -o previews/<screen>.fig --compare <capture>.png
```

- It runs `openpencil import` with `--variables` (CSS custom properties become variables, bound to the layers using them), `--modes` (Light, plus Dark from `data-theme="dark"` when the design ships it) and `--components` (Mark components).
- The converter lays out the HTML and CSS itself and runs no JavaScript. Content a preview builds with script is missing from the `.fig`: say so, and never rewrite the approved preview to fix it.
- Exit codes: 0 converted · 1 import failed · 2 bad input · 3 no CLI · 4 rejected by the font gate · 5 converted, not verified. Only 0 with `--compare` is **verified**.
- Never use `import_web_page` or `render` for a mockup. The app's web import is for reading a live site (Review and mirror).

## Mark components

Native parts and library components come out as real components only when the HTML marks them. Attributes, as OpenPencil reads them:

| attribute | on | makes |
|---|---|---|
| `data-op-component="Button"` | the part's root element | a main component of that name |
| `data-op-component-set="Tab bar item"` | the element holding its variants | a component set; each `data-op-component` inside it is a variant named by its properties, e.g. `State=Selected` |
| `data-op-text="Label"` · `data-op-visible="Badge"` · `data-op-slot="Content"` | an element inside a component | a text, boolean or slot property |
| `data-op-instance="Button"` with `data-op-variant="State=Selected"` | a later use of the part | an instance of it, of that variant |

1. The preview the gate checked stays as it is. Copy it, add marks to the copy only.
2. Mark each library component and each native part the screen draws (navigation bar, tab bar, list row, button, field, switch), with the name from the Components index or the platform's own name.
3. Pass the copy as `--marked`: `fig-convert.mjs` refuses a copy that changes anything but `data-op-*` marks.

Marks never change how the HTML renders or what `slop-scan.mjs` reports.

## Font gate

A font the converter can't load is drawn in another face without a word. So `fig-convert.mjs` reads `openpencil fonts --json` on the result and rejects it when any face is substituted or unresolved: no `.fig` is written.

- The report names each face, its stand-in, the layers on it and the fix.
- Fix: install the font on the machine that converts. SF Pro, SF Compact, SF Mono, New York: https://developer.apple.com/fonts/ on macOS. Segoe: convert on Windows. A web font: install it, or link it from the HTML as the browser loads it.
- Never deliver, or call good, a `.fig` drawn with a stand-in font. A face drawn from saved glyphs passes, with a note.

## Pixel check

The `.fig` must look like the HTML the gate approved. `--compare` takes the capture the gate made of the preview (`quality/gate.md` → Look), same scale, light theme. `fig-convert.mjs` exports the `.fig` with `openpencil export -s 1` and compares them.

- More than 2% of pixels differing (`--max-diff`), or sizes more than 2 px apart: **not verified**. Report the share; the `.fig` stays, labeled not verified.
- Not verified is never shown as a pass. Look at both images for the cause: a font, a CSS feature the converter lacks, script-built content.

## Component sheet

Web with `openpencil` or `both`: convert `previews/components.html` the same way to `previews/components.fig`, every catalog part marked. The sheet's checks (`apps/web/component-sheet.md` → Checks) run on the HTML first.

## Build from a .fig

1. Call `get_codegen_prompt` once. Read tokens: `openpencil tokens <file> --format dtcg --out <temp>`. They must match DESIGN.md front matter; DESIGN.md wins, report each mismatch.
2. Per screen: `get_jsx` of its frame for structure. React, Vue or HTML stack: start from `export_code`.
3. Verify the built screen against `export_image` of its frame, same width and theme. A difference is a finding, unless DESIGN.md or the user changed it since.

## Review and mirror

- `review` of a given `.fig`: scan it (Check), then `export_image` per frame for the Look tests and page review. Read-only: never save.
- `mirror` of a `.fig` (Figma files included): `openpencil analyze colors`, `typography` and `spacing`, plus `tokens`. Values read from the file are exact, never *estimated*.

## Check

The gate runs on the HTML. The `.fig` adds:

- **Conversion:** `fig-convert.mjs` (Font gate, Pixel check).
- **Scan:** `node <skill-dir>/scripts/slop-scan.mjs <file>.fig`, a cross-check of the converted tree with OpenPencil's lint. Without a CLI: run the script from `slop-scan.mjs --fig-dump` through the MCP `eval` tool, save its JSON, scan it with `--fig-json <tree.json>`.
- **Measures:** `node <skill-dir>/scripts/measure-fig.mjs <file>.fig measures.json` (or `--fig-json`), for `--measures` and `--baseline`.
- Gate limits: `quality/gate-limits.md` → OpenPencil.

## Fallback

Conversion fails, is rejected or can't run: the HTML preview is the mockup for this run. Add one Build Notes line: `OpenPencil: <step> (<reason>) · HTML preview delivered`. The setting stays. OpenPencil never fails the gate.
