// Target size (UX-F1, rules/usability.md → Floor): the TARGET table's row for the platform,
// and TARGET.coarse for a web page under a coarse pointer: a record with pointer 'coarse' (run.mjs sets it
// for a device with touch: true). A floor. Links inside running text are exempt (WCAG 2.5.8 inline exception);
// disabled controls are not targets. A web target under a fine pointer also passes with enough space around it (WCAG 2.5.8
// spacing exception): a 24 px circle on its centre touches no other target and no other small target's circle.
import { finding } from '../lib.mjs';

export const id = 'target';

// distance from a point to a box; 0 inside it
const away = (x, y, b) => Math.hypot(Math.max(b.x - x, 0, x - (b.x + b.w)), Math.max(b.y - y, 0, y - (b.y + b.h)));
const middle = (n) => [n.box.x + n.box.w / 2, n.box.y + n.box.h / 2];
function spaced(n, others, size) {
  const [x, y] = middle(n);
  return others.every((o) => {
    if (away(x, y, o.box) < size / 2) return false;
    const [ox, oy] = middle(o);
    return Math.min(o.box.w, o.box.h) >= size || Math.hypot(ox - x, oy - y) >= size;
  });
}

export function check(rec, ctx) {
  const out = [];
  const targets = rec.nodes.filter((n) => n.interactive && !n.disabled);
  for (const n of rec.nodes) {
    if (!n.interactive || n.disabled || n.inlineText) continue;
    const plat = n.platform || rec.platform || 'web';
    const coarse = plat === 'web' && rec.pointer === 'coarse' && ctx.target.coarse !== undefined;
    const need = coarse ? ctx.target.coarse : ctx.target[plat] ?? ctx.target.web;
    const got = Math.min(n.hit ? n.hit.w : n.box.w, n.hit ? n.hit.h : n.box.h);
    if (got < need && plat === 'web' && !coarse && spaced(n, targets.filter((o) => o !== n), need)) continue;
    if (got < need) out.push(finding('floor', id, n, `hit area ${n.hit ? `${n.hit.w}×${n.hit.h}` : `${n.box.w}×${n.box.h}`} · ${plat}${coarse ? ' under a coarse pointer' : ''} needs ≥ ${need}×${need}`, { value: got, floor: need }));
  }
  return out;
}
