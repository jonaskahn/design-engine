#!/usr/bin/env node
// Lockkeeper: generates index.html from one schedule model, so the chart, the passage list,
// the queue column, the log and the assign panel can never disagree (node demos/web-01-lockkeeper/build.mjs).
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const hm = (h, m) => h * 60 + m;
const fmt = (t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
const MINUS = '−';
const lvl = (v) => `${MINUS}${Math.abs(v)}`;

// ---------- the navigation: Harrow Flight, 14 locks, bottom (L1) to summit (L14) ----------
const LOCKS = [
  [14, 'Highcote', -12], [13, 'Sallow Lane', -20], [12, 'Corn Mill', -31], [11, 'Gorse Brook', -27],
  [10, 'Pinfold', -44], [9, 'Heron Mead', -76], [8, 'Penny Hatch', -112], [7, 'Tanners', -33],
  [6, 'Long Acre', -41], [5, 'Brickfield', -22], [4, 'Osier Bed', -35], [3, 'Weir House', -18],
  [2, 'Chapel Ford', -29], [1, 'Wendle Foot', -38],
].map(([n, name, pound]) => ({ n, name, pound })); // pound = level of the pound above the lock, mm from top water

const CYCLE = 11;   // minutes a boat occupies a chamber
const PITCH = 14;   // minutes from entering one lock to entering the next (11 in the chamber + 3 in the pound)
const CH = { len: 22.0, beam: 4.30 }; // usable chamber, m
const DRAFT_LIMIT = 0.70; // m, in force above L8 while the pound is below -100 mm
const NOW = hm(10, 44);
const T0 = hm(10, 0), T1 = hm(13, 40), PX = 3.3;
const W = Math.round((T1 - T0) * PX); // 726
const ROW = 28, HEAD = 30, BLK = 20;
const H = HEAD + ROW * 14;
const x = (t) => (t - T0) * PX;
const rowY = (lockN) => HEAD + (14 - lockN) * ROW;

const CLOSURE = { lock: 5, from: hm(12, 10), to: hm(15, 30), why: 'bottom-gate heel post repair' };
const LOW = { lock: 8, level: -112, rate: 18, hold: -130, limit: -100 }; // mm, mm per hour
// level(t) = -112 - 18 * (t - 10:44) in hours: -99 at 10:00, -81 at 09:00, -63 at 08:00
const holdAt = NOW + Math.round(((Math.abs(LOW.hold) - Math.abs(LOW.level)) / LOW.rate) * 60); // 11:44
const levelAt = (t) => Math.round(LOW.level - LOW.rate * ((t - NOW) / 60));

// ---------- boats and passages ----------
// dir u = upbound, entering L1 at `start`; d = downbound, entering L14 at `start`.
const BOATS = {
  pearl: { name: 'Wendle Pearl', kind: 'Trip boat', len: 21.0, beam: 3.20, draft: 0.62 },
  dolly: { name: 'Dolly Varden', kind: 'Narrowboat', len: 16.8, beam: 2.10, draft: 0.60 },
  nuthatch: { name: 'Nuthatch', kind: 'Narrowboat', len: 18.3, beam: 2.08, draft: 0.58 },
  heron: { name: "Heron’s Rest", kind: 'Narrowboat', len: 13.7, beam: 2.05, draft: 0.55 },
  hester: { name: 'Hester May', kind: 'Narrowboat', len: 15.2, beam: 2.06, draft: 0.62 },
  tern: { name: 'Tern', kind: 'Narrowboat', len: 12.2, beam: 2.06, draft: 0.50 },
  barley: { name: 'Barley Mow', kind: 'Fuel boat', len: 17.4, beam: 2.13, draft: 0.78 },
  marigold: { name: 'Marigold', kind: 'Narrowboat', len: 14.6, beam: 2.08, draft: 0.52 },
  oldtom: { name: 'Old Tom', kind: 'Narrowboat', len: 19.8, beam: 2.10, draft: 0.64 },
  bramble: { name: 'Bramble', kind: 'Narrowboat', len: 12.9, beam: 2.04, draft: 0.54 },
  quillon: { name: 'Quillon', kind: 'Narrowboat', len: 14.0, beam: 2.10, draft: 0.57 },
  lapwing: { name: 'Lapwing', kind: 'Narrowboat', len: 16.2, beam: 2.10, draft: 0.59 },
  swallow: { name: 'Swallowtail', kind: 'Narrowboat', len: 17.0, beam: 2.08, draft: 0.60 },
  teasel: { name: 'Teasel', kind: 'Narrowboat', len: 11.6, beam: 2.03, draft: 0.50 },
  corncrake: { name: 'Corncrake', kind: 'Narrowboat', len: 15.2, beam: 2.08, draft: 0.66 },
};
const PASSAGES = [
  { p: 1, boat: 'pearl', dir: 'd', start: hm(8, 0) },
  { p: 2, boat: 'dolly', dir: 'u', start: hm(8, 28) },
  { p: 3, boat: 'nuthatch', dir: 'u', start: hm(8, 56) },
  { p: 4, boat: 'heron', dir: 'd', start: hm(8, 56) },
  { p: 5, boat: 'hester', dir: 'u', start: hm(9, 24), group: 'g5' },
  { p: 6, boat: 'tern', dir: 'u', start: hm(9, 24), group: 'g5' },
  { p: 7, boat: 'barley', dir: 'u', start: hm(9, 52) },
  { p: 8, boat: 'marigold', dir: 'd', start: hm(9, 54) },
  { p: 9, boat: 'oldtom', dir: 'u', start: hm(10, 20) },
  { p: 10, boat: 'bramble', dir: 'd', start: hm(10, 22) },
  { p: 11, boat: 'quillon', dir: 'u', start: hm(10, 48), group: 'g11' },
  { p: 12, boat: 'lapwing', dir: 'd', start: hm(10, 50) },
  { p: 13, boat: 'swallow', dir: 'u', start: hm(11, 16) },
  { p: 14, boat: 'teasel', dir: 'd', start: hm(11, 18) },
  { p: 15, boat: 'corncrake', dir: 'u', start: hm(10, 48), group: 'g11', proposed: true, waitingSince: hm(10, 38) },
];

for (const q of PASSAGES) {
  q.group = q.group || `g${q.p}`;
  const order = q.dir === 'u' ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] : [14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
  q.cycles = order.map((k, i) => ({ k, e: q.start + PITCH * i }));
  // closure: the first cycle that would run at the closed lock is held, and everything after it is dropped
  const hit = q.cycles.findIndex((c) => c.k === CLOSURE.lock && c.e + CYCLE > CLOSURE.from && c.e < CLOSURE.to);
  q.held = hit >= 0;
  if (q.held) { q.heldAt = q.cycles[hit]; q.cycles = q.cycles.slice(0, hit + 1); }
  const last = q.cycles[q.cycles.length - 1];
  q.clears = q.held ? null : last.e + CYCLE;
}
const byP = (n) => PASSAGES.find((q) => q.p === n);
const B = (q) => BOATS[q.boat];
// draft check on the low pound (above L8, so L9 and L8 chambers)
for (const q of PASSAGES) q.draftFlag = B(q).draft > DRAFT_LIMIT && q.cycles.some((c) => c.k === 9 || c.k === 8);

// ---------- consistency checks: no chamber is used twice at once, except by a sharing group ----------
{
  const per = new Map();
  for (const q of PASSAGES) for (const c of q.cycles) {
    if (q.held && c === q.heldAt) continue;
    const list = per.get(c.k) || []; list.push({ q, c }); per.set(c.k, list);
  }
  for (const [k, list] of per) for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j];
    if (a.q.group === b.q.group) { if (a.c.e !== b.c.e) throw new Error('group out of step at L' + k); continue; }
    if (a.c.e < b.c.e + CYCLE && b.c.e < a.c.e + CYCLE) throw new Error(`chamber L${k} double-booked: P${a.q.p} and P${b.q.p}`);
  }
}
// pair arithmetic
const pairs = [['g5', 5, 6], ['g11', 11, 15]];
for (const [, a, b] of pairs) {
  const A = B(byP(a)), Bb = B(byP(b));
  if (A.beam + Bb.beam > CH.beam + 1e-9) throw new Error('pair does not fit');
  if (Math.max(A.len, Bb.len) > CH.len) throw new Error('boat too long');
}

