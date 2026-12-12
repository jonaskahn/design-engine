#!/usr/bin/env node
// Builds index.html for Salvor (static, no script needed to render).
// Every figure on screen (fit arithmetic, counts, chips, drawing geometry) is computed here from one data table.
// usage: node demos/web-03-salvor/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

// ---------- icons (Tabler outline, MIT) ----------
const icon = (name, cls = 'i', sw = 1.75) => {
  const svg = readFileSync(join(here, 'assets/icons', name + '.svg'), 'utf8');
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<path stroke="none"[^>]*\/>/, '').trim();
  return `<svg class="${cls}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;
};

// ---------- the opening and the fit rule (one place) ----------
const OPEN = { name: 'Kitchen door', w: 790, h: 2018 };
const GAP = { side: 3, head: 3, foot: 10 };
const TOL = 12; // planing or loose-fit tolerance in mm, on either axis
const MAXW = OPEN.w - 2 * GAP.side; // 784
const MAXH = OPEN.h - GAP.head - GAP.foot; // 2005

// ---------- listings (fictional) ----------
const ITEMS = [
  { lot: '0418', type: 'four', title: 'Four-panel door, Victorian', era: 'Victorian', c: 'c. 1890', mat: 'Pitch pine', grade: 'B', w: 778, h: 2000, t: 40, kg: 24, yard: 'Pennant Yard, Peckham', mi: 6.2, price: 185 },
  { lot: '0377', type: 'six', title: 'Six-panel door, Georgian', era: 'Georgian', c: 'c. 1820', mat: 'Deal', grade: 'B', w: 780, h: 2002, t: 44, kg: 27, yard: 'Kiln Lane Reclamation, Deptford', mi: 9.8, price: 260 },
  { lot: '0452', type: 'glazed', title: 'Half-glazed vestibule door', era: 'Edwardian', c: 'c. 1905', mat: 'Pitch pine', grade: 'A', w: 784, h: 2005, t: 38, kg: 29, yard: 'Alder Row Salvage, Catford', mi: 11.4, price: 340 },
  { lot: '0429', type: 'ledged', title: 'Ledged and braced door', era: 'Victorian', c: 'c. 1870', mat: 'Deal', grade: 'C', w: 792, h: 2012, t: 32, kg: 18, yard: 'Tanner’s Wharf Yard, Bermondsey', mi: 3.7, price: 70 },
  { lot: '0406', type: 'four', title: 'Four-panel door, Edwardian', era: 'Edwardian', c: 'c. 1910', mat: 'Oak', grade: 'A', w: 789, h: 2005, t: 45, kg: 36, yard: 'Private seller, Brockley', mi: 4.1, price: 295 },
  { lot: '0391', type: 'two', title: 'Two-panel door, 1930s', era: '1920s–30s', c: 'c. 1934', mat: 'Deal', grade: 'B', w: 813, h: 2032, t: 35, kg: 21, yard: 'Pennant Yard, Peckham', mi: 6.2, price: 95 },
  { lot: '0438', type: 'four', title: 'Four-panel door, 1930s', era: '1920s–30s', c: 'c. 1932', mat: 'Deal', grade: 'C', w: 762, h: 1930, t: 35, kg: 20, yard: 'Private seller, Lewisham', mi: 8.0, price: 60 },
  { lot: '0360', type: 'ledged', title: 'Ledged and braced door', era: 'Victorian', c: 'c. 1880', mat: 'Deal', grade: 'C', w: 838, h: 1981, t: 30, kg: 19, yard: 'Alder Row Salvage, Catford', mi: 11.4, price: 55 },
];
const TOTAL = 37;
const FITS_N = 5; // 3 fit + 2 plane among the listed; the other listed pieces never fit; the rest of the 37 are below the fold and also do not fit
const SEL = '0418';

function axis(d) { // d = spare in mm (largest leaf minus this piece)
  if (d >= 0 && d <= TOL) return { s: 'ok', d };
  if (d < 0 && d >= -TOL) return { s: 'plane', d };
  if (d < -TOL) return { s: 'big', d };
  return { s: 'small', d };
}
function fit(it) {
  const aw = axis(MAXW - it.w), ah = axis(MAXH - it.h);
  const rank = { ok: 0, plane: 1, big: 2, small: 2 };
  const worst = rank[aw.s] >= rank[ah.s] ? aw : ah;
  const mag = (a) => Math.abs(a.s === 'small' ? a.d : a.d);
  let kind = Math.max(rank[aw.s], rank[ah.s]);
  let text, cls, ic;
  if (kind === 0) { text = 'Fits'; cls = 'ok'; ic = 'circle-check'; }
  else if (kind === 1) { const p = [aw, ah].filter((a) => a.s === 'plane').map((a) => -a.d); text = `Plane ${Math.max(...p)} mm`; cls = 'plane'; ic = 'ruler-measure'; }
  else {
    const bad = [{ a: aw, ax: 'w' }, { a: ah, ax: 'h' }].filter((x) => rank[x.a.s] === 2).sort((x, y) => mag(y.a) - mag(x.a))[0];
    const n = Math.abs(bad.a.d);
    text = bad.a.s === 'big' ? (bad.ax === 'w' ? `Too wide by ${n} mm` : `Too tall by ${n} mm`) : (bad.ax === 'w' ? `Narrow by ${n} mm` : `Short by ${n} mm`);
    cls = 'no'; ic = 'circle-x';
  }
  return { aw, ah, kind, text, cls, ic };
}
for (const it of ITEMS) it.f = fit(it);
ITEMS.sort((a, b) => a.f.kind - b.f.kind || a.mi - b.mi);
const fitCount = ITEMS.filter((i) => i.f.kind < 2).length;
if (fitCount !== 5) throw new Error('fit count ' + fitCount);

// ---------- facets (single-valued, each sums to TOTAL) ----------
const FACETS = {
  Era: [['Georgian, to 1837', 4], ['Victorian', 14], ['Edwardian', 8], ['1920s–30s', 7], ['Post-war', 4]],
  Condition: [['Grade A, ready to hang', 6], ['Grade B, sound', 17], ['Grade C, needs repair', 14]],
  Material: [['Pitch pine', 11], ['Deal (softwood)', 16], ['Oak', 5], ['Mahogany and other', 5]],
  Seller: [['Salvage yards', 29], ['Private sellers', 8]],
};
for (const [k, v] of Object.entries(FACETS)) { const s = v.reduce((a, x) => a + x[1], 0); if (s !== TOTAL) throw new Error(k + ' sums to ' + s); }

// ---------- door drawing in mm ----------
const CH = '#eef0e8', RECESS = '#b4bdb7', LINE = '#3d4846', GLASS = '#8fa7a8';
function panelDoor(W, H, o) {
  const st = o.stile || 110, top = o.top || 120, bot = o.bot || 230, rail = o.rail || 150;
  const rows = o.rows; // weights
  const fixed = top + bot + rail * (rows.length - 1);
  const avail = H - fixed; const sum = rows.reduce((a, b) => a + b, 0);
  let y = top; let out = `<rect x="0" y="0" width="${W}" height="${H}" fill="${CH}"/>`;
  const cols = o.cols || 2; const mid = 100;
  rows.forEach((wgt, i) => {
    const h = avail * wgt / sum; const glass = o.glass && o.glass.includes(i);
    const cw = (W - 2 * st - mid * (cols - 1)) / cols;
    for (let c = 0; c < cols; c++) {
      const x = st + c * (cw + mid);
      out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cw.toFixed(1)}" height="${h.toFixed(1)}" fill="${glass ? GLASS : RECESS}" stroke="${LINE}" stroke-width="0.9" vector-effect="non-scaling-stroke"/>`;
      if (glass) { // glazing bars: 2 across, 3 down
        for (let b = 1; b < 2; b++) out += `<line x1="${(x + cw * b / 2).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + cw * b / 2).toFixed(1)}" y2="${(y + h).toFixed(1)}" stroke="${CH}" stroke-width="22"/>`;
        for (let b = 1; b < 3; b++) out += `<line x1="${x.toFixed(1)}" y1="${(y + h * b / 3).toFixed(1)}" x2="${(x + cw).toFixed(1)}" y2="${(y + h * b / 3).toFixed(1)}" stroke="${CH}" stroke-width="22"/>`;
      }
    }
    y += h + rail;
  });
  return out;
}
function ledged(W, H) {
  let out = `<rect x="0" y="0" width="${W}" height="${H}" fill="${CH}"/>`;
  const n = 6; for (let i = 1; i < n; i++) out += `<line x1="${(W * i / n).toFixed(1)}" y1="0" x2="${(W * i / n).toFixed(1)}" y2="${H}" stroke="${RECESS}" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
  const ys = [200, H / 2 - 110, H - 420];
  ys.forEach((y) => { out += `<rect x="0" y="${y.toFixed(1)}" width="${W}" height="190" fill="${RECESS}" stroke="${LINE}" stroke-width="0.9" vector-effect="non-scaling-stroke"/>`; });
  out += `<polygon points="0,${(ys[2] + 190).toFixed(1)} 160,${(ys[2] + 190).toFixed(1)} ${W},${(ys[0] + 190).toFixed(1)} ${W - 160},${(ys[0] + 190).toFixed(1)}" fill="${RECESS}" stroke="${LINE}" stroke-width="0.9" vector-effect="non-scaling-stroke" opacity="0.9"/>`;
  return out;
}
function door(it, x, y, s) {
  const { w, h } = it; let inner;
  if (it.type === 'four') inner = panelDoor(w, h, { rows: [1.15, 0.85] });
  else if (it.type === 'six') inner = panelDoor(w, h, { rows: [0.5, 1, 0.9], rail: 100, top: 130, bot: 200 });
  else if (it.type === 'two') inner = panelDoor(w, h, { rows: [1], bot: 260, top: 140 });
  else if (it.type === 'glazed') inner = panelDoor(w, h, { rows: [1.5, 1], glass: [0], rail: 160, top: 120, bot: 220 });
  else inner = ledged(w, h);
  return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s})">${inner}</g>`;
}

