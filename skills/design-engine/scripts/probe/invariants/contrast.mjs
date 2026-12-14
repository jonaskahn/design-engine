// Contrast (kernel/rules.md → Accessibility floor, WCAG 2.2 AA): text 4.5:1, large text 3:1, the icon of an
// icon-only control 3:1 (1.4.11). Those are floors. A stacked layer (a pile of cards, a sheet, a toast) that can't
// be told from what is behind it, by its fill or its edge, is Soft at 3:1. Disabled controls are exempt.
import { contrast, largeText, over, finding, excepted } from '../lib.mjs';

export const id = 'contrast';

export function check(rec, ctx) {
  const out = [];
  const LAYER = new Set(['sheet', 'toast', 'menu', 'dialog', 'layer']);
  for (const n of rec.nodes) {
    if (n.disabled) continue;
    const ground = over(n.bg, n.behind);
    const bg = `rgb(${ground.slice(0, 3).join(',')})`;
    if (n.text && n.color) {
      const need = largeText(n.font) ? 3 : 4.5;
      const c = contrast(n.color, bg);
      if (c < need) out.push(finding('floor', id, n, `text ${c.toFixed(2)}:1 · needs ${need}:1${need === 3 ? ' (large text)' : ''}`, { value: +c.toFixed(2), floor: need }));
    } else if (n.iconOnly && n.color) {
      const c = contrast(n.iconColor || n.color, bg);
      if (c < 3) out.push(finding('floor', id, n, `icon ${c.toFixed(2)}:1 · needs 3:1 (non-text contrast)`, { value: +c.toFixed(2), floor: 3 }));
    }
    if (n.drawsBox && (n.stacked || LAYER.has(n.role)) && !excepted(ctx, `${id}-layer`, n)) {
      const fill = contrast(n.bg, n.behind);
      const edge = n.border && n.border[0] > 0 && n.borderColor ? contrast(n.borderColor, n.behind) : 0;
      const best = Math.max(fill, edge);
      if (best < 3) out.push(finding('soft', `${id}-layer`, n, `layer ${best.toFixed(2)}:1 against what is behind it (fill ${fill.toFixed(2)}${edge ? `, edge ${edge.toFixed(2)}` : ''}) · give the fill or the edge 3:1, or separate the layers with space`, { value: +best.toFixed(2) }));
    }
  }
  return out;
}