// cycle groups (one block per group per lock)
const groups = new Map();
for (const q of PASSAGES) {
  const g = groups.get(q.group) || { id: q.group, members: [], dir: q.dir, start: q.start };
  g.members.push(q); groups.set(q.group, g);
}
const label = (g) => g.members.map((m) => m.p).join('·');
const SELECTED = 'g11';

// ---------- queue column: cycles that are in the chamber or start within the next 60 minutes ----------
function queueAt(k) {
  const seen = new Set(); let clears = 0;
  for (const q of PASSAGES) for (const c of q.cycles) {
    if (c.k !== k) continue; if (q.held && c === q.heldAt) continue;
    if (c.e + CYCLE > NOW && c.e < NOW + 60) { seen.add(q.group + '@' + c.e); clears = Math.max(clears, c.e + CYCLE); }
  }
  return { n: seen.size, clears };
}

// current position of a passage
function nowAt(q) {
  const cs = q.cycles.filter((c) => !(q.held && c === q.heldAt));
  if (!cs.length) return '—';
  if (NOW < cs[0].e) return q.proposed || q.p === 11 ? `L${cs[0].k} gate` : '—';
  for (let i = 0; i < cs.length; i++) {
    if (NOW >= cs[i].e && NOW < cs[i].e + CYCLE) return `L${cs[i].k}`;
    if (cs[i + 1] && NOW >= cs[i].e + CYCLE && NOW < cs[i + 1].e) return `L${cs[i].k}–${cs[i + 1].k}`;
  }
  if (q.held && NOW >= cs[cs.length - 1].e + CYCLE) return `L${cs[cs.length - 1].k} pound`;
  return 'done';
}