// ---------- row tile: slate with chalked lot number, mini tape, door to a common scale ----------
const TS = 0.03; // px per mm, identical in every tile
function tile(it) {
  const TW = 64, TH = 80, floor = 74, dx = 12 + (TW - 12 - 4 - it.w * TS) / 2;
  let ticks = ''; for (let mm = 0; mm <= 2000; mm += 500) { const y = floor - mm * TS; ticks += `<line x1="0" y1="${y.toFixed(1)}" x2="${mm % 1000 === 0 ? 8 : 5}" y2="${y.toFixed(1)}" stroke="var(--tape)" stroke-width="1.5"/>`; }
  return `<svg class="tile" viewBox="0 0 ${TW} ${TH}" width="${TW}" height="${TH}" aria-hidden="true"><rect width="${TW}" height="${TH}" rx="4" fill="var(--slate)"/><rect x="0.5" y="0.5" width="${TW - 1}" height="${TH - 1}" rx="3.5" fill="none" stroke="var(--slate-edge)"/>${ticks}<line x1="10" y1="${floor}" x2="${TW - 4}" y2="${floor}" stroke="var(--chalk-dim)" stroke-width="1"/>${door(it, dx, floor - it.h * TS, TS)}<text x="${TW - 6}" y="14" text-anchor="end" class="lotsvg">${it.lot}</text></svg>`;
}

