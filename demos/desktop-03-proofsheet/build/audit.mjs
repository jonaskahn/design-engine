// Rendered comfort + density audit via headless Chrome CDP (Playwright is not installed).
// usage: node audit.mjs macos.html|windows.html [measures-out.json]
// prints density metrics and region slack, writes a measures.json the scanner reads with --measures
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join, resolve, basename } from 'node:path'; import { pathToFileURL } from 'node:url';
const dir = mkdtempSync(join(tmpdir(), 'au-'));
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
const fn = (where) => {
  const px = (v) => parseFloat(v) || 0;
  const items = [];
  const first = (sel) => document.querySelector(sel);
  // padding kinds (comfort.md box kinds); fixedHeight = the control has a set height
  const KINDS = {
    card: ['.sheet', '.insp', '.prog', '.expo', '.stack'],  // .menu and .flyout are OS-drawn popups: native inset, not measured
    control: ['.tbc', '.toggle', '.primary', '.keep', '.seg .s', '.seg2 span', '.cmd', '.src', '.ni', '.burst .b', '.u', '.field', '.info'],  // .info: InfoBar, a fixed-height bar
    chip: ['.badge', '.stackbadge', '.kw span', 'kbd', '.loupe-cap', '.primary em', '.cmd.acc em'],
  };
  for (const [kind, sels] of Object.entries(KINDS)) for (const s of sels) {
    const e = first(s); if (!e) continue;
    const cs = getComputedStyle(e);
    items.push({ where, el: s, kind, padding: [px(cs.paddingTop), px(cs.paddingRight), px(cs.paddingBottom), px(cs.paddingLeft)], fixedHeight: kind === 'control' });
  }
  // text: every distinct size/leading in the render; running text (multi-line) is body
  const seen = new Map();
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('svg') && e.tagName !== 'svg') continue;
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const cs = getComputedStyle(e); const fs = px(cs.fontSize), lh = cs.lineHeight === 'normal' ? fs * 1.2 : px(cs.lineHeight);
    const rg = document.createRange(); let tops = new Set();
    for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { rg.selectNodeContents(n); for (const q of rg.getClientRects()) tops.add(Math.round(q.top / 4)); }
    const multi = tops.size > 1;
    const key = `${fs}/${lh}/${multi}`;
    if (!seen.has(key)) seen.set(key, { where, kind: 'text', el: (e.className && e.className.baseVal === undefined ? '.' + String(e.className).split(' ')[0] : e.tagName.toLowerCase()), fontSize: fs, lineHeight: lh, body: multi, color: cs.color, text: e.textContent.trim().slice(0, 30) });
  }
  items.push(...seen.values());
  // groups: space between groups vs inside a group, read from the computed styles
  const g = (name, sel, between, within) => { const e = first(sel); if (e) items.push({ where, el: name, kind: 'group', between: between(e), within: within(e) }); };
  const cssGap = (e, p = 'rowGap') => px(getComputedStyle(e)[p]);
  g('inspector sections', '.insp', (e) => cssGap(e), () => px(getComputedStyle(first('.insp h4')).marginBottom));
  g('sheet rows vs columns', '.grid', (e) => cssGap(e, 'rowGap'), (e) => cssGap(e, 'columnGap'));
  g('compare panels', '.panels', (e) => cssGap(e, 'columnGap'), () => cssGap(first('.panel'), 'rowGap'));
  g('sidebar groups', '.side h3, .nav .hd', (e) => px(getComputedStyle([...document.querySelectorAll('.side h3, .nav .hd')][1]).paddingTop), () => px(getComputedStyle(first('.src, .ni')).columnGap));
  if (first('.cmdbar')) { const sp = first('.cmdbar .sep'), cs = getComputedStyle(sp), cg = cssGap(first('.cmdbar'), 'columnGap'); items.push({ where, el: 'command groups', kind: 'group', between: cg + px(cs.marginLeft) + 1 + px(cs.marginRight) + cg, within: cg }); }
  else g('toolbar groups', '.tb', (e) => cssGap(e, 'columnGap'), () => px(getComputedStyle(first('.tb .tbc + .tbc')).marginLeft));
  g('hint pairs', '.hint', (e) => cssGap(e, 'columnGap'), () => px(getComputedStyle(first('.hint .h')).columnGap));
  // density metrics
  const r = (s) => { const e = first(s); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height)]; };
  const cells = [...document.querySelectorAll('.grid .cell')];
  const slack = {};
  for (const s of ['.insp', '.side .list', '.nav', '.sheet', '.stage', '.panels']) { const e = first(s); if (e) { const kids = [...e.children]; const last = kids[kids.length - 1]; slack[s] = Math.round(e.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom) + ' bottom slack, scroll ' + e.scrollHeight + '/' + e.clientHeight; } }
  const rows = ['.src', '.ni', '.tbc', '.cmd', '.seg .s', '.burst .b', '.kw span', '.keep', 'kbd'].map((s) => { const e = first(s); return e ? `${s} ${Math.round(e.getBoundingClientRect().height)}` : null; }).filter(Boolean);
  const lists = { sidebarRows: document.querySelectorAll('.src, .ni').length, inspectorFacts: document.querySelectorAll('.insp dt').length, frames: cells.length, controls: document.querySelectorAll('.tbc,.cmd,.toggle,.primary,.keep,.seg .s,.seg2 span,.kw span,.burst .b,.hint kbd,.src,.ni').length };
  const win = r('.win'), shot = r('.shot'), cell = r('.grid .cell'), ph = r('.grid .ph'), sheet = r('.sheet');
  return { items, info: { win, sheet, cell, ph, shot, slack, rows, lists } };
};
const res = await send('Runtime.evaluate', { expression: `(${fn})(${JSON.stringify(basename(process.argv[2]))})`, returnByValue: true });
const { items, info } = res.result.value;
console.log(JSON.stringify(info, null, 1));
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(items, null, 1));
ws.close(); chrome.kill();
