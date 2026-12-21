// design-engine · fig-tree
// Reads an OpenPencil `.fig` mockup as a plain node tree for slop-scan.mjs and measure-fig.mjs
// (library/openpencil.md → Check). Node >= 18, no dependencies: the file is read through the OpenPencil
// CLI (`openpencil eval`), or from a JSON dump an agent saved over MCP.
//
// Accepted JSON (--fig-json): the output of DUMP (below) run through the MCP `eval` tool or `openpencil eval`;
// `get_node` output (a node with children); `get_page_tree` output; or an array of nodes. Fields a dump lacks
// are not checked: `get_page_tree` has no paint or padding, `get_node` has no padding.
//
// OPENPENCIL_BIN names the CLI (default `openpencil`); tests point it at a stub.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

// Runs inside OpenPencil with the Figma plugin API. Returns every page with the fields the checks read.
export const DUMP = `const M = figma.mixed;
const ok = (v) => v !== undefined && v !== M && typeof v !== 'symbol' && typeof v !== 'function';
const pick = (n, keys) => { const o = {}; for (const k of keys) { try { const v = n[k]; if (ok(v)) o[k] = JSON.parse(JSON.stringify(v)); } catch {} } return o; };
const KEYS = ['id', 'type', 'name', 'x', 'y', 'width', 'height', 'visible', 'opacity', 'layoutMode', 'itemSpacing',
  'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'fills', 'strokes', 'strokeWeight', 'strokeTopWeight',
  'strokeRightWeight', 'strokeBottomWeight', 'strokeLeftWeight', 'effects', 'cornerRadius', 'clipsContent', 'characters',
  'fontSize', 'fontName', 'fontWeight', 'lineHeight', 'textAutoResize'];
const walk = (n) => { const o = pick(n, KEYS); if ('children' in n && n.children) o.children = n.children.map(walk); return o; };
const pages = [];
for (const p of figma.root.children) { if (p.loadAsync) await p.loadAsync(); pages.push({ id: p.id, name: p.name, children: p.children.map(walk) }); }
return { kind: 'design-engine-fig', pages };`;

export const bin = () => process.env.OPENPENCIL_BIN || 'openpencil';

// Runs the CLI. Returns { stdout, status } or null when the CLI is missing.
export function cli(args, input) {
  const r = spawnSync(bin(), args, { input, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, shell: process.platform === 'win32' });
  if (r.error && r.error.code === 'ENOENT') return null;
  if (r.error) throw r.error;
  if (process.platform === 'win32' && r.status !== 0 && /not recognized|cannot find/i.test(r.stderr || '')) return null;
  return { stdout: r.stdout || '', stderr: r.stderr || '', status: r.status };
}

// A .fig through the CLI, or a JSON dump: { source, pages } (normalized), or { missing: true } with no CLI.
export function loadFig({ fig, json }) {
  if (json) return { source: 'json', pages: normalize(JSON.parse(readFileSync(json, 'utf8'))) };
  const r = cli(['eval', fig, '--stdin', '--json'], DUMP);
  if (!r) return { missing: true };
  if (r.status !== 0) throw new Error(`${bin()} eval ${fig} failed: ${(r.stderr || r.stdout).trim().split('\n')[0]}`);
  return { source: 'cli', pages: normalize(JSON.parse(r.stdout)) };
}

// ---------- normalize ----------

const hex2 = (v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0');
export const hexOf = (c) => (c && typeof c.r === 'number' ? `#${hex2(c.r)}${hex2(c.g)}${hex2(c.b)}` : null);
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);

function paints(list) {
  if (!Array.isArray(list)) return [];
  return list.filter((p) => p && p.visible !== false).map((p) => ({
    type: String(p.type || ''),
    hex: hexOf(p.color),
    opacity: num(p.opacity) ?? (p.color && num(p.color.a)) ?? 1,
    stops: Array.isArray(p.gradientStops) ? p.gradientStops.map((s) => hexOf(s.color)).filter(Boolean) : [],
  }));
}

function lineHeightPx(lh, size) {
  if (num(lh) !== null) return lh;
  if (!lh || typeof lh !== 'object') return null;
  const unit = String(lh.unit || '').toUpperCase();
  if (unit === 'PIXELS') return num(lh.value);
  if (unit === 'PERCENT' && size) return (num(lh.value) ?? 0) * size / 100;
  return null; // AUTO follows the font: unknown here
}

