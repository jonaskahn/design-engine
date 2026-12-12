#!/usr/bin/env node
// One-off assembler for the Offcut demo. Reads macos.tpl.html / windows.tpl.html,
// expands {{lu:name}} (Lucide), {{fl:name_size_style}} (Fluent UI System Icons) and
// {{sheet:macos|windows}} (the cutting-layout SVG), writes macos.html / windows.html.
// The written HTML is static: no script is needed to render it.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const ICONS = '/private/tmp/claude-501/s/411917824089/scratchpad/dl';
const LUCIDE = `${ICONS}/lucide-static-1.91.0/package/icons`;
const FLUENT = `${ICONS}/fluentui-svg-icons-1.1.348/package/icons`;

/* ---------------------------------------------------------------- icons */
function lucide(name, cls = '') {
  const f = join(LUCIDE, name + '.svg');
  if (!existsSync(f)) throw new Error('missing lucide icon ' + name);
  const inner = readFileSync(f, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
  return `<svg class="ic lu ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}
function fluent(name, cls = '') {
  const f = join(FLUENT, name + '.svg');
  if (!existsSync(f)) throw new Error('missing fluent icon ' + name);
  const raw = readFileSync(f, 'utf8');
  const vb = /viewBox="([^"]+)"/.exec(raw)[1];
  const inner = raw.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
  return `<svg class="ic fl ${cls}" viewBox="${vb}" aria-hidden="true" fill="currentColor">${inner}</svg>`;
}

/* ---------------------------------------------------------------- sheet */
const KERF = 3.2;
const SHEET = { w: 2440, h: 1220 };
const PARTS = [
  { id: 'A1', letter: 'A', x: 0,      y: 0,     w: 720, h: 560, lock: true,  band: ['b'] },
  { id: 'A2', letter: 'A', x: 723.2,  y: 0,     w: 720, h: 560, lock: true,  band: ['b'] },
  { id: 'A3', letter: 'A', x: 1446.4, y: 0,     w: 720, h: 560, lock: true,  band: ['b'] },
  { id: 'F1', letter: 'F', x: 2169.6, y: 0,     w: 270, h: 560, lock: false, band: ['r'] },
  { id: 'C1', letter: 'C', x: 0,      y: 563.2, w: 716, h: 596, lock: true,  band: ['t', 'b', 'l', 'r'] },
  { id: 'C2', letter: 'C', x: 719.2,  y: 563.2, w: 716, h: 596, lock: true,  band: ['t', 'b', 'l', 'r'] },
  { id: 'B1', letter: 'B', x: 1438.4, y: 563.2, w: 564, h: 520, lock: true,  band: ['t'] },
  { id: 'E1', letter: 'E', x: 1438.4, y: 1086.4, w: 564, h: 72, lock: true,  band: [] },
];
const OFFCUT = { x: 2005.6, y: 563.2, w: 434.4, h: 596 };
const CUTS = [
  { n: 1, d: 'h', at: 560,    a: 0,      b: 2440 },
  { n: 2, d: 'h', at: 1159.2, a: 0,      b: 2440 },
  { n: 3, d: 'v', at: 720,    a: 0,      b: 560 },
  { n: 4, d: 'v', at: 1443.2, a: 0,      b: 560 },
  { n: 5, d: 'v', at: 2166.4, a: 0,      b: 560 },
  { n: 6, d: 'v', at: 716,    a: 563.2,  b: 1159.2 },
  { n: 7, d: 'v', at: 1435.2, a: 563.2,  b: 1159.2 },
  { n: 8, d: 'v', at: 2002.4, a: 563.2,  b: 1159.2 },
  { n: 9, d: 'h', at: 1083.2, a: 1438.4, b: 2002.4, np: 1438.4 + 400 },
];

function sheetSVG({ s, selected = 'A2', ox = 66, oy = 74, padR = 22, padB = 52 }) {
  const X = (m) => +(ox + m * s).toFixed(2);
  const Y = (m) => +(oy + m * s).toFixed(2);
  const W = Math.round(ox + SHEET.w * s + padR);
  const H = Math.round(oy + SHEET.h * s + padB);
  const kw = Math.max(1.35, KERF * s);
  const o = [];
  o.push(`<svg class="sheet" xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="sheet-t sheet-d">`);
  o.push(`<title id="sheet-t">Cutting layout, sheet 2 of 3</title><desc id="sheet-d">Birch ply 18 mm, 2440 by 1220 millimetres. ${PARTS.length} parts placed, one ${STATS.offcut} offcut kept, waste ${STATS.s2w} percent, ${CUTS.length} saw cuts.</desc>`);
  /* grain tile: wavy lines running along the sheet length, tiles horizontally */
  const tile = (() => {
    const T = 220, ys = [5, 11, 17, 22, 28, 34, 40, 47];
    const wob = [2.2, -1.6, 2.8, -2.4, 1.8, -2.0, 2.6, -1.4];
    const op = [0.5, 0.28, 0.42, 0.22, 0.5, 0.3, 0.4, 0.25];
    const wd = [0.9, 0.6, 0.8, 0.5, 0.9, 0.6, 0.8, 0.5];
    let p = '';
    ys.forEach((y, i) => {
      const w = wob[i];
      p += `<path d="M0 ${y} C ${T * 0.25} ${y + w}, ${T * 0.5} ${y - w}, ${T * 0.75} ${y + w * 0.6} S ${T} ${y} ${T} ${y}" fill="none" stroke="var(--ply-grain)" stroke-opacity="${op[i]}" stroke-width="${wd[i]}"/>`;
    });
    return `<pattern id="grain" patternUnits="userSpaceOnUse" width="220" height="54" x="${ox}" y="${oy}">${p}</pattern>`;
  })();
  o.push(`<defs>${tile}
<pattern id="waste" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--ink)" stroke-opacity=".42" stroke-width="1"/></pattern>
<pattern id="wastekey" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink)" stroke-opacity=".55" stroke-width="1"/></pattern>
</defs>`);

  /* sheet face + grain + waste hatch */
  o.push(`<rect x="${X(0)}" y="${Y(0)}" width="${SHEET.w * s}" height="${SHEET.h * s}" fill="var(--ply-sheet)"/>`);
  o.push(`<rect x="${X(0)}" y="${Y(0)}" width="${SHEET.w * s}" height="${SHEET.h * s}" fill="url(#grain)"/>`);
  o.push(`<rect class="waste" x="${X(0)}" y="${Y(0)}" width="${SHEET.w * s}" height="${SHEET.h * s}" fill="url(#waste)"/>`);

  /* offcut to keep */
  const oc = OFFCUT;
  o.push(`<g class="offcut"><rect x="${X(oc.x)}" y="${Y(oc.y)}" width="${(oc.w * s).toFixed(2)}" height="${(oc.h * s).toFixed(2)}" fill="var(--ply-part)"/><rect x="${X(oc.x)}" y="${Y(oc.y)}" width="${(oc.w * s).toFixed(2)}" height="${(oc.h * s).toFixed(2)}" fill="url(#grain)"/>`);
  o.push(`<rect class="offcut-line" x="${X(oc.x) + 2}" y="${Y(oc.y) + 2}" width="${(oc.w * s - 4).toFixed(2)}" height="${(oc.h * s - 4).toFixed(2)}" rx="2" fill="none"/></g>`);

  /* parts */
  for (const p of PARTS) {
    const x = X(p.x), y = Y(p.y), w = +(p.w * s).toFixed(2), h = +(p.h * s).toFixed(2);
    o.push(`<g class="part${p.id === selected ? ' is-selected' : ''}" data-part="${p.id}">`);
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--ply-part)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#grain)"/>`);
    o.push(`<rect class="part-edge" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`);
    /* edge-band marks: a second line, 3 px inside the banded edge */
    const g = 3.4, in1 = 5;
    for (const e of p.band) {
      let d;
      if (e === 't') d = `M${x + in1} ${y + g}H${x + w - in1}`;
      if (e === 'b') d = `M${x + in1} ${y + h - g}H${x + w - in1}`;
      if (e === 'l') d = `M${x + g} ${y + in1}V${y + h - in1}`;
      if (e === 'r') d = `M${x + w - g} ${y + in1}V${y + h - in1}`;
      o.push(`<path class="band" d="${d}"/>`);
    }
    o.push('</g>');
  }

  /* kerf: the saw blade's real width, never thinner than 1.35 px */
  for (const c of CUTS) {
    if (c.d === 'h') o.push(`<rect class="kerf" x="${X(c.a)}" y="${(Y(c.at) + (KERF * s - kw) / 2).toFixed(2)}" width="${((c.b - c.a) * s).toFixed(2)}" height="${kw.toFixed(2)}"/>`);
    else o.push(`<rect class="kerf" x="${(X(c.at) + (KERF * s - kw) / 2).toFixed(2)}" y="${Y(c.a)}" width="${kw.toFixed(2)}" height="${((c.b - c.a) * s).toFixed(2)}"/>`);
  }

  /* selected part: heavier outline and handles, drawn over the kerf */
  const sel = PARTS.find((p) => p.id === selected);
  if (sel) {
    const x = X(sel.x), y = Y(sel.y), w = sel.w * s, h = sel.h * s;
    o.push(`<g class="sel"><rect x="${x}" y="${y}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="var(--chalk)" fill-opacity=".14"/><rect class="sel-line" x="${x}" y="${y}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="none"/>`);
    for (const [hx, hy] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h], [x + w / 2, y], [x + w / 2, y + h], [x, y + h / 2], [x + w, y + h / 2]]) o.push(`<rect class="handle" x="${(hx - 3.5).toFixed(2)}" y="${(hy - 3.5).toFixed(2)}" width="7" height="7"/>`);
    o.push('</g>');
  }

  /* part labels */
  const lockG = (cx, cy) => `<g class="glyph" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})"><rect x="-3.4" y="-0.6" width="6.8" height="5.2" rx="0.8" class="glyph-fill"/><path d="M-2.1 -0.6V-2.3a2.1 2.1 0 0 1 4.2 0V-0.6" fill="none"/></g>`;
  const spinG = (cx, cy) => `<g class="glyph" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})"><path d="M-3.6 0.4a3.6 3.6 0 1 0 1.2-2.8" fill="none"/><path d="M-4.6 -3.4v2.2h2.2" fill="none"/></g>`;
  const grainArrow = (cx, cy, len = 26) => `<g class="glyph" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})"><path d="M${-len / 2} 0H${len / 2}M${-len / 2} 0l3.4 -2.4M${-len / 2} 0l3.4 2.4M${len / 2} 0l-3.4 -2.4M${len / 2} 0l-3.4 2.4" fill="none"/></g>`;
  for (const p of PARTS) {
    const cx = X(p.x + p.w / 2), cy = Y(p.y + p.h / 2);
    const w = p.w * s, h = p.h * s, x0 = X(p.x), y0 = Y(p.y);
    const isSel = p.id === selected;
    if (h < 40) {
      o.push(`<text class="plabel${isSel ? ' sel' : ''}" x="${(x0 + 10).toFixed(1)}" y="${(cy + 5).toFixed(1)}">${p.id}</text><text class="pdim" x="${(x0 + 40).toFixed(1)}" y="${(cy + 4.5).toFixed(1)}">${p.w} × ${p.h}</text>`);
      o.push(lockG(x0 + w - 12, cy - 2));
      continue;
    }
    o.push(`<text class="plabel${isSel ? ' sel' : ''}" x="${cx.toFixed(1)}" y="${(cy - 4).toFixed(1)}" text-anchor="middle">${p.id}</text>`);
    const dimText = p.w >= p.h ? `${p.w} × ${p.h}` : `${p.h} × ${p.w}`;
    o.push(`<text class="pdim" x="${cx.toFixed(1)}" y="${(cy + 13).toFixed(1)}" text-anchor="middle">${p.letter === 'F' ? '560 × 270' : `${p.w} × ${p.h}`}</text>`);
    if (p.lock) { o.push(lockG(x0 + 13, y0 + 15)); o.push(grainArrow(cx, cy + 29)); }
    else o.push(spinG(x0 + 13, y0 + 15));
  }

  /* offcut tag: a stock sticker for the piece you keep */
  {
    const w = 142, h = 66, cx = X(oc.x + oc.w / 2), cy = Y(oc.y + oc.h / 2);
    const x = cx - w / 2, y = cy - h / 2;
    o.push(`<g class="tag"><rect class="tag-box" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="3"/>`);
    o.push(`<text class="tag-k" x="${(x + 10).toFixed(1)}" y="${(y + 19).toFixed(1)}">Offcut · keep</text>`);
    o.push(`<text class="tag-v" x="${(x + 10).toFixed(1)}" y="${(y + 40).toFixed(1)}">434 × 596</text>`);
    o.push(`<text class="tag-s" x="${(x + 10).toFixed(1)}" y="${(y + 57).toFixed(1)}">18 mm birch ply</text></g>`);
  }

  /* pencilled cut-order marks */
  for (const c of CUTS) {
    let cx, cy;
    if (c.d === 'h') { cx = c.np ? X(c.np) : X(c.a) + 12; cy = Y(c.at) + (KERF * s) / 2; }
    else { cx = X(c.at) + (KERF * s) / 2; cy = Y(c.a) + 12; }
    o.push(`<g class="cutno"><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="8.6"/><text x="${cx.toFixed(1)}" y="${(cy + 4.2).toFixed(1)}" text-anchor="middle">${c.n}</text></g>`);
  }

  /* sheet outline */
  o.push(`<rect class="sheet-edge" x="${X(0)}" y="${Y(0)}" width="${SHEET.w * s}" height="${SHEET.h * s}" fill="none"/>`);

  /* dimensions: chains of cut-to-cut sizes, plus overall */
  const tick = (x, y) => `<path class="tick" d="M${(x - 3.5).toFixed(1)} ${(y + 3.5).toFixed(1)}L${(x + 3.5).toFixed(1)} ${(y - 3.5).toFixed(1)}"/>`;
  const chainH = (line, xs, labels, below = false, ext0 = 0) => {
    const ly = line;
    let d = '';
    d += `<path class="dim" d="M${X(xs[0])} ${ly}H${X(xs[xs.length - 1])}"/>`;
    xs.forEach((m) => {
      const e1 = below ? Y(SHEET.h) + 3 : Y(0) - 3;
      d += `<path class="ext" d="M${X(m)} ${e1}V${ly + (below ? 5 : -5)}"/>` + tick(X(m), ly);
    });
    labels.forEach((t, i) => {
      const mx = (X(xs[i]) + X(xs[i + 1])) / 2;
      d += `<text class="dimt" x="${mx.toFixed(1)}" y="${(ly - 5).toFixed(1)}" text-anchor="middle">${t}</text>`;
    });
    return d;
  };
  const chainV = (line, ys, labels) => {
    let d = `<path class="dim" d="M${line} ${Y(ys[0])}V${Y(ys[ys.length - 1])}"/>`;
    ys.forEach((m) => { d += `<path class="ext" d="M${X(0) - 3} ${Y(m)}H${line - 5}"/>` + tick(line, Y(m)); });
    labels.forEach((t, i) => {
      const my = (Y(ys[i]) + Y(ys[i + 1])) / 2;
      d += `<text class="dimt" transform="translate(${line - 5} ${my.toFixed(1)}) rotate(-90)" text-anchor="middle">${t}</text>`;
    });
    return d;
  };
  o.push('<g class="dims">');
  o.push(chainH(oy - 26, [0, 721.6, 1444.8, 2168, 2440], [720, 720, 720, 270]));
  o.push(`<path class="dim" d="M${X(0)} ${oy - 54}H${X(2440)}"/>` + `<path class="ext" d="M${X(0)} ${oy - 3}V${oy - 59}M${X(2440)} ${oy - 3}V${oy - 59}"/>` + tick(X(0), oy - 54) + tick(X(2440), oy - 54) + `<text class="dimt big" x="${X(1220).toFixed(1)}" y="${oy - 59}" text-anchor="middle">2440</text>`);
  o.push(chainH(Y(1220) + 30, [0, 717.6, 1436.8, 2004, 2440], [716, 716, 564, 434], true));
  o.push(chainV(ox - 24, [0, 561.6, 1160.8, 1220], [560, 596, 58]));
  o.push(`<path class="dim" d="M${ox - 50} ${Y(0)}V${Y(1220)}"/><path class="ext" d="M${ox - 3} ${Y(0)}H${ox - 55}M${ox - 3} ${Y(1220)}H${ox - 55}"/>` + tick(ox - 50, Y(0)) + tick(ox - 50, Y(1220)) + `<text class="dimt big" transform="translate(${ox - 55} ${Y(610).toFixed(1)}) rotate(-90)" text-anchor="middle">1220</text>`);
  o.push('</g>');
  o.push('</svg>');
  return o.join('\n');
}

