// DOM measurement over CDP (no Playwright). usage: node measure.mjs <w> <h> [out.json]
// Prints overflow, clipping, contrast, font-size, target-size and layout-region checks, and writes comfort measures
// (same shape as the skill's measure.mjs) for `slop-scan.mjs --measures`.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const [W = '1440', H = '900', out] = process.argv.slice(2);
const page = resolve(dirname(fileURLToPath(import.meta.url)), '../index.html');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = mkdtempSync(join(tmpdir(), 'meas-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let port; for (let i = 0; i < 100 && !port; i++) { await sleep(100); const f = join(dir, 'DevToolsActivePort'); if (existsSync(f)) port = readFileSync(f, 'utf8').split('\n')[0]; }
const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const events = [];
ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else events.push(d); });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, (d) => d.error ? rej(new Error(d.error.message)) : res(d.result)); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: pathToFileURL(page).href });
for (let i = 0; i < 100 && !events.some((e) => e.method === 'Page.loadEventFired'); i++) await sleep(100);
await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
await sleep(300);

const fn = () => {
  const px = (v) => parseFloat(v) || 0;
  const vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
  const res = { viewport: [vw, vh], docScrollW: document.documentElement.scrollWidth, docScrollH: document.documentElement.scrollHeight, bodyScrollW: document.body.scrollWidth };
  const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const rgb = (s) => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const bgOf = (el) => { let stack = []; for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a >= 1) break; } } let base = { r: 14, g: 18, b: 21 }; if (stack.length && stack[stack.length - 1].a >= 1) base = stack.pop(); for (const c of stack.reverse()) base = { r: c.r * c.a + base.r * (1 - c.a), g: c.g * c.a + base.g * (1 - c.a), b: c.b * c.a + base.b * (1 - c.a) }; return base; };
  const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
  // scroll ancestors (legit overflow containers)
  const scrolls = (el) => { for (let e = el.parentElement; e; e = e.parentElement) { const o = getComputedStyle(e).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
  res.offscreen = []; res.clipped = []; res.contrast = []; res.small = []; res.fonts = {}; res.targets = [];
  for (const el of document.querySelectorAll('body *')) {
    if (!vis(el) || el.closest('svg') && el.tagName !== 'svg') continue;
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    if (el.tagName !== 'svg' && (r.right > vw + 0.5 || r.left < -0.5) && !scrolls(el)) res.offscreen.push(`${el.tagName.toLowerCase()}.${el.className && el.className.baseVal === undefined ? el.className : ''} ${Math.round(r.left)}..${Math.round(r.right)}`);
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasText) {
      const fs = px(cs.fontSize); const key = fs + 'px'; res.fonts[key] = (res.fonts[key] || 0) + 1;
      if (fs < 13) res.small.push(`${(el.textContent || '').trim().slice(0, 24)} ${fs}px`);
      const fg = rgb(cs.color), bg = bgOf(el); const cr = ratio(fg, bg);
      const large = fs >= 24 || (fs >= 18.66 && px(cs.fontWeight) >= 700);
      if (cr < (large ? 3 : 4.5)) res.contrast.push(`${(el.textContent || '').trim().slice(0, 28)} ${cr.toFixed(2)} (${cs.color} on rgb(${Math.round(bg.r)},${Math.round(bg.g)},${Math.round(bg.b)}))`);
      if (el.scrollWidth > el.clientWidth + 1 && cs.overflow !== 'visible') res.clipped.push(`${(el.textContent || '').trim().slice(0, 40)} (scroll ${el.scrollWidth} > ${el.clientWidth}) ${cs.textOverflow}`);
      // text wrapping inside a fixed-height single-line? flag text taller than 2 lines in nav-ish bars
    }
    if (el.matches('a,button,input,select,[role=button]')) { const t = el.closest('.q') ? 0 : 0; if (r.width < 24 || r.height < 24) res.targets.push(`${el.tagName.toLowerCase()} ${el.getAttribute('aria-label') || (el.textContent || '').trim().slice(0, 20)} ${Math.round(r.width)}x${Math.round(r.height)}`); }
  }
  // overlaps among siblings in key containers
  res.overlaps = [];
  for (const sel of ['.top', '.tabs', '.tools', '.chips', '.grid', '.qs', '.q', '.i-top', '.slips', '.kv', '.i-foot', '.head', '.cap']) {
    for (const c of document.querySelectorAll(sel)) {
      const kids = [...c.children].filter(vis);
      for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) { const a = kids[i].getBoundingClientRect(), b = kids[j].getBoundingClientRect(); const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (ox > 1 && oy > 1 && getComputedStyle(kids[i]).position !== 'absolute' && getComputedStyle(kids[j]).position !== 'absolute') res.overlaps.push(`${sel}: ${kids[i].className} x ${kids[j].className}`); }
    }
  }
  const R = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; };
  res.regions = Object.fromEntries(['.top', '.tabs', '.work', '.stage', '.head', '.tools', '.chips', '.gallery', '.grid', '.tray', '.inspector', '.i-head', '.i-body', '.i-foot', '.i-sheet', '.sec:nth-of-type(1)'].map((s) => [s, R(s)]));
  const g = document.querySelector('.gallery'); res.gallery = g ? { client: [g.clientWidth, g.clientHeight], scroll: [g.scrollWidth, g.scrollHeight] } : null;
  const ib = document.querySelector('.i-body'); res.inspectorBody = ib ? { client: ib.clientHeight, scroll: ib.scrollHeight } : null;
  const cols = getComputedStyle(document.querySelector('.grid')).gridTemplateColumns.split(' ').length; res.gridCols = cols;
  const tiles = [...document.querySelectorAll('.tile')].map((t) => { const r = t.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; }); res.tile0 = tiles[0]; res.tileLastRow = tiles.slice(-3);
  // comfort measures
  const items = [];
  const label = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : '');
  const pad = (cs) => ['Top', 'Right', 'Bottom', 'Left'].map((s) => px(cs[`padding${s}`]));
  const box = (cs) => cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || ['Top', 'Right', 'Bottom', 'Left'].some((s) => px(cs[`border${s}Width`]) > 0);
  for (const el of document.querySelectorAll('button, input:not([type=hidden]), .chip, .q, .slip, .tab .flag, .tile, .tray, .st, .case span, kbd')) {
    if (!vis(el)) continue; const cs = getComputedStyle(el), cls = String(el.className || '');
    const kind = /chip|flag|^st|kbd/i.test(cls) || el.tagName === 'KBD' ? 'chip' : /^(button|input)$/i.test(el.tagName) ? 'control' : 'card';
    if ((kind === 'card' || kind === 'chip') && !box(cs)) continue;
    items.push({ kind, el: label(el), where: '/index.html', padding: pad(cs), fixedHeight: kind === 'control' && cs.height !== 'auto' });
  }
  for (const el of document.querySelectorAll('.name, .slip .by, .kv dd, .store p, .cap .bi, .qn, .head .count, .state li')) {
    if (!vis(el)) continue; const cs = getComputedStyle(el); const fs = px(cs.fontSize), lh = cs.lineHeight === 'normal' ? fs * 1.2 : px(cs.lineHeight);
    items.push({ kind: 'text', el: label(el), where: '/index.html', fontSize: fs, lineHeight: lh, body: true, color: cs.color, background: `rgb(${Object.values(bgOf(el)).map(Math.round).join(',')})` });
  }
  const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  const gaps = (els) => els.slice(1).map((e, i) => Math.max(0, e.getBoundingClientRect().top - els[i].getBoundingClientRect().bottom));
  const groupGap = {};
  for (const [name, sel, kids, within] of [['inspector sections', '.i-body', '.i-body > *', '.sec > *']]) { /* placeholder to keep shape */ }
  const ibody = document.querySelector('.i-body');
  const secs = [...ibody.children].filter(vis);
  const betweenSecs = median(gaps(secs));
  const withinSlips = median(gaps([...document.querySelectorAll('.slip')].filter(vis)));
  const withinKv = median(gaps([...document.querySelectorAll('.kv dt')].filter(vis)));
  const withinState = median(gaps([...document.querySelectorAll('.state li')].filter(vis)));
  items.push({ kind: 'group', el: 'inspector sections vs slip stack', where: '/index.html', within: withinSlips, between: betweenSecs });
  items.push({ kind: 'group', el: 'inspector sections vs state list', where: '/index.html', within: withinState, between: betweenSecs });
  const tiles2 = [...document.querySelectorAll('.tile')].filter(vis);
  const cap = document.querySelector('.tile .sheet-box'); const capEl = document.querySelector('.tile .cap');
  const inTile = capEl.getBoundingClientRect().top - cap.getBoundingClientRect().bottom;
  const rowTops = [...new Set(tiles2.map((t) => Math.round(t.getBoundingClientRect().top)))];
  const rowGap = rowTops.length > 1 ? (rowTops[1] - rowTops[0]) - tiles2[0].getBoundingClientRect().height : 0;
  items.push({ kind: 'group', el: 'plate rows vs sheet-caption', where: '/index.html', within: inTile, between: rowGap });
  res.groupGaps = { betweenSecs, withinSlips, withinKv, withinState, inTile, rowGap };
  res.items = items;
  return res;
};
const r = await send('Runtime.evaluate', { expression: `(${fn})()`, returnByValue: true });
if (r.exceptionDetails) { console.error(JSON.stringify(r.exceptionDetails, null, 1)); }
const v = r.result.value;
const { items, ...rest } = v;
console.log(JSON.stringify(rest, null, 1));
if (out) writeFileSync(out, JSON.stringify({ page: 'index.html', items }, null, 2));
ws.close(); chrome.kill();
