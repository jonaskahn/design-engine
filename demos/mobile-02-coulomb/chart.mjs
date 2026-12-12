#!/usr/bin/env node
// Coulomb data-viz generator: the charge curve and the route map, written as inline <svg> into the demo HTML
// between <!--chart:NAME--> ... <!--/chart--> and <!--map:NAME--> ... <!--/map--> markers.
// The curve is a simulation of a fictional DC session (77 kWh usable, 150 kW unit, 18 % at plug-in,
// power held near 125 kW then tapering above 80 %), so every number on screen derives from one model.
// usage (repo root): node demos/mobile-02-coulomb/chart.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));

// ---- session model ------------------------------------------------------------------------------------
export const CAP = 77, START_SOC = 18, START_MIN = 6;          // plugged in 14:06 at 18 %
export const NOW_T = 21, XMAX = 58;                             // now 14:27; axis runs to 15:04
const pts = [[18, 128], [40, 126], [62, 118], [80, 96], [84, 70], [90, 40], [100, 9]];
const pSoc = s => { for (let i = 1; i < pts.length; i++) if (s <= pts[i][0]) { const [a, pa] = pts[i - 1], [b, pb] = pts[i]; return pa + (pb - pa) * (s - a) / (b - a); } return 9; };
const sim = []; { let t = 0, soc = START_SOC; const dt = 1 / 12; while (soc < 100 && t < 120) { const p = pSoc(soc) * Math.min(1, 0.5 + t / 3.5); sim.push({ t, soc, p }); soc += p * dt / 60 / CAP * 100; t += dt; } }
const near = m => sim.reduce((a, b) => Math.abs(b.t - m) < Math.abs(a.t - m) ? b : a);
const first = s => sim.find(x => x.soc >= s);
export const S = { now: near(NOW_T), t80: first(80), t90: first(90) };
export const clock = m => { const T = START_MIN * 60 + Math.round(m * 60); return `${String(14 + Math.floor(T / 3600)).padStart(2, '0')}:${String(Math.round((T % 3600) / 60)).padStart(2, '0')}`; };
export const IDLE_T = Math.round(S.t90.t) + 10;                 // 10 min grace after the 90 % limit

