// The run at 320 px with text at 200%: when it happens, what it reports, and that text grows once. No browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { enlargeTextInPage } from '../extras/scripts/probe/collect.mjs';
import { lostAction } from '../extras/scripts/probe/invariants/fit.mjs';
import { checkRecord, largeTextRun, runProbe } from '../extras/scripts/probe/run.mjs';
import { fakeBrowser } from './fake-browser.mjs';
import { collect, h } from './page-stand-in.mjs';

const flat = { by: 0, clipped: false, ellipsis: false, scrolls: false, below: 0, clippedY: false, scrollsY: false, clamp: false };
const button = (more = {}) => ({ id: 1, parent: 0, sel: 'form > button.btn', tag: 'button', role: 'button', interactive: true, drawsBox: true, text: 'Send the order to the harbor', font: { size: 32, weight: 600 }, box: { x: 16, y: 100, w: 288, h: 40 }, ink: { x: 32, y: 62, w: 250, h: 116 }, overflow: flat, ...more });
const card = { id: 0, parent: null, sel: 'form', tag: 'form', role: 'card', drawsBox: true, text: 'Send the order to the harbor', font: { size: 32 }, box: { x: 0, y: 80, w: 320, h: 80 }, ink: { x: 32, y: 62, w: 250, h: 116 }, overflow: flat };
const large = (nodes, more = {}) => ({ platform: 'web', viewport: { w: 320, h: 568 }, scroll: { w: 320, h: 900 }, textScale: 2, nodes, ...more });
const says = (rec, spec) => checkRecord(rec, spec).map((f) => `${f.tier} ${f.msg}`);

test('a fixed 40 px button with a long label gives one ◐, the same button with a minimum height none', () => {
  const cut = says(large([card, button()]));
  assert.equal(cut.length, 1, cut.join('\n'));
  assert.match(cut[0], /^cal at 320 px with text at 200%: "Send the order to the harbor" leaves its box by 38px in height/);
  const grown = { y: 100, h: 140 };
  assert.deepEqual(says(large([{ ...card, box: { ...card.box, y: 80, h: 180 }, ink: { ...card.ink, y: 112 } }, button({ box: { x: 16, w: 288, ...grown }, ink: { x: 32, y: 112, w: 250, h: 116 } })])), []);
});

test('cut text, a broken price and sideways scroll are reported; text cut on purpose or in its own scroll box is not', () => {
  const p = (overflow, more = {}) => ({ id: 0, parent: null, sel: 'p', tag: 'p', role: 'text', text: 'Low water at 20:41', font: { size: 32 }, box: { x: 0, y: 0, w: 300, h: 40 }, ink: null, overflow: { ...flat, ...overflow }, ...more });
  assert.match(says(large([p({ below: 60, clippedY: true })]))[0], /is cut by 60px in height/);
  assert.match(says(large([p({ by: 44 })]))[0], /leaves its box by 44px sideways/);
  assert.deepEqual(says(large([p({ below: 60, clippedY: true, clamp: true })])), []);
  assert.deepEqual(says(large([p({ by: 44, ellipsis: true })])), []);
  assert.deepEqual(says(large([p({ below: 60, scrollsY: true })])), []);
  assert.match(says(large([p({}, { brokenPrice: '$1,299.00' })]))[0], /the price "\$1,299\.00" breaks over two lines/);
  assert.match(says(large([], { scroll: { w: 412, h: 900 } }))[0], /the page scrolls sideways, 412px wide/);
  const waved = { exceptions: [{ check: 'fit', sel: 'p', reason: 'a ship name, shown in full on its page' }] };
  assert.deepEqual(says(large([p({ by: 44 })]), waved), []);
});

test('the main action is missed when it is gone, out of sight or covered', () => {
  const main = button({ sel: 'form > button.btn.primary', hits: [] }), rec = (...nodes) => ({ nodes });
  const bar = { at: 'middle', sel: 'div.bar', around: false, modal: false, layer: null };
  assert.equal(lostAction(rec(main), rec(main)), null);
  assert.equal(lostAction(rec(main), rec()).why, 'is gone');
  assert.equal(lostAction(rec(main), rec({ ...main, unseen: 'out of sight', hits: undefined })).why, 'is out of sight');
  assert.equal(lostAction(rec(main), rec({ ...main, hits: [bar] })).why, 'lies under div.bar');
  assert.equal(lostAction(rec(button()), rec()), null, 'no main action known');
  assert.equal(lostAction(rec({ ...button(), main: true }), rec()).sel, 'form > button.btn', 'the spec names it');
  assert.match(says(large([], { lostAction: { sel: 'button.primary', why: 'is gone' } }))[0], /the main action is gone/);
});

