// Layout and comfort audit for the four Toolshed renders, by DOM measurement (no image viewing).
// usage: node demos/mobile-03-toolshed/src/audit.mjs <ios|android|ipados|android-tablet|all> [--json out.json] [--measures measures.json]
// Checks: text outside screen, clipping, text overlap, contrast, touch targets, computed padding on boxed elements
// (zero and lopsided), text size and leading, free space at the bottom of each column, spacing values off the scale.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const VARIANTS = {
  ios: { file: 'ios.html', w: 520, h: 1000, target: 44, floor: 11 },
  android: { file: 'android.html', w: 530, h: 1040, target: 48, floor: 11 },
  ipados: { file: 'ipados.html', w: 1330, h: 970, target: 44, floor: 11 },
  'android-tablet': { file: 'android-tablet.html', w: 1420, h: 940, target: 48, floor: 11 },
};
const a = process.argv.slice(2);
const opt = (k) => { const i = a.indexOf('--' + k); return i < 0 ? null : a[i + 1]; };
const which = a[0] && !a[0].startsWith('--') ? a[0] : 'all';
const names = which === 'all' ? Object.keys(VARIANTS) : [which];

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = mkdtempSync(join(tmpdir(), 'audit-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let port; for (let i = 0; i < 100 && !port; i++) { await sleep(100); const f = join(dir, 'DevToolsActivePort'); if (existsSync(f)) port = readFileSync(f, 'utf8').split('\n')[0]; }
const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const events = [];
ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else events.push(d); });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, (d) => d.error ? rej(new Error(method + ': ' + d.error.message)) : res(d.result)); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable'); await send('Runtime.enable');