// ---- charge curve -----------------------------------------------------------------------------------------
export function curve(o) {
  const { W, H, pl = 34, pr = 8, pt = 40, pb = 28, fs = 12, fsb = 13, lw = 3.5 } = o;
  const pw = W - pl - pr, ph = H - pt - pb;
  const X = t => pl + pw * t / XMAX, Y = p => pt + ph * (1 - p / 150), f = n => n.toFixed(1);
  const line = a => a.map((q, i) => (i ? 'L' : 'M') + f(X(q.t)) + ' ' + f(Y(q.p))).join('');
  const past = sim.filter(x => x.t <= NOW_T + 1e-6), proj = sim.filter(x => x.t >= NOW_T - 1e-6 && x.t <= S.t90.t + 1e-6);
  const nowP = S.now, k = S.t80, g = S.t90, y0 = Y(0);
  let s = `<svg class="ct" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Charge power over time. Now ${clock(NOW_T)}, ${Math.round(nowP.soc)} percent at ${Math.round(nowP.p)} kilowatts. Power tapers after 80 percent at ${clock(k.t)}. Projected to reach the 90 percent limit at ${clock(g.t)}. Idle fee starts ${clock(IDLE_T)}.">`;
  // idle-fee zone, drawn before it applies
  const ix = X(IDLE_T), iw = X(XMAX) - ix;
  s += `<rect class="ct-idle" x="${f(ix)}" y="${f(pt)}" width="${f(iw)}" height="${f(y0 - pt)}" rx="4"/>`;
  s += `<text class="ct-idle-t" x="${f(ix + 6)}" y="${f(pt + fs + 3)}" font-size="${fs}">Idle fee</text>`;
  s += `<text class="ct-idle-s" x="${f(ix + 6)}" y="${f(pt + 2 * fs + 6)}" font-size="${fs - 1}">from ${clock(IDLE_T)}</text>`;
  s += `<text class="ct-idle-s" x="${f(ix + 6)}" y="${f(pt + 3 * fs + 8)}" font-size="${fs - 1}">£0.40/min</text>`;
  // y axis labels, no grid
  s += `<text class="ct-lab" x="${f(pl - 9)}" y="${f(pt - 10)}" text-anchor="end" font-size="${fs}">kW</text>`;
  for (const v of [0, 50, 100, 150]) {
    s += `<line class="ct-tick" x1="${f(pl - 5)}" x2="${f(pl)}" y1="${f(Y(v))}" y2="${f(Y(v))}"/>`;
    s += `<text class="ct-lab" x="${f(pl - 9)}" y="${f(Y(v) + fs * 0.35)}" text-anchor="end" font-size="${fs}">${v}</text>`;
  }
  // x axis
  s += `<line class="ct-axis" x1="${f(pl)}" x2="${f(X(XMAX))}" y1="${f(y0)}" y2="${f(y0)}"/>`;
  for (let m = 15 - START_MIN; m <= XMAX - 4; m += 15) {
    s += `<line class="ct-tick" x1="${f(X(m))}" x2="${f(X(m))}" y1="${f(y0)}" y2="${f(y0 + 5)}"/>`;
    s += `<text class="ct-lab" x="${f(X(m))}" y="${f(y0 + 6 + fs + 2)}" text-anchor="middle" font-size="${fs}">${clock(m)}</text>`;
  }
  // area under what is charged so far, solid trace, dashed projection
  s += `<path class="ct-area" d="${line(past)}L${f(X(nowP.t))} ${f(y0)}L${f(X(0))} ${f(y0)}Z"/>`;
  s += `<path class="ct-proj" d="${line(proj)}" style="stroke-width:${lw - 0.5}px"/>`;
  s += `<path class="ct-past" d="${line(past)}" style="stroke-width:${lw}px"/>`;
  // 80 % knee
  s += `<circle class="ct-knee" cx="${f(X(k.t))}" cy="${f(Y(k.p))}" r="5.5"/>`;
  s += `<text class="ct-note" x="${f(X(k.t) + 9)}" y="${f(Y(k.p) - fs - 10)}" font-size="${fs}" font-weight="700">80% · ${clock(k.t)}</text>`;
  s += `<text class="ct-sub" x="${f(X(k.t) + 9)}" y="${f(Y(k.p) - 7)}" font-size="${fs - 1}">power tapers</text>`;
  // 90 % limit
  s += `<circle class="ct-goal" cx="${f(X(g.t))}" cy="${f(Y(g.p))}" r="5.5"/>`;
  s += `<text class="ct-note" x="${f(X(g.t) + 12)}" y="${f(Y(g.p) + 22)}" text-anchor="end" font-size="${fs}" font-weight="700">90% limit</text>`;
  s += `<text class="ct-sub" x="${f(X(g.t) + 12)}" y="${f(Y(g.p) + 22 + fs + 3)}" text-anchor="end" font-size="${fs}">${clock(g.t)}</text>`;
  // now cursor and chip
  s += `<line class="ct-now" x1="${f(X(nowP.t))}" x2="${f(X(nowP.t))}" y1="${f(pt - 6)}" y2="${f(y0)}"/>`;
  s += `<circle class="ct-dot" cx="${f(X(nowP.t))}" cy="${f(Y(nowP.p))}" r="6.5"/><circle class="ct-dot-ring" cx="${f(X(nowP.t))}" cy="${f(Y(nowP.p))}" r="8.5"/>`;
  const txt = `${clock(NOW_T)} · ${Math.round(nowP.soc)}% · ${Math.round(nowP.p)} kW`, w = txt.length * fsb * 0.54 + 18, h = fsb + 11;
  const cx = Math.max(pl - 6, Math.min(X(nowP.t) - w / 2, W - pr - w));
  s += `<rect class="ct-chip" x="${f(cx)}" y="0" width="${f(w)}" height="${f(h)}" rx="${f(h / 2)}"/>`;
  s += `<text class="ct-chip-t" x="${f(cx + w / 2)}" y="${f(h / 2 + fsb * 0.36)}" text-anchor="middle" font-size="${fsb}">${txt}</text>`;
  return s + '</svg>';
}

