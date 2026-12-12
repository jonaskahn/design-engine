#!/usr/bin/env node
// Etude rendered measures over CDP (Playwright is not installed here). Zero dependencies, Node 22+.
// usage: node demos/desktop-02-etude/measure-etude.mjs <macos|windows> [--json measures.json]
// Prints: overflow / clipping, targets under 24px, off-scale spacing values, free (empty) space inside
// panels, text floors, and writes the measures file `slop-scan.mjs --measures` reads.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const a = process.argv.slice(2);
const which = a[0] || 'macos';
const jsonOut = a.includes('--json') ? a[a.indexOf('--json') + 1] : null;
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = mkdtempSync(join(tmpdir(), 'meas-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let port; for (let i = 0; i < 100 && !port; i++) { await sleep(100); const f = join(dir, 'DevToolsActivePort'); if (existsSync(f)) port = readFileSync(f, 'utf8').split('\n')[0]; }
const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const events = [];
ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else events.push(d); });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, d => d.error ? rej(new Error(method + ': ' + d.error.message)) : res(d.result)); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: pathToFileURL(resolve(here, which + '.html')).href });
for (let i = 0; i < 100 && !events.some(e => e.method === 'Page.loadEventFired'); i++) await sleep(100);
await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
await sleep(300);

const fn = `(() => {
  const px = v => parseFloat(v) || 0;
  const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const label = el => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '');
  const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (c && !/rgba\\(0, 0, 0, 0\\)|transparent/.test(c)) return c; } return 'rgb(0,0,0)'; };
  const box = cs => cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || ['Top','Right','Bottom','Left'].some(s => px(cs['border'+s+'Width']) > 0);
  const pad = cs => ['Top','Right','Bottom','Left'].map(s => px(cs['padding'+s]));
  const items = [], report = { overflow: [], smallTargets: [], offScale: {}, minText: 99, minTextEl: '', panels: [] };
  const SCALE = new Set([0,1,2,4,8,12,16,24,32,48]);
  const all = [...document.body.querySelectorAll('*')].filter(vis);
  for (const el of all) {
    const cs = getComputedStyle(el); const lab = label(el);
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue;
    if (el.scrollWidth > el.clientWidth + 1 && cs.overflow !== 'visible' && !el.classList.contains('window')) report.overflow.push(lab + ' w ' + el.scrollWidth + '>' + el.clientWidth);
    if (el.scrollHeight > el.clientHeight + 1 && /hidden|clip/.test(cs.overflowY) && cs.display !== '-webkit-box') report.overflow.push(lab + ' h ' + el.scrollHeight + '>' + el.clientHeight);
    if (cs.display === '-webkit-box' && el.scrollHeight > el.clientHeight + 1) report.overflow.push(lab + ' CLAMPED ' + el.scrollHeight + '>' + el.clientHeight + ' : ' + el.textContent.trim().slice(0, 40));
    if (el.matches('button, .input, .tsearch, .asb, .pop, .combo')) { const r = el.getBoundingClientRect(); if (r.width < 24 || r.height < 24) report.smallTargets.push(lab + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); }
    for (const p of ['paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft','rowGap','columnGap']) {
      const v = px(cs[p]); if (v && !SCALE.has(v) && !(p.startsWith('margin') && cs[p] === 'auto')) { (report.offScale[v] ||= new Set()).add(lab + ':' + p); }
    }
    // text floors on elements owning direct text
    const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (own) { const fs = px(cs.fontSize); if (fs < report.minText) { report.minText = fs; report.minTextEl = lab; } }
  }
  for (const el of document.querySelectorAll('svg text')) { const fs = px(getComputedStyle(el).fontSize); const attr = px(el.getAttribute('font-size')); const svg = el.ownerSVGElement; const vb = svg.viewBox.baseVal; const k = vb && vb.width ? svg.getBoundingClientRect().width / vb.width : 1; const eff = (attr || fs) * k; if (eff < report.minText) { report.minText = eff; report.minTextEl = 'svg text ' + el.textContent.slice(0, 12); } }
  for (const el of document.querySelectorAll('button, input:not([type=hidden]), select, textarea, td, th, [class*=card], [class*=panel], dialog, [class*=chip], [class*=badge], [class*=tag], [class*=pill]')) {
    if (!vis(el)) continue; const cs = getComputedStyle(el), cls = String(el.className || '');
    const kind = /chip|badge|tag|pill/i.test(cls) ? 'chip' : /^(button|input|select|textarea)$/i.test(el.tagName) ? 'control' : /^(td|th)$/i.test(el.tagName) ? 'cell' : 'card';
    if ((kind === 'card' || kind === 'chip') && !box(cs)) continue;
    items.push({ kind, el: label(el), where: location.pathname.split('/').pop(), padding: pad(cs), fixedHeight: kind === 'control' && cs.height !== 'auto' });
  }
  for (const el of document.querySelectorAll('p, li, td, dd, blockquote, label, .nt, .detail p, .done, .rung, .tm-goal, .pv-sub, .tm-week, .cap, .sum')) {
    if (!vis(el) || (el.textContent || '').trim().length < 20) continue;
    const cs = getComputedStyle(el); const fs = px(cs.fontSize), lh = cs.lineHeight === 'normal' ? fs * 1.2 : px(cs.lineHeight);
    items.push({ kind: 'text', el: label(el), where: location.pathname.split('/').pop(), fontSize: fs, lineHeight: lh, body: !el.matches('label, .rung, .tm-goal, .pv-sub, .tm-week, .cap, .sum'), color: cs.color, background: bgOf(el) });
  }
  const median = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  const rowish = els => els.length > 1 && els.every((e, i) => i === 0 || (e.getBoundingClientRect().left >= els[i-1].getBoundingClientRect().right - 1 && e.getBoundingClientRect().top < els[i-1].getBoundingClientRect().bottom));
  const gaps = els => rowish(els) ? els.slice(1).map((e, i) => Math.max(0, e.getBoundingClientRect().left - els[i].getBoundingClientRect().right)) : els.slice(1).map((e, i) => Math.max(0, e.getBoundingClientRect().top - els[i].getBoundingClientRect().bottom));
  for (const c of document.querySelectorAll('form, fieldset, section, main, [role=group]')) {
    const groups = [...c.children].filter(g => vis(g) && g.children.length >= 2);
    if (groups.length < 2) continue;
    // a list of identical grid rows (table) is one group of rows, not groups of groups: skip
    if (groups.every(g => g.className === groups[0].className || /\\b(row|thead|pl|tg)\\b/.test(g.className)) && getComputedStyle(groups[1]).display === 'grid') continue;
    const within = median(groups.flatMap(g => gaps([...g.children].filter(vis))));
    const between = median(gaps(groups));
    if (within > 0) items.push({ kind: 'group', el: label(c), where: location.pathname.split('/').pop(), within, between });
  }
  // free space: bottom of last child vs bottom of panel content box
  for (const sel of ['.window', '.body', '.content', '.left', '.right', '.sessions', '.detail', '.band', '.popover', '.flyout', '.metro', '.qlog']) {
    const p = document.querySelector(sel); if (!p) continue; const r = p.getBoundingClientRect(); const cs = getComputedStyle(p);
    const kids = [...p.children].filter(vis); if (!kids.length) continue;
    const last = Math.max(...kids.map(k => k.getBoundingClientRect().bottom));
    const right = Math.max(...kids.map(k => k.getBoundingClientRect().right));
    report.panels.push(sel + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' freeBottom=' + Math.round(r.bottom - px(cs.paddingBottom) - px(cs.borderBottomWidth) - last) + ' freeRight=' + Math.round(r.right - px(cs.paddingRight) - px(cs.borderRightWidth) - right));
  }
  const win = document.querySelector('.window').getBoundingClientRect();
  const pop = (document.querySelector('.popover') || document.querySelector('.flyout')).getBoundingClientRect();
  report.window = [win.left, win.top, win.right, win.bottom].map(Math.round); report.popover = [pop.left, pop.top, pop.right, pop.bottom].map(Math.round);
  report.popoverOverlapsWindow = !(pop.left >= win.right || pop.right <= win.left || pop.top >= win.bottom || pop.bottom <= win.top);
  for (const k in report.offScale) report.offScale[k] = [...report.offScale[k]];
  return { items, report };
})()`;
if (a.includes('--eval')) { const e = await send('Runtime.evaluate', { expression: a[a.indexOf('--eval') + 1], returnByValue: true }); console.log(JSON.stringify(e.result.value, null, 1)); ws.close(); chrome.kill(); process.exit(0); }
const r = await send('Runtime.evaluate', { expression: fn, returnByValue: true });
if (r.exceptionDetails) { console.error(JSON.stringify(r.exceptionDetails)); process.exit(1); }
const { items, report } = r.result.value;
if (jsonOut) writeFileSync(jsonOut, JSON.stringify({ page: which, items }, null, 2));
console.log(JSON.stringify({ which, ...report, groups: items.filter(i => i.kind === 'group').map(g => `${g.el} within ${g.within} between ${g.between}`) }, null, 1));
ws.close(); chrome.kill();
