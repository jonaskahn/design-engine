#!/usr/bin/env node
// Builds index.html for Kilnshare. All arithmetic is computed here from one data block, so the numbers on screen add up.
// usage: node demos/web-02-kilnshare/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const icon = (name, cls = 'i') => {
  const src = readFileSync(join(here, 'assets/icons', name + '.svg'), 'utf8');
  const inner = src.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;
};

// ---------- model ----------
const SHELF_DIA = 22;                         // in
const SHELF_AREA = Math.round(Math.PI * (SHELF_DIA / 2) ** 2); // 380 sq in
const RATE = { glaze: 0.04, bisque: 0.03 };   // $ per cubic inch
const PACK = { glaze: 0.75, bisque: 0.9 };    // share of level volume that can be booked
const CLEAR = { 1: 8, 2: 6, 3: 6, 4: 5 };     // in, clearance above each shelf
const vol = (l, w, h, q) => l * w * h * q;
const usd = (n) => '$' + n.toFixed(2);
const num = (n) => Math.round(n).toLocaleString('en-US');
const pct = (a, b) => Math.round((a / b) * 100);

const bk = (tag, who, what, l, w, h, q) => ({ tag, who, what, dims: `${l} × ${w} × ${h} in`, q, cu: vol(l, w, h, q) });
const BOOKINGS = {
  1: [bk('TB', 'Tomas B.', '2 jars', 8, 8, 8, 2), bk('WL', 'Wen L.', '3 bowls', 9, 9, 4, 3), bk('ST', 'Studio', '1 test-tile set', 10, 5, 2, 1)],
  2: [bk('PN', 'Priya N.', '6 mugs', 5, 4, 4, 6), bk('JA', 'Joss A.', '2 platters', 12, 12, 2, 2), bk('IR', 'Ines R.', '4 small bowls', 6, 6, 3, 4)],
  3: [bk('RK', 'Ravi K.', '8 tumblers', 3, 3, 4.5, 8), bk('MO', 'Mina O.', '3 pitchers', 6, 5, 6, 3), bk('BH', 'Bea H.', '5 plates', 8, 8, 1.5, 5)],
  4: [bk('LF', 'Lena F.', '10 espresso cups', 3, 3, 3, 10), bk('SP', 'Sam P.', '6 tiles', 8, 8, 1, 6), bk('HD', 'Hu D.', '5 dishes', 7, 7, 2, 5)],
};
const MINE = bk('DO', 'You', '4 handled mugs', 5, 4, 4, 4);
const TEAPOT = bk('DO', 'You', 'Lidded teapot', 7, 6, 6, 1);
const SEL = 3;

const gross = (n) => SHELF_AREA * CLEAR[n];
const cap = (n, kind = 'glaze') => gross(n) * PACK[kind];
const booked = (n) => BOOKINGS[n].reduce((s, b) => s + b.cu, 0);
const LV = [1, 2, 3, 4];
const CAP = LV.reduce((s, n) => s + cap(n), 0);
const BOOKED = LV.reduce((s, n) => s + booked(n), 0);
const FREE = CAP - BOOKED;
const BOOKED_USD = BOOKED * RATE.glaze;
const CAP_USD = CAP * RATE.glaze;

// arithmetic self-checks (fail the build if the story does not add up)
const assert = (c, m) => { if (!c) throw new Error('arithmetic: ' + m); };
assert(SHELF_AREA === 380, 'shelf area');
assert(CAP === 7125, 'capacity ' + CAP);
assert(BOOKED === 6072, 'booked ' + BOOKED);
assert(FREE === 1053, 'free ' + FREE);
assert(Math.abs(BOOKED_USD - 242.88) < 1e-9, 'booked usd');
assert(Math.abs(CAP_USD - 285.0) < 1e-9, 'cap usd');
assert(cap(3) === 1710 && booked(3) === 1344, 'L3');
assert(MINE.cu === 320 && TEAPOT.cu === 252, 'draft');
assert(cap(3) - booked(3) === 366 && cap(3) - booked(3) - MINE.cu === 46, 'L3 free');
for (const n of LV) for (const b of BOOKINGS[n]) assert(Number.isInteger(b.cu), 'integer cu in ' + b.tag);
// teapot cannot go anywhere in G-48 next to the mugs
assert(cap(1) - booked(1) < TEAPOT.cu && cap(2) - booked(2) < TEAPOT.cu && cap(3) - booked(3) - MINE.cu < TEAPOT.cu && CLEAR[4] < 6, 'teapot has no home');
// other firings
const BIS_CAP = LV.reduce((s, n) => s + cap(n, 'bisque'), 0); // 8550
assert(BIS_CAP === 8550, 'bisque cap');
const FIRINGS = [
  { code: 'G-48', kind: 'Glaze', cone: 'cone 6', date: 'Tue 15 Dec', booked: BOOKED, cap: CAP, sel: true,
    levels: LV.map((n) => [booked(n), cap(n)]) },
  { code: 'B-31', kind: 'Bisque', cone: 'cone 06', date: 'Fri 18 Dec', booked: 3420, cap: BIS_CAP,
    levels: [[1368, 2736], [820, 2052], [782, 2052], [450, 1710]] },
  { code: 'G-49', kind: 'Glaze', cone: 'cone 6', date: 'Tue 22 Dec', booked: 1425, cap: CAP,
    levels: [[640, 2280], [385, 1710], [250, 1710], [150, 1425]] },
];
for (const f of FIRINGS.slice(1)) assert(f.levels.reduce((s, l) => s + l[0], 0) === f.booked, f.code + ' level sum');
for (const f of FIRINGS.slice(1)) assert(f.levels.every((l, i) => l[1] === cap(i + 1, f.kind === 'Bisque' ? 'bisque' : 'glaze')), f.code + ' level caps');
assert(FIRINGS[2].cap - FIRINGS[2].booked >= TEAPOT.cu, 'teapot fits G-49');

