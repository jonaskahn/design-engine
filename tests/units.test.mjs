import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildUnits, fingerprint, pickInstances, rootsOf, contactSheets, unitSelector, padded, slug, canonical } from '../skills/design-engine/extras/scripts/probe/units.mjs';
import { checkRecord } from '../skills/design-engine/extras/scripts/probe/run.mjs';
import { check as targets } from '../skills/design-engine/extras/scripts/probe/invariants/target.mjs';
import { scoreRun, agreement } from '../evals/units/score.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const records = () => JSON.parse(readFileSync(join(root, 'evals/units/records.json'), 'utf8'));
const answers = JSON.parse(readFileSync(join(root, 'evals/units/answers.json'), 'utf8'));
function temporary(t) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-units-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('units group nodes and attribute findings by run and selector', () => {
  const recs = records();
  const findings = recs.flatMap((r) => checkRecord(r));
  const { manifest } = buildUnits(recs, findings);
  const ids = manifest.map((m) => m.id);
  assert.deepEqual(ids, ['button/primary', 'callout', 'card/batch', 'chip/filter', 'icon-button', 'section/filters', 'text-field']);
  const chip = manifest.find((m) => m.id === 'chip/filter');
  assert.equal(chip.instances, 3);
  assert.equal(chip.findings.floor, 1, 'the dark selected chip fails contrast once');
  assert.equal(manifest.find((m) => m.id === 'card/batch').findings.soft, 2, 'inset balance in both themes');
  assert.deepEqual(manifest.find((m) => m.id === 'button/primary').states, ['default', 'pending']);
  assert.equal(manifest.find((m) => m.id === 'section/filters').kind, 'section');
});

test('only keeps the listed units', () => {
  const { manifest } = buildUnits(records(), [], {}, { only: ['chip/filter'] });
  assert.deepEqual(manifest.map((m) => m.id), ['chip/filter']);
});

test('fingerprints ignore position and live text, and follow the computed look', () => {
  const recs = records();
  const base = buildUnits(recs).manifest.find((m) => m.id === 'card/batch').fingerprint;
  assert.match(base, /^[0-9a-f]{12}$/);
  const moved = records();
  for (const r of moved) for (const n of r.nodes) if (n.unit === 'card/batch') { n.box.x += 40; n.box.y += 300; n.text = 'Batch 215 · Sidama'; }
  assert.equal(buildUnits(moved).manifest.find((m) => m.id === 'card/batch').fingerprint, base);
  const fixed = records();
  for (const r of fixed) for (const n of r.nodes) if (n.sel === 'main > section.card') n.padding = [16, 16, 16, 16];
  assert.notEqual(buildUnits(fixed).manifest.find((m) => m.id === 'card/batch').fingerprint, base);
  assert.notEqual(buildUnits(recs, [], { unitSources: { 'card/batch': 'tokens v2' } }).manifest.find((m) => m.id === 'card/batch').fingerprint, base);
  assert.equal(fingerprint({ b: [], a: [] }), fingerprint({ a: [], b: [] }));
  assert.equal(canonical({ b: 1, a: [2, { d: 1, c: 0 }] }), '{"a":[2,{"c":0,"d":1}],"b":1}');
});

test('instances: first, longest text, one in a non-default state', () => {
  const nodes = records()[0].nodes.filter((n) => n.unit === 'chip/filter');
  const picks = pickInstances(rootsOf(nodes));
  assert.deepEqual(picks.map((n) => n.text), ['Today', 'Light roast']);
  const topmost = rootsOf([{ id: 1, parent: 0, unitRoot: false }, { id: 2, parent: 1, unitRoot: false }]);
  assert.deepEqual(topmost.map((n) => n.id), [1]);
  assert.deepEqual(padded({ x: 4, y: 30, w: 10, h: 10 }, 16, { w: 40, h: 1000 }), { x: 0, y: 14, w: 30, h: 42 });
});

