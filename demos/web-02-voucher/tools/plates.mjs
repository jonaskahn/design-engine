// Hand-built herbarium sheet illustrations (SVG symbols). Imitation, not scans.
// Each plate is a <symbol viewBox="0 0 224 320"> so tiles and the inspector reuse it.

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => +n.toFixed(1);
const GREENS = ['#76803F', '#84823F', '#4F6330', '#697A3A', '#6C7B3D', '#8A8440', '#5E7237'];
const STEM = '#6B5A34', STEM_HI = '#8B7747';
const pick = (r, a) => a[Math.floor(r() * a.length)];

export const defs = `
<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" values="0 0 0 0 .42  0 0 0 0 .34  0 0 0 0 .2  0 0 0 .1 0"/></filter>
<filter id="lift" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx=".5" dy=".8" stdDeviation=".55" flood-color="#2B2410" flood-opacity=".28"/></filter>
<radialGradient id="age" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#ECE4CE"/><stop offset="1" stop-color="#DBCEAC"/></radialGradient>
<symbol id="lf" overflow="visible"><path d="M0 0 C3 -8.5 16 -9.5 28 0 C16 9.5 3 8.5 0 0Z" fill="currentColor" stroke="#46552A" stroke-width=".45" stroke-opacity=".7"/><path d="M0 0 L27 0 M7 0 L12 -4.6 M7 0 L12 4.6 M14 0 L19 -4.2 M14 0 L19 4.2" stroke="#3E4B24" stroke-width=".5" opacity=".6" fill="none"/></symbol>
<symbol id="pin" overflow="visible"><path d="M0 0 C3 -2.6 9 -2.8 14 0 C9 2.8 3 2.6 0 0Z" fill="currentColor" stroke="#3E4B24" stroke-width=".3" stroke-opacity=".6"/></symbol>
<symbol id="pt" overflow="visible"><path d="M0 0 C2 -5 8 -5.4 11 0 C8 5.4 2 5 0 0Z" fill="currentColor" stroke="#7B6F4C" stroke-width=".35" stroke-opacity=".7"/></symbol>
<symbol id="ht" overflow="visible"><path d="M0 0 C-9 -4 -10 -14 -3 -14 C0 -14 0 -11 0 -9 C0 -11 0 -14 3 -14 C10 -14 9 -4 0 0Z" fill="currentColor" stroke="#46552A" stroke-width=".4" stroke-opacity=".7"/></symbol>
`;

const leaf = (x, y, rot, sx, sy, c) => `<use href="#lf" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sx)} ${f(sy)})" color="${c}"/>`;
const petal = (x, y, rot, s, c) => `<use href="#pt" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})" color="${c}"/>`;
const stem = (d, w) => `<path d="${d}" fill="none" stroke="${STEM}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${STEM_HI}" stroke-width="${f(w * 0.34)}" stroke-linecap="round" transform="translate(-.3 -.3)"/>`;
const flower = (x, y, n, s, c, rot = 0, centre = '#D9B648') => {
  let o = '';
  for (let i = 0; i < n; i++) o += petal(x, y, rot + (360 / n) * i, s, c);
  return o + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s * 0.22)}" fill="${centre}" stroke="#8A6D1E" stroke-width=".3"/>`;
};
const qpt = (p0, p1, p2, t) => {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
    Math.atan2(2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]), 2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])) * 180 / Math.PI];
};

