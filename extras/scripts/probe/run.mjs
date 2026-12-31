#!/usr/bin/env node
// design-engine · probe · run
// Renders an app screen in every device, theme and state its probe spec names, collects one record per run
// (collect.mjs), runs every check in invariants/, and writes a short summary. The screen is the truth: the checks
// read computed values, not source (rules/build.md → Screen is the truth).
//
// Usage:
//   node run.mjs <app>.probe.mjs | <spec>.json [--out <dir>] [--keep-raw] [--json] [--density compact|regular|comfortable]
//                [--units [id,id]]
//   node run.mjs --records <records.json> [--spec <spec>] [--out <dir>] [--json] [--units [id,id]]
//     checks records someone else collected (a native runner, a hand-written fixture); nothing is rendered.
//   --units: per review unit (extras/checks/review/component.md), writes <out>/units.json (fingerprints) and
//     <out>/units/<unit>/ with nodes.json, findings.json, element crops and contact sheets (rendered runs only).
//     Ids limit it to those units. Crops are temp files: delete units/ after the gate, keep units.json.
//
// Output: <out>/summary.json and <out>/summary.md, where <out> defaults to .design-engine/probes/<name>/ in the
// project. Raw records go to a temp folder and are deleted after the run unless --keep-raw. Only the summary stays.
// Exit: 0 nothing Floor or Hard · 1 a Floor or Hard finding · 3 not checked on screen: no Playwright, no browser, or a
// picture that shows another screen than the one asked for (blank, sign-in, other address, wrong theme: picture.mjs), in
// any run. The summary then says so at the top and lists what did not run. It never says "passes".
// Needs Playwright and a browser (its own, or the installed Chrome or Edge) for rendering (web pages and HTML previews of native screens). No native runners.
import { mkdirSync, writeFileSync, readFileSync, rmSync, mkdtempSync, existsSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname, isAbsolute, basename } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { launch, notFilledIn } from '../browser.mjs';
import { collectInPage, enlargeTextInPage, hitsInPage } from './collect.mjs';
import { scannerTables, platformMetrics } from './lib.mjs';
import { decodePng } from './png.mjs';
import { shownInPage, pixelStats, wantedTone, whyBroken } from './picture.mjs';
import { listen, brokenFilesInPage, faults } from './errors.mjs';
import { measureWords } from './words.mjs';
import { askAxe, axeLines, findAxe, mergeAxe } from './axe.mjs';
import { buildUnits, writeUnits, unitNodes, rootsOf, pickInstances, padded, contactSheets, unitSelector, slug } from './units.mjs';
import * as inset from './invariants/inset.mjs';
import * as fit from './invariants/fit.mjs';
import { lostAction } from './invariants/fit.mjs';
import * as target from './invariants/target.mjs';
import * as contrast from './invariants/contrast.mjs';
import * as consistency from './invariants/consistency.mjs';
import * as floating from './invariants/floating.mjs';
import * as covered from './invariants/covered.mjs';
import * as cascade from './invariants/cascade.mjs';

export const CHECKS = [inset, fit, target, contrast, consistency, floating, covered, cascade];
// the states every screen is asked for (extras/delivery/templates/probe-spec.md); the spec says how to reach each one, or why it has none
export const STATES = ['default', 'pressed', 'selected', 'disabled', 'empty', 'loading', 'error', 'toast open', 'after undo', 'sheet open', 'menu open'];
// `cal` is ◐: shown, never counted (rules/base.md → Tiers)
const TIERS = ['floor', 'hard', 'soft', 'cal'];
// what a check could not work out (text on a photo): listed on its own, never a finding, never a pass
const UNMEASURED = 'unmeasured';

const defaults = (spec) => ({
  name: spec.name || 'screen',
  devices: spec.devices && spec.devices.length ? spec.devices : [{ name: 'desktop', width: 1280, height: 800 }],
  themes: spec.themes && spec.themes.length ? spec.themes : [{ name: 'light', colorScheme: 'light' }],
  states: spec.states && spec.states.length ? spec.states : [{ name: 'default' }],
});

