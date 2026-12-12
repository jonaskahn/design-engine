#!/usr/bin/env node
// Rendered measurements for Salvor (CDP, no Playwright). Stand-in for skills/design-engine/scripts/measure.mjs.
// usage: node demos/web-03-salvor/measure.mjs [--w 1440,1024,390] [--h 900] [--out measures.json]
// Reports: horizontal overflow, clipped or overflowing text, overlapping text boxes, text contrast, target sizes,
// off-scale spacing, content insets of drawn boxes, text size/leading census, pane fill and what each scroll region hides,
// in-group vs between-group gaps. Writes the 1440 run as measures.json (slop-scan --measures format).
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
const WIDTHS = String(opt('w', '1440,1024,390')).split(',').map(Number);
const H = +opt('h', 900);
const OUT = opt('out', join(here, 'measures.json'));
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SCALE = [0, 2, 4, 8, 12, 16, 24, 32];

const PAGE_JS = String.raw`((SCALE) => {
  const px = (v) => parseFloat(v) || 0;
  const label = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : '');
  const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const over = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const bgOf = (el) => { const chain = []; for (let e = el; e; e = e.parentElement) { const q = parse(getComputedStyle(e).backgroundColor); if (q && q.a > 0) { chain.push(q); if (q.a >= 1) break; } } let base = { r: 255, g: 255, b: 255, a: 1 }; for (let i = chain.length - 1; i >= 0; i--) base = over(chain[i], base); return base; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const ratio = (x, y) => { const a = lum(x), b = lum(y); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
  const out = { w: innerWidth, docOverflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth, bodyOverflowX: document.body.scrollWidth - innerWidth, items: [], notes: {} };
  const all = [...document.body.querySelectorAll('*')].filter((e) => !e.closest('svg') && vis(e));

  // ---- text census, contrast, clipping, overflow
  const texts = []; const census = {}; const contrast = []; const clipped = []; const ownOverflow = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const clipAncestor = (el) => { for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (/(hidden|clip|auto|scroll)/.test(cs.overflowX + cs.overflowY)) return e; } return null; };
  while (walker.nextNode()) {
    const n = walker.currentNode; const t = n.textContent.trim(); if (!t) continue;
    const el = n.parentElement; if (el.closest('svg') || !vis(el)) continue;
    if (el.closest('.sr')) continue;
    const cs = getComputedStyle(el); const fs = px(cs.fontSize); const lh = cs.lineHeight === 'normal' ? fs * 1.2 : px(cs.lineHeight);
    census[fs + '/' + lh] = (census[fs + '/' + lh] || 0) + 1;
    const fg = parse(cs.color); const bg = bgOf(el); const cr = ratio(over(fg, bg), bg); const large = fs >= 24 || (fs >= 18.66 && +cs.fontWeight >= 700);
    contrast.push({ t: t.slice(0, 28), el: label(el), fs, cr: +cr.toFixed(2), need: large ? 3 : 4.5 });
    const r = document.createRange(); r.selectNodeContents(n); const rects = [...r.getClientRects()].filter((q) => q.width > 0.5);
    for (const q of rects) texts.push({ t: t.slice(0, 24), el: label(el), l: q.left, r: q.right, tp: q.top, b: q.bottom });
    const ca = clipAncestor(el);
    if (ca) { const cr2 = ca.getBoundingClientRect(); const u = { l: Math.min(...rects.map((q) => q.left)), r: Math.max(...rects.map((q) => q.right)), tp: Math.min(...rects.map((q) => q.top)), b: Math.max(...rects.map((q) => q.bottom)) };
      const hOut = u.l < cr2.left - 0.5 || u.r > cr2.right + 0.5; const vOut = u.tp < cr2.top - 0.5 || u.b > cr2.bottom + 0.5;
      if (hOut || (vOut && !/(list|facets|rail|det-body|detail|results)/.test(String(ca.className)))) clipped.push({ t: t.slice(0, 28), by: label(ca), hOut, vOut });
      else if (vOut) clipped.push({ t: t.slice(0, 28), by: label(ca), cutBottom: +(u.b - cr2.bottom).toFixed(0), cutTop: +(cr2.top - u.tp).toFixed(0), partial: true });
    }
    if (el.scrollWidth > el.clientWidth + 1 && cs.display !== 'inline' && !/(hidden)/.test(cs.overflow) ) ownOverflow.push({ t: t.slice(0, 28), el: label(el), sw: el.scrollWidth, cw: el.clientWidth });
    const kind = (el.tagName === 'P' || /(^|\s)(note|cap|sub|sz|msg|wt|cond|count)(\s|$)/.test(String(el.className)) || el.closest('.cond, .note, .cap, .tag') !== null) ? true : false;
    out.items.push({ kind: 'text', el: label(el), where: location.pathname.split('/').pop(), fontSize: fs, lineHeight: lh, body: kind, color: cs.color, background: 'rgb(' + [bg.r, bg.g, bg.b].map(Math.round).join(', ') + ')', sample: t.slice(0, 30) });
  }
  out.census = census;
  out.contrastFail = contrast.filter((c) => c.cr < c.need);
  out.minContrast = contrast.length ? Math.min(...contrast.map((c) => c.cr)) : null;
  out.clipped = clipped; out.ownOverflow = ownOverflow;
  // overlaps between text boxes (different elements)
  const ov = [];
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const p = texts[i], q = texts[j]; if (p.el === q.el && p.t === q.t) continue;
    const ix = Math.min(p.r, q.r) - Math.max(p.l, q.l), iy = Math.min(p.b, q.b) - Math.max(p.tp, q.tp);
    if (ix > 1 && iy > 3) ov.push({ a: p.t, b: q.t, ix: +ix.toFixed(1), iy: +iy.toFixed(1) });
  }
  out.overlaps = ov;

  // ---- svg text inside its svg and contrast vs known fills
  const svgIssues = [];
  for (const svg of document.querySelectorAll('svg')) {
    const sr = svg.getBoundingClientRect(); if (!sr.width) continue;
    for (const tx of svg.querySelectorAll('text')) { const b = tx.getBoundingClientRect(); if (b.left < sr.left - 0.5 || b.right > sr.right + 0.5 || b.top < sr.top - 0.5 || b.bottom > sr.bottom + 0.5) svgIssues.push({ t: tx.textContent, svg: svg.getAttribute('class') }); }
  }
  out.svgTextOutside = svgIssues;
  // stage: door inside opening, nothing else
  const st = document.querySelector('svg.stage');
  if (st) { const r = st.getBoundingClientRect(); out.stage = { w: +r.width.toFixed(0), h: +r.height.toFixed(0) }; const tx = [...st.querySelectorAll('text')].map((t) => { const b = t.getBoundingClientRect(); return { t: t.textContent.slice(0, 20), l: +(b.left - r.left).toFixed(0), r: +(b.right - r.left).toFixed(0), tp: +(b.top - r.top).toFixed(0), b: +(b.bottom - r.top).toFixed(0) }; }); out.stageText = tx.filter((t) => !/^\d+$/.test(t.t)); }

  // ---- off-scale computed spacing
  const props = ['paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft','rowGap','columnGap'];
  const bad = new Map();
  for (const el of all) {
    const cs = getComputedStyle(el);
    for (const p of props) { const raw = cs[p]; if (raw === 'normal' || raw === 'auto') continue; const v = px(raw); if (!SCALE.includes(v)) { const k = label(el) + ' ' + p + ' ' + v; bad.set(k, (bad.get(k) || 0) + 1); } }
  }
  out.offScale = [...bad.entries()].map(([k, n]) => k + ' x' + n);

  // ---- scanner items: boxes
  const box = (cs) => cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || ['Top','Right','Bottom','Left'].some((s) => px(cs['border'+s+'Width']) > 0);
  const kindOf = (el) => { const c = String(el.className || ''); if (/^(button|input|select)$/i.test(el.tagName) || /(^|\s)(btn|chip|iconbtn)(\s|$)/.test(c)) return 'control'; if (/(^|\s)(fit|lot|grade)(\s|$)/.test(c)) return 'chip'; if (/(^|\s)(opening|tag|miss)(\s|$)/.test(c)) return 'card'; return null; };
  for (const el of all) { const cs = getComputedStyle(el); const k = kindOf(el); if (!k) continue; if (!box(cs)) continue; out.items.push({ kind: k, el: label(el), where: location.pathname.split('/').pop(), padding: ['Top','Right','Bottom','Left'].map((s) => px(cs['padding'+s])), fixedHeight: k === 'control' && cs.height !== 'auto' }); }

  // ---- insets of drawn boxes
  const rectsOf = (el) => { const rs = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (w.nextNode()) { if (!w.currentNode.textContent.trim() || w.currentNode.parentElement.closest('.sr')) continue; const r = document.createRange(); r.selectNodeContents(w.currentNode); for (const q of r.getClientRects()) if (q.width > .5) rs.push(q); } el.querySelectorAll('svg, input, select').forEach((c) => { const q = c.getBoundingClientRect(); if (q.width > 0) rs.push(q); }); return rs; };
  const insets = [];
  for (const el of all) { const cs = getComputedStyle(el); if (!box(cs)) continue; if (/^(input|select|svg|path|li|tr|td|th|label|fieldset|a)$/i.test(el.tagName) && !/(row|chip)/.test(String(el.className))) continue; if (/(app|panel|results|detail|rail)/.test(String(el.className)) ) continue; const rs = rectsOf(el); if (!rs.length) continue; const b = el.getBoundingClientRect(); const ins = { t: Math.min(...rs.map((r) => r.top)) - b.top, r: b.right - Math.max(...rs.map((r) => r.right)), b: b.bottom - Math.max(...rs.map((r) => r.bottom)), l: Math.min(...rs.map((r) => r.left)) - b.left }; insets.push({ el: label(el), w: +b.width.toFixed(0), h: +b.height.toFixed(0), ...Object.fromEntries(Object.entries(ins).map(([k, v]) => [k, +v.toFixed(1)])) }); }
  out.insets = insets;

  // ---- targets
  const targets = []; for (const el of document.querySelectorAll('a, button, input, select, summary')) { if (!vis(el) || el.closest('.sr') || el.classList.contains('skip')) continue; const b = el.getBoundingClientRect(); const lab = el.type === 'checkbox' || el.type === 'radio' ? el.closest('label') : el; const lb = lab ? lab.getBoundingClientRect() : b; targets.push({ el: label(el), w: +lb.width.toFixed(0), h: +lb.height.toFixed(0) }); }
  out.targets = targets;

  // ---- panes
  const pane = (sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return { x: +r.left.toFixed(0), y: +r.top.toFixed(0), w: +r.width.toFixed(0), h: +r.height.toFixed(0), scrollH: e.scrollHeight, clientH: e.clientHeight, hiddenBelow: e.scrollHeight - e.clientHeight }; };
  out.panes = { top: pane('.top'), rail: pane('.rail'), facets: pane('.facets'), results: pane('.results'), list: pane('.list'), detail: pane('.detail'), detBody: pane('.det-body'), colL: pane('.col-l'), colR: pane('.col-r'), foot: pane('.det-foot') };
  const rows = [...document.querySelectorAll('.row')].map((e) => { const r = e.getBoundingClientRect(); const L = document.querySelector('.list').getBoundingClientRect(); return { lot: e.querySelector('.lotsvg') ? e.querySelector('.lotsvg').textContent : '?', top: +(r.top).toFixed(0), bottom: +(r.bottom).toFixed(0), fullyVisible: r.top >= L.top - 1 && r.bottom <= L.bottom + 1, visiblePx: +Math.max(0, Math.min(r.bottom, L.bottom) - Math.max(r.top, L.top)).toFixed(0) }; });
  out.rows = rows;
  // each column in the detail: content vs viewport of det-body
  const body = document.querySelector('.det-body'); if (body) { const br = body.getBoundingClientRect(); out.detColumns = ['.col-l', '.col-r'].map((s) => { const c = document.querySelector(s); const kids = [...c.children]; const last = kids[kids.length - 1].getBoundingClientRect(); return { col: s, contentBottom: +last.bottom.toFixed(0), bodyBottom: +br.bottom.toFixed(0), overBy: +(last.bottom - br.bottom).toFixed(0) }; }); }
  const rl = document.querySelector('.rail'); if (rl) { const kids = [...document.querySelectorAll('.facets .fg')].map((g) => { const r = g.getBoundingClientRect(); return { g: g.querySelector('legend').textContent, bottom: +r.bottom.toFixed(0) }; }); out.facetBottoms = kids; out.railBottom = +rl.getBoundingClientRect().bottom.toFixed(0); }

  // ---- group gaps
  const gapsOf = (els) => els.slice(1).map((e, i) => Math.max(0, e.getBoundingClientRect().top - els[i].getBoundingClientRect().bottom));
  const med = (arr) => { const s = [...arr].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  const gaps = [];
  for (const sel of ['.col-r', '.facets', '.rail']) { const c = document.querySelector(sel); if (!c) continue; const groups = [...c.children].filter(vis); const inner = groups.filter((g) => g.children.length >= 2); const within = med(inner.flatMap((g) => gapsOf([...g.children].filter(vis)))); const between = med(gapsOf(groups)); if (within > 0) { gaps.push({ el: sel, within, between }); out.items.push({ kind: 'group', el: sel, where: location.pathname.split('/').pop(), within, between }); } }
  out.gaps = gaps;
  return out;
})`;