// ---------- curve ----------
const RAMPS = [[2, 70, 250], [5, 250, 1200], [4, 1200, 2000], [2, 2000, 2200], [1, 2200, 2232]]; // hours, from, to
const rates = RAMPS.map(([h, a, b]) => (b - a) / h);
assert(rates.join() === '90,190,200,100,32', 'ramp rates ' + rates);
const HEAT_H = RAMPS.reduce((s, r) => s + r[0], 0) + 10 / 60; // 14 h 10 min
const COOL_H = 32;
const TAU = COOL_H / Math.log((2232 - 70) / (150 - 70));
const TOT_H = HEAT_H + COOL_H;
const PX0 = 48, PX1 = 574, PY0 = 16, PY1 = 116, TMAX = 2500;
const X = (h) => PX0 + (h / TOT_H) * (PX1 - PX0);
const Y = (t) => PY1 - (t / TMAX) * (PY1 - PY0);
let pts = [[0, 70]]; let h = 0;
for (const [dur, , to] of RAMPS) { h += dur; pts.push([h, to]); }
pts.push([HEAT_H, 2232]);
const heatPath = 'M' + pts.map(([hh, t]) => `${X(hh).toFixed(1)} ${Y(t).toFixed(1)}`).join(' L');
let coolPts = [];
for (let i = 0; i <= 40; i++) { const t = (COOL_H * i) / 40; coolPts.push([HEAT_H + t, 70 + (2232 - 70) * Math.exp(-t / TAU)]); }
const coolPath = 'M' + coolPts.map(([hh, t]) => `${X(hh).toFixed(1)} ${Y(t).toFixed(1)}`).join(' L');
const G47_NOW = Math.round((70 + (2232 - 70) * Math.exp(-(2 + 10 / 60) / TAU)) / 10) * 10; // about 1,800 F, 2 h 10 min after peak
assert(G47_NOW === 1800, 'G-47 now ' + G47_NOW);

// cone drawing
const cone = (cx, base, label, sub, target) => {
  const hgt = 20, bw = 11, tw = 3;
  const lean = 8;
  return `<g transform="rotate(${lean} ${cx} ${base})">
    <polygon points="${cx - bw / 2},${base} ${cx},${base} ${cx - tw / 2 + 1},${base - hgt} ${cx - tw / 2},${base - hgt + 1}" fill="var(--cone)"/>
    <polygon points="${cx},${base} ${cx + bw / 2},${base} ${cx + tw / 2},${base - hgt + 1} ${cx - tw / 2 + 1},${base - hgt}" fill="var(--cone-shade)"/>
  </g>
  <text x="${cx}" y="${base + 15}" text-anchor="middle" class="t-sub${target ? ' t-strong' : ''}">${label} · ${sub}</text>`;
};

// ---------- kiln section svg ----------
const PXI = 7; // px per inch of clearance
const SLAB = 6, LID = 12, JX = 54, JW = 236; // jacket x/width
const IX = JX + 10, IW = JW - 20;            // interior
let y = 8 + LID + 4;
const bandY = {};
const order = [4, 3, 2, 1];
const slabY = {};
for (const n of order) { bandY[n] = y; y += CLEAR[n] * PXI; slabY[n] = y; y += SLAB; }
const floorY = y; const jacketBottom = floorY + 10;
const SECT_H = jacketBottom + 6;

const fillClass = (n) => (n === SEL ? 'sel' : '');
function band(n) {
  const by = bandY[n], bh = CLEAR[n] * PXI;
  const capN = cap(n);
  const pad = 3;
  const innerX = IX + pad, innerW = IW - pad * 2;
  let x = innerX;
  let out = '';
  const rows = BOOKINGS[n].map((b) => ({ ...b, draft: false }));
  if (n === SEL) rows.push({ ...MINE, draft: true });
  for (const b of rows) {
    const w = (b.cu / capN) * innerW;
    const g = 1;
    const x0 = x, x1 = x + w - g;
    const cy = by + bh / 2;
    const ch = 5;
    const poly = `${x0},${by + 4 + ch} ${x0 + ch},${by + 4} ${x1},${by + 4} ${x1},${by + bh - 4} ${x0 + ch},${by + bh - 4} ${x0},${by + bh - 4 - ch}`;
    out += `<polygon points="${poly}" class="${b.draft ? 'seg draft' : 'seg'}"/>`;
    if (w >= 30) out += `<text x="${(x0 + x1) / 2 + 2}" y="${cy + 4}" text-anchor="middle" class="seg-t${b.draft ? ' seg-t-draft' : ''}">${b.draft ? 'You' : b.tag}</text>`;
    x += w;
  }
  const freeW = innerX + innerW - x;
  if (freeW > 2) out += `<rect x="${x + 1}" y="${by + 4}" width="${Math.max(freeW - 2, 1)}" height="${bh - 8}" class="seg-free"/>`;
  return out;
}
const sectionSvg = () => {
  let s = `<svg class="sect" viewBox="0 0 ${JX + JW + 70} ${SECT_H}" role="group" aria-label="Kiln 1 cross-section: four shelf levels with booked space">`;
  s += `<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--ember-tint)"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--ember)" stroke-width="2"/></pattern></defs>`;
  // jacket and lid
  s += `<rect x="${JX}" y="8" width="${JW}" height="${jacketBottom - 8}" rx="6" fill="var(--jacket)"/>`;
  s += `<rect x="${JX}" y="8" width="${JW}" height="${LID}" rx="6" fill="var(--slab)"/>`;
  s += `<rect x="${IX}" y="${8 + LID}" width="${IW}" height="${floorY - 8 - LID}" fill="var(--brick)"/>`;
  s += `<rect x="${JX}" y="${floorY}" width="${JW}" height="10" rx="3" fill="var(--slab)"/>`;
  for (const n of order) {
    const by = bandY[n], bh = CLEAR[n] * PXI;
    const sel = n === SEL;
    // element coils on both walls
    const coil = (xx) => { let d = `M${xx} ${by + 6}`; const steps = Math.floor((bh - 12) / 6); for (let i = 0; i < steps; i++) d += ` l${i % 2 ? -3 : 3} 3 l${i % 2 ? 3 : -3} 3`; return d; };
    s += `<g class="lvl${sel ? ' is-sel' : ''}" data-level="${n}" role="button" tabindex="0" aria-pressed="${sel}" aria-label="Level ${n}, ${CLEAR[n]} inch clearance, ${pct(booked(n), cap(n))} percent booked">`;
    s += `<rect x="0" y="${by - 2}" width="${JX + JW + 70}" height="${bh + SLAB + 2}" class="lvl-hit"/>`;
    s += `<path d="${coil(IX + 2)}" class="coil"/><path d="${coil(IX + IW - 2)}" class="coil"/>`;
    s += band(n);
    s += `<rect x="${IX - 3}" y="${by + 1}" width="${IW + 6}" height="${bh - 2}" rx="2" class="lvl-ring"/>`;
    // label gutter
    s += `<path d="M6 ${by + bh / 2 - 6} l7 6 l-7 6z" class="lvl-caret"/>`;
    s += `<text x="20" y="${by + bh / 2 + 5}" class="lvl-n">L${n}</text>`;
    s += `<text x="20" y="${by + bh / 2 + 22}" class="t-sub">${CLEAR[n]} in</text>`;
    s += `<text x="${JX + JW + 10}" y="${by + bh / 2 - 1}" class="lvl-pct">${pct(booked(n), cap(n))}%</text>`;
    s += `<text x="${JX + JW + 10}" y="${by + bh / 2 + 15}" class="t-sub">${usd(booked(n) * RATE.glaze)}</text>`;
    s += `</g>`;
    s += `<rect x="${IX - 4}" y="${slabY[n]}" width="${IW + 8}" height="${SLAB}" fill="var(--slab)" rx="1"/>`;
  }
  // posts
  for (const n of order) for (const px of [IX + 6, IX + IW - 12]) s += `<rect x="${px}" y="${slabY[n] + SLAB}" width="6" height="0" fill="var(--slab)"/>`;
  s += `</svg>`;
  return s;
};

