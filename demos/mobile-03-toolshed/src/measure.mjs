// Layout audit without eyes: overflow, out-of-screen elements, text overlap, targets, contrast, fonts.
// usage: node demos/mobile-03-toolshed/src/measure.mjs <html> --w N --h N --target 44|48 [--sheet .sheet]
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const a = process.argv.slice(2); const inp = a[0];
const opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
const W = +opt('w'), H = +opt('h'), T = +opt('target', 44);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = mkdtempSync(join(tmpdir(), 'meas-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let port; for (let i = 0; i < 100 && !port; i++) { await sleep(100); const f = join(dir, 'DevToolsActivePort'); if (existsSync(f)) port = readFileSync(f, 'utf8').split('\n')[0]; }
const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const events = [];
ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else events.push(d); });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, d => d.error ? rej(new Error(d.error.message)) : res(d.result)); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: pathToFileURL(resolve(inp)).href });
for (let i = 0; i < 100 && !events.some(e => e.method === 'Page.loadEventFired'); i++) await sleep(100);
await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true }); await sleep(300);
const script = `(${function (T) {
  const res = { fonts: [], overflow: [], outside: [], overlap: [], small: [], contrast: [], clipped: [] };
  res.fonts = [...document.fonts].map(f => f.family + ' ' + f.weight + ' ' + f.status);
  const scr = document.querySelector('.screen').getBoundingClientRect();
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] }; };
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
  const blend = (top, bot) => ({ r: top.r * top.a + bot.r * (1 - top.a), g: top.g * top.a + bot.g * (1 - top.a), b: top.b * top.a + bot.b * (1 - top.a), a: 1 });
  const bgOf = el => { const stack = []; for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e); const c = parse(cs.backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a === 1) break; } } let base = { r: 255, g: 255, b: 255, a: 1 }; for (let i = stack.length - 1; i >= 0; i--) base = blend(stack[i], base); return base; };
  const name = e => (e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : '') + ':' + (e.textContent || '').trim().slice(0, 28));
  const all = [...document.querySelectorAll('.screen *')];
  const textEls = [];
  for (const e of all) {
    const cs = getComputedStyle(e); if (cs.display === 'none') continue;
    const direct = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    const r = e.getBoundingClientRect();
    if (e.scrollWidth > e.clientWidth + 1 && cs.overflow !== 'visible' && e.clientWidth > 0 && !e.closest('svg')) res.clipped.push('scrollW ' + name(e));
    if (direct) {
      textEls.push({ e, r });
      if (r.right > scr.right + .5 || r.left < scr.left - .5 || r.bottom > scr.bottom + .5 || r.top < scr.top - .5) res.outside.push(name(e) + ' ' + [r.left, r.top, r.right, r.bottom].map(Math.round));
      const par = e.parentElement.getBoundingClientRect();
      if (r.right > par.right + 1 && getComputedStyle(e.parentElement).display !== 'flex') res.overflow.push('exceeds parent ' + name(e));
      // contrast
      const fg = parse(cs.color); const bg = bgOf(e); const f = blend(fg, bg);
      const L1 = lum(f), L2 = lum(bg); const cr = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
      const px = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700; const large = px >= 24 || (px >= 18.66 && bold);
      const min = large ? 3 : 4.5; const dis = e.disabled || e.closest('[disabled]');
      if (cr < min && !dis) res.contrast.push(cr.toFixed(2) + ' ' + name(e) + ' ' + px + 'px');
      if (px < 11) res.small.push('text<11 ' + name(e));
    } else if (e.scrollHeight > e.clientHeight + 2 && cs.overflow === 'hidden' && !['screen', 'content', 'device', 'col-list', 'col-detail', 'col-panel', 'tlist', 'tdetail', 'tsupport', 'cols', 'tcols'].some(c => e.classList.contains(c))) res.clipped.push('scrollH ' + name(e));
  }
  // text-vs-text overlap
  for (let i = 0; i < textEls.length; i++) for (let j = i + 1; j < textEls.length; j++) {
    const a = textEls[i], b = textEls[j]; if (a.e.contains(b.e) || b.e.contains(a.e)) continue;
    const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (x > 2 && y > 3) res.overlap.push(name(a.e) + ' <> ' + name(b.e));
  }
  // targets
  for (const e of document.querySelectorAll('.screen button, .screen [role=button], .screen .chip, .screen .slot, .screen .side-item, .screen .ri, .screen .tab')) {
    const r = e.getBoundingClientRect(); if (r.width < T - .5 || r.height < T - .5) res.small.push('target ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' ' + name(e));
  }
  // children outside screen
  for (const e of all) { if (e.closest('svg') ) continue; const r = e.getBoundingClientRect(); if (!r.width) continue; if (e.classList.contains('hero')) continue; if (r.bottom > scr.bottom + 1 || r.right > scr.right + 1) { if (!e.closest('.statusbar') ) res.outside.push('box ' + name(e) + ' ' + [r.left - scr.left, r.top - scr.top, r.right - scr.left, r.bottom - scr.top].map(Math.round)); } }
  // key geometry
  const q = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left - scr.left), Math.round(r.top - scr.top), Math.round(r.right - scr.left), Math.round(r.bottom - scr.top)]; };
  res.geo = { sheet: q('.sheet'), bottombar: q('.bottombar'), legend: q('.content .legend'), slots: q('.slots'), cond: q('#cond'), terms: q('.surface-box'), strip: q('.strip'), hero: q('.hero'), sheetBtn: q('.sheet .btn'), ticket: q('.ticket'), rows: q('.rows'), tdetailLast: q('.tdetail .slots'), support: q('.tsupport .mbtn'), listLast: q('.arow:last-child') || q('.row:last-child'), detail: q('.col-detail .t-foot:last-child') };
  // silhouette bboxes inside viewbox
  res.sil = [...document.querySelectorAll('svg defs g')].map(g => { const b = g.getBBox(); return g.id + ' ' + [b.x, b.y, b.x + b.width, b.y + b.height].map(v => Math.round(v * 10) / 10); });
  return res;
}})(${T})`;
const r = await send('Runtime.evaluate', { expression: script, returnByValue: true });
console.log(JSON.stringify(r.result.value ?? r, null, 1));
ws.close(); chrome.kill();