/* ---------------------------------------------------------------- figures: every number on screen comes from this geometry */
const SHEET_AREA = SHEET.w * SHEET.h;
const TYPES = {
  A: { name: 'Side panel',   w: 720,  h: 560, lock: true },
  B: { name: 'Base shelf',   w: 564,  h: 520, lock: true },
  C: { name: 'Door',         w: 716,  h: 596, lock: true },
  D: { name: 'Divider',      w: 1000, h: 280, lock: true },
  E: { name: 'Toe kick',     w: 564,  h: 72,  lock: true },
  F: { name: 'Drawer front', w: 560,  h: 270, lock: false },
  G: { name: 'Rail',         w: 430,  h: 280, lock: true },
  J: { name: 'Upright',      w: 540,  h: 410, lock: true },
};
const pt = (id, x, y, w, h) => ({ id, letter: id[0], x, y, w, h });
const SHEETS = [
  { n: 1, offcut: null, parts: [pt('A4', 0, 0, 720, 560), pt('A5', 723.2, 0, 720, 560), pt('A6', 1446.4, 0, 720, 560), pt('F2', 2169.6, 0, 270, 560),
    pt('C3', 0, 563.2, 716, 596), pt('C4', 719.2, 563.2, 716, 596), pt('D1', 1438.4, 563.2, 1000, 280), pt('D2', 1438.4, 846.4, 1000, 280)] },
  { n: 2, offcut: OFFCUT, parts: PARTS.map((p) => pt(p.id, p.x, p.y, p.w, p.h)) },
  { n: 3, offcut: null, parts: [
    pt('B2', 0, 0, 564, 520), pt('B3', 567.2, 0, 564, 520), pt('B4', 1134.4, 0, 564, 520), pt('B5', 1701.6, 0, 564, 520),
    pt('E2', 0, 523.2, 564, 72), pt('E3', 567.2, 523.2, 564, 72), pt('E4', 1134.4, 523.2, 564, 72), pt('E5', 1701.6, 523.2, 564, 72),
    pt('D3', 0, 598.4, 1000, 280), pt('D4', 0, 881.6, 1000, 280), pt('D5', 1003.2, 598.4, 1000, 280), pt('D6', 1003.2, 881.6, 1000, 280),
    pt('G1', 2006.4, 598.4, 430, 280), pt('G2', 2006.4, 881.6, 430, 280)] },
];
const overlap = (a, b) => Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 0.01 && Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 0.01;
for (const s of SHEETS) {
  s.parts.forEach((p, i) => {
    if (p.x < 0 || p.y < 0 || p.x + p.w > SHEET.w + 0.01 || p.y + p.h > SHEET.h + 0.01) throw new Error(`sheet ${s.n}: ${p.id} outside the sheet`);
    for (const q of s.parts.slice(i + 1)) if (overlap(p, q)) throw new Error(`sheet ${s.n}: ${p.id} overlaps ${q.id}`);
    if (s.offcut && overlap(p, s.offcut)) throw new Error(`sheet ${s.n}: ${p.id} overlaps the offcut`);
    const t = TYPES[p.letter]; const same = (p.w === t.w && p.h === t.h) || (!t.lock && p.w === t.h && p.h === t.w);
    if (!same) throw new Error(`${p.id} does not match its part type`);
  });
  s.partArea = s.parts.reduce((t, p) => t + p.w * p.h, 0);
  s.offArea = s.offcut ? s.offcut.w * s.offcut.h : 0;
  s.wasteArea = SHEET_AREA - s.partArea - s.offArea; /* kerf, trim and slivers; the kept offcut is stock, not waste */
  s.wastePct = (s.wasteArea / SHEET_AREA) * 100;
}
/* does a w x h rectangle fit any free area of a sheet? 2 mm grid, any cell touched by a part is occupied */
function fitsFree(sheet, w, h) {
  const R = 2, nx = Math.ceil(SHEET.w / R), ny = Math.ceil(SHEET.h / R);
  const occ = new Uint8Array(nx * ny);
  for (const p of sheet.parts) for (let y = Math.floor(p.y / R); y < Math.ceil((p.y + p.h) / R); y++) for (let x = Math.floor(p.x / R); x < Math.ceil((p.x + p.w) / R); x++) occ[y * nx + x] = 1;
  const S = new Int32Array((nx + 1) * (ny + 1));
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) S[(y + 1) * (nx + 1) + x + 1] = occ[y * nx + x] + S[y * (nx + 1) + x + 1] + S[(y + 1) * (nx + 1) + x] - S[y * (nx + 1) + x];
  const cw = Math.ceil(w / R), ch = Math.ceil(h / R);
  for (let y = 0; y + ch <= ny; y++) for (let x = 0; x + cw <= nx; x++) if (S[(y + ch) * (nx + 1) + x + cw] - S[y * (nx + 1) + x + cw] - S[(y + ch) * (nx + 1) + x] + S[y * (nx + 1) + x] === 0) return true;
  return false;
}
const J = TYPES.J;
const jFlat = SHEETS.map((s) => fitsFree(s, J.w, J.h));
const jTurned = SHEETS.map((s) => fitsFree(s, J.h, J.w));
if (jFlat.some(Boolean)) throw new Error('J fits without rotating: the notice would be false');
if (!(jTurned[1] && !jTurned[0] && !jTurned[2])) throw new Error('J rotated must fit only on sheet 2');
if (!(J.h <= OFFCUT.w && J.w <= OFFCUT.h)) throw new Error('J rotated must fit inside the kept offcut');

