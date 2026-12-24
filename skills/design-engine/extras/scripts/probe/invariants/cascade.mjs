// Cascade (rules/build.md → Screen is the truth → Cascade), read from the rendered page: which rule won each
// property. A reset or global rule that beats a component rule and leaves a drawn box under its padding floor is
// Hard. Any other value a global rule takes from a component, and an inline style over a component's own rule, is
// Soft (a kept inline override needs a one-line reason in the spec's exceptions). An override won with !important
// is Soft too: fix the base layer instead (rules/build.md → Screen is the truth).
import { KIND, finding, excepted } from '../lib.mjs';

export const id = 'cascade';
const PAD = { 'padding-top': 0, 'padding-right': 1, 'padding-bottom': 2, 'padding-left': 3 };
const px = (v) => (typeof v === 'string' && /^-?[\d.]+px$/.test(v.trim()) ? parseFloat(v) : v === '0' ? 0 : null);

export function check(rec, ctx) {
  const out = [];
  const lv = ctx.comfort;
  for (const n of rec.nodes) {
    const kind = KIND[n.role];
    // a native part keeps its platform's own padding: only a value near zero is broken there (inset.mjs)
    const web = (n.platform || ctx.platformName) === 'web';
    for (const [prop, c] of Object.entries(n.cascade || {})) {
      const comp = c.lost.find((l) => !l.global && !l.inline);
      if (!comp) continue;
      const k = PAD[prop];
      const under = k !== undefined && kind && n.drawsBox && px(c.value) !== null && px(c.value) < (web ? lv.pad[kind][k % 2] : Math.min(ctx.consist.px, lv.pad[kind][k % 2])) && (px(comp.value) ?? 0) > px(c.value);
      if (c.global) {
        if (under && !excepted(ctx, id, n, { hard: true })) out.push(finding('hard', id, n, `${c.won} (${c.spec.join(',')}) beats ${comp.sel} (${comp.spec.join(',')}) on ${prop}: ${c.value} instead of ${comp.value} · fix the reset, not the component`));
        else if (!under && !excepted(ctx, id, n)) out.push(finding('soft', id, n, `${c.won} (${c.spec.join(',')}) beats ${comp.sel} on ${prop}: ${c.value} instead of ${comp.value}`));
      } else if (c.inline) {
        if (under && !excepted(ctx, id, n, { hard: true })) out.push(finding('hard', id, n, `inline style beats ${comp.sel} on ${prop}: ${c.value} instead of ${comp.value}`));
        else if (!excepted(ctx, `${id}-inline`, n)) out.push(finding('soft', `${id}-inline`, n, `inline style beats ${comp.sel} on ${prop}: ${c.value} instead of ${comp.value} · move it to the stylesheet, or record why it stays`));
      } else if (c.important && !excepted(ctx, `${id}-important`, n)) {
        out.push(finding('soft', `${id}-important`, n, `${c.won} wins ${prop} with !important over ${comp.sel} · fix the base rule instead of overriding it`));
      }
    }
  }
  return out;
}