// ---------- level plan (top view) ----------
const R_SHELF = 11, R_USE = R_SHELF * Math.sqrt(0.75);
const K = 124 / R_SHELF; // px per inch
const CX = 140, CY = 146;
const areaLeft = (x, r) => x * Math.sqrt(Math.max(r * r - x * x, 0)) + r * r * Math.asin(x / r) + (Math.PI * r * r) / 2;
const solveX = (frac, r) => { let lo = -r, hi = r; const target = frac * Math.PI * r * r; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (areaLeft(m, r) < target) lo = m; else hi = m; } return (lo + hi) / 2; };
function planSvg(n, withDraft) {
  const clear = CLEAR[n];
  const usable = SHELF_AREA * 0.75; // 285 sq in
  const rows = BOOKINGS[n].map((b) => ({ ...b, draft: false }));
  if (withDraft) rows.push({ ...MINE, draft: true });
  const ru = R_USE * K;
  let cum = 0; let prevX = CX - ru;
  let s = `<svg class="plan" viewBox="0 20 280 252" role="img" aria-label="Level ${n} shelf from above, ${rows.length} bookings">`;
  s += `<defs><clipPath id="clip${n}"><circle cx="${CX}" cy="${CY}" r="${ru.toFixed(2)}"/></clipPath></defs>`;
  s += `<circle cx="${CX}" cy="${CY}" r="${(R_SHELF * K).toFixed(1)}" fill="var(--slab)"/>`;
  // posts under the rim
  for (const a of [90, 210, 330]) { const rad = (a * Math.PI) / 180; s += `<circle cx="${(CX + Math.cos(rad) * 10.35 * K).toFixed(1)}" cy="${(CY - Math.sin(rad) * 10.35 * K).toFixed(1)}" r="5" fill="var(--panel)" opacity="0.9"/>`; }
  s += `<g clip-path="url(#clip${n})">`;
  const labels = [];
  for (const b of rows) {
    const area = b.cu / clear; cum += area;
    const x = solveX(Math.min(cum / usable, 1), R_USE) * K + CX;
    s += `<rect x="${(prevX + 0.5).toFixed(1)}" y="${CY - ru}" width="${Math.max(x - prevX - 1, 0.5).toFixed(1)}" height="${2 * ru}" class="${b.draft ? 'lane draft' : 'lane'}"/>`;
    labels.push({ b, cx: (prevX + x) / 2 });
    prevX = x;
  }
  const freeArea = usable - cum;
  if (freeArea > 0.01) labels.push({ free: true, cx: (prevX + CX + ru) / 2, area: freeArea });
  s += `</g>`;
  s += `<circle cx="${CX}" cy="${CY}" r="${ru.toFixed(2)}" class="usable"/>`;
  for (const l of labels) {
    if (l.free) {
      continue;
    }
    const wLane = 38;
    s += `<g><rect x="${(l.cx - wLane / 2).toFixed(1)}" y="${CY - 22}" width="${wLane}" height="44" rx="4" class="lane-chip"/><text x="${l.cx.toFixed(1)}" y="${CY - 3}" text-anchor="middle" class="lane-t">${l.b.draft ? 'You' : l.b.tag}</text><text x="${l.cx.toFixed(1)}" y="${CY + 14}" text-anchor="middle" class="lane-v">${num(l.b.cu)}</text></g>`;
  }
  const fl = labels.find((l) => l.free);
  if (fl) {
    const freeCu = Math.round(fl.area * clear);
    if (fl.area / clear > 0 && (CX + ru - prevX) > 40) s += `<text x="${((prevX + CX + ru) / 2).toFixed(1)}" y="${CY + 4}" text-anchor="middle" class="lane-v" style="fill:var(--ink);font-weight:650">Free</text><text x="${((prevX + CX + ru) / 2).toFixed(1)}" y="${CY + 20}" text-anchor="middle" class="lane-v">${freeCu}</text>`;
  }
  s += `</svg>`;
  return s;
}

// ---------- level table ----------
function levelTable(n, withDraft) {
  const rows = BOOKINGS[n];
  const c = cap(n), b = booked(n);
  const draft = withDraft ? MINE.cu : 0;
  let t = `<table class="ledger"><caption class="sr">Level ${n} bookings, cubic inches and price at ${usd(RATE.glaze)} per cubic inch</caption><thead><tr><th scope="col">Booking</th><th scope="col" class="r">cu in</th><th scope="col" class="r">Price</th></tr></thead><tbody>`;
  for (const r of rows) t += `<tr><td><span class="tagchip">${r.tag}</span><span class="who">${r.who}</span><span class="what">${r.what} · ${r.dims.replace(/ × /g,'×').replace(' in','')}</span></td><td class="r">${num(r.cu)}</td><td class="r">${usd(r.cu * RATE.glaze)}</td></tr>`;
  if (withDraft) t += `<tr class="draft-row"><td><span class="tagchip tagchip-draft">You</span><span class="who">Your draft</span><span class="what">${MINE.what} · ${MINE.dims.replace(/ × /g,'×').replace(' in','')}</span></td><td class="r">${num(MINE.cu)}</td><td class="r">${usd(MINE.cu * RATE.glaze)}</td></tr>`;
  t += `</tbody><tfoot><tr><th scope="row">Free after your mugs</th><td class="r">${num(c - b - draft)}</td><td class="r">${usd((c - b - draft) * RATE.glaze)}</td></tr>`;
  t += `<tr class="total"><th scope="row">Level ${n} total, ${num(CLEAR[n] * SHELF_AREA)} cu in × 75%</th><td class="r">${num(c)}</td><td class="r">${usd(c * RATE.glaze)}</td></tr></tfoot></table>`;
  return t;
}
// sanity: table totals
assert(booked(3) + MINE.cu + (cap(3) - booked(3) - MINE.cu) === cap(3), 'L3 table totals');

