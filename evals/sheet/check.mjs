#!/usr/bin/env node
// Regression check for skills/design-engine/extras/scripts/sheet-check.mjs (the component sheet's sync check).
// Run from anywhere: node evals/sheet/check.mjs
// good.html is the Gravity sample sheet, in step with DESIGN.md. drift.html is the same sheet after the design moved
// on: the old surface and container colors, a hand-typed --color-brand, the stat section gone (stat is core on
// application and in the Components index), an empty left-out reason, a forced hover written apart from :hover,
// the button's pending state missing and no "Generated from DESIGN.md" line.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const script = join(here, '..', '..', 'skills', 'design-engine', 'extras', 'scripts', 'sheet-check.mjs');
const { readCatalog, readDesign, readSheet, check, tokenBlock } = await import(script);
const catalog = readCatalog(readFileSync(join(here, '..', '..', 'skills', 'design-engine', 'extras', 'elements', 'component-sheet.md'), 'utf8'));
const design = readDesign(readFileSync(join(here, 'DESIGN.md'), 'utf8'));
const sheet = (f) => readSheet(readFileSync(join(here, f), 'utf8'));
const count = (fs) => fs.reduce((m, f) => ((m[f.id] = (m[f.id] || 0) + 1), m), {});

const cases = [
  { name: 'in step (application)', file: 'good.html', surface: 'application', expected: { hard: 0, soft: 0 }, ids: {} },
  // Without a surface only the core tier is required; the application parts on the sheet are extra, not wrong.
  { name: 'in step (no surface)', file: 'good.html', surface: '', expected: { hard: 0, soft: 0 }, ids: {} },
  // The same sheet held against another surface: the seven commerce parts are missing.
  { name: 'wrong surface (commerce)', file: 'good.html', surface: 'commerce', expected: { hard: 7, soft: 0 }, ids: { 'sheet-missing': 7 } },
  { name: 'drift', file: 'drift.html', surface: 'application', expected: { hard: 10, soft: 2 },
    ids: { 'sheet-missing': 1, 'sheet-left-out-reason': 1, 'sheet-index-missing': 1, 'sheet-token-drift': 5, 'sheet-token-unknown': 1, 'sheet-force-unpaired': 1, 'sheet-state-missing': 1, 'sheet-header': 1 } },
];

let failed = false;
for (const c of cases) {
  const out = check({ catalog, design, sheet: sheet(c.file), surface: c.surface });
  const ids = count(out.findings);
  const bad = Object.entries(c.expected).filter(([k, v]) => out.counts[k] !== v).map(([k, v]) => `${k} ${out.counts[k]} (expected ${v})`);
  for (const [id, n] of Object.entries(c.ids)) if ((ids[id] || 0) !== n) bad.push(`${id} ${ids[id] || 0} (expected ${n})`);
  for (const id of Object.keys(ids)) if (!(id in c.ids)) bad.push(`unexpected ${id} ×${ids[id]}`);
  console.log(`${bad.length ? 'FAIL' : 'PASS'}  ${c.name}${bad.length ? `: ${bad.join(', ')}` : ''}`);
  if (bad.length) failed = true;
}

// The generated token block is what good.html carries, line for line.
const block = tokenBlock(design).split('\n').map((l) => l.trim());
const html = readFileSync(join(here, 'good.html'), 'utf8');
const missing = block.filter((l) => !html.includes(l));
console.log(`${missing.length ? 'FAIL' : 'PASS'}  --print-tokens matches the sheet${missing.length ? `: ${missing.length} lines differ` : ''}`);
if (missing.length) failed = true;

// The CLI: exit 0 in step, 1 on a Hard finding, 2 on bad input.
const run = (args) => { try { execFileSync('node', [script, ...args], { stdio: 'pipe' }); return 0; } catch (e) { return e.status; } };
const exits = [
  ['exit 0 in step', [join(here, 'good.html'), '--design', join(here, 'DESIGN.md'), '--surface', 'application'], 0],
  ['exit 1 on drift', [join(here, 'drift.html'), '--design', join(here, 'DESIGN.md'), '--surface', 'application'], 1],
  ['exit 2 with no sheet', [join(here, 'nothing.html')], 2],
];
for (const [name, args, want] of exits) {
  const got = run(args);
  console.log(`${got === want ? 'PASS' : 'FAIL'}  ${name}${got === want ? '' : `: got ${got}`}`);
  if (got !== want) failed = true;
}
process.exit(failed ? 1 : 0);
