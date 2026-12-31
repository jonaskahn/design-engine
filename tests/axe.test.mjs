// axe-core runs only when the project has it, in every state, and each of its faults is written once. A made-up axe-core
// package and a stand-in browser: neither the real axe nor a real page runs here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runAxeInPage } from '../extras/scripts/probe/axe.mjs';
import { runProbe } from '../extras/scripts/probe/run.mjs';
import { fakeBrowser } from './fake-browser.mjs';

const states = [{ name: 'default' }, { name: 'dialog open', actions: [{ click: '.more' }] }];
const unnamed = { id: 'button-name', impact: 'critical', help: 'Buttons must have discernible text', els: [{ sel: 'dialog > button.close', target: '.close' }] };
const land = { id: 'region', impact: 'moderate', help: 'All content should be in landmarks', els: [{ sel: 'p.note', target: '.note' }] };
async function probe(t, { installed = true, answers = {}, nodes = [] } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-axe-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  if (installed) {
    const kit = join(dir, 'node_modules/axe-core');
    mkdirSync(kit, { recursive: true });
    writeFileSync(join(kit, 'package.json'), '{"name":"axe-core","version":"4.99.0","main":"axe.js"}');
    writeFileSync(join(kit, 'axe.min.js'), 'window.axe = "made up"');
  }
  let clicked = false;
  const fake = fakeBrowser({ collectInPage: () => ({ nodes }), runAxeInPage: () => (clicked ? [land, unnamed] : [land]), ...answers }, (page, step) => { if (step === 'click') clicked = true; if (step === 'goto') clicked = false; });
  const code = await runProbe({ name: 'orders', url: 'http://app.test/orders', states }, { out: join(dir, 'out'), quiet: true, start: fake.start, base: dir, project: dir });
  return { code, calls: fake.calls, axe: JSON.parse(readFileSync(join(dir, 'out/summary.json'), 'utf8')).axe, text: readFileSync(join(dir, 'out/summary.md'), 'utf8') };
}

test('an unnamed close button in a dialog is found only in the state "dialog open"; a fault in both states is one line', async (t) => {
  const r = await probe(t);
  assert.equal(r.code, 0, 'its results are data and never change the code');
  assert.deepEqual(r.calls.filter(([n]) => n === 'source').map(([, arg]) => arg), [undefined, undefined], 'put into the page once per state');
  assert.deepEqual(r.axe.findings.map((f) => [f.id, f.where]), [
    ['region', ['desktop · light · default', 'desktop · light · dialog open']], ['button-name', ['desktop · light · dialog open']]]);
  assert.match(r.text, /^axe 4\.99\.0: 2 found \(data, not counted; judge each by our own rules\)\. axe can't see the order of focus or whether focus is visible/m);
  assert.match(r.text, /^- axe button-name \(critical\) · dialog > button\.close: Buttons must have discernible text \(desktop · light · dialog open\)$/m);
});

test('without axe-core in the project the report says so, and nothing is run or fetched', async (t) => {
  const r = await probe(t, { installed: false });
  assert.deepEqual(r.axe, { state: 'not installed' });
  assert.match(r.text, /^axe: not installed in the project\. The probe never downloads it\.$/m);
  assert.ok(!r.calls.some(([n]) => n === 'source' || n === 'runAxeInPage'));
});

test('a fault that our own check found too is written once, at our level', async (t) => {
  const p = { id: 0, parent: null, sel: 'p.note', tag: 'p', role: 'text', text: 'Low', ownText: true, box: { x: 0, y: 0, w: 90, h: 20 }, padding: [0, 0, 0, 0], border: [0, 0, 0, 0], bg: 'rgba(0, 0, 0, 0)', behind: 'rgb(255, 255, 255)', color: 'rgb(200, 200, 200)', font: { size: 16, weight: 400 } };
  const low = { id: 'color-contrast', impact: 'serious', help: 'Contrast', els: [{ sel: 'p.note', target: '.note' }, { sel: 'p.other', target: '.other' }] };
  const r = await probe(t, { nodes: [p], answers: { runAxeInPage: () => [low] } });
  assert.equal(r.code, 1);
  assert.deepEqual(r.axe.findings.map((f) => f.el), ['p.other'], 'only what we did not see');
});

test('axe that stops halfway is said, and is no clean result', async (t) => {
  const r = await probe(t, { answers: { runAxeInPage: () => { throw new Error('no answer after 20 s'); } } });
  assert.equal(r.axe.failed.length, 2);
  assert.match(r.text, /axe did not finish: no answer after 20 s \(desktop · light · default\)/);
  assert.doesNotMatch(r.text, /nothing found/);
});

test('in the page: an element is named as in our own findings, one inside a frame by axe’s own path', async () => {
  const key = Symbol.for('design-engine.probe'), close = {};
  Object.assign(globalThis, {
    document: { querySelector: (s) => (s === '.close' ? close : null) },
    axe: { run: async () => ({ violations: [{ id: 'button-name', impact: 'critical', help: 'Name it', nodes: [{ target: ['.close'] }, { target: ['#frame', 'button'] }, { target: [['#host', 'a']] }] }] }) },
  });
  globalThis[key] = { path: () => 'dialog > button.close' };
  try {
    assert.deepEqual((await runAxeInPage(null))[0].els, [
      { sel: 'dialog > button.close', target: '.close' }, { sel: '#frame button', target: '#frame button' }, { sel: '#host a', target: '#host a' }]);
  } finally { delete globalThis.document; delete globalThis.axe; delete globalThis[key]; }
});