// ---------- chart ----------
const f1 = (n) => (Math.round(n * 10) / 10).toString();
function chartSvg() {
  const o = [];
  o.push(`<svg class="plot" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="plot-t plot-d">`);
  o.push(`<title id="plot-t">Passage chart, Harrow Flight, 10:00 to 13:40</title>`);
  o.push(`<desc id="plot-d">Time runs left to right. Each row is one lock, L14 at the top. A boat is drawn as a staircase of chamber cycles: filled blocks climb, outlined blocks descend. The passage list below gives the same data as text.</desc>`);
  o.push(`<defs><clipPath id="clip"><rect x="0" y="${HEAD}" width="${W}" height="${H - HEAD}"/></clipPath>
<pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" class="hatch-bg"/><line x1="0" y1="0" x2="0" y2="8" class="hatch-ln"/></pattern></defs>`);
  // header band
  o.push(`<rect x="0" y="0" width="${W}" height="${HEAD}" class="c-head"/>`);
  // past tint
  o.push(`<rect x="0" y="${HEAD}" width="${x(NOW)}" height="${H - HEAD}" class="c-past"/>`);
  // row backgrounds
  const warnY = rowY(LOW.lock), closeY = rowY(CLOSURE.lock);
  o.push(`<rect x="0" y="${warnY}" width="${W}" height="${ROW}" class="c-warn"/>`);
  o.push(`<rect x="${x(CLOSURE.from)}" y="${closeY}" width="${W - x(CLOSURE.from)}" height="${ROW}" fill="url(#hatch)" class="c-closed"/>`);
  o.push(`<rect x="${x(CLOSURE.from) + .5}" y="${closeY + .5}" width="${W - x(CLOSURE.from) - 1}" height="${ROW - 1}" class="c-closed-edge"/>`);
  // grid
  for (let t = Math.ceil(T0 / 30) * 30; t <= T1; t += 30) {
    const hour = t % 60 === 0;
    o.push(`<line x1="${x(t)}" y1="${hour ? 0 : HEAD}" x2="${x(t)}" y2="${H}" class="${hour ? 'g-hour' : 'g-half'}"/>`);
    const a = t === T1 ? 'end' : 'start', dx = t === T1 ? -5 : 5;
    if (!(x(t) + dx + 34 > x(NOW) - 33 && x(t) + dx < x(NOW) + 33)) o.push(`<text x="${x(t) + dx}" y="20" text-anchor="${a}" class="t-axis${hour ? ' t-hour' : ''}">${fmt(t)}</text>`);
  }
  for (let i = 0; i <= 14; i++) o.push(`<line x1="0" y1="${HEAD + i * ROW}" x2="${W}" y2="${HEAD + i * ROW}" class="g-row"/>`);

  o.push(`<line x1="${x(holdAt)}" y1="${warnY}" x2="${x(holdAt)}" y2="${warnY + ROW}" class="hold-ln"><title>Hold limit ${lvl(LOW.hold)} mm reached at ${fmt(holdAt)}</title></line>`);
  o.push(`<g clip-path="url(#clip)">`);
  const order = [...groups.values()].sort((a, b) => (a.id === SELECTED) - (b.id === SELECTED) || (a.dir === 'd' ? -1 : 1));
  for (const g of order) {
    const sel = g.id === SELECTED;
    const q = g.members[0];
    const cyc = q.cycles;
    // connectors
    let d = '';
    for (let i = 0; i < cyc.length - 1; i++) {
      const a = cyc[i], b = cyc[i + 1];
      d += `M${x(a.e + CYCLE)} ${rowY(a.k) + ROW / 2}L${x(b.e)} ${rowY(b.k) + ROW / 2}`;
    }
    const cls = `conn ${g.dir === 'u' ? 'up' : 'down'}`;
    if (sel) o.push(`<path d="${d}" class="conn-halo"/>`);
    o.push(`<path d="${d}" class="${cls}${sel ? ' sel' : ''}"/>`);
    // blocks
    for (const c of cyc) {
      const isHeld = q.held && c === q.heldAt;
      const bx = x(c.e), by = rowY(c.k) + (ROW - BLK) / 2;
      const w = CYCLE * PX;
      const cx = bx + w / 2, cy = by + BLK / 2 + 4.5;
      const lab = g.members.length > 1 ? label(g) : String(q.p);
      if (isHeld) {
        o.push(`<rect x="${bx + .75}" y="${by + .75}" width="${w - 1.5}" height="${BLK - 1.5}" rx="2" class="blk held"/>`);
        o.push(`<text x="${cx}" y="${cy}" text-anchor="middle" class="t-blk held">${lab}</text>`);
        continue;
      }
      const flagged = q.draftFlag && (c.k === 9 || c.k === 8);
      const kind = sel ? 'sel' : g.dir === 'u' ? 'up' : 'down';
      if (sel) o.push(`<rect x="${bx - 1.5}" y="${by - 1.5}" width="${w + 3}" height="${BLK + 3}" rx="3" class="blk-ring"/>`);
      o.push(`<rect x="${bx + .75}" y="${by + .75}" width="${w - 1.5}" height="${BLK - 1.5}" rx="2" class="blk ${kind}"/>`);
      o.push(`<text x="${cx}" y="${cy}" text-anchor="middle" class="t-blk ${kind}">${lab}</text>`);
      if (flagged) o.push(`<path d="M${bx + w - 11} ${by + 1}h10v10z" class="flag"/>`);
    }
  }
  // closure label at the right end of the band
  o.push(`<text x="${x(hm(12, 28) + CYCLE) + 5}" y="${closeY + ROW / 2 + 4.5}" class="t-closed">to ${fmt(CLOSURE.to)}</text>`);
  o.push(`</g>`);
  // now line
  o.push(`<line x1="${x(NOW)}" y1="0" x2="${x(NOW)}" y2="${H}" class="now"/>`);
  o.push(`<rect x="${x(NOW) - 31}" y="2" width="62" height="21" rx="2" class="now-chip"/><text x="${x(NOW)}" y="17" text-anchor="middle" class="t-now">${fmt(NOW)} now</text>`);
  o.push(`</svg>`);
  return o.join('\n');
}

