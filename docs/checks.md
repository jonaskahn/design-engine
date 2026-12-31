# Run the checks yourself

[Back to the README](../README.md)

The skill runs these checks as it works: the scanner in both editions, the rendered measurements and the probe in the full edition. You can also run them by hand, from a checkout of this repository.

Checks cover accessibility, component states, layout drift and generic design patterns. Device or manual checks that did not run are reported as not checked.

What each script reads, writes and starts: [`SECURITY.md`](../SECURITY.md).

## Source scanner

Needs Node.js, nothing else.

```sh
node skills/design-engine/scripts/slop-scan.mjs src/
node skills/design-engine/scripts/slop-scan.mjs src/ --json
node skills/design-engine/scripts/slop-scan.mjs --rules
```

The scanner reads project settings and documented exceptions from `DESIGN.md`. It exits with code 1 on a floor or Hard finding, and with code 2 when nothing was scanned (a wrong path, a folder with no file it reads, or a `--design`, `--measures`, `--baseline` or `--screen` file that is not there).

To accept one place, write a comment on its line or the line before: `/* slop-ok: small-text — printed label */`. It covers that line and the next line of code, one match each: other matches of the rule in the file stay open. For the whole project, write the exception in `DESIGN.md` under **Deliberate exceptions**. `--waivers` lists the comments and lines that cover nothing any more.

It reads code, not notes about code: comments, log lines and thrown messages are not judged. In a folder it leaves out test files and minified bundles; name a test file to scan it.

With colors in `DESIGN.md`, the scanner reports a color in the code that the file does not list, and names the nearest token (`off-token-color`, reported, never counted). It reads the token files that `DESIGN.md` names too. It says nothing when no color of the project is in the file, because that `DESIGN.md` belongs to something else. See-through versions of a listed color, shadows, drawings, charts and theme files are left out. Corners, text sizes and fonts work the same way (`off-token-radius`, `off-token-size`, `off-token-font`); circles, pills, an inner corner (the outer one minus the padding), relative sizes, and icon or code fonts are fine. All four also read Swift, Kotlin, Dart and XAML; system styles such as `.headline` or `MaterialTheme.…` always pass.

It also reports, and does not count yet: a focus outline taken away from a button or link with nothing in its place, pictures with an empty source, pale text on its own background, gray text on color, skipped heading levels, table basics, filler text, and purple gradients in Swift, Kotlin and Dart. The habits from `rules/anti-slop.md` that code can show are reported the same way, with the scanner's name in brackets there.

Two more look for the opposite of a tell, a screen that is too plain. `action-is-ink`: the main button has the color of the text, and a bar or menu is filled with it too. `faint-layer`: a card or row without a border or shadow is under 1.06:1 against its page. They read plain stylesheets, not Tailwind classes, and only the light theme. On the style sheets of 13 public UI kits and the 12 older demos they raised one false alarm, which is repaired; one demo has a row at 1.04:1. Nobody has judged them on whole products, so they are reported and never counted.

`flat-headline` works out the text sizes of a page from its CSS, at 390, 1280 and 1440 px, and reports when the largest `h1` is under 1.2 times the largest `h2`, with both sizes. It follows `clamp()`, `calc()`, variables, `@media` and the cascade. It reads the page's own `<style>` and the sheets it links or imports, when they are in the scan. It stays silent when it can't be sure (Tailwind sizes, container units, a sheet from elsewhere, a file over the size limit) and when the `h1` is under 28 px, the size of an app title. On 8 test pages and the 12 older demos it reports three: a real fault at every width, and two pages just under the line on a phone (1.19 and 1.15). On 16 public projects it raised nothing, because it could work out none of their pages: they use Tailwind, Sass or many small components. So it helps most with a page in one file.

Translation files (`.xcstrings`, `.arb`, `.resx`, `.po`) are read for their wording only, one finding a key, with the key's name in it. German error, link and button phrases are judged where the file says it is German (`lang="de"`, `de` in its name, or the entry's language).

The scanner also pairs reset and global rules with the component rules they reach: a reset like `.app button{padding:0}` that beats `.btn` and leaves it under its padding floor is a Hard `cascade-floor` finding, with the rule that won.

It leaves out test folders, `*.stories.*` files, build output and well-known libraries too. How often its serious alerts are right on code it has never seen: 72 of 96 (75%), measured on 13 public projects on December 31, 2026. Measured with 5.0.0. 5.0.1 moved thin divider lines from Hard to Soft, and nobody has measured the share again. Method and every label: [`evals/README.md`](../evals/README.md) → 1h.

