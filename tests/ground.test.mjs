// Text on a picture: the weak end of the ground decides, moving grounds stay unmeasured, and the text always comes back.
// The page is the stand-in of page-stand-in.mjs: its boxes and colors are made up, a real browser has not run this.
import test from 'node:test';
import assert from 'node:assert/strict';
import { decodePng } from '../extras/scripts/probe/png.mjs';
import { measureGround, moved, weakEnd } from '../extras/scripts/probe/ground.mjs';
import { check } from '../extras/scripts/probe/invariants/contrast.mjs';
import { png } from './fake-browser.mjs';
import { collect, h } from './page-stand-in.mjs';

const WHITE = [255, 255, 255, 1], INK = [20, 20, 20, 1];
const night = (x, y) => [10 + (x % 5), 20 + (y % 7), 40 + ((x * y) % 9)];
const picture = (color, w = 400, h_ = 200) => decodePng(png(w, h_, color));
const line = [{ x: 10, y: 10, w: 380, h: 20 }];

test('on one dark photo the white text holds and the dark text fails', () => {
  assert.ok(weakEnd(picture(night), line, WHITE).ratio > 12);
  assert.ok(weakEnd(picture(night), line, INK).ratio < 1.5);
});

test('a small bright cloud behind the text decides, and its place is named', () => {
  // a cloud over 10% of the line, at the right end of the second line
  const sky = picture((x, y) => (y >= 40 && x > 312 ? [235, 235, 240] : night(x, y)));
  const two = [...line, { x: 10, y: 50, w: 380, h: 20 }];
  const weak = weakEnd(sky, two, WHITE);
  assert.ok(weak.ratio < 1.3, JSON.stringify(weak));
  assert.deepEqual([weak.line, weak.of, weak.side], [2, 2, 'right']);
  // a few bright pixels, a star, do not: under 5% of the ground
  assert.ok(weakEnd(picture((x, y) => (x > 385 ? [255, 255, 255] : night(x, y))), line, WHITE).ratio > 12);
  // see-through white over black is gray
  assert.ok(weakEnd(picture(() => [0, 0, 0]), line, [255, 255, 255, 0.4]).ratio < 4.5);
  assert.equal(weakEnd(sky, [{ x: 900, y: 0, w: 50, h: 20 }], WHITE), null, 'outside the picture there is nothing to measure');
});

test('two pictures that differ behind the text mean that the ground moves', () => {
  const a = picture(night), b = picture((x, y) => (x < 60 ? [200, 0, 0] : night(x, y)));
  assert.equal(moved(a, a, line), false);
  assert.equal(moved(a, b, line), true);
  assert.equal(moved(a, b, [{ x: 200, y: 10, w: 100, h: 20 }]), false, 'something moves elsewhere');
});

// runs measureGround with the real functions on the stand-in page; `shot(hidden)` paints the screen
async function run(body, { shot = () => night, doc = {}, fail = null, videos = [] } = {}) {
  const document = { adoptedStyleSheets: [], getAnimations: () => [], ...doc };
  const seen = { sheets: [], shots: 0 };
  const more = {
    document, CSSStyleSheet: class { replaceSync(css) { this.css = css; } },
    getComputedStyle: (el, pseudo) => {
      const cs = pseudo ? { content: 'none' } : el.cs, now = globalThis.document.adoptedStyleSheets || [];
      return { filter: 'none', mixBlendMode: 'normal', transform: 'none', overflowY: 'visible', ...cs, webkitTextFillColor: now.some((s) => /text-fill/.test(s.css)) && !cs.stubborn ? 'rgba(0, 0, 0, 0)' : cs.webkitTextFillColor || cs.color };
    },
  };
  let left = null;
  const rec = await collect(body, async (r) => {
    const all = globalThis.document.querySelectorAll;
    globalThis.document.querySelectorAll = (s) => (s === 'video' ? videos : all(s));
    const page = {
      evaluate: async (fn, arg) => fn(arg), waitForTimeout: async () => {},
      screenshot: async () => { if (fail) throw new Error(fail); seen.sheets.push(globalThis.document.adoptedStyleSheets.length); return png(400, 200, shot(seen.shots++)); },
    };
    await measureGround(page, r).catch((e) => { seen.error = e.message; });
    left = globalThis.document.adoptedStyleSheets;
    return r;
  }, more);
  return { rec, seen, left, found: check(rec, {}).filter((f) => f.check === 'contrast') };
}
const white = { color: 'rgb(255, 255, 255)' }, dark = { color: 'rgb(20, 20, 20)' }, photo = { backgroundImage: 'url("night.jpg")' };
const page = (...texts) => h('body', {}, h('section', { style: photo }, ...texts));