const inPage = `(${function (T, FLOOR, SCALE) {
  const res = { outside: [], clipped: [], overlap: [], contrast: [], targets: [], pads: [], text: {}, free: [], offscale: [], counts: {} };
  const scr = document.querySelector('.screen').getBoundingClientRect();
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] }; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
  const blend = (t, b) => ({ r: t.r * t.a + b.r * (1 - t.a), g: t.g * t.a + b.g * (1 - t.a), b: t.b * t.a + b.b * (1 - t.a), a: 1 });
  const bgOf = (el) => { const st = []; for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c.a > 0) { st.push(c); if (c.a === 1) break; } } let base = { r: 255, g: 255, b: 255, a: 1 }; for (let i = st.length - 1; i >= 0; i--) base = blend(st[i], base); return base; };
  const nm = (e) => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).join('.') : '') + ':' + (e.textContent || '').trim().slice(0, 24);
  const cls = (e) => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).join('.') : '');
  const all = [...document.querySelectorAll('.screen *')].filter((e) => !e.closest('svg') || e.tagName === 'svg');
  const textEls = [];
  const sizes = {}; const lead = [];
  for (const e of all) {
    if (e.tagName === 'svg') continue;
    const cs = getComputedStyle(e); if (cs.display === 'none') continue;
    const direct = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    const r = e.getBoundingClientRect();
    if (e.scrollWidth > e.clientWidth + 1 && cs.overflow !== 'visible' && e.clientWidth > 0) res.clipped.push('scrollW ' + nm(e));
    if (direct) {
      if (e.classList.contains('sr')) continue;
      textEls.push({ e, r });
      if (r.right > scr.right + .5 || r.left < scr.left - .5 || r.bottom > scr.bottom + .5 || r.top < scr.top - .5) res.outside.push(nm(e) + ' ' + [r.left - scr.left, r.top - scr.top, r.right - scr.left, r.bottom - scr.top].map(Math.round));
      const fg = parse(cs.color), bg = bgOf(e), f = blend(fg, bg);
      const L1 = lum(f), L2 = lum(bg); const cr = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
      const px = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700; const large = px >= 24 || (px >= 18.66 && bold);
      if (cr < (large ? 3 : 4.5) && !e.closest('[disabled]')) res.contrast.push(cr.toFixed(2) + ' ' + nm(e) + ' ' + px + 'px');
      const lh = parseFloat(cs.lineHeight); const key = px + '/' + (isNaN(lh) ? 'n' : Math.round(lh));
      sizes[key] = (sizes[key] || 0) + 1;
      if (px < FLOOR) res.text.under = (res.text.under || []).concat(nm(e) + ' ' + px);
      if (!isNaN(lh) && lh / px < 1.2) res.text.tight = (res.text.tight || []).concat(nm(e) + ' ' + (lh / px).toFixed(2));
    }
  }
  res.text.sizes = sizes;
  for (let i = 0; i < textEls.length; i++) for (let j = i + 1; j < textEls.length; j++) {
    const p = textEls[i], q = textEls[j]; if (p.e.contains(q.e) || q.e.contains(p.e)) continue;
    const x = Math.min(p.r.right, q.r.right) - Math.max(p.r.left, q.r.left), y = Math.min(p.r.bottom, q.r.bottom) - Math.max(p.r.top, q.r.top);
    if (x > 2 && y > 3) res.overlap.push(nm(p.e) + ' <> ' + nm(q.e));
  }
  // targets
  for (const e of document.querySelectorAll('.screen button, .screen [role=button], .screen .chip, .screen .slot, .screen .side-item, .screen .ri, .screen .tab, .screen .tabbar a')) {
    const r = e.getBoundingClientRect(); if (r.width < T - .5 || r.height < T - .5) res.targets.push(Math.round(r.width) + 'x' + Math.round(r.height) + ' ' + nm(e));
  }
  // padding of boxed elements: distance from border box to content box edges, measured, plus computed padding
  const seen = {};
  for (const e of all) {
    if (e.tagName === 'svg') continue;
    const cs = getComputedStyle(e); const bg = parse(cs.backgroundColor);
    const boxed = (bg && bg.a > .3) || parseFloat(cs.borderTopWidth) > 0;
    if (!boxed) continue;
    if (!(e.textContent || '').trim()) continue;
    if (e.classList.contains('screen') || e.classList.contains('device') || e.classList.contains('stage')) continue;
    const r = e.getBoundingClientRect(); if (r.width < 24 || r.height < 20) continue;
    // content extent: union of descendant text/svg boxes
    let L = 1e9, Tt = 1e9, R = -1e9, B = -1e9;
    const walker = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode());) { if (!n.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(n); for (const q of rg.getClientRects()) { L = Math.min(L, q.left); Tt = Math.min(Tt, q.top); R = Math.max(R, q.right); B = Math.max(B, q.bottom); } }
    for (const s of e.querySelectorAll('svg')) { const q = s.getBoundingClientRect(); if (q.width) { L = Math.min(L, q.left); Tt = Math.min(Tt, q.top); R = Math.max(R, q.right); B = Math.max(B, q.bottom); } }
    if (L > R) continue;
    const gap = [Tt - r.top, R < 1e9 ? r.right - R : 0, r.bottom - B, L - r.left].map((v) => Math.round(v));
    const pad = [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map((v) => Math.round(parseFloat(v)));
    const k = cls(e) + ' ' + gap.join(',') + ' ' + pad.join(',');
    if (seen[k]) { seen[k]++; continue; } seen[k] = 1;
    res.pads.push({ el: cls(e), gap, pad, h: Math.round(r.height), w: Math.round(r.width), n: 1, k });
  }
  for (const p of res.pads) p.n = seen[p.k];
  res.pads.forEach((p) => delete p.k);
  // free space at the bottom of each column and content/clip checks
  for (const sel of ['.content', '.col-list', '.col-detail', '.col-panel', '.tlist', '.tdetail', '.tsupport', '.sidebar .side-list', '.rail']) {
    const c = document.querySelector('.screen ' + sel) || document.querySelector(sel); if (!c) continue;
    const cr = c.getBoundingClientRect();
    let bottom = -1e9, over = 0;
    for (const e of c.querySelectorAll('*')) { if (e.closest('svg') && e.tagName !== 'svg') continue; const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue; if (e.closest('.sheet,.bottombar,.tabbar,.dim,.gesture,.home-ind')) continue; if (r.bottom > bottom && r.bottom <= cr.bottom + 400) bottom = r.bottom; if (r.bottom > cr.bottom + 1 && e.closest(sel) === c && !e.classList.contains('hero')) over++; }
    res.free.push({ col: sel, h: Math.round(cr.height), contentBottom: Math.round(bottom - cr.top), free: Math.round(cr.bottom - bottom), cutOff: over });
  }
  // off-scale spacing: compute gap/padding/margin values on every element and report values not on the scale
  const scale = new Set(SCALE); const offs = {};
  for (const e of all) {
    if (e.tagName === 'svg') continue;
    const cs = getComputedStyle(e);
    for (const p of ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight', 'rowGap', 'columnGap']) {
      const v = parseFloat(cs[p]); if (!v || isNaN(v)) continue;
      if (!scale.has(Math.round(v * 2) / 2)) { const k = p.replace(/Top|Right|Bottom|Left/, '') + ' ' + v; (offs[k] = offs[k] || new Set()).add(cls(e)); }
    }
  }
  res.offscale = Object.entries(offs).map(([k, v]) => k + ' x' + v.size + ' e.g. ' + [...v].slice(0, 3).join(' | '));
  res.counts.textNodes = textEls.length;
  res.counts.targets = document.querySelectorAll('.screen button, .screen [role=button], .screen .chip, .screen .slot').length;
  return res;
}})(%T%, %FLOOR%, %SCALE%)`;


