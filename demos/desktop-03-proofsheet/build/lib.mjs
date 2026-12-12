import { readFileSync } from 'node:fs';
import { rng, symbolMarkup, frameAspect } from './frames.mjs';
const DL = '/private/tmp/claude-501/s/411917824089/scratchpad/dl';
const inner = (f) => readFileSync(f, 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
export const lu = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner(`${DL}/lucide-static-1.91.0/package/icons/${n}.svg`)}</svg>`;
export const fl = (n, size = 20, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 ${size} ${size}" fill="currentColor" aria-hidden="true">${inner(`${DL}/fluentui-svg-icons-1.1.348/package/icons/${n}_${size}_regular.svg`)}</svg>`;
export const flF = (n, size = 20, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 ${size} ${size}" fill="currentColor" aria-hidden="true">${inner(`${DL}/fluentui-svg-icons-1.1.348/package/icons/${n}_${size}_filled.svg`)}</svg>`;
export const STAR = 'M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z';
export const starSvg = (on, cls = '') => `<svg class="star ${on ? '' : 'off'} ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR}" stroke-linejoin="round"/></svg>`;
export const stars5 = (n) => `<span class="stars" role="img" aria-label="${n} of 5 stars">${[1, 2, 3, 4, 5].map((i) => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : 'off'}"><path d="${STAR}" stroke-linejoin="round"/></svg>`).join('')}</span>`;

// grease-pencil marks, jittered per frame so no two circles are identical
export function penCircle(seed) {
  const r = rng(seed * 7 + 3);
  const a0 = r() * 6.28, pts = [];
  const N = 22, sweep = 6.28 * 1.07;
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = a0 + sweep * t;
    const rad = 1 + (r() - 0.5) * 0.06 + t * 0.045;
    pts.push([50 + Math.cos(a) * 47 * rad, 30 + Math.sin(a) * 27 * rad]);
  }
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`;
  }
  return `<svg class="mark pick" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
}
export function penCross(seed) {
  const r = rng(seed * 5 + 11), j = () => (r() - 0.5) * 6;
  return `<svg class="mark rej" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M${(5 + j()).toFixed(1)},${(5 + j()).toFixed(1)} Q50,${(30 + j()).toFixed(1)} ${(95 + j()).toFixed(1)},${(55 + j()).toFixed(1)}"/><path d="M${(94 + j()).toFixed(1)},${(4 + j()).toFixed(1)} Q50,${(32 + j()).toFixed(1)} ${(6 + j()).toFixed(1)},${(56 + j()).toFixed(1)}"/></svg>`;
}

// the shoot: "Quay wedding", 19 Sep 2026
export const SHOOT = [
  { id: '0131', r: 3 }, { id: '0132', r: 2 }, { id: '0133', r: 3 }, { id: '0134', r: 5, f: 'pick' }, { id: '0135', r: 0, f: 'rej' }, { id: '0137', r: 2 },
  { id: '0138', r: 3, collapsed: 2 },
  { id: '0140', r: 4, f: 'pick' }, { id: '0141', r: 3 },
  { stack: [{ id: '0142', r: 4, sel: 'A' }, { id: '0143', r: 3, sel: 'B' }, { id: '0144', r: 2, f: 'rej' }] },
  { id: '0145', r: 3 }, { id: '0146', r: 0, f: 'rej' },
  { id: '0147', r: 2 }, { id: '0148', r: 4, f: 'pick' }, { id: '0149', r: 3 }, { id: '0150', r: 1, f: 'rej' }, { id: '0151', r: 3 }, { id: '0152', r: 5, f: 'pick' }, { id: '0153', r: 4, f: 'pick' },
  { id: '0154', r: 3 }, { id: '0155', r: 4, f: 'pick' }, { id: '0156', r: 2 },
  { id: '0157', r: 1, f: 'rej' }, { id: '0158', r: 3 }, { id: '0159', r: 5, f: 'pick' }, { id: '0160', r: 0, f: 'rej' }, { id: '0161', r: 3 }, { id: '0162', r: 4, f: 'pick' }, { id: '0163', r: 2 }, { id: '0164', r: 3 },
];
export const imgSize = (id, w, h) => { const a = frameAspect(id); return a >= w / h ? [w, Math.round(w / a)] : [Math.round(h * a), h]; };
export const fill = (id) => `<svg class="img" role="img" aria-label="Frame ${id}"><use href="#f${id}"/></svg>`;
export const img = (id, w, h) => { const [W, H] = imgSize(id, w, h); return `<svg class="img" width="${W}" height="${H}" role="img" aria-label="Frame ${id}"><use href="#f${id}"/></svg>`; };

