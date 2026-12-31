// Fit and overflow (elements/components.md → Every component, Fit): no clipped text without an ellipsis, no child sticking out of
// its control or box, no sideways scroll of the page. On the run at 320 px with text at 200% (`rec.textScale`) the same
// questions, plus height, a price and the main action, all ◐: WCAG 1.4.4 and 1.4.10 ask for each of the two alone.
import { finding, excepted } from '../lib.mjs';

export const id = 'fit';

// the main action: the one the spec names, else the first that looks like it
export const mainOf = (rec) => rec.nodes.find((n) => n.main) || rec.nodes.find((n) => n.interactive && !n.disabled && /[.\-_](primary|cta)\b/i.test(n.sel)) || null;
// what became of it once the text grew: null when a click still reaches it
export function lostAction(before, after) {
  const main = mainOf(before);
  if (!main || main.unseen) return null;
  const now = after.nodes.filter((n) => n.sel === main.sel);
  const blocked = (n) => (n.unseen ? n.unseen : ((n.hits || []).find((h) => h.at === 'middle' && !h.around && !h.modal && !h.layer) || {}).sel);
  if (now.some((n) => !blocked(n))) return null;
  return { sel: main.sel, why: !now.length ? 'is gone' : now[0].unseen ? `is ${now[0].unseen}` : `lies under ${blocked(now[0])}` };
}

function largeText(rec, ctx) {
  const out = [], at = `at ${rec.viewport.w} px with text at ${rec.textScale * 100}%`;
  const add = (n, msg, extra) => { if (!excepted(ctx, id, n)) out.push(finding('cal', id, n, `${at}: ${msg}`, extra)); };
  const byId = new Map(rec.nodes.map((n) => [n.id, n])), done = new Set();
  // inside out: the part that is cut, not every box around it
  for (const n of [...rec.nodes].reverse()) {
    if (n.brokenPrice && !done.has(`price ${n.brokenPrice}`)) { done.add(`price ${n.brokenPrice}`); add(n, `the price "${n.brokenPrice}" breaks over two lines · keep it on one`); }
    const o = n.overflow || {};
    if (!n.text || done.has(n.id) || o.scrollsY || n.tag === 'body' || n.box.h >= rec.viewport.h * 0.9) continue;
    const size = n.font.size, spill = n.ink ? Math.max(n.box.y - n.ink.y, n.ink.y + n.ink.h - (n.box.y + n.box.h)) : 0;
    const down = Math.round(o.clippedY && !o.clamp ? Math.max(o.below || 0, spill) : spill);
    const side = !o.ellipsis && !o.scrolls ? o.by || 0 : 0;
    if (side <= 1 && down <= Math.max(4, size / 4)) continue;
    for (let p = n; p; p = byId.get(p.parent)) done.add(p.id);
    add(n, `"${n.text.slice(0, 30)}" ${o.clippedY || o.clipped ? 'is cut' : 'leaves its box'} by ${side > 1 ? `${side}px sideways` : `${down}px in height`} · let the box grow: min-height instead of height, and lines that wrap`, { value: side > 1 ? side : down });
  }
  if (rec.scroll.w > rec.viewport.w + 1) out.push({ tier: 'cal', check: id, el: 'page', role: 'page', msg: `${at}: the page scrolls sideways, ${rec.scroll.w}px wide`, value: rec.scroll.w });
  if (rec.lostAction) out.push({ tier: 'cal', check: id, el: rec.lostAction.sel, role: null, msg: `${at}: the main action ${rec.lostAction.why}` });
  return out;
}

export function check(rec, ctx) {
  if (rec.textScale > 1) return largeText(rec, ctx);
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
