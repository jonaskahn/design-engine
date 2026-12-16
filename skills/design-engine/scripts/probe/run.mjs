#!/usr/bin/env node
// design-engine · probe · run
// Renders an app screen in every device, theme and state its probe spec names, collects one record per run
// (collect.mjs), runs every check in invariants/, and writes a short summary. The screen is the truth: the checks
// read computed values, not source (core/rules.md → Screen is the truth).
//
// Usage:
//   node run.mjs <app>.probe.mjs | <spec>.json [--out <dir>] [--keep-raw] [--json] [--density compact|regular|comfortable]
//   node run.mjs --records <records.json> [--spec <spec>] [--out <dir>] [--json]
//     checks records someone else collected (a native runner, a hand-written fixture); nothing is rendered.
//
// Output: <out>/summary.json and <out>/summary.md, where <out> defaults to .design-engine/probes/<name>/ in the
// project. Raw records go to a temp folder and are deleted after the run unless --keep-raw. Only the summary stays.
// Exit: 0 nothing Floor or Hard · 1 a Floor or Hard finding · 3 not checked on screen (no Playwright or no browser):
// the summary then says so at the top and lists every check that did not run. It never says "passes".
// Needs Playwright with a browser for rendering (web pages and HTML previews of native screens). No native runners.
import { mkdirSync, writeFileSync, readFileSync, rmSync, mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname, isAbsolute, basename } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { collectInPage } from './collect.mjs';
import { scannerTables, platformMetrics } from './lib.mjs';
import * as inset from './invariants/inset.mjs';
import * as fit from './invariants/fit.mjs';
import * as target from './invariants/target.mjs';
import * as contrast from './invariants/contrast.mjs';
import * as consistency from './invariants/consistency.mjs';
import * as floating from './invariants/floating.mjs';
import * as cascade from './invariants/cascade.mjs';

export const CHECKS = [inset, fit, target, contrast, consistency, floating, cascade];
// the states every screen is asked for (plan §5); the spec says how to reach each one, or why it has none
export const STATES = ['default', 'pressed', 'selected', 'disabled', 'empty', 'loading', 'error', 'toast open', 'sheet open', 'menu open'];
const TIERS = ['floor', 'hard', 'soft'];

const defaults = (spec) => ({
  name: spec.name || 'screen',
  devices: spec.devices && spec.devices.length ? spec.devices : [{ name: 'desktop', width: 1280, height: 800 }],
  themes: spec.themes && spec.themes.length ? spec.themes : [{ name: 'light', colorScheme: 'light' }],
  states: spec.states && spec.states.length ? spec.states : [{ name: 'default' }],
});

// run every check on one record
export function checkRecord(rec, spec = {}, { density } = {}) {
  const t = scannerTables();
  const level = density || spec.density || 'regular';
  const metrics = platformMetrics(rec.platform || 'web');
  const ctx = { level, comfort: t.COMFORT[level], target: t.TARGET, consist: t.CONSIST, metrics, platformName: rec.platform || 'web', unit: (metrics && metrics.unit) || 'px', exceptions: spec.exceptions || [], bottomLine: spec.bottomLine || [] };
  const where = [rec.device, rec.theme, rec.state].filter(Boolean).join(' · ');
  return CHECKS.flatMap((c) => c.check(rec, ctx)).map((f) => ({ ...f, where }));
}

// merge findings from many runs: one line per finding, with every run it showed in
function summarize(findings, meta) {
  const merged = new Map();
  for (const f of findings) {
    const key = `${f.tier}|${f.check}|${f.el}|${f.msg}`;
    if (!merged.has(key)) merged.set(key, { ...f, where: [] });
    if (f.where && !merged.get(key).where.includes(f.where)) merged.get(key).where.push(f.where);
  }
  const list = [...merged.values()].sort((a, b) => TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier) || a.check.localeCompare(b.check));
  const counts = Object.fromEntries(TIERS.map((t) => [t, list.filter((f) => f.tier === t).length]));
  return { ...meta, counts, findings: list };
}

