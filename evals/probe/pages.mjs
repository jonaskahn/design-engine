#!/usr/bin/env node
// The probe on small pages in a real browser: what each page must give, and what it gives.
// Run on a machine with Playwright and a browser (its own, Chrome or Edge), before a release:
//   node evals/probe/pages.mjs                 every page
//   node evals/probe/pages.mjs covered text     only the cases whose name holds one of these words
//   --project <folder>                         a project that has axe-core, for the axe case
//   --keep                                     keeps the summaries and prints their folder
// Serves evals/probe/pages/ on this machine only. Exit: 0 as expected · 1 something differs · 3 no browser.
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const { runProbe } = await import('../../extras/scripts/probe/run.mjs');
const { launch } = await import('../../extras/scripts/browser.mjs');

const LIGHT = { name: 'light', colorScheme: 'light' }, DARK = { name: 'dark', colorScheme: 'dark' };
const PHONE = { name: 'phone', width: 390, height: 844 };
// code: the exit code · has: the only findings allowed, as "tier check" → how many · broken: why nobody may judge the picture · errors: how many are listed · only: the one
// state or run every finding must come from · from: the state each element's finding must come from
const CASES = [
  { name: 'normal', themes: [LIGHT, DARK], code: 0 },
  { name: 'blank', code: 3, broken: 'flat' },
  { name: 'sign-in', page: 'account', code: 3, broken: 'password' },
  { name: 'redirected', code: 3, broken: 'address' },
  { name: 'light instead of dark', page: 'light-only', themes: [DARK], code: 3, broken: 'theme' },
  { name: 'three errors', page: 'errors', code: 0, errors: 3 },
  { name: 'crash', code: 1, has: { 'hard script': 1 }, errors: 1 },
  { name: 'white and dark text on a dark photo', page: 'photo', code: 0, has: { 'cal contrast': 1 } },
  { name: 'the same under a strict content security policy', page: 'photo-csp', code: 0, has: { 'cal contrast': 1 } },
  { name: 'white text on a photo with a bright cloud', page: 'cloud', code: 0, has: { 'cal contrast': 1 } },
  { name: 'dark text on a photo below the first view', page: 'below', code: 0, has: { 'cal contrast': 1 } },
  { name: 'text on a moving ground', page: 'drift', code: 0, has: { 'unmeasured contrast': 1 } },
  { name: 'covered by a cookie bar', page: 'cookies', code: 1, has: { 'hard covered': 1 } },
  { name: 'covered only by an open dialog', page: 'dialog', code: 0 },
  { name: 'covered at a corner by a badge', page: 'badge', code: 0, has: { 'cal covered': 1 } },
  { name: 'covered by a toast, free after undo', page: 'toast', code: 1, has: { 'hard covered': 1 }, only: 'toast open',
    states: [{ name: 'default' }, { name: 'toast open', actions: [{ click: '.send' }] }, { name: 'after undo', actions: [{ click: '.send' }, { click: '.toast button' }] }] },
  { name: 'large text in a fixed button', page: 'large-fixed', devices: [PHONE], code: 0, has: { 'cal fit': 1 }, only: '320 px, text at 200% · light · default' },
  { name: 'large text in a button that grows', page: 'large-grows', devices: [PHONE], code: 0 },
  { name: 'large text, a price and a lost action', page: 'large-price', devices: [PHONE], code: 0, has: { 'cal fit': 2 }, only: '320 px, text at 200% · light · default' },
  // the page writes each of its states in a color that fails, so the finding proves that the state was on screen, there only
  { name: 'stress actions', page: 'stress', code: 1, has: { 'floor contrast': 3, 'hard fit': 1 },
    from: { 'p.is-offline': 'offline', 'p.is-waiting': 'slow answer', 'p.is-failed': 'server error', 'p.name': 'long text' },
    states: [{ name: 'default' }, { name: 'long text', actions: [{ text: ['.name', 'german'] }] },
      { name: 'offline', actions: [{ offline: true }, { click: '.btn' }, { wait: 500 }] }, { name: 'online again', actions: [{ click: '.btn' }, { wait: 500 }] },
      { name: 'slow answer', actions: [{ slow: true }, { click: '.btn' }, { wait: 500 }] },
      { name: 'server error', actions: [{ fail: '**/api/orders' }, { click: '.btn' }, { wait: 500 }] },
      { name: 'try again', actions: [{ fail: '**/api/orders' }, { click: '.btn' }, { wait: 300 }, { click: '.btn' }, { wait: 500 }] }] },
  // with axe-core (--project): the unnamed button, only while the dialog is open. Without it: said, nothing found
  { name: 'axe with a dialog open', page: 'axe', code: 0, axe: 'button-name', states: [{ name: 'default' }, { name: 'dialog open', actions: [{ click: '.btn' }] }] },
];

