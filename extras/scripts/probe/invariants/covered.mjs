// Covered controls (elements/components.md → toast): a toast, a cookie bar or a sticky button on top of a control looks fine in a
// picture, and nobody can press what is under it. `hits` is what the browser said lies at the middle of a control and near
// its corners, after it was scrolled into view (collect.mjs → hitsInPage). The middle taken by something else is Hard;
// only corners are ◐. What a person opened on purpose, a dialog, a sheet, a menu, may cover the page.
import { finding, excepted } from '../lib.mjs';

export const id = 'covered';
const OPENED = new Set(['sheet', 'menu', 'dialog']);
const FIELD = new Set(['input', 'select', 'textarea']);

// does `h` belong to something opened over the page? A bar across the top or the bottom edge is none, whatever its role
function opened(h, rec, byId) {
  if (h.modal) return true;
  const { w, h: high } = rec.viewport;
  const bar = (b) => b && b.w >= w * 0.6 && b.h < high / 3 && (b.y <= 1 || b.y + b.h >= high - 1);
  if (h.layer && !(/dialog/.test(h.layer) && bar(h.layerBox))) return true;
  for (let n = byId.get(h.node); n; n = byId.get(n.parent)) if (OPENED.has(n.role) && !(n.role === 'dialog' && bar(n.box))) return true;
  // the scrim of one: it fills the view while something is open
  return h.box.w >= w * 0.95 && h.box.h >= high * 0.95 && rec.nodes.some((n) => OPENED.has(n.role) && !(n.role === 'dialog' && bar(n.box)));
}

export function check(rec, ctx) {
  const out = [];
  if (rec.hitsFailed) out.push(finding('unmeasured', id, null, `no click could be tried: ${rec.hitsFailed} · press each control of the top tasks by hand`));
  const byId = new Map(rec.nodes.map((n) => [n.id, n]));
  for (const n of rec.nodes) {
    // a region that takes clicks as a whole is no control: something may always lie on it
    if (!n.hits || !n.hits.length || n.disabled || n.box.w * n.box.h > rec.viewport.w * rec.viewport.h * 0.5) continue;
    const on = n.hits.filter((h) => !opened(h, rec, byId));
    const middle = on.find((h) => h.at === 'middle');
    if (middle && !middle.around) {
      if (!excepted(ctx, id, n, { hard: true })) out.push(finding('hard', id, n, `${middle.sel} lies on it: a click on its middle does not reach it · move one of them, or let the page scroll clear of the bar`, { with: middle.sel }));
      continue;
    }
    // the button that clears a field, or shows its password, sits in its corner on purpose
    const corners = on.filter((h) => h.at !== 'middle' && !h.around && !(FIELD.has(n.tag) && h.beside));
    if ((middle || corners.length) && !excepted(ctx, id, n)) {
      out.push(finding('cal', id, n, middle ? `${middle.sel}, the box around it, answers a click on its middle · look for a layer drawn over that box`
        : `${[...new Set(corners.map((h) => h.sel))].join(', ')} lies on its corner (${corners.map((h) => h.at).join(', ')}) · fine for a badge, else give them space`));
    }
  }
  return out;
}
