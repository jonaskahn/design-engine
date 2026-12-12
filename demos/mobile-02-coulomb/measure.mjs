#!/usr/bin/env node
// Coulomb rendered-layout measurements over headless Chrome (CDP, no dependencies; Playwright is not installed here).
// Checks every page for: text overflow / clipping outside the screen, text-on-text overlap (HTML and chart SVG),
// bottom clearance above the bar, touch targets, text contrast, computed padding, font sizes and leading, group gaps.
// usage (repo root): node demos/mobile-02-coulomb/measure.mjs [--json out.json] [--measures measures.json] [page.html ...]
// --measures writes the items slop-scan.mjs reads with `--measures` (see references/comfort.md §3).
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const a = process.argv.slice(2);
const opt = k => { const i = a.indexOf('--' + k); return i < 0 ? null : a[i + 1]; };
const pages = a.filter((x, i) => x.endsWith('.html') && !/^--(json|measures|dump)$/.test(a[i - 1] || ''));
const files = pages.length ? pages.map(p => resolve(p)) : readdirSync(here).filter(n => n.endsWith('.html')).sort().map(n => join(here, n));
const SIZE = { ios: [520, 1000], 'ios-stop': [520, 1000], android: [530, 1040], 'android-stop': [530, 1040], ipados: [1330, 970], 'android-tablet': [1420, 940] };

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = mkdtempSync(join(tmpdir(), 'measure-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let port; for (let i = 0; i < 100 && !port; i++) { await sleep(100); const f = join(dir, 'DevToolsActivePort'); if (existsSync(f)) port = readFileSync(f, 'utf8').split('\n')[0]; }
if (!port) { chrome.kill(); throw new Error('Chrome did not start'); }
const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const events = [];
ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else events.push(d); });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, d => d.error ? rej(new Error(method + ': ' + d.error.message)) : res(d.result)); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable'); await send('Runtime.enable');