// ---------- left axis: the strip map ----------
function lockSym(n, state) {
  const chamber = state === 'closed' ? 'sym-ch closed' : state === 'warn' ? 'sym-ch warn' : 'sym-ch';
  return `<svg class="sym" width="22" height="${ROW}" viewBox="0 0 22 ${ROW}" aria-hidden="true">
<line x1="11" y1="0" x2="11" y2="${ROW}" class="sym-thread"/>
<rect x="5.5" y="6.5" width="11" height="15" class="${chamber}"/>
<path d="M5.5 21.5L11 16.5l5.5 5" class="sym-gate"/>
${state === 'closed' ? '<path d="M3 14h16" class="sym-bar"/>' : ''}
</svg>`;
}
function gauge(v, state) {
  const wpx = 52, per = wpx / 150;
  const fill = Math.min(wpx, Math.abs(v) * per);
  return `<svg class="gauge" width="${wpx}" height="14" viewBox="0 0 ${wpx} 14" aria-hidden="true">
<rect x="0.5" y="3.5" width="${wpx - 1}" height="7" class="gz-track"/>
<rect x="1" y="4" width="${f1(fill)}" height="6" class="gz-fill${state === 'warn' ? ' warn' : ''}"/>
<line x1="${f1(100 * per)}" y1="1" x2="${f1(100 * per)}" y2="13" class="gz-tick"/>
<line x1="${f1(130 * per)}" y1="1" x2="${f1(130 * per)}" y2="13" class="gz-tick hold"/>
</svg>`;
}
function axisRows() {
  return LOCKS.map((l) => {
    const state = l.n === CLOSURE.lock ? 'closed' : l.n === LOW.lock ? 'warn' : '';
    const q = queueAt(l.n);
    const icon = state === 'warn' ? '<svg class="i i-warn" aria-hidden="true"><use href="#i-alert"/></svg>' : state === 'closed' ? '<svg class="i i-closed" aria-hidden="true"><use href="#i-octagon"/></svg>' : '';
    const stateTxt = state === 'warn' ? '<span class="vh"> low pound</span>' : state === 'closed' ? '<span class="vh"> closed</span>' : '';
    return `<div class="axis-row ${state}" role="row">
${lockSym(l.n, state)}
<span class="plate">L${l.n}</span>
<span class="lname">${l.name}${stateTxt}</span>
<span class="gwrap">${gauge(l.pound, state)}</span>
<span class="lvl">${icon}${lvl(l.pound)}</span>
<span class="q"><b>${q.n}</b> ${q.n ? `<span class="q-sep">to</span> ${fmt(q.clears)}` : ''}</span>
</div>`;
  }).join('\n');
}