function node(raw, parent, depth) {
  const type = String(raw.type || '').toUpperCase();
  const w = num(raw.width) ?? num(raw.w) ?? 0, h = num(raw.height) ?? num(raw.h) ?? 0;
  const x = num(raw.x) ?? 0, y = num(raw.y) ?? 0;
  const n = {
    id: String(raw.id ?? ''), type, name: String(raw.name ?? ''), parent, depth,
    w, h, x, y, abs: { x: (parent ? parent.abs.x : 0) + (parent ? x : 0), y: (parent ? parent.abs.y : 0) + (parent ? y : 0) },
    visible: raw.visible !== false,
    fills: paints(raw.fills), strokes: paints(raw.strokes),
    effects: Array.isArray(raw.effects) ? raw.effects.filter((e) => e && e.visible !== false).map((e) => ({ type: String(e.type || ''), radius: num(e.radius) ?? 0 })) : [],
    radius: num(raw.cornerRadius),
    clips: raw.clipsContent === true,
    text: typeof raw.characters === 'string' ? raw.characters : typeof raw.text === 'string' ? raw.text : null,
    fontSize: num(raw.fontSize),
    fontFamily: raw.fontName && typeof raw.fontName.family === 'string' ? raw.fontName.family : typeof raw.fontFamily === 'string' ? raw.fontFamily : null,
    layout: raw.layoutMode && raw.layoutMode !== 'NONE' ? String(raw.layoutMode) : null,
    gap: num(raw.itemSpacing),
    // null when the dump has no padding (get_node, get_page_tree)
    pad: ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'].every((k) => num(raw[k]) !== null) ? ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'].map((k) => raw[k]) : null,
    strokeSides: ['strokeTopWeight', 'strokeRightWeight', 'strokeBottomWeight', 'strokeLeftWeight'].every((k) => num(raw[k]) !== null) ? ['strokeTopWeight', 'strokeRightWeight', 'strokeBottomWeight', 'strokeLeftWeight'].map((k) => raw[k]) : null,
    strokeWeight: num(raw.strokeWeight),
    children: [],
  };
  n.lineHeight = lineHeightPx(raw.lineHeight, n.fontSize);
  n.children = Array.isArray(raw.children) ? raw.children.map((c) => node(c, n, depth + 1)) : [];
  return n;
}

// Any accepted JSON shape -> [{ id, name, frames: [node] }]; each node knows its parent and absolute position.
export function normalize(raw) {
  if (raw && Array.isArray(raw.pages)) return raw.pages.map((p) => ({ id: String(p.id ?? ''), name: String(p.name ?? ''), frames: (p.children || []).map((c) => node(c, null, 0)) }));
  if (raw && Array.isArray(raw.children) && typeof raw.page === 'string') return [{ id: String(raw.pageId ?? ''), name: raw.page, frames: raw.children.map((c) => node(c, null, 0)) }];
  if (Array.isArray(raw)) return [{ id: '', name: '', frames: raw.map((c) => node(c, null, 0)) }];
  if (raw && typeof raw === 'object' && raw.type) return [{ id: '', name: '', frames: [node(raw, null, 0)] }];
  throw new Error('not an OpenPencil node tree');
}

// Every visible node, depth first.
export function* nodes(pages) {
  const walk = function* (n) { if (!n.visible) return; yield n; for (const c of n.children) yield* walk(c); };
  for (const p of pages) for (const f of p.frames) yield* walk(f);
}

// `Page / Frame / … / Layer` for reports.
export function pathOf(n) {
  const parts = [];
  for (let x = n; x; x = x.parent) parts.unshift(x.name || x.type);
  return parts.join(' / ');
}

export const topFrame = (n) => { let x = n; while (x.parent) x = x.parent; return x; };

// The nearest solid fill behind a node (its own first), as hex; null when none is drawn.
export function backgroundOf(n) {
  for (let x = n.parent; x; x = x.parent) {
    const solid = x.fills.find((p) => p.type === 'SOLID' && p.hex && p.opacity >= 0.99);
    if (solid) return solid.hex;
  }
  return null;
}
