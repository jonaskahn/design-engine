// design-engine · probe · shared helpers
// Numbers come from two places only: the COMFORT and TARGET tables in ../slop-scan.mjs (taste and floors) and the
// ```json metrics block in platforms/<platform>.md (platform measurements). Nothing here holds a number of its own
// except the WCAG ratios, which are standards.
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const SKILL_DIR = join(here, '..', '..');

// COMFORT, TARGET and the rest, read from the scanner so the numbers live in one place
let tables = null;
export function scannerTables() {
  if (tables) return tables;
  const out = execFileSync(process.execPath, [join(here, '..', 'slop-scan.mjs'), '--tables'], { encoding: 'utf8' });
  tables = {};
  for (const line of out.split('\n')) { const m = line.match(/^(\w+)\s+(\{.*\})\s*$/); if (m) tables[m[1]] = JSON.parse(m[2]); }
  return tables;
}

// the ```json metrics block of platforms/<platform>.md, or null (web has no platform table)
const metricsCache = new Map();
export function platformMetrics(platform) {
  if (metricsCache.has(platform)) return metricsCache.get(platform);
  const file = join(SKILL_DIR, 'platforms', `${platform}.md`);
  let m = null;
  if (existsSync(file)) {
    const block = readFileSync(file, 'utf8').match(/```json metrics\n([\s\S]*?)\n```/);
    if (block) m = JSON.parse(block[1]);
  }
  metricsCache.set(platform, m);
  return m;
}
// one part's row, e.g. part(metrics, 'button'); `unconfirmed` lists the fields Apple or Google don't publish
export const part = (metrics, role) => (metrics && metrics.parts && metrics.parts[role]) || null;
export const confirmed = (row, field) => !!row && !(row.unconfirmed || []).some((f) => f === field || field.startsWith(`${f}.`));

// the COMFORT padding kind for a probe role
export const KIND = { button: 'control', 'icon-button': 'control', fab: 'control', input: 'control', tab: 'control', link: 'control',
  chip: 'chip', topic: 'chip', badge: 'chip', toast: 'control', 'list-row': 'cell', cell: 'cell', card: 'card', sheet: 'card', dialog: 'card', menu: 'card' };
export const KIND_NAME = { control: 'control', chip: 'chip', cell: 'list cell', card: 'card', icon: 'icon-only control' };

// colours: "rgb(…)", "rgba(…)", "#rrggbb" → [r, g, b, a]
export function rgba(v) {
  if (!v || typeof v !== 'string') return null;
  let m = v.match(/^#([0-9a-f]{3,8})$/i);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = h.split('').map((c) => c + c).join('');
    const n = [0, 2, 4, 6].map((i) => (h.length > i ? parseInt(h.slice(i, i + 2), 16) : 255));
    return [n[0], n[1], n[2], n[3] / 255];
  }
  m = v.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?/i);
  if (!m) return null;
  const a = m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : +m[4];
  return [+m[1], +m[2], +m[3], a];
}
// a colour with alpha laid over an opaque one
export function over(top, under) {
  const t = rgba(top), u = rgba(under) || [255, 255, 255, 1];
  if (!t) return u;
  const a = t[3];
  return [0, 1, 2].map((i) => Math.round(t[i] * a + u[i] * (1 - a))).concat(1);
}
const lum = (c) => { const [r, g, b] = c.slice(0, 3).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
// WCAG contrast ratio; colours may carry alpha, `under` is what shows through
export function contrast(fg, bg, under) {
  const b = over(bg, under), f = over(fg, b);
  const [hi, lo] = [lum(f), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
// WCAG large text: 24px, or 18.66px bold (18 pt / 14 pt bold)
export const largeText = (font) => !!font && (font.size >= 24 || (font.size >= 18.66 && font.weight >= 700));

export const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : null; };
export const label = (n) => n.sel || `${n.tag}#${n.id}`;
// an exception recorded in the probe spec: { check, sel | match, reason, source }. Without a reason it lifts
// nothing. A Hard or floor finding lifts only with source `user` or `locked` (core/rules.md → Precedence); a
// floor check never asks, so target and text contrast take no exceptions at all.
export const excepted = (ctx, check, n, { hard = false } = {}) => (ctx.exceptions || []).find((e) => e.check === check && e.reason
  && (!hard || e.source === 'user' || e.source === 'locked')
  && (e.sel === n.sel || (e.match && n.sel && n.sel.includes(e.match))));
export const finding = (tier, check, n, msg, extra = {}) => ({ tier, check, el: n ? label(n) : null, role: n ? n.role : null, msg, ...extra });
