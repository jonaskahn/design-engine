// Floating items (extras/scripts/probe/README.md → Checks): a FAB, a toast, bottom bars and sheets never overlap each other or the system bars,
// and items the spec puts on one bottom line share it.
import { finding, excepted } from '../lib.mjs';

export const id = 'floating';
const FLOAT = new Set(['fab', 'toast', 'tab-bar', 'bottom-bar', 'sheet', 'snackbar']);
const BAR = new Set(['tab-bar', 'bottom-bar']);

export function check(rec, ctx) {
  const out = [];
  const vw = rec.viewport.w, vh = rec.viewport.h;
  const safe = { top: 0, bottom: 0, ...(rec.safeArea || {}) };
  const fl = rec.nodes.filter((n) => (n.floating || FLOAT.has(n.role)) && !(n.box.w >= vw - 1 && n.box.h >= vh - 1) && n.role !== 'scrim');
  const byId = new Map(rec.nodes.map((n) => [n.id, n]));
  const inside = (a, b) => { for (let p = a.parent; p !== null && p !== undefined; p = byId.get(p) ? byId.get(p).parent : null) if (p === b.id) return true; return false; };
  for (let i = 0; i < fl.length; i++) {
    for (let j = i + 1; j < fl.length; j++) {
      const a = fl[i], b = fl[j];
      if (inside(a, b) || inside(b, a)) continue;
      const w = Math.min(a.box.x + a.box.w, b.box.x + b.box.w) - Math.max(a.box.x, b.box.x);
      const h = Math.min(a.box.y + a.box.h, b.box.y + b.box.h) - Math.max(a.box.y, b.box.y);
      if (w > 1 && h > 1 && !excepted(ctx, id, a, { hard: true }) && !excepted(ctx, id, b, { hard: true })) out.push(finding('hard', id, a, `overlaps ${b.sel} by ${Math.round(w)}×${Math.round(h)}px`, { with: b.sel }));
    }
    const n = fl[i];
    if (BAR.has(n.role)) continue;
    if (safe.bottom && n.box.y + n.box.h > vh - safe.bottom + 0.5) out.push(finding('hard', id, n, `reaches ${Math.round(n.box.y + n.box.h - (vh - safe.bottom))}px into the bottom system area (${safe.bottom}px)`));
    if (safe.top && n.box.y < safe.top - 0.5 && n.box.y + n.box.h < vh / 2) out.push(finding('hard', id, n, `reaches into the top system area (${safe.top}px)`));
  }
  for (const group of ctx.bottomLine || []) {
    const items = group.map((sel) => rec.nodes.find((n) => n.sel === sel || (n.sel && n.sel.endsWith(sel)))).filter(Boolean);
    if (items.length < 2) continue;
    const gaps = items.map((n) => Math.round(vh - (n.box.y + n.box.h)));
    if (Math.max(...gaps) - Math.min(...gaps) > 2) out.push(finding('soft', `${id}-line`, items[0], `bottom line differs: ${items.map((n, k) => `${n.sel} ${gaps[k]}px`).join(', ')} from the bottom · put them on one line`));
  }
  return out;
}
