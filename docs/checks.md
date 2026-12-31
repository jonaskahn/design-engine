# Run the checks yourself

[Back to the README](../README.md)

The skill runs these checks as it works: the scanner in both editions, the rendered measurements and the probe in the full edition. You can also run them by hand, from a checkout of this repository.

Checks cover accessibility, component states, layout drift and generic design patterns. Device or manual checks that did not run are reported as not checked.

## Source scanner

Needs Node.js, nothing else.

```sh
node skills/design-engine/scripts/slop-scan.mjs src/
node skills/design-engine/scripts/slop-scan.mjs src/ --json
node skills/design-engine/scripts/slop-scan.mjs --rules
```

The scanner reads project settings and documented exceptions from `DESIGN.md`. It exits with code 1 on a floor or Hard finding, and with code 2 when nothing was scanned (a wrong path, or a folder with no file it reads).

It reads code, not notes about code: comments, log lines and thrown messages are not judged. In a folder it leaves out test files and minified bundles; name a test file to scan it.

The scanner also pairs reset and global rules with the component rules they reach: a reset like `.app button{padding:0}` that beats `.btn` and leaves it under its padding floor is a Hard `cascade-floor` finding, with the rule that won.

## Project facts, and what a change lost

Needs Node.js, nothing else. It writes nothing in the project; the list goes in a file you name.

```sh
node skills/design-engine/scripts/project.mjs facts .                      # components by use, tokens, icons, screens
node skills/design-engine/scripts/project.mjs keep /tmp/kept.json src/orders   # before a change
node skills/design-engine/scripts/project.mjs lost /tmp/kept.json              # after it
```

`lost` compares links, form fields, actions and the names other code uses (`id`, test ids). It exits with 1 when something is gone. A rename shows as one gone and one new. It reads HTML, React, Vue, Svelte, Astro, SwiftUI, Compose, Flutter, XAML and QML source. It doesn't see menus built at run time.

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

## Rendered probe

The rendered probe checks what the screen shows after the cascade: inset and balance, fit, target, contrast, consistency, floating items and cascade, in every state, theme and device frame its spec lists. It needs Playwright and a browser:

```sh
# write .design-engine/probes/<screen>.probe.mjs from extras/delivery/templates/probe-spec.md, then:
node .design-engine/probes/<screen>.probe.mjs
node extras/scripts/probe/run.mjs --records records.json
```

With no browser it renders nothing, exits 3, and says **Not checked on screen** instead of a pass. It keeps only its summaries (and `units.json` after a unit run); raw records are deleted. More: [`extras/scripts/probe/README.md`](../extras/scripts/probe/README.md).
