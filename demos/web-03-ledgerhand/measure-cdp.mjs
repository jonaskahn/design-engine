#!/usr/bin/env node
// Measure the Ledgerhand render over CDP (no Playwright). usage: node measure-cdp.mjs [w1,w2,...] [h]
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const widths = (process.argv[2] || '1440,1024,390').split(',').map(Number);
const H = +(process.argv[3] || 900);
const file = join(dirname(fileURLToPath(import.meta.url)), 'index.html');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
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

const probe = () => {
  const out = { overflow: [], small: [], leading: [], targets: [], contrast: [], clipped: [], gaps: {}, scrollW: document.documentElement.scrollWidth, innerW: innerWidth };
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] }; };
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
  const bgOf = el => { let e = el; let base = { r: 247, g: 250, b: 244 }; const stack = []; while (e) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a >= 1) break; } e = e.parentElement; } let b = stack.length && stack[stack.length - 1].a >= 1 ? stack.pop() : { r: 255, g: 255, b: 255, a: 1 }; while (stack.length) { const c = stack.pop(); b = { r: c.r * c.a + b.r * (1 - c.a), g: c.g * c.a + b.g * (1 - c.a), b: c.b * c.a + b.b * (1 - c.a), a: 1 }; } return b; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const n = walker.currentNode; if (!n.textContent.trim()) continue; const el = n.parentElement; if (seen.has(el)) continue; seen.add(el);
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect(); if (r.width < 2 && r.height < 2) continue; // sr-only
    const fs = parseFloat(cs.fontSize), lh = cs.lineHeight === 'normal' ? fs * 1.2 : parseFloat(cs.lineHeight);
    const t = n.textContent.trim().slice(0, 36);
    if (fs < 14) out.small.push([t, fs]);
    const inRun = ['P', 'LI'].includes(el.tagName) || el.closest('p,.msg');
    if (inRun && lh / fs < 1.45) out.leading.push([t, fs, lh]);
    const fg = parse(cs.color), bg = bgOf(el); const cr = ratio(fg, bg);
    const large = fs >= 24 || (fs >= 18.66 && +cs.fontWeight >= 700);
    if (cr < (large ? 3 : 4.5)) out.contrast.push([t, cr.toFixed(2)]);
    if (el.scrollWidth > el.clientWidth + 1 && cs.overflow !== 'visible' && cs.display !== 'inline') out.clipped.push([t, el.scrollWidth, el.clientWidth]);
  }
  for (const el of document.querySelectorAll('a,button,textarea,[role=tab]')) {
    const r = el.getBoundingClientRect(); if (r.width < 2) continue; const cs = getComputedStyle(el);
    const inline = cs.display === 'inline'; if (el.classList.contains('skip')) continue;
    if (inline) continue;
    let w = r.width, h = r.height; const a = getComputedStyle(el, '::after'); if (a.content !== 'none' && a.position === 'absolute') { w = Math.max(w, parseFloat(a.width)); h = Math.max(h, parseFloat(a.height)); }
    out.targets.push([(el.getAttribute('aria-label') || el.textContent.trim()).slice(0, 28), Math.round(w), Math.round(h)]);
  }
  out.targets = out.targets.filter(t => t[1] < 44 || t[2] < 44);
  // elements poking out of their scroll parent horizontally (page-level)
  for (const el of document.querySelectorAll('body *')) { const r = el.getBoundingClientRect(); if (r.width && r.right > innerWidth + 1 && !el.closest('.wrap,.pg-wrap,.tabs,.sr,.skip')) out.overflow.push([el.className || el.tagName, Math.round(r.right)]); }
  // gaps: in-group vs between-group
  const kids = e => [...e.children].filter(c => getComputedStyle(c).position !== 'absolute');
  const gap = (a, b) => Math.round(b.getBoundingClientRect().top - a.getBoundingClientRect().bottom);
  const st = document.querySelector('.stream');
  if (st) { const ex = kids(st); out.gaps.betweenExchanges = ex.length > 1 ? gap(ex[0], ex[1]) : null; const inner = kids(ex[0]); out.gaps.inExchange = gap(inner[0], inner[1]); out.gaps.threadToUnsure = gap(inner[1], inner[2]); }
  const cv = document.querySelector('.canvas'); if (cv) { const k = kids(cv); out.gaps.sheetToPages = gap(k[0], k[1]); out.canvasScroll = [cv.scrollHeight, cv.clientHeight]; out.streamScroll = [st.scrollHeight, st.clientHeight]; }
  const ws = document.querySelector('.thread'); out.threadW = Math.round(ws.getBoundingClientRect().width); out.canvasW = Math.round(cv.getBoundingClientRect().width);
  const tb = document.querySelector('.sheet .wrap'); out.sheetWrap = [tb.scrollWidth, tb.clientWidth];
  out.pgWrap = [...document.querySelectorAll('.pg-wrap')].map(w => [w.scrollWidth, w.clientWidth]);
  // composer + citation sizes
  const sizes = s => [...document.querySelectorAll(s)].map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; });
  out.f = sizes('.f').reduce((m, [w, h]) => [Math.min(m[0], w), Math.min(m[1], h)], [999, 999]);
  out.composer = sizes('.composer'); out.send = sizes('.composer .primary'); out.stopBtn = sizes('.stop');
  const ta = document.querySelector('.composer textarea'); out.ta = [ta.scrollHeight, ta.clientHeight];
  out.bodyFont = getComputedStyle(document.body).fontFamily.slice(0, 20);
  out.figFeat = getComputedStyle(document.querySelector('td.n .m')).fontFamily.slice(0, 20);
  out.fontsLoaded = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family);
  // overlap check: every .n cell numeral vs its .tm marker
  out.tmOverlap = [...document.querySelectorAll('.tm')].map(t => { const m = t.parentElement.querySelector('.m').getBoundingClientRect(), r = t.getBoundingClientRect(); return Math.round(r.left - m.right); });
  // col alignment of money digits: right edges per column
  out.moneyRight = [...document.querySelectorAll('.ws tbody tr')].map(tr => [...tr.querySelectorAll('td.n .m')].map(m => Math.round(m.getBoundingClientRect().right)));
  return out;
};

for (const W of widths) {
  const mobile = W < 600;
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: mobile ? 844 : H, deviceScaleFactor: 1, mobile });
  events.length = 0;
  await send('Page.navigate', { url: pathToFileURL(resolve(file)).href });
  for (let i = 0; i < 100 && !events.some(e => e.method === 'Page.loadEventFired'); i++) await sleep(100);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
  await sleep(300);
  const r = await send('Runtime.evaluate', { expression: `(${probe.toString()})()`, returnByValue: true });
  console.log(`\n=== ${W}px ===`); console.log(JSON.stringify(r.result.value, null, 0).replace(/\],\"/g, '],\n  "'));
}
ws.close(); chrome.kill();
