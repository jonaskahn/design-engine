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
  o.push(`<title id="sheet-t">Cutting layout, sheet 2 of 3</title><desc id="sheet-d">Birch ply 18 mm, 2440 by 1220 millimetres. Eight parts placed, one 434 by 596 offcut kept, waste 5.7 percent, nine saw cuts.</desc>`);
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

/* ---------------------------------------------------------------- expand */
const SCALES = { macos: { s: 0.36 }, windows: { s: 0.34 } };
for (const target of ['macos', 'windows']) {
  const tplPath = join(here, `${target}.tpl.html`);
  if (!existsSync(tplPath)) continue;
  let html = readFileSync(tplPath, 'utf8');
  html = html.replace(/\{\{lu:([a-z0-9-]+)(?:\|([^}]*))?\}\}/g, (_, n, c) => lucide(n, c || ''));
  html = html.replace(/\{\{fl:([a-z0-9_]+)(?:\|([^}]*))?\}\}/g, (_, n, c) => fluent(n, c || ''));
  html = html.replace(/\{\{sheet:(macos|windows)\}\}/g, (_, t) => sheetSVG({ ...SCALES[t] }));
  writeFileSync(join(here, `${target}.html`), html);
  console.log('wrote', `${target}.html`, html.length);
}
