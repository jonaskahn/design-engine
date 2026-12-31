// The eight facts of `measure.mjs --first-view`, without a browser: boxes written by hand, a small picture, and a stand-in for the page.
// It shows that the sums are right. Nothing here proves what a real browser hands over.
import test from 'node:test';
import assert from 'node:assert/strict';
import { emptiest, facts, inPage, say, strongColors } from '../extras/scripts/first-view.mjs';
import { decodePng } from '../extras/scripts/probe/png.mjs';
import { REST, h } from './page-stand-in.mjs';
import { png } from './fake-browser.mjs';

const view = [390, 844], text = (size, n, top) => ({ size, n, top });
const raw = (more) => ({ view, lead: null, idea: null, texts: [text(14, 400, 100), text(28, 8, 20), text(12, 90, 700)], panels: [], marks: [], bars: [], ...more });

test('the deciding value is held against the size most letters have, not against the title', () => {
  const f = facts(raw({ lead: { selector: '.left', found: true, box: [16, 80, 200, 40], size: 28 } }));
  assert.deepEqual([f.lead.body, f.lead.px, f.lead.times, f.lead.inView], [14, 28, 2, true]);
  assert.equal(facts(raw({ lead: { selector: '.x', found: false } })).lead.found, false, 'a wrong selector is said, never read as 0');
  assert.equal(facts(raw({})).lead, null);
});

test('an idea that is cut, or lies behind a fixed bar at the bottom, is not in view', () => {
  const idea = (box) => ({ selector: '.stays', found: true, box, size: 14 });
  assert.deepEqual(facts(raw({ idea: idea([16, 780, 300, 100]) })).idea, { selector: '.stays', inView: false, below: 36 });
  assert.equal(facts(raw({ idea: idea([16, 700, 300, 100]) })).idea.inView, true);
  assert.deepEqual(facts(raw({ idea: idea([16, 700, 300, 100]), bars: [[0, 784, 390, 60]] })).idea, { selector: '.stays', inView: false, below: 16 });
});

test('the biggest empty piece belongs to the innermost panel, and gaps between lines are none', () => {
  const lines = (n) => Array.from({ length: n }, (_, i) => [20, 20 + i * 24, 360, 16]);
  assert.deepEqual(emptiest([0, 0, 400, 400], [[0, 0, 400, 200]]), [0, 200, 400, 200]);
  const half = facts(raw({ panels: [{ el: 'section.frame', box: [0, 0, 400, 840] }, { el: 'div.request', box: [0, 0, 400, 400] }], marks: lines(8) }));
  assert.equal(half.hole.panel, 'div.request');
  assert.ok(half.hole.share > 0.45 && half.hole.share < 0.55, String(half.hole.share));
  const full = facts(raw({ panels: [{ el: 'div.request', box: [0, 0, 400, 400] }], marks: lines(16) }));
  assert.ok(full.hole.share < 0.1, String(full.hole.share));
});

test('strong colors: their share and one line for each hue; gray, ink and pale tints are not strong', () => {
  const at = (x, y) => (y < 10 ? [47, 107, 60] : y < 20 ? (x < 50 ? [201, 120, 30] : [253, 240, 196]) : y < 50 ? [31, 42, 48] : [255, 255, 255]);
  const got = strongColors(decodePng(png(100, 100, at)), 1);
  assert.equal(got.share, 0.15);
  assert.deepEqual(got.colors, [{ color: '#2f6b3c', share: 0.1 }, { color: '#c9781e', share: 0.05 }]);
  assert.deepEqual(strongColors(decodePng(png(100, 100, () => [240, 240, 240])), 1), { share: 0, colors: [] });
});

test('what it prints are facts: no grade, no target, and a missing selector asks for one', () => {
  const out = say(390, facts(raw({ idea: { selector: '.stays', found: true, box: [16, 880, 300, 40], size: 14 } })), { share: 0.02, colors: [{ color: '#2f6b3c', share: 0.02 }] });
  assert.match(out, /not named \(--lead <selector>\)/);
  assert.match(out, /special idea \(\.stays\): not whole in the first view, ends 76 px below it/);
  assert.match(out, /What is the job of each\?/);
  assert.doesNotMatch(out, /good|bad|pass|fail|score|should|✓|✗/i);
});