function markdown(s) {
  const out = [];
  if (!s.checkedOnScreen && s.source === 'records') {
    out.push(`**Not checked on screen.** ${s.reason}`, '');
    out.push(`The checks (${CHECKS.map((c) => c.id).join(', ')}) ran on ${s.planned}. They are only as true as those records.`, '');
  } else if (!s.checkedOnScreen) {
    out.push(`**Not checked on screen.** ${s.reason}`, '');
    out.push(`These checks did not run: ${CHECKS.map((c) => c.id).join(', ')}, for ${s.planned}.`, '');
  } else out.push(`Checked on screen: ${s.runs} run(s) · ${s.planned}.`, '');
  if (s.notCovered && s.notCovered.length) out.push(`States not in the spec: ${s.notCovered.join(', ')}. Add how to reach each one, or the reason the screen has none.`, '');
  // no counts when nothing ran: "Hard 0" would read as a result
  if (s.checkedOnScreen || s.source === 'records') out.push(`Floor ${s.counts.floor} · Hard ${s.counts.hard} · Soft ${s.counts.soft}`, '');
  for (const f of s.findings) out.push(`- ${f.tier.toUpperCase()} ${f.check} · ${f.el}: ${f.msg}${f.where && f.where.length ? ` (${f.where.join('; ')})` : ''}`);
  if (!s.findings.length && s.checkedOnScreen) out.push('No findings in the runs above. This covers only the devices, themes and states listed.');
  return out.join('\n') + '\n';
}

function write(s, outDir, json) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'summary.json'), JSON.stringify(s, null, 2));
  writeFileSync(join(outDir, 'summary.md'), markdown(s));
  if (json) console.log(JSON.stringify(s, null, 2)); else process.stdout.write(markdown(s));
  if (!s.checkedOnScreen && s.source !== 'records') return 3;
  return s.counts.floor || s.counts.hard ? 1 : 0;
}

async function act(page, a) {
  if (a.click) await page.click(a.click);
  else if (a.hover) await page.hover(a.hover);
  else if (a.press) { await page.hover(a.press); await page.mouse.down(); }
  else if (a.key) await page.keyboard.press(a.key);
  else if (a.fill) await page.fill(a.fill[0], a.fill[1]);
  else if (a.attr) await page.$$eval(a.attr[0], (els, [n, v]) => els.forEach((e) => (v === null ? e.removeAttribute(n) : e.setAttribute(n, v))), [a.attr[1], a.attr[2] ?? '']);
  else if (a.class) await page.$$eval(a.class[0], (els, c) => els.forEach((e) => e.classList.add(c)), a.class[1]);
  else if (a.url) await page.goto(a.url);
  if (a.wait) await page.waitForTimeout(a.wait);
}