// ---- runs inside the page ---------------------------------------------------------------------------------
function inPage() {
  const R = e => e.getBoundingClientRect();
  const cs = e => getComputedStyle(e);
  const px = v => parseFloat(v) || 0;
  const sel = e => { let s = e.tagName.toLowerCase(); if (e.classList && e.classList.length) s += '.' + [...e.classList].join('.'); return s; };
  const visible = e => { const r = R(e), c = cs(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; };
  const screen = document.querySelector('.screen'), SR = R(screen);
  const stop = document.body.classList.contains('stop');
  const out = { page: document.title, stop, screen: [Math.round(SR.width), Math.round(SR.height)], overflow: [], overlap: [], targets: [], contrast: [], padding: [], text: [], gaps: {}, clearance: null };

  // ---- colour helpers
  const parse = s => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[,/ ]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] }; };
  const over = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
  const ratio = (x, y) => { const l1 = lum(x), l2 = lum(y); return (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05); };
  const bgOf = e => { const stack = []; for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const c = parse(cs(n).backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a >= .999) break; } } let b = { r: 237, g: 239, b: 242, a: 1 }; for (const c of stack.reverse()) b = over(c, b); return b; };

  // ---- text nodes (HTML) and svg <text>
  const items = [];
  const walker = document.createTreeWalker(screen, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode());) {
    const t = n.textContent.trim(); if (!t) continue;
    const e = n.parentElement; if (!e || e.closest('svg') || e.closest('[aria-hidden="true"]') || !visible(e)) continue;
    const rg = document.createRange(); rg.selectNodeContents(n); const rr = rg.getBoundingClientRect(); if (!rr.width) continue;
    const c0 = cs(e); const lh0 = c0.lineHeight === 'normal' ? px(c0.fontSize) * 1.2 : px(c0.lineHeight);
    const lines = Math.max(1, Math.round(rr.height / (px(c0.fontSize) * 1.2)));
    const hh = Math.min(rr.height, lh0 * lines), r = { left: rr.left, right: rr.right, top: rr.top + (rr.height - hh) / 2, bottom: rr.top + (rr.height + hh) / 2, width: rr.width, height: hh };
    items.push({ e, r, t, svg: false });
  }
  for (const e of screen.querySelectorAll('svg text')) { const r = R(e); if (r.width) items.push({ e, r, t: e.textContent.trim(), svg: true }); }

  // overflow outside the screen, or clipped by an overflow:hidden ancestor
  for (const it of items) {
    const { r, e, t } = it;
    if (r.left < SR.left - .5 || r.right > SR.right + .5 || r.top < SR.top - .5 || r.bottom > SR.bottom + .5) out.overflow.push(`outside screen: "${t.slice(0, 30)}" ${sel(e)}`);
    if (!it.svg) for (let p = e; p && p !== screen; p = p.parentElement) { const c = cs(p); if (/hidden|clip/.test(c.overflow + c.overflowX) && p.scrollWidth > p.clientWidth + 1) { out.overflow.push(`clipped x: "${t.slice(0, 30)}" in ${sel(p)} (${p.scrollWidth} > ${p.clientWidth})`); break; } }
  }
  // text must stay inside the box (card, chip, row, button) that holds it
  for (const it of items) { if (it.svg) continue; const box = it.e.closest('.card, .chip, .item, .row, .det, .sheet, .btn, button, .rule, .err, .tab, .dest, .side'); if (!box) continue; const b = R(box); if (it.r.left < b.left - .5 || it.r.right > b.right + .5 || it.r.top < b.top - 1 || it.r.bottom > b.bottom + 1) out.overflow.push(`text leaves its box: "${it.t.slice(0, 26)}" in ${sel(box)}`); }
  // chart and map labels must stay inside their svg box
  for (const t of screen.querySelectorAll('svg.ct text, svg.mp text')) { const sv = t.closest('svg').getBoundingClientRect(), r = R(t); if (r.left < sv.left - 1 || r.right > sv.right + 1 || r.top < sv.top - 1 || r.bottom > sv.bottom + 1) out.overflow.push(`svg label outside its box: "${t.textContent.slice(0, 24)}"`); }
  // overlap between distinct text boxes
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
    const A = items[i].r, B = items[j].r;
    const w = Math.min(A.right, B.right) - Math.max(A.left, B.left), h = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
    if (w > 1.5 && h > 2.5 && items[i].e !== items[j].e && !items[i].e.contains(items[j].e) && !items[j].e.contains(items[i].e) && !(stop && (!!items[i].e.closest('.dlg') !== !!items[j].e.closest('.dlg')))) out.overlap.push(`"${items[i].t.slice(0, 18)}" x "${items[j].t.slice(0, 18)}" ${w.toFixed(0)}x${h.toFixed(0)}`);
  }
  // text sizes, leading, contrast (unique by selector + size)
  const seen = new Set();
  for (const { e, t, svg } of items) {
    const c = cs(e), fs = px(c.fontSize); let lh = c.lineHeight === 'normal' ? fs * 1.2 : px(c.lineHeight);
    const fg0 = parse(svg ? c.fill : c.color); if (!fg0) continue;
    const bg = bgOf(svg ? e.closest('svg').parentElement : e);
    // svg text sits on whatever its zone draws (fee zone, chip, area); pick the zone fill when the text is inside one
    let under = bg;
    if (svg && !/ct-/.test(e.getAttribute('class') || '')) { const g = e.parentElement; const rc = g && g.querySelector(':scope > rect'); const f = rc && parse(cs(rc).fill); if (f && f.a > 0) under = over(f, bg); }
    if (svg) { const cls = e.getAttribute('class') || ''; if (/ct-idle/.test(cls)) under = parse(cs(e.closest('svg').querySelector('.ct-idle')).fill); else if (/ct-chip/.test(cls)) under = parse(cs(e.closest('svg').querySelector('.ct-chip')).fill); }
    const fg = over(fg0, under), cr = ratio(fg, under);
    const large = fs >= 24 || (fs >= 18.66 && px(c.fontWeight) >= 700);
    if (cr < (large ? 3 : 4.5)) out.contrast.push(`${cr.toFixed(2)}:1 "${t.slice(0, 24)}" ${sel(e)}`);
    const key = `${svg ? 'svg ' : ''}${sel(e)}|${fs}|${lh}`; if (seen.has(key)) continue; seen.add(key);
    const tag = e.tagName.toLowerCase();
    const body = !svg && !/fig-/.test(e.className) && (/^(p|li|dd)$/.test(tag) || e.matches('.msg > span, .veh, .rule *, .err *, .dlg p *'));
    out.text.push({ el: sel(e), svg, fontSize: fs, lineHeight: Math.round(lh * 10) / 10, ratio: +(lh / fs).toFixed(2), body: !!body, sample: t.slice(0, 22) });
  }

  // touch targets
  const TS = stop ? 0 : 0;
  const minT = document.body.className.includes('x') ? 0 : 0;
  const isApple = getComputedStyle(document.documentElement).getPropertyValue('--tint') !== '' || /apple|sf pro/i.test(cs(document.body).fontFamily);
  const floorT = isApple ? 44 : 48;
  for (const e of screen.querySelectorAll('button, a, [role=switch], [role=tab]')) {
    if (!visible(e)) continue;
    const r = R(e); const inDlg = !!e.closest('.dlg'); if (stop && !inDlg) continue;
    // tablet segmented/tab controls on Apple use 44; text rows in lists are rows (checked as rows)
    out.targets.push({ el: sel(e), w: Math.round(r.width), h: Math.round(r.height), ok: r.width >= floorT - .5 && r.height >= floorT - .5 });
  }
  for (const e of screen.querySelectorAll('.row, .item')) { const r = R(e); out.targets.push({ el: sel(e) + ' (row)', w: Math.round(r.width), h: Math.round(r.height), ok: r.height >= floorT - .5 }); }

  // padding of boxes
  const kindOf = e => e.matches('.chip, .bay, .badge') ? 'chip' : e.matches('button, .btn, .stopbtn, .efab, .add, .go') ? 'control' : e.matches('.rule, .veh, .err') ? 'cell' : e.matches('.card, .tile, .leave, .plan, .det, .item, .dlg, .sup, .list, aside') ? 'card' : null;
  for (const e of screen.querySelectorAll('.chip, .bay, button, .btn, .stopbtn, .efab, .add, .go, .card, .tile, .leave, .plan, .det, .item, .dlg, .sup, .list, .rule, .veh, .err, aside')) {
    if (!visible(e)) continue; const c = cs(e); const k = kindOf(e); if (!k) continue;
    const hasBox = parse(c.backgroundColor)?.a > 0 || px(c.borderTopWidth) > 0; if (!hasBox) continue;
    const fixedHeight = k === 'control' || (k === 'chip');
    const iconOnly = k === 'control' && (!e.textContent.trim() || !!e.closest('.sheet'));
    out.padding.push({ iconOnly, el: sel(e), kind: k, padding: [px(c.paddingTop), px(c.paddingRight), px(c.paddingBottom), px(c.paddingLeft)], fixedHeight });
  }

  // group gaps: gaps between sibling groups (between) vs gaps inside a group (within)
  const gapsOf = (e) => { const kids = [...e.children].filter(k => visible(k) && cs(k).position !== 'absolute'); const g = []; const col = cs(e).flexDirection !== 'row' && cs(e).display !== 'grid' || cs(e).display === 'block' || cs(e).flexDirection === 'column';
    for (let i = 1; i < kids.length; i++) { const A = R(kids[i - 1]), B = R(kids[i]); const dy = B.top - A.bottom, dx = B.left - A.right; if (dy >= 0 && (B.top >= A.bottom - .5) && Math.min(A.right, B.right) - Math.max(A.left, B.left) > 4) g.push(dy); else if (dx >= 0 && Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top) > 4) g.push(dx); } return g; };
  const between = [], within = [];
  // explicit CSS gaps: BETWEEN = gap of the containers that stack the sections of a pane, WITHIN = gap of containers that hold the parts of one group
  const gp = e => { const c = cs(e); return Math.max(px(c.rowGap), px(c.columnGap)); };
  for (const e of screen.querySelectorAll('main, .sess, .sup, .stops, .body, .col')) between.push([sel(e), gp(e)]);
  for (const e of screen.querySelectorAll('.chips, .tiles, .actions, .eta, .leave, .plan, .bgroup, .list, .tile, .det, .sheet')) within.push([sel(e), gp(e)]);
  out.gaps = { between, within };

  out.blocks = [...screen.querySelectorAll('main > *, .nav, .meta, .appbar, header, .sess > *, .sup > *, .stops > *, .pane > *, .body > *, .list > *')].filter(visible).map(e => `${sel(e)} ${Math.round(R(e).top - SR.top)}+${Math.round(R(e).height)}`);
  // bottom clearance: lowest content bottom above the bar
  const bar = screen.querySelector('.tabbar, .navbar'); const body = screen.querySelector('main, .sess, .sup, .stops, .body, .col');
  if (bar && !document.querySelector('.rail')) { let low = 0; for (const e of screen.querySelectorAll('main *')) if (visible(e)) low = Math.max(low, R(e).bottom); out.clearance = { barTop: Math.round(R(bar).top), contentBottom: Math.round(low), gap: Math.round(R(bar).top - low) }; }
  else { let low = 0; for (const e of screen.querySelectorAll('.sess *, .sup *, .stops *, .pane *')) if (visible(e)) low = Math.max(low, R(e).bottom); out.clearance = { barTop: Math.round(SR.bottom), contentBottom: Math.round(low), gap: Math.round(SR.bottom - low) }; }
  const dq = window.__dump; if (dq) out.dump = [...screen.querySelectorAll(dq)].map(e => `${sel(e)} x${Math.round(R(e).left - SR.left)} y${Math.round(R(e).top - SR.top)} ${Math.round(R(e).width)}x${Math.round(R(e).height)}`);
  return out;
}

