// Controls that something else covers. The judge is a pure function; the hit test runs on the stand-in page, where
// elementFromPoint is a made-up table. A real browser: evals/probe/pages.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { hitsInPage } from '../extras/scripts/probe/collect.mjs';
import { check } from '../extras/scripts/probe/invariants/covered.mjs';
import { checkRecord } from '../extras/scripts/probe/run.mjs';
import { collect, h } from './page-stand-in.mjs';

const VIEW = { w: 400, h: 800 };
const control = (hits, more = {}) => ({ id: 0, parent: null, sel: 'button.next', tag: 'button', role: 'button', interactive: true, text: 'Next', box: { x: 20, y: 740, w: 120, h: 48 }, hits, ...more });
const hit = (at, more = {}) => ({ at, sel: 'div.bar', node: 1, around: false, beside: false, layer: null, modal: false, box: { x: 0, y: 720, w: 400, h: 80 }, layerBox: null, ...more });
const over = (more = {}) => ({ id: 1, parent: null, sel: 'div.bar', tag: 'div', role: 'box', box: { x: 0, y: 720, w: 400, h: 80 }, ...more });
const judge = (n, others = [over()], ctx = {}) => check({ viewport: VIEW, nodes: [n, ...others] }, ctx).map((f) => f.tier);
const all = ['middle', 'top left', 'top right', 'bottom left', 'bottom right'].map((at) => hit(at));

test('a bar over the middle is Hard, a badge on a corner is ◐, nothing on it is nothing', () => {
  assert.deepEqual(judge(control(all)), ['hard']);
  assert.deepEqual(judge(control([hit('top right', { sel: 'span.badge' })])), ['cal']);
  assert.deepEqual(judge(control([])), []);
  assert.deepEqual(judge({ ...control(), hits: undefined, unseen: 'out of sight' }), [], 'never tried is no finding');
  // only the user can wave it through
  const why = { check: 'covered', sel: 'button.next', reason: 'kiosk frame' };
  assert.deepEqual(judge(control(all), [over()], { exceptions: [why] }), ['hard']);
  assert.deepEqual(judge(control(all), [over()], { exceptions: [{ ...why, source: 'user' }] }), []);
});

test('what a person opened may lie over the page: a dialog, a sheet, a menu, and their scrim', () => {
  const middle = (more) => control([hit('middle', more)]);
  assert.deepEqual(judge(middle({ modal: true })), []);
  assert.deepEqual(judge(middle({ layer: 'menu' })), []);
  assert.deepEqual(judge(middle({ layer: 'dialog', layerBox: { x: 20, y: 200, w: 360, h: 400 } })), []);
  assert.deepEqual(judge(middle(), [over({ role: 'sheet' })]), []);
  const scrim = { sel: 'div.scrim', node: 2, box: { x: 0, y: 0, w: 400, h: 800 } };
  const dim = over({ id: 2, sel: 'div.scrim', box: scrim.box });
  assert.deepEqual(judge(middle(scrim), [over({ role: 'sheet' }), dim]), []);
  assert.deepEqual(judge(middle(scrim), [over(), dim]), ['hard'], 'the same layer with nothing open is a forgotten one');
  // a cookie bar stays a bar, even when it calls itself a dialog
  assert.deepEqual(judge(middle({ layer: 'dialog', layerBox: { x: 0, y: 720, w: 400, h: 80 } }), [over({ role: 'dialog' })]), ['hard']);
});

test('no false alarm for a field with its own button, a whole region that takes clicks, or the box around a control', () => {
  const clear = hit('top right', { sel: 'button.clear', beside: true });
  assert.deepEqual(judge(control([clear], { tag: 'input', role: 'input' })), []);
  assert.deepEqual(judge(control([clear])), ['cal']);
  assert.deepEqual(judge(control(all, { box: { x: 0, y: 0, w: 400, h: 700 } })), []);
  assert.deepEqual(judge(control([hit('middle', { around: true })])), ['cal'], 'a layer painted by the box around it: look, never Hard');
  assert.deepEqual(judge(control([hit('top left', { around: true })])), []);
});

test('a hit test that failed is said, and never reads as a pass', () => {
  const f = checkRecord({ platform: 'web', viewport: VIEW, nodes: [], hitsFailed: 'Target closed' });
  assert.deepEqual(f.map((x) => `${x.tier} ${x.check}`), ['unmeasured covered']);
});