test('it runs once, for a web page with a small screen; else the summary says why not', async (t) => {
  const phone = { name: 'phone', width: 390, height: 844, touch: true }, desk = { name: 'desk', width: 1280, height: 800 };
  assert.deepEqual(largeTextRun({}, [desk, phone]).device, { name: '320 px, text at 200%', width: 320, height: 568, touch: true, url: undefined, textScale: 2 });
  assert.match(largeTextRun({}, [desk]).skip, /made for desktop only/);
  assert.match(largeTextRun({ platform: 'ios' }, [phone]).skip, /native preview/);
  assert.equal(largeTextRun({ largeText: 'a wall display' }, [phone]).skip, 'a wall display');
  const run = async (devices, answers = {}) => {
    const out = mkdtempSync(join(tmpdir(), 'design-engine-large-'));
    t.after(() => rmSync(out, { recursive: true, force: true }));
    const fake = fakeBrowser(answers);
    const code = await runProbe({ name: 'orders', url: 'http://app.test/orders', devices, states: [{ name: 'default' }, { name: 'open', actions: [{ click: '.row' }] }] }, { out, quiet: true, start: fake.start });
    return { code, calls: fake.calls, text: readFileSync(join(out, 'summary.md'), 'utf8') };
  };
  let grown = false;
  const r = await run([phone], { enlargeTextInPage: () => { grown = true; }, collectInPage: () => (grown ? { nodes: [{ ...button(), id: 0, parent: null }], viewport: { w: 320, h: 568 }, scroll: { w: 320, h: 568 } } : {}) });
  assert.deepEqual(r.calls.filter(([n]) => n === 'context').map(([, o]) => o.viewport.width), [390, 390, 320]);
  assert.deepEqual(r.calls.filter(([n]) => n === 'enlargeTextInPage').map(([, times]) => times), [2]);
  assert.equal(r.code, 0, '◐ never changes the code');
  assert.match(r.text, /3 run\(s\)[^\n]*\+ 320 px with text at 200%/);
  assert.match(r.text, /Floor 0 · Hard 0 · Soft 0 · ◐ 1/);
  assert.match(r.text, /^- ◐ fit · form > button\.btn: at 320 px[^\n]*\(320 px, text at 200% · light · default\)/m);
  const none = await run([desk]);
  assert.ok(!none.calls.some(([n]) => n === 'enlargeTextInPage'));
  assert.match(none.text, /Large text on a small screen: not run, no device in the spec is 600 px wide or less/);
});

test('in a page: every text grows once, and a price over two lines is found', async () => {
  const set = (el) => { el.set = {}; el.style.setProperty = (k, v, how) => { el.set[k] = `${v} ${how}`; }; return el; };
  const strong = set(h('strong', { style: { fontSize: '20px', lineHeight: 'normal' } }, 'Now')), p = set(h('p', {}, 'High water ', strong)), wrap = set(h('div', {}, p)), empty = set(h('button', { 'aria-label': 'Close' }));
  const body = h('body', {}, wrap, empty);
  const price = h('p', {}, 'From $1,299.00 a year');
  price.childNodes[0].rects = [{ left: 200, top: 10, width: 60, height: 20, right: 260, bottom: 30 }, { left: 0, top: 40, width: 40, height: 20, right: 40, bottom: 60 }];
  await collect(body, () => { globalThis.document.adoptedStyleSheets = []; assert.equal(enlargeTextInPage(2), 3); }, { CSSStyleSheet: class { replaceSync() {} } });
  assert.deepEqual([p.set, strong.set, wrap.set, empty.set['font-size']], [{ 'font-size': '32px important', 'line-height': '48px important' }, { 'font-size': '40px important' }, {}, '32px important']);
  const found = (opts, el = price) => collect(h('body', {}, el), null, { opts }).nodes.map((n) => n.brokenPrice).filter(Boolean);
  assert.deepEqual(found({ textScale: 2 }), ['$1,299.00']);
  assert.deepEqual(found({}), [], 'only asked for at large text');
  assert.deepEqual(found({ textScale: 2 }, h('p', {}, 'From $1,299.00 a year')), [], 'one line');
  assert.deepEqual(found({ textScale: 2 }, h('p', {}, 'Low water at 20:41')), []);
});
