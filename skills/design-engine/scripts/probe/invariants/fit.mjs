// Fit and overflow (plan §4, craft/components.md → Every component, Fit): no clipped text without an ellipsis, no child sticking out of
// its control or box, no sideways scroll of the page.
import { finding, excepted } from '../lib.mjs';

export const id = 'fit';

export function check(rec, ctx) {
  const out = [];
  const byId = new Map(rec.nodes.map((n) => [n.id, n]));
  for (const n of rec.nodes) {
    const o = n.overflow || {};
    if (o.by > 1 && !o.ellipsis && !o.scrolls && n.text && !excepted(ctx, id, n, { hard: true })) {
      out.push(finding('hard', id, n, `text ${o.clipped ? 'clipped' : 'spills'} by ${o.by}px with no ellipsis${n.text ? ` · "${n.text.slice(0, 30)}"` : ''}`, { value: o.by }));
    }
    const p = n.parent !== null && n.parent !== undefined ? byId.get(n.parent) : null;
    if (!p || n.floating || n.role === 'badge' || !(p.interactive || p.drawsBox) || (p.overflow && p.overflow.scrolls)) continue;
    if (n.position === 'absolute' && !p.interactive) continue;
    const stick = Math.max(p.box.x - n.box.x, n.box.x + n.box.w - (p.box.x + p.box.w), p.box.y - n.box.y, n.box.y + n.box.h - (p.box.y + p.box.h));
    if (stick > 1 && !excepted(ctx, id, n, { hard: true })) out.push(finding('hard', id, n, `sticks out of ${p.sel} by ${Math.round(stick)}px`, { value: Math.round(stick) }));
  }
  if (rec.scroll && rec.viewport && rec.scroll.w > rec.viewport.w + 1) {
    out.push({ tier: 'hard', check: id, el: 'page', role: 'page', msg: `the page scrolls sideways: ${rec.scroll.w}px wide in a ${rec.viewport.w}px viewport`, value: rec.scroll.w });
  }
  return out;
}