// ---- plant forms ----
const forms = {
  fern(r) {
    const base = [104, 258]; let o = '';
    for (const fr of [{ a: -64, L: 140 }, { a: -36, L: 188 }, { a: -9, L: 218 }, { a: 20, L: 190 }, { a: 50, L: 142 }, { a: -84, L: 90 }, { a: 72, L: 92 }]) {
      const ang = fr.a * Math.PI / 180, ang2 = ang * 0.45;
      const tip = [base[0] + Math.sin(ang) * fr.L, base[1] - Math.cos(ang) * fr.L];
      const ctl = [base[0] + Math.sin(ang2) * fr.L * 0.58, base[1] - Math.cos(ang2) * fr.L * 0.58];
      o += `<path d="M${base} Q${f(ctl[0])},${f(ctl[1])} ${f(tip[0])},${f(tip[1])}" fill="none" stroke="#5C5030" stroke-width="1.5" stroke-linecap="round"/>`;
      const N = Math.round(fr.L / 9);
      for (let k = 1; k <= N; k++) {
        const t = 0.1 + 0.88 * k / N, [x, y, th] = qpt(base, ctl, tip, t);
        const len = (26 - t * 17) * (0.55 + fr.L / 420);
        for (const s of [-1, 1]) o += `<use href="#pin" transform="translate(${f(x)} ${f(y)}) rotate(${f(th + s * 62)}) scale(${f(len / 14)} ${f(len / 14 * 1.15)})" color="${pick(r, GREENS)}"/>`;
      }
    }
    return o;
  },
  trillium(r) {
    let o = stem('M108,256 C106,210 110,160 110,122', 3);
    o += stem('M108,256 C96,262 80,262 70,256', 1.4) + stem('M108,256 C122,264 140,262 152,256', 1.4);
    for (const a of [-158, -22, 96]) o += leaf(110, 122, a, 2.7, 2.7, pick(r, GREENS));
    o += stem('M110,122 L110,98', 1.4);
    for (const a of [-90, 30, 150]) o += petal(110, 98, a, 3.1, '#F4EEDB');
    o += `<circle cx="110" cy="98" r="2.6" fill="#D9B648" stroke="#8A6D1E" stroke-width=".3"/>`;
    return o;
  },
  sedge(r) {
    let o = '';
    for (let i = 0; i < 20; i++) {
      const bx = 100 + (r() - 0.5) * 16, tx = 100 + (r() - 0.5) * 150, ty = 40 + r() * 120;
      const c = pick(r, ['#7A7C3C', '#8A8440', '#6C7B3D', '#5E7237']);
      o += `<path d="M${f(bx)},258 Q${f(bx + (tx - bx) * 0.2)},${f(ty + 70)} ${f(tx)},${f(ty)}" fill="none" stroke="${c}" stroke-width="${f(1.3 + r() * 0.9)}" stroke-linecap="round"/>`;
    }
    for (const [x, y] of [[84, 70], [122, 52], [150, 86]]) {
      o += `<path d="M${100 + (x - 100) * 0.2},258 Q${x + 8},170 ${x},${y + 24}" fill="none" stroke="${STEM}" stroke-width="1.2"/>`;
      for (let k = 0; k < 5; k++) o += `<ellipse cx="${x + (r() - 0.5) * 3}" cy="${y + k * 5.4}" rx="2.6" ry="3.4" fill="#A9894B" stroke="#6B5A34" stroke-width=".4"/>`;
    }
    return o;
  },
  oxalis(r) {
    let o = '';
    const pts = [[56, 112, -20], [108, 78, 5], [158, 108, 22], [82, 150, -8], [136, 150, 10]];
    for (const [x, y, a] of pts) {
      o += stem(`M108,258 C${f(108 + (x - 108) * 0.2)},210 ${f(x)},${f(y + 60)} ${x},${y}`, 1.5);
      for (const da of [-50, 0, 50]) o += `<use href="#ht" transform="translate(${x} ${y}) rotate(${a + da + 180}) scale(1.5)" color="${pick(r, GREENS)}"/>`;
    }
    for (const [x, y] of [[40, 190], [172, 176]]) {
      o += stem(`M108,258 C${f((108 + x) / 2)},230 ${x},${y + 40} ${x},${y}`, 1.2) + flower(x, y, 5, 8, '#F1E8DC', 10, '#C8B060');
    }
    return o;
  },
  maple(r) {
    let o = stem('M54,262 C66,200 100,150 150,78', 3.2) + stem('M96,176 C118,176 138,184 168,170', 1.8) + stem('M70,224 C52,210 38,196 28,172', 1.6);
    const lobes = (x, y, s, rot, c) => {
      let d = '';
      for (let i = 0; i < 14; i++) {
        const a = (rot + i * 360 / 14) * Math.PI / 180, rr = (i % 2 === 0 ? 1 : 0.55) * (i === 0 || i === 4 || i === 10 ? 1 : 0.82) * s;
        d += (i ? 'L' : 'M') + f(x + Math.cos(a) * rr) + ',' + f(y + Math.sin(a) * rr);
      }
      return `<path d="${d}Z" fill="${c}" stroke="#46552A" stroke-width=".5" stroke-linejoin="round"/><path d="M${x},${y} L${f(x + Math.cos(rot * Math.PI / 180) * s * 0.9)},${f(y + Math.sin(rot * Math.PI / 180) * s * 0.9)}" stroke="#3E4B24" stroke-width=".6"/>`;
    };
    for (const [x, y, s, rot] of [[150, 66, 34, -80], [172, 160, 32, -20], [30, 160, 28, 200], [104, 120, 30, -140], [62, 214, 26, 160]]) o += lobes(x, y, s, rot, pick(r, GREENS));
    return o;
  },
  rubus(r) {
    let o = stem('M54,262 C58,180 90,110 176,66', 3) + stem('M100,150 C118,182 136,196 160,200', 1.8);
    for (const [x, y, a] of [[84, 200, 200], [110, 130, -150], [146, 94, -60], [150, 198, 30], [70, 162, 190]]) {
      for (const da of [-38, 0, 38]) o += leaf(x, y, a + da, 1.1, 1.25, pick(r, GREENS));
    }
    for (const [x, y] of [[176, 62], [122, 112], [38, 150]]) o += flower(x, y, 5, 10, '#C98A9C', 18, '#D9B648');
    return o;
  },
  shrub(r, kind = 'urn') {
    let o = stem('M80,262 C72,214 58,168 74,128', 3.2) + stem('M74,128 C86,96 100,84 111,56', 2.6) + stem('M74,176 C100,168 128,160 168,148', 2.1) + stem('M76,118 C62,104 48,96 34,86', 1.6) + stem('M90,98 C110,100 128,92 142,82', 1.4);
    const along = (p0, p1, p2, n, sz, side) => {
      for (let i = 0; i < n; i++) {
        const t = 0.08 + 0.9 * i / n, [x, y, th] = qpt(p0, p1, p2, t);
        o += leaf(x, y, th + (i % 2 ? 1 : -1) * (48 + r() * 22), sz * (1.15 - t * 0.5), sz * (1.3 - t * 0.55), pick(r, GREENS));
      }
    };
    along([80, 262], [66, 190], [74, 128], 9, 1.15); along([74, 128], [92, 92], [111, 56], 7, 0.9); along([74, 176], [114, 160], [168, 148], 9, 1.0); along([76, 118], [56, 100], [34, 86], 5, 0.8); along([90, 98], [118, 102], [142, 82], 5, 0.8);
    if (kind === 'urn') for (let i = 0; i < 9; i++) { const [x, y] = qpt([74, 176], [114, 160], [168, 148], 0.16 + i * 0.09); o += `<path d="M${f(x)},${f(y)} l1,6" stroke="${STEM}" stroke-width=".6"/><ellipse cx="${f(x + 1)}" cy="${f(y + 9)}" rx="3" ry="4.2" fill="#F3EBDA" stroke="#B9AE8C" stroke-width=".4"/><circle cx="${f(x + 1)}" cy="${f(y + 13)}" r=".9" fill="#B7727F"/>`; }
    if (kind === 'bell') for (let i = 0; i < 8; i++) { const [x, y] = qpt([74, 176], [114, 160], [168, 148], 0.14 + i * 0.1); o += `<ellipse cx="${f(x)}" cy="${f(y + 8)}" rx="2.8" ry="3.4" fill="#C98A9C" stroke="#8F5767" stroke-width=".4"/>`; }
    if (kind === 'bracts') for (const [x, y] of [[111, 52], [142, 80], [34, 84]]) for (let k = 0; k < 4; k++) o += petal(x, y, 45 + k * 90, 3.4, '#F4EEDB');
    return o;
  },
  rosette(r) {
    let o = '';
    for (let i = 0; i < 9; i++) {
      const a = -160 + i * 18 + (r() - 0.5) * 6, L = 70 + r() * 50, tx = 108 + Math.cos(a * Math.PI / 180) * L, ty = 232 + Math.sin(a * Math.PI / 180) * L * 0.95;
      o += stem(`M108,252 Q${f((108 + tx) / 2)},${f((252 + ty) / 2 + 14)} ${f(tx)},${f(ty)}`, 1.1);
      o += `<ellipse cx="${f(tx)}" cy="${f(ty - 6)}" rx="${f(11 + r() * 4)}" ry="${f(8 + r() * 3)}" fill="${pick(r, GREENS)}" stroke="#46552A" stroke-width=".45" transform="rotate(${f(a + 90)} ${f(tx)} ${f(ty)})"/>`;
    }
    for (const [x, y] of [[70, 70], [112, 50], [150, 78]]) {
      o += stem(`M108,252 C${f(108 + (x - 108) * 0.1)},180 ${x},${y + 80} ${x},${y}`, 1.1);
      for (const [dx, dy] of [[0, 0], [8, 10], [-8, 12]]) o += flower(x + dx, y + dy, 5, 7, '#F4EEDB', 14, '#C98A9C');
    }
    return o;
  },
  columbine(r) {
    let o = '';
    for (const [x, y] of [[56, 178], [150, 190], [104, 226]]) {
      o += stem(`M104,262 C${f((104 + x) / 2)},240 ${x},${y + 30} ${x},${y}`, 1.3);
      for (const [dx, dy] of [[-12, -6], [12, -6], [0, -14], [-14, 8], [14, 8], [0, 6]]) o += `<circle cx="${x + dx}" cy="${y + dy}" r="9" fill="${pick(r, GREENS)}" stroke="#46552A" stroke-width=".5"/>`;
    }
    for (const [x, y, c] of [[70, 60, 1], [148, 86, 2]]) {
      o += stem(`M104,262 C${f((104 + x) / 2)},200 ${x},${y + 90} ${x},${y + 8}`, 1.5);
      for (let k = 0; k < 5; k++) o += petal(x, y, -90 + (k - 2) * 28 + (c === 2 ? 8 : -6), 3.2, '#B23A55');
      for (let k = 0; k < 5; k++) o += petal(x, y, 90 + (k - 2) * 36, 1.7, '#D9B648');
      o += `<ellipse cx="${x}" cy="${y}" rx="4" ry="5" fill="#D9B648" stroke="#8A6D1E" stroke-width=".4"/>`;
    }
    return o;
  },
  spike(r) {
    let o = '';
    for (const [x, ty, a] of [[70, 80, -8], [118, 40, 0], [162, 96, 10]]) {
      o += stem(`M${100 + (x - 100) * 0.1},262 C${f(100 + (x - 100) * 0.3)},200 ${x},${ty + 110} ${x},${ty}`, 1.8);
      for (let i = 0; i < 7; i++) { const y = 252 - i * 22; if (y > ty + 70) o += leaf(x + (x - 100) * 0.02 * i, y, -90 + (i % 2 ? 55 : -55), 0.8, 0.5, pick(r, GREENS)); }
      for (let i = 0; i < 12; i++) { const y = ty + 6 + i * 6.6, s = 1 - i * 0.02; o += petal(x, y, -30 + (i % 2) * 60 - 90 + 90 * 0, 2.2 * s, '#B23A55') + petal(x, y, 150 - (i % 2) * 60, 2.0 * s, '#C4455B'); }
    }
    return o;
  },
  lily(r) {
    let o = '';
    for (const [a, s] of [[-140, 2.6], [-40, 2.4]]) { o += leaf(108, 248, a, s, s * 0.85, '#6C7B3D'); o += `<g transform="translate(108 248) rotate(${a}) scale(${s} ${f(s * 0.85)})">${[7, 13, 19].map((x, i) => `<circle cx="${x}" cy="${(i % 2 ? 2 : -2.4)}" r="1.1" fill="#7A5A32" opacity=".55"/>`).join('')}</g>`; }
    o += stem('M108,248 C106,200 100,150 118,108 C124,96 134,92 140,94', 1.6);
    for (let k = 0; k < 6; k++) o += `<use href="#pt" transform="translate(140 94) rotate(${f(-40 + k * 60)}) scale(2.6 1.4)" color="#EFE7CD"/>`;
    o += `<circle cx="140" cy="94" r="3.4" fill="#D9B648" stroke="#8A6D1E" stroke-width=".4"/>`;
    return o;
  },
  orchid(r) {
    let o = leaf(110, 256, -100, 2.2, 3.0, '#5E7237') + stem('M112,252 C112,190 100,140 106,96', 1.6);
    for (const a of [-120, -60, -105, -75, 160]) o += petal(106, 96, a + 0, 3.2, '#C98A9C');
    o += `<ellipse cx="106" cy="110" rx="10" ry="14" fill="#EFE2E3" stroke="#8F5767" stroke-width=".5"/><circle cx="104" cy="112" r="1.1" fill="#A9566C"/><circle cx="108" cy="116" r="1.1" fill="#A9566C"/><circle cx="104" cy="118" r="1.1" fill="#A9566C"/>`;
    return o;
  },
  spathe(r) {
    let o = leaf(70, 258, -66, 4.6, 5.0, '#697A3A') + leaf(140, 258, -118, 3.6, 4.0, '#6C7B3D');
    o += stem('M118,258 C118,200 116,150 120,98', 3);
    o += `<path d="M120,100 C98,98 94,56 120,26 C148,56 142,98 120,100Z" fill="#D9B648" stroke="#8A6D1E" stroke-width=".6"/><path d="M120,100 C112,70 118,44 120,30" fill="none" stroke="#A98A22" stroke-width=".6"/><rect x="117" y="60" width="6" height="30" rx="3" fill="#B7A25A" stroke="#7B6F2E" stroke-width=".4"/>`;
    return o;
  },
};

