// A stand-in for Playwright's browser: every function the probe sends to the page is answered by name, every other
// call is written down. So the probe's own decisions run in tests, the code inside the page does not.
import { deflateSync } from 'node:zlib';

const REC = { page: '/orders', platform: 'web', pointer: 'fine', viewport: { w: 400, h: 300 }, scroll: { w: 400, h: 300 }, nodes: [] };
const SHOWN = { chars: 200, controls: 3, pictures: 1, boxes: 4, password: false, background: 'rgb(255, 255, 255)', frame: null };

// PNG bytes from (x, y) → [r, g, b]; `filter` 0 to 4 (4 is what browsers mostly write)
export function png(w, h, color, filter = 4) {
  const px = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) px.set(color(x, y), (y * w + x) * 3);
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 3 + 1)] = filter;
    for (let i = 0; i < w * 3; i++) {
      const at = (yy, ii) => (yy < 0 || ii < 0 ? 0 : px[yy * w * 3 + ii]);
      const a = at(y, i - 3), b = at(y - 1, i), c = i < 3 ? 0 : at(y - 1, i - 3), p = a + b - c;
      const near = Math.abs(p - a) <= Math.abs(p - b) && Math.abs(p - a) <= Math.abs(p - c) ? a : Math.abs(p - b) <= Math.abs(p - c) ? b : c;
      raw[y * (w * 3 + 1) + 1 + i] = at(y, i) - [0, a, b, (a + b) >> 1, near][filter];
    }
  }
  // the checksums stay empty: the probe's reader doesn't look at them
  const chunk = (kind, body) => { const head = Buffer.alloc(8); head.writeUInt32BE(body.length); head.write(kind, 4, 'latin1'); return Buffer.concat([head, body, Buffer.alloc(4)]); };
  const size = Buffer.alloc(13); size.writeUInt32BE(w); size.writeUInt32BE(h, 4); size[8] = 8; size[9] = 2;
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10]), chunk('IHDR', size), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
export const busy = (tone = 250) => png(100, 75, (x, y) => ((x + y) % 7 ? [tone, tone, tone] : [120, 40, 40]));

// answers: { collectInPage: () => record, shownInPage: () => facts, …, shot: () => png, url: () => address }
// `during(page, step)` runs at goto and click, so a test can raise page events there
export function fakeBrowser(answers = {}, during = () => {}) {
  const calls = [];
  const pages = [];
  const newPage = () => {
    let at = '';
    const heard = {};
    const note = (name) => async (...args) => { calls.push([name, ...args]); await during(page, name, args); };
    const page = {
      on: (event, fn) => { (heard[event] ||= []).push(fn); }, emit: (event, v) => (heard[event] || []).forEach((fn) => fn(v)),
      goto: async (url) => { at = url; await note('goto')(url); }, url: () => (answers.url ? answers.url(at) : at),
      click: note('click'), hover: note('hover'), fill: note('fill'), waitForTimeout: note('wait'), reload: note('reload'), waitForLoadState: note('settle'), $eval: note('$eval'), $$eval: note('$$eval'),
      route: note('route'), unroute: note('unroute'), keyboard: { press: note('key') }, mouse: { down: note('down'), up: note('up'), move: note('move') },
      context: () => context,
      screenshot: async (o) => { calls.push(['screenshot', o]); return answers.shot ? answers.shot(page) : busy(); },
      evaluate: async (fn, arg) => {
        const name = typeof fn === 'string' ? 'source' : fn.name;
        calls.push([name, arg]);
        const own = { placeholdersInPage: [], collectInPage: structuredClone(REC), shownInPage: { address: page.url(), ...SHOWN }, brokenFilesInPage: [], hitsInPage: {} }[name];
        const said = answers[name] ? await answers[name](arg, page) : undefined;
        return own && !Array.isArray(own) ? { ...own, ...said } : said ?? own;
      },
      close: async () => {},
    };
    const context = { newPage: async () => page, close: note('close'), setOffline: note('offline') };
    pages.push(page);
    return page;
  };
  const browser = { newContext: async (o) => (calls.push(['context', o]), { ...newPage().context() }), newPage: async () => newPage(), close: async () => {} };
  return { calls, pages, start: async () => ({ browser, name: 'a stand-in', reason: '' }) };
}
