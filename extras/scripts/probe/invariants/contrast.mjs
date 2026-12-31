// Contrast (rules/base.md → Floors, WCAG 2.2 AA): text 4.5:1, large text 3:1, the icon of an
// icon-only control 3:1 (1.4.11). Those are floors. A stacked layer (a pile of cards, a sheet, a toast) that can't
// be told from what is behind it, by its fill or its edge, is Soft at 3:1. Disabled controls are exempt.
// Over a photo, a gradient or a loose layer the color behind the text is not one color. words.mjs reads the pixels
// next to the letters: a word that can't be told from them is reported as ◐ (tier `cal`), never counted. Where it could not look, the check reports "not measured"
// (tier `unmeasured`, never counted as a finding or as a pass).
import { contrast, largeText, over, finding, excepted, rgba } from '../lib.mjs';

const GROUND = { picture: 'a picture', gradient: 'a gradient', layer: 'a layer that is not its parent' };
// why a ratio can't be worked out, or null when it can; a record with no `ground` (an older one, a native runner) has flat colors
const unmeasured = (ground, ...colors) => (GROUND[ground] ? `sits on ${GROUND[ground]}` : colors.some((c) => c && !rgba(c)) ? `has a color the probe can't read (${colors.find((c) => c && !rgba(c))})` : null);

export const id = 'contrast';

export function check(rec, ctx) {
  const out = [];
  const LAYER = new Set(['sheet', 'toast', 'menu', 'dialog', 'layer']);
  for (const n of rec.nodes) {
    if (n.disabled) continue;
    // a box around other nodes' text: each of them is judged in its own color (a control has no nodes inside)
    const text = n.interactive || n.ownText !== false ? n.text : '';
    const ground = over(n.bg, n.behind);
    const bg = `rgb(${ground.slice(0, 3).join(',')})`;
    const solid = (rgba(n.bg) || [0, 0, 0, 0])[3] >= 1;
    const why = (text || n.iconOnly) && n.color ? unmeasured(n.ground, n.color, n.iconColor, n.bg, solid ? null : n.behind) : null;
    const spot = why && text && GROUND[n.ground] ? n.words : null, least = largeText(n.font) ? 3 : 4.5;
    if (spot && spot.ratio < least) {
      out.push(finding('cal', id, n, `text on ${GROUND[n.ground]} ${spot.ratio.toFixed(2)}:1 at "${spot.word}" (${spot.under} of ${spot.of} ${spot.of === 1 ? 'word' : 'words'} under ${least}:1, measured next to the letters) · calm the ground there, move the text, or change its color`, { value: spot.ratio, floor: least }));
    } else if (spot && spot.ratio && !spot.partly) {
      // read from the screen, and every word holds
    } else if (spot) {
      out.push(finding('unmeasured', id, n, `text ${why}: contrast not measured, ${spot.why || 'only a part of it fits the view'} · look for the hardest word in the capture`));
    } else if (why) {
      out.push(finding('unmeasured', id, n, `${text ? 'text' : 'icon'} ${why}: contrast not measured · look for the hardest word in the capture`));
    } else if (text && n.color) {
      const need = largeText(n.font) ? 3 : 4.5;
      const c = contrast(n.color, bg);
      if (c < need) out.push(finding('floor', id, n, `text ${c.toFixed(2)}:1 · needs ${need}:1${need === 3 ? ' (large text)' : ''}`, { value: +c.toFixed(2), floor: need }));
    } else if (n.iconOnly && n.color) {
      const c = contrast(n.iconColor || n.color, bg);
      if (c < 3) out.push(finding('floor', id, n, `icon ${c.toFixed(2)}:1 · needs 3:1 (non-text contrast)`, { value: +c.toFixed(2), floor: 3 }));
    }
    if (n.drawsBox && (n.stacked || LAYER.has(n.role)) && !excepted(ctx, `layer-${id}`, n)) {
      const whyLayer = unmeasured(n.behindGround, n.bg, n.behind, n.borderColor);
      if (whyLayer) { out.push(finding('unmeasured', `layer-${id}`, n, `layer ${whyLayer}: contrast not measured · look at its edge in the capture`)); continue; }
      const fill = contrast(n.bg, n.behind);
      const edge = n.border && n.border[0] > 0 && n.borderColor ? contrast(n.borderColor, n.behind) : 0;
      const best = Math.max(fill, edge);
      if (best < 3) out.push(finding('soft', `layer-${id}`, n, `layer ${best.toFixed(2)}:1 against what is behind it (fill ${fill.toFixed(2)}${edge ? `, edge ${edge.toFixed(2)}` : ''}) · give the fill or the edge 3:1, or separate the layers with space`, { value: +best.toFixed(2) }));
    }
  }
  return out;
}
