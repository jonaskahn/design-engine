#!/usr/bin/env node
// design-engine · sheet-check
// Keeps the component sheet (extras/elements/component-sheet.md) in step with the design: catalog coverage, states per
// component, the token block against DESIGN.md, and forced states that share a selector with their real one.
// An HTML sheet is read from its source. A native page (extras/elements/component-page.md) has no such source: --url reads
// it in a browser, as the framework drew it. Whether either looks right on screen is the probe's job (extras/scripts/probe/).
//
// Usage:
//   node sheet-check.mjs <previews/components.html> [--design <DESIGN.md>] [--surface <surface>] [--catalog <md>] [--json]
//   node sheet-check.mjs --url <http://localhost:5173/component-page.html> [the same options]   a native page, running
//   node sheet-check.mjs --shipped <build folder>              after a production build: fails when the page is in it
//   node sheet-check.mjs --print-tokens --design <DESIGN.md>   prints the token block to paste between the markers
// Exit: 0 no Hard finding · 1 a Hard finding · 2 bad input · 3 nothing was rendered.
import { readFileSync, readdirSync, existsSync, realpathSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

// ---------- catalog: the table under "## Catalog" ----------
export function readCatalog(md) {
  const part = md.split(/^## Catalog\s*$/m)[1]?.split(/^## /m)[0] || '';
  const rows = [];
  for (const line of part.split('\n')) {
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length !== 6 || cells[0] === 'id' || /^-+$/.test(cells[0])) continue;
    const [id, group, tier, coreOn, states] = cells;
    rows.push({ id, group, tier, coreOn: coreOn.split(/\s+/).filter(Boolean), states: states.split(/\s+/).filter(Boolean) });
  }
  return rows;
}

// Windows line endings and a byte-order mark read like any other file
const readText = (p) => readFileSync(p, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');

// ---------- DESIGN.md: front matter (nested maps of scalars) and the Components index ----------
export function readDesign(md) {
  const fm = md.match(/^---\n([\s\S]*?)\n---/);
  const root = {};
  if (fm) {
    const stack = [{ indent: -1, obj: root }];
    for (const raw of fm[1].split('\n')) {
      if (!raw.trim() || raw.trim().startsWith('#')) continue;
      const indent = raw.match(/^ */)[0].length;
      const m = raw.trim().match(/^([\w.-]+)\s*:\s*(.*)$/);
      if (!m) continue;
      while (stack.length > 1 && indent <= stack[stack.length - 1].indent) stack.pop();
      const parent = stack[stack.length - 1].obj;
      const value = m[2].replace(/\s+#.*$/, '').trim();
      if (value === '') { parent[m[1]] = {}; stack.push({ indent, obj: parent[m[1]] }); }
      else parent[m[1]] = value.replace(/^["']|["']$/g, '');
    }
  }
  const index = [];
  const comp = md.split(/^## Components\s*$/m)[1]?.split(/^## /m)[0] || '';
  for (const line of comp.split('\n')) {
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length < 4 || cells[0] === 'component' || /^-+$/.test(cells[0])) continue;
    const link = cells[1].match(/\]\(([^)]+)\)/);
    index.push({ name: cells[0].toLowerCase().replace(/\s+/g, '-'), file: link ? link[1] : null, status: cells[3].toLowerCase() });
  }
  return { tokens: root, index };
}

// ---------- the sheet ----------
const norm = (v) => String(v).trim().replace(/^["']|["']$/g, '').replace(/\s+/g, ' ').toLowerCase();
const firstFamily = (v) => norm(v).split(',')[0].trim().replace(/^["']|["']$/g, '');

export function readSheet(html) {
  const sections = new Map();
  const starts = [...html.matchAll(/<section\b[^>]*\bdata-component="([^"]+)"/g)];
  starts.forEach((m, i) => {
    const body = html.slice(m.index, i + 1 < starts.length ? starts[i + 1].index : html.length);
    const states = new Set([...body.matchAll(/\bdata-state="([^"]+)"/g)].flatMap((s) => s[1].split(/\s+/)));
    if (sections.has(m[1])) sections.get(m[1]).dup = true;
    else sections.set(m[1], { states });
  });
  const leftOut = new Map([...html.matchAll(/<li\b[^>]*\bdata-left-out="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)].map((m) => [m[1], m[2].replace(/<[^>]+>/g, '').trim()]));
  const css = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
  const block = css.match(/\/\*\s*tokens:begin[\s\S]*?\*\/([\s\S]*?)\/\*\s*tokens:end\s*\*\//);
  const vars = new Map();
  if (block) {
    for (const m of block[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      if (vars.has(m[1])) continue; // the first (base :root) value wins; theme overrides come later
      const ld = m[2].trim().match(/^light-dark\(\s*([^,]+?)\s*,\s*([^)]+?)\s*\)$/);
      vars.set(m[1], ld ? { light: ld[1], dark: ld[2] } : { light: m[2].trim(), dark: null });
    }
  }
  const forcedMarkup = new Set([...html.matchAll(/\bdata-force="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)));
  const rules = [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{/g)].map((m) => m[1].trim());
  return { sections, leftOut, vars, hasBlock: !!block, forcedMarkup, rules, header: /Generated from DESIGN\.md/.test(html.replace(/<style\b[\s\S]*?<\/style>|<script\b[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, '')) };
}

// ---------- a native page, as the browser shows it ----------
// Runs in the page. Only `.sheet-state` marks a state here: UI kits write their own data-state ("closed", "checked").
export function readPageInPage() {
  const still = document.createElement('style');
  still.textContent = '*, *::before, *::after { transition: none !important; animation: none !important; }';
  document.head.append(still);
  const LOOK = ['color', 'backgroundColor', 'backgroundImage', 'borderTopColor', 'borderTopWidth', 'borderBottomColor', 'outlineStyle', 'outlineColor', 'outlineWidth', 'boxShadow', 'textDecorationLine', 'textDecorationColor', 'opacity', 'filter', 'transform', 'translate', 'scale'];
  const look = (el) => [el, ...el.querySelectorAll('*')].map((e) => { const cs = getComputedStyle(e); return LOOK.map((k) => cs[k]).join('|'); }).join('\n');
  const parts = [...document.querySelectorAll('section[data-component]')].map((s) => {
    const marks = [...s.querySelectorAll('.sheet-state[data-state]')], same = [];
    for (const mark of marks) for (const el of [mark, ...mark.querySelectorAll('[data-force]')]) {
      const force = el.getAttribute('data-force');
      if (!force) continue;
      // the same element with the force off: what it shows without the state
      if (force === 'focus') el.focus?.({ focusVisible: true });
      const on = look(el);
      if (force === 'focus') el.blur?.();
      el.removeAttribute('data-force');
      const off = look(el);
      el.setAttribute('data-force', force);
      if (on === off) same.push(force);
    }
    return { id: s.dataset.component, states: marks.flatMap((m) => m.dataset.state.split(/\s+/)), empty: marks.filter((m) => ![...m.children].some((c) => !c.matches('.sheet-label') && c.getBoundingClientRect().height > 0)).map((m) => m.dataset.state), same };
  });
  still.remove();
  return { marked: !!document.querySelector('[data-component-page]'), parts, leftOut: [...document.querySelectorAll('li[data-left-out]')].map((l) => [l.dataset.leftOut, l.textContent.trim()]), title: document.title, says: document.body.innerText.trim().slice(0, 120) };
}
export function pageOf(read) {
  const sections = new Map();
  for (const p of read.parts) {
    if (sections.has(p.id)) sections.get(p.id).dup = true;
    else sections.set(p.id, { states: new Set(p.states), empty: p.empty, same: p.same });
  }
  return { rendered: true, marked: read.marked, sections, leftOut: new Map(read.leftOut) };
}

// ---------- the shipped app must not hold the page ----------
export function pageIn(folder) {
  const found = [];
  const look = (dir) => { for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!/^(?:node_modules|cache|\.git)$/.test(e.name)) look(p); }
    else if (/\.(?:[cm]?js|html?|json|map|css)$/.test(e.name) && readFileSync(p, 'utf8').includes('data-component-page')) found.push(p);
  } };
  look(folder);
  return found;
}

// ---------- the token block, generated from DESIGN.md (the only way it should be written) ----------
const TYPE_PROPS = { fontFamily: 'family', fontSize: 'size', fontWeight: 'weight', lineHeight: 'leading', letterSpacing: 'tracking' };
export function tokenBlock(design) {
  const t = design.tokens;
  const colors = t.colors || {};
  const out = [`/* tokens:begin — generated from DESIGN.md ${t.settings?.status || 'draft'}; never edit by hand */`, ':root {', '  color-scheme: light dark;'];
  for (const [k, v] of Object.entries(colors)) {
    if (k.endsWith('-dark') && colors[k.slice(0, -5)] !== undefined) continue;
    const d = colors[`${k}-dark`];
    out.push(d !== undefined ? `  --color-${k}: light-dark(${v}, ${d});` : `  --color-${k}: ${v};`);
  }
  for (const [k, v] of Object.entries(t.typography || {})) if (v && typeof v === 'object') for (const [p, s] of Object.entries(TYPE_PROPS)) if (v[p] !== undefined) out.push(`  --type-${k}-${s}: ${v[p]};`);
  for (const [k, v] of Object.entries(t.rounded || {})) out.push(`  --radius-${k}: ${v};`);
  for (const [k, v] of Object.entries(t.spacing || {})) out.push(`  --space-${k}: ${v};`);
  out.push('}', ':root[data-theme=light] { color-scheme: light; }', ':root[data-theme=dark] { color-scheme: dark; }', '/* tokens:end */');
  return out.join('\n');
}

// the real pseudo-class or attribute each forced state stands for
const REAL = { hover: /:hover\b/, focus: /:focus(?:-visible|-within)?\b/, pressed: /:active\b|\[aria-pressed/, open: /\[open\]|:popover-open|:open\b/, checked: /:checked\b|\[aria-checked/, selected: /\[aria-selected|\[aria-current|\[aria-pressed|:checked\b/, visited: /:visited\b/ };

export function check({ catalog, design, sheet, surface }) {
  const findings = [];
  const add = (tier, id, el, msg) => findings.push({ tier, id, el, msg });
  const total = () => ({ counts: { hard: findings.filter((f) => f.tier === 'hard').length, soft: findings.filter((f) => f.tier === 'soft').length }, sections: sheet.sections.size, leftOut: sheet.leftOut.size, findings });
  const want = catalog.filter((c) => c.tier === 'core' || (surface && c.tier === 'use' && c.coreOn.includes(surface)));
  for (const c of want) {
    if (sheet.sections.has(c.id)) continue;
    if (sheet.leftOut.has(c.id)) { if (!sheet.leftOut.get(c.id)) add('hard', 'sheet-left-out-reason', c.id, 'left out with no reason'); continue; }
    add('hard', 'sheet-missing', c.id, `${c.tier === 'core' ? 'core' : `core on ${surface}`} component has no section and no left-out reason`);
  }
  for (const [id, reason] of sheet.leftOut) if (!reason) add('hard', 'sheet-left-out-reason', id, 'left out with no reason');
  const byId = new Map(catalog.map((c) => [c.id, c]));
  for (const [id, s] of sheet.sections) {
    if (s.dup) add('soft', 'sheet-duplicate', id, 'two sections for one component');
    const c = byId.get(id);
    if (!c || c.tier === 'out') continue;
    const missing = c.states.filter((st) => !s.states.has(st));
    if (missing.length) add('soft', 'sheet-state-missing', id, `states not shown: ${missing.join(', ')}`);
  }
  // Components index: every web component of the library has a section
  if (design) {
    for (const row of design.index) {
      if (row.status === 'removed') continue;
      if (row.platforms && !row.platforms.includes('web')) continue;
      if (!sheet.sections.has(row.name) && !sheet.leftOut.has(row.name)) add('hard', 'sheet-index-missing', row.name, 'in the Components index, not on the sheet');
    }
  }
  // a native page has the app's own theme and its real rules: no pasted tokens, no forced selectors to compare
  if (sheet.rendered) {
    if (!sheet.marked) add('hard', 'page-unmarked', 'page', 'no data-component-page on its root: --shipped cannot find it in a build');
    for (const [id, s] of sheet.sections) {
      if (s.empty.length) add('hard', 'page-state-empty', id, `nothing is drawn for: ${[...new Set(s.empty)].join(', ')}`);
      if (s.same.length) add('soft', 'page-state-same', id, `looks the same with and without: ${[...new Set(s.same)].join(', ')}. No style for it, or data-force sits on the wrong element`);
    }
    return total();
  }
  // tokens
  if (!sheet.hasBlock) add('hard', 'sheet-no-token-block', 'tokens', 'no /* tokens:begin */ … /* tokens:end */ block');
  if (design && sheet.hasBlock) {
    const t = design.tokens;
    const expect = new Map();
    const colors = t.colors || {};
    for (const [k, v] of Object.entries(colors)) {
      if (k.endsWith('-dark') && colors[k.slice(0, -5)] !== undefined) continue;
      expect.set(`--color-${k}`, { light: v, dark: colors[`${k}-dark`] ?? null, kind: 'color' });
    }
    for (const [k, v] of Object.entries(t.rounded || {})) expect.set(`--radius-${k}`, { light: v });
    for (const [k, v] of Object.entries(t.spacing || {})) expect.set(`--space-${k}`, { light: v });
    for (const [k, v] of Object.entries(t.typography || {})) if (v && typeof v === 'object') for (const [p, s] of Object.entries(TYPE_PROPS)) if (v[p] !== undefined) expect.set(`--type-${k}-${s}`, { light: v[p], kind: p === 'fontFamily' ? 'family' : '' });
    for (const [name, e] of expect) {
      const got = sheet.vars.get(name);
      if (!got) { add('soft', 'sheet-token-missing', name, 'DESIGN.md token not in the sheet\'s token block'); continue; }
      const same = (a, b) => (e.kind === 'family' ? firstFamily(a) === firstFamily(b) : norm(a) === norm(b));
      if (!same(got.light, e.light)) add('hard', 'sheet-token-drift', name, `sheet ${got.light}, DESIGN.md ${e.light}`);
      if (e.dark && (!got.dark || !same(got.dark, e.dark))) add('hard', 'sheet-token-drift', name, `dark: sheet ${got.dark || 'none'}, DESIGN.md ${e.dark}`);
    }
    for (const name of sheet.vars.keys()) if (/^--(?:color|radius|space|type)-/.test(name) && !expect.has(name)) add('hard', 'sheet-token-unknown', name, 'in the token block with no DESIGN.md token: a value typed by hand');
  }
  // forced states: same selector list as the real state, and styled at all
  for (const sel of sheet.rules) {
    for (const m of sel.matchAll(/\[data-force[~*|]?=["']?(\w+)["']?\]/g)) {
      const real = REAL[m[1]];
      const lists = sel.split(/,(?![^(]*\))/);
      const own = lists.find((s) => s.includes(m[0])) || sel;
      if (real && !real.test(own)) add('hard', 'sheet-force-unpaired', sel.slice(0, 80), `forced "${m[1]}" not in the same selector as its real state`);
    }
  }
  for (const f of sheet.forcedMarkup) if (!sheet.rules.some((s) => new RegExp(`\\[data-force[~*|]?=["']?${f}\\b`).test(s))) add('soft', 'sheet-force-unstyled', f, 'data-force used in markup, no rule styles it');
  if (!sheet.header) add('soft', 'sheet-header', 'header', 'no "Generated from DESIGN.md <status>" line');
  return total();
}

// starts a browser, reads the running page; { page } or { reason } why there is none to judge
export async function openPage(url, start) {
  const { launch, notFilledIn } = await import('./browser.mjs');
  const { browser, reason } = await (start || launch)();
  if (!browser) return { reason };
  try {
    const tab = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await tab.goto(url);
    // the framework draws after the page has loaded, and a dev server may load it a second time: ask until it is there twice
    for (let n = 0, there = 0; n < 50 && there < 2; n++) { there = (await tab.evaluate(partsInPage).catch(() => 0)) ? there + 1 : 0; await tab.waitForTimeout(200); }
    const holes = await notFilledIn(tab);
    if (holes) return { reason: holes };
    const read = await tab.evaluate(readPageInPage);
    if (!read.parts.length) return { reason: `no section[data-component] at ${url}. The page shows: "${read.says || read.title || 'nothing'}"` };
    return { page: pageOf(read) };
  } catch (e) {
    return { reason: `${url} did not open (${String(e.message).split('\n')[0]})` };
  } finally { await browser.close(); }
}
export function partsInPage() { return document.querySelectorAll('section[data-component]').length; }

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const args = process.argv.slice(2);
  const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
  const json = args.includes('--json');
  if (args.includes('--print-tokens')) {
    const p = opt('--design') || ['DESIGN.md', 'docs/DESIGN.md', 'design/DESIGN.md'].find((f) => existsSync(f));
    if (!p || !existsSync(p)) { console.error('usage: sheet-check.mjs --print-tokens --design DESIGN.md'); process.exit(2); }
    console.log(tokenBlock(readDesign(readText(p))));
    process.exit(0);
  }
  const shipped = opt('--shipped');
  if (args.includes('--shipped')) {
    if (!shipped || !existsSync(shipped) || !statSync(shipped).isDirectory()) { console.error('usage: sheet-check.mjs --shipped <build folder>'); process.exit(2); }
    const found = pageIn(shipped);
    console.log(found.length ? `The component page is in the build:\n${found.slice(0, 8).map((f) => `- ${f}`).join('\n')}` : `The component page is not in ${shipped}`);
    process.exit(found.length ? 1 : 0);
  }
  const url = opt('--url');
  const sheetPath = url || args.find((a, i) => !a.startsWith('--') && !['--design', '--surface', '--catalog'].includes(args[i - 1]));
  if (args.includes('--url') && !/^(?:https?|file):/.test(url || '')) { console.error('usage: sheet-check.mjs --url <http://localhost:5173/component-page.html> [--design DESIGN.md] [--surface <surface>]'); process.exit(2); }
  if (!url && (!sheetPath || !existsSync(sheetPath))) { console.error('usage: sheet-check.mjs <sheet.html> [--design DESIGN.md] [--surface <surface>] [--catalog <md>] [--json]'); process.exit(2); }
  const catalogPath = opt('--catalog') || join(here, '..', 'elements', 'component-sheet.md');
  const surface = (opt('--surface') || '').toLowerCase();
  const designPath = opt('--design') || ['DESIGN.md', 'docs/DESIGN.md', 'design/DESIGN.md'].find((p) => existsSync(p));
  const catalog = readCatalog(readText(catalogPath));
  let design = null;
  if (designPath && existsSync(designPath)) {
    design = readDesign(readText(designPath));
    for (const row of design.index) {
      if (!row.file) continue;
      const p = resolve(dirname(designPath), row.file);
      if (!existsSync(p)) continue;
      const pm = readText(p).match(/^platforms:\s*\[([^\]]*)\]/m);
      if (pm) row.platforms = pm[1].split(',').map((s) => s.trim());
    }
  }
  const opened = url ? await openPage(url) : null;
  if (opened?.reason) { console.error(`Not checked on screen: ${opened.reason}. Nothing was read.`); process.exit(3); }
  const result = check({ catalog, design, sheet: opened ? opened.page : readSheet(readText(sheetPath)), surface });
  if (json) console.log(JSON.stringify({ sheet: sheetPath, design: designPath || null, surface: surface || null, ...result }, null, 2));
  else {
    console.log(`${url ? 'Page' : 'Sheet'}: ${result.sections} components · ${result.leftOut} left out · Hard ${result.counts.hard} · Soft ${result.counts.soft}${design ? (url ? " · tokens: run project.mjs agree" : '') : ' · no DESIGN.md: tokens and index not checked'}`);
    for (const f of result.findings) console.log(`- ${f.tier.toUpperCase()} ${f.id} · ${f.el}: ${f.msg}`);
  }
  process.exit(result.counts.hard ? 1 : 0);
}