const qty = {}, placed = {};
for (const [l] of Object.entries(TYPES)) { qty[l] = 0; placed[l] = 0; }
for (const s of SHEETS) for (const p of s.parts) { qty[p.letter]++; placed[p.letter]++; }
qty.J = 1; /* the unplaced part */
const totalParts = Object.values(qty).reduce((a, b) => a + b, 0);
const placedParts = Object.values(placed).reduce((a, b) => a + b, 0);
const m2 = (mm2) => (mm2 / 1e6).toFixed(2);
const runPart = SHEETS.reduce((t, s) => t + s.partArea, 0), runWaste = SHEETS.reduce((t, s) => t + s.wasteArea, 0);
const A_COPIES = SHEETS.flatMap((s) => s.parts.filter((p) => p.letter === 'A').map((p) => ({ ...p, sheet: s.n }))).sort((a, b) => a.id.localeCompare(b.id));
const a2 = A_COPIES.find((p) => p.id === 'A2');
const STATS = {
  s1w: SHEETS[0].wastePct.toFixed(1), s2w: SHEETS[1].wastePct.toFixed(1), s3w: SHEETS[2].wastePct.toFixed(1),
  s2m2: m2(SHEETS[1].wasteArea), runw: ((runWaste / (3 * SHEET_AREA)) * 100).toFixed(1), runm2: m2(runWaste),
  partm2: m2(runPart), total: String(totalParts), placed: String(placedParts),
  jdim: `${J.w} × ${J.h}`, offcut: `${Math.round(OFFCUT.w)} × ${Math.round(OFFCUT.h)}`,
  ax: a2.x.toFixed(1), ay: a2.y.toFixed(1), s2parts: String(SHEETS[1].parts.length), cuts: String(CUTS.length),
  s2partm2: m2(SHEETS[1].partArea),
  bandm: (SHEETS[1].parts.reduce((t, p) => t + (PARTS.find((q) => q.id === p.id).band || []).reduce((u, e) => u + (e === 't' || e === 'b' ? p.w : p.h), 0), 0) / 1000).toFixed(1),
  cutm: (CUTS.reduce((t, c) => t + (c.b - c.a), 0) / 1000).toFixed(1),
  banda2: '720',
};
console.log('figures', JSON.stringify(STATS), 'J flat', jFlat, 'J turned', jTurned);