// ---------- tabs ----------
function miniMeter(levels) {
  const total = levels.reduce((s, l) => s + l[1], 0);
  return `<span class="meter" aria-hidden="true">${levels.map(([b, c]) => `<span class="m-seg" style="flex:${c} 1 0"><span class="m-fill" style="width:${((b / c) * 100).toFixed(1)}%"></span></span>`).join('')}</span>`;
}
const tabs = FIRINGS.map((f) => {
  const free = f.cap - f.booked;
  return `<button class="tab${f.sel ? ' is-sel' : ''}" role="tab" aria-selected="${!!f.sel}" type="button">
    <span class="tab-top"><span class="code">${f.code}</span><span class="kind"><span class="dot dot-${f.kind === 'Glaze' ? 'glaze' : 'bisque'}" aria-hidden="true"></span>${f.kind} · ${f.cone}</span></span>
    ${miniMeter(f.levels)}
    <span class="tab-foot"><span>${f.date}</span><strong>${pct(f.booked, f.cap)}% full</strong><span>${num(free)} free</span></span>
  </button>`;
}).join('\n') + `
  <div class="tab tab-closed" role="tab" aria-selected="false" aria-disabled="true">
    <span class="tab-top"><span class="code">G-50</span><span class="kind"><span class="dot dot-glaze" aria-hidden="true"></span>Glaze · cone 6</span></span>
    <span class="meter meter-empty" aria-hidden="true"></span>
    <span class="tab-foot"><span>Tue 29 Dec</span><strong>Not open yet</strong></span>
  </div>`;

// ---------- my pieces ----------
const STAGES = ['Booked', 'Loaded', 'Firing', 'Cooling', 'Ready'];
const MY = [
  { name: 'Bowls ×3', stage: 4, ic: 'check', sub: 'G-46 · Kiln 1 · on shelf C2 since Wed 9 Dec' },
  { name: 'Planters ×2', stage: 3, ic: 'snowflake', sub: `G-47 · Kiln 1 · ${num(G47_NOW)} °F now, opens ≈ Sun 17:10` },
  { name: 'Slab dishes ×3', stage: 2, ic: 'flame', sub: 'B-13 · Kiln 2 · 1,214 of 1,830 °F (cone 06)' },
  { name: 'Spoon rests ×6', stage: 1, ic: 'package', sub: 'B-14 · Kiln 3 · loaded 10:40, fires 14:00' },
  { name: 'Tiles ×4', stage: 0, ic: 'calendar-clock', sub: `B-31 · Kiln 1 · Fri 18 Dec · 144 cu in · ${usd(144 * RATE.bisque)}` },
];
assert(vol(6, 6, 1, 4) === 144 && Math.abs(144 * RATE.bisque - 4.32) < 1e-9, 'tiles');
const myRows = MY.map((m) => `<li class="mp st-${STAGES[m.stage].toLowerCase()}">
    <div class="mp-main"><span class="mp-name">${m.name}</span><span class="mp-sub">${m.sub}</span>
</div>
    <div class="mp-side"><span class="chip chip-${STAGES[m.stage].toLowerCase()}">${icon(m.ic)}${STAGES[m.stage]}</span>
      <span class="pips" role="img" aria-label="Stage ${m.stage + 1} of 5: ${STAGES[m.stage]}">${STAGES.map((_, i) => `<span class="pip${i <= m.stage ? ' on' : ''}"></span>`).join('')}</span></div>
  </li>`).join('\n');

// ---------- plan panels for every level (JS swaps; level 3 is shown at rest) ----------
const planPanels = LV.map((n) => `<div class="plan-body" data-plan="${n}"${n === SEL ? '' : ' hidden'}>
      <div class="plan-fig">${planSvg(n, n === SEL)}</div>
      <div class="plan-tbl">${levelTable(n, n === SEL)}</div>
    </div>`).join('\n');
const planHeads = LV.map((n) => `<div class="panel-head" data-plan-head="${n}"${n === SEL ? '' : ' hidden'}><h2>Level ${n} from above</h2><p class="sub">${SHELF_DIA} in shelf · ${CLEAR[n]} in clearance · ${SHELF_AREA} sq in × ${CLEAR[n]} = ${num(gross(n))} cu in, ${num(cap(n))} bookable at 75%</p></div>`).join('\n');

// ---------- html ----------
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kilnshare · Reserve space in G-48</title>
<style>
@font-face{font-family:"Hanken Grotesk";src:url("assets/fonts/hanken-grotesk-latin-wght-normal.woff2") format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:"Big Shoulders Display";src:url("assets/fonts/big-shoulders-display-latin-wght-normal.woff2") format("woff2");font-weight:100 900;font-display:swap}
:root{
  /* palette traced to the studio: kiln wash (chalk), silicon-carbide shelf (graphite), insulating brick, element coil (ember), witness cone (tan) */
  --canvas:#E6E7E3; --panel:#F7F7F4; --sunk:#ECECE8; --line:#C6C8C2; --line-strong:#8E928D;
  --ink:#22262A; --muted:#565C61; --slab:#3A3F43; --brick:#D9D5CA; --jacket:#A9A79F; --tag:#FBFBF9;
  --ember:#B02E17; --ember-dark:#8A2410; --ember-tint:#F5DDD5;
  --amber-tint:#F8E6B8; --amber-ink:#5A3C00; --amber-edge:#A97400;
  --moss:#2C6A44; --moss-tint:#DCEADF;
  --cone:#D8A58A; --cone-shade:#BE8468;
  --glaze:#C77700; --bisque:#B4521A;
  --s0:2px;--s1:4px; --s2:8px; --s3:12px; --s4:16px; --s5:20px; --s6:24px; --s7:32px;
  --r1:4px; --r2:8px;
  --ui:"Hanken Grotesk",system-ui,-apple-system,"Segoe UI",sans-serif;
  --tagface:"Big Shoulders Display","Hanken Grotesk",system-ui,sans-serif;
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--canvas);color:var(--ink);font:400 14px/1.45 var(--ui);font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}
h1,h2,h3,p,ul,ol,dl,dd,table{margin:0;padding:0}
ul,ol{list-style:none}
button,input{font:inherit;color:inherit}
.i{width:16px;height:16px;flex:none}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
:focus-visible{outline:2px solid var(--ink);outline-offset:2px;border-radius:var(--r1)}
a{color:inherit}
.skip{position:absolute;left:var(--s2);top:-48px;background:var(--ink);color:var(--panel);padding:var(--s2) var(--s3);border-radius:var(--r1);z-index:5}
.skip:focus{top:var(--s2)}

/* header */
.top{height:52px;background:var(--panel);display:flex;align-items:center;gap:var(--s6);padding:0 var(--s4)}
.brand{display:flex;align-items:center;gap:var(--s2);text-decoration:none;font:700 28px/1 var(--tagface);letter-spacing:.01em}
.brand svg{width:22px;height:28px}
.nav{display:flex;gap:var(--s1);overflow-x:auto;scrollbar-width:none}
.nav a{display:flex;align-items:center;min-height:36px;padding:0 var(--s3);border-radius:var(--r2);text-decoration:none;color:var(--muted);font-weight:500}
.nav a:hover{background:var(--sunk);color:var(--ink)}
.nav a[aria-current=page]{background:var(--sunk);color:var(--ink);font-weight:700}
.who-bar{margin-left:auto;display:flex;align-items:baseline;gap:var(--s4);color:var(--muted);white-space:nowrap}
.who-bar strong{color:var(--ink);font-weight:600}

