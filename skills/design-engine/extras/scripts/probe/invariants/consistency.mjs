// Consistency: group nodes by role, size, platform and shape (icon only, icon + label, label); compare each to the
// group's median. A value off by more than CONSIST.px AND more than CONSIST.share is Soft. Under the floor stays
// Hard, but that is the inset check's job. Groups under CONSIST.min are skipped. A deliberate outlier is recorded
// in the probe spec as an exception with a reason. CONSIST lives in slop-scan.mjs with the other taste numbers.
import { KIND, median, finding, excepted } from '../lib.mjs';

export const id = 'consistency';
const PROPS = {
  'side padding': (n) => [n.padding[1], n.padding[3]],
  height: (n) => [n.box.h],
  radius: (n) => (n.drawsBox ? [n.radius] : []),
  'text size': (n) => (n.text ? [n.font.size] : []),
};

export function check(rec, ctx) {
  const out = [];
  const groups = new Map();
  for (const n of rec.nodes) {
    if (!(n.interactive || n.drawsBox) || ['text', 'box', 'link', 'page'].includes(n.role)) continue;
    const key = `${n.role}|${n.size || 'default'}|${n.platform || rec.platform || 'web'}|${n.iconOnly ? 'icon' : n.iconSide ? 'icon+label' : 'label'}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(n);
  }
  for (const [key, list] of groups) {
    if (list.length < ctx.consist.min) continue;
    for (const [prop, get] of Object.entries(PROPS)) {
      const vals = list.flatMap(get);
      if (vals.length < ctx.consist.min) continue;
      const m = median(vals);
      // a group whose usual value is under the floor is broken as a whole: the inset check reports it as Hard
      const kind = KIND[list[0].role];
      const floor = kind && ((list[0].platform || ctx.platformName) === 'web' ? ctx.comfort.pad[kind][1] : ctx.consist.px);
      if (prop === 'side padding' && kind && m < floor) continue;
      for (const n of list) {
        for (const v of get(n)) {
          const d = Math.abs(v - m);
          if (d > ctx.consist.px && d > ctx.consist.share * m && !excepted(ctx, id, n)) {
            out.push(finding('soft', id, n, `${prop} ${v}px against ${m}px for the other ${list.length - 1} ${key.split('|')[0]}s · keep it with the group, or record why it differs`, { value: v, median: m }));
            break;
          }
        }
      }
    }
  }
  return out;
}