const toUrl = (u, base) => (/^[a-z]+:\/\//i.test(u) ? u : pathToFileURL(isAbsolute(u) ? u : resolve(base, u)).href);

// render and check; `spec` is the object a generated <app>.probe.mjs exports
export async function runProbe(spec, { out, keepRaw = false, json = false, density, base = process.cwd() } = {}) {
  const d = defaults(spec);
  const outDir = resolve(out || join(process.cwd(), '.design-engine', 'probes', d.name));
  const planned = `${d.devices.length} device(s) × ${d.themes.length} theme(s) × ${d.states.length} state(s)`;
  const notCovered = STATES.filter((s) => !d.states.some((x) => x.name === s) && !(spec.noStates || {})[s]);
  const meta = { name: d.name, url: spec.url, planned, notCovered, density: density || spec.density || 'regular', when: new Date().toISOString() };
  let chromium;
  try { ({ chromium } = await import('playwright')); } catch { return write(summarize([], { ...meta, checkedOnScreen: false, source: 'none', reason: 'Playwright is not installed here, so no page was rendered.' }), outDir, json); }
  let browser;
  try { browser = await chromium.launch(); } catch (e) { return write(summarize([], { ...meta, checkedOnScreen: false, source: 'none', reason: `No browser could start (${String(e.message).split('\n')[0]}), so no page was rendered.` }), outDir, json); }
  const raw = mkdtempSync(join(tmpdir(), 'de-probe-'));
  const findings = [];
  let runs = 0;
  try {
    for (const dev of d.devices) for (const theme of d.themes) for (const state of d.states) {
      const context = await browser.newContext({ viewport: { width: dev.width, height: dev.height }, deviceScaleFactor: dev.scale || 1, colorScheme: theme.colorScheme || 'light', hasTouch: !!dev.touch });
      const page = await context.newPage();
      try {
        await page.goto(toUrl(dev.url || spec.url, base), { waitUntil: 'load' });
        for (const a of theme.actions || []) await act(page, a);
        for (const a of state.actions || []) await act(page, a);
        const rec = await page.evaluate(collectInPage, { roles: spec.roles || {}, scope: dev.frame || spec.scope || null, platform: dev.platform || spec.platform || 'web', units: spec.units || {} });
        Object.assign(rec, { device: dev.name, theme: theme.name, state: state.name, safeArea: dev.safeArea || null });
        if (dev.touch || dev.pointer === 'coarse') rec.pointer = 'coarse';
        writeFileSync(join(raw, `${runs}.json`), JSON.stringify(rec));
        findings.push(...checkRecord(rec, spec, { density }));
        runs++;
      } catch (e) {
        findings.push({ tier: 'hard', check: 'run', el: null, role: null, msg: `could not reach this state: ${String(e.message).split('\n')[0]}`, where: [dev.name, theme.name, state.name].join(' · ') });
      } finally { await context.close(); }
    }
  } finally {
    await browser.close();
    if (keepRaw) console.error(`raw records kept in ${raw}`); else rmSync(raw, { recursive: true, force: true });
  }
  return write(summarize(findings, { ...meta, checkedOnScreen: runs > 0, source: 'rendered', runs, reason: runs ? '' : 'No run reached its page.' }), outDir, json);
}

// check records collected elsewhere; the summary says plainly that the probe did not render them
export function checkRecords(records, spec = {}, { out, json = false, density } = {}) {
  const list = Array.isArray(records) ? records : [records];
  const d = defaults(spec);
  const outDir = resolve(out || join(process.cwd(), '.design-engine', 'probes', d.name));
  const findings = list.flatMap((r) => checkRecord(r, spec, { density }));
  return write(summarize(findings, { name: d.name, planned: `${list.length} given record(s)`, notCovered: [], checkedOnScreen: false, source: 'records', reason: 'These records were given to the probe; it did not render the page itself.', runs: list.length, when: new Date().toISOString() }), outDir, json);
}

async function main(argv) {
  const flag = (n) => { const i = argv.indexOf(n); return i < 0 ? null : argv.splice(i, 2)[1]; };
  const has = (n) => { const i = argv.indexOf(n); if (i < 0) return false; argv.splice(i, 1); return true; };
  if (has('-h') || has('--help')) { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 17).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); return 0; }
  const out = flag('--out'), records = flag('--records'), specPath = flag('--spec'), density = flag('--density');
  const keepRaw = has('--keep-raw'), json = has('--json');
  const loadSpec = async (p) => (p.endsWith('.json') ? JSON.parse(readFileSync(p, 'utf8')) : (await import(pathToFileURL(resolve(p)).href)).default);
  if (records) return checkRecords(JSON.parse(readFileSync(records, 'utf8')), specPath ? await loadSpec(specPath) : {}, { out, json, density });
  const p = argv[0];
  if (!p || !existsSync(p)) { console.error('usage: node run.mjs <app>.probe.mjs | <spec>.json  (or --records <records.json>)'); return 2; }
  return runProbe(await loadSpec(p), { out, keepRaw, json, density, base: dirname(resolve(p)) });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).then((c) => process.exit(c));
