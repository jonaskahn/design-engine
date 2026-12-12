#!/usr/bin/env node
// DOM measurement of index.html over CDP (no Playwright). usage: node demos/web-01-loam/measure.mjs [--w 1440] [--json out.json]
// Reports: horizontal overflow, clipped/overlapping boxes, text under size floor, contrast, targets, padding, leading, group gaps.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
const W = +opt('w', 1440), H = +opt('h', 900);
const file = resolve(dirname(fileURLToPath(import.meta.url)), 'index.html');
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
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 700 });
await send('Page.navigate', { url: pathToFileURL(file).href });
for (let i = 0; i < 100 && !events.some(e => e.method === 'Page.loadEventFired'); i++) await sleep(100);
await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
await sleep(300);

const probe = `(() => {
  const out = {};
  const de = document.documentElement;
  out.viewport = innerWidth; out.scrollWidth = de.scrollWidth; out.bodyScrollWidth = document.body.scrollWidth; out.pageHeight = de.scrollHeight;
  out.overflowX = de.scrollWidth > innerWidth;
  const rgb = s => { const m = s.match(/[\\d.]+/g).map(Number); return { r: m[0], g: m[1], b: m[2], a: m[3] === undefined ? 1 : m[3] }; };
  const lin = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const lum = c => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const blend = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const bgOf = el => { let stack = []; for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.a > 0) stack.push(c); if (c.a === 1) break; } let base = { r: 255, g: 255, b: 255, a: 1 }; for (let i = stack.length - 1; i >= 0; i--) base = blend(stack[i], base); return base; };
  const ratio = (f, b) => { const l1 = lum(f), l2 = lum(b); const hi = Math.max(l1, l2), lo = Math.min(l1, l2); return (hi + .05) / (lo + .05); };
  // clipped
  out.clipped = []; out.small = []; out.lowContrast = []; out.leading = []; out.smallTargets = []; out.tightPad = []; out.offScale = [];
  const scale = new Set([0,1,2,4,8,12,16,24,32,48,64,96,3]);
  const textEls = [...document.body.querySelectorAll('*')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  for (const el of textEls) {
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect(); if (r.width === 0) continue;
    const fs = parseFloat(cs.fontSize); const label = (el.className ? '.' + String(el.className).split(' ')[0] : el.tagName.toLowerCase()) + ' "' + el.textContent.trim().slice(0, 28) + '"';
    if (fs < 14) out.small.push(label + ' ' + fs);
    const lh = cs.lineHeight === 'normal' ? 1.2 : parseFloat(cs.lineHeight) / fs;
    const words = el.textContent.trim().split(/\\s+/).length;
    if (fs <= 20 && words > 8 && lh < 1.5) out.leading.push(label + ' lh ' + lh.toFixed(2));
    const fg = rgb(cs.color); const bg = bgOf(el); const f2 = blend(fg, bg); const cr = ratio(f2, bg);
    const large = fs >= 24 || (fs >= 18.66 && parseInt(cs.fontWeight) >= 700);
    if (cr < (large ? 3 : 4.5)) out.lowContrast.push(label + ' ' + cr.toFixed(2));
    if (el.scrollWidth > el.clientWidth + 1 && cs.overflow !== 'visible') out.clipped.push(label);
    if (r.right > innerWidth + 0.5 || r.left < -0.5) out.clipped.push('offscreen ' + label + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
  }
  // interactive targets
  for (const el of document.querySelectorAll('a,button,input,label')) {
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); if (cs.display === 'none' || r.width === 0) continue;
    if (el.tagName === 'INPUT') continue;
    if (cs.display === 'inline' && el.closest('p')) continue; // inline text link in a sentence (WCAG inline exception)
    if (r.height < 24 || r.width < 24) out.smallTargets.push(el.tagName + ' "' + el.textContent.trim().slice(0, 24) + '" ' + Math.round(r.width) + 'x' + Math.round(r.height));
  }
  // padding of boxes with a visible background or border
  for (const el of document.body.querySelectorAll('*')) {
    const cs = getComputedStyle(el); if (cs.display === 'none') continue;
    const hasBox = (rgb(cs.backgroundColor).a > 0 && !['BODY','HTML','HEADER','FOOTER','SECTION','MAIN'].includes(el.tagName)) || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0;
    if (!hasBox || el.tagName === 'I' || el.tagName === 'svg' || el.closest('svg') || el.tagName === 'INPUT') continue;
    const r = el.getBoundingClientRect(); if (r.width < 40 || r.height < 24) continue;
    const p = ['Top','Right','Bottom','Left'].map(s => parseFloat(cs['padding' + s]));
    if (!el.textContent.trim()) continue;
    if (Math.min(...p) < 4 && !el.matches('.chips i, .row, .path, .stages, .plan') ) out.tightPad.push((el.className ? '.' + String(el.className).split(' ')[0] : el.tagName) + ' ' + p.join('/'));
    for (const v of p) if (!scale.has(Math.round(v))) out.offScale.push((el.className ? '.' + String(el.className).split(' ')[0] : el.tagName) + ' ' + v);
  }
  out.tightPad = [...new Set(out.tightPad)]; out.offScale = [...new Set(out.offScale)];
  // overlapping siblings in key blocks
  out.overlaps = [];
  for (const sel of ['.hero .wrap', '.row', '.readout', '.walk', '.rep', '.kit', '.order', '.stages', '.bands', '.seg', '.pc-body', '.band-head', '.sheet-head']) {
    for (const par of document.querySelectorAll(sel)) {
      const kids = [...par.children].filter(k => getComputedStyle(k).display !== 'none' && getComputedStyle(k).position !== 'absolute' && getComputedStyle(k).position !== 'fixed');
      for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
        const A = kids[i].getBoundingClientRect(), B = kids[j].getBoundingClientRect();
        if (A.left < B.right - 1 && B.left < A.right - 1 && A.top < B.bottom - 1 && B.top < A.bottom - 1) out.overlaps.push(sel + ' child ' + i + ' vs ' + j);
      }
      // child overflowing parent horizontally
      const P = par.getBoundingClientRect();
      for (const k of kids) { const K = k.getBoundingClientRect(); if (K.right > P.right + 1 || K.left < P.left - 1) out.clipped.push(sel + ' child spills ' + Math.round(K.left - P.left) + '/' + Math.round(K.right - P.right)); }
    }
  }
  // group gaps: gap between sibling groups vs gap inside groups
  const gap = (sel, childSel) => { const p = document.querySelector(sel); if (!p) return null; const k = [...p.querySelectorAll(childSel)].slice(0, 3).map(e => e.getBoundingClientRect()); if (k.length < 2) return null; return Math.round(k[1].top - k[0].bottom); };
  out.gaps = {
    heroColToCol: (() => { const k = document.querySelectorAll('.hero .wrap > *'); const a1 = k[0].getBoundingClientRect(), b1 = k[1].getBoundingClientRect(); return Math.round(b1.left - a1.right); })(),
    heroCopyInner: (() => { const h = document.querySelector('.h1').getBoundingClientRect(), l = document.querySelector('.lede').getBoundingClientRect(); return Math.round(l.top - h.bottom); })(),
    plotRowInner: (() => { const k = document.querySelectorAll('.row')[0].children; const a1 = k[0].getBoundingClientRect(), b1 = k[1].getBoundingClientRect(); return Math.round(b1.left - a1.right); })(),
    plotRowToPath: (() => { const r = document.querySelector('.row').getBoundingClientRect(), p = document.querySelector('.path').getBoundingClientRect(); return Math.round(p.top - r.bottom); })(),
    sectionPad: (() => { const s = document.querySelector('#report'); const cs = getComputedStyle(s); return parseFloat(cs.paddingTop); })(),
    bandsInner: (() => { const b = document.querySelectorAll('.band'); if (b.length < 2) return null; return Math.round(b[1].getBoundingClientRect().top - b[0].getBoundingClientRect().bottom); })(),
    bandHeadToScale: (() => { const h = document.querySelector('.band-head').getBoundingClientRect(), s = document.querySelector('.scale').getBoundingClientRect(); return Math.round(s.top - h.bottom); })(),
    stagesBetween: gap('.stages', '.stage'),
    stageInnerPad: (() => parseFloat(getComputedStyle(document.querySelector('.stage')).paddingTop))(),
    packRowPad: (() => parseFloat(getComputedStyle(document.querySelector('.pack li')).paddingTop))(),
  };
  // key boxes sizes
  const box = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top + scrollY), Math.round(r.width), Math.round(r.height)]; };
  out.boxes = { nav: box('.nav'), hero: box('.hero'), sheet: box('.sheet'), plan: box('.plan'), walk: box('.walk'), plotCard: box('.plot-card'), slip: box('.slip'), aside: box('.aside'), pack: box('.pack'), buy: box('.buy'), footer: box('footer') };
  out.heroBottomInViewport = Math.round(document.querySelector('.sheet').getBoundingClientRect().bottom);
  const cta = document.querySelector('.hero .btn-order').getBoundingClientRect(); out.ctaAboveFold = Math.round(cta.bottom) <= innerHeight;
  // body type
  const lede = getComputedStyle(document.querySelector('.lede')); const p = getComputedStyle(document.querySelector('.stage p'));
  out.type = { body: getComputedStyle(document.body).fontSize + '/' + getComputedStyle(document.body).lineHeight, lede: lede.fontSize + '/' + lede.lineHeight, stageP: p.fontSize + '/' + p.lineHeight, fontsLoaded: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family) };
  return out;
})()`;
const SCANFN = `() => {
  const px = (v) => parseFloat(v) || 0;
  const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (c && !/rgba\\(0, 0, 0, 0\\)|transparent/.test(c)) return c; } return 'rgb(255, 255, 255)'; };
  const label = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/)[0] : '');
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const box = (cs) => cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || ['Top', 'Right', 'Bottom', 'Left'].some((s) => px(cs[\`border\${s}Width\`]) > 0);
  const out = [];
  const pad = (cs) => ['Top', 'Right', 'Bottom', 'Left'].map((s) => px(cs[\`padding\${s}\`]));
  for (const el of document.querySelectorAll('button, input:not([type=hidden]), select, textarea, td, th, [class*=card], [class*=panel], dialog, [class*=chip], [class*=badge], [class*=tag], [class*=pill]')) {
    if (!visible(el)) continue;
    const cs = getComputedStyle(el), cls = String(el.className || '');
    const kind = /chip|badge|tag|pill/i.test(cls) ? 'chip' : /^(button|input|select|textarea)$/i.test(el.tagName) ? 'control' : /^(td|th)$/i.test(el.tagName) ? 'cell' : 'card';
    if ((kind === 'card' || kind === 'chip') && !box(cs)) continue;
    out.push({ kind, el: label(el), where: location.pathname, padding: pad(cs), fixedHeight: kind === 'control' && cs.height !== 'auto' });
  }
  for (const el of document.querySelectorAll('p, li, td, dd, blockquote, label')) {
    if (!visible(el) || (el.textContent || '').trim().length < 20) continue;
    const cs = getComputedStyle(el);
    const fs = px(cs.fontSize), lh = cs.lineHeight === 'normal' ? fs * 1.2 : px(cs.lineHeight);
    out.push({ kind: 'text', el: label(el), where: location.pathname, fontSize: fs, lineHeight: lh, body: el.tagName !== 'LABEL', color: cs.color, background: bgOf(el) });
  }
  const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  const gaps = (els) => els.slice(1).map((e, i) => Math.max(0, e.getBoundingClientRect().top - els[i].getBoundingClientRect().bottom));
  for (const c of document.querySelectorAll('form, fieldset, section, main, [role=group]')) {
    const groups = [...c.children].filter((g) => visible(g) && g.children.length >= 2);
    if (groups.length < 2) continue;
    const within = median(groups.flatMap((g) => gaps([...g.children].filter(visible))));
    const between = median(gaps(groups));
    if (within > 0) out.push({ kind: 'group', el: label(c), where: location.pathname, within, between });
  }
  return out;
}`;
const res = await send('Runtime.evaluate', { expression: probe, returnByValue: true });
if (res.exceptionDetails) { console.error(res.exceptionDetails); process.exit(1); }
const o = res.result.value;
console.log(JSON.stringify(o, null, 1));
if (opt('json')) writeFileSync(opt('json'), JSON.stringify(o, null, 1));

// --scanner <out.json>: same collector as skills/design-engine/scripts/measure.mjs (ported to raw CDP), for slop-scan --measures
if (opt('scanner')) {
  const r2 = await send('Runtime.evaluate', { expression: '(' + SCANFN + ')()', returnByValue: true });
  writeFileSync(opt('scanner'), JSON.stringify({ page: 'web-01-loam', items: r2.result.value }, null, 2));
  console.error('scanner measures: ' + r2.result.value.length + ' -> ' + opt('scanner'));
}
ws.close(); chrome.kill();
