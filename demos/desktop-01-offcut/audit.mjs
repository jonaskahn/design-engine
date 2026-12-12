#!/usr/bin/env node
// Measurement audit for the Offcut renders (no image viewing needed).
// usage: node demos/desktop-01-offcut/audit.mjs macos.html [windows.html ...]
// Checks: clipped/overflowing text boxes, text contrast >= 4.5 (3 for large/UI glyphs),
// overlapping text rects, SVG sheet containment (parts, labels, dimension chains).
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const files = process.argv.slice(2);
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const PAGE_JS = String.raw`(() => {
  const out = { clip: [], contrast: [], overlap: [], svg: [], viewport: [] };
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const L = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const ratio = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const over = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const bgOf = (el) => {
    const stack = [];
    for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a >= 1) break; } }
    let base = { r: 255, g: 255, b: 255, a: 1 };
    for (let i = stack.length - 1; i >= 0; i--) base = over(stack[i], base);
    return base;
  };
  const desc = (el) => (el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : '')).slice(0, 60);

  // 1) HTML text: clipping, contrast, overlap
  const items = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode; const t = n.textContent.trim(); if (!t) continue;
    const el = n.parentElement; if (el.closest('svg')) continue;
    const cs = getComputedStyle(el);
    const range = document.createRange(); range.selectNodeContents(n);
    const rects = [...range.getClientRects()].filter((r) => r.width > 0.5 && r.height > 0.5);
    if (!rects.length) continue;
    const r = rects.reduce((a, b) => ({ left: Math.min(a.left, b.left), top: Math.min(a.top, b.top), right: Math.max(a.right, b.right), bottom: Math.max(a.bottom, b.bottom) }), { left: 1e9, top: 1e9, right: -1e9, bottom: -1e9 });
    // viewport
    if (r.left < -0.5 || r.top < -0.5 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5) out.viewport.push({ t, el: desc(el) });
    // clipping: any ancestor (up to the window) whose box does not contain the text rect
    for (let a = el; a && a !== document.body; a = a.parentElement) {
      const ar = a.getBoundingClientRect(); const acs = getComputedStyle(a);
      const clips = acs.overflow !== 'visible' || a.classList.contains('win');
      if (clips && (r.left < ar.left - 0.5 || r.right > ar.right + 0.5 || r.top < ar.top - 0.5 || r.bottom > ar.bottom + 0.5)) { out.clip.push({ t, el: desc(el), by: desc(a) }); break; }
    }
    // own box: text wider than its box (nowrap overflow)
    if (el.scrollWidth > el.clientWidth + 1 && cs.display !== 'inline') out.clip.push({ t, el: desc(el), by: 'self scrollWidth ' + el.scrollWidth + '>' + el.clientWidth });
    // contrast
    const fg = parse(cs.color); const bg = bgOf(el); const f = over(fg, bg);
    const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight) >= 700;
    const need = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
    const cr = ratio(f, bg); out.minC = Math.min(out.minC || 99, cr / need * 4.5); out.nText = (out.nText || 0) + 1;
    if (cr < need) out.contrast.push({ t, el: desc(el), ratio: +cr.toFixed(2), need, fg: cs.color });
    items.push({ t, el, r });
  }
  // text/text overlap (different elements)
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
    const a = items[i], b = items[j]; if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
    const ox = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), oy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (ox > 1.5 && oy > 3) out.overlap.push({ a: a.t, b: b.t });
  }
  // block overlap: siblings inside flex rows should not intersect (toolbar, notice, pager etc.)
  for (const p of document.querySelectorAll('.toolbar, .notice, .chead, .under, .status, .commandbar, .titlebar, .taskbar, .tabs')) {
    const kids = [...p.children].filter((k) => getComputedStyle(k).position !== 'absolute' && k.getBoundingClientRect().width > 0);
    for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
      const a = kids[i].getBoundingClientRect(), b = kids[j].getBoundingClientRect();
      if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5) out.overlap.push({ a: desc(kids[i]) + ' in ' + desc(p), b: desc(kids[j]) });
    }
    const pr = p.getBoundingClientRect();
    for (const k of kids) { const kr = k.getBoundingClientRect(); if (kr.right > pr.right + 0.5 || kr.left < pr.left - 0.5 || kr.bottom > pr.bottom + 0.5) out.clip.push({ t: desc(k), el: desc(k), by: 'child exceeds ' + desc(p) }); }
  }
  // columns vs canvas: every main region fits its parent
  for (const sel of ['.canvas', '.insp', '.sidebar', '.main', '.body', '.win']) { const e = document.querySelector(sel); if (!e) continue; if (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) out.clip.push({ t: sel, el: sel, by: 'scroll ' + e.scrollWidth + 'x' + e.scrollHeight + ' > ' + e.clientWidth + 'x' + e.clientHeight }); }

  // 2) SVG sheet checks (all geometry measured in the svg's own user units via client rects; text uses its ink box)
  const svg = document.querySelector('svg.sheet');
  if (svg) {
    const vb = svg.viewBox.baseVal; const sr = svg.getBoundingClientRect(); const k = sr.width / vb.width;
    const cv = document.createElement('canvas').getContext('2d');
    const box = (e) => {
      const r = e.getBoundingClientRect(); let b = { x: (r.left - sr.left) / k, y: (r.top - sr.top) / k, width: r.width / k, height: r.height / k };
      if (e.tagName.toLowerCase() === 'text') {
        const cs = getComputedStyle(e); cv.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; const m = cv.measureText(e.textContent);
        const rot = /rotate/.test(e.getAttribute('transform') || '');
        const top = m.fontBoundingBoxAscent - m.actualBoundingBoxAscent, bot = m.fontBoundingBoxDescent - m.actualBoundingBoxDescent;
        if (!rot) { b.y += top; b.height -= top + bot; } else { b.x += top; b.width -= top + bot; }
      }
      return b;
    };
    const edge = box(svg.querySelector('.sheet-edge'));
    const inVB = (b) => b.x >= -0.5 && b.y >= -0.5 && b.x + b.width <= vb.width + 0.5 && b.y + b.height <= vb.height + 0.5;
    svg.querySelectorAll('text,path,rect,circle').forEach((e) => { if (e.closest('defs,pattern')) return; const b = box(e); if (!inVB(b)) out.svg.push({ what: 'outside viewBox', el: desc(e), txt: e.textContent.slice(0, 12), box: [b.x, b.y, b.width, b.height].map((v) => +v.toFixed(1)) }); });
    const inside = (b, o, pad = 0) => b.x >= o.x - 0.5 + pad && b.y >= o.y - 0.5 + pad && b.x + b.width <= o.x + o.width + 0.5 - pad && b.y + b.height <= o.y + o.height + 0.5 - pad;
    const parts = [...svg.querySelectorAll('.part')].map((g) => ({ id: g.dataset.part, b: box(g.querySelector('.part-edge')) }));
    parts.forEach((p) => { if (!inside(p.b, edge)) out.svg.push({ what: 'part outside sheet', id: p.id }); });
    for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) { const a = parts[i].b, b = parts[j].b; if (Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > 0.3 && Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > 0.3) out.svg.push({ what: 'parts overlap', a: parts[i].id, b: parts[j].id }); }
    svg.querySelectorAll('.plabel,.pdim,.glyph').forEach((e) => {
      const b = box(e); const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
      const host = parts.find((p) => cx >= p.b.x && cx <= p.b.x + p.b.width && cy >= p.b.y && cy <= p.b.y + p.b.height);
      if (!host) { out.svg.push({ what: 'label centre not in any part', txt: e.textContent.slice(0, 12) || 'glyph' }); return; }
      if (!inside(b, host.b, 1)) out.svg.push({ what: 'label spills past part', id: host.id, txt: e.textContent.slice(0, 12) || 'glyph', box: [b.x, b.y, b.width, b.height].map((v) => +v.toFixed(1)), part: [host.b.x, host.b.y, host.b.width, host.b.height].map((v) => +v.toFixed(1)) });
    });
    const oc = box(svg.querySelector('.offcut-line')); const tg = box(svg.querySelector('.tag-box'));
    if (!inside(tg, oc)) out.svg.push({ what: 'offcut tag spills past offcut', tag: [tg.x, tg.y, tg.width, tg.height], offcut: [oc.x, oc.y, oc.width, oc.height] });
    svg.querySelectorAll('.tag text').forEach((e) => { const b = box(e); if (!inside(b, tg, 3)) out.svg.push({ what: 'tag text spills past tag', txt: e.textContent }); });
    // overlap between all text-ish things (labels, dims, cut numbers, tag, glyphs)
    const things = [...svg.querySelectorAll('text, .glyph')].map((e) => ({ t: (e.textContent || 'glyph').slice(0, 14), b: box(e), grp: e.closest('.cutno') ? 'cut' : '' }));
    for (let i = 0; i < things.length; i++) for (let j = i + 1; j < things.length; j++) {
      const a = things[i].b, b = things[j].b;
      const ox = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x), oy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
      if (ox > 0.5 && oy > 0.5) out.svg.push({ what: 'svg text overlap', a: things[i].t, b: things[j].t });
    }
    // cut numbers should not collide with part labels either (circle vs text)
    svg.querySelectorAll('.cutno circle').forEach((c) => { const cb = box(c); things.forEach((t) => { if (t.grp) return; const ox = Math.min(cb.x + cb.width, t.b.x + t.b.width) - Math.max(cb.x, t.b.x), oy = Math.min(cb.y + cb.height, t.b.y + t.b.height) - Math.max(cb.y, t.b.y); if (ox > 0.5 && oy > 0.5) out.svg.push({ what: 'cut number over label', n: c.nextElementSibling.textContent, label: t.t }); }); });
    svg.querySelectorAll('.dims .dimt').forEach((e) => { const b = box(e); const ix = Math.min(b.x + b.width, edge.x + edge.width) - Math.max(b.x, edge.x), iy = Math.min(b.y + b.height, edge.y + edge.height) - Math.max(b.y, edge.y); if (ix > 0 && iy > 0) out.svg.push({ what: 'dimension text over the sheet', txt: e.textContent }); });
    const hex = (h) => ({ r: parseInt(h.slice(1, 3), 16), g: parseInt(h.slice(3, 5), 16), b: parseInt(h.slice(5, 7), 16), a: 1 });
    const root = getComputedStyle(document.documentElement);
    const surf = { part: hex(root.getPropertyValue('--ply-part').trim()), paper: hex(root.getPropertyValue('--paper').trim()) };
    svg.querySelectorAll('text').forEach((e) => {
      const cs = getComputedStyle(e); const fg = parse(cs.fill); if (!fg) return;
      let bg; if (e.closest('.tag,.cutno')) bg = surf.paper; else if (e.closest('.dims')) bg = bgOf(svg.parentElement); else bg = surf.part;
      const cr = ratio(fg, bg); if (cr < 4.5) out.contrast.push({ t: e.textContent, el: 'svg text ' + desc(e), ratio: +cr.toFixed(2), need: 4.5, fg: cs.fill });
    });
    out.svgInfo = { viewBox: [vb.width, vb.height], scale: k, sheetEdge: [edge.x, edge.y, edge.width, edge.height].map((v) => +v.toFixed(1)), textThings: things.length, parts: parts.length };
  }
  // 3) icon-only controls: non-text UI contrast is checked at 3:1 for each .ic against its surface
  document.querySelectorAll('.ic').forEach((e) => {
    const cs = getComputedStyle(e); const fg = parse(cs.color); const bg = bgOf(e.parentElement); const f = over(fg, bg); const cr = ratio(f, bg);
    if (cr < 3) out.contrast.push({ t: 'icon', el: desc(e) + ' in ' + desc(e.parentElement), ratio: +cr.toFixed(2), need: 3, fg: cs.color });
  });
  return out;
})()`;

for (const f of files) {
  const dir = mkdtempSync(join(tmpdir(), 'audit-'));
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
  const fonts = await send('Runtime.evaluate', { expression: '[...document.fonts].map(f=>f.family+":"+f.status).join(", ")', returnByValue: true });
  const res = await send('Runtime.evaluate', { expression: PAGE_JS, returnByValue: true });
  if (res.exceptionDetails) { console.log(f, 'EXCEPTION', JSON.stringify(res.exceptionDetails).slice(0, 600)); }
  else {
    const o = res.result.value; let bad = 0;
    console.log(`\n== ${f} ==  fonts: ${fonts.result.value}`);
    console.log('html text nodes', o.nText, 'min contrast (normalised to 4.5 need)', o.minC && o.minC.toFixed(2)); if (o.svgInfo) console.log('svg', JSON.stringify(o.svgInfo));
    for (const k of ['clip', 'contrast', 'overlap', 'svg', 'viewport']) { console.log(`${k}: ${o[k].length}`); o[k].slice(0, 25).forEach((x) => console.log('  ', JSON.stringify(x))); bad += o[k].length; }
    console.log(bad ? `RESULT: ${bad} finding(s)` : 'RESULT: clean');
  }
  ws.close(); chrome.kill();
}
