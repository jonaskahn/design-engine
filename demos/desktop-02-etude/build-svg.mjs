#!/usr/bin/env node
// Emits the three data-driven SVG figures (Maelzel scale, weekly tempo step chart, daily minutes) and
// splices them into macos.html / windows.html between <!--@name k=v ...--> ... <!--@/name--> markers.
// Static output only: the renders never depend on script. usage: node demos/desktop-02-etude/build-svg.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));

const f1 = n => (Math.round(n * 10) / 10).toString();

/* ---------- Maelzel scale: marks spaced by pendulum period, 60..144 ---------- */
const MARKS = [60, 63, 66, 69, 72, 76, 80, 84, 88, 92, 96, 100, 104, 108, 112, 116, 120, 126, 132, 138, 144];
const LABELLED = new Set([60, 66, 72, 80, 88, 96, 104, 112, 120, 132, 144]);
function scale({ h = 284, fs = 11, cs = 12, now = 100, reached = 96, target = 108 }) {
  const w = 184, y0 = 16, y1 = h - 16, rodX = 66;
  const lo = 60, hi = 144;
  const pos = b => y0 + ((1 / lo - 1 / b) / (1 / lo - 1 / hi)) * (y1 - y0);
  const yN = pos(now), yR = pos(reached), yT = pos(target);
  let s = `<svg class="scale" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Metronome scale from 60 to 144 beats per minute. Weight at ${now}, reached ${reached}, target ${target}.">`;
  // rod and pivot-side rail
  s += `<rect class="sc-rod" x="${rodX - 3}" y="${y0 - 8}" width="6" height="${y1 - y0 + 16}" rx="3"/>`;
  for (const b of MARKS) {
    const y = pos(b), major = LABELLED.has(b);
    s += `<line class="sc-tick${major ? ' major' : ''}" x1="${major ? 42 : 50}" x2="58" y1="${f1(y)}" y2="${f1(y)}"/>`;
    if (major) s += `<text class="sc-num" x="35" y="${f1(y + fs * 0.36)}" text-anchor="end" font-size="${fs}">${b}</text>`;
  }
  // guides to the markers (drawn under the weight)
  s += `<line class="sc-guide" x1="${rodX + 3}" x2="96" y1="${f1(yR)}" y2="${f1(yR)}"/>`;
  s += `<line class="sc-guide" x1="${rodX + 3}" x2="96" y1="${f1(yT)}" y2="${f1(yT)}"/>`;
  // reached: bone diamond; target: lacquer flag
  s += `<path class="sc-reached" d="M102 ${f1(yR - 5.5)} l5.5 5.5 l-5.5 5.5 l-5.5 -5.5 z"/>`;
  s += `<path class="sc-target" d="M97 ${f1(yT - 6)} v12 M97 ${f1(yT - 6)} h10 l-3.5 3.2 l3.5 3.2 h-10"/>`;
  s += `<text class="sc-call" x="114" y="${f1(yR + cs * 0.36)}" font-size="${cs}"><tspan class="n">${reached}</tspan> reached</text>`;
  s += `<text class="sc-call" x="114" y="${f1(yT + cs * 0.36)}" font-size="${cs}"><tspan class="n">${target}</tspan> target</text>`;
  // the weight
  const wy = yN;
  s += `<path class="sc-weight" d="M${rodX - 18} ${f1(wy - 8)} h36 l4 16 h-44 z"/>`;
  s += `<path class="sc-weight-hi" d="M${rodX - 16} ${f1(wy - 6.5)} h32" />`;
  s += `<text class="sc-weight-text" x="${rodX}" y="${f1(wy + 4.4)}" text-anchor="middle" font-size="${cs}">${now}</text>`;
  s += `</svg>`;
  return s;
}