/* generated rows */
const LIBN = { macos: 5, windows: 3 };
const lib = [[620, 1220, 'Birch 18'], [540, 800, 'Birch 18'], [410, 1220, 'Birch 18'], [380, 600, 'Birch 12'], [300, 900, 'Birch 18'], [250, 1100, 'Birch 12']];
const esc = (t) => t;
function gen(name, target) {
  const M = target === 'macos';
  const ico = (lu, fl) => (M ? lucide(lu) : fluent(fl));
  if (name === 'sbparts') return Object.entries(TYPES).map(([l, t]) => {
    const unp = placed[l] < qty[l];
    const count = unp ? `${placed[l]} of ${qty[l]}` : String(qty[l]);
    return M ? `<li class="sb-row sub${unp ? ' alert' : ''}"><span class="ltr">${l}</span><span class="lbl">${t.name}</span><span class="n num">${count}</span></li>`
             : `<li class="ni sub${unp ? ' alert' : ''}"><span class="ltr">${l}</span><span class="lbl">${t.name}</span><span class="n num">${count}</span></li>`;
  }).join('\n        ');
  if (name === 'sblib') return lib.slice(0, LIBN[target]).map(([w, h, m]) => M ? `<li class="sb-row sub">${lucide('archive')}<span class="lbl num">${w} × ${h}</span><span class="n">${m}</span></li>` : `<li class="ni sub">${fluent('archive_16_regular')}<span class="lbl num">${w} × ${h}</span><span class="n">${m}</span></li>`).join('\n        ');
  if (name === 'copies') return A_COPIES.map((p) => `<li class="cp${p.id === 'A2' ? ' on' : ''}"><b>${p.id}</b><span>S${p.sheet}</span><span class="num">${Math.round(p.x)}, ${Math.round(p.y)}</span></li>`).join('\n              ');
  if (name === 'partstable') return SHEETS[1].parts.map((p) => {
    const t = TYPES[p.letter];
    const flag = t.lock ? ico('lock', 'lock_closed_16_regular') : ico('rotate-ccw', 'arrow_rotate_counterclockwise_16_regular');
    return `<li class="pr${p.id === 'A2' ? ' on' : ''}"><b>${p.id}</b><span class="num sz">${t.w} × ${t.h}</span>${flag}</li>`;
  }).join('\n              ');
  throw new Error('unknown gen ' + name);
}

