// The probe never guesses the contrast of text on a photo or a gradient. No browser: a small stand-in page is enough
// for the collector, because it reads only boxes, computed styles and text.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check } from '../extras/scripts/probe/invariants/contrast.mjs';
import { collect, h } from './page-stand-in.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const judge = (body) => check(collect(body), {}).map((f) => `${f.tier} ${f.el.split(' > ').pop()}`);
const white = { color: 'rgb(255, 255, 255)' }, dark = { color: 'rgb(20, 20, 20)' }, photo = { backgroundImage: 'url("sea.jpg")' }, cover = { position: 'absolute' };

test('text on a photo or a gradient is not measured: no false alarm for white text, no false pass for dark text', () => {
  for (const color of [white, dark]) {
    assert.deepEqual(judge(h('body', {}, h('section', { style: photo }, h('h1', { style: color }, 'Tides')))), ['unmeasured h1']);
    assert.deepEqual(judge(h('body', {}, h('section', { style: { backgroundImage: 'linear-gradient(red, blue)' } }, h('h1', { style: color }, 'Tides')))), ['unmeasured h1']);
    // the photo is an <img> or a loose element beside the text, or a pseudo-element of its parent
    assert.deepEqual(judge(h('body', {}, h('section', {}, h('img', { style: cover }), h('h1', { style: color }, 'Tides')))), ['unmeasured h1']);
    assert.deepEqual(judge(h('body', {}, h('section', {}, h('div', { style: { ...cover, ...photo } }), h('h1', { style: color }, 'Tides')))), ['unmeasured h1']);
    assert.deepEqual(judge(h('body', {}, h('section', { before: { content: '""', position: 'absolute', width: '400px', height: '200px', ...photo } }, h('h1', { style: color }, 'Tides')))), ['unmeasured h1']);
  }
  const gradientText = { color: 'rgba(0, 0, 0, 0)', backgroundImage: 'linear-gradient(red, blue)' };
  assert.deepEqual(judge(h('body', {}, h('h1', { style: gradientText }, 'Tides'))), ['unmeasured h1']);
});

test('text on a solid card over a photo is still measured, and so is flat text next to a picture', () => {
  const card = (color) => h('body', {}, h('section', { style: photo }, h('div.card', { style: { backgroundColor: 'rgb(255, 255, 255)' } }, h('p', { style: color }, 'High water 14:20'))));
  assert.deepEqual(judge(card(dark)), []);
  assert.deepEqual(judge(card({ color: 'rgb(190, 190, 190)' })), ['floor p']);
  const beside = h('body', {}, h('img', { box: [0, 0, 100, 200] }), h('p', { style: { color: 'rgb(190, 190, 190)' }, box: [120, 0, 200, 60] }, 'High water 14:20'));
  assert.deepEqual(judge(beside), ['floor p']);
});

test('a see-through layer is mixed with the color under it', () => {
  const page = (color) => h('body', { style: { backgroundColor: 'rgb(0, 0, 0)' } }, h('div', { style: { backgroundColor: 'rgba(255, 255, 255, 0.1)' } }, h('p', { style: color }, 'High water')));
  const p = collect(page(white)).nodes.find((n) => n.tag === 'p');
  assert.equal(p.behind, 'rgb(26, 26, 26)');
  assert.deepEqual(judge(page(white)), []);
  assert.deepEqual(judge(page(dark)), ['floor p']);
});

test('an icon-only control on a photo is not measured; its own glyph is not a picture behind it', () => {
  const button = () => h('button', { style: white, 'aria-label': 'Close' }, h('svg', { box: [10, 10, 24, 24] }));
  assert.deepEqual(judge(h('body', {}, h('section', { style: photo }, button()))), ['unmeasured button']);
  assert.deepEqual(judge(h('body', { style: { backgroundColor: 'rgb(255, 255, 255)' } }, h('section', {}, h('button', { style: dark, 'aria-label': 'Close' }, h('img', { box: [10, 10, 24, 24] }))))), []);
});

test('a box is not judged in its own color for the text of the nodes inside it', () => {
  const rec = collect(h('body', { style: { backgroundColor: 'rgb(0, 0, 0)' } }, h('div', { style: { backgroundColor: 'rgb(20, 20, 20)' } }, h('p', { style: white }, 'High water'))));
  assert.deepEqual(check(rec, {}), []);
});

test('a color the probe cannot read is not measured; a record without the new fields still is', () => {
  const node = { sel: '.a', text: 'Hello', color: 'rgb(170, 170, 170)', bg: 'rgba(0, 0, 0, 0)', behind: 'rgb(255, 255, 255)', font: { size: 16, weight: 400 } };
  const tier = (n) => check({ nodes: [{ ...node, ...n }] }, {}).map((f) => f.tier);
  assert.deepEqual(tier({}), ['floor']);
  assert.deepEqual(tier({ color: 'oklch(0.5 0.1 200)' }), ['unmeasured']);
  assert.deepEqual(tier({ behind: 'color(display-p3 1 1 1)' }), ['unmeasured']);
  assert.deepEqual(tier({ behind: 'color(display-p3 1 1 1)', bg: 'rgb(255, 255, 255)' }), ['floor']);
  assert.deepEqual(tier({ text: '', drawsBox: true, role: 'toast', behindGround: 'picture', behind: null }), ['unmeasured']);
});

test('the summary lists what was not measured, apart from findings, and leaves the exit code alone', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-probe-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const records = join(dir, 'r.json');
  const rec = collect(h('body', {}, h('section', { style: photo }, h('h1', { style: white }, 'Tides'))));
  writeFileSync(records, JSON.stringify(rec));
  const r = spawnSync(process.execPath, [join(root, 'extras/scripts/probe/run.mjs'), '--records', records, '--out', dir], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /Floor 0 · Hard 0 · Soft \d+ · Not measured 1/);
  assert.match(r.stdout, /\*\*Not measured\*\*[^\n]*\n- contrast · [^\n]*sits on a picture/);
  const summary = JSON.parse(readFileSync(join(dir, 'summary.json'), 'utf8'));
  assert.equal(summary.notMeasured.length, 1);
  assert.ok(!summary.findings.some((f) => f.check === 'contrast'));
});
