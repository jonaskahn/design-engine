// Target size (kernel/rules.md → Accessibility floor, UX-F1): 44 pt iOS, 48 dp Android, 24 CSS px web. A floor.
// Links inside running text are exempt (WCAG 2.5.8 inline exception); disabled controls are not targets.
import { finding } from '../lib.mjs';

export const id = 'target';

export function check(rec, ctx) {
  const out = [];
  for (const n of rec.nodes) {
    if (!n.interactive || n.disabled || n.inlineText) continue;
    const plat = n.platform || rec.platform || 'web';
    const need = ctx.target[plat] ?? ctx.target.web;
    const got = Math.min(n.hit ? n.hit.w : n.box.w, n.hit ? n.hit.h : n.box.h);
    if (got < need) out.push(finding('floor', id, n, `hit area ${n.hit ? `${n.hit.w}×${n.hit.h}` : `${n.box.w}×${n.box.h}`} · ${plat} needs ≥ ${need}×${need}`, { value: got, floor: need }));
  }
  return out;
}