// one more run: 320 px wide with text at 200%, for a page that is made for small screens too. { device } or { skip: why }
export function largeTextRun(spec, devices) {
  if (spec.largeText !== undefined && spec.largeText !== true) return { skip: spec.largeText || 'the spec turns it off' };
  const web = devices.filter((x) => (x.platform || spec.platform || 'web') === 'web' && !x.frame);
  if (!web.length) return { skip: "a native preview keeps its size: use the system's largest text on a device" };
  const small = web.find((x) => x.width <= 600);
  if (!small) return { skip: 'no device in the spec is 600 px wide or less, so the page counts as made for desktop only' };
  return { device: { name: '320 px, text at 200%', width: 320, height: 568, touch: small.touch, url: small.url, textScale: 2 } };
}

// run every check on one record
export function checkRecord(rec, spec = {}, { density } = {}) {
  const t = scannerTables();
  const level = density || spec.density || 'regular';
  const metrics = platformMetrics(rec.platform || 'web');
  const ctx = { level, comfort: t.COMFORT[level], target: t.TARGET, consist: t.CONSIST, metrics, platformName: rec.platform || 'web', unit: (metrics && metrics.unit) || 'px', exceptions: spec.exceptions || [], bottomLine: spec.bottomLine || [] };
  const where = [rec.device, rec.theme, rec.state].filter(Boolean).join(' · ');
  // padding, targets and colors are judged at the normal size
  return (rec.textScale > 1 ? [fit] : CHECKS).flatMap((c) => c.check(rec, ctx)).map((f) => ({ ...f, where }));
}

// a run whose picture nobody may judge: { where, kind, text }, or null
function brokenRun(rec, spec, state = {}) {
  const why = whyBroken(rec, { expect: [...(spec.expect || []), ...(state.expect || [])], name: `${spec.name || ''} ${spec.url || ''}` });
  return why && { ...why, where: [rec.device, rec.theme, rec.state].filter(Boolean).join(' · ') };
}
// one line per reason, with every run it holds for
function byReason(broken) {
  const by = new Map();
  for (const b of broken) by.set(b.text, { kind: b.kind, text: b.text, where: [...(by.get(b.text)?.where || []), b.where].filter(Boolean) });
  return [...by.values()];
}

// one line per error, with how often and in which runs
function byMessage(errors) {
  const by = new Map();
  for (const e of errors) {
    const k = `${e.kind}|${e.msg}`, was = by.get(k) || { kind: e.kind, msg: e.msg, count: 0, where: [] };
    by.set(k, { ...was, count: was.count + e.count, where: [...was.where, e.where] });
  }
  return [...by.values()];
}

// one line per unit for the summary: its finding counts
const byUnit = (built) => built.manifest.map((m) => ({ id: m.id, fingerprint: m.fingerprint, ...m.findings }));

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
  return { ...meta, counts, findings: list.filter((f) => f.tier !== UNMEASURED), notMeasured: list.filter((f) => f.tier === UNMEASURED) };
}

