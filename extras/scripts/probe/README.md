# Probe kit

Contents: Per screen, at run time · The right picture · Checks (Stress actions) · Units · Record format (v1)

The rendered check. The screen is the truth (`rules/build.md` → Screen is the truth): every check here reads
computed values from the rendered page, in every state, theme and device the probe spec names. `slop-scan.mjs`
stays the fast static pre-check before it.

| file | does |
|---|---|
| `collect.mjs` | runs in the page; returns one **record**: every visible node that is interactive, draws a box, holds its own text, floats, or matches a role in the spec, with the rule that won each property |
| `../browser.mjs` | finds Playwright in the skill, the project or the global packages, and starts a browser: Playwright's own, else the installed Chrome, else Edge. It never downloads one |
| `run.mjs` | renders the spec's devices × themes × states with Playwright, collects, runs the checks, writes the summary; `--records` checks records collected elsewhere |
| `picture.mjs`, `png.mjs` | is this the screen that was asked for; reads a screenshot's pixels in Node, without a package |
| `words.mjs` | what lies behind text on a picture: judges each word by the pixels next to its letters |
| `axe.mjs` | axe-core in every state, when the project has it |
| `errors.mjs` | script errors and files that did not load |
| `lib.mjs` | colours and contrast, the metric loader, the role → COMFORT kind map, exceptions |
| `units.mjs` | groups records by review unit: nodes, findings, instances to crop, fingerprints, contact-sheet HTML (Units below) |
| `invariants/*.mjs` | one check each, pure functions of a record: `inset`, `fit`, `target`, `contrast`, `consistency`, `floating`, `covered`, `cascade` |