// ---------- passage list ----------
const arrow = (d) => `<svg class="i i-dir" aria-hidden="true"><use href="#i-${d === 'u' ? 'up' : 'down'}"/></svg><span class="vh">${d === 'u' ? 'up' : 'down'}</span>`;
const dims = (b) => `${b.len.toFixed(1)}×${b.beam.toFixed(2)}`;
function noteFor(q) {
  if (q.proposed) return `<span class="note sel">Shares P11 at 10:48</span>`;
  if (q.held) return `<span class="note held"><svg class="i" aria-hidden="true"><use href="#i-ban"/></svg>Held at L${q.heldAt.k}, closed</span>`;
  if (q.draftFlag) return `<span class="note warn"><svg class="i" aria-hidden="true"><use href="#i-alert"/></svg>Draft ${B(q).draft.toFixed(2)}, limit ${DRAFT_LIMIT.toFixed(2)}</span>`;
  if (q.group !== `g${q.p}`) { const other = PASSAGES.filter((m) => m.group === q.group && m !== q).map((m) => 'P' + m.p).join(' '); return `<span class="note">Shares with ${other}</span>`; }
  return `<span class="note quiet">On plan</span>`;
}
function row(q, extra = '') {
  const b = B(q);
  const sel = q.proposed ? ' aria-selected="true"' : '';
  return `<tr class="${q.proposed ? 'is-sel ' : ''}${q.held ? 'is-held ' : ''}${q.draftFlag ? 'is-warn ' : ''}${extra}"${sel}>
<td class="c-p">${q.proposed ? 'new' : 'P' + q.p}</td>
<td class="c-boat">${b.name}</td>
<td class="c-size num">${dims(b)}</td>
<td class="c-dir">${arrow(q.dir)}</td>
<td class="c-t num">${fmt(q.start)}</td>
<td class="c-now num">${nowAt(q)}</td>
<td class="c-t num">${q.held ? `after ${fmt(CLOSURE.to)}` : fmt(q.clears)}</td>
<td class="c-note">${noteFor(q)}</td>
</tr>`;
}
const earlier = PASSAGES.filter((q) => q.p <= 6);
const listRows = [15, 7, 8, 9, 10, 11, 12, 13, 14].map((n) => row(byP(n))).join('\n');
const heldList = PASSAGES.filter((q) => q.held).map((q) => 'P' + q.p);
const inFlightEarlier = earlier.filter((q) => nowAt(q) !== 'done').length;
const earlierHeld = earlier.filter((q) => q.held).length;