function markdown(s) {
  const out = [];
  const broken = s.broken || [];
  const pictures = broken.map((b) => `- ${b.text}${b.where.length ? ` (${b.where.join('; ')})` : ''}`);
  if (broken.length && s.checkedOnScreen) out.push(`**Not checked on screen: ${s.brokenRuns} of ${s.runs + s.brokenRuns} runs.** Give nobody these pictures to judge. Repair the way to the screen and run again:`, ...pictures, '');
  if (!s.checkedOnScreen && s.source === 'records') {
    out.push(`**Not checked on screen.** ${s.reason}`, '');
    if (broken.length) out.push(`${s.brokenRuns} of ${s.planned} shows another screen than the one asked for, so no check ran on it:`, ...pictures, '');
    out.push(`The checks (${CHECKS.map((c) => c.id).join(', ')}) ran on ${s.runs} of ${s.planned}. They are only as true as those records.`, '');
  } else if (!s.checkedOnScreen) {
    out.push(`**Not checked on screen.** ${s.reason}`, '', ...(pictures.length ? [...pictures, ''] : []));
    out.push(`These checks did not run: ${CHECKS.map((c) => c.id).join(', ')}, for ${s.planned}.`, '');
  } else out.push(`Checked on screen: ${s.runs} run(s) · ${s.planned}${s.browser ? ` · in ${s.browser}` : ''}.`, '');
  if (s.notCovered && s.notCovered.length) out.push(`States not in the spec: ${s.notCovered.join(', ')}. Add how to reach each one, or the reason the screen has none.`, '');
  if (s.largeText && s.checkedOnScreen) out.push(`Large text on a small screen: not run, ${s.largeText}.`, '');
  // no counts when nothing ran: "Hard 0" would read as a result
  if (s.checkedOnScreen || s.source === 'records') out.push(`Floor ${s.counts.floor} · Hard ${s.counts.hard} · Soft ${s.counts.soft}${s.counts.cal ? ` · ◐ ${s.counts.cal}` : ''}${s.notMeasured.length ? ` · Not measured ${s.notMeasured.length}` : ''}`, '');
  const line = (f, name) => `- ${name}${f.check} · ${f.el || 'the page'}: ${f.msg}${f.where && f.where.length ? ` (${f.where.join('; ')})` : ''}`;
  for (const f of s.findings) out.push(line(f, `${f.tier === 'cal' ? '◐' : f.tier.toUpperCase()} `));
  if (!s.findings.length && s.checkedOnScreen) out.push('No findings in the runs above. This covers only the devices, themes and states listed.');
  if (s.notMeasured.length) out.push('', '**Not measured** (neither right nor wrong until someone looks):', ...s.notMeasured.map((f) => line(f, '')));
  if (s.errors && s.errors.length) out.push('', '**Errors on the page** (listed, not counted):', ...s.errors.map((e) => `- ${e.kind}: ${e.msg}${e.count > 1 ? ` ×${e.count}` : ''} (${e.where.join('; ')})`));
  if (s.checkedOnScreen) out.push(...axeLines(s.axe));
  if (s.byUnit && s.byUnit.length) {
    out.push('', 'By unit (units.json):');
    for (const u of s.byUnit) out.push(`- ${u.id}: Floor ${u.floor} · Hard ${u.hard} · Soft ${u.soft} · fingerprint ${u.fingerprint}`);
  }
  return out.join('\n') + '\n';
}

function write(s, outDir, json, quiet = false) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'summary.json'), JSON.stringify(s, null, 2));
  writeFileSync(join(outDir, 'summary.md'), markdown(s));
  if (quiet) { /* the caller reads the files */ } else if (json) console.log(JSON.stringify(s, null, 2)); else process.stdout.write(markdown(s));
  if ((s.broken || []).length || (!s.checkedOnScreen && s.source !== 'records')) return 3;
  return s.counts.floor || s.counts.hard ? 1 : 0;
}

// the hard values of checks/stress.md that a state may ask for by name; any other string is used as it is
export const VALUES = {
  long: 'Maria-Magdalena Anna Alexandrowna Konstantinopolskaja-Featherstonehaugh von und zu Hohenlohe-Waldenburg',
  german: 'Donaudampfschifffahrtsgesellschaftskapitänsmütze',
  arabic: 'عبد الرحمن بن محمد الأنصاري الشافعي',
};
// Runs in the page: the value goes into the longest text of the element, so an icon or a counter beside it stays
export function putTextInPage(el, value) {
  if (/^(INPUT|TEXTAREA)$/.test(el.tagName)) {
    // past a framework's own setter, or it would not notice the change
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    return;
  }
  const texts = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) if (n.textContent.trim()) texts.push(n);
  const longest = texts.sort((a, b) => b.textContent.trim().length - a.textContent.trim().length)[0];
  if (longest) longest.textContent = value; else el.textContent = value;
}

// data the page asks for, not its own files; `where`: true for all of it, else an address pattern
const isData = (route) => ['fetch', 'xhr'].includes(route.request().resourceType());
const pattern = (where) => (where === true || typeof where === 'number' ? '**/*' : where);