test('the filled buttons of the first view, by color and with their words; pale chips, tool buttons and those below stay out', () => {
  const green = 'rgb(23, 97, 75)', page = 'rgb(250, 248, 243)', b = (words, y, color = green, behind = page) => ({ words, box: [900, y, 160, 44], color, behind });
  const of = (...buttons) => facts({ ...raw({ buttons }), view: [1280, 720] }).buttons;
  assert.deepEqual(of(b('Ask for a room', 14), b('Ask for a room', 520), b('Ask for a room', 1900)), [{ color: '#17614b', words: ['Ask for a room', 'Ask for a room'] }]);
  assert.deepEqual(of(b('With breakfast', 300, 'rgb(230, 238, 233)'), b('Print', 300, 'rgb(235, 235, 235)'), b('Half seen through', 300, 'rgba(23, 97, 75, 0.12)')), []);
  assert.deepEqual(of(b('Buy', 300, 'rgb(17, 17, 17)'), b('Try', 300, 'rgb(255, 199, 0)'), b('Look', 300, 'gradient'), b('See rooms', 300, 'rgb(255, 255, 255)', 'picture'), b('Next', 300, 'rgb(255, 255, 255)', 'rgb(20, 40, 60)')).map((x) => x.color), ['#111111', '#ffc700', 'a gradient', '#ffffff']);
  const out = say(1280, facts({ ...raw({ buttons: [b('Ask for a room', 14), b('Ask for a room', 520)], heads: { h1: 51.2, h2: 56 }, long: 9950 }), view: [1280, 720] }), null);
  assert.match(out, /headline: 51 px, largest section heading 56 px, a step of 0\.91/);
  assert.match(out, /filled buttons in the first view: 2 in #17614b, "Ask for a room" \(2 times\)/);
  assert.match(out, /length: 13\.8 screens/);
  assert.match(say(390, facts(raw({})), null), /headline: no h1 to see\n.*first view: none\n.*not measured/);
});

test('the part that runs in the page finds text, panels, rows and a bottom bar', () => {
  const drawn = { backgroundColor: 'rgb(255, 255, 255)', borderTopWidth: '0px' }, plain = { borderTopWidth: '0px' };
  const body = h('body', { box: [0, 0, 390, 844] },
    h('section.bed', { style: drawn, box: [16, 60, 358, 400] }, h('p.amount', { style: { ...plain, fontSize: '24px' }, box: [32, 70, 200, 32] }, '9 of 14 beds'), h('p.note', { style: plain, box: [32, 120, 326, 24] }, 'Tomatoes need the warm side.')),
    h('header.bar', { style: drawn, box: [0, 0, 390, 56] }, h('a.go', { style: { ...plain, backgroundColor: 'rgb(23, 97, 75)' }, box: [280, 8, 100, 40] }, 'Water now'), h('a.quiet', { style: plain, box: [180, 8, 90, 40] }, 'Beds')),
    h('h1.name', { style: { ...plain, fontSize: '20px' }, box: [16, 60, 300, 28] }, h('b', { style: { ...plain, fontSize: '30px' }, box: [16, 60, 100, 28] }, 'Greenhouse')), h('h2.part', { style: { ...plain, fontSize: '24px' }, box: [16, 900, 300, 28] }, 'Tomorrow'), h('h2.closed', { style: { ...plain, fontSize: '60px' }, box: [0, 0, 0, 0] }, 'Sure?'),
    h('ul.beds', { style: plain, box: [16, 480, 358, 88] }, h('li.row', { style: plain, box: [16, 480, 358, 44] })), h('nav.tabs', { style: { ...drawn, position: 'fixed' }, box: [0, 788, 390, 56] }, h('a.tab', { style: plain, box: [0, 788, 100, 56] }, 'Beds')));
  const range = () => { let node; return { selectNodeContents: (n) => { node = n; }, getClientRects: () => node.rects }; };
  Object.assign(globalThis, { document: { querySelectorAll: (s) => (s === 'body *' ? body.querySelectorAll('*') : body.querySelectorAll(s)), createRange: range, documentElement: { scrollHeight: 1688 } }, getComputedStyle: (el) => ({ ...REST, ...el.cs }), innerWidth: 390, innerHeight: 844 });
  try {
    const got = inPage({ lead: '.amount', idea: '.gone' });
    assert.deepEqual([got.lead.found, got.lead.size, got.idea.found], [true, 24, false]);
    assert.deepEqual(got.panels.map((p) => p.el), ['section.bed']);
    assert.deepEqual(got.bars, [[0, 788, 390, 56]]);
    assert.equal(got.texts.length, 7);
    assert.deepEqual([got.heads, got.long], [{ h1: 30, h2: 24 }, 1688]);
    assert.deepEqual(got.buttons, [{ words: 'Water now', box: [280, 8, 100, 40], color: 'rgb(23, 97, 75)', behind: 'rgb(255, 255, 255)' }]);
    assert.deepEqual([facts(got).screens, facts(got).headline.step, facts(got).buttons.length], [2, 1.25, 1]);
    assert.ok(got.marks.some((m) => m.join() === '16,480,358,44'), 'the room between the columns of a row belongs to the row');
    assert.equal(facts(got).lead.times, 1.5);
  } finally { for (const k of ['document', 'getComputedStyle', 'innerWidth', 'innerHeight']) delete globalThis[k]; }
});