// ---------- chamber plan for the selected pair ----------
function chamberSvg() {
  const SX = 11.9, SY = 24; // px per metre along and across (beam drawn at twice the length scale)
  const x0 = 12, y0 = 8;
  const cw = CH.len * SX, chh = CH.beam * SY;
  const qa = byP(11), qb = byP(15);
  const A = B(qa), Bb = B(qb);
  const gap = (CH.beam - A.beam - Bb.beam) / 3;
  const bow = x0 + cw - 6;
  const hull = (bt, by, cls) => {
    const L = bt.len * SX, Wd = bt.beam * SY, tip = 14, sx = bow - L;
    return `<path d="M${f1(sx)} ${f1(by)}H${f1(bow - tip)}L${f1(bow)} ${f1(by + Wd / 2)}L${f1(bow - tip)} ${f1(by + Wd)}H${f1(sx)}z" class="hull ${cls}"/>
<text x="${f1(sx + 7)}" y="${f1(by + Wd / 2 + 4.5)}" class="t-hull ${cls}">${bt.name} ${bt.len.toFixed(1)} ${'\u00d7'} ${bt.beam.toFixed(2)}</text>`;
  };
  const yA = y0 + gap * SY, yB = yA + A.beam * SY + gap * SY;
  const dimY = y0 + chh + 14, vbW = f1(x0 + cw + 12), vbH = f1(dimY + 14);
  return `<svg class="chamber" width="100%" viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="Plan of the lock chamber, ${CH.len.toFixed(1)} metres by ${CH.beam.toFixed(2)} metres, with Quillon and Corncrake side by side, upstream at right">
<rect x="${x0}" y="${y0}" width="${f1(cw)}" height="${f1(chh)}" class="ch-water"/>
<path d="M${x0} ${y0}h${f1(cw)}M${x0} ${f1(y0 + chh)}h${f1(cw)}" class="ch-wall"/>
<path d="M${x0} ${y0}L${x0 + 14} ${f1(y0 + chh / 2)}L${x0} ${f1(y0 + chh)}" class="ch-gate"/>
<path d="M${f1(x0 + cw)} ${y0}V${f1(y0 + chh)}" class="ch-gate top"/>
${hull(A, yA, 'a')}
${hull(Bb, yB, 'b')}
<path d="M${x0} ${f1(dimY)}H${f1(x0 + cw)}M${x0} ${f1(dimY - 4)}v8M${f1(x0 + cw)} ${f1(dimY - 4)}v8" class="dim-ln"/>
</svg>
<p class="cap">${CH.len.toFixed(1)} \u00d7 ${CH.beam.toFixed(2)} m chamber, upstream at right. Beam at 2\u00d7 scale.</p>`;
}

// ---------- the keeper's log, L8 ----------
function logRows() {
  const rows = [];
  const pass = (q) => {
    const c = q.cycles.find((c) => c.k === LOW.lock); return c ? { q, c } : null;
  };
  const items = [];
  for (const q of PASSAGES) { const r = pass(q); if (r && r.c.e < NOW && !(q.held && r.c === q.heldAt)) items.push({ t: r.c.e, kind: 'pass', q, c: r.c }); }
  const reads = [[hm(10, 0), levelAt(hm(10, 0)), 'level above'], [hm(10, 4), null, 'draft'], [hm(10, 30), levelAt(hm(10, 30)), 'level above'], [NOW, LOW.level, 'level above']];
  for (const [t, v, k] of reads) items.push({ t, kind: k === 'draft' ? 'draft' : 'level', v });
  items.sort((a, b) => a.t - b.t || (a.kind === 'pass' ? 1 : -1));
  return items.slice(-9).map((it) => {
    if (it.kind === 'level') return `<tr class="lg-lvl"><td class="num">${fmt(it.t)}</td><td><svg class="i" aria-hidden="true"><use href="#i-drop"/></svg>Level above ${lvl(it.v)} mm${it.t === NOW ? `, falling ${LOW.rate} mm/h` : ''}</td></tr>`;
    if (it.kind === 'draft') return `<tr class="lg-lvl"><td class="num">${fmt(it.t)}</td><td>Draft limit ${DRAFT_LIMIT.toFixed(2)} m set</td></tr>`;
    const out = it.c.e + CYCLE;
    const status = out > NOW ? `in ${fmt(it.c.e)}, out due ${fmt(out)}` : `in ${fmt(it.c.e)}, out ${fmt(out)}`;
    return `<tr><td class="num">${fmt(it.t)}</td><td>P${it.q.p} ${it.q.dir === 'u' ? 'up' : 'down'} ${B(it.q).name}, ${status}</td></tr>`;
  }).join('\n') + `\n<tr class="lg-next"><td class="num">${fmt(hm(11, 0))}</td><td>Next reading due</td></tr>`;
}

// ---------- numbers for the assign panel ----------
const qa = byP(11), qb = byP(15);
const A = B(qa), Bq = B(qb);
const sumBeam = +(A.beam + Bq.beam).toFixed(2);
const spare = +(CH.beam - sumBeam).toFixed(2);
const l5in = qa.cycles.find((c) => c.k === 5).e;
const l5out = l5in + CYCLE;
const nextSlot = hm(11, 16), nextBoat = byP(13);
const nextAtL5 = nextSlot + PITCH * 4;
const checks = [
  `Beams ${A.beam.toFixed(2)} + ${Bq.beam.toFixed(2)} = ${sumBeam.toFixed(2)} of ${CH.beam.toFixed(2)} m`,
  `Longest ${Math.max(A.len, Bq.len).toFixed(1)} m, chamber ${CH.len.toFixed(1)} m`,
  `Draft ${Bq.draft.toFixed(2)} m, limit ${DRAFT_LIMIT.toFixed(2)} m above L8`,
  `Clears L5 ${fmt(l5out)}, closure ${fmt(CLOSURE.from)}: ${CLOSURE.from - l5out} min spare`,
];
if (nextAtL5 !== hm(12, 12)) throw new Error('slot arithmetic');