// ---------- stage: your opening, the piece to scale, a tape from the floor ----------
function stage(it) {
  const S = 0.15, W = 268, top = 40, floorY = top + OPEN.h * S, H = Math.round(floorY + 32);
  const wallX = 52, wallW = W - wallX - 8; const ox = wallX + (wallW - OPEN.w * S) / 2;
  let t = ''; // tape
  t += `<rect x="0" y="${top - 20}" width="44" height="${(floorY - top + 20).toFixed(1)}" fill="var(--tape)"/>`;
  for (let mm = 0; mm <= 2050; mm += 50) {
    const y = floorY - mm * S; const len = mm % 100 === 0 ? 14 : 8;
    t += `<line x1="${44 - len}" y1="${y.toFixed(1)}" x2="44" y2="${y.toFixed(1)}" stroke="var(--tape-ink)" stroke-width="1"/>`;
    if (mm % 200 === 0 && mm <= 2000) t += `<text x="4" y="${(y + 4).toFixed(1)}" class="tapenum">${mm}</text>`;
  }
  const dx = ox + (OPEN.w - it.w) / 2 * S, dy = floorY - (GAP.foot + it.h) * S;
  return `<svg class="stage" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Drawing to scale of lot ${it.lot}, ${it.w} by ${it.h} millimetres, inside your opening of ${OPEN.w} by ${OPEN.h} millimetres, beside a tape measure from the floor.">
<rect width="${W}" height="${H}" fill="var(--slate)"/>
<rect x="${wallX}" y="${top - 16}" width="${wallW}" height="${(floorY - top + 16).toFixed(1)}" fill="var(--slate-wall)"/>
<rect x="${ox.toFixed(1)}" y="${top}" width="${(OPEN.w * S).toFixed(1)}" height="${(OPEN.h * S).toFixed(1)}" fill="var(--slate-void)"/>
${door(it, dx, dy, S)}
<rect x="${ox.toFixed(1)}" y="${top}" width="${(OPEN.w * S).toFixed(1)}" height="${(OPEN.h * S).toFixed(1)}" fill="none" stroke="var(--tape)" stroke-width="2" stroke-dasharray="7 4"/>
<line x1="${wallX}" y1="${floorY.toFixed(1)}" x2="${W - 8}" y2="${floorY.toFixed(1)}" stroke="var(--chalk-dim)" stroke-width="2"/>
${t}
<text x="${wallX}" y="20" class="stg stgy">Your opening ${OPEN.w} × ${OPEN.h} mm</text>
<text x="${wallX}" y="${(floorY + 22).toFixed(1)}" class="stg">This door ${it.w} × ${it.h} mm</text>
</svg>`;
}