const all = [], scanItems = [];
for (const f of files) {
  const name = f.split('/').pop().replace('.html', '');
  const [W, H] = SIZE[name] || [1000, 1000];
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  events.length = 0;
  await send('Page.navigate', { url: pathToFileURL(f).href });
  for (let i = 0; i < 100 && !events.some(e => e.method === 'Page.loadEventFired'); i++) await sleep(100);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
  await sleep(250);
  const dumpQ = opt('dump'); const r = await send('Runtime.evaluate', { expression: `window.__dump=${JSON.stringify(dumpQ)};(${inPage.toString()})()`, returnByValue: true });
  if (r.exceptionDetails) { console.error(name, r.exceptionDetails.exception?.description || r.exceptionDetails.text); continue; }
  const m = r.result.value; m.file = name; all.push(m);
  const where = `demos/mobile-02-coulomb/${name}.html`;
  for (const p of m.padding) if (!(p.kind === 'control' && p.iconOnly)) scanItems.push({ where, el: p.el, kind: p.kind, padding: p.padding, fixedHeight: p.fixedHeight });
  for (const t of m.text) if (!t.svg) scanItems.push({ where, el: t.el, kind: 'text', fontSize: t.fontSize, lineHeight: t.lineHeight, body: t.body });
  const bw = m.gaps.between.map(x => x[1]), ww = m.gaps.within.map(x => x[1]);
  if (bw.length && ww.length) scanItems.push({ where, kind: 'group', el: 'sections vs in-group', between: Math.min(...bw), within: Math.max(...ww) });
}
ws.close(); chrome.kill();