// ---------- page ----------
const legend = `<ul class="legend" aria-label="Chart key">
<li><svg width="26" height="14" aria-hidden="true"><rect x="1" y="1" width="24" height="12" rx="2" class="blk up"/></svg>Up</li>
<li><svg width="26" height="14" aria-hidden="true"><rect x="1.75" y="1.75" width="22.5" height="10.5" rx="2" class="blk down"/></svg>Down</li>
<li><svg width="30" height="16" aria-hidden="true"><rect x="0.5" y="0.5" width="29" height="15" rx="3" class="blk-ring"/><rect x="3.75" y="2.75" width="22.5" height="10.5" rx="2" class="blk sel"/></svg>Selected</li>
<li><svg width="26" height="14" aria-hidden="true"><rect x="1.75" y="1.75" width="22.5" height="10.5" rx="2" class="blk held"/></svg>Held</li>
<li><svg width="26" height="14" aria-hidden="true"><defs><pattern id="hatch-k" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" class="hatch-bg"/><line x1="0" y1="0" x2="0" y2="6" class="hatch-ln"/></pattern></defs><rect x="0.5" y="0.5" width="25" height="13" fill="url(#hatch-k)" class="c-closed-edge"/></svg>Closed</li>
<li><svg width="26" height="14" aria-hidden="true"><rect x="1" y="1" width="24" height="12" rx="2" class="blk up"/><path d="M14 1h11v11z" class="flag"/></svg>Over draft limit</li>
<li><svg width="26" height="14" aria-hidden="true"><line x1="13" y1="0" x2="13" y2="14" class="hold-ln"/></svg>Hold limit</li>
</ul>`;

