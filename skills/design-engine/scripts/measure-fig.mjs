#!/usr/bin/env node
// design-engine · measure-fig
// measure.mjs for an OpenPencil `.fig` mockup (library/openpencil.md → Check): reads the node tree and writes
// measures.json in the same shape, for `slop-scan.mjs --measures` and `--baseline` (quality/verify.md).
// Node >= 18, no dependencies. Values come from the file, not a browser: padding, text size, line height,
// colors, control sizes, group gaps, text wider than its frame.
//
// Usage: node measure-fig.mjs <file.fig> [out.json] [--platform web|ios|android] [--regions] [--scope <layer name>]
//        node measure-fig.mjs --fig-json <tree.json> [out.json] [...]
//   <file.fig>   read through the OpenPencil CLI (`openpencil eval`; OPENPENCIL_BIN names another binary)
//   --fig-json   a dump saved over MCP: run `slop-scan.mjs --fig-dump` through the MCP `eval` tool
//   --platform   the TARGET row for ◐ rendered-target (default: slop-scan's --platform)
//   --regions    also records the boxes of each top frame's direct children, for `slop-scan.mjs --baseline`
//   --scope      the changed layer: regions that are it are `inside`, regions that hold it `contains`
// Exit code: 0 written · 2 bad input · 3 no CLI and no --fig-json (Not checked).
import { writeFileSync, existsSync } from 'node:fs';
import { loadFig, figMeasures, figRegions, bin } from './fig-tree.mjs';

const argv = process.argv.slice(2);
const flag = (name) => { const i = argv.indexOf(name); return i < 0 ? null : argv.splice(i, 2)[1]; };
const json = flag('--fig-json');
const platform = flag('--platform');
const scope = flag('--scope');
const regions = argv.includes('--regions') && argv.splice(argv.indexOf('--regions'), 1);
const fig = json ? null : argv.shift();
const out = argv[0] || 'measures.json';
const given = json || fig;
if (!given || !existsSync(given)) { console.error(`usage: node measure-fig.mjs <file.fig | --fig-json tree.json> [out.json]${given ? ` · cannot read ${given}` : ''}`); process.exit(2); }

let tree;
try { tree = loadFig({ fig, json }); } catch (e) { console.error(e.message); process.exit(2); }
if (tree.missing) {
  console.log(`Not checked: no OpenPencil CLI (${bin()}). Run the slop-scan.mjs --fig-dump script through the MCP eval tool, then pass --fig-json.`);
  process.exit(3);
}
const items = figMeasures(tree.pages, given, { platform });
if (regions) items.push(...figRegions(tree.pages, given, scope));
writeFileSync(out, JSON.stringify({ page: given, items }, null, 2));
console.log(`${items.length} measures -> ${out}`);