/* layout */
.app{padding:var(--s4);display:grid;gap:var(--s3)}
.main{display:grid;gap:var(--s3);align-content:start;min-width:0}
.panel{background:var(--panel);border-radius:var(--r2);padding:var(--s4);min-width:0}
.panel-head{display:flex;flex-direction:column;gap:var(--s1);margin-bottom:var(--s3)}
.panel-head[hidden],.plan-body[hidden]{display:none}
h2{font:650 16px/1.3 var(--ui)}
.sub{color:var(--muted);font-size:13px;line-height:1.45}
.row-between{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--s3)}

/* firing tabs */
.tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--s3)}
.tab{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:var(--s2);padding:var(--s3);background:var(--panel);border-radius:var(--r2);border:2px solid transparent;min-width:0}
.tab:hover{background:#FFFFFF}
.tab:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.tab.is-sel{background:#FFFFFF;border-color:var(--ink)}
.tab-closed{background:transparent;border:2px dashed var(--line-strong);cursor:default}
.tab-closed:hover{background:transparent}
.tab-top{display:flex;align-items:baseline;gap:var(--s2);white-space:nowrap}
.code{font:700 26px/1 var(--tagface);letter-spacing:.02em;margin-right:var(--s1)}
.kind{display:flex;align-items:center;gap:var(--s1);font-weight:600}
.tab-date{margin-left:auto;color:var(--muted);font-size:13px}
.dot{width:10px;height:10px;border-radius:50%;flex:none}
.dot-glaze{background:var(--glaze)} .dot-bisque{background:var(--bisque);border-radius:2px;transform:rotate(45deg) scale(.85)}
.meter{display:flex;gap:var(--s0);height:8px}
.m-seg{background:var(--sunk);border:1px solid var(--line-strong);border-radius:2px;overflow:hidden;position:relative}
.m-fill{display:block;height:100%;background:var(--slab)}
.meter-empty{border:1px dashed var(--line-strong);border-radius:2px;background:transparent}
.tab-foot{display:flex;justify-content:space-between;gap:var(--s2);font-size:13px;color:var(--muted);white-space:nowrap}
.tab-foot strong{color:var(--ink);font-weight:650}

/* canvas row */
.canvas{display:grid;grid-template-columns:392px minmax(0,1fr);gap:var(--s3)}
.panel-head h2+.sub{margin-top:0}
.sect-panel{display:flex;flex-direction:column}
.sect{display:block;width:100%;height:auto}
.legend{display:flex;flex-wrap:wrap;gap:var(--s2) var(--s4);margin-top:auto;padding-top:var(--s3);font-size:13px;color:var(--muted)}
.legend span{display:flex;align-items:center;gap:var(--s2)}
.sw{width:18px;height:12px;display:inline-block;flex:none}
.sw-tag{background:var(--tag);border:1px solid var(--slab);border-radius:2px}
.sw-draft{background:repeating-linear-gradient(45deg,var(--ember-tint) 0 3px,var(--ember) 3px 5px);border:2px solid var(--ember);border-radius:2px}
.sw-free{border:1px dashed var(--ink);border-radius:2px}
.plan-body{display:grid;grid-template-columns:280px minmax(0,1fr);gap:var(--s4);align-items:start}
.plan{display:block;width:280px;height:auto}
.plan-note{font:500 12px var(--ui);fill:var(--muted)}
.lane{fill:var(--tag)}
.lane.draft{fill:url(#hatch)}
.usable{fill:none;stroke:var(--tag);stroke-width:1.5;stroke-dasharray:5 4}
.lane-chip{fill:var(--tag);stroke:var(--slab);stroke-width:1}
.lane-t{font:700 14px var(--ui);fill:var(--ink)}
.lane-v{font:500 13px var(--ui);fill:var(--muted)}

/* kiln svg */
.t-sub{font:500 13px var(--ui);fill:var(--muted)}
.t-strong{fill:var(--ink);font-weight:700}
.t-num{font:700 15px var(--ui);fill:var(--ink)}
.lvl{cursor:pointer;outline:none}
.lvl-hit{fill:transparent}
.lvl:hover .lvl-hit{fill:rgba(34,38,42,.06)}
.lvl:focus-visible .lvl-ring{stroke:var(--ink);stroke-width:2;stroke-dasharray:4 3}
.lvl-n{font:700 22px var(--tagface);fill:var(--muted);letter-spacing:.02em}
.lvl-pct{font:700 14px var(--ui);fill:var(--ink)}
.lvl-caret{fill:var(--ink);display:none}
.lvl-ring{fill:none;stroke:none}
.lvl.is-sel .lvl-ring{stroke:var(--ink);stroke-width:2}
.lvl.is-sel .lvl-n{fill:var(--ink)}
.lvl.is-sel .lvl-caret{display:block}
.seg{fill:var(--tag);stroke:var(--slab);stroke-width:1}
.seg.draft{fill:url(#hatch);stroke:var(--ember);stroke-width:2}
.seg-t{font:700 13px var(--ui);fill:var(--ink)}
.seg-t-draft{fill:var(--ember-dark)}
.seg-free{fill:none;stroke:var(--ink);stroke-width:1;stroke-dasharray:3 3}
.coil{fill:none;stroke:var(--ember);stroke-width:1.2;opacity:.55}

/* table */
.ledger{width:100%;border-collapse:collapse;font-size:14px}
.ledger th{font-weight:600;text-align:left}
.ledger thead th{color:var(--muted);font-size:14px;font-weight:600;padding:0 0 var(--s1)}
.ledger td,.ledger tfoot th{padding:var(--s2) 0;vertical-align:top}
.ledger tbody tr{border-top:1px solid var(--line)}
.ledger td:first-child{display:grid;grid-template-columns:auto 1fr;column-gap:var(--s2);align-items:baseline}
.who{font-weight:600}
.what{grid-column:2;color:var(--muted);font-size:13px;line-height:1.3}
.r{text-align:right;white-space:nowrap;width:1%;padding-left:var(--s3)!important}
.tagchip{display:inline-flex;justify-content:center;min-width:30px;padding:0 var(--s1);border:1px solid var(--slab);background:var(--tag);border-radius:var(--r1);font:700 13px/20px var(--ui)}
.tagchip-draft{border-color:var(--ember);color:var(--ember-dark);background:var(--ember-tint)}
.draft-row{background:var(--ember-tint)}
.draft-row td{padding-left:var(--s2);padding-right:var(--s2)}
.draft-row td.r{padding-left:var(--s3)!important}
.ledger tfoot tr{border-top:1px solid var(--line)}
.ledger tfoot th{font-weight:500;color:var(--muted);font-size:14px}
.ledger tfoot td{font-weight:500}
.ledger .total th,.ledger .total td{background:var(--sunk)}
.ledger .total th{color:var(--ink);font-weight:650;padding-left:var(--s2)}
.ledger .total td{font-weight:700;padding-right:var(--s2)}
.plan-help{margin-top:var(--s3);color:var(--muted);font-size:13px}

/* bottom row */
.bottom{display:grid;grid-template-columns:minmax(0,1fr) 424px;gap:var(--s3)}
.chart-panel{display:flex;flex-direction:column}
.chart-wrap{overflow-x:auto}
.chart{display:block;width:100%;height:auto}
.ax{font:500 13px var(--ui);fill:var(--muted)}
.grid{stroke:var(--line);stroke-width:1}
.cap-line{font-size:13px;color:var(--muted);margin-top:auto}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--s2);min-height:36px;padding:0 var(--s3);border-radius:var(--r2);border:1px solid var(--line-strong);background:var(--panel);font-weight:600;cursor:pointer;white-space:nowrap}
.btn:hover{background:var(--sunk)}
.cta{background:var(--ember);border-color:var(--ember);color:#FFFFFF;min-height:44px;padding:0 var(--s4);width:100%}
.cta:hover{background:var(--ember-dark);border-color:var(--ember-dark)}
.btn-sm{min-height:32px}
.tracker-list{overflow:auto;margin:0 calc(var(--s2) * -1);padding:0 var(--s2);flex:1;min-height:0}
.tracker{display:flex;flex-direction:column}
.mp{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--s3);padding:var(--s2) 0}
.tracker li+li{border-top:1px solid var(--line)}
.mp:first-child{padding-top:0}
.mp-main{display:flex;flex-direction:column;gap:var(--s0);min-width:0;flex:1}
.mp-name{font-weight:650}
.mp-sub{font-size:13px;color:var(--muted)}
.mp-side{display:flex;flex-direction:column;align-items:flex-end;gap:var(--s2)}
.pips{display:flex;gap:var(--s0)}
.pip{height:4px;width:14px;background:var(--line);border-radius:2px}
.pip.on{background:var(--slab)}
.chip{display:inline-flex;align-items:center;gap:var(--s1);min-height:24px;padding:0 var(--s2);border-radius:var(--r1);font-size:13px;font-weight:650;white-space:nowrap;border:1px solid var(--line-strong);background:var(--sunk)}
.chip-ready{background:var(--moss-tint);border-color:var(--moss);color:var(--moss)}
.chip-firing{background:var(--amber-tint);border-color:var(--amber-edge);color:var(--amber-ink)}
.chip-booked{background:transparent;border-style:dashed}

/* inspector */
.inspector{display:flex;flex-direction:column;gap:var(--s3);padding:var(--s4)}
.ctx{display:flex;flex-wrap:wrap;gap:var(--s2)}
.ctx span{display:inline-flex;align-items:center;gap:var(--s1);min-height:24px;padding:0 var(--s2);background:var(--sunk);border-radius:var(--r1);font-size:13px;font-weight:600}
.facts{display:grid;grid-template-columns:1fr auto;gap:var(--s1) var(--s3);font-size:14px}
.facts dt{color:var(--muted)}
.facts dd{font-weight:650;text-align:right}
.block{background:var(--sunk);border-radius:var(--r2);padding:var(--s4);display:flex;flex-direction:column;gap:var(--s3)}
.block-warn{background:var(--amber-tint);border:1px solid var(--amber-edge);color:var(--amber-ink)}
.block h3{font:650 14px/1.4 var(--ui);display:flex;justify-content:space-between;gap:var(--s2)}
.field{display:flex;flex-direction:column;gap:var(--s1);min-width:0}
.field label{font-size:13px;font-weight:600;color:var(--muted)}
.field input{height:36px;padding:0 var(--s2);border:1px solid var(--line-strong);border-radius:var(--r1);background:#FFFFFF;min-width:0;width:100%}
.dims{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--s2)}
.calc{font-size:14px;display:flex;justify-content:space-between;gap:var(--s2)}
.calc strong{font-weight:700}
.verdict{display:flex;gap:var(--s2);align-items:flex-start;font-size:14px;color:var(--moss);font-weight:600}
.verdict .i{margin-top:var(--s1)}
.warn-text{font-size:14px;display:flex;gap:var(--s2);align-items:flex-start}
.warn-text .i{margin-top:var(--s1)}
.sumline{display:flex;justify-content:space-between;align-items:baseline;gap:var(--s2)}
.sumline strong{font-size:18px;font-weight:700}
.fine{font-size:13px;color:var(--muted)}
.stack{display:flex;flex-direction:column;gap:var(--s2)}

/* wide desktop: the whole app is one viewport */
@media (min-width:1400px){
  .app{height:calc(100vh - 52px);min-height:848px;grid-template-columns:minmax(0,1fr) 340px;overflow:hidden}
  .main{grid-template-rows:99px 412px minmax(0,1fr)}
  .panel{overflow:hidden}
  .inspector{overflow:hidden}
  .tracker-list{overflow-y:auto}
  .canvas,.bottom{min-height:0}
  .bottom{grid-template-rows:minmax(0,1fr)}
  .app{grid-template-rows:minmax(0,1fr)}
}
@media (max-width:1399px){
  .chart{max-width:660px}
  .app{grid-template-columns:minmax(0,1fr)}
  .tabs{grid-template-columns:repeat(2,minmax(0,1fr))}
  .canvas{grid-template-columns:392px minmax(0,1fr)}
}
@media (max-width:1100px){
  .canvas{grid-template-columns:minmax(0,1fr)}
  .bottom{grid-template-columns:minmax(0,1fr)}
  .plan-body{grid-template-columns:minmax(0,1fr)}
  .plan{margin:0 auto}
  .sect{max-width:392px;margin:0 auto}
  .who-bar{display:none}
}
@media (max-width:640px){
  .chart{min-width:588px}
  .top{gap:var(--s3);padding:0 var(--s3)}
  .app{padding:var(--s3)}
  .tabs{grid-template-columns:minmax(0,1fr)}
  .tab-foot{flex-direction:column;gap:0;white-space:normal}
  .dims{grid-template-columns:repeat(2,minmax(0,1fr))}
  .plan{width:100%;max-width:280px}
  .ledger td:first-child{display:block}
  .what{display:block}
  .legend{gap:var(--s2) var(--s3)}
  .nav a{padding:0 var(--s2)}
}
@media (prefers-reduced-motion:no-preference){
  .tab,.btn,.nav a{transition:background-color .12s ease}
}
</style>
</head>
<body>
<a class="skip" href="#reserve">Skip to the reservation form</a>
<header class="top">
  <a class="brand" href="#" aria-label="Kilnshare home">
    <svg viewBox="0 0 22 28" aria-hidden="true"><g transform="rotate(8 11 24)"><polygon points="3,24 11,24 11,3 10,3.4" fill="#D8A58A"/><polygon points="11,24 19,24 12,3.4 11,3" fill="#BE8468"/></g><rect x="0" y="24" width="22" height="4" rx="1" fill="#3A3F43"/></svg>
    Kilnshare
  </a>
  <nav class="nav" aria-label="Studio">
    <a href="#" aria-current="page">Firings</a><a href="#">My pieces</a><a href="#">Prices</a><a href="#">Kiln log</a><a href="#">Manager</a>
  </nav>
  <p class="who-bar"><span>Cinder Row Pottery Co-op</span><strong>Dara Okafor · member</strong></p>
</header>

<div class="app">
<main class="main" id="main">
  <h1 class="sr">Firings and shelf space</h1>
  <div class="tabs" role="tablist" aria-label="Upcoming firings">
${tabs}
  </div>

  <div class="canvas">
    <section class="panel sect-panel" aria-labelledby="kiln-h">
      <div class="panel-head"><h2 id="kiln-h">Kiln 1 · 24 × 28 in · 7.3 cu ft</h2><p class="sub">G-48 booked ${num(BOOKED)} of ${num(CAP)} cu in · ${usd(BOOKED_USD)} of ${usd(CAP_USD)}</p></div>
      ${sectionSvg()}
      <div class="legend"><span><i class="sw sw-tag"></i>Booked</span><span><i class="sw sw-draft"></i>Your draft</span><span><i class="sw sw-free"></i>Free</span></div>
    </section>
    <section class="panel" aria-labelledby="plan-h" aria-live="polite">
      ${planHeads.replace(/<h2>/g, '<h2 class="plan-h">')}
      ${planPanels}
      
    </section>
  </div>

  <div class="bottom">
    <section class="panel chart-panel" aria-labelledby="curve-h">
      <div class="row-between panel-head">
        <div><h2 id="curve-h">Firing schedule, G-48</h2><p class="sub">Load Tue 15:00 · fire 18:00 · cone 6 down Wed 08:10 · pickup from Thu 17:00</p><p class="sub">Ramps, °F per hour: 90 · 190 · 200 · 100 · 32, then hold 0:10</p></div>
        <button class="btn btn-sm" type="button">${icon('clipboard-check')}Loading checklist</button>
      </div>
      <div class="chart-wrap" tabindex="0" role="region" aria-label="Firing curve, scrolls sideways on narrow screens">${curveSvg()}</div>
      
    </section>
    <section class="panel chart-panel" aria-labelledby="mine-h">
      <div class="row-between panel-head"><div><h2 id="mine-h">Where my pieces are</h2><p class="sub">Sat 12 Dec, 11:20 · 5 lots</p></div><button class="btn btn-sm" type="button">All pieces</button></div>
      <div class="tracker-list" tabindex="0" role="region" aria-label="My pieces, scrolls">
        <ul class="tracker">
${myRows}
        </ul>
      </div>
    </section>
  </div>
</main>

<aside class="panel inspector" id="reserve" aria-labelledby="res-h">
  <div class="stack">
    <h2 id="res-h">Reserve space</h2>
    <div class="ctx"><span>G-48 · Glaze · cone 6</span><span>Level <span id="ctx-level">${SEL}</span> selected</span></div>
  </div>
  <dl class="facts">
    <dt>Free on this level</dt><dd id="f-free">${num(cap(SEL) - booked(SEL))} cu in</dd>
    <dt>Tallest piece it takes</dt><dd id="f-h">${CLEAR[SEL]} in</dd>
  </dl>

  <form class="stack" style="gap:var(--s3)" onsubmit="return false" aria-label="Pieces to reserve">
    <div class="block">
      <h3>Piece 1 of 2</h3>
      <div class="field"><label for="p1-name">What is it</label><input id="p1-name" type="text" value="Handled mugs" autocomplete="off"></div>
      <div class="dims">
        <div class="field"><label for="p1-q">Qty</label><input id="p1-q" type="number" inputmode="numeric" min="1" step="1" value="4" autocomplete="off"></div>
        <div class="field"><label for="p1-l">Long in</label><input id="p1-l" type="number" inputmode="decimal" min="1" step="0.5" value="5" autocomplete="off"></div>
        <div class="field"><label for="p1-w">Wide in</label><input id="p1-w" type="number" inputmode="decimal" min="1" step="0.5" value="4" autocomplete="off"></div>
        <div class="field"><label for="p1-h">Tall in</label><input id="p1-h" type="number" inputmode="decimal" min="1" step="0.5" value="4" autocomplete="off"></div>
      </div>
      <p class="calc"><span id="p1-calc">${MINE.dims.replace(' in', '')} = ${MINE.cu / MINE.q} cu in × ${MINE.q}</span><strong id="p1-vol">${MINE.cu} cu in</strong></p>
      <p class="verdict" id="p1-verdict">${icon('check')}<span>Fits level ${SEL}: ${num(cap(SEL) - booked(SEL) - MINE.cu)} cu in left after the mugs.</span></p>
    </div>

    <div class="block block-warn">
      <h3><span>Piece 2 of 2 · Lidded teapot ×1</span><span>${TEAPOT.cu} cu in</span></h3>
      <p class="warn-text">${icon('triangle-alert')}<span>No room in G-48. The teapot needs ${TEAPOT.cu} cu in. Free: L1 ${cap(1) - booked(1)}, L2 ${cap(2) - booked(2)}, L3 ${cap(3) - booked(3) - MINE.cu} after the mugs. L4 has ${cap(4) - booked(4)} but takes only ${CLEAR[4]} in tall.</span></p>
      <button class="btn" type="button">Move teapot to G-49, Tue 22 Dec</button>
    </div>
  </form>

  <div class="stack" style="margin-top:auto">
    <p class="sumline"><span>Reserving on G-48</span><strong id="sum-usd">${usd(MINE.cu * RATE.glaze)}</strong></p>
    <p class="fine" id="sum-calc">${MINE.cu} cu in × ${usd(RATE.glaze)} per cu in. Charged to your studio account when Kiln 1 is unloaded. Minimum charge $3.00. Free to cancel until Mon 14 Dec, 18:00.</p>
    <button class="btn cta" type="button" id="reserve-btn">Reserve ${MINE.cu} cu in on level ${SEL}</button>
  </div>
</aside>
</div>

<script>
/* Optional: switch the level shown. Everything is already in the markup at rest. */
(function(){
  var lv=document.querySelectorAll('.lvl'),SEL=${SEL};
  var data=${JSON.stringify(Object.fromEntries(LV.map((n) => [n, { free: cap(n) - booked(n), h: CLEAR[n] }])))};
  var mine=${MINE.cu};
  function pick(n){
    lv.forEach(function(g){var on=+g.dataset.level===n;g.classList.toggle('is-sel',on);g.setAttribute('aria-pressed',on)});
    document.querySelectorAll('[data-plan],[data-plan-head]').forEach(function(el){el.hidden=!(+(el.dataset.plan||el.dataset.planHead)===n)});
    document.getElementById('ctx-level').textContent=n;
    document.getElementById('f-free').textContent=data[n].free.toLocaleString('en-US')+' cu in';
    document.getElementById('f-h').textContent=data[n].h+' in';
    var fits=data[n].free>=mine&&4<=data[n].h,v=document.getElementById('p1-verdict'),b=document.getElementById('reserve-btn');
    v.lastElementChild.textContent=fits?('Fits level '+n+': '+(data[n].free-mine).toLocaleString('en-US')+' cu in left after the mugs.'):(data[n].free<mine?('Does not fit level '+n+': '+data[n].free+' cu in free, the mugs need '+mine+'.'):'Too tall for this level.');
    v.style.color=fits?'':'var(--amber-ink)';
    b.disabled=!fits;b.style.opacity=fits?'':'.55';b.textContent=fits?('Reserve '+mine+' cu in on level '+n):('No room on level '+n);
  }
  lv.forEach(function(g){var n=+g.dataset.level;g.addEventListener('click',function(){pick(n)});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(n)}})});
})();
</script>
</body>
</html>
`;

// ---------- firing curve svg ----------
function curveSvg() {
  const W = 588, H = 170;
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Firing curve for G-48: heat to 2,232 °F at cone 6 in 14 hours 10 minutes, then cool about 32 hours to 150 °F">`;
  s += `<defs><linearGradient id="heat" gradientUnits="userSpaceOnUse" x1="0" y1="${Y(0)}" x2="0" y2="${Y(2232)}">
    <stop offset="0" stop-color="#6F746F"/><stop offset="${(1000 / 2232).toFixed(3)}" stop-color="#6F746F"/>
    <stop offset="${(1250 / 2232).toFixed(3)}" stop-color="#8A2410"/><stop offset="${(1700 / 2232).toFixed(3)}" stop-color="#B02E17"/><stop offset="1" stop-color="#C77700"/></linearGradient></defs>`;
  for (const t of [0, 500, 1000, 1500, 2000, 2500]) {
    s += `<line x1="${PX0}" y1="${Y(t).toFixed(1)}" x2="${PX1}" y2="${Y(t).toFixed(1)}" class="grid"/><text x="${PX0 - 6}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end" class="ax">${t === 0 ? '0' : t === 2500 ? '' : t.toLocaleString('en-US')}</text>`;
  }
  s += `<text x="${PX0 - 6}" y="${PY0 + 4}" text-anchor="end" class="ax">°F</text>`;
  // cone 6 target
  s += `<line x1="${PX0}" y1="${Y(2232).toFixed(1)}" x2="${PX1}" y2="${Y(2232).toFixed(1)}" stroke="var(--ink)" stroke-width="1" stroke-dasharray="5 4"/>`;
  s += `<text x="${(X(HEAT_H) + 10).toFixed(1)}" y="${(Y(2232) - 5).toFixed(1)}" class="ax" style="fill:var(--ink);font-weight:650">Cone 6 · 2,232 °F (1,222 °C)</text>`;
  // curves
  s += `<path d="${coolPath}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 4"/>`;
  s += `<path d="${heatPath}" fill="none" stroke="url(#heat)" stroke-width="3.5" stroke-linejoin="round"/>`;
  // milestones
  s += `<circle cx="${X(HEAT_H).toFixed(1)}" cy="${Y(2232).toFixed(1)}" r="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>`;
  s += `<circle cx="${X(TOT_H).toFixed(1)}" cy="${Y(150).toFixed(1)}" r="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>`;
  // axis ticks (hours from 18:00 Tue)
  for (const [hh, lab] of [[0, 'Tue 18:00'], [12, 'Wed 06:00'], [24, 'Wed 18:00'], [36, 'Thu 06:00']]) {
    s += `<line x1="${X(hh).toFixed(1)}" y1="${PY1}" x2="${X(hh).toFixed(1)}" y2="${PY1 + 5}" stroke="var(--muted)"/><text x="${X(hh).toFixed(1)}" y="${PY1 + 20}" text-anchor="${hh === 0 ? 'start' : 'middle'}" class="ax">${lab}</text>`;
  }
  // phase bar
  const by = PY1 + 28;
  s += `<rect x="${PX0}" y="${by}" width="${(X(HEAT_H) - PX0).toFixed(1)}" height="22" rx="3" fill="var(--ember)"/><text x="${PX0 + 8}" y="${by + 16}" class="ax" style="fill:#FFFFFF;font-weight:650">Fire 14 h 10</text>`;
  s += `<rect x="${(X(HEAT_H) + 2).toFixed(1)}" y="${by}" width="${(X(TOT_H) - X(HEAT_H) - 2).toFixed(1)}" height="22" rx="3" fill="var(--sunk)" stroke="var(--line-strong)"/><text x="${(X(HEAT_H) + 12).toFixed(1)}" y="${by + 16}" class="ax" style="fill:var(--ink);font-weight:650">Cooling about 32 h, opens at 150 °F, Thu 16:10</text>`;
  // cone pack, upper right
  const plaqueY = 68;
  s += `<rect x="352" y="${plaqueY}" width="216" height="8" rx="2" fill="#E4E1D8" stroke="var(--line-strong)"/>`;
  s += cone(388, plaqueY, '5', '2,167 °F', false);
  s += cone(460, plaqueY, '6', '2,232 °F', true);
  s += cone(532, plaqueY, '7', '2,264 °F', false);
  s += `<text x="352" y="${plaqueY - 24}" class="ax" style="fill:var(--ink);font-weight:650">Witness cones on the plaque</text>`;
  s += `</svg>`;
  return s;
}

writeFileSync(join(here, 'index.html'), html);
console.log('wrote index.html', html.length, 'bytes');
console.log({ CAP, BOOKED, FREE, BOOKED_USD, CAP_USD, TAU: TAU.toFixed(3), HEAT_H, G47_NOW });
