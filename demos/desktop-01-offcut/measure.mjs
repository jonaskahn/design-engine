#!/usr/bin/env node
// Rendered measurements for Offcut (CDP, no Playwright). Stand-in for skills/design-engine/scripts/measure.mjs.
// usage: node demos/desktop-01-offcut/measure.mjs macos.html windows.html [--out dir]
// Writes measures-<name>.json (slop-scan --measures format) and prints extras:
//   off-scale computed spacing, content insets of drawn boxes (zero / lopsided), target sizes,
//   text size and leading census, dead space per panel, in-group vs between-group gaps.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, basename, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const files = process.argv.slice(2).filter((a) => a.endsWith('.html'));
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SCALE = [0, 2, 4, 8, 12, 16, 24, 32];

const PAGE_JS = String.raw`((SCALE) => {
  const px = (v) => parseFloat(v) || 0;
  const label = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : '');
  const full = (el) => { const p = []; for (let e = el; e && e !== document.body && p.length < 3; e = e.parentElement) p.push(label(e)); return p.join(' < '); };
  const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; const q = parse(c); if (q && q.a > 0) return c; } return 'rgb(255, 255, 255)'; };
  const out = { items: [], offScale: [], insets: [], targets: [], text: {}, dead: [], gaps: [] };
  const inHtml = (el) => !el.closest('svg');
  const all = [...document.body.querySelectorAll('*')].filter((e) => inHtml(e) && vis(e));

  // ---- scanner items
  const box = (cs) => cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || ['Top','Right','Bottom','Left'].some((s) => px(cs['border'+s+'Width']) > 0) || cs.boxShadow !== 'none';
  const kindOf = (el, cs) => {
    const cls = String(el.className || '');
    if (/^(button|input|select|textarea)$/i.test(el.tagName) || /(^|\s)(btn|abtn|tbtn)(\s|$)/.test(cls)) return 'control';
    if (/chip|badge|tag|pill/i.test(cls) && !/tag-/.test(cls)) return 'chip';
    if (/(^|\s)(card|exp|panel)(\s|$)/.test(cls)) return 'card';
    if (/(^|\s)(notice|infobar)(\s|$)/.test(cls)) return 'control';
    return null;
  };
  for (const el of all) {
    const cs = getComputedStyle(el); const k = kindOf(el, cs); if (!k) continue;
    if (!box(cs) && k !== 'control') continue;
    out.items.push({ kind: k, el: label(el), where: location.pathname.split('/').pop(), padding: ['Top','Right','Bottom','Left'].map((s) => px(cs['padding'+s])), fixedHeight: k === 'control' && cs.height !== 'auto' });
  }
  const range0 = (n) => { const r = document.createRange(); r.selectNodeContents(n); return new Set([...r.getClientRects()].map((q) => Math.round(q.top))).size; };
  const seen = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode; const t = n.textContent.trim(); if (!t) continue;
    const el = n.parentElement; if (el.closest('svg') || !vis(el)) continue;
    const cs = getComputedStyle(el); const fs = px(cs.fontSize); const lh = cs.lineHeight === 'normal' ? fs * 1.2 : px(cs.lineHeight);
    const key = fs + '/' + lh; out.text[key] = (out.text[key] || 0) + 1;
    const run = el.tagName === 'P' || /(^|\s)(note|cap|i-sub|meta|cstat|tx)(\s|$)/.test(String(el.className)) || el.closest('.status') !== null || (range0(n) > 1);
    const kk = label(el) + '|' + fs + '|' + lh + '|' + run;
    if (!seen.has(kk)) { seen.set(kk, 1); out.items.push({ kind: 'text', el: label(el), where: location.pathname.split('/').pop(), fontSize: fs, lineHeight: lh, body: run, color: cs.color, background: bgOf(el), sample: t.slice(0, 30) }); }
  }

  // ---- off-scale computed spacing (padding, margin, gap) on every element
  const props = ['paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft','rowGap','columnGap'];
  const bad = new Map();
  for (const el of all) {
    const cs = getComputedStyle(el);
    for (const p of props) {
      const raw = cs[p]; if (raw === 'normal' || raw === 'auto') continue;
      const v = px(raw); if (el.parentElement && /margin/.test(p) && getComputedStyle(el.parentElement).display.includes('flex') && cs[p] === 'auto') continue;
      if (!SCALE.includes(v) && !/(^|\s)(push|pushb|runtot|sp)(\s|$)/.test(String(el.className))) { const k = label(el) + ' ' + p + ' ' + v; bad.set(k, (bad.get(k) || 0) + 1); }
    }
  }
  out.offScale = [...bad.entries()].map(([k, n]) => k + ' x' + n);

  // ---- content insets of drawn boxes (distance from box edge to nearest text or icon rect)
  const contentRects = (el) => {
    const rs = [];
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { if (!w.currentNode.textContent.trim()) continue; const r = document.createRange(); r.selectNodeContents(w.currentNode); for (const q of r.getClientRects()) if (q.width > .5) rs.push(q); }
    el.querySelectorAll('svg, .sw, .cb, .cbx, .rd, .in, .f').forEach((c) => { const q = c.getBoundingClientRect(); if (q.width > 0) rs.push(q); });
    return rs;
  };
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (!(cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && px(cs.borderTopWidth) === 0 && cs.boxShadow !== 'none') && !(px(cs.borderTopWidth) > 0) && !/card|exp|notice|infobar|btn|abtn|tbtn|pager|zoom|search|tsearch|tb-field|tog|seg|glass|\bin\b|\bf\b|sb-row|ni\b/.test(String(el.className))) continue;
    if (cs.boxShadow === 'none' && cs.backgroundColor === 'rgba(0, 0, 0, 0)' && px(cs.borderTopWidth) === 0) continue;
    const rs = contentRects(el); if (!rs.length) continue;
    const b = el.getBoundingClientRect();
    const ins = { t: Math.min(...rs.map((r) => r.top)) - b.top, r: b.right - Math.max(...rs.map((r) => r.right)), b: b.bottom - Math.max(...rs.map((r) => r.bottom)), l: Math.min(...rs.map((r) => r.left)) - b.left };
    out.insets.push({ el: label(el), w: +b.width.toFixed(0), h: +b.height.toFixed(0), ...Object.fromEntries(Object.entries(ins).map(([k, v]) => [k, +v.toFixed(1)])) });
  }

  // ---- targets
  for (const el of all) { if (!/(^|\s)(btn|abtn|tbtn|pb|stp|x|ni|sb-row|tb-i|pager|zoom|search|tsearch|cb|cbx|rd|sw|switch|in|f|field|seg|tog)(\s|$)/.test(String(el.className)) && !/^(button|input)$/i.test(el.tagName)) continue; const b = el.getBoundingClientRect(); out.targets.push({ el: label(el), w: +b.width.toFixed(0), h: +b.height.toFixed(0) }); }

  // ---- dead space: per column, vertical slack at the bottom and the largest gap between stacked children
  for (const sel of ['.sidebar', '.insp', '.canvas', '.main']) {
    const c = document.querySelector(sel); if (!c) continue;
    const cr = c.getBoundingClientRect(); const cs = getComputedStyle(c);
    const kids = [...c.children].filter(vis).map((k) => k.getBoundingClientRect());
    if (!kids.length) continue;
    const lastBottom = Math.max(...kids.map((r) => r.bottom));
    let maxGap = 0; const sorted = kids.sort((a, b) => a.top - b.top);
    for (let i = 1; i < sorted.length; i++) maxGap = Math.max(maxGap, sorted[i].top - sorted[i - 1].bottom);
    out.dead.push({ col: sel, h: +cr.height.toFixed(0), contentBottomSlack: +(cr.bottom - px(cs.paddingBottom) - lastBottom).toFixed(1), maxGapBetweenChildren: +maxGap.toFixed(1) });
  }

  // ---- group gaps: in-group row gap vs between-group gap
  const gapsOf = (els) => els.slice(1).map((e, i) => Math.max(0, e.getBoundingClientRect().top - els[i].getBoundingClientRect().bottom));
  const med = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  for (const sel of ['.insp', '.sidebar', '.canvas']) {
    const c = document.querySelector(sel); if (!c) continue;
    const groups = [...c.children].filter((g) => vis(g));
    const inner = groups.filter((g) => g.children.length >= 2);
    const within = med(inner.flatMap((g) => gapsOf([...g.children].filter(vis))));
    const between = med(gapsOf(groups));
    out.gaps.push({ el: sel, kids: groups.length, within, between, each: gapsOf(groups).map((v) => +v.toFixed(1)) });
  }
  out.items.push(...out.gaps.filter((g) => g.within > 0).map((g) => ({ kind: 'group', el: g.el, where: location.pathname.split('/').pop(), within: g.within, between: g.between })));
  // sheet drawing share of the canvas
  const svg = document.querySelector('svg.sheet'); const win = document.querySelector('.win').getBoundingClientRect();
  if (svg) { const r = svg.getBoundingClientRect(); out.sheet = { w: +r.width.toFixed(0), h: +r.height.toFixed(0), shareOfWindow: +(r.width * r.height / (win.width * win.height) * 100).toFixed(1) }; }
  out.textRows = all.filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).length;
  return out;
})`;