async function run(w) {
  const dir = mkdtempSync(join(tmpdir(), 'measure-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none', 'about:blank'], { stdio: 'ignore' });
  let port; for (let i = 0; i < 100 && !port; i++) { await sleep(100); const p = join(dir, 'DevToolsActivePort'); if (existsSync(p)) port = readFileSync(p, 'utf8').split('\n')[0]; }
  const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0; const pend = new Map(); const events = [];
  ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else events.push(d); });
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, (d) => (d.error ? rej(new Error(d.error.message)) : res(d.result))); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: H, deviceScaleFactor: 1, mobile: w < 600 });
  await send('Page.navigate', { url: pathToFileURL(resolve(here, 'index.html')).href });
  for (let i = 0; i < 100 && !events.some((e) => e.method === 'Page.loadEventFired'); i++) await sleep(100);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
  await sleep(300);
  const res = await send('Runtime.evaluate', { expression: `${PAGE_JS}(${JSON.stringify(SCALE)})`, returnByValue: true });
  const fontsOk = (await send('Runtime.evaluate', { expression: '[...document.fonts].filter(f=>f.status==="loaded").map(f=>f.family+" "+f.weight).join(", ")', returnByValue: true })).result.value;
  ws.close(); chrome.kill();
  if (res.exceptionDetails) throw new Error(JSON.stringify(res.exceptionDetails).slice(0, 600));
  return { o: res.result.value, fontsOk };
}

