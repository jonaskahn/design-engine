// DOM audit via headless Chrome CDP: clipped text, overflow, overlaps, contrast, small targets. usage: node measure.mjs file.html
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const dir = mkdtempSync(join(tmpdir(), 'ms-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let port; for (let i = 0; i < 100 && !port; i++) { await sleep(100); const f = join(dir, 'DevToolsActivePort'); if (existsSync(f)) port = readFileSync(f, 'utf8').split('\n')[0]; }
const t = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const ev = [];
ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else ev.push(d); });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, (d) => res(d.result || d)); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: pathToFileURL(resolve(process.argv[2])).href });
for (let i = 0; i < 100 && !ev.some((e) => e.method === 'Page.loadEventFired'); i++) await sleep(100);
await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true }); await sleep(300);
const fn = () => {
  const out = { clipped: [], overlap: [], escape: [], contrast: [], small: [], fonts: [], tiny: [] };
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const parse = (s) => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).map(Number); return { c: p.slice(0, 3), a: p[3] == null ? 1 : p[3] }; };
  const bgOf = (el) => { let e = el; while (e) { const p = parse(getComputedStyle(e).backgroundColor); if (p && p.a > 0.5) return p.c; e = e.parentElement; } return [14, 14, 14]; };
  const win = document.querySelector('.win').getBoundingClientRect();
  const all = [...document.querySelectorAll('body *')].filter((e) => !(e.closest('svg') && e.tagName !== 'svg'));
  for (const e of all) {
    const cs = getComputedStyle(e), r = e.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    const label = (e.className && e.className.baseVal === undefined ? '.' + e.className : e.tagName) + ' "' + (e.textContent || '').trim().slice(0, 24) + '"';
    if (own) {
      if (e.scrollWidth > e.clientWidth + 1 && cs.overflow !== 'visible') out.clipped.push('H ' + label + ` ${e.scrollWidth}>${e.clientWidth}`);
      if (e.scrollWidth > e.clientWidth + 1 && cs.whiteSpace === 'nowrap') out.clipped.push('nowrap-over ' + label);
      if (e.scrollHeight > e.clientHeight + 1 && e.clientHeight > 0) out.clipped.push('V ' + label + ` ${e.scrollHeight}>${e.clientHeight}`);
      const fs = parseFloat(cs.fontSize); if (fs < 12 && !e.closest('.sys')) out.tiny.push(label + ' ' + fs);
      out.fonts.push(cs.fontFamily.split(',')[0] + ' ' + cs.fontSize);
      const fg = parse(cs.color); const bg = bgOf(e);
      if (fg) { const L1 = lum(fg.c), L2 = lum(bg), cr = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); if (cr < 4.5) out.contrast.push(cr.toFixed(2) + ' ' + label); }
      // text box right edge beyond its flex parent
      const p = e.parentElement.getBoundingClientRect(); const range = document.createRange(); range.selectNodeContents(e); const tr = range.getBoundingClientRect();
      if (tr.right > p.right + 1 || tr.left < p.left - 1) out.escape.push('text-outside-parent ' + label + ` ${tr.right.toFixed(0)}>${p.right.toFixed(0)}`);
    }
    if (r.right > win.right + 1 || r.bottom > win.bottom + 1) if (!e.closest('.menubar')) out.escape.push('beyond-window ' + label);
  }
  // sibling overlaps among key rows
  const groups = ['.tb', '.reb', '.meta', '.stagebar', '.sheetbar', '.hint', '.menubar', '.src', '.seg', '.insp > div'];
  for (const g of groups) for (const row of document.querySelectorAll(g)) {
    const kids = [...row.children].filter((k) => k.getBoundingClientRect().width > 0);
    for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) { const a = kids[i].getBoundingClientRect(), b = kids[j].getBoundingClientRect(); if (a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5) out.overlap.push(g + ' ' + (kids[i].className.baseVal ?? kids[i].className) + ' x ' + (kids[j].className.baseVal ?? kids[j].className)); }
    if (row.scrollWidth > row.clientWidth + 1) out.clipped.push('row-overflow ' + g + ` ${row.scrollWidth}>${row.clientWidth}`);
  }
  // interactive-looking targets (controls)
  for (const e of document.querySelectorAll('.tbc,.keep,.primary,.toggle,.icon,.seg .s,.seg2 span,.nav-i,.cmd,.src,.cap-btn')) { const r = e.getBoundingClientRect(); if (r.height < 24 || r.width < 24) out.small.push((e.className) + ` ${r.width.toFixed(0)}x${r.height.toFixed(0)}`); }
  // panels fit
  for (const s of ['.sheet', '.stage', '.insp', '.side', '.panels']) { const e = document.querySelector(s); if (e && (e.scrollHeight > e.clientHeight + 1)) out.clipped.push('region-overflow ' + s + ` ${e.scrollHeight}>${e.clientHeight}`); }
  out.fonts = [...new Set(out.fonts)].slice(0, 12);
  out.win = [win.left, win.top, win.width, win.height];
  return out;
};
const res = await send('Runtime.evaluate', { expression: `(${fn})()`, returnByValue: true });
console.log(JSON.stringify(res.result?.value ?? res, null, 1));
ws.close(); chrome.kill();
