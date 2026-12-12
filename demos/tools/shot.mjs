#!/usr/bin/env node
// Render an HTML file to a PNG with headless Chrome over CDP. Zero dependencies (Node 22+).
// usage: node demos/tools/shot.mjs <in.html> <out.png> --w 1440 --h 900 [--scale 2] [--full] [--thumb <out.jpg>]
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const a = process.argv.slice(2);
const pos = a.filter((x, i) => !x.startsWith('--') && !(a[i - 1] || '').match(/^--(w|h|scale|thumb|wait)$/));
const opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
const [inp, out] = pos;
if (!inp || !out) { console.error('usage: shot.mjs <in.html> <out.png> --w N --h N [--scale 2] [--full] [--thumb out.jpg]'); process.exit(2); }
const W = +opt('w', 1440), H = +opt('h', 900), S = +opt('scale', 2), full = a.includes('--full'), wait = +opt('wait', 400);
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = mkdtempSync(join(tmpdir(), 'shot-'));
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
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: S, mobile: false });
await send('Page.navigate', { url: pathToFileURL(resolve(inp)).href });
for (let i = 0; i < 100 && !events.some(e => e.method === 'Page.loadEventFired'); i++) await sleep(100);
await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>1)', awaitPromise: true });
await sleep(wait);
let clip;
if (full) {
  const m = await send('Runtime.evaluate', { expression: 'Math.ceil(Math.max(document.documentElement.scrollHeight, document.body.scrollHeight))', returnByValue: true });
  const h = m.result.value; await send('Emulation.setDeviceMetricsOverride', { width: W, height: h, deviceScaleFactor: S, mobile: false });
  await sleep(150); clip = { x: 0, y: 0, width: W, height: h, scale: 1 };
}
const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false, ...(clip ? { clip } : {}) });
mkdirSync(dirname(resolve(out)), { recursive: true });
writeFileSync(out, Buffer.from(shot.data, 'base64'));
const errs = events.filter(e => e.method === 'Runtime.exceptionThrown' || (e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error'));
if (errs.length) console.error('page errors:', errs.length);
ws.close(); chrome.kill();
const th = opt('thumb');
if (th) { mkdirSync(dirname(resolve(th)), { recursive: true }); execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '78', '--resampleWidth', '960', out, '--out', th], { stdio: 'ignore' }); }
console.log(`${out} ${W}x${full ? 'full' : H} @${S}x`);
