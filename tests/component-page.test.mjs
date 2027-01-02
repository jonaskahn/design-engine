// The native component page: what the check says about a page a framework drew, and that a shipped app never holds it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { root } from './edition.mjs';
import { fakeBrowser } from './fake-browser.mjs';
import { check, openPage, pageIn, pageOf } from '../extras/scripts/sheet-check.mjs';
import { forceStates, twin } from '../extras/delivery/templates/force-states.js';

const script = join(root, 'extras/scripts/sheet-check.mjs');
const catalog = [{ id: 'button', tier: 'core', coreOn: [], states: ['default', 'hover'] }, { id: 'menu', tier: 'core', coreOn: [], states: ['open'] }];
const GOOD = { marked: true, title: 'Parts', says: 'Parts', leftOut: [['menu', 'menu: not in the project yet']], parts: [{ id: 'button', states: ['default', 'hover'], empty: [], same: [] }] };
const ids = (read, more = {}) => check({ catalog, design: null, sheet: pageOf({ ...GOOD, ...read }), surface: '', ...more }).findings.map((f) => `${f.tier} ${f.id} ${f.el}`);

test('a page in order passes, with no word about token blocks or forced selectors', () => {
  assert.deepEqual(ids({}), []);
  assert.deepEqual(ids({}, { design: { tokens: { colors: { surface: '#fff' } }, index: [{ name: 'button', status: 'built' }] } }), []);
});

test('a page tells what is missing, empty, unmarked, or forced in the wrong place', () => {
  assert.deepEqual(ids({ leftOut: [] }), ['hard sheet-missing menu']);
  assert.deepEqual(ids({ marked: false }), ['hard page-unmarked page']);
  const part = { id: 'button', states: ['default'], empty: ['hover'], same: ['hover'] };
  assert.deepEqual(ids({ parts: [part] }), ['soft sheet-state-missing button', 'hard page-state-empty button', 'soft page-state-same button']);
  assert.deepEqual(ids({}, { design: { tokens: {}, index: [{ name: 'tide-table', status: 'built' }] } }), ['hard sheet-index-missing tide-table']);
});

test('a page is read once the framework drew it, and never judged when it did not', async () => {
  let asked = 0;
  const late = fakeBrowser({ partsInPage: () => (++asked > 3 ? 1 : 0), readPageInPage: () => GOOD });
  assert.equal((await openPage('http://localhost:5173/component-page.html', late.start)).page.sections.size, 1);
  assert.equal(asked, 5, 'asked until it was there twice');
  const other = fakeBrowser({ partsInPage: () => 0, readPageInPage: () => ({ ...GOOD, parts: [], says: 'Sign in' }) });
  assert.match((await openPage('http://localhost:5173/x', other.start)).reason, /no section\[data-component\].*Sign in/);
  assert.match((await openPage('http://localhost:5173/x', async () => ({ browser: null, reason: 'no browser' }))).reason, /no browser/);
});

test('--shipped finds the page in a build and passes a clean one', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-build-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'assets'));
  writeFileSync(join(dir, 'assets/app.js'), 'e("main",{class:"home"})');
  const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
  assert.equal(run('--shipped', dir).status, 0);
  writeFileSync(join(dir, 'assets/page.js'), 'e("main",{"data-component-page":""})');
  assert.deepEqual(pageIn(dir), [join(dir, 'assets/page.js')]);
  assert.equal(run('--shipped', dir).status, 1);
  assert.equal(run('--shipped', join(dir, 'nowhere')).status, 2);
  assert.equal(run('--url', 'component-page.html').status, 2);
});

test('a forced state is made from the real rule', () => {
  assert.equal(twin('.btn:hover'), '.btn[data-force~=hover]');
  assert.equal(twin('.a:focus-visible, .b'), '.a[data-force~=focus], .b');
  assert.equal(twin('&:active'), '&[data-force~=pressed]');
  assert.equal(twin('.group:hover .x:active'), '.group[data-force~=hover] .x:active, .group:hover .x[data-force~=pressed]');
  assert.equal(twin('.dark\\:hover\\:bg:hover'), '.dark\\:hover\\:bg[data-force~=hover]');
  for (const quiet of ['.btn', '.btn:not(:hover)', '.btn:is(:hover, [data-force~=hover])', '.hover\\:bg']) assert.equal(twin(quiet), null, quiet);
});

test('each twin stands behind its rule, in the same layer, and a second call adds none', () => {
  const rule = (selectorText, cssRules) => ({ selectorText, cssRules, cssText: `${selectorText ?? '@layer parts'} { }`, insertRule(text, at) { this.cssRules.splice(at, 0, rule(text.split(' {')[0], [])); } });
  const layer = rule(undefined, [rule('.btn', []), rule('.btn:hover', []), rule('.btn:disabled', [])]);
  const sheet = { cssRules: [layer], insertRule() { assert.fail('the twin belongs in the layer'); } };
  const closed = { get cssRules() { throw new Error('another origin'); } };
  globalThis.document = { styleSheets: [closed, sheet], adoptedStyleSheets: [] };
  try { forceStates(); forceStates(); } finally { delete globalThis.document; }
  assert.deepEqual(layer.cssRules.map((r) => r.selectorText), ['.btn', '.btn:hover', '.btn[data-force~=hover]', '.btn:disabled']);
});