// ---------- fragments ----------
const money = (n) => '£' + n.toLocaleString('en-GB');
const mi = (n) => n.toFixed(1) + ' mi';
const selItem = ITEMS.find((i) => i.lot === SEL);

const rows = ITEMS.map((it) => {
  const cur = it.lot === SEL;
  return `<li><a class="row" href="#lot-${it.lot}"${cur ? ' aria-current="true"' : ''}>
${tile(it)}
<span class="main"><span class="t">${it.title}</span><span class="sz num">${it.w} × ${it.h} × ${it.t} mm · ${it.mat} · ${it.c}</span><span class="sub">Grade ${it.grade} · ${it.yard} · ${mi(it.mi)}</span></span>
<span class="side"><span class="price num">${money(it.price)}</span><span class="fit ${it.f.cls}">${icon(it.f.ic, 'i s16', 2)}${it.f.text}</span></span>
</a></li>`;
}).join('\n');

const fgroup = (name, list, checked = []) => `<fieldset class="fg"><legend>${name}</legend>${list.map(([l, n]) => `<label class="cb"><input type="checkbox"${checked.includes(l) ? ' checked' : ''}><span class="lb">${l}</span><span class="ct num">${n}</span></label>`).join('')}</fieldset>`;

const f = selItem.f;
const spare = (a) => `${a.d} mm`;
const fitTable = `<table class="fit-table num">
<caption class="sr">Fit arithmetic for lot ${selItem.lot}, in millimetres</caption>
<thead><tr><th scope="col"><span class="sr">Line</span></th><th scope="col">Width</th><th scope="col">Height</th></tr></thead>
<tbody>
<tr><th scope="row">Your opening</th><td>${OPEN.w}</td><td>${OPEN.h}</td></tr>
<tr><th scope="row">Gaps to leave</th><td>− ${2 * GAP.side}</td><td>− ${GAP.head + GAP.foot}</td></tr>
<tr><th scope="row">Largest door</th><td>${MAXW}</td><td>${MAXH}</td></tr>
<tr><th scope="row">This door, yard’s tape</th><td>${selItem.w}</td><td>${selItem.h}</td></tr>
<tr class="res"><th scope="row">Spare</th><td>${icon('check', 'i s16', 2.25)}${f.aw.d}</td><td>${icon('check', 'i s16', 2.25)}${f.ah.d}</td></tr>
</tbody></table>`;