const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-alert" viewBox="0 0 24 24"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></symbol>
<symbol id="i-octagon" viewBox="0 0 24 24"><path d="m15 9-6 6"/><path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"/><path d="m9 9 6 6"/></symbol>
<symbol id="i-up" viewBox="0 0 24 24"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
<symbol id="i-ban" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M4.929 4.929 19.07 19.071"/></symbol>
<symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>
</defs></svg>`;

const wordmark = `<svg class="mark" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect x="7.5" y="3.5" width="11" height="19" class="mk-ch"/><path d="M7.5 22.5L13 16.5l5.5 6" class="mk-gate"/><path d="M13 0v3.5M13 22.5V26" class="mk-th"/></svg>`;

const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lockkeeper: Harrow Flight, Tue 16 Jun</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
${sprite}
<header class="bar">
  <a class="brand" href="#console" aria-label="Lockkeeper, skip to the console">${wordmark}<span>Lockkeeper</span></a>
  <p class="ctx"><span class="ctx-nav">Wendle Navigation</span><span class="ctx-flight">Harrow Flight, L1 to L14</span></p>
  <p class="day"><svg class="i" aria-hidden="true"><use href="#i-clock"/></svg><span class="num">Tue 16 Jun, ${fmt(NOW)}</span><span class="day-sub">Open 08:00 to 17:30</span></p>
  <p class="pub"><span class="pub-state">v2 published 07:45. v3 has ${PASSAGES.filter((q) => q.held).length} held passages.</span><button class="btn bar-btn" type="button">Publish passage list v3</button></p>
</header>

<main id="console" class="console">
  <section class="panel chart" aria-labelledby="chart-h">
    <header class="ph">
      <h2 id="chart-h">Passage chart <span class="ph-sub">10:00 to 13:40</span></h2>
      ${legend}
    </header>
    <div class="chart-scroll" tabindex="0" role="region" aria-label="Passage chart, scrolls sideways on narrow screens">
      <div class="chart-body">
        <div class="axis" role="table" aria-label="Locks and pounds">
          <div class="axis-h"><span>Lock</span><span class="gh">Pound above, mm</span><span class="qh">Next 60 min</span></div>
          ${axisRows()}
        </div>
        ${chartSvg()}
      </div>
    </div>
  </section>

  <div class="lower">
    <section class="panel list" aria-labelledby="list-h">
      <header class="ph">
        <h2 id="list-h">Passage list <span class="ph-sub">draft v3, ${PASSAGES.length - 1} passages and 1 waiting</span></h2>
        <ul class="tabs" aria-label="Filter">
          <li><a href="#list-h" aria-current="true">All <b>${PASSAGES.length - 1}</b></a></li>
          <li><a href="#list-h">Held <b>${heldList.length}</b></a></li>
          <li><a href="#list-h">Flagged <b>${PASSAGES.filter((q) => q.draftFlag).length}</b></a></li>
          <li><a href="#list-h">Waiting <b>1</b></a></li>
        </ul>
      </header>
      <div class="tscroll" tabindex="0" role="region" aria-label="Passage list, scrolls">
        <table>
          <thead><tr><th scope="col">Passage</th><th scope="col">Boat</th><th scope="col">L×B, m</th><th scope="col">Dir</th><th scope="col">Start</th><th scope="col">Now</th><th scope="col">Clears</th><th scope="col">Note</th></tr></thead>
          <tbody>
<tr class="fold"><td colspan="8"><button class="fold-btn" type="button">P1 to P6: ${inFlightEarlier} of ${earlier.length} in flight, ${earlierHeld} held. Show</button></td></tr>
${listRows}
          </tbody>
        </table>
      </div>
    </section>

    <section class="panel log" aria-labelledby="log-h">
      <header class="ph"><h2 id="log-h">Keeper’s log <span class="ph-sub">L8 Penny Hatch, Tue 16 Jun</span></h2></header>
      <table class="logbook">
        <thead><tr><th scope="col">Time</th><th scope="col">Entry</th></tr></thead>
        <tbody>
${logRows()}
        </tbody>
      </table>
    </section>
  </div>
  <div class="right">
  
    <article class="tile warn">
      <svg class="i i-t" aria-hidden="true"><use href="#i-alert"/></svg>
      <div class="tx"><h2>Low pound above L8: ${lvl(LOW.level)} mm, falling ${LOW.rate} mm/h</h2>
      <p>Draft limit ${DRAFT_LIMIT.toFixed(2)} m since 10:04. Hold limit ${lvl(LOW.hold)} mm at ${fmt(holdAt)}.</p></div>
      <div class="acts"><button class="btn" type="button">Hold upbound at L8</button><button class="btn" type="button">Feeder water</button></div>
    </article>
    <article class="tile closed">
      <svg class="i i-t" aria-hidden="true"><use href="#i-octagon"/></svg>
      <div class="tx"><h2>L5 Brickfield closed ${fmt(CLOSURE.from)} to ${fmt(CLOSURE.to)}</h2>
      <p>Bottom-gate heel post repair. ${heldList.length} held: ${heldList.join(' ')}.</p></div>
      <div class="acts"><button class="btn" type="button">Review held passages</button></div>
    </article>
  
    <section class="panel assign" aria-labelledby="as-h">
    <header class="ph"><h2 id="as-h">Assign Corncrake <span class="ph-sub">up, at L1 since ${fmt(qb.waitingSince)}</span></h2></header>
    <div class="as-body">
      ${chamberSvg()}
      <ul class="checks">
${checks.map((c) => `<li><svg class="i" aria-hidden="true"><use href="#i-check"/></svg><span>${c}</span></li>`).join('\n')}
      </ul>
      <div class="as-acts">
        <button class="btn primary" type="button">Share P11 at ${fmt(qa.start)} <kbd>A</kbd></button>
        <button class="btn" type="button" aria-describedby="why-blocked" aria-disabled="true">Share P13 at ${fmt(nextSlot)}</button>
      </div>
      <p id="why-blocked" class="blocked"><svg class="i" aria-hidden="true"><use href="#i-octagon"/></svg>P13 reaches L5 at ${fmt(nextAtL5)} and is held there: the closure starts at ${fmt(CLOSURE.from)}. Next free at L5: ${fmt(CLOSURE.to)}.</p>
    </div>
  </section>

  </div>
</main>
</body>
</html>
`;
writeFileSync(join(here, 'index.html'), html);

// data for the measure script and the brief
const summary = {
  holdAt: fmt(holdAt),
  held: heldList,
  queue: Object.fromEntries(LOCKS.map((l) => [l.n, queueAt(l.n)])),
  now: Object.fromEntries(PASSAGES.map((q) => [q.p, nowAt(q)])),
  checks,
};
writeFileSync(join(here, 'schedule.json'), JSON.stringify(summary, null, 1));
console.log('wrote index.html', summary.holdAt, summary.held.join(','));