// the real hitsInPage on the stand-in page; `lies(x, y)` names what a click meets
async function press(body, lies, change = () => {}) {
  const more = { getComputedStyle: (el, pseudo) => (pseudo ? { content: 'none' } : { transform: 'none', overflowY: 'visible', pointerEvents: 'auto', borderTopLeftRadius: '0px', ...el.cs }) };
  return collect(body, (rec) => {
    globalThis.document.elementFromPoint = lies;
    change(rec);
    return { rec, said: hitsInPage(rec.nodes.filter((n) => n.interactive).map((n) => n.id)) };
  }, more);
}
const one = ({ rec, said }) => said[rec.nodes.find((n) => n.interactive).id];

test('in a page: five points per control, its own parts and its label are not covers, and all is scrolled back', async () => {
  const icon = h('svg', { box: [30, 110, 20, 20] });
  const button = h('button', { box: [20, 100, 120, 48], style: { borderTopLeftRadius: '50%' } }, icon, 'Send');
  const bar = h('div.bar', { box: [0, 90, 400, 60], style: { backgroundColor: 'rgb(0, 0, 0)' } });
  const body = h('body', {}, button, bar);
  button.getClientRects = () => [button.getBoundingClientRect()];
  button.scrollIntoView = () => { body.scrollTop = 300; };
  const points = [];
  const free = await press(body, (x, y) => { points.push([Math.round(x), Math.round(y)]); return points.length % 2 ? button : icon; });
  assert.deepEqual(one(free), { hits: [] });
  assert.deepEqual(points, [[80, 124], [28, 108], [132, 108], [28, 140], [132, 140]], 'inside the round corners');
  assert.equal(body.scrollTop, 0);
  const covered = one(await press(body, () => bar));
  assert.equal(covered.hits.length, 5);
  assert.deepEqual([covered.hits[0].at, covered.hits[0].sel, covered.hits[0].around, covered.hits[0].beside], ['middle', 'div.bar', false, true]);
  assert.equal(typeof covered.hits[0].node, 'number', 'the bar is a node of the record, so its role counts');
  // a popover the person opened, and one that opens by itself
  for (const [kind, layer] of [['auto', 'popover'], ['manual', null]]) assert.equal(one(await press(body, () => h('div', { popover: kind }))).hits[0].layer, layer);
  const label = h('label', { box: [0, 90, 400, 60] });
  button.labels = [label];
  assert.deepEqual(one(await press(body, () => label)), { hits: [] });
});

test('in a page: a control nobody can reach by design is not tried', async () => {
  const make = (style = {}, attrs = {}, box = [20, 100, 120, 48], wrap = {}) => {
    const b = h('button', { box, style, ...attrs }, 'Send');
    b.getClientRects = () => [b.getBoundingClientRect()];
    return h('body', {}, h('div', { style: wrap, box: [0, 0, 200, 200] }, b), h('div', { 'aria-modal': attrs.modal || 'false', box: [0, 0, 400, 200] }));
  };
  const never = () => assert.fail('no click is tried');
  assert.equal(one(await press(make({}, { modal: 'true' }), never)).unseen, 'behind an open dialog');
  assert.equal(one(await press(make({ pointerEvents: 'none' }), never)).unseen, 'switched off');
  assert.equal(one(await press(make({}, {}, [260, 100, 120, 48], { overflowX: 'hidden' }), never)).unseen, 'out of sight', 'a hidden slide');
  assert.equal(one(await press(make({}, {}, [20, 100, 120, 48], { opacity: '0' }), never)).unseen, 'out of sight', 'a closed menu');
  // a script could scroll a box with hidden overflow, a person can't
  const locked = make({}, {}, [20, 100, 120, 48], { overflowY: 'hidden' }), box = locked.childNodes[0];
  box.childNodes[0].scrollIntoView = () => { box.scrollTop = 500; };
  let during = null;
  await press(locked, () => { during ??= box.scrollTop; return null; });
  assert.equal(during, 0);
  // an absolute box leaves a clipping box that is not positioned
  const free = make({ position: 'absolute' }, {}, [260, 100, 120, 48], { overflowX: 'hidden' });
  assert.deepEqual(one(await press(free, () => null)), { hits: [] });
});