const argv = process.argv.slice(2);
const keep = argv.includes('--keep') && argv.splice(argv.indexOf('--keep'), 1);
const project = argv.includes('--project') ? argv.splice(argv.indexOf('--project'), 2)[1] : here;
const wanted = CASES.filter((c) => !argv.length || argv.some((w) => c.name.includes(w)));

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.js': 'text/javascript' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path === '/api/orders') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end('["Order 1042","Order 1043"]'); }
  try { const body = readFileSync(join(here, 'pages', basename(path))); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(body); } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const root = `http://127.0.0.1:${server.address().port}/`;

const { browser, name, reason } = await launch();
if (!browser) { console.log(`Not checked on screen: ${reason}. None of the ${wanted.length} pages ran.`); process.exit(3); }
console.log(`In ${name}:`);
const outDir = mkdtempSync(join(tmpdir(), 'de-probe-pages-'));
let failed = 0;
for (const c of wanted) {
  const { name: title, page = title, code, has = {}, broken = null, errors = 0, only = null, from = {}, axe = null, ...spec } = c;
  const out = join(outDir, title.replace(/\W+/g, '-'));
  let got, s;
  try {
    // one browser for all pages; each run closes only its own pages
    got = await runProbe({ name: 'fixture', url: `${root}${page}.html`, ...spec }, { out, quiet: true, base: here, project, start: async () => ({ browser: { newContext: (o) => browser.newContext(o), newPage: (o) => browser.newPage(o), close: async () => {} }, name, reason: '' }) });
    s = JSON.parse(readFileSync(join(out, 'summary.json'), 'utf8'));
  } catch (e) { failed++; console.log(`FAIL  ${title}  the probe stopped: ${e.message.split('\n')[0]}`); continue; }
  const found = {};
  for (const f of [...s.findings, ...s.notMeasured]) { const k = `${f.tier} ${f.check}`; found[k] = (found[k] || 0) + 1; }
  const why = s.broken.map((b) => b.kind).join(', ') || null;
  const same = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
  const ok = got === code && why === broken && same(found, has) && s.errors.length === errors && (!only || s.findings.every((f) => f.where.every((w) => w.endsWith(only))))
    && Object.entries(from).every(([el, state]) => s.findings.some((f) => f.el && f.el.endsWith(el) && f.where.every((w) => w.endsWith(state))))
    && (!axe || s.axe.state !== 'ran' || (!s.axe.failed.length && s.axe.findings.filter((f) => f.id === axe).map((f) => f.where.map((w) => w.split(' · ').pop()).join()).join() === 'dialog open'));
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${title}  expected code ${code}${broken ? ` (${broken})` : ''} ${JSON.stringify(has)}${errors ? ` errors ${errors}` : ''}  got ${got}${why ? ` (${why})` : ''} ${JSON.stringify(found)}${s.errors.length ? ` errors ${s.errors.length}` : ''}${axe ? ` · axe: ${s.axe.state}${s.axe.state === 'ran' ? '' : ', so this proves only that the report says so: use --project'}` : ''}`);
  if (!ok) for (const e of s.errors) console.log(`        ${e.kind}: ${e.msg} ×${e.count}`);
  if (!ok) for (const f of [...s.findings, ...s.notMeasured]) console.log(`        ${f.tier} ${f.check} · ${f.el}: ${f.msg}`);
}
await browser.close();
server.close();
if (keep) console.log(`Summaries: ${outDir}`); else rmSync(outDir, { recursive: true, force: true });
console.log(failed ? `${failed} of ${wanted.length} differ` : `All ${wanted.length} as expected`);
process.exit(failed ? 1 : 0);