// ---- route map -------------------------------------------------------------------------------------------
export const STOPS = [
  { id: 'mill', name: 'Millbrook Services', km: 38, free: 4, total: 6, kw: 150, price: '0.58', arrive: 82, x: .30, y: .56 },
  { id: 'ash', name: 'Ashgrove Retail Park', km: 61, free: 1, total: 4, kw: 350, price: '0.66', arrive: 76, x: .55, y: .35 },
  { id: 'toll', name: 'Tollgate Garage', km: 74, free: 0, total: 2, kw: 22, price: '0.45', x: .74, y: .62 },
  { id: 'wren', name: 'Wren Lane Car Park', km: 88, free: 3, total: 3, kw: 100, price: '0.52', arrive: 68, x: .90, y: .30 },
];
const ICON = { // lucide paths, 24 grid, stroke
  ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  few: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  busy: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
};
export function map(o) {
  const { W, H, sel = 'mill', fs = 12, label = true } = o;
  const f = n => n.toFixed(1), P = (x, y) => [W * x, H * y];
  const route = [[.04, .78], [.12, .72], [.20, .66], [.30, .56], [.42, .50], [.50, .42], [.55, .35], [.64, .40], [.74, .62], [.82, .50], [.90, .30], [.97, .24]];
  const pathOf = pts => pts.map(([x, y], i) => (i ? 'L' : 'M') + f(W * x) + ' ' + f(H * y)).join('');
  const side = [
    [[0, .30], [.18, .34], [.36, .22], [.5, .08], [.52, 0]],
    [[0, .92], [.22, .86], [.44, .80], [.70, .88], [1, .84]],
    [[.18, 1], [.24, .80], [.30, .56], [.34, .30], [.40, 0]],
    [[.64, 0], [.60, .20], [.55, .35], [.58, .60], [.66, .82], [.68, 1]],
    [[1, .56], [.88, .60], [.74, .62], [.60, .66]],
    [[.80, 0], [.84, .22], [.90, .30], [.94, .56], [.98, .74]],
  ];
  let s = `<svg class="mp" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Map of the route with four chargers: Millbrook Services 38 km, Ashgrove Retail Park 61 km, Tollgate Garage 74 km and Wren Lane Car Park 88 km. Millbrook Services is selected.">`;
  s += `<rect width="${W}" height="${H}" fill="var(--map-land)"/>`;
  s += `<path d="M${f(W * .62)} ${H}C${f(W * .70)} ${f(H * .86)} ${f(W * .86)} ${f(H * .90)} ${W} ${f(H * .80)}L${W} ${H}Z" fill="var(--map-water)"/>`;
  s += `<path d="M0 0H${f(W * .30)}C${f(W * .24)} ${f(H * .10)} ${f(W * .12)} ${f(H * .16)} 0 ${f(H * .14)}Z" fill="var(--map-park)"/>`;
  s += `<rect x="${f(W * .40)}" y="${f(H * .62)}" width="${f(W * .12)}" height="${f(H * .22)}" rx="10" fill="var(--map-park)"/>`;
  for (const r of side) s += `<path d="${pathOf(r)}" fill="none" stroke="var(--map-road-case)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (const r of side) s += `<path d="${pathOf(r)}" fill="none" stroke="var(--map-road)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<path d="${pathOf(route)}" fill="none" stroke="var(--surface)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<path d="${pathOf(route)}" fill="none" stroke="var(--ink)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  // you are here (the charger bay)
  const [hx, hy] = P(.12, .72);
  s += `<circle cx="${f(hx)}" cy="${f(hy)}" r="11" fill="var(--surface)" stroke="var(--ink)" stroke-width="3"/><circle cx="${f(hx)}" cy="${f(hy)}" r="4.5" fill="var(--hv)"/>`;
  if (label) s += `<text x="${f(hx + 16)}" y="${f(hy + 26)}" font-size="${fs}" font-weight="700" fill="var(--ink)" font-family="var(--ui)" paint-order="stroke" stroke="var(--map-land)" stroke-width="4">You are here · Bay 14</text>`;
  // charger pins
  const draw = st => {
    const [x, y] = P(st.x, st.y), isSel = st.id === sel;
    const kind = st.free === 0 ? 'busy' : st.free <= 1 ? 'few' : 'ok';
    const txt = st.free === 0 ? 'Busy' : `${st.free} free`;
    const h = isSel ? 34 : 30, w = isSel ? 82 : 74, bx = Math.max(6, Math.min(x - w / 2, W - w - 6)), by = y - h - 9;
    const fg = isSel ? 'var(--surface)' : 'var(--ink)', bg = isSel ? 'var(--hv-deep)' : 'var(--surface)', bd = isSel ? 'var(--hv-deep)' : 'var(--ink)';
    let g = `<g>`;
    g += `<path d="M${f(x - 7)} ${f(by + h - 1)}L${f(x)} ${f(by + h + 8)}L${f(x + 7)} ${f(by + h - 1)}Z" fill="${bg}" stroke="${bd}" stroke-width="2"/>`;
    g += `<rect x="${f(bx)}" y="${f(by)}" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}" stroke="${bd}" stroke-width="2"/>`;
    g += `<rect x="${f(x - 6)}" y="${f(by + h - 3)}" width="12" height="4" fill="${bg}"/>`;
    g += `<g transform="translate(${f(bx + 9)} ${f(by + h / 2 - 8)}) scale(.667)" fill="none" stroke="${fg}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ICON[kind]}</g>`;
    g += `<text x="${f(bx + 28)}" y="${f(by + h / 2 + fs * 0.36)}" font-size="${fs}" font-weight="700" fill="${fg}" font-family="var(--ui)">${txt}</text>`;
    return g + '</g>';
  };
  for (const st of STOPS.filter(z => z.id !== sel)) s += draw(st);
  s += draw(STOPS.find(z => z.id === sel));
  return s + '</svg>';
}