const ARROW = '<svg class="arrow" viewBox="0 0 7 9" aria-hidden="true"><path d="M0 0 L7 4.5 L0 9z"/></svg>';
export function cell(c, ic) {
  const mark = c.f === 'pick' ? penCircle(+c.id) : c.f === 'rej' ? penCross(+c.id) : '';
  const flag = c.f === 'pick' ? `<span class="fl pick">${ic.flag}Pick</span>` : c.f === 'rej' ? `<span class="fl rej">${ic.x}Reject</span>` : `<span class="fl"></span>`;
  const rt = `<span class="rt nums">${starSvg(c.r > 0)}${c.r > 0 ? c.r : '–'}</span>`;
  const cls = ['cell', c.f === 'rej' ? 'rej' : '', c.sel === 'A' ? 'sel' : '', c.sel === 'B' ? 'sel2' : '', c.collapsed ? 'collapsed' : ''].filter(Boolean).join(' ');
  const badge = c.sel ? `<span class="badge ${c.sel === 'B' ? 'b' : ''}">${c.sel}</span>` : '';
  const sb = c.collapsed ? `<span class="stackbadge">${ic.layers}×${c.collapsed}</span>` : c.pos ? `<span class="stackbadge">${ic.layers}${c.pos}</span>` : '';
  return `<div class="${cls}"><div class="ph">${fill(c.id)}${badge}${sb}${mark}</div><div class="reb">${ARROW}<span class="no nums">${c.id}</span>${rt}${flag}</div></div>`;
}
export function grid(ic) {
  return `<div class="grid">${SHOOT.map((c) => {
    if (c.stack) {
      const cells = c.stack.map((s, i) => cell({ ...s, pos: `${i + 1}/3` }, ic)).join('');
      return `<div class="stack">${cells}<div class="cap">${ic.layers}<span>Burst of 3, 0.4 s apart: A and B are open in Compare</span></div></div>`;
    }
    return cell(c, ic);
  }).join('')}</div>`;
}
export const symbols = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${symbolMarkup()}</defs></svg>`;

// 100% loupe: crop of the real frame art, centred on the mast foot and cabin
export function loupe(id, cx, cy, size = 60) {
  const x = cx - size / 2, y = cy - size / 2;
  return `<div class="loupe" aria-label="100 percent focus check"><svg viewBox="${x} ${y} ${size} ${size}"><use href="#f${id}" x="0" y="0" width="600" height="400"/></svg><svg class="x" viewBox="0 0 108 108" aria-hidden="true"><path d="M54 40V48M54 60V68M40 54H48M60 54H68" stroke="#f5f5f5" stroke-opacity=".85" stroke-width="1.4" fill="none"/></svg></div>`;
}
export const histogram = () => {
  const r = rng(77); let d = 'M0,64';
  for (let i = 0; i <= 64; i++) { const x = (i / 64) * 256; const v = 6 + 44 * Math.exp(-Math.pow((i - 14) / 12, 2)) + 22 * Math.exp(-Math.pow((i - 46) / 8, 2)) + 10 * Math.exp(-Math.pow((i - 24) / 18, 2)) + r() * 3; d += ` L${x.toFixed(0)},${(64 - Math.min(60, v)).toFixed(1)}`; }
  return `<svg class="hist" viewBox="0 0 256 64" preserveAspectRatio="none" role="img" aria-label="Luminance histogram, weighted to the shadows"><path d="${d} L256,64Z" fill="#a0a0a0"/></svg>`;
};
export const EXIF = [['Camera', 'Varda X2'], ['Lens', 'Linden 35 mm f/1.4'], ['Focal length', '35 mm'], ['Exposure', 'f/2.8 · 1/60 s · ISO 3200'], ['Exposure comp.', '−0.7 EV'], ['White balance', '5200 K, +4 tint'], ['Captured', '19 Sep 2026, 19:41:08'], ['Size', '6000 × 4000, 24 MP']];
export const KEYWORDS = ['harbour', 'blue hour', 'boats', 'quay', 'walk to reception', 'masts'];
