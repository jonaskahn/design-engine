// What the probe decides around a page: is it the right picture, and what does the run say. No browser: tests/fake-browser.mjs
// answers for the page, so nothing here proves the functions that run inside it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { act, putTextInPage, runProbe } from '../extras/scripts/probe/run.mjs';
import { decodePng } from '../extras/scripts/probe/png.mjs';
import { pixelStats, wantedTone, whyBroken } from '../extras/scripts/probe/picture.mjs';
import { faults } from '../extras/scripts/probe/errors.mjs';
import { busy, fakeBrowser, png } from './fake-browser.mjs';

const base = { name: 'orders', url: 'http://app.test/orders' };
async function probe(t, spec, answers, during, opts = {}) {
  const out = mkdtempSync(join(tmpdir(), 'design-engine-run-'));
  t.after(() => rmSync(out, { recursive: true, force: true }));
  const fake = fakeBrowser(answers, during);
  const code = await runProbe({ ...base, ...spec }, { out, quiet: true, start: fake.start, ...opts });
  return { code, calls: fake.calls, pages: fake.pages, summary: JSON.parse(readFileSync(join(out, 'summary.json'), 'utf8')), text: readFileSync(join(out, 'summary.md'), 'utf8') };
}

test('a screenshot is read without a browser, in every PNG filter', () => {
  const color = (x, y) => [(x * 7) % 256, (y * 11 + x) % 256, (x * y) % 256];
  for (const filter of [0, 1, 2, 3, 4]) {
    const img = decodePng(png(17, 9, color, filter));
    for (const [x, y] of [[0, 0], [16, 0], [0, 8], [16, 8], [5, 4]]) assert.deepEqual(img.at(x, y), color(x, y), `filter ${filter}`);
  }
  assert.equal(decodePng(Buffer.from('not a picture')), null);
  const cut = png(17, 9, color);
  assert.equal(decodePng(cut.subarray(0, cut.length - 40)), null, 'a cut file is no picture');
});

const flat = () => png(100, 75, () => [255, 255, 255]);
const empty = { chars: 0, controls: 0, pictures: 0, boxes: 0 };
const BOTH = [{ name: 'light', colorScheme: 'light' }, { name: 'dark', colorScheme: 'dark' }];