// one action of a state or a theme; `net` remembers what the probe broke itself, so that errors.mjs doesn't list it
export async function act(page, a, net = { offline: false, failed: new Set() }) {
  if (a.click) await page.click(a.click);
  else if (a.hover) await page.hover(a.hover);
  else if (a.press) { await page.hover(a.press); await page.mouse.down(); }
  else if (a.key) await page.keyboard.press(a.key);
  else if (a.fill) await page.fill(a.fill[0], a.fill[1]);
  else if (a.attr) await page.$$eval(a.attr[0], (els, [n, v]) => els.forEach((e) => (v === null ? e.removeAttribute(n) : e.setAttribute(n, v))), [a.attr[1], a.attr.length > 2 ? a.attr[2] : '']);
  else if (a.class) await page.$$eval(a.class[0], (els, c) => els.forEach((e) => e.classList.add(c)), a.class[1]);
  else if (a.url) await page.goto(a.url);
  else if (a.reload) await page.reload({ waitUntil: 'load' });
  else if (a.text) await page.$eval(a.text[0], putTextInPage, VALUES[a.text[1]] || a.text[1]);
  else if (a.offline !== undefined) {
    net.offline = !!a.offline;
    await page.context().setOffline(net.offline);
  } else if (a.slow) {
    const [where, ms] = Array.isArray(a.slow) ? a.slow : [a.slow, typeof a.slow === 'number' ? a.slow : 3000];
    await page.route(pattern(where), async (route) => {
      if (isData(route)) await new Promise((r) => setTimeout(r, ms || 3000));
      // the page may be closed by now: then nobody waits for the answer
      await route.fallback().catch(() => {});
    });
  } else if (a.fail) {
    let left = 1; // one request: a retry gets the real answer
    await page.route(pattern(a.fail), async (route) => {
      if (!left || !isData(route)) return route.fallback().catch(() => {});
      left--;
      const from = route.request().headers().origin;
      net.failed.add(route.request().url());
      return route.fulfill({ status: 500, contentType: 'application/json', headers: from ? { 'access-control-allow-origin': from, 'access-control-allow-credentials': 'true' } : {}, body: '{"error":"stress test"}' }).catch(() => {});
    });
  }
  if (a.wait) await page.waitForTimeout(a.wait);
}

// crop up to three instances of each unit in this run (page coordinates; the page is at its top when collected)
async function cropUnits(page, rec, outDir, only, crops) {
  const page_ = { w: rec.scroll ? rec.scroll.w : rec.viewport.w, h: rec.scroll ? rec.scroll.h : rec.viewport.h };
  for (const [id, nodes] of unitNodes(rec)) {
    if (only.length && !only.includes(id)) continue;
    const dir = join(outDir, 'units', slug(id));
    mkdirSync(dir, { recursive: true });
    const picks = pickInstances(rootsOf(nodes));
    for (let i = 0; i < picks.length; i++) {
      const file = `${slug(rec.device)}-${slug(rec.theme)}-${slug(rec.state)}-${i}.png`;
      await page.screenshot({ path: join(dir, file), clip: padded(picks[i].box, 16, page_), fullPage: true, animations: 'disabled', caret: 'hide' });
      crops.push({ id, file, state: rec.state, theme: rec.theme, device: rec.device });
    }
  }
}

// reach each unit's own interaction states (spec.units[id].states) on its first instance, collect and crop
async function unitStates(page, spec, ctx, only, outDir, crops) {
  const recs = [];
  for (const [id, v] of Object.entries(spec.units || {})) {
    if (typeof v !== 'object' || !v.states || (only.length && !only.includes(id))) continue;
    const loc = page.locator(unitSelector(id, spec)).first();
    for (const st of v.states) {
      if ((spec.noStates || {})[`${id} ${st}`]) continue;
      try {
        if (st === 'hover') await loc.hover();
        else if (st === 'focus') await loc.focus();
        else if (st === 'pressed') { await loc.hover(); await page.mouse.down(); }
        const rec = await page.evaluate(collectInPage, ctx.collect);
        Object.assign(rec, ctx.meta, { state: `${id} ${st}` });
        recs.push(rec);
        const box = await loc.boundingBox();
        if (box) {
          const dir = join(outDir, 'units', slug(id));
          mkdirSync(dir, { recursive: true });
          const file = `${slug(rec.device)}-${slug(rec.theme)}-${slug(st)}-0.png`;
          await page.screenshot({ path: join(dir, file), clip: padded({ x: box.x, y: box.y, w: box.width, h: box.height }), animations: 'disabled', caret: 'hide' });
          crops.push({ id, file, state: st, theme: rec.theme, device: rec.device });
        }
      } catch (e) {
        recs.push({ error: `could not reach ${id} ${st}: ${String(e.message).split('\n')[0]}`, ...ctx.meta, state: `${id} ${st}`, nodes: [] });
      } finally {
        await page.mouse.up().catch(() => {});
        await page.mouse.move(0, 0).catch(() => {});
        await page.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur()).catch(() => {});
      }
    }
  }
  return recs;
}