// ---- report --------------------------------------------------------------------------------------------------
for (const m of all) {
  const bad = m.targets.filter(t => !t.ok), bw = m.gaps.between.map(x => x[1]), ww = m.gaps.within.map(x => x[1]);
  const tiny = m.text.filter(t => t.fontSize < 12), tight = m.text.filter(t => t.body && t.ratio < 1.45);
  const pads = m.padding.filter(p => (p.kind === 'card' && Math.min(...p.padding) < 16) || (p.kind === 'cell' && (Math.min(p.padding[0], p.padding[2]) < 8 || Math.min(p.padding[1], p.padding[3]) < 12)) || (p.kind === 'chip' && (p.padding[0] < 2 || p.padding[2] < 2)));
  console.log(`\n== ${m.file} (${m.screen.join('x')})`);
  if (m.dump) console.log('  ' + m.dump.join('\n  '));
  if (process.argv.includes('--blocks')) console.log('  ' + m.blocks.join(' | '));
  console.log(`  clearance above bar: ${m.clearance ? m.clearance.gap + 'px (content bottom ' + m.clearance.contentBottom + ', bar/screen ' + m.clearance.barTop + ')' : 'n/a'}`);
  console.log(`  overflow ${m.overflow.length}${m.overflow.length ? ' ' + JSON.stringify(m.overflow.slice(0, 4)) : ''} · overlap ${m.overlap.length}${m.overlap.length ? ' ' + JSON.stringify(m.overlap.slice(0, 4)) : ''} · contrast fails ${m.contrast.length}${m.contrast.length ? ' ' + JSON.stringify(m.contrast.slice(0, 4)) : ''}`);
  console.log(`  targets ${m.targets.length}, under floor ${bad.length}${bad.length ? ' ' + JSON.stringify(bad.map(t => `${t.el} ${t.w}x${t.h}`).slice(0, 5)) : ''}`);
  console.log(`  text <12px: ${tiny.length}${tiny.length ? ' ' + JSON.stringify(tiny.map(t => `${t.el} ${t.fontSize}`).slice(0, 5)) : ''} · body leading <1.45: ${tight.length}${tight.length ? ' ' + JSON.stringify(tight.map(t => `${t.el} ${t.ratio}`).slice(0, 5)) : ''}`);
  console.log(`  padding below floor: ${pads.length}${pads.length ? ' ' + JSON.stringify(pads.map(p => `${p.el} ${p.padding.join('/')}`).slice(0, 6)) : ''}`);
  console.log(`  gaps between groups min ${bw.length ? Math.min(...bw) : '-'}px · within groups max ${ww.length ? Math.max(...ww) : '-'}px · ratio ${bw.length && ww.length ? (Math.min(...bw) / Math.max(...ww)).toFixed(2) : '-'}`);
}
if (opt('json')) writeFileSync(opt('json'), JSON.stringify(all, null, 1));
if (opt('measures')) writeFileSync(opt('measures'), JSON.stringify({ items: scanItems }, null, 1));
