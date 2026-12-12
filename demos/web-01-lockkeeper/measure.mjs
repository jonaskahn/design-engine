#!/usr/bin/env node
// Rendered measures over CDP (no dependencies). usage: node demos/web-01-lockkeeper/measure.mjs [--json out.json]
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = mkdtempSync(join(tmpdir(), 'lkm-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let port; for (let i = 0; i < 100 && !port; i++) { await sleep(100); const f = join(dir, 'DevToolsActivePort'); if (existsSync(f)) port = readFileSync(f, 'utf8').split('\n')[0]; }
const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const events = [];
ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else events.push(d); });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, (d) => d.error ? rej(new Error(method + ': ' + d.error.message)) : res(d.result)); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable'); await send('Runtime.enable');

const probe = `(() => {
  const out = {};
  const de = document.documentElement;
  out.scrollW = de.scrollWidth; out.clientW = de.clientWidth; out.scrollH = de.scrollHeight; out.clientH = de.clientHeight;
  out.hOverflow = de.scrollWidth > de.clientWidth + 1;
  const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)]; };
  const q = (s) => document.querySelector(s);
  out.rects = { bar: r(q('.bar')), chart: r(q('.panel.chart')), plot: r(q('.plot')), axis: r(q('.axis')), list: r(q('.panel.list')), log: r(q('.panel.log')), right: r(q('.right')), warn: r(q('.tile.warn')), closed: r(q('.tile.closed')), assign: r(q('.panel.assign')), asBody: r(q('.as-body')), chamber: r(q('.chamber')) };
  // overflow clipping inside panels (content taller/wider than its box where overflow hidden)
  out.clipped = [];
  for (const el of document.querySelectorAll('.panel, .as-body, .tile, .ph, .tscroll, .chart-scroll')) {
    const cs = getComputedStyle(el);
    if (el.scrollHeight > el.clientHeight + 1 && cs.overflowY !== 'visible') out.clipped.push([el.className, 'v', el.scrollHeight, el.clientHeight, cs.overflowY]);
    if (el.scrollWidth > el.clientWidth + 1 && cs.overflowX !== 'visible') out.clipped.push([el.className, 'h', el.scrollWidth, el.clientWidth, cs.overflowX]);
  }
  // text elements overflowing their own box
  out.textOverflow = [];
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('svg')) continue;
    const cs = getComputedStyle(el);
    if (!el.children.length && el.textContent.trim() && el.scrollWidth > el.clientWidth + 1 && cs.display !== 'inline') out.textOverflow.push([el.tagName, el.className, el.textContent.trim().slice(0, 40), el.scrollWidth, el.clientWidth]);
  }
  // elements poking past the viewport width (outside scroll regions)
  out.beyond = [];
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('.chart-scroll, .tscroll, svg') ) continue;
    const b = el.getBoundingClientRect();
    if (b.width && b.right > de.clientWidth + 1) out.beyond.push([el.tagName, el.className, Math.round(b.right)]);
  }
  // font sizes in use (HTML text) and svg text
  const sizes = {};
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'text') continue;
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own) continue;
    const s = parseFloat(getComputedStyle(el).fontSize); sizes[s] = (sizes[s] || 0) + 1;
  }
  out.sizes = sizes;
  // targets
  out.small = [];
  for (const el of document.querySelectorAll('button, a, [role=button], input, select')) {
    const b = el.getBoundingClientRect(); if (b.width < 24 || b.height < 24) out.small.push([el.tagName, el.textContent.trim().slice(0, 20), Math.round(b.width), Math.round(b.height)]);
  }
  // axis rows vs plot rows alignment
  const rows = [...document.querySelectorAll('.axis-row')].map((e) => Math.round(e.getBoundingClientRect().top));
  out.rowTops = rows.slice(0, 3).concat(rows.slice(-1));
  out.rowH = [...new Set([...document.querySelectorAll('.axis-row')].map((e) => e.getBoundingClientRect().height))];
  out.plotTop = Math.round(document.querySelector('.plot').getBoundingClientRect().top);
  out.axisH = Math.round(document.querySelector('.axis-h').getBoundingClientRect().height);
  out.fonts = [...document.fonts].map((f) => f.family + ' ' + f.weight + ' ' + f.status);
  // list rows visible
  const tb = document.querySelector('.tscroll'); out.tscroll = tb ? [tb.scrollHeight, tb.clientHeight] : null;
  const ab = document.querySelector('.as-body'); out.asScroll = ab ? [ab.scrollHeight, ab.clientHeight] : null;
  // SVG text collisions inside block rects: text wider than block
  out.blkText = [];
  for (const t of document.querySelectorAll('.plot text.t-blk')) { const b = t.getBBox(); if (b.width > 35) out.blkText.push([t.textContent, Math.round(b.width)]); }
  return out;
})()`;

const results = {};
for (const [w, h] of [[1440, 900], [1024, 768], [390, 844]]) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 500 });
  await send('Page.navigate', { url: pathToFileURL(resolve(here, 'index.html')).href });
  await sleep(700);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
  const res = await send('Runtime.evaluate', { expression: probe, returnByValue: true });
  results[w] = res.result.value ?? res;
}
writeFileSync(join(here, 'measures.json'), JSON.stringify(results, null, 1));
for (const w of Object.keys(results)) {
  const m = results[w];
  console.log(`--- ${w}px: scroll ${m.scrollW}x${m.scrollH} client ${m.clientW}x${m.clientH} hOverflow=${m.hOverflow}`);
  console.log('rects', JSON.stringify(m.rects));
  console.log('clipped', JSON.stringify(m.clipped));
  console.log('textOverflow', JSON.stringify(m.textOverflow));
  console.log('beyond', JSON.stringify(m.beyond.slice(0, 6)));
  console.log('sizes', JSON.stringify(m.sizes), 'small targets', JSON.stringify(m.small));
  console.log('rows', JSON.stringify(m.rowTops), m.rowH, 'plotTop', m.plotTop, 'axisH', m.axisH, 'tscroll', m.tscroll, 'asScroll', m.asScroll, 'blkText>35', JSON.stringify(m.blkText));
  if (w === '1440') console.log(m.fonts.join(' | '));
}
ws.close(); chrome.kill();