// contact sheets from the crops: a local HTML grid, screenshotted in the same browser (no new dependency)
async function sheets(browser, outDir, crops) {
  const byUnit = new Map();
  for (const c of crops) { if (!byUnit.has(c.id)) byUnit.set(c.id, []); byUnit.get(c.id).push(c); }
  const made = {};
  for (const [id, list] of byUnit) {
    const dir = join(outDir, 'units', slug(id));
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    made[id] = [];
    try {
      for (const [i, html] of contactSheets(id, list).entries()) {
        const file = join(dir, `sheet-${i + 1}.html`);
        writeFileSync(file, html);
        await page.goto(pathToFileURL(file).href);
        await page.screenshot({ path: join(dir, `sheet-${i + 1}.png`), fullPage: true });
        rmSync(file, { force: true });
        made[id].push(`sheet-${i + 1}.png`);
      }
    } finally { await page.close(); }
  }
  return made;
}

// tries a click on every control, on paper: what would answer at its middle and corners (invariants/covered.mjs)
async function tryClicks(page, rec) {
  try {
    const said = await page.evaluate(hitsInPage, rec.nodes.filter((n) => n.interactive && !n.disabled).map((n) => n.id));
    for (const [id, v] of Object.entries(said)) Object.assign(rec.nodes[id], v);
  } catch (e) { rec.hitsFailed = String(e.message).split('\n')[0].slice(0, 80); }
}

// what the picture shows, read before anything is judged: facts from the page, colors from a screenshot of the viewport
async function lookAt(page, scope, proof) {
  const facts = await page.evaluate(shownInPage, { scope, proof });
  const shot = await page.screenshot({ caret: 'hide', scale: 'css' }).catch(() => null);
  return { ...facts, ...pixelStats(shot && decodePng(shot), facts.frame) };
}