// ---- rendered comfort measures for slop-scan --measures (comfort.md section 3) ----
const measureScript = `(${function () {
  const items = []; const px = (v) => Math.round(parseFloat(v) * 100) / 100;
  const nm = (e) => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).join('.') : '');
  const pad = (e) => { const c = getComputedStyle(e); return [px(c.paddingTop), px(c.paddingRight), px(c.paddingBottom), px(c.paddingLeft)]; };
  const KIND = [['.surface-box,.panel-box,.shed-card,.sheet,.ticket .tk-rows,.ticket .tk-body,.ticket .tag-head', 'card'], ['.kv', 'cell'], ['.chip-body,.keytag,.swatch', 'chip'], ['.btn,.mbtn,.slot,.notice,.banner,.searchf,.sbar,.tab,.side-item,.day', 'control']];
  for (const [sel, kind] of KIND) for (const e of document.querySelectorAll('.screen ' + sel)) {
    if (kind === 'chip' && e.classList.contains('swatch')) continue;
    const c = getComputedStyle(e); const fixedHeight = kind === 'control' && (c.height !== 'auto');
    items.push({ kind, el: nm(e), padding: pad(e), fixedHeight });
  }
  // groups: a .blocks column. within = the largest in-block gap, between = the gap between blocks
  for (const b of document.querySelectorAll('.screen .blocks')) {
    const between = px(getComputedStyle(b).rowGap);
    const within = Math.max(...[...b.querySelectorAll('.block:not(.tight)')].map((x) => px(getComputedStyle(x).rowGap)), 0);
    if (within) items.push({ kind: 'group', el: nm(b), between, within });
  }
  // text: every element with direct text, once per distinct size, flagged body when it is running text (p, or 14 px and up with a sentence)
  const seen = new Set();
  for (const e of document.querySelectorAll('.screen *')) {
    if (e.closest('svg') || e.classList.contains('sr')) continue;
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 12)) continue;
    const c = getComputedStyle(e); const fs = px(c.fontSize); const lh = px(c.lineHeight);
    const k = fs + '/' + lh + '/' + e.tagName; if (seen.has(k)) continue; seen.add(k);
    const stencil = /Big Shoulders/.test(c.fontFamily);
    items.push({ kind: 'text', el: nm(e), fontSize: fs, lineHeight: lh, body: e.tagName === 'P' && !stencil, color: c.color });
  }
  return items;
}})()`;

const report = {}; const measures = [];
for (const n of names) {
  const v = VARIANTS[n];
  await send('Emulation.setDeviceMetricsOverride', { width: v.w, height: v.h, deviceScaleFactor: 1, mobile: false });
  events.length = 0;
  await send('Page.navigate', { url: pathToFileURL(join(root, v.file)).href });
  for (let i = 0; i < 100 && !events.some((e) => e.method === 'Page.loadEventFired'); i++) await sleep(100);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true }); await sleep(250);
  const scale = [0, 1, 2, 4, 8, 12, 16, 20, 24, 32, 48, 64];
  const r = await send('Runtime.evaluate', { expression: inPage.replace('%T%', v.target).replace('%FLOOR%', v.floor).replace('%SCALE%', JSON.stringify(scale)), returnByValue: true });
  if (r.exceptionDetails) { console.error(n, JSON.stringify(r.exceptionDetails).slice(0, 600)); continue; }
  report[n] = r.result.value;
  const m = await send('Runtime.evaluate', { expression: measureScript, returnByValue: true });
  if (m.exceptionDetails) console.error(n, JSON.stringify(m.exceptionDetails).slice(0, 400)); else for (const it of m.result.value) measures.push({ where: v.file, ...it });
}
ws.close(); chrome.kill();
if (opt('measures')) writeFileSync(opt('measures'), JSON.stringify({ items: measures }, null, 1));
if (opt('json')) writeFileSync(opt('json'), JSON.stringify(report, null, 1));
for (const [n, r] of Object.entries(report)) {
  console.log(`\n== ${n}`);
  for (const k of ['outside', 'clipped', 'overlap', 'contrast', 'targets']) console.log(`${k}: ${r[k].length}${r[k].length ? '\n   ' + r[k].slice(0, 12).join('\n   ') : ''}`);
  console.log('text sizes (px/leading: count):', JSON.stringify(r.text.sizes));
  if (r.text.under) console.log('under floor:', r.text.under.join(' | '));
  if (r.text.tight) console.log('tight leading (<1.2):', r.text.tight.slice(0, 8).join(' | '));
  console.log('free space:', r.free.map((f) => `${f.col} h${f.h} content→${f.contentBottom} free ${f.free}${f.cutOff ? ' CUT ' + f.cutOff : ''}`).join(' · '));
  console.log('counts:', JSON.stringify(r.counts));
  const bad = r.pads.filter((p) => Math.min(...p.gap) < 4 || Math.min(...p.gap) * 2 < Math.max(p.gap[0], p.gap[2]) || Math.min(...p.pad) === 0 && Math.min(...p.gap) < 6);
  console.log(`boxed elements: ${r.pads.length}; zero/tight/lopsided: ${bad.length}`);
  for (const p of bad.slice(0, 40)) console.log(`   ${p.el} ${p.w}x${p.h} x${p.n} gap(t,r,b,l)=${p.gap.join(',')} pad=${p.pad.join(',')}`);
  console.log('off-scale spacing:' + (r.offscale.length ? '\n   ' + r.offscale.slice(0, 30).join('\n   ') : ' none'));
}
