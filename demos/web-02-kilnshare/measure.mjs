#!/usr/bin/env node
// DOM measurement over CDP (no Playwright). usage: node demos/web-02-kilnshare/measure.mjs [w] [h]
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const W = +(process.argv[2] || 1440), H = +(process.argv[3] || 900);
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
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, (d) => (d.error ? rej(new Error(d.error.message)) : res(d.result))); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 700 });
await send('Page.navigate', { url: pathToFileURL(resolve(here, 'index.html')).href });
for (let i = 0; i < 100 && !events.some((e) => e.method === 'Page.loadEventFired'); i++) await sleep(100);
await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
await sleep(300);
const fn = `(() => {
  const out = {};
  const de = document.documentElement;
  out.viewport = [innerWidth, innerHeight];
  out.docScroll = [de.scrollWidth, de.scrollHeight];
  out.hOverflow = de.scrollWidth > innerWidth;
  // elements wider than viewport
  out.wide = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 && r.width > 0 && !e.closest('.nav') && !e.closest('svg'); }).slice(0,8).map(e => e.className + ' ' + Math.round(e.getBoundingClientRect().right));
  // clipped text: scrollWidth > clientWidth for non-scroll boxes
  out.clipped = [...document.querySelectorAll('body *')].filter(e => { const cs = getComputedStyle(e); return e.clientWidth > 0 && !e.closest('svg') && e.scrollWidth > e.clientWidth + 1 && !['auto','scroll'].includes(cs.overflowX) && cs.display !== 'inline'; }).slice(0,10).map(e => (e.className||e.tagName) + ' sw' + e.scrollWidth + ' cw' + e.clientWidth);
  // bottom clipping of panels at the viewport edge
  out.panels = [...document.querySelectorAll('.panel, .tab, .top')].map(e => { const r = e.getBoundingClientRect(); return [ (e.getAttribute('aria-labelledby')||e.className).slice(0,18), Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; });
  out.vOverflowInside = [...document.querySelectorAll('.panel, .tab, .block')].filter(e => e.scrollHeight > e.clientHeight + 1).map(e => (e.getAttribute('aria-labelledby')||e.className) + ' sh' + e.scrollHeight + ' ch' + e.clientHeight);
  // svg text inside viewBox
  out.svgText = [];
  document.querySelectorAll('svg').forEach(svg => { const vb = svg.viewBox.baseVal; if (!vb || !vb.width) return; svg.querySelectorAll('text').forEach(t => { if (t.closest('[hidden]')) return; const b = t.getBBox(); if (b.x < -0.5 || b.y < -0.5 || b.x + b.width > vb.width + 0.5 || b.y + b.height > vb.height + 0.5) out.svgText.push((svg.getAttribute('class')) + ': ' + t.textContent.slice(0,30) + ' ' + [b.x,b.y,b.width,b.height].map(Math.round)); }); });
  // small text and targets
  const small = new Set();
  document.querySelectorAll('body *').forEach(e => { if (e.closest('svg')) return; const hasText = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (!hasText) return; const r = e.getBoundingClientRect(); if (!r.width) return; const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 13) small.add(e.className + ' ' + fs); });
  out.smallText = [...small];
  const svgSmall = new Set(); document.querySelectorAll('svg text').forEach(t => { const fs = parseFloat(getComputedStyle(t).fontSize); const sc = t.ownerSVGElement.getBoundingClientRect().width / t.ownerSVGElement.viewBox.baseVal.width; svgSmall.add(Math.round(fs*sc*10)/10); }); out.svgFontPx = [...svgSmall].sort((a,b)=>a-b);
  out.smallTargets = [...document.querySelectorAll('button, a, input, [role=button]:not(svg *)')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.width < 24 || r.height < 24); }).map(e => (e.className||e.tagName) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height));
  // contrast
  const parse = (c) => { const m = c.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(',').map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] }; };
  const lum = (c) => { const f = (v) => { v/=255; return v <= .03928 ? v/12.92 : Math.pow((v+.055)/1.055, 2.4); }; return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b); };
  const bgOf = (e) => { while (e) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c.a > .9) return c; e = e.parentElement; } return {r:255,g:255,b:255,a:1}; };
  const lows = []; const seen = new Set();
  document.querySelectorAll('body *').forEach(e => { if (e.closest('svg')) return; const hasText = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (!hasText || !e.getBoundingClientRect().width) return; const cs = getComputedStyle(e); const fg = parse(cs.color), bg = bgOf(e); if (!fg) return; const L1 = lum(fg), L2 = lum(bg); const cr = (Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05); const fs = parseFloat(cs.fontSize); const big = fs >= 24 || (fs >= 18.66 && +cs.fontWeight >= 700); const need = big ? 3 : 4.5; if (cr < need) { const k = e.className + cr.toFixed(2); if (!seen.has(k)) { seen.add(k); lows.push((e.className||e.tagName) + ' ' + cr.toFixed(2) + ' ' + e.textContent.trim().slice(0,24)); } } });
  out.lowContrast = lows;
  // svg text contrast (fill vs known backgrounds)
  const svgc = []; document.querySelectorAll('svg text').forEach(t => { const fill = parse(getComputedStyle(t).fill); if (!fill) return; const k = t.getAttribute('class') + getComputedStyle(t).fill; if (svgc.some(x => x.k === k)) return; svgc.push({ k, cls: t.getAttribute('class'), fill: getComputedStyle(t).fill, txt: t.textContent.slice(0,16) }); }); out.svgFills = svgc.map(x => x.cls + ' ' + x.fill + ' "' + x.txt + '"');
  // tracker + inspector bottoms
  const q = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; };
  out.inspector = q('.inspector'); out.tracker = q('.tracker-list'); out.trackerContent = (() => { const e = document.querySelector('.tracker-list'); return [e.scrollHeight, e.clientHeight]; })();
  out.inspBtn = q('#reserve-btn'); out.main = q('.main');
  out.inspectorContent = (() => { const e = document.querySelector('.inspector'); return [e.scrollHeight, e.clientHeight]; })();
  // tabular numerals check
  const span = (t) => { const s = document.createElement('span'); s.style.cssText = 'position:absolute;visibility:hidden;font:14px "Hanken Grotesk";font-variant-numeric:tabular-nums'; s.textContent = t; document.body.appendChild(s); const w = s.getBoundingClientRect().width; s.remove(); return w; };
  out.tabular = [span('1111'), span('0000')];
  out.fonts = [...document.fonts].map(f => f.family + ' ' + f.status);
  return out; })()`;
const r = await send('Runtime.evaluate', { expression: fn, returnByValue: true });
if (r.exceptionDetails) console.log(JSON.stringify(r.exceptionDetails, null, 1));
console.log(JSON.stringify(r.result.value, null, 1));
ws.close(); chrome.kill();