const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Interior doors · Salvor</title>
<link rel="stylesheet" href="styles.css">
</head>
<body>
<a class="skip" href="#results">Skip to the results</a>
<header class="top">
  <a class="brand" href="#" aria-label="Salvor, home">Salvor</a>
  <form class="search" role="search" onsubmit="return false">
    ${icon('search', 'i')}
    <input type="search" aria-label="Search salvage" value="interior door, four-panel">
    <button type="submit" class="btn btn-chalk">Search</button>
  </form>
  <nav class="nav" aria-label="Main">
    <a href="#" aria-current="page">Browse</a><a href="#">Yards</a><a href="#">Sell a piece</a><a href="#">Saved <span class="num">7</span></a>
  </nav>
  <a class="acct" href="#">Account</a>
</header>

<div class="app">
  <aside class="rail" aria-label="Filters">
    <section class="opening" aria-labelledby="op-h">
      <h2 id="op-h" class="h-s">${icon('ruler-2', 'i')}Your opening</h2>
      <div class="field"><label for="opn">Saved as</label>
        <div class="selwrap"><select id="opn"><option>${OPEN.name}</option><option>Back bedroom</option><option>Add an opening</option></select>${icon('chevron-down', 'i s16', 2)}</div></div>
      <div class="pair">
        <div class="field"><label for="ow">Width</label><div class="unit"><input id="ow" inputmode="numeric" value="${OPEN.w}"><span>mm</span></div></div>
        <div class="field"><label for="oh">Height</label><div class="unit"><input id="oh" inputmode="numeric" value="${OPEN.h}"><span>mm</span></div></div>
      </div>
      <p class="note">Gaps left: ${GAP.side} mm each side, ${GAP.head} mm at the head, ${GAP.foot} mm over the floor.</p>
    </section>
    <div class="facets">
      ${fgroup('Era', FACETS.Era)}
      ${fgroup('Condition', FACETS.Condition, ['Grade A, ready to hang', 'Grade B, sound', 'Grade C, needs repair'])}
      ${fgroup('Material', FACETS.Material)}
    </div>
    <button class="btn btn-line wide" type="button">${icon('bell', 'i s16', 2)}Tell me when another door fits</button>
  </aside>

  <main class="results panel" id="results" aria-labelledby="res-h">
    <div class="res-head">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#">Salvage</a><span aria-hidden="true">/</span><a href="#">Doors</a><span aria-hidden="true">/</span><span aria-current="page">Interior doors</span></nav>
      <div class="res-title"><h1 id="res-h">Interior doors</h1>
        <p class="count num"><strong>${fitCount} of ${TOTAL}</strong> fit your ${OPEN.w} × ${OPEN.h} mm opening</p></div>
      <div class="controls">
        <ul class="chips" aria-label="Applied filters">
          <li><button class="chip" type="button">Within 25 mi of SE15 ${icon('x', 'i s16', 2)}<span class="sr">Remove</span></button></li>
          <li><button class="chip" type="button">Grade A to C ${icon('x', 'i s16', 2)}<span class="sr">Remove</span></button></li>
        </ul>
        <label class="hide"><input type="checkbox"><span>Hide the ${TOTAL - fitCount} that cannot fit</span></label>
        <div class="selwrap sort"><label class="sr" for="sort">Sort</label><select id="sort"><option>Fits first, then nearest</option><option>Price, low to high</option><option>Nearest yard</option></select>${icon('chevron-down', 'i s16', 2)}</div>
      </div>
    </div>
    <ol class="list">