test('a blank page, a sign-in page, another address and the wrong theme give code 3 and a reason; the right screen gives 0', async (t) => {
  const good = await probe(t, {}, {});
  assert.equal(good.code, 0, good.text);
  assert.deepEqual(good.summary.broken, []);
  assert.match(good.text, /^Checked on screen: 1 run/);
  const cases = [
    [{}, { shownInPage: () => empty, shot: flat }, 'flat', /one flat color/],
    [{}, { shownInPage: () => ({ ...empty, chars: 9 }), shot: () => png(100, 75, (x, y) => (x + y < 4 ? [0, 0, 0] : [255, 255, 255])) }, 'empty', /almost empty \(9 letters/],
    [{}, { shownInPage: () => ({ password: true }) }, 'password', /password field nobody asked for/],
    [{}, { url: () => 'http://app.test/sign-in?next=orders', shownInPage: () => ({ password: true }) }, 'address', /asked for was \/orders, it ended on \/sign-in, a page with a password field/],
    [{ themes: [BOTH[1]] }, {}, 'theme', /the dark theme was asked for, the page is light/],
    [{ themes: [BOTH[0]] }, { shownInPage: () => ({ background: 'rgb(18, 18, 18)' }), shot: () => busy(18) }, 'theme', /the light theme was asked for, the page is dark/],
  ];
  for (const [spec, answers, kind, says] of cases) {
    const r = await probe(t, spec, answers);
    assert.equal(r.code, 3, kind);
    assert.deepEqual(r.summary.broken.map((b) => b.kind), [kind]);
    assert.equal(r.summary.checkedOnScreen, false);
    assert.match(r.text, /^\*\*Not checked on screen\.\*\*/);
    assert.match(r.text, says);
    assert.doesNotMatch(r.text, /Hard 0|\bpass(es|ed)?\b/);
    // the spec can say that the screen is meant to be so
    assert.equal((await probe(t, { ...spec, expect: [kind, ...(kind === 'flat' ? ['empty'] : []), ...(kind === 'address' ? ['password'] : [])] }, answers)).code, 0, `${kind} expected`);
  }
});

test('one broken run among good ones still gives 3, is named, and its findings are not made up', async (t) => {
  const node = { id: 0, parent: null, sel: 'p', tag: 'p', role: 'text', text: 'Low', ownText: true, box: { x: 0, y: 0, w: 90, h: 20 }, padding: [0, 0, 0, 0], border: [0, 0, 0, 0], bg: 'rgba(0, 0, 0, 0)', behind: 'rgb(255, 255, 255)', color: 'rgb(200, 200, 200)', font: { size: 16, weight: 400 } };
  const r = await probe(t, { themes: BOTH }, { collectInPage: () => ({ nodes: [node] }) });
  assert.equal(r.code, 3);
  assert.match(r.text, /^\*\*Not checked on screen: 1 of 2 runs\.\*\*[^\n]*\n- the dark theme was asked for[^\n]*\(desktop · dark · default\)/);
  assert.match(r.text, /Checked on screen: 1 run/);
  assert.deepEqual(r.summary.findings.map((f) => f.where), [['desktop · light · default']]);
});

test('a page that draws late is looked at again before it counts as empty', async (t) => {
  let looks = 0;
  const r = await probe(t, {}, { shownInPage: () => (looks < 2 ? empty : {}), shot: () => (looks++ < 2 ? flat() : busy()) });
  assert.equal(r.code, 0, r.text);
  assert.equal(r.calls.filter(([name]) => name === 'collectInPage').length, 3, 'the record comes from the page that was judged');
});

test('an address reached by a click is part of the state; one reached before it is not', async (t) => {
  let now = 'http://app.test/orders';
  const open = { states: [{ name: 'opened', actions: [{ click: '.row' }] }] };
  const go = (page, step) => { if (step === 'click') now = 'http://app.test/orders/12'; };
  assert.equal((await probe(t, open, { url: () => now }, go)).code, 0);
  now = 'http://app.test/sign-in';
  assert.equal((await probe(t, open, { url: () => now }, go)).code, 3);
});

test('a proof that is seen ends the guessing; one that is missing stops the run, whatever else looks right', () => {
  const shown = { asked: 'http://app.test/orders', address: 'http://app.test/orders', chars: 200, controls: 1, pictures: 0, boxes: 3 }, seen = { asked: 'text=Order 2041', seen: true };
  const kind = (s, opts) => whyBroken({ shown: { ...shown, ...s } }, opts)?.kind || null;
  assert.equal(kind({ address: 'http://app.test/en/orders', password: true, proof: seen }), null);
  assert.equal(kind({ chars: 3, controls: 0, boxes: 0, flat: 0.999, proof: seen }), null);
  assert.equal(kind({ proof: { ...seen, seen: false } }), 'proof');
  assert.equal(kind({ proof: { ...seen, seen: false } }, { expect: ['proof'] }), null);
  assert.equal(kind({ flat: 1, proof: seen }), 'flat', 'the page has it, the picture shows nothing');
  assert.equal(kind({ wants: 'light', dark: 0.9, light: 0.1, background: 'rgb(9, 9, 9)', proof: seen }), 'theme');
  assert.match(whyBroken({ shown: { ...shown, password: true, proof: { ...seen, seen: false } } }).text, /^text=Order 2041 is not in the first view, .*password field/);
});

test('what counts as the same address, a sign-in screen, a theme and an empty page', () => {
  const shown = { asked: 'http://app.test/orders', address: 'http://app.test/orders', chars: 200, controls: 1, pictures: 0, boxes: 3 };
  const kind = (s, opts, rec = {}) => whyBroken({ ...rec, shown: { ...shown, ...s } }, opts)?.kind || null;
  for (const address of ['http://app.test/orders/', 'https://www.app.test/orders?tab=1#top', 'http://app.test/orders/index.html', 'http://app.test/orders#/new']) assert.equal(kind({ address }), null, address);
  for (const address of ['http://app.test/', 'http://other.test/orders', 'http://app.test/en/orders']) assert.equal(kind({ address }), 'address', address);
  assert.equal(kind({ asked: 'http://app.test/#/orders', address: 'http://app.test/#/login' }), 'address');
  assert.equal(kind({ password: true }, { name: 'sign-in' }), null);
  assert.equal(kind({ password: true }, {}, { state: 'login open' }), null);
  // a loading screen may be nearly bare, but not blank; an app drawn on a canvas has no text
  const bare = { chars: 0, controls: 0, boxes: 1, flat: 0.9985 };
  assert.equal(kind(bare), 'empty');
  assert.equal(kind(bare, {}, { state: 'loading' }), null);
  assert.equal(kind({ ...bare, flat: 1 }, {}, { state: 'loading' }), 'flat');
  assert.equal(kind({ ...bare, pictures: 1 }), null);
  assert.equal(kind({ ...bare, flat: 0.8 }), null, 'the picture shows more than the page says');
  // a dark photo that fills a light page, and a page whose ground color is not known
  assert.equal(kind({ wants: 'light', dark: 0.9, light: 0.1, background: 'rgb(255, 255, 255)' }), null);
  assert.equal(kind({ wants: 'light', dark: 0.9, light: 0.1, background: null }), 'theme');
  assert.deepEqual([{ name: 'dark' }, { name: 'high contrast', colorScheme: 'dark' }, { name: 'sepia' }].map(wantedTone), ['dark', 'dark', null]);
  assert.equal(whyBroken({ nodes: [] }), null, 'an older record has nothing to judge');
});

test('pixels are counted inside the frame of a native preview only', () => {
  const img = decodePng(png(40, 20, (x) => (x < 20 ? [255, 255, 255] : [10, 10, 10])));
  assert.equal(pixelStats(img).light, 0.5);
  assert.deepEqual(pixelStats(img, { x: 20, y: 0, w: 20, h: 20 }), { flat: 1, light: 0, dark: 1 });
  assert.equal(pixelStats(img, { x: 60, y: 0, w: 20, h: 20 }), null);
  assert.equal(pixelStats(null), null);
});

const failed = (url, type, why = 'net::ERR_FILE_NOT_FOUND') => ({ url: () => url, resourceType: () => type, failure: () => ({ errorText: why }) });
const answered = (url, type, status) => ({ url: () => url, status: () => status, request: () => ({ resourceType: () => type }) });
const thrown = (text, at = 'http://app.test/app.js:1:1') => Object.assign(new Error(text), { stack: `Error: ${text}\n    at go (${at})` });

test('one thrown error, one missing font and one missing picture are exactly three entries, listed and not counted', async (t) => {
  const font = 'http://app.test/brand.woff2', picture = 'http://app.test/boat.png';
  const r = await probe(t, { themes: BOTH }, {
    shownInPage: (_, page) => ({ background: null, asked: page.url() }), shot: () => png(100, 75, (x) => (x % 3 ? [150, 150, 150] : [90, 90, 90])),
    // the page itself sees the same two files broken
    brokenFilesInPage: () => [{ kind: 'image', url: picture }, { kind: 'font', name: 'Brand', urls: [font] }],
  }, (page, step) => {
    if (step !== 'goto') return;
    page.emit('pageerror', thrown('orders is undefined'));
    page.emit('requestfailed', failed(font, 'font'));
    page.emit('response', answered(picture, 'image', 404));
    // nobody's fault: a tracker, an extension, a cut-off request, a favicon, a good answer
    page.emit('requestfailed', failed('https://www.google-analytics.com/g/collect', 'xhr'));
    page.emit('pageerror', thrown('no tab', 'chrome-extension://abc/x.js:1:1'));
    page.emit('requestfailed', failed('http://app.test/api', 'fetch', 'net::ERR_ABORTED'));
    page.emit('response', answered('http://app.test/favicon.ico', 'other', 404));
    page.emit('response', answered('http://app.test/ok.css', 'stylesheet', 200));
  });
  assert.equal(r.code, 0, r.text);
  assert.deepEqual(r.summary.errors.map((e) => [e.kind, e.msg, e.count]), [
    ['script', 'orders is undefined', 2], ['font', '/brand.woff2 did not load (net::ERR_FILE_NOT_FOUND)', 2], ['picture', '/boat.png did not load (404)', 2]]);
  assert.match(r.text, /\*\*Errors on the page\*\* \(listed, not counted\):\n- script: orders is undefined ×2 \(desktop · light · default; desktop · dark · default\)/);
  assert.equal(r.summary.findings.length, 0);
});

test('a file that came and is broken is still named', () => {
  const list = faults([], [{ kind: 'image', url: 'http://cdn.test/a.png' }, { kind: 'image', url: 'data:image/png;base64,AAAA' }, { kind: 'font', name: 'Brand', urls: [] }], 'http://app.test/');
  assert.deepEqual(list.map((f) => `${f.kind}: ${f.msg}`), ["picture: cdn.test/a.png can't be shown", "picture: a data: picture can't be shown", "font: Brand can't be used"]);
  const lost = [{ kind: 'font', url: 'http://fonts.test/brand.woff2', why: '404' }];
  assert.equal(faults(lost, [{ kind: 'font', name: 'Brand', urls: [] }]).length, 1, 'one font, one entry, even when its sheet can not be read');
});

test('an error that leaves the page empty is Hard; an empty page without one was only not checked', async (t) => {
  const nothing = { shownInPage: () => empty, shot: flat };
  const crash = await probe(t, {}, nothing, (page, step) => { if (step === 'goto') page.emit('pageerror', thrown('render failed')); });
  assert.equal(crash.code, 1, crash.text);
  assert.deepEqual(crash.summary.findings.map((f) => [f.tier, f.check]), [['hard', 'script']]);
  assert.match(crash.text, /HARD script · the page: the page stays empty: render failed · nothing else was checked/);
  const missing = await probe(t, {}, nothing, (page, step) => { if (step === 'goto') page.emit('response', answered('http://app.test/app.js', 'script', 404)); });
  assert.match(missing.text, /the page stays empty: \/app\.js did not load \(404\)/);
  // a missing picture does not empty a page
  const other = await probe(t, {}, nothing, (page, step) => { if (step === 'goto') page.emit('response', answered('http://app.test/a.png', 'image', 404)); });
  assert.equal(other.code, 3);
  assert.equal(other.summary.errors.length, 1);
});

const route = (type, url, headers = {}) => {
  const did = [];
  return { did, request: () => ({ resourceType: () => type, url: () => url, headers: () => headers }), fallback: async () => { did.push('real answer'); }, fulfill: async (o) => { did.push(o.status); } };
};

test('the stress actions: a hard text, offline and back, a slow answer, one error 500', async () => {
  const { calls, start } = fakeBrowser();
  const page = await (await (await start()).browser.newContext()).newPage(), net = { offline: false, failed: new Set() };
  const last = () => calls[calls.length - 1];
  await act(page, { text: ['.name', 'long'] }, net);
  assert.deepEqual([last()[0], last()[1]], ['$eval', '.name']);
  assert.ok([...last()[3]].length >= 100);
  await act(page, { text: ['.name', 'O’Neil'] }, net);
  assert.equal(last()[3], 'O’Neil');
  await act(page, { offline: true }, net);
  assert.deepEqual([last(), net.offline], [['offline', true], true]);
  await act(page, { offline: false }, net);
  assert.deepEqual([last(), net.offline], [['offline', false], false]);

  await act(page, { slow: ['**/api/**', 30] }, net);
  const [, where, wait] = last();
  assert.equal(where, '**/api/**');
  const data = route('fetch', 'http://app.test/api/orders'), file = route('image', 'http://app.test/api/a.png');
  const began = performance.now();
  await wait(file);
  assert.ok(performance.now() - began < 25, 'the page’s own files are not slowed down');
  await wait(data);
  assert.ok(performance.now() - began >= 28);
  assert.deepEqual([data.did, file.did], [['real answer'], ['real answer']]);

  await act(page, { fail: true }, net);
  assert.equal(last()[1], '**/*');
  const broken = last()[2], first = route('xhr', 'http://app.test/api/save'), again = route('xhr', 'http://app.test/api/save'), css = route('stylesheet', 'http://app.test/a.css');
  for (const r of [css, first, again]) await broken(r);
  assert.deepEqual([css.did, first.did, again.did], [['real answer'], [500], ['real answer']], 'a retry gets the real answer');
  assert.ok(net.failed.has('http://app.test/api/save'));
});

test('the hard text goes into the longest text of the element, and an icon beside it stays', () => {
  const nodes = [{ textContent: ' ' }, { textContent: 'home' }, { textContent: 'Anna Berg' }];
  let i = 0;
  Object.assign(globalThis, { NodeFilter: { SHOW_TEXT: 4 }, document: { createTreeWalker: () => ({ nextNode: () => nodes[i++] || null }) } });
  try { putTextInPage({ tagName: 'P' }, 'X'); } finally { delete globalThis.NodeFilter; delete globalThis.document; }
  assert.deepEqual(nodes.map((n) => n.textContent), [' ', 'home', 'X']);
});

test('what the probe broke itself is no error of the page; each state starts on a fresh page, a reload keeps the theme', async (t) => {
  const theme = { name: 'dark', actions: [{ attr: ['html', 'data-theme', 'dark'] }] };
  const states = [{ name: 'offline', actions: [{ offline: true }, { click: '.save' }] }, { name: 'after it', actions: [{ reload: true }] }];
  const r = await probe(t, { themes: [theme], states, expect: ['theme'] }, {}, (page, step) => {
    if (step === 'click') { page.emit('requestfailed', failed('http://app.test/api/save', 'fetch', 'net::ERR_INTERNET_DISCONNECTED')); page.emit('pageerror', thrown('no answer')); }
  });
  assert.equal(r.code, 0, r.text);
  assert.deepEqual(r.summary.errors.map((e) => e.msg), ['no answer'], 'the script error it caused is listed');
  assert.equal(r.calls.filter(([n]) => n === 'context').length, 2);
  assert.deepEqual(r.calls.filter(([n]) => n === 'offline').map(([, on]) => on), [true]);
  const steps = r.calls.map(([n]) => n);
  assert.equal(steps.indexOf('$$eval', steps.indexOf('reload')) - steps.indexOf('reload'), 1);
});