test('in a page: white text on a dark photo gives nothing, dark text ◐ with number and place, and the text is shown again', async () => {
  const r = await run(page(h('h1', { style: white }, 'Tides'), h('p', { style: dark, box: [0, 60, 400, 40] }, 'High water 14:20')));
  assert.deepEqual(r.found.map((f) => [f.tier, f.el.split(' > ').pop()]), [['cal', 'p']]);
  assert.match(r.found[0].msg, /^text on a picture 1\.\d\d:1 at its weakest spot \(line 1 of 1, (left|middle|right)\) · needs 4\.5:1/);
  assert.deepEqual(r.seen.sheets, [2, 2], 'both pictures were taken while the text was hidden, once for both texts');
  assert.deepEqual(r.left, []);
});

test('not measured, with the reason: a film, a moving ground, letters made of a picture, blended or stubborn text, a refused screenshot', async () => {
  const text = (style = white) => page(h('h1', { style }, 'Tides'));
  const film = h('video', { box: [0, 0, 400, 200] });
  const cases = [
    [text(), { videos: [film] }, /what is behind it moves/],
    [text(), { doc: { getAnimations: () => [{ playState: 'running', effect: { target: film } }] } }, /what is behind it moves/],
    [text(), { shot: (n) => (n % 2 ? () => [90, 0, 0] : night) }, /what is behind it moves/],
    [text({ ...white, webkitBackgroundClip: 'text' }), {}, /letters are painted with a picture/],
    [text({ ...white, webkitTextFillColor: 'rgb(9, 9, 9)' }), {}, /not painted in its text color/],
    [text({ ...white, opacity: '0.6' }), {}, /blended with what is behind it/],
    [text({ ...white, stubborn: true }), {}, /could not be hidden/],
    [text(), { fail: 'Target closed' }, /did not allow it: Target closed/],
  ];
  for (const [body, opts, why] of cases) {
    const r = await run(body, opts);
    assert.deepEqual(r.found.map((f) => f.tier), ['unmeasured'], String(why));
    assert.match(r.found[0].msg, why);
    assert.deepEqual(r.left, [], `text is back after: ${why}`);
  }
});

test('text outside the view is scrolled to, and everything is scrolled back', async () => {
  const at = { left: 10, top: 900, right: 390, bottom: 920, width: 380, height: 20 };
  const p = h('p', { style: dark, box: [0, 890, 400, 40] }, 'High water 14:20');
  p.childNodes[0].rects = [at];
  const body = page(p);
  p.scrollIntoView = () => { body.scrollTop = 810; Object.assign(at, { top: 90, bottom: 110 }); };
  const r = await run(body);
  assert.deepEqual(r.found.map((f) => f.tier), ['cal']);
  assert.equal(body.scrollTop, 0);
});

test('text that may still be hidden at the end stops the run', async () => {
  const stuck = { evaluate: async (fn) => { if (fn.name === 'showTextInPage') throw new Error('gone'); return {}; }, screenshot: async () => png(4, 4, () => [0, 0, 0]), waitForTimeout: async () => {} };
  await assert.rejects(measureGround(stuck, { nodes: [{ id: 0, text: 'a', ownText: true, ground: 'picture', color: 'rgb(0, 0, 0)' }] }), /could not put the hidden text back/);
});