${rows}
    </ol>
  </main>

  <section class="detail panel" aria-labelledby="det-h" id="lot-${selItem.lot}">
    <header class="det-head">
      <div class="det-id">
        <p class="idline"><span class="lot">Lot ${selItem.lot}</span><span class="yardline">${icon('building-warehouse', 'i s16', 1.75)}<span>${selItem.yard} · ${mi(selItem.mi)}</span></span></p>
        <h2 id="det-h">${selItem.title}</h2>
      </div>
      <button class="iconbtn" type="button" aria-label="Save lot ${selItem.lot}">${icon('bookmark', 'i', 1.75)}</button>
    </header>
    <div class="det-body">
      <div class="col-l">
        <figure class="stagefig">${stage(selItem)}</figure>
        <section class="ship" aria-labelledby="ship-h">
          <h3 id="ship-h" class="h-s">${icon('truck', 'i', 1.75)}Collection or delivery</h3>
          <p class="wt num"><strong>${selItem.kg} kg.</strong> Carry it with two people.</p>
          <fieldset class="opts">
            <legend class="sr">How to get it</legend>
            <label class="opt"><input type="radio" name="ship" checked><span>Collect from Pennant Yard <span class="muted">free, Tue to Sat</span></span></label>
            <label class="opt"><input type="radio" name="ship"><span>Yard van <span class="muted num">£38 within 10 mi</span></span></label>
          </fieldset>
          <div class="field err"><label for="pc">Postcode for the van quote</label>
            <input id="pc" value="SE15 4Q" aria-invalid="true" aria-describedby="pc-e">
            <p id="pc-e" class="msg">${icon('alert-circle', 'i s16', 2)}<span>A postcode ends in two letters, like SE15 4QA.</span></p></div>
        </section>
      </div>
      <div class="col-r">
        <section aria-labelledby="fit-h">
          <div class="sec-head"><h3 id="fit-h" class="h-s">Against your opening</h3><span class="fit ${f.cls}">${icon(f.ic, 'i s16', 2)}${f.text}</span></div>
          ${fitTable}
        </section>
        <section aria-labelledby="tag-h">
          <h3 id="tag-h" class="h-s">Where it came from</h3>
          <div class="tag">
            <dl>
              <div><dt>Out of</dt><dd>a terrace on Cobb Lane, SE15, built c. 1888</dd></div>
              <div><dt>Demolished</dt><dd>11 March 2026, for flats</dd></div>
              <div><dt>Age</dt><dd>c. 1890, judged by the yard from mouldings and cut nails</dd></div>
            </dl>
          </div>
        </section>
        <section aria-labelledby="cond-h">
          <div class="sec-head"><h3 id="cond-h" class="h-s">Condition, plainly</h3><span class="grade">Grade ${selItem.grade}: sound, signs of use</span></div>
          <ul class="cond">
            <li><b>Original:</b> stiles, rails and all four panels, with ovolo moulding.</li>
            <li><b>Repaired:</b> bottom rail re-glued and pegged by the yard in 2026.</li>
            <li class="miss">${icon('alert-triangle', 'i s16', 2)}<span><b>Missing:</b> lock, handles and all three hinges. Hinge recesses are cut.</span></li>
            <li><b>Marks:</b> 3 mm dent, upper left panel. Old paint may hold lead.</li>
          </ul>
        </section>
      </div>
    </div>
    <footer class="det-foot">
      <div class="buy"><p class="price-l num">${money(selItem.price)}</p><p class="cap">Yard price, no buyer fee. Held 5 days, paid at the yard.</p></div>
      <div class="acts"><button class="btn btn-line" type="button">Ask the yard</button><button class="btn btn-main" type="button">Reserve for collection</button></div>
    </footer>
  </section>
</div>
</body>
</html>
`;
writeFileSync(join(here, 'index.html'), html);
console.log('index.html written', html.length, 'bytes; fits', fitCount, 'of', TOTAL, '; rows', ITEMS.map((i) => `${i.lot}:${i.f.text}`).join(' | '));