Numbers come from two places only: `COMFORT` and `TARGET` in `slop-scan.mjs` (read with `--tables`), and the
`part` group of `extras/platforms/<platform>/tokens.json` (iOS and Android have one). The consistency tolerance is `CONSIST` in `rules/numbers.md` (a part
is flagged when it is more than `px` **and** more than `share` off its group's median). The checks hold no numbers of
their own except WCAG ratios.

## Per screen, at run time

The kit is the reference. Each screen or preview page gets its own probe, generated from `extras/delivery/templates/probe-spec.md` and saved in the
project at `.design-engine/probes/<screen>.probe.mjs`, so the next run reuses it. It names the page, the frames, the
states and how to reach each one, the roles of the app's own parts, the exceptions with their reasons, and the
items that share a bottom line.

```
node .design-engine/probes/<screen>.probe.mjs                       # renders and checks; --out <dir> writes elsewhere
node <skill-dir>/extras/scripts/probe/run.mjs .design-engine/probes/<screen>.probe.mjs --density compact
node <skill-dir>/extras/scripts/probe/run.mjs --records records.json        # check records a native runner wrote
```

Raw records go to a temp folder and are deleted after the run (`--keep-raw` keeps them for a debug session). Only
`summary.json` and `summary.md` in `.design-engine/probes/<screen>/` stay, plus `units.json` after a unit run.

The summary names the browser it used.

**Honest report.** With no Playwright or no browser, `run.mjs` renders nothing, exits 3, and the summary opens
with **Not checked on screen**, the reason, and every check that did not run. It never says "passes". Records
given with `--records` are labelled the same way: the probe did not render them. No native runners by default:
a native screen is checked through its HTML preview, or through records the user's own runner writes.

A page that still shows `{{placeholders}}` is a template: it is not judged, same line, same exit. Code samples don't
count. `measure.mjs` does the same for both.

Exit (◐ and Soft never change it): 0 no Floor or Hard finding in what ran · 1 a Floor or Hard finding · 3 not checked on screen, also when only one
run was. 3 wins over 1: get the right picture first.

**Try the kit itself:** `node evals/probe/pages.mjs` in the repo runs it on small pages in your browser and prints the
expected code beside the real one.

## The right picture

Before any check, each run is compared with what was asked for. A run that fails here gets no check, no crop and no
reviewer, and the exit code is 3:

The spec should name a **proof**: `proof: 'text=Invoice 2041'` or a selector, one thing that only this screen shows, for the
spec or for one state. Seen in the first view: the run is right, and `address`, `password` and `empty` are not asked. Not seen:
kind `proof`. Without one, the probe can only look for signs of another screen:

| kind | the run shows |
|---|---|
| `proof` | the named proof is not in the first view |
| `address` | another host or path than the one in the spec, or another hash route. Not compared after a click or a key in the state's own actions |
| `password` | a password field, on a screen whose name, state or address doesn't say sign-in |
| `flat` | one flat color in the whole view |
| `empty` | almost no text, no control, no picture, and the pixels agree |
| `theme` | light where the spec names a dark theme, or the other way round: page color and most pixels |

`proof`, `flat`, `empty` and `theme` get up to 1.5 s more before they count: an app may still be drawing. A screen that is meant to be
so says it in the spec or in one state: `expect: ['password']`. A page inside a closed shadow root or a frame counts as a picture.

## Checks

| check | tier | rule |
|---|---|---|
| `inset` | web: Hard under the floor; native: Hard at the edge, Soft under the platform table | web: every side of a drawn box ≥ the COMFORT floor for its kind. Native: the platform's own metrics (`rules/comfort.md` → Levels), so Hard only when a side has zero padding and its content sits on the edge (under `CONSIST.px`). Text-bearing boxes: the **guaranteed** inset (padding + border), because a centred `flex: 1` label hides zero padding. Icon-only controls: the **visual** inset (box edge to glyph edge) against COMFORT's `icon` row |
| `inset-balance` | Soft | left and right within `CONSIST` (`px` or `share`, the larger) of each other; the icon side may be smaller only by the platform table's difference (Android button: 24 sides, 16 icon side) |
| `fit` | Hard | no clipped text without an ellipsis, no child sticking out of its control or box, no sideways page scroll. At 320 px with text at 200%: ◐ (below) |
| `target` | Floor | hit area ≥ the platform's `TARGET` row; web under a coarse pointer (a device with `touch: true`, or a record with `pointer: "coarse"`): `TARGET.coarse`. WCAG 2.5.8 exceptions hold: a link in running text; on the web under a fine pointer, a small target with enough space around it |
| `contrast` | Floor | text 4.5:1 (3:1 large); the glyph of an icon-only control 3:1; disabled exempt. On a picture, a gradient or a loose layer: ◐, read from the pixels, or **not measured** (below). A color it can't read: not measured |
| `layer-contrast` | Soft | a stacked layer (pile, sheet, toast, menu) 3:1 against what is behind it, by fill or edge |
| `consistency` | Soft | grouped by role, size, platform and icon/label shape; groups under 3 skipped; a group whose usual padding is under the floor is left to `inset` |
| `floating` | Hard; bottom line Soft | FAB, toast, bottom bars and sheets never overlap each other or the system bars; the spec's `bottomLine` groups share one bottom edge |
| `covered` | Hard / ◐ | each control is scrolled into view, then the browser says what a click meets at its middle and near its four corners. Something else at the middle: Hard. Only at corners: ◐. Runs in every state, so also with the toast open and after an undo. A dialog, sheet, menu or popover the person opened may cover the page: one the probe can't recognize gets its role in the spec's `roles` (`sheet`, `menu`, `dialog`). A bar along the top or bottom edge never counts as opened, a cookie notice for example. Not tried, and not reported as fine: disabled controls, `pointer-events: none`, anything outside what can be scrolled into view |
| `cascade` | Hard / Soft | a reset or global rule that beats a component and leaves a drawn box under its floor (native: at the edge) is Hard; any other value it takes, Soft; an inline style over a component rule (`cascade-inline`), Soft; a win by `!important` (`cascade-important`), Soft: fix the base layer |

**Large text on a small screen.** One run more than the spec asks for: 320 px wide, every text twice as large, boxes left as they
are, first theme, first picture. It reports cut or spilling text, a price over two lines, sideways scroll, and a main action that is
gone, out of sight or covered (`spec.mainAction`, else the first control with `primary` or `cta` in its class). All ◐: WCAG asks for
200% and for 320 px, each alone (`platforms/duties/web.md`). Only `fit` runs there. Left out, and the summary says so: a spec with
no device up to 600 px, which counts as made for desktop only; a native preview; `largeText: '<reason>'` in the spec.

**Text on a picture.** People read letter by letter, so the probe asks for each word: can its letters be told from the pixels
right next to them ([WCAG technique G18](https://www.w3.org/WAI/WCAG22/Techniques/general/G18.html))? It takes a picture without
the text and one with all letters in one loud color; where they differ, there are letters. One lost letter spoils its word, a bright spot between two lines
spoils nothing. Under 4.5:1 (3:1 large) it reports ◐ with the hardest word and how many words are under, never counted. A soft
shadow behind the letters stays in the picture, so it helps where it reaches.

**Not measured.** What the probe can't look at is listed under `notMeasured` in `summary.json` and **Not measured** in
`summary.md`, with the reason: not a finding, not a pass, and no change to the exit code. That is video, a ground that moves
within a quarter of a second or runs an animation, letters filled with a picture, text blended with its ground, icons on a
picture, the edge of a layer over one, more than 12 views of such text, and every record given with `--records`. A slideshow is measured
on the picture that shows at that moment. Someone must look (`extras/checks/verify.md` → Probe).

**axe.** When the project itself has `axe-core` (looked up from the spec's folder and the current one; never downloaded, never taken
from this skill or a global package), it runs in every state of the probe, so also with the menu and the dialog open. Its
findings stand under `axe` as data, each fault once with the states it shows in, and don't count: our own levels decide. What
`contrast` or `target` found on the same element is left out there. axe can't see the order of focus or whether focus is
visible. Without the package the summary says `axe: not installed`.

**Errors on the page.** Script errors, failed requests (4xx and 5xx too), pictures and fonts that did not load are listed under
`errors` and **Errors on the page**, each different message once with a counter. They don't count. One does: a script error, or a
script that did not load, that leaves the page empty is Hard (`script`). Trackers, ads, browser extensions, a favicon and
requests a new page cut off are left out.

Exceptions live in the spec, each with a reason: `{ check, sel | match, reason, source }`. Without a reason it lifts
nothing. A Hard finding lifts only with `source: user` or `locked` (`rules/base.md` → Precedence). Floors take none.

### Stress actions

Four tries of `checks/stress.md` as actions of a state (`extras/delivery/templates/probe-spec.md`): `text`, `offline`, `slow`, `fail`.

- `slow` and `fail` touch only what scripts ask for (`fetch`, XHR), never the page's own files. A request that a service worker
  answers is not caught.
- `text` changes the element on screen, not the data. It shows if the layout holds. That the app cuts, sorts or searches such a
  name well needs the value in the data.
- What the probe itself broke, a request while offline or the error 500 it answered, is not listed as an error of the page. A script
  error it causes is.

## Units

For component review (`extras/checks/review/component.md`). `--units` runs the same matrix and also writes, under the
output folder:

| file | holds |
|---|---|
| `units.json` | per unit: `id`, `kind` (component or section), `selector`, `instances`, `states` seen, `bbox` per run, `fingerprint`, finding counts, `crops`, `sheets`. Stays after the gate |
| `units/<unit>/nodes.json` | the unit's probe slice: its nodes in every run, with `run`, box, ink, padding, border, colours, font, radius, hit, overflow, disabled, selected, cascade, state label |
| `units/<unit>/findings.json` | the probe findings on those nodes |
| `units/<unit>/<device>-<theme>-<state>-<n>.png` | up to 3 instances per run (first, longest text, one in a non-default state), padded 16 px, animations off, caret hidden |
| `units/<unit>/sheet-<n>.png` | contact sheets: rows = state, columns = theme × device, at most 3, rendered from a local HTML grid in the same browser |

- A unit is the nearest `[data-component]` (`<id>/<variant>`), else an entry of the spec's `units` map, else the
  nearest `[data-region]` (`section/<name>`).
- A unit's own `states` in the spec (`hover`, `focus`, `pressed`) are reached on its first instance in each
  default-state run, collected and checked like any state (`<unit> <state>` in the summary).
- **Fingerprint:** a hash of the unit's computed look in every run (box size, padding, border, colours, font,
  radius, hit, state flags; not its position or live text), plus `spec.unitSources[<id>]` when the builder passes
  the unit's source excerpt and token slice. Equal fingerprints mean nothing the probe reads changed.
- With `--records` there are no crops: `units.json` says `checkedOnScreen: false`.
- The crops and sheets are temp files. Delete `units/` after the gate; keep `units.json`.

## Record format (v1)

One record per page × device × theme × state. `safeArea` is looked up per device (`platforms/device-frames.md` → Geometry). `collect.mjs` writes it; a native runner may write the same shape.

```json
{
  "page": "/preview/ios.html", "device": "iPhone 18 Pro", "platform": "ios", "theme": "dark", "state": "sheet open",
  "viewport": { "w": 402, "h": 874 }, "scroll": { "w": 402, "h": 874 }, "safeArea": { "top": <n>, "bottom": <n> }, "pointer": "coarse",
  "nodes": [ { "id": 3, "parent": 0, "sel": "main.app > button.icon-btn", "...": "see below" } ]
}
```

| field | meaning |
|---|---|
| `shown` (record) | what the picture shows, for the section above: `asked`, `address`, `wants` (`light` or `dark`), `chars`, `controls`, `pictures`, `boxes`, `password`, `background`, `frame`, `proof`, and the shares `flat`, `light`, `dark` of its pixels. Left out: not judged |
| `id`, `parent` | index in `nodes`; nearest collected ancestor, or null |
| `sel` | a short path (up to three steps) used in findings and exceptions |
| `tag`, `role`, `size` | element; role from the spec's `roles` map, else inferred (`button`, `icon-button`, `chip`, `fab`, `toast`, `sheet`, `dialog`, `tab`, `tab-bar`, `input`, `link`, `list-row`, `card`, `badge`, `box`, `text`); size from `data-size` or a size class, else `default` |
| `name`, `text`, `ownText` | accessible name; its visible text (icon-font ligatures left out); false when all of that text belongs to nodes inside it |
| `box`, `ink` | border box `{x,y,w,h}` in CSS px; the union of what it draws inside (text glyph boxes and icons), or null |
| `padding`, `border` | computed `[top, right, bottom, left]` in px |
| `bg`, `behind`, `color`, `borderColor` | computed colours, as `rgb()` where the browser can turn them; `behind` is what the ancestors paint together, null over a picture or gradient |
| `ground`, `behindGround` | what the text, or the whole box, is painted on: `color`, `picture`, `gradient` or `layer` (a loose element with no text). Left out: flat colors |
| `words` | text on a picture, after `words.mjs` looked: `{ ratio, word, under, of }`, the hardest word and how many are under what they need, or `{ why }` when it could not be measured |
| `hits`, `unseen` | what answers a click instead of the control: `[{ at, sel, node, around, beside, layer, modal, box, layerBox }]`, empty when nothing does; or why no click was tried. `hitsFailed` on the record: none could be |
| `font` | `{ size, weight, lineHeight }` in px |
| `radius`, `position`, `z` | top-left radius in px; computed position; z-index |
| `overflow` | `{ by, clipped, ellipsis, scrolls }`: how far its text runs past its box sideways, and how the box handles it; `{ below, clippedY, scrollsY, clamp }`: the same downward |
| `textScale`, `lostAction` (record) | 2 on the large-text run; the main action the large text took away, `{ sel, why }` |
| `main`, `brokenPrice` | matches `spec.mainAction`; on the large-text run, a price that breaks over two lines |
| `interactive`, `disabled`, `selected`, `hit` | a control; disabled or `aria-disabled`; selected, pressed or checked; hit area `{w,h}` including a positioned `::before` / `::after` |
| `icon`, `iconOnly`, `iconSide` | holds an icon; only an icon; `start` or `end` of the label |
| `drawsBox`, `floating`, `stacked`, `inlineText` | paints a fill, border or shadow; fixed or sticky; overlaps an earlier sibling box; a link inside running text |
| `inline` | properties set in its `style=""` |
| `platform` | from the nearest `[data-platform]`, else the record's |
| `unit`, `unitRoot` | the review unit: the nearest `[data-component]` as `<id>/<variant>`, else the spec's `units` map, else the nearest `[data-region]` as `section/<name>`; null when none. `unitRoot`: the node is that unit's root element (a root that draws nothing is not collected; `units.mjs` then takes the unit's topmost nodes) |
| `stateLabel` | the nearest `.sheet-state[data-state]` (a component page labels each instance this way), else the nearest `[data-state]`, else null |
| `cascade` | per property where rules disagree: `{ value, won, spec, important, global, inline, lost: [{ sel, spec, value, important, global, inline }] }`; `global` = the subject is a bare element or `*` |

Properties read for `cascade`: the four paddings, background colour and image, top border width and colour,
`color`, `top` / `right` / `bottom` / `left`, `height`, `min-height`, `width`, top-left radius, `font-size`.
Cross-origin sheets can't be read; layered rules lose to unlayered ones; nested CSS rules are not read yet.
