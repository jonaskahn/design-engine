// design-engine · probe · units
// Groups probe records by review unit (extras/checks/review/component.md → Units): the nodes each unit owns in every
// run, the findings on them, the instances worth cropping, a fingerprint, and the HTML of its contact sheets.
// Pure functions and file writes only: run.mjs takes the screenshots, so this module runs without a browser.
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// fields a reviewer gets in its probe slice (extras/checks/review/component.md → Packet)
export const SLICE = ['sel', 'tag', 'role', 'size', 'box', 'ink', 'padding', 'border', 'bg', 'behind', 'ground', 'behindGround', 'color', 'borderColor',
  'font', 'radius', 'hit', 'overflow', 'disabled', 'selected', 'cascade', 'unitRoot', 'stateLabel'];
// fields the fingerprint reads: the computed look, not the position on the page or the live text
const PRINT = ['tag', 'role', 'size', 'padding', 'border', 'bg', 'color', 'borderColor', 'font', 'radius', 'hit', 'disabled', 'selected', 'stateLabel'];
const TIERS = ['floor', 'hard', 'soft'];

export const slug = (id) => String(id).toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '') || 'unit';
export const runKey = (rec) => [rec.device, rec.theme, rec.state].filter(Boolean).join(' · ') || 'run';

// JSON with sorted keys, so equal objects hash equally
export function canonical(v) {
  if (Array.isArray(v)) return `[${v.map(canonical).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canonical(v[k])}`).join(',')}}`;
  return JSON.stringify(v === undefined ? null : v);
}

// the selector a unit is found by: the spec's units map, else its markup
export function unitSelector(id, spec = {}) {
  const v = (spec.units || {})[id];
  if (v) return typeof v === 'string' ? v : v.sel;
  if (id.startsWith('section/')) return `[data-region="${id.slice(8)}"]`;
  const [c, variant] = id.split('/');
  return `[data-component="${c}"]${variant ? `[data-variant="${variant}"]` : ':not([data-variant])'}`;
}

// the nodes of one record, by unit
export function unitNodes(rec) {
  const out = new Map();
  for (const n of rec.nodes || []) {
    if (!n.unit) continue;
    if (!out.has(n.unit)) out.set(n.unit, []);
    out.get(n.unit).push(n);
  }
  return out;
}

// the instance roots of a unit in one record: its root nodes, else its topmost nodes
export function rootsOf(nodes) {
  const roots = nodes.filter((n) => n.unitRoot);
  if (roots.length) return roots;
  const ids = new Set(nodes.map((n) => n.id));
  return nodes.filter((n) => !ids.has(n.parent));
}

const nonDefault = (n) => (n.stateLabel && n.stateLabel !== 'default') || n.disabled || n.selected;
// up to `max` instances to crop: the first, the one with the longest text, one in a non-default state
export function pickInstances(roots, max = 3) {
  if (!roots.length) return [];
  const pick = [roots[0]];
  const longest = [...roots].sort((a, b) => (b.text || '').length - (a.text || '').length)[0];
  const odd = roots.find(nonDefault);
  for (const n of [longest, odd]) if (n && !pick.includes(n) && pick.length < max) pick.push(n);
  return pick;
}

// the union of boxes, or null
export function bbox(nodes) {
  const bs = nodes.map((n) => n.box).filter(Boolean);
  if (!bs.length) return null;
  const x = Math.min(...bs.map((b) => b.x)), y = Math.min(...bs.map((b) => b.y));
  return { x, y, w: Math.max(...bs.map((b) => b.x + b.w)) - x, h: Math.max(...bs.map((b) => b.y + b.h)) - y };
}

// a box grown by `pad` px on every side, kept inside the page
export const padded = (b, pad = 16, page = null) => {
  const x = Math.max(0, b.x - pad), y = Math.max(0, b.y - pad);
  let w = b.w + pad * 2 - (x - (b.x - pad)), h = b.h + pad * 2 - (y - (b.y - pad));
  if (page) { w = Math.min(w, page.w - x); h = Math.min(h, page.h - y); }
  return { x, y, w: Math.max(1, w), h: Math.max(1, h) };
};

// a short hash of the unit's computed look across every run; `extra` folds in the source and token slice
export function fingerprint(runs, extra = '') {
  const rows = Object.keys(runs).sort().map((k) => [k, runs[k].map((n) => {
    const o = {};
    for (const f of PRINT) if (n[f] !== undefined) o[f] = n[f];
    if (n.box) o.wh = [n.box.w, n.box.h];
    return o;
  })]);
  return createHash('sha256').update(canonical(rows) + '\n' + extra).digest('hex').slice(0, 12);
}

// records and findings (run.mjs → checkRecord) grouped by unit; `only` keeps the listed ids
export function buildUnits(records, findings = [], spec = {}, { only = null } = {}) {
  const units = new Map();
  const owner = new Map(); // runKey|sel → unit
  for (const rec of records) {
    const key = runKey(rec);
    for (const [id, nodes] of unitNodes(rec)) {
      if (only && only.length && !only.includes(id)) continue;
      if (!units.has(id)) units.set(id, { id, runs: {}, states: new Set(), instances: 0, bbox: {}, nodes: [], findings: [] });
      const u = units.get(id);
      const roots = rootsOf(nodes);
      u.runs[key] = nodes;
      u.instances = Math.max(u.instances, roots.length);
      u.bbox[key] = bbox(roots);
      if (rec.state) u.states.add(rec.state);
      for (const n of nodes) {
        if (n.stateLabel) u.states.add(n.stateLabel);
        owner.set(`${key}|${n.sel}`, id);
        const s = { run: key };
        for (const f of SLICE) if (n[f] !== undefined) s[f] = n[f];
        u.nodes.push(s);
      }
    }
  }
  for (const f of findings) {
    const where = Array.isArray(f.where) ? f.where : [f.where];
    for (const w of where) {
      const id = owner.get(`${w}|${f.el}`);
      if (id) { units.get(id).findings.push({ ...f, where: w }); }
    }
  }
  const manifest = [...units.values()].sort((a, b) => a.id.localeCompare(b.id)).map((u) => ({
    id: u.id,
    kind: u.id.startsWith('section/') ? 'section' : 'component',
    dir: `units/${slug(u.id)}`,
    selector: unitSelector(u.id, spec),
    instances: u.instances,
    states: [...u.states].sort(),
    bbox: u.bbox,
    fingerprint: fingerprint(u.runs, (spec.unitSources || {})[u.id] || ''),
    findings: Object.fromEntries(TIERS.map((t) => [t, u.findings.filter((f) => f.tier === t).length])),
  }));
  return { manifest, units };
}

// the HTML grids of one unit's crops: rows = state, columns = theme × device; at most `rows` states a sheet
export function contactSheets(id, crops, { rows = 4, max = 3 } = {}) {
  const cols = [...new Set(crops.map((c) => `${c.theme} · ${c.device}`))];
  const states = [...new Set(crops.map((c) => c.state))];
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const sheets = [];
  for (let i = 0; i < states.length && sheets.length < max; i += rows) {
    const part = states.slice(i, i + rows);
    const head = `<tr><th></th>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>`;
    const body = part.map((s) => `<tr><th>${esc(s)}</th>${cols.map((c) => {
      const cell = crops.filter((x) => x.state === s && `${x.theme} · ${x.device}` === c);
      return `<td>${cell.map((x) => `<img src="${esc(x.file)}" alt="">`).join('')}</td>`;
    }).join('')}</tr>`).join('');
    sheets.push(`<!doctype html><meta charset="utf-8"><title>${esc(id)}</title><style>body{margin:16px;font:12px system-ui,sans-serif;background:#fff;color:#1b1b1f}table{border-collapse:collapse}th,td{border:1px solid #c8c8ce;padding:8px;vertical-align:top;text-align:left}td img{display:block;margin-bottom:8px;max-width:480px}</style><h1 style="font-size:14px">${esc(id)} · sheet ${sheets.length + 1}</h1><table>${head}${body}</table>`);
  }
  return sheets;
}

// write units.json and, per unit, nodes.json and findings.json; returns the manifest
export function writeUnits(outDir, built, meta = {}) {
  for (const m of built.manifest) {
    const u = built.units.get(m.id);
    const dir = join(outDir, m.dir);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'nodes.json'), JSON.stringify(u.nodes, null, 2));
    writeFileSync(join(dir, 'findings.json'), JSON.stringify(u.findings, null, 2));
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'units.json'), JSON.stringify({ ...meta, units: built.manifest }, null, 2));
  return built.manifest;
}