const toUrl = (u, base) => (/^[a-z]+:\/\//i.test(u) ? u : pathToFileURL(isAbsolute(u) ? u : resolve(base, u)).href);

// render and check; `spec` is the object a generated <app>.probe.mjs exports. `quiet` prints nothing, `start` starts another browser (tests),
// `project` is a second folder to look for axe-core in, beside the one the spec lies in
export async function runProbe(spec, { out, keepRaw = false, json = false, density, base = process.cwd(), units = null, quiet = false, start = launch, project = process.cwd() } = {}) {
  const d = defaults(spec);
  const outDir = resolve(out || join(process.cwd(), '.design-engine', 'probes', d.name));
  const large = largeTextRun(spec, d.devices);
  const jobs = d.devices.flatMap((dev) => d.themes.flatMap((theme) => d.states.map((state) => ({ dev, theme, state }))));
  if (large.device) jobs.push({ dev: large.device, theme: d.themes[0], state: d.states.find((s) => !(s.actions || []).length) || { name: 'default' } });
  const planned = `${d.devices.length} device(s) × ${d.themes.length} theme(s) × ${d.states.length} state(s)${large.device ? ' + 320 px with text at 200%' : ''}`;
  const notCovered = STATES.filter((s) => !d.states.some((x) => x.name === s) && !(spec.noStates || {})[s]);
  const meta = { name: d.name, url: spec.url, planned, notCovered, ...(large.skip ? { largeText: large.skip } : {}), density: density || spec.density || 'regular', when: new Date().toISOString() };
  const { browser, name: browserName, reason } = await start();
  if (browser) meta.browser = browserName;
  if (!browser) return write(summarize([], { ...meta, checkedOnScreen: false, source: 'none', reason: `${reason}, so no page was rendered.` }), outDir, json, quiet);
  const raw = mkdtempSync(join(tmpdir(), 'de-probe-'));
  const findings = [], records = [], crops = [], broken = [], errors = [], axeSaid = [];
  const axe = findAxe([base, project]);
  const only = Array.isArray(units) ? units : [];
  let runs = 0, template = '';
  try {
    for (const { dev, theme, state } of jobs) {
      const context = await browser.newContext({ viewport: { width: dev.width, height: dev.height }, deviceScaleFactor: dev.scale || 1, colorScheme: theme.colorScheme || 'light', hasTouch: !!dev.touch });
      const page = await context.newPage();
      const net = { offline: false, failed: new Set() };
      const heard = listen(page, net), where = [dev.name, theme.name, state.name].join(' · ');
      let files = [];
      try {
        let asked = toUrl(dev.url || spec.url, base), address = null;
        await page.goto(asked, { waitUntil: 'load' });
        for (const a of theme.actions || []) await act(page, a, net);
        for (const a of state.actions || []) {
          // from the first click on, the state itself may lead to another address: judge the one it started from
          if (a.url) { asked = a.url; address = null; } else if ((a.click || a.key) && address === null) address = page.url();
          await act(page, a, net);
          // a new load forgets a theme that was set by hand
          if (a.reload) for (const t of (theme.actions || []).filter((x) => !x.url)) await act(page, t, net);
        }
        // the first picture: let late data, and the way to a sign-in page, happen before anything is read
        if (!(state.actions || []).length) await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});
        const holes = await notFilledIn(page);
        if (holes) { template = holes; continue; }
        const collect = { roles: spec.roles || {}, scope: dev.frame || spec.scope || null, platform: dev.platform || spec.platform || 'web', units: spec.units || {}, main: spec.mainAction || null };
        const wants = spec.themes && spec.themes.length ? wantedTone(theme) : null;
        let rec, bad, before = null;
        if (dev.textScale) {
          before = await page.evaluate(collectInPage, collect);
          await tryClicks(page, before);
          await page.evaluate(enlargeTextInPage, dev.textScale);
          await page.waitForTimeout(300);
          collect.textScale = dev.textScale;
        }
        for (let tries = 0; tries < 4; tries++) {
          rec = await page.evaluate(collectInPage, collect);
          await tryClicks(page, rec);
          Object.assign(rec, { device: dev.name, theme: theme.name, state: state.name, safeArea: dev.safeArea || null });
          if (dev.touch || dev.pointer === 'coarse') rec.pointer = 'coarse';
          if (before) Object.assign(rec, { textScale: dev.textScale, lostAction: lostAction(before, rec) });
          rec.shown = { ...await lookAt(page, collect.scope, state.proof ?? spec.proof), asked, ...(address ? { address } : {}), wants };
          bad = brokenRun(rec, spec, state);
          // an app may still be drawing its first picture, or fading to its theme
          if (!bad || !['flat', 'empty', 'theme', 'proof'].includes(bad.kind)) break;
          if (tries < 3) await page.waitForTimeout(500);
        }
        if (bad) files = await page.evaluate(brokenFilesInPage);
        const stop = bad && ['flat', 'empty'].includes(bad.kind) && faults(heard, files, asked).find((f) => f.stops);
        // seen on screen, and the fault is the app's: a finding, not a picture of something else
        if (stop) { findings.push({ tier: 'hard', check: 'script', el: null, role: null, msg: `the page stays empty: ${stop.msg} · nothing else was checked in this run`, where }); runs++; continue; }
        if (bad) { broken.push(bad); continue; }
        // what may be gone in a moment (a toast) comes first
        const cut = units && !dev.textScale;
        if (cut) { records.push(rec); await cropUnits(page, rec, outDir, only, crops); }
        files = await page.evaluate(brokenFilesInPage);
        if (!dev.textScale) {
          await measureWords(page, rec);
          if (axe) axeSaid.push(...[].concat(await askAxe(page, axe, collect.scope, where)));
        }
        writeFileSync(join(raw, `${runs}.json`), JSON.stringify(rec));
        findings.push(...checkRecord(rec, spec, { density }));
        runs++;
        if (cut) {
          if (state.name === 'default') {
            const ctx = { collect,
              meta: { device: dev.name, theme: theme.name, safeArea: dev.safeArea || null, ...(rec.pointer === 'coarse' ? { pointer: 'coarse' } : {}) } };
            for (const r of await unitStates(page, spec, ctx, only, outDir, crops)) {
              if (r.error) { findings.push({ tier: 'hard', check: 'run', el: null, role: null, msg: r.error, where: [dev.name, theme.name, r.state].join(' · ') }); continue; }
              findings.push(...checkRecord(r, spec, { density }));
              records.push(r);
            }
          }
        }
      } catch (e) {
        findings.push({ tier: 'hard', check: 'run', el: null, role: null, msg: `could not reach this state: ${String(e.message).split('\n')[0]}`, where });
      } finally {
        errors.push(...faults(heard, files, toUrl(dev.url || spec.url, base)).map((f) => ({ ...f, where })));
        await context.close();
      }
    }
    if (units && runs) {
      const made = await sheets(browser, outDir, crops);
      const built = buildUnits(records, findings, spec, { only });
      for (const m of built.manifest) { m.crops = crops.filter((c) => c.id === m.id).map((c) => c.file); m.sheets = made[m.id] || []; }
      writeUnits(outDir, built, { name: d.name, when: meta.when, checkedOnScreen: true, source: 'rendered' });
      meta.byUnit = byUnit(built);
    }
  } finally {
    await browser.close();
    if (keepRaw) console.error(`raw records kept in ${raw}`); else rmSync(raw, { recursive: true, force: true });
  }
  // a run on an unfilled page never counts as checked; next to runs that did work it is a state nobody reached
  if (template && runs) findings.push({ tier: 'hard', check: 'run', el: null, role: null, msg: `could not reach every state: ${template}`, where: '' });
  const reason_ = runs ? '' : template ? `${template}.` : broken.length ? 'No run showed the screen it should. Give nobody these pictures to judge; repair the way to the screen and run again.' : 'No run reached its page.';
  return write(summarize(findings, { ...meta, checkedOnScreen: runs > 0, source: 'rendered', runs, broken: byReason(broken), brokenRuns: broken.length, errors: byMessage(errors), axe: mergeAxe(axe, axeSaid, findings), reason: reason_ }), outDir, json, quiet);
}