/* ---------------------------------------------------------------- expand */
const GRID = { macos: { inner: 960 }, windows: { inner: 952 } };
const scaleFor = (t) => +((GRID[t].inner - 88) / SHEET.w).toFixed(4);
for (const target of ['macos', 'windows']) {
  const tplPath = join(here, `${target}.tpl.html`);
  if (!existsSync(tplPath)) continue;
  let html = readFileSync(tplPath, 'utf8');
  html = html.replace(/\{\{stat:([a-z0-9]+)\}\}/g, (_, k) => { if (!(k in STATS)) throw new Error('unknown stat ' + k); return STATS[k]; });
  html = html.replace(/\{\{gen:([a-z0-9]+)\}\}/g, (_, n) => gen(n, target));
  html = html.replace(/\{\{lu:([a-z0-9-]+)(?:\|([^}]*))?\}\}/g, (_, n, c) => lucide(n, c || ''));
  html = html.replace(/\{\{fl:([a-z0-9_]+)(?:\|([^}]*))?\}\}/g, (_, n, c) => fluent(n, c || ''));
  html = html.replace(/\{\{sheet:(macos|windows)\}\}/g, (_, t) => sheetSVG({ s: scaleFor(t), padB: 44 }));
  writeFileSync(join(here, `${target}.html`), html);
  console.log('wrote', `${target}.html`, html.length, 'scale', scaleFor(target));
}