// ---- icon sprite (Lucide for iOS look, Material Symbols for Android), read from assets/icons -----------------
function sprite(set, names) {
  let out = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">';
  for (const nm of names) {
    const raw = readFileSync(join(here, 'assets/icons', set, nm.replace(/_/g, set === 'material' ? '_' : '-') + '.svg'), 'utf8');
    const inner = raw.replace(/<!--[\s\S]*?-->/g, '').replace(/<svg[^>]*>/, '').replace('</svg>', '').replace(/\s+/g, ' ').trim();
    out += set === 'lucide' ? `<symbol id="i-${nm}" viewBox="0 0 24 24">${inner}</symbol>` : `<symbol id="m-${nm}" viewBox="0 -960 960 960">${inner}</symbol>`;
  }
  return out + '</svg>';
}

// ---- write into the pages -------------------------------------------------------------------------------
export const SPECS = {
  ios: { W: 346, H: 178, fs: 12, fsb: 13 },
  android: { W: 364, H: 196, fs: 12, fsb: 13 },
  ipados: { W: 366, H: 228, fs: 12.5, fsb: 13.5, lw: 4 },
  'android-tablet': { W: 370, H: 224, fs: 12.5, fsb: 13.5, lw: 4 },
};
export const MAPS = {
  ipados: { W: 532, H: 336, sel: 'mill', fs: 12.5 },
  'android-tablet': { W: 388, H: 696, sel: 'mill', fs: 13 },
  'ios-stops': { W: 402, H: 520, sel: 'mill', fs: 12.5 },
};
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const file of readdirSync(here).filter(n => n.endsWith('.html'))) {
    const p = join(here, file); let h = readFileSync(p, 'utf8'), n = 0;
    h = h.replace(/<!--chart:([\w-]+)-->[\s\S]*?<!--\/chart-->/g, (_, name) => { n++; return `<!--chart:${name}-->${curve(SPECS[name.replace(/-stop$/, '')])}<!--/chart-->`; });
    h = h.replace(/<!--map:([\w-]+)-->[\s\S]*?<!--\/map-->/g, (_, name) => { n++; return `<!--map:${name}-->${map(MAPS[name])}<!--/map-->`; });
    h = h.replace(/<!--icons:(lucide|material):([\w,-]+)-->[\s\S]*?<!--\/icons-->/g, (_, set, list) => { n++; return `<!--icons:${set}:${list}-->${sprite(set, list.split(','))}<!--/icons-->`; });
    if (n) { writeFileSync(p, h); console.log(file, n, 'svg'); }
  }
  console.log({ now: clock(NOW_T), soc: S.now.soc.toFixed(1), kw: S.now.p.toFixed(0), t80: clock(S.t80.t), t90: clock(S.t90.t), idle: clock(IDLE_T), kwh: ((S.now.soc - START_SOC) / 100 * CAP).toFixed(2), cost: (((S.now.soc - START_SOC) / 100 * CAP) * 0.61).toFixed(2) });
}