// check records collected elsewhere; the summary says plainly that the probe did not render them
export function checkRecords(records, spec = {}, { out, json = false, density, units = null, quiet = false } = {}) {
  const given = Array.isArray(records) ? records : [records];
  const why = given.map((r) => brokenRun(r, spec, (spec.states || []).find((s) => s.name === r.state)));
  const broken = why.filter(Boolean), list = given.filter((r, i) => !why[i]);
  const d = defaults(spec);
  const outDir = resolve(out || join(process.cwd(), '.design-engine', 'probes', d.name));
  const findings = list.flatMap((r) => checkRecord(r, spec, { density }));
  // no crops: nothing was rendered here; units.json says so
  let units_ = null;
  if (units) {
    const built = buildUnits(list, findings, spec, { only: Array.isArray(units) ? units : [] });
    writeUnits(outDir, built, { name: d.name, when: new Date().toISOString(), checkedOnScreen: false, source: 'records' });
    units_ = byUnit(built);
  }
  return write(summarize(findings, { ...(units_ ? { byUnit: units_ } : {}), name: d.name, planned: `${given.length} given record(s)`, broken: byReason(broken), brokenRuns: broken.length, notCovered: [], checkedOnScreen: false, source: 'records', reason: 'These records were given to the probe; it did not render the page itself.', runs: list.length, when: new Date().toISOString() }), outDir, json, quiet);
}

async function main(argv) {
  const flag = (n) => { const i = argv.indexOf(n); return i < 0 ? null : argv.splice(i, 2)[1]; };
  const has = (n) => { const i = argv.indexOf(n); if (i < 0) return false; argv.splice(i, 1); return true; };
  if (has('-h') || has('--help')) { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1).filter((l, i, all) => i < all.findIndex((x) => x.startsWith('import '))).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); return 0; }
  const out = flag('--out'), records = flag('--records'), specPath = flag('--spec'), density = flag('--density');
  const keepRaw = has('--keep-raw'), json = has('--json');
  // --units alone means every unit; --units a,b limits it
  let units = null;
  const ui = argv.indexOf('--units');
  if (ui >= 0) {
    const next = argv[ui + 1];
    const ids = next && !next.startsWith('--') && !/\.(mjs|js|json)$/.test(next) ? next : null;
    argv.splice(ui, ids ? 2 : 1);
    units = ids ? ids.split(',').map((x) => x.trim()).filter(Boolean) : true;
  }
  const loadSpec = async (p) => (p.endsWith('.json') ? JSON.parse(readFileSync(p, 'utf8')) : (await import(pathToFileURL(resolve(p)).href)).default);
  if (records) return checkRecords(JSON.parse(readFileSync(records, 'utf8')), specPath ? await loadSpec(specPath) : {}, { out, json, density, units });
  const p = argv[0];
  if (!p || !existsSync(p)) { console.error('usage: node run.mjs <app>.probe.mjs | <spec>.json  (or --records <records.json>)'); return 2; }
  return runProbe(await loadSpec(p), { out, keepRaw, json, density, base: dirname(resolve(p)), units });
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) main(process.argv.slice(2)).then((c) => process.exit(c));