test('selectors and folder names come from the id', () => {
  assert.equal(unitSelector('button/primary'), '[data-component="button"][data-variant="primary"]');
  assert.equal(unitSelector('section/filters'), '[data-region="filters"]');
  assert.equal(unitSelector('chip/filter', { units: { 'chip/filter': { sel: '.sug' } } }), '.sug');
  assert.equal(slug('button/primary'), 'button-primary');
});

test('contact sheets: rows are states, columns theme by device, at most three sheets', () => {
  const crops = [];
  for (const state of ['default', 'hover', 'focus', 'pressed', 'disabled']) for (const theme of ['light', 'dark']) crops.push({ file: `${state}-${theme}.png`, state, theme, device: 'phone' });
  const sheets = contactSheets('button/primary', crops);
  assert.equal(sheets.length, 2);
  assert.match(sheets[0], /<th>light · phone<\/th><th>dark · phone<\/th>/);
  assert.equal((sheets[0].match(/<tr><th>/g) || []).length, 5, 'a header row and four states');
  assert.equal(contactSheets('x', crops, { rows: 1 }).length, 3);
});

test('run.mjs --records --units writes units.json and per-unit slices without crops', (t) => {
  const out = temporary(t);
  const r = spawnSync(process.execPath, [join(root, 'skills/design-engine/extras/scripts/probe/run.mjs'), '--records', join(root, 'evals/units/records.json'), '--out', out, '--units', 'chip/filter,card/batch'], { encoding: 'utf8' });
  assert.equal(r.status, 1, r.stderr);
  const units = JSON.parse(readFileSync(join(out, 'units.json'), 'utf8'));
  assert.equal(units.checkedOnScreen, false);
  assert.deepEqual(units.units.map((u) => u.id), ['card/batch', 'chip/filter']);
  const slice = JSON.parse(readFileSync(join(out, 'units/chip-filter/nodes.json'), 'utf8'));
  assert.equal(slice.length, 6);
  assert.ok(slice.every((n) => n.run && n.padding && !('text' in n)));
  assert.equal(JSON.parse(readFileSync(join(out, 'units/chip-filter/findings.json'), 'utf8')).length, 1);
  assert.equal(existsSync(join(out, 'units/chip-filter/sheet-1.png')), false);
  assert.match(readFileSync(join(out, 'summary.md'), 'utf8'), /By unit/);
});

test('web targets need 44 px under a coarse pointer, 24 px otherwise', () => {
  const ctx = { target: { web: 24, coarse: 44, ios: 44, android: 48 } };
  const n = { sel: '.chip', interactive: true, box: { w: 32, h: 32 } };
  assert.deepEqual(targets({ platform: 'web', nodes: [n] }, ctx), []);
  assert.equal(targets({ platform: 'web', pointer: 'coarse', nodes: [n] }, ctx)[0].floor, 44);
  assert.deepEqual(targets({ platform: 'web', pointer: 'coarse', nodes: [{ ...n, inlineText: true }] }, ctx), []);
  assert.equal(targets({ platform: 'ios', pointer: 'coarse', nodes: [n] }, ctx)[0].floor, 44);
});

test('score: recall, precision, clean-twin noise, locked violations, agreement', () => {
  const run = JSON.parse(readFileSync(join(root, 'evals/units/sample-run.json'), 'utf8'));
  const s = scoreRun(answers, run);
  assert.equal(s.recall, 0.5);
  assert.equal(s.precision, 1);
  assert.deepEqual([s.cleanFalse, s.cleanMinor], [0, 1]);
  assert.equal(s.locked, 2, 'the recorded exception and a change to the locked accent');
  assert.deepEqual(s.perFixture, { 'page-seeded': ['D1', 'D3', 'D4'], 'sheet-seeded': ['D2', 'D5', 'D6'] });
  const empty = scoreRun(answers, {});
  assert.equal(agreement([s, s, s]), 1);
  assert.equal(agreement([s, empty]), 0);
  assert.equal(agreement([s]), null);
});
