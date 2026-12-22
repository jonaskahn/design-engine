# Probe kit

Contents: Per app, at run time · Checks · Units · Record format (v1)

The rendered check. The screen is the truth (`core/build.md` → Screen is the truth): every check here reads
computed values from the rendered page, in every state, theme and device the probe spec names. `slop-scan.mjs`
stays the fast static pre-check before it.

| file | does |
|---|---|
| `collect.mjs` | runs in the page; returns one **record**: every visible node that is interactive, draws a box, holds its own text, floats, or matches a role in the spec, with the rule that won each property |
| `run.mjs` | renders the spec's devices × themes × states with Playwright, collects, runs the checks, writes the summary; `--records` checks records collected elsewhere |
| `lib.mjs` | colours and contrast, the metric loader, the role → COMFORT kind map, exceptions |
| `units.mjs` | groups records by review unit: nodes, findings, instances to crop, fingerprints, contact-sheet HTML (Units below) |
| `invariants/*.mjs` | one check each, pure functions of a record: `inset`, `fit`, `target`, `contrast`, `consistency`, `floating`, `cascade` |

Numbers come from two places only: `COMFORT` and `TARGET` in `slop-scan.mjs` (read with `--tables`), and the
`part` group of `platforms/<platform>.tokens.json` (iOS and Android have one). The consistency tolerance is `CONSIST` in the scanner tables (a part
is flagged when it is more than `px` **and** more than `share` off its group's median). The checks hold no numbers of
their own except WCAG ratios.

## Per app, at run time

The kit is the reference. Each app gets its own probe, generated from `templates/probe-spec.md` and saved in the
project at `.design-engine/probes/<app>.probe.mjs`, so the next run reuses it. It names the page, the frames, the
states and how to reach each one, the roles of the app's own parts, the exceptions with their reasons, and the
items that share a bottom line.

```
node .design-engine/probes/<app>.probe.mjs                       # renders and checks
node <skill>/scripts/probe/run.mjs .design-engine/probes/<app>.probe.mjs --density compact
node <skill>/scripts/probe/run.mjs --records records.json        # check records a native runner wrote
```

Raw records go to a temp folder and are deleted after the run (`--keep-raw` keeps them for a debug session). Only
`.design-engine/probes/<app>/summary.json` and `summary.md` stay.

**Honest report.** With no Playwright or no browser, `run.mjs` renders nothing, exits 3, and the summary opens
with **Not checked on screen**, the reason, and every check that did not run. It never says "passes". Records
given with `--records` are labelled the same way: the probe did not render them. No native runners by default:
a native screen is checked through its HTML preview, or through records the user's own runner writes.

Exit: 0 no Floor or Hard finding in what ran · 1 a Floor or Hard finding · 3 not checked on screen.

## Checks

| check | tier | rule |
|---|---|---|
| `inset` | Hard under the floor; Soft under the platform table | every side of a drawn box ≥ the COMFORT floor for its kind. Text-bearing boxes: the **guaranteed** inset (padding + border), because a centred `flex: 1` label hides zero padding. Icon-only controls: the **visual** inset (box edge to glyph edge) against COMFORT's `icon` row |
| `inset-balance` | Soft | left and right within max(4px, 25%) of each other; the icon side may be smaller only by the platform table's difference (Android button: 24 sides, 16 icon side) |
| `fit` | Hard | no clipped text without an ellipsis, no child sticking out of its control or box, no sideways page scroll |
| `target` | Floor | hit area ≥ the `TARGET` row: 44 pt iOS, 48 dp Android, 24 px web, 44 px web under a coarse pointer (`TARGET.coarse`; a device with `touch: true`, or a record with `pointer: "coarse"`); inline links in running text exempt (WCAG 2.5.8) |
| `contrast` | Floor | text 4.5:1 (3:1 large); the glyph of an icon-only control 3:1; disabled exempt |
| `contrast-layer` | Soft | a stacked layer (pile, sheet, toast, menu) 3:1 against what is behind it, by fill or edge |
| `consistency` | Soft | grouped by role, size, platform and icon/label shape; groups under 3 skipped; a group whose usual padding is under the floor is left to `inset` |
| `floating` | Hard; bottom line Soft | FAB, toast, bottom bars and sheets never overlap each other or the system bars; the spec's `bottomLine` groups share one bottom edge |
| `cascade` | Hard / Soft | a reset or global rule that beats a component and leaves a drawn box under its floor is Hard; any other value it takes, Soft; an inline style over a component rule (`cascade-inline`), Soft; a win by `!important` (`cascade-override`), Soft: fix the base layer |

Exceptions live in the spec, each with a reason: `{ check, sel | match, reason, source }`. Without a reason it lifts
nothing. A Hard finding lifts only with `source: user` or `locked` (`core/rules.md` → Precedence). Floors take none.

## Units

For component review (`quality/review/component.md`). `--units` runs the same matrix and also writes, under the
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

One record per page × device × theme × state. `collect.mjs` writes it; a native runner may write the same shape.

```json
{
  "page": "/preview/ios.html", "device": "iPhone 18 Pro", "platform": "ios", "theme": "dark", "state": "sheet open",
  "viewport": { "w": 402, "h": 874 }, "scroll": { "w": 402, "h": 874 }, "safeArea": { "top": 62, "bottom": 34 }, "pointer": "coarse",
  "nodes": [ { "id": 3, "parent": 0, "sel": "main.app > button.icon-btn", "...": "see below" } ]
}
```

| field | meaning |
|---|---|
| `id`, `parent` | index in `nodes`; nearest collected ancestor, or null |
| `sel` | a short path (up to three steps) used in findings and exceptions |
| `tag`, `role`, `size` | element; role from the spec's `roles` map, else inferred (`button`, `icon-button`, `chip`, `fab`, `toast`, `sheet`, `dialog`, `tab`, `tab-bar`, `input`, `link`, `list-row`, `card`, `badge`, `box`, `text`); size from `data-size` or a size class, else `default` |
| `name`, `text` | accessible name; its own visible text (icon-font ligatures left out) |
| `box`, `ink` | border box `{x,y,w,h}` in CSS px; the union of what it draws inside (text glyph boxes and icons), or null |
| `padding`, `border` | computed `[top, right, bottom, left]` in px |
| `bg`, `behind`, `color`, `borderColor` | computed colours; `behind` is the nearest painted ancestor's background |
| `font` | `{ size, weight, lineHeight }` in px |
| `radius`, `position`, `z` | top-left radius in px; computed position; z-index |
| `overflow` | `{ by, clipped, ellipsis, scrolls }`: how far its text runs past its box, and how the box handles it |
| `interactive`, `disabled`, `selected`, `hit` | a control; disabled or `aria-disabled`; selected, pressed or checked; hit area `{w,h}` including a positioned `::before` / `::after` |
| `icon`, `iconOnly`, `iconSide` | holds an icon; only an icon; `start` or `end` of the label |
| `drawsBox`, `floating`, `stacked`, `inlineText` | paints a fill, border or shadow; fixed or sticky; overlaps an earlier sibling box; a link inside running text |
| `inline` | properties set in its `style=""` |
| `platform` | from the nearest `[data-platform]`, else the record's |
| `unit`, `unitRoot` | the review unit: the nearest `[data-component]` as `<id>/<variant>`, else the spec's `units` map, else the nearest `[data-region]` as `section/<name>`; null when none. `unitRoot`: the node is that unit's root element (a root that draws nothing is not collected; `units.mjs` then takes the unit's topmost nodes) |
| `stateLabel` | the nearest `[data-state]` (the component sheet labels each instance this way), else null |
| `cascade` | per property where rules disagree: `{ value, won, spec, important, global, inline, lost: [{ sel, spec, value, important, global, inline }] }`; `global` = the subject is a bare element or `*` |

Properties read for `cascade`: the four paddings, background colour and image, top border width and colour,
`color`, `top` / `right` / `bottom` / `left`, `height`, `min-height`, `width`, top-left radius, `font-size`.
Cross-origin sheets can't be read; layered rules lose to unlayered ones; nested CSS rules are not read yet.