for (const f of files) {
  const dir = mkdtempSync(join(tmpdir(), 'measure-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
  let port; for (let i = 0; i < 100 && !port; i++) { await sleep(100); const p = join(dir, 'DevToolsActivePort'); if (existsSync(p)) port = readFileSync(p, 'utf8').split('\n')[0]; }
  const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0; const pend = new Map(); const events = [];
  ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else events.push(d); });
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, (d) => (d.error ? rej(new Error(d.error.message)) : res(d.result))); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1000, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: pathToFileURL(resolve(f)).href });
  for (let i = 0; i < 100 && !events.some((e) => e.method === 'Page.loadEventFired'); i++) await sleep(100);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
  await sleep(300);
  const res = await send('Runtime.evaluate', { expression: `${PAGE_JS}(${JSON.stringify(SCALE)})`, returnByValue: true });
  if (res.exceptionDetails) { console.log(f, 'EXCEPTION', JSON.stringify(res.exceptionDetails).slice(0, 800)); ws.close(); chrome.kill(); continue; }
  const o = res.result.value; const name = basename(f, '.html');
  writeFileSync(join(here, `measures-${name}.json`), JSON.stringify({ page: f, items: o.items }, null, 2));
  console.log(`\n== ${f} ==`);
  console.log('text rows', o.textRows, '· sheet', JSON.stringify(o.sheet));
  console.log('text size/leading census', JSON.stringify(o.text));
  console.log('off-scale spacing:', o.offScale.length); o.offScale.forEach((x) => console.log('  ', x));
  const lop = o.insets.filter((i) => Math.min(i.t, i.b) < 4 || Math.min(i.l, i.r) < 4 || (Math.max(i.t, i.b) > 2 * Math.min(i.t, i.b) + 4 && i.h > 28) || (Math.max(i.l, i.r) > 2 * Math.min(i.l, i.r) + 8));
  console.log('boxes with content inset <4 or lopsided:', lop.length); lop.forEach((i) => console.log('  ', JSON.stringify(i)));
  const small = o.targets.filter((t) => t.h < 24 || t.w < 24); console.log('targets under 24px:', small.length); small.forEach((t) => console.log('  ', JSON.stringify(t)));
  console.log('dead space:'); o.dead.forEach((d) => console.log('  ', JSON.stringify(d)));
  console.log('gaps:'); o.gaps.forEach((g) => console.log('  ', JSON.stringify(g)));
  ws.close(); chrome.kill();
}