export function plate(id, kind, seed, opts = {}) {
  const r = rng(seed);
  const body = kind === 'shrub' ? forms.shrub(r, opts.kind) : forms[kind](r);
  const strap = (x, y, w, h, rot) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#F3EDDA" stroke="#C8BB97" stroke-width=".5" transform="rotate(${rot} ${x + w / 2} ${y + h / 2})" opacity=".92"/>`;
  const sy = 120 + Math.floor(r() * 40);
  return `<symbol id="p-${id}" viewBox="0 0 224 320">
<rect width="224" height="320" fill="url(#age)"/><rect width="224" height="320" filter="url(#paper)"/><rect x=".5" y=".5" width="223" height="319" fill="none" stroke="#C8BB97"/>
<g filter="url(#lift)">${body}</g>
${strap(52, sy, 44, 8, -22 + f(r() * 10))}${strap(120, 190 + Math.floor(r() * 24), 40, 8, 24)}
<rect x="118" y="262" width="94" height="46" fill="#F7F1DF" stroke="#C8BB97" stroke-width=".6"/><path d="M124,272 h82 M124,280 h64 M124,288 h74 M124,296 h46" stroke="#6F6446" stroke-width="1.3" opacity=".55"/>
<rect x="14" y="296" width="60" height="6" fill="#2A2418" opacity=".85"/><path d="M14,296 v-3 M26,296 v-3 M38,296 v-3 M50,296 v-3 M62,296 v-3 M74,296 v-3" stroke="#2A2418" stroke-width=".6"/>
<circle cx="32" cy="272" r="11" fill="none" stroke="#A8203A" stroke-width="1.1" opacity=".72"/><path d="M24,272 h16 M27,266 h10 M27,278 h10" stroke="#A8203A" stroke-width="1" opacity=".72"/>
</symbol>`;
}