### In a pull request

`--changed` reads only the files that git reports as changed or new. `--changed=origin/main` compares with a branch. `--github` prints the findings so that GitHub shows them beside the code: Floor and Hard as errors, Soft as warnings. Only Floor and Hard fail the job.

```yaml
# .github/workflows/design.yml
name: design
on: pull_request
permissions:
  contents: read
jobs:
  scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }   # the scan compares with the target branch
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: node .claude/skills/design-engine/scripts/slop-scan.mjs --changed=origin/${{ github.base_ref }} --github
```

The path is where the skill sits in your repository. It is a text check: a green run says nothing about the rendered page.

## Automatic check (experimental, off)

`scripts/hook.mjs` can run the scanner after each edit in Claude Code. **It is not ready to turn on for everyday work.** The gate is 85% right alerts, and the last round reached 72 of 96 (75%): one alert in four would send your agent after nothing. Nothing installs it, not even the plugin.

What it does, if you want to try it: it looks only at the lines the edit changed, names Floor and Hard findings, says each one once per session in at most five lines, and says nothing when the lines are clean. It never blocks an edit; any error means silence. It leaves out test files, build output, files over 128 KB and files outside the project. It reads the nearest `DESIGN.md`, so your settings and exceptions count. It keeps hashes of what it said in your temp folder and writes nothing in the project.

```sh
node skills/design-engine/scripts/hook.mjs --help     # the entry for .claude/settings.json, and how to turn it off
```

Tested with recorded input only (`tests/hook.test.mjs`), not in a live Claude Code session. Other agents: not supported.

## Project facts, and what a change lost

Needs Node.js, nothing else. It writes nothing in the project; the list goes in a file you name.

```sh
node skills/design-engine/scripts/project.mjs facts .                      # components by use, tokens, icons, screens
node skills/design-engine/scripts/project.mjs keep /tmp/kept.json src/orders   # before a change
node skills/design-engine/scripts/project.mjs lost /tmp/kept.json              # after it
node skills/design-engine/scripts/project.mjs stale                            # what DESIGN.md names and the project no longer has
```

`lost` compares links, form fields, actions and the names other code uses (`id`, test ids). It exits with 1 when something is gone. A rename shows as one gone and one new. It reads HTML, React, Vue, Svelte, Astro, SwiftUI, Compose, Flutter, XAML and QML source. It doesn't see menus built at run time.

`stale` lists files, components and colors, and exits with 1 when there is one. Table rows marked planned, designed or removed are left out. It says nothing when the code uses no color of the file.

## Rendered measurements

Needs Playwright:

```sh
node extras/scripts/measure.mjs http://localhost:3000 m.json
node skills/design-engine/scripts/slop-scan.mjs src/ --measures m.json
```

For a web page, `--viewports` loads it at every width of the device set (320 to 2560 px) to catch sideways scroll and long lines. For a preview of a native screen, `--width` sets the device width and `--platform` names the platform:

```sh
node extras/scripts/measure.mjs http://localhost:3000 m.json --viewports
node extras/scripts/measure.mjs preview.html m.json --width 402
node skills/design-engine/scripts/slop-scan.mjs preview.html --platform ios --measures m.json
```

`--platform` takes `web`, `ios`, `android`, `macos`, `windows`, `gnome` or `kde`.

`--first-view` prints eight facts, on a laptop (1280 × 720) and a phone: the headline against the largest section heading, the filled buttons before scrolling with their words, the length of the page in screens, and five about the value that decides, the special idea, empty space and colors. For those you name the value people decide with and the special idea of the design:

```sh
node extras/scripts/measure.mjs http://localhost:3000 m.json --first-view --lead '.days-left' --idea '.who-stays'
```

They are facts, not a grade, and none has a target: a number is a reason to look. This part was tested with stand-ins only, not in a real browser yet.

## Rendered probe

The rendered probe checks what the screen shows after the cascade: inset and balance, fit, target, contrast, consistency, floating items, covered controls and cascade, in every state, theme and device frame its spec lists. It needs Playwright and a browser, its own or the installed Chrome or Edge:

```sh
# write .design-engine/probes/<screen>.probe.mjs from extras/delivery/templates/probe-spec.md, then:
node .design-engine/probes/<screen>.probe.mjs
node extras/scripts/probe/run.mjs --records records.json
```

With no browser it renders nothing, exits 3, and says **Not checked on screen** instead of a pass. It keeps only its summaries (and `units.json` after a unit run); raw records are deleted. More: [`extras/scripts/probe/README.md`](../extras/scripts/probe/README.md).
