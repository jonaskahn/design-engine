// Inset and balance (elements/components.md → Every component, Comfort): on the web every side of a drawn box keeps at least the
// COMFORT floor. A native part keeps its platform's own metrics (rules/comfort.md → Levels): only content that sits on the
// edge (its own padding 0, less than CONSIST.px of space) is Hard, and the platform table decides the rest. Left and right stay roughly equal; the icon side may be smaller only by what the platform table allows.
// Text-bearing boxes are judged by their guaranteed inset (padding + border), because a centred flex:1 label can
// hide zero padding until the label grows; icon-only controls by their visual inset (box edge to icon edge),
// against COMFORT's `icon` row.
import { KIND, KIND_NAME, part, confirmed, finding, excepted } from '../lib.mjs';

export const id = 'inset';
const H = [1, 3];

export function check(rec, ctx) {
  const out = [];
  const lv = ctx.comfort;
  for (const n of rec.nodes) {
    const kind = n.iconOnly && n.ink ? 'icon' : KIND[n.role];
    if (!kind || !n.drawsBox) continue;
    const web = (n.platform || ctx.platformName) === 'web';
    const [fv, fh] = web ? lv.pad[kind] : [0, 0];
    const guaranteed = n.padding.map((p, k) => p + (n.border ? n.border[k] : 0));
    const visual = n.ink ? [n.ink.y - n.box.y, n.box.x + n.box.w - (n.ink.x + n.ink.w), n.box.y + n.box.h - (n.ink.y + n.ink.h), n.ink.x - n.box.x].map((v) => Math.round(v * 10) / 10) : null;
    // vertical: a control's height and centring set it, so read what is drawn; horizontal: what is guaranteed
    const sides = [0, 1, 2, 3].map((k) => (H.includes(k) ? (n.iconOnly && visual ? visual[k] : guaranteed[k]) : visual ? visual[k] : guaranteed[k]));
    const names = ['top', 'right', 'bottom', 'left'];
    const hardEx = excepted(ctx, id, n, { hard: true });
    const edge = new Set();
    for (let k = 0; k < 4; k++) {
      const floor = H.includes(k) ? fh : fv;
      if (!web && n.padding[k] === 0 && sides[k] < ctx.consist.px && !hardEx) { edge.add(k); out.push(finding('hard', id, n, `${names[k]} inset ${sides[k]}px · zero padding, the content sits on the edge`, { value: sides[k], floor: ctx.consist.px })); }
      if (sides[k] < floor && !hardEx) out.push(finding('hard', id, n, `${names[k]} inset ${sides[k]}px · floor ${floor}px for a ${KIND_NAME[kind]} at ${ctx.level}${n.padding[k] === 0 ? ' · zero padding' : ''}`, { value: sides[k], floor }));
    }
    const row = part(ctx.metrics, n.role);
    const iconK = n.iconSide === 'start' ? 3 : n.iconSide === 'end' ? 1 : null;
    if (row && row.pad && row.pad.sides !== undefined) {
      for (const k of H) {
        const want = k === iconK && row.pad.iconSide !== undefined ? row.pad.iconSide : row.pad.sides;
        const field = k === iconK && row.pad.iconSide !== undefined ? 'pad.iconSide' : 'pad.sides';
        if (sides[k] < want - 1 && sides[k] >= fh && !edge.has(k) && !excepted(ctx, id, n)) {
          out.push(finding('soft', id, n, `${names[k]} inset ${sides[k]}px · ${ctx.platformName} ${n.role} uses ${want}${ctx.unit}${confirmed(row, field) ? '' : ' (unconfirmed value: check against a measured reference)'}`, { value: sides[k], want }));
        }
      }
    }
    // balance: left against right
    const [r, l] = [sides[1], sides[3]];
    const allowed = iconK !== null && row && row.pad && row.pad.iconSide !== undefined ? Math.abs(row.pad.sides - row.pad.iconSide) : 0;
    const diff = Math.abs(l - r) - allowed;
    if (diff > Math.max(ctx.consist.px, ctx.consist.share * Math.max(l, r)) && !excepted(ctx, `${id}-balance`, n)) {
      out.push(finding('soft', `${id}-balance`, n, `left ${l}px against right ${r}px${allowed ? ` (the icon side may be ${allowed}px smaller)` : ''} · keep the sides even`, { value: [l, r] }));
    }
  }
  return out;
}
