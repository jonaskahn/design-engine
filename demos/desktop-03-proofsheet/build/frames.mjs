// Procedural "photographs" for Proofsheet: every frame is composed in a 600x400 space and
// cropped by the symbol's viewBox (3:2 full, 4:5 portrait crop, 16:9 crop). No faces, no stock images.
// Output is plain static SVG; nothing here runs in the browser.

export function rng(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n1 = (n) => +n.toFixed(1);
const lg = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops
    .map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`)
    .join('')}</linearGradient>`;
const rg = (id, stops, cx = 0.5, cy = 0.5, r = 0.5) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops
    .map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`)
    .join('')}</radialGradient>`;
const blur = (id, sx, sy = sx) =>
  `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${sx} ${sy}"/></filter>`;
const grain = (u, seed, amt = 0.4) =>
  `<filter id="${u}g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${seed}"/><feColorMatrix type="matrix" values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  ${amt} 0 0 0 -${n1(amt * 0.3)}"/></filter><rect width="600" height="400" filter="url(#${u}g)"/>`;

// ---------- reusable pieces ----------
function boat(u, i, b, dark, light, soft) {
  const { x, y, s = 1, m = 1 } = b;
  const hull = `M${n1(x - 46 * s)},${y} Q${n1(x - 4 * s)},${n1(y + 15 * s)} ${n1(x + 50 * s)},${n1(y - 5 * s)} L${n1(x + 42 * s)},${n1(y - 12 * s)} L${n1(x - 40 * s)},${n1(y - 12 * s)} Z`;
  const mt = y - 12 * s;
  const top = mt - 132 * s * m;
  const rig = [];
  rig.push(`<line x1="${x}" y1="${n1(mt)}" x2="${x}" y2="${n1(top)}" stroke="${dark}" stroke-width="${n1(1.6 * s)}"/>`);
  rig.push(`<line x1="${n1(x - 30 * s)}" y1="${n1(mt - 26 * s)}" x2="${n1(x + 6 * s)}" y2="${n1(mt - 28 * s)}" stroke="${dark}" stroke-width="${n1(1.3 * s)}"/>`);
  for (const k of [-38, -22, 26, 40]) rig.push(`<line x1="${x}" y1="${n1(top + 4)}" x2="${n1(x + k * s)}" y2="${n1(mt)}" stroke="${dark}" stroke-width=".55" opacity=".85"/>`);
  for (const k of [-30, 22]) rig.push(`<line x1="${x}" y1="${n1(top + 40 * s)}" x2="${n1(x + k * s)}" y2="${n1(mt)}" stroke="${dark}" stroke-width=".5" opacity=".7"/>`);
  rig.push(`<path d="M${x},${n1(top + 3)} l${n1(10 * s)},${n1(3 * s)} l${n1(-10 * s)},${n1(3 * s)}z" fill="${dark}"/>`);
  const cab = `<rect x="${n1(x - 14 * s)}" y="${n1(y - 24 * s)}" width="${n1(26 * s)}" height="${n1(12 * s)}" rx="${n1(2 * s)}" fill="${dark}"/>`;
  const cabLight = `<rect x="${n1(x - 8 * s)}" y="${n1(y - 21 * s)}" width="${n1(6 * s)}" height="${n1(4 * s)}" fill="${light}" opacity=".9"/>`;
  const refl = `<path d="M${n1(x - 44 * s)},${n1(y + 2)} Q${x},${n1(y + 28 * s)} ${n1(x + 48 * s)},${n1(y + 2)} L${n1(x + 40 * s)},${n1(y + 10 * s)} L${n1(x - 36 * s)},${n1(y + 10 * s)}Z" fill="${dark}" opacity=".55" filter="url(#${u}rb)"/><line x1="${x}" y1="${n1(y + 6)}" x2="${x}" y2="${n1(y + 6 + 90 * s * m)}" stroke="${dark}" stroke-width="${n1(2 * s)}" opacity=".3" filter="url(#${u}rb)"/>`;
  return `${refl}<path d="${hull}" fill="${dark}"/>${cab}${cabLight}<g${soft ? ` filter="url(#${u}sf)"` : ''}>${rig.join('')}</g>`;
}

// ---------- scenes (each returns the inner SVG for a 600x400 box) ----------

export function harbour(u, p) {
  const r = rng(p.seed);
  const hz = p.hz ?? 236;
  const sky = p.sky, water = p.water;
  const warm = p.warm ?? '#ffcf8a';
  const lamps = p.lamps ?? [{ x: 64, y: 214 }, { x: 292, y: hz - 7 }, { x: 418, y: hz - 6 }, { x: 512, y: hz - 8 }];
  let o = `<defs>${lg(u + 'sk', sky)}${lg(u + 'wt', water)}${rg(u + 'ag', [[0, p.glow ?? '#f6b074', 0.85], [1, p.glow ?? '#f6b074', 0]])}${rg(u + 'lp', [[0, warm, 0.95], [0.3, warm, 0.35], [1, warm, 0]])}${blur(u + 'cl', 9, 4)}${blur(u + 'rb', 1.2, 4)}${blur(u + 'st', 1.4, 7)}${blur(u + 'sf', p.softAmt ?? 1.1)}${blur(u + 'ag2', 14, 6)}</defs>`;
  o += `<rect width="600" height="${hz}" fill="url(#${u}sk)"/>`;
  o += `<ellipse cx="${p.gx ?? 330}" cy="${hz - 6}" rx="300" ry="${p.gry ?? 56}" fill="url(#${u}ag)" opacity="${p.gop ?? 0.8}"/>`;
  for (let i = 0; i < (p.clouds ?? 4); i++) {
    o += `<ellipse cx="${n1(60 + r() * 480)}" cy="${n1(40 + r() * (hz * 0.55))}" rx="${n1(80 + r() * 120)}" ry="${n1(8 + r() * 14)}" fill="${p.cloud ?? '#7f8fb5'}" opacity="${n1(0.16 + r() * 0.2)}" filter="url(#${u}cl)"/>`;
  }
  // far shore skyline
  let pts = `0,${hz}`;
  let x = 0;
  const shoreLights = [];
  while (x < 600) {
    const h = 4 + r() * (r() > 0.82 ? 26 : 12);
    const w = 8 + r() * 18;
    pts += ` ${n1(x)},${n1(hz - h)} ${n1(x + w)},${n1(hz - h)}`;
    if (r() > 0.55) shoreLights.push({ x: x + w / 2, y: hz - h * 0.45 });
    x += w;
  }
  pts += ` 600,${hz}`;
  o += `<polygon points="${pts}" fill="${p.shore}"/>`;
  o += `<rect y="${hz}" width="600" height="${400 - hz}" fill="url(#${u}wt)"/>`;
  o += `<ellipse cx="${p.gx ?? 330}" cy="${hz + 24}" rx="220" ry="26" fill="${p.glow ?? '#f6b074'}" opacity="${p.rop ?? 0.28}" filter="url(#${u}ag2)"/>`;
  // ripples
  for (let i = 0; i < 46; i++) {
    const yy = hz + 6 + Math.pow(r(), 1.5) * (400 - hz - 20);
    o += `<rect x="${n1(r() * 560)}" y="${n1(yy)}" width="${n1(18 + r() * 70)}" height="1" fill="${p.ripple ?? '#9fb3d6'}" opacity="${n1(0.07 + r() * 0.16)}"/>`;
  }
  // shore lights + reflections
  for (const s of shoreLights) {
    o += `<rect x="${n1(s.x - 0.8)}" y="${n1(s.y)}" width="1.8" height="1.8" fill="${warm}" opacity=".9"/>`;
    o += `<rect x="${n1(s.x - 1)}" y="${hz + 2}" width="2.2" height="${n1(12 + r() * 40)}" fill="${warm}" opacity="${n1(0.22 + r() * 0.25)}" filter="url(#${u}st)"/>`;
  }
  for (const b of p.boats) o += boat(u, 0, b, p.hullDark ?? '#05070d', warm, p.soft);
  // quay
  const qy = p.qy ?? 296;
  o += `<polygon points="0,${qy - 4} ${p.qx ?? 230},${qy + 8} ${(p.qx ?? 230) + 46},400 0,400" fill="${p.quay ?? '#07090f'}"/>`;
  for (let k = 0; k < 4; k++) {
    const yy = qy + 20 + k * 25;
    o += `<line x1="0" y1="${yy}" x2="${(p.qx ?? 230) + 20 + k * 10}" y2="${yy + 2}" stroke="#9aa6bf" stroke-width="1" opacity=".11"/>`;
    for (let j = 0; j < 6; j++) o += `<line x1="${n1(j * 40 + (k % 2) * 20)}" y1="${yy}" x2="${n1(j * 40 + (k % 2) * 20)}" y2="${yy + 24}" stroke="#9aa6bf" stroke-width="1" opacity=".08"/>`;
  }
  // bollard silhouette on quay
  o += `<rect x="150" y="${qy - 16}" width="13" height="13" rx="3" fill="#020306"/><ellipse cx="156.5" cy="${qy - 16}" rx="8" ry="3" fill="#020306"/>`;
  for (const l of lamps) {
    o += `<circle cx="${l.x}" cy="${l.y}" r="${l.r ?? 34}" fill="url(#${u}lp)"/><circle cx="${l.x}" cy="${l.y}" r="2.6" fill="#fff4d6"/>`;
    o += `<rect x="${l.x - 1}" y="${hz + 3}" width="2.4" height="${n1(46 + r() * 30)}" fill="${warm}" opacity=".42" filter="url(#${u}st)"/>`;
  }
  o += `<rect x="62" y="${lamps[0].y}" width="2.6" height="${qy - lamps[0].y}" fill="#030409"/>`;
  return o + grain(u, p.seed, p.grain ?? 0.3);
}

export function lanterns(u, p) {
  const r = rng(p.seed);
  let o = `<defs>${lg(u + 'bg', p.bg)}${rg(u + 'bk', [[0, p.bokeh ?? '#ffd48a', 0.9], [0.7, p.bokeh ?? '#ffd48a', 0.45], [1, p.bokeh ?? '#ffd48a', 0]])}${rg(u + 'bl', [[0, '#fff3cf', 1], [0.25, '#ffd98f', 0.55], [1, '#ffb45a', 0]])}${blur(u + 'b1', 2.2)}${blur(u + 'b2', 9)}</defs>`;
  o += `<rect width="600" height="400" fill="url(#${u}bg)"/>`;
  for (let i = 0; i < 26; i++) {
    const rr = 10 + r() * 26;
    o += `<circle cx="${n1(r() * 600)}" cy="${n1(r() * 250)}" r="${n1(rr)}" fill="url(#${u}bk)" opacity="${n1(0.25 + r() * 0.5)}" filter="url(#${u}b1)"/>`;
  }
  // rooflines / posts
  o += `<polygon points="0,400 0,300 70,262 140,300 190,282 190,400" fill="#06070c"/>`;
  o += `<polygon points="600,400 600,260 520,238 440,280 410,400" fill="#05060b"/>`;
  o += `<rect x="46" y="70" width="12" height="330" fill="#04050a"/><rect x="548" y="40" width="12" height="360" fill="#04050a"/>`;
  const strings = p.strings ?? [[52, 96, 554, 82, 70], [52, 150, 554, 130, 96], [52, 212, 554, 190, 70]];
  for (const [x1, y1, x2, y2, sag] of strings) {
    const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + sag * 2;
    o += `<path d="M${x1},${y1} Q${cx},${cy} ${x2},${y2}" fill="none" stroke="#05060a" stroke-width="1.6"/>`;
    for (let t = 0.06; t < 1; t += 0.065) {
      const bx = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2;
      const by = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2;
      o += `<circle cx="${n1(bx)}" cy="${n1(by + 5)}" r="${p.glowR ?? 18}" fill="url(#${u}bl)" opacity="${n1(0.7 + r() * 0.3)}"/><circle cx="${n1(bx)}" cy="${n1(by + 5)}" r="3.2" fill="#fff6dc"/>`;
    }
  }
  for (let i = 0; i < 5; i++) o += `<circle cx="${n1(r() * 600)}" cy="${n1(300 + r() * 120)}" r="${n1(30 + r() * 40)}" fill="url(#${u}bk)" opacity=".16" filter="url(#${u}b2)"/>`;
  return o + grain(u, p.seed, 0.34);
}

export function windowlight(u, p) {
  const r = rng(p.seed);
  const wx = p.wx ?? 70, wy = p.wy ?? 40, ww = p.ww ?? 190, wh = p.wh ?? 200;
  let o = `<defs>${lg(u + 'wl', p.wall ?? [[0, '#2b241f'], [1, '#171311']])}${lg(u + 'fl', [[0, '#3a3029'], [1, '#0f0c0a']])}${lg(u + 'gl', [[0, '#fffaf0'], [0.6, '#f6e3b9'], [1, '#e8c98c']])}${lg(u + 'sh', [[0, '#ffefc6', 0.5], [1, '#ffefc6', 0]], 0, 0, 1, 1)}${blur(u + 'b', 2.5)}${blur(u + 'b3', 7)}${blur(u + 'sb', 1.2)}</defs>`;
  o += `<rect width="600" height="400" fill="url(#${u}wl)"/>`;
  o += `<rect y="276" width="600" height="124" fill="url(#${u}fl)"/><rect y="272" width="600" height="6" fill="#0a0807"/>`;
  // light shaft
  o += `<polygon points="${wx + ww},${wy} ${wx + ww + 240},${wy + 110} ${wx + ww + 330},400 ${wx + ww - 30},${wy + wh}" fill="url(#${u}sh)" filter="url(#${u}b)"/>`;
  // lit floor patch with pane shapes
  o += `<polygon points="${wx + 190},300 ${wx + 460},290 ${wx + 520},388 ${wx + 150},392" fill="#e9cf99" opacity=".5" filter="url(#${u}sb)"/>`;
  for (let c = 0; c < 2; c++) for (let rr = 0; rr < 3; rr++) {
    const bx = wx + 215 + c * 120 + rr * 14, by = 302 + rr * 28;
    o += `<polygon points="${bx},${by} ${bx + 100},${by - 3} ${bx + 108},${by + 20} ${bx + 4},${by + 24}" fill="#f6dfaa" opacity=".42"/>`;
  }
  // window
  o += `<rect x="${wx - 8}" y="${wy - 8}" width="${ww + 16}" height="${wh + 16}" fill="#120e0b"/>`;
  o += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#${u}gl)"/>`;
  o += `<ellipse cx="${wx + 40}" cy="${wy + wh - 6}" rx="70" ry="30" fill="#34402a" opacity=".55" filter="url(#${u}b3)"/><ellipse cx="${wx + 150}" cy="${wy + wh + 2}" rx="60" ry="26" fill="#2a3624" opacity=".5" filter="url(#${u}b3)"/>`;
  o += `<rect x="${wx + ww / 2 - 2.5}" y="${wy}" width="5" height="${wh}" fill="#150f0c"/><rect x="${wx}" y="${wy + wh * 0.38}" width="${ww}" height="5" fill="#150f0c"/><rect x="${wx}" y="${wy + wh * 0.72}" width="${ww}" height="4" fill="#150f0c"/>`;
  // chair
  const cx = p.cx ?? 470;
  o += `<g fill="#0a0706"><rect x="${cx}" y="206" width="9" height="74" /><rect x="${cx + 62}" y="236" width="8" height="44"/><rect x="${cx}" y="236" width="70" height="9" rx="2"/><rect x="${cx}" y="170" width="9" height="40"/><rect x="${cx - 2}" y="168" width="48" height="8" rx="2"/><rect x="${cx + 8}" y="244" width="5" height="36"/></g>`;
  // dust
  for (let i = 0; i < 46; i++) {
    const t = r();
    const x = wx + ww + 40 + t * 220 + (r() - 0.5) * 80, y = wy + 80 + t * 150 + (r() - 0.5) * 90;
    o += `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(0.7 + r() * 1.3)}" fill="#fff3d2" opacity="${n1(0.25 + r() * 0.5)}"/>`;
  }
  return o + grain(u, p.seed, 0.32);
}

export function stilllife(u, p) {
  const r = rng(p.seed);
  let o = `<defs>${lg(u + 'wl', [[0, '#7d776c'], [0.45, '#3a3733'], [1, '#141312']], 0, 0, 1, 0.1)}${lg(u + 'tb', [[0, '#40342b'], [1, '#0f0b09']])}${lg(u + 'vs', [[0, '#0c1213'], [0.3, '#506567'], [0.5, '#8aa0a0'], [0.72, '#2a393b'], [1, '#080c0d']], 0, 0, 1, 0)}${rg(u + 'fl', [[0, '#f4efe2', 1], [0.6, '#cfc8b6', 1], [1, '#6d685d', 1]], 0.36, 0.32, 0.8)}${blur(u + 'b', 6)}${blur(u + 'b1', 1)}</defs>`;
  o += `<rect width="600" height="400" fill="url(#${u}wl)"/>`;
  o += `<polygon points="100,0 220,0 150,400 20,400" fill="#000" opacity=".12" filter="url(#${u}b)"/>`;
  o += `<rect y="290" width="600" height="110" fill="url(#${u}tb)"/><line x1="0" y1="290" x2="600" y2="290" stroke="#a89a85" stroke-width="1" opacity=".22"/>`;
  o += `<ellipse cx="318" cy="332" rx="86" ry="14" fill="#000" opacity=".6" filter="url(#${u}b)"/><ellipse cx="430" cy="326" rx="46" ry="8" fill="#000" opacity=".55" filter="url(#${u}b)"/>`;
  // stems and leaves
  const sx = 300, sy = 226;
  const heads = [[236, 78, 22], [300, 56, 26], [356, 84, 21], [262, 120, 19], [334, 126, 20], [284, 164, 15], [380, 140, 14]];
  for (const [hx, hy] of heads) o += `<path d="M${sx},${sy} Q${n1((sx + hx) / 2 + (r() - 0.5) * 30)},${n1((sy + hy) / 2)} ${hx},${hy}" stroke="#0e130f" stroke-width="2" fill="none"/>`;
  for (let i = 0; i < 9; i++) {
    const [hx, hy] = heads[i % heads.length];
    const t = 0.3 + r() * 0.5;
    const lx = sx + (hx - sx) * t, ly = sy + (hy - sy) * t;
    o += `<ellipse cx="${n1(lx)}" cy="${n1(ly)}" rx="14" ry="5" transform="rotate(${n1(-60 + r() * 120)} ${n1(lx)} ${n1(ly)})" fill="#0b110c"/>`;
  }
  for (const [hx, hy, rr] of heads) {
    o += `<g>`;
    for (let k = 0; k < 7; k++) o += `<circle cx="${n1(hx + (r() - 0.5) * rr * 1.1)}" cy="${n1(hy + (r() - 0.5) * rr * 1.1)}" r="${n1(rr * (0.38 + r() * 0.22))}" fill="url(#${u}fl)"/>`;
    o += `</g>`;
  }
  // vase
  o += `<path d="M284,${sy - 4} h32 c0,16 -2,26 8,42 c20,34 30,64 18,94 c-4,12 -14,16 -42,16 s-38,-4 -42,-16 c-12,-30 -2,-60 18,-94 c10,-16 8,-26 8,-42z" fill="url(#${u}vs)"/>`;
  o += `<path d="M287,${sy + 6} h26" stroke="#c9d6d4" stroke-width="1" opacity=".5"/>`;
  // glasses
  o += `<g fill="none" stroke="#e8f0ef" stroke-opacity=".7" stroke-width="1.5"><path d="M420,226 c-2,36 6,50 20,52 c14,-2 22,-16 20,-52z"/><path d="M440,278 v32"/><ellipse cx="440" cy="312" rx="20" ry="4"/></g><path d="M424,248 c2,22 8,30 16,31 c8,-1 14,-9 16,-31z" fill="#59151f" opacity=".85"/><path d="M426,230 c0,18 3,34 8,44" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" fill="none"/>`;
  o += `<g fill="none" stroke="#e8f0ef" stroke-opacity=".6" stroke-width="1.5"><path d="M494,244 c-2,30 4,42 16,44 c12,-2 18,-14 16,-44z"/><path d="M510,288 v22"/><ellipse cx="510" cy="311" rx="16" ry="3.4"/></g>`;
  return o + grain(u, p.seed, 0.36);
}

export function arch(u, p) {
  let o = `<defs>${lg(u + 'wl', [[0, '#e0c08e'], [1, '#b38b5a']])}${lg(u + 'in', [[0, '#120b08'], [1, '#3b2a1d']])}${lg(u + 'st', [[0, '#d9b98a'], [1, '#a47f52']])}${blur(u + 'b', 0.6)}${blur(u + 'b2', 3)}</defs>`;
  o += `<rect width="600" height="400" fill="url(#${u}wl)"/>`;
  for (let i = 0; i < 9; i++) o += `<line x1="0" y1="${40 + i * 42}" x2="600" y2="${40 + i * 42}" stroke="#7a5b38" stroke-width="1" opacity=".18"/>`;
  o += `<path d="M196,400 V196 A74,74 0 0 1 344,196 V400Z" fill="#6d4f31"/>`;
  o += `<path d="M208,400 V198 A62,62 0 0 1 332,198 V400Z" fill="url(#${u}in)"/>`;
  o += `<rect x="248" y="224" width="52" height="176" fill="#f0d9a3" opacity=".9"/><rect x="248" y="224" width="52" height="176" fill="#6a4a2b" opacity=".35"/>`;
  o += `<path d="M208,400 V198 A62,62 0 0 1 270,136" stroke="#f2d9a8" stroke-width="2" fill="none" opacity=".6"/>`;
  // shadow plane
  o += `<polygon points="420,0 600,0 600,400 300,400" fill="#1b2338" opacity=".62"/>`;
  o += `<polygon points="420,0 428,0 308,400 300,400" fill="#1b2338" opacity=".5" filter="url(#${u}b)"/>`;
  o += `<rect x="470" y="86" width="40" height="86" rx="20" fill="#0a0d16" opacity=".85"/><rect x="474" y="92" width="32" height="30" rx="14" fill="#6d7ea3" opacity=".35"/>`;
  // steps
  for (let i = 0; i < 3; i++) {
    const y = 352 + i * 16;
    o += `<polygon points="${176 - i * 14},${y} ${364 + i * 14},${y} ${364 + i * 14},${y + 16} ${176 - i * 14},${y + 16}" fill="#8a6a44"/><polygon points="${176 - i * 14},${y} ${364 + i * 14},${y} ${356 + i * 14},${y - 6} ${184 - i * 14},${y - 6}" fill="url(#${u}st)"/>`;
  }
  // plant pot
  o += `<ellipse cx="150" cy="352" rx="22" ry="5" fill="#000" opacity=".25" filter="url(#${u}b2)"/><path d="M134,300 h32 l-4,50 h-24z" fill="#8c3f2c"/><g stroke="#2b3a21" stroke-width="3" fill="none" stroke-linecap="round"><path d="M150,300 q-18,-40 -34,-52"/><path d="M150,300 q-4,-50 4,-74"/><path d="M150,300 q20,-36 40,-44"/></g>`;
  return o + grain(u, p.seed, 0.26);
}

export function mast(u, p) {
  const r = rng(p.seed);
  let o = `<defs>${lg(u + 'sk', [[0, '#4d6683'], [0.55, '#9fb1c3'], [1, '#d7dde0']])}${blur(u + 'c', 12, 6)}</defs>`;
  o += `<rect width="600" height="400" fill="url(#${u}sk)"/>`;
  for (let i = 0; i < 7; i++) o += `<ellipse cx="${n1(120 + r() * 360)}" cy="${n1(30 + r() * 220)}" rx="${n1(60 + r() * 110)}" ry="${n1(12 + r() * 20)}" fill="#fff" opacity="${n1(0.25 + r() * 0.3)}" filter="url(#${u}c)"/>`;
  o += `<path d="M168,400 L300,64 L432,400" fill="none" stroke="#10151c" stroke-width=".7" opacity=".8"/><path d="M216,400 L300,40 L384,400" fill="none" stroke="#10151c" stroke-width=".6" opacity=".7"/><line x1="300" y1="40" x2="196" y2="262" stroke="#10151c" stroke-width=".6"/><line x1="300" y1="40" x2="404" y2="262" stroke="#10151c" stroke-width=".6"/>`;
  o += `<rect x="297" y="0" width="6" height="368" fill="#0e131a"/><rect x="299.6" y="0" width="1.2" height="368" fill="#6b7f95" opacity=".8"/>`;
  for (const [y, w] of [[120, 38], [210, 54]]) o += `<line x1="${300 - w}" y1="${y}" x2="${300 + w}" y2="${y}" stroke="#0e131a" stroke-width="3"/><line x1="${300 - w}" y1="${y}" x2="300" y2="${y - 70}" stroke="#10151c" stroke-width=".6"/><line x1="${300 + w}" y1="${y}" x2="300" y2="${y - 70}" stroke="#10151c" stroke-width=".6"/>`;
  o += `<rect x="304" y="296" width="92" height="12" rx="6" fill="#222934"/><path d="M0,368 H600 V400 H0z" fill="#0a0d12"/><circle cx="300" cy="360" r="6" fill="#0a0d12"/>`;
  for (const [x, y, s] of [[214, 90, 1], [452, 150, 0.7], [180, 190, 0.6]]) o += `<path d="M${x},${y} q${6 * s},${-6 * s} ${12 * s},0 q${6 * s},${-6 * s} ${12 * s},0" stroke="#1a222c" stroke-width="1.6" fill="none"/>`;
  return o + grain(u, p.seed, 0.26);
}

export function bollard(u, p) {
  const r = rng(p.seed);
  let o = `<defs>${lg(u + 'bg', [[0, '#34322e'], [1, '#14130f']])}${lg(u + 'mt', [[0, '#0a0a0a'], [0.3, '#5c5955'], [0.45, '#8a8680'], [0.7, '#262522'], [1, '#080808']], 0, 0, 1, 0)}${blur(u + 'b', 8)}${blur(u + 'b2', 3)}${rg(u + 'bk', [[0, '#ffd8a0', 0.75], [1, '#ffd8a0', 0]])}<filter id="${u}st" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .6  0 0 0 0 .58  0 0 0 0 .54  .9 0 0 0 -.3"/></filter></defs>`;
  o += `<rect width="600" height="400" fill="url(#${u}bg)"/><rect width="600" height="400" filter="url(#${u}st)" opacity=".55"/>`;
  for (let i = 0; i < 4; i++) o += `<line x1="0" y1="${60 + i * 90}" x2="600" y2="${60 + i * 90}" stroke="#08080a" stroke-width="2" opacity=".6"/>`;
  for (const [x, y, rr] of [[70, 50, 28], [140, 30, 20], [520, 70, 34], [470, 20, 18]]) o += `<circle cx="${x}" cy="${y}" r="${rr}" fill="url(#${u}bk)" filter="url(#${u}b2)"/>`;
  o += `<ellipse cx="316" cy="346" rx="130" ry="18" fill="#000" opacity=".6" filter="url(#${u}b)"/>`;
  o += `<path d="M248,334 V196 c0,-26 8,-34 8,-52 h88 c0,18 8,26 8,52 V334 c0,14 -16,18 -52,18 s-52,-4 -52,-18z" fill="url(#${u}mt)"/>`;
  o += `<ellipse cx="300" cy="144" rx="44" ry="11" fill="#3a3835"/><ellipse cx="300" cy="141" rx="40" ry="8" fill="#6d6a65"/>`;
  // rope wraps
  for (let i = 0; i < 4; i++) o += `<path d="M236,${204 + i * 17} Q300,${232 + i * 17} 364,${204 + i * 17}" fill="none" stroke="#b69a68" stroke-width="9" stroke-linecap="round"/><path d="M236,${204 + i * 17} Q300,${232 + i * 17} 364,${204 + i * 17}" fill="none" stroke="#6e5736" stroke-width="9" stroke-dasharray="2 5" opacity=".7"/>`;
  o += `<path d="M364,${204 + 17 * 3} C430,${300} 470,${324} 560,${318}" fill="none" stroke="#b69a68" stroke-width="10" stroke-linecap="round"/><path d="M364,${204 + 17 * 3} C430,300 470,324 560,318" fill="none" stroke="#6e5736" stroke-width="10" stroke-dasharray="2 5" opacity=".7"/>`;
  // coiled rope foreground
  for (let i = 0; i < 4; i++) o += `<ellipse cx="120" cy="${360 - i * 3}" rx="${86 - i * 10}" ry="${20 - i * 2}" fill="none" stroke="#a88e5f" stroke-width="8" opacity=".95"/>`;
  return o + grain(u, p.seed, 0.4);
}

export function seafog(u, p) {
  const r = rng(p.seed);
  let o = `<defs>${lg(u + 'sk', [[0, '#e8edee'], [1, '#f8f9f6']])}${lg(u + 'se', [[0, '#d6dfe1'], [1, '#c3ced1']])}${blur(u + 'b', 4)}${rg(u + 'su', [[0, '#fff', 1], [1, '#fff', 0]])}</defs>`;
  o += `<rect width="600" height="400" fill="url(#${u}sk)"/><circle cx="380" cy="150" r="130" fill="url(#${u}su)" opacity=".9"/>`;
  o += `<rect y="214" width="600" height="186" fill="url(#${u}se)"/>`;
  o += `<rect x="0" y="206" width="420" height="12" fill="#b6c0c4" opacity=".75" filter="url(#${u}b)"/>`;
  for (let i = 0; i < 12; i++) o += `<rect x="${n1(18 + i * 34 + r() * 8)}" y="${n1(190 + r() * 6)}" width="3" height="${n1(24 + r() * 6)}" fill="#8e9ba1" opacity="${n1(0.35 - i * 0.02)}"/>`;
  o += `<path d="M480,222 l30,-2 l-4,8 h-24z" fill="#9aa7ad"/><line x1="494" y1="222" x2="494" y2="188" stroke="#9aa7ad" stroke-width="1.2"/>`;
  for (let i = 0; i < 18; i++) o += `<rect x="${n1(r() * 560)}" y="${n1(232 + r() * 150)}" width="${n1(30 + r() * 80)}" height="1" fill="#fff" opacity="${n1(0.3 + r() * 0.4)}"/>`;
  return o + grain(u, p.seed, 0.2);
}

export function placesetting(u, p) {
  const r = rng(p.seed);
  let o = `<defs>${lg(u + 'ln', [[0, '#e3d6bf'], [1, '#c6b595']], 0, 0, 1, 1)}${rg(u + 'pl', [[0, '#f8f4ec'], [0.75, '#ebe4d6'], [1, '#d8cebb']], 0.45, 0.4, 0.6)}${blur(u + 'b', 7)}${blur(u + 'b1', 1)}<filter id="${u}lt" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .5" numOctaves="2" seed="9"/><feColorMatrix type="matrix" values="0 0 0 0 .45  0 0 0 0 .38  0 0 0 0 .28  .7 0 0 0 -.18"/></filter></defs>`;
  o += `<rect width="600" height="400" fill="url(#${u}ln)"/><rect width="600" height="400" filter="url(#${u}lt)" opacity=".7"/>`;
  o += `<circle cx="314" cy="216" r="122" fill="#2c2418" opacity=".4" filter="url(#${u}b)"/><circle cx="300" cy="200" r="118" fill="url(#${u}pl)"/><circle cx="300" cy="200" r="76" fill="none" stroke="#cfc4b0" stroke-width="2"/><circle cx="300" cy="200" r="72" fill="#f3eee4"/>`;
  o += `<rect x="92" y="108" width="84" height="196" rx="3" fill="#a9a48f"/><line x1="92" y1="190" x2="176" y2="190" stroke="#8b866f" stroke-width="2"/><line x1="92" y1="244" x2="176" y2="244" stroke="#8b866f" stroke-width="1.4"/><rect x="92" y="108" width="84" height="196" rx="3" fill="#000" opacity=".05"/>`;
  o += `<rect x="198" y="96" width="7" height="206" rx="3" fill="#a8a69f"/><rect x="198" y="96" width="2.4" height="206" fill="#f2f1ec" opacity=".9"/><rect x="438" y="96" width="9" height="150" rx="3" fill="#a8a69f"/><path d="M432,246 h20 v50 h-20z" fill="#8f8d86"/><rect x="438" y="96" width="2.6" height="150" fill="#f2f1ec" opacity=".9"/>`;
  o += `<circle cx="486" cy="86" r="34" fill="#7a5a34" opacity=".2" filter="url(#${u}b)"/><circle cx="480" cy="80" r="30" fill="#f6ebd2" fill-opacity=".35" stroke="#fff" stroke-opacity=".8" stroke-width="2"/><circle cx="480" cy="80" r="22" fill="none" stroke="#fff" stroke-opacity=".4"/><path d="M468,66 a16,16 0 0 1 14,-6" stroke="#fff" stroke-width="3" fill="none" opacity=".9"/>`;
  o += `<g transform="rotate(-14 300 52)"><rect x="262" y="34" width="76" height="40" rx="2" fill="#f4efe4" stroke="#d8ceb8"/><line x1="276" y1="54" x2="324" y2="54" stroke="#b2a68c" stroke-width="1.4"/></g>`;
  o += `<g stroke="#34452b" stroke-width="2.4" fill="none"><path d="M300,318 q18,-40 70,-34"/></g>`;
  for (let i = 0; i < 6; i++) o += `<ellipse cx="${n1(318 + i * 10)}" cy="${n1(300 - i * 2)}" rx="11" ry="4.5" transform="rotate(${n1(-30 + i * 6)} ${n1(318 + i * 10)} ${n1(300 - i * 2)})" fill="#45603a"/>`;
  return o + grain(u, p.seed, 0.24);
}

export function rainwindow(u, p) {
  const r = rng(p.seed);
  const cols = ['#ffb25a', '#ff7a4a', '#ffe6a3', '#8fd3e8', '#ffffff', '#ffc27a'];
  let o = `<defs>${lg(u + 'bg', [[0, '#0b1a21'], [1, '#18282d']])}${blur(u + 'b', 2.4)}${blur(u + 'b2', 0.7)}` + cols.map((c, i) => rg(u + 'c' + i, [[0, c, 0.95], [0.6, c, 0.5], [1, c, 0]])).join('') + `</defs>`;
  o += `<rect width="600" height="400" fill="url(#${u}bg)"/>`;
  for (let i = 0; i < 40; i++) {
    const rr = 9 + r() * 30;
    o += `<circle cx="${n1(r() * 600)}" cy="${n1(40 + r() * 280)}" r="${n1(rr)}" fill="url(#${u}c${Math.floor(r() * cols.length)})" opacity="${n1(0.35 + r() * 0.5)}" filter="url(#${u}b)"/>`;
  }
  for (let i = 0; i < 54; i++) {
    const x = r() * 600, y = r() * 400, rr = 1.4 + r() * 3.6;
    o += `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rr)}" ry="${n1(rr * 1.35)}" fill="#fff" fill-opacity=".07" stroke="#fff" stroke-opacity=".38" stroke-width=".7"/><circle cx="${n1(x - rr * 0.3)}" cy="${n1(y - rr * 0.5)}" r="${n1(rr * 0.28)}" fill="#fff" opacity=".8"/>`;
  }
  for (let i = 0; i < 12; i++) o += `<line x1="${n1(r() * 600)}" y1="${n1(r() * 200)}" x2="${n1(r() * 8 + 0)}" y2="0" stroke="#fff" stroke-opacity=".05" stroke-width="2" transform="translate(0 0)"/>`;
  o += `<rect y="356" width="600" height="44" fill="#06090b"/><rect y="352" width="600" height="5" fill="#2a3a40"/>`;
  return o + grain(u, p.seed, 0.4);
}

export function stairs(u, p) {
  let o = `<defs>${lg(u + 'wl', [[0, '#8a9296'], [1, '#4c5358']], 0, 0, 1, 1)}${blur(u + 'b', 1.2)}</defs>`;
  o += `<rect width="600" height="400" fill="url(#${u}wl)"/>`;
  for (let i = 0; i < 10; i++) o += `<polygon points="${-120 + i * 70},0 ${-90 + i * 70},0 ${190 + i * 70},400 ${160 + i * 70},400" fill="#1c2024" opacity=".22"/>`;
  for (let i = 0; i < 9; i++) {
    const x = 90 + i * 40, y = 372 - i * 36;
    o += `<polygon points="${x},${y} ${x + 150},${y} ${x + 150},${y + 36} ${x},${y + 36}" fill="#4b5257"/>`;
    o += `<polygon points="${x},${y} ${x + 150},${y} ${x + 164},${y - 10} ${x + 14},${y - 10}" fill="#d5d9da"/>`;
    o += `<polygon points="${x + 150},${y} ${x + 164},${y - 10} ${x + 164},${y + 26} ${x + 150},${y + 36}" fill="#2a2f33"/>`;
  }
  o += `<line x1="60" y1="260" x2="440" y2="-40" stroke="#0a0c0e" stroke-width="5"/>`;
  for (let i = 0; i < 6; i++) o += `<line x1="${110 + i * 64}" y1="${220 - i * 48}" x2="${110 + i * 64}" y2="${322 - i * 48}" stroke="#0a0c0e" stroke-width="3"/>`;
  o += `<rect y="372" width="600" height="28" fill="#202427"/>`;
  return o + grain(u, p.seed, 0.3);
}

export function jetty(u, p) {
  const r = rng(p.seed);
  let o = `<defs>${lg(u + 'sk', [[0, '#c7c9cf'], [0.7, '#eed6c2'], [1, '#f6e4d0']])}${lg(u + 'wd', [[0, '#5b4d44'], [1, '#17120f']])}${lg(u + 'sea', [[0, '#a9a6ab'], [1, '#343a46']])}${blur(u + 'b', 14, 6)}${rg(u + 'su', [[0, '#fff6e3', 1], [0.2, '#ffe7c4', 0.6], [1, '#ffe7c4', 0]])}</defs>`;
  o += `<rect width="600" height="190" fill="url(#${u}sk)"/><circle cx="300" cy="182" r="120" fill="url(#${u}su)"/>`;
  o += `<rect y="190" width="600" height="210" fill="url(#${u}sea)"/>`;
  o += `<polygon points="276,190 324,190 560,400 40,400" fill="url(#${u}wd)"/>`;
  for (let k = 1; k < 16; k++) {
    const t = Math.pow(k / 16, 1.9);
    const y = 190 + t * 210, hw = 24 + t * 236;
    o += `<line x1="${n1(300 - hw)}" y1="${n1(y)}" x2="${n1(300 + hw)}" y2="${n1(y)}" stroke="#0a0706" stroke-width="${n1(0.6 + t * 2)}" opacity=".7"/>`;
  }
  for (const f of [-0.6, -0.2, 0.2, 0.6]) o += `<line x1="300" y1="190" x2="${n1(300 + f * 360)}" y2="400" stroke="#0a0706" stroke-width="1" opacity=".3"/>`;
  for (let k = 0; k < 6; k++) {
    const t = Math.pow((k + 0.6) / 6.4, 1.8);
    const y = 190 + t * 210, hw = 24 + t * 236, h = 6 + t * 60;
    for (const sd of [-1, 1]) o += `<rect x="${n1(300 + sd * (hw + 2) - 2 - t * 3)}" y="${n1(y - h)}" width="${n1(3 + t * 7)}" height="${n1(h)}" fill="#0c0908"/>`;
  }
  o += `<rect y="176" width="600" height="30" fill="#fbeedd" opacity=".35" filter="url(#${u}b)"/>`;
  for (let i = 0; i < 20; i++) o += `<rect x="${n1(r() * 100)}" y="${n1(200 + r() * 190)}" width="${n1(20 + r() * 60)}" height="1" fill="#fff" opacity=".18"/><rect x="${n1(480 + r() * 100)}" y="${n1(200 + r() * 190)}" width="${n1(20 + r() * 60)}" height="1" fill="#fff" opacity=".16"/>`;
  return o + grain(u, p.seed, 0.26);
}

// ---------- palette presets ----------
const blueHour = { sky: [[0, '#0a1230'], [0.45, '#1d3764'], [0.8, '#6c7ea3'], [1, '#e2a47a']], water: [[0, '#2e4166'], [0.4, '#141c32'], [1, '#05070e']], shore: '#080d19', glow: '#f2a46c', cloud: '#7384ad', ripple: '#9fb3d6' };
const golden = { sky: [[0, '#3b5a8c'], [0.45, '#d89a73'], [0.85, '#ffd49a'], [1, '#ffe6b8']], water: [[0, '#d6a07a'], [0.35, '#6d5a63'], [1, '#1e1d26']], shore: '#2b2330', glow: '#ffd08e', cloud: '#f0b890', ripple: '#ffd9ac', warm: '#ffe0a8', hullDark: '#120d12', quay: '#0f0c10', gop: 0.95 };
const dusk = { sky: [[0, '#0d1230'], [0.4, '#3a3a73'], [0.78, '#b6697e'], [1, '#f2a672']], water: [[0, '#6d4f78'], [0.4, '#251f3f'], [1, '#07060f']], shore: '#0b0a18', glow: '#f09a76', cloud: '#a56a8a', ripple: '#c9a0c7' };

const frames = {};
const def = (id, vb, svg) => (frames[id] = { vb, svg });

// ---- the shoot: "Quay wedding", Sat 19 Sep 2026 ----
def('0131', '0 0 600 400', (u) => harbour(u, { seed: 131, hz: 250, ...golden, boats: [{ x: 120, y: 292, s: 1.5, m: 1 }, { x: 330, y: 270, s: 1.1 }, { x: 468, y: 262, s: 0.8 }], lamps: [{ x: 540, y: 205, r: 40 }], gx: 320, qy: 330, qx: 120 }));
def('0132', '140 0 320 400', (u) => mast(u, { seed: 132 }));
def('0133', '0 31 600 338', (u) => jetty(u, { seed: 133 }));
def('0134', '0 0 600 400', (u) => harbour(u, { seed: 134, hz: 238, ...blueHour, boats: [{ x: 150, y: 288, s: 1.35 }, { x: 300, y: 268, s: 1 }, { x: 410, y: 262, s: 0.85 }, { x: 498, y: 258, s: 0.7 }] }));
def('0135', '0 0 600 400', (u) => seafog(u, { seed: 135 }));
def('0137', '0 0 600 400', (u) => bollard(u, { seed: 140 }));
def('0138', '0 0 600 400', (u) => lanterns(u, { seed: 138, bg: [[0, '#0b1020'], [0.6, '#241b2b'], [1, '#3a2224']] }));
def('0139', '0 0 600 400', (u) => lanterns(u, { seed: 139, bg: [[0, '#04060d'], [1, '#0e0a10']], strings: [[52, 110, 554, 70, 60], [52, 190, 554, 150, 80], [52, 260, 554, 230, 60]], glowR: 11, bokeh: '#d9a15e' }));
def('0140', '0 0 600 400', (u) => windowlight(u, { seed: 141 }));
def('0141', '140 0 320 400', (u) => stilllife(u, { seed: 144 }));
const burst = { seed: 142, hz: 234, ...blueHour };
def('0142', '0 0 600 400', (u) => harbour(u, { ...burst, boats: [{ x: 168, y: 292, s: 1.45 }, { x: 352, y: 266, s: 1.05 }, { x: 470, y: 260, s: 0.8 }] }));
def('0143', '0 0 600 400', (u) => harbour(u, { ...burst, soft: true, softAmt: 1.15, boats: [{ x: 184, y: 292, s: 1.45 }, { x: 366, y: 266, s: 1.05 }, { x: 482, y: 260, s: 0.8 }] }));
def('0144', '0 0 600 400', (u) => harbour(u, { ...burst, soft: true, softAmt: 2.1, boats: [{ x: 176, y: 290, s: 1.45 }, { x: 360, y: 265, s: 1.05 }, { x: 476, y: 259, s: 0.8 }] }));
def('0145', '0 0 600 400', (u) => arch(u, { seed: 145 }));
def('0146', '140 0 320 400', (u) => stairs(u, { seed: 146 }));
def('0147', '0 0 600 400', (u) => seafog(u, { seed: 147 }));
def('0148', '0 0 600 400', (u) => placesetting(u, { seed: 148 }));
def('0149', '0 0 600 400', (u) => rainwindow(u, { seed: 149 }));
def('0150', '0 0 600 400', (u) => windowlight(u, { seed: 150, wx: 250, wy: 60, ww: 150, wh: 170, cx: 60, wall: [[0, '#1f1a22'], [1, '#100d12']] }));
def('0151', '140 0 320 400', (u) => arch(u, { seed: 151 }));
def('0152', '0 0 600 400', (u) => harbour(u, { seed: 152, hz: 226, ...dusk, boats: [{ x: 110, y: 296, s: 1.7 }, { x: 290, y: 264, s: 1.2 }, { x: 430, y: 255, s: 0.9 }, { x: 540, y: 252, s: 0.7 }], lamps: [{ x: 64, y: 206 }, { x: 214, y: 218, r: 26 }, { x: 380, y: 219, r: 26 }, { x: 560, y: 220, r: 30 }], gx: 280 }));
def('0153', '0 0 600 400', (u) => harbour(u, { seed: 153, hz: 262, ...golden, gx: 200, boats: [{ x: 210, y: 300, s: 1.8 }, { x: 440, y: 286, s: 1.3 }], lamps: [{ x: 560, y: 220, r: 34 }], qy: 340, qx: 80 }));

// ---- revision 2: eleven more frames so the sheet shows four rows (cheap generators, new seeds) ----
def('0154', '0 31 600 338', (u) => jetty(u, { seed: 154 }));
def('0155', '0 0 600 400', (u) => placesetting(u, { seed: 155 }));
def('0156', '140 0 320 400', (u) => arch(u, { seed: 156 }));
def('0157', '0 0 600 400', (u) => seafog(u, { seed: 157 }));
def('0158', '0 0 600 400', (u) => windowlight(u, { seed: 158, wx: 90, wy: 50, ww: 170, wh: 190 }));
def('0159', '140 0 320 400', (u) => mast(u, { seed: 159 }));
def('0160', '0 0 600 400', (u) => bollard(u, { seed: 160 }));
def('0161', '0 0 600 400', (u) => stairs(u, { seed: 161 }));
def('0162', '140 0 320 400', (u) => stilllife(u, { seed: 162 }));
def('0163', '0 0 600 400', (u) => arch(u, { seed: 163 }));
def('0164', '0 31 600 338', (u) => jetty(u, { seed: 164 }));

export const FRAME_IDS = Object.keys(frames);
export function symbolMarkup() {
  return FRAME_IDS.map((id) => {
    const f = frames[id];
    return `<symbol id="f${id}" viewBox="${f.vb}">${f.svg('f' + id)}</symbol>`;
  }).join('\n');
}
export function frameAspect(id) {
  const [, , w, h] = frames[id].vb.split(' ').map(Number);
  return w / h;
}