/* ---------- weekly tempo step chart ---------- */
function chart({ w = 340, h = 262, fs = 11 }) {
  const L = 40, R = w - 8, T = 18, B = h - 52;
  const dom = [56, 120];
  const yv = v => T + (1 - (v - dom[0]) / (dom[1] - dom[0])) * (B - T);
  const weeks = ['2 Nov', '9 Nov', '16 Nov', '23 Nov', '30 Nov', '7 Dec'];
  const vals = [60, 66, 72, 72, 80, 96];
  const target = 108;
  const bw = (R - L) / weeks.length;
  let s = `<svg class="chart" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Courante, tempo reached each week against a target of 108. Weeks starting 2 November to 7 December: 60, 66, 72, 72, 80, 96.">`;
  for (const t of [60, 72, 84, 96, 108, 120]) {
    s += `<line class="ch-grid" x1="${L}" x2="${R}" y1="${f1(yv(t))}" y2="${f1(yv(t))}"/>`;
    s += `<text class="ch-tick" x="${L - 8}" y="${f1(yv(t) + fs * 0.36)}" text-anchor="end" font-size="${fs}">${t}</text>`;
  }
  s += `<line class="ch-axis" x1="${L}" x2="${R}" y1="${B}" y2="${B}"/><line class="ch-axis" x1="${L}" x2="${L}" y1="${T}" y2="${B}"/>`;
  // target
  s += `<line class="ch-target" x1="${L}" x2="${R}" y1="${f1(yv(target))}" y2="${f1(yv(target))}"/>`;
  s += `<text class="ch-lab t" x="${R - 2}" y="${f1(yv(target) - 6)}" text-anchor="end" font-size="${fs}">Target 108</text>`;
  // step line
  let d = '';
  vals.forEach((v, i) => {
    const x0 = L + i * bw, x1 = L + (i + 1) * bw, y = yv(v);
    d += (i === 0 ? `M${f1(x0)} ${f1(y)}` : `V${f1(y)}`) + `H${f1(x1)}`;
  });
  s += `<path class="ch-reached" d="${d}"/>`;
  vals.forEach((v, i) => {
    const cx = L + (i + 0.5) * bw, y = yv(v);
    const last = i === vals.length - 1;
    s += `<circle class="ch-dot${last ? ' now' : ''}" cx="${f1(cx)}" cy="${f1(y)}" r="${last ? 4.5 : 3.5}"/>`;
    s += `<text class="ch-lab v" x="${f1(cx)}" y="${f1(y - 10)}" text-anchor="middle" font-size="${fs}">${v}</text>`;
    s += `<text class="ch-tick" x="${f1(cx)}" y="${B + 16}" text-anchor="middle" font-size="${fs}">${weeks[i]}</text>`;
  });
  s += `<text class="ch-axt" x="${(L + R) / 2}" y="${B + 36}" text-anchor="middle" font-size="${fs}">Week starting Monday</text>`;
  s += `<text class="ch-axt" x="0" y="${T - 7}" font-size="${fs}" transform="translate(0 0)">BPM</text>`;
  s += `</svg>`;
  return s;
}

/* ---------- daily minutes ---------- */
function days({ w = 600, h = 120, fs = 11 }) {
  const L = 34, R = w - 8, T = 10, B = h - 22;
  const max = 90;
  const yv = v => T + (1 - v / max) * (B - T);
  const D = [['Mon', 38], ['Tue', 52], ['Wed', 0], ['Thu', 64], ['Fri', 46], ['Sat', 32], ['Sun', null]];
  const bw = (R - L) / D.length, bar = Math.min(44, bw * 0.5);
  let s = `<svg class="days" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Minutes practised per day this week: Monday 38, Tuesday 52, Wednesday 0, Thursday 64, Friday 46, Saturday 32 so far, Sunday not yet.">`;
  for (const t of [0, 30, 60, 90]) {
    s += `<line class="ch-grid" x1="${L}" x2="${R}" y1="${f1(yv(t))}" y2="${f1(yv(t))}"/>`;
    s += `<text class="ch-tick" x="${L - 8}" y="${f1(yv(t) + fs * 0.36)}" text-anchor="end" font-size="${fs}">${t}</text>`;
  }
  D.forEach(([n, v], i) => {
    const cx = L + (i + 0.5) * bw, x = cx - bar / 2;
    const today = n === 'Sat';
    if (v === null) {
      s += `<rect class="bar future" x="${f1(x)}" y="${f1(yv(30))}" width="${bar}" height="${f1(B - yv(30))}" rx="3"/>`;
      s += `<text class="ch-lab" x="${f1(cx)}" y="${f1(yv(30) - 6)}" text-anchor="middle" font-size="${fs}">to come</text>`;
    } else if (v === 0) {
      s += `<rect class="bar rest" x="${f1(x)}" y="${B - 3}" width="${bar}" height="3" rx="1.5"/>`;
      s += `<text class="ch-lab" x="${f1(cx)}" y="${B - 10}" text-anchor="middle" font-size="${fs}">rest</text>`;
    } else {
      s += `<rect class="bar${today ? ' today' : ''}" x="${f1(x)}" y="${f1(yv(v))}" width="${bar}" height="${f1(B - yv(v))}" rx="3"/>`;
      s += `<text class="ch-lab v" x="${f1(cx)}" y="${f1(yv(v) - 6)}" text-anchor="middle" font-size="${fs}">${v}${today ? ' so far' : ''}</text>`;
    }
    s += `<text class="ch-tick${today ? ' now' : ''}" x="${f1(cx)}" y="${h - 6}" text-anchor="middle" font-size="${fs}">${n}</text>`;
  });
  s += `<text class="ch-axt" x="0" y="${T - 1}" font-size="${fs}"></text>`;
  s += `</svg>`;
  return s;
}

const figs = { scale, chart, days };
const re = /<!--@(\w+)([^>]*?)-->[\s\S]*?<!--@\/\1-->/g;
for (const file of ['macos.html', 'windows.html']) {
  const p = join(here, file);
  let src;
  try { src = readFileSync(p, 'utf8'); } catch { continue; }
  const out = src.replace(re, (m, name, args) => {
    const o = {};
    for (const kv of args.trim().split(/\s+/).filter(Boolean)) { const [k, v] = kv.split('='); o[k] = +v; }
    return `<!--@${name}${args}-->${figs[name](o)}<!--@/${name}-->`;
  });
  writeFileSync(p, out);
  console.log('updated', file);
}