for (const w of WIDTHS) {
  const { o, fontsOk } = await run(w);
  console.log(`\n==== ${w} x ${H} ====`);
  console.log('fonts loaded:', fontsOk);
  console.log('horizontal overflow: doc', o.docOverflowX, 'body', o.bodyOverflowX);
  console.log('text size/leading census', JSON.stringify(o.census));
  console.log('min text contrast', o.minContrast, '· failing:', o.contrastFail.length); o.contrastFail.forEach((c) => console.log('  ', JSON.stringify(c)));
  console.log('clipped/partial text:', o.clipped.length); o.clipped.slice(0, 14).forEach((c) => console.log('  ', JSON.stringify(c)));
  console.log('own overflow:', o.ownOverflow.length); o.ownOverflow.forEach((c) => console.log('  ', JSON.stringify(c)));
  console.log('text overlaps:', o.overlaps.length); o.overlaps.forEach((c) => console.log('  ', JSON.stringify(c)));
  console.log('svg text outside svg:', o.svgTextOutside.length, JSON.stringify(o.svgTextOutside));
  if (w >= 1240) {
    console.log('panes:'); Object.entries(o.panes).forEach(([k, v]) => console.log('  ', k, JSON.stringify(v)));
    console.log('rows:'); o.rows.forEach((r) => console.log('  ', JSON.stringify(r)));
    console.log('detail columns:', JSON.stringify(o.detColumns));
    console.log('facet bottoms:', JSON.stringify(o.facetBottoms), 'rail bottom', o.railBottom);
    console.log('stage:', JSON.stringify(o.stage), JSON.stringify(o.stageText));
  }
  console.log('off-scale spacing:', o.offScale.length); o.offScale.slice(0, 25).forEach((x) => console.log('  ', x));
  const lop = o.insets.filter((i) => Math.min(i.t, i.b) < 4 || Math.min(i.l, i.r) < 4 || (Math.max(i.t, i.b) > 2 * Math.min(i.t, i.b) + 4 && i.h > 28) || (Math.max(i.l, i.r) > 2 * Math.min(i.l, i.r) + 8));
  console.log('boxes with content inset <4 or lopsided:', lop.length); lop.slice(0, 20).forEach((i) => console.log('  ', JSON.stringify(i)));
  const small = o.targets.filter((t) => t.h < 24 || t.w < 24); console.log('targets under 24px:', small.length); small.forEach((t) => console.log('  ', JSON.stringify(t)));
  console.log('gaps:', JSON.stringify(o.gaps));
  if (w === WIDTHS[0]) writeFileSync(OUT, JSON.stringify({ page: 'demos/web-03-salvor/index.html', items: o.items }, null, 2));
}
