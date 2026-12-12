// Builds ../index.html (hand-written page template + generated sheet symbols and icon sprite).
// usage: node demos/web-02-voucher/tools/build.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defs, plate } from './plates.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const icons = readdirSync(join(root, 'assets/icons')).filter((n) => n.endsWith('.svg'))
  .map((n) => { const s = readFileSync(join(root, 'assets/icons', n), 'utf8'); return `<symbol id="i-${n.slice(0, -4)}" viewBox="0 0 256 256">${s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</symbol>`; }).join('\n');
const ic = (n, cls = '') => `<svg class="ic ${cls}" aria-hidden="true" focusable="false"><use href="#i-${n}"/></svg>`;

// id, binomial, author, family, status (ok | prov | need | fail), plant form
const S = [
  ['0048213', 'Polystichum munitum', '(Kaulf.) C.Presl', 'ok', 'fern', 11],
  ['0048207', 'Trillium ovatum', 'Pursh', 'ok', 'trillium', 12],
  ['0048190', 'Carex sp.', 'genus only', 'need', 'sedge', 13],
  ['0048162', 'Oxalis oregana', 'Nutt.', 'ok', 'oxalis', 14],
  ['0048155', 'Acer circinatum', 'Pursh', 'ok', 'maple', 15],
  ['0048121', 'Rubus spectabilis', 'Pursh', 'prov', 'rubus', 16],
  ['0047921', 'Gaultheria shallon', 'Pursh', 'ok', 'shrub', 4, { kind: 'urn' }],
  ['0047902', 'Claytonia sibirica', 'L.', 'ok', 'rosette', 18],
  ['0047881', 'Cornus nuttallii', 'Audubon ex Torr. &amp; A.Gray', 'ok', 'shrub', 19, { kind: 'bracts' }],
  ['0047844', 'Aquilegia formosa', 'Fisch. ex DC.', 'ok', 'columbine', 20],
  ['0047830', 'Castilleja miniata', 'Douglas ex Hook.', 'prov', 'spike', 21],
  ['0047766', 'Erythronium oregonum', 'Applegate', 'fail', 'lily', 22],
  ['0047702', 'Vaccinium ovatum', 'Pursh', 'ok', 'shrub', 23, { kind: 'bell' }],
  ['0047655', 'Calypso bulbosa', '(L.) Oakes', 'ok', 'orchid', 24],
  ['0047610', 'Lysichiton americanus', 'Hult&eacute;n &amp; H.St.John', 'ok', 'spathe', 25],
];
const SEL = '0047921';
const symbols = S.filter((s) => s[3] !== 'fail' || true).map((s) => plate(s[0], s[4], s[5], s[6] || {})).join('\n');

const sheet = (id, cls = 'sheet', label = '') => `<svg class="${cls}" viewBox="0 0 224 320" role="img" aria-label="${label}"><use href="#p-${id}"/></svg>`;
const status = (st) => ({
  ok: `<span class="st">${ic('check-circle')}Confirmed</span>`,
  prov: `<span class="st st-prov">${ic('circle-dashed')}Provisional</span>`,
  need: `<span class="st st-need">${ic('warning')}Needs determination</span>`,
  fail: `<span class="st">${ic('check-circle')}Confirmed</span>`,
}[st]);

const tile = ([id, bi, au, st, , , ]) => {
  const sel = id === SEL;
  const plateHtml = st === 'fail'
    ? `<span class="sheet-box fail" role="group" aria-label="Scan of ${id} did not load">${ic('image-broken', 'big')}<span class="fail-t">Scan did not load</span><button class="btn sm" type="button">${ic('arrow-clockwise')}Retry</button></span>`
    : `<span class="sheet-box${st === 'need' ? ' need' : ''}">${sheet(id, 'sheet', `Sheet ${id}, ${bi.replace('&amp;', '&')}`)}${sel ? `<span class="pick" aria-hidden="true">${ic('check')}</span>` : ''}</span>`;
  return `<li><a class="tile${sel ? ' sel' : ''}" href="#"${sel ? ' aria-current="true"' : ''}>${plateHtml}<span class="cap"><i class="bi">${bi}</i><span class="acc">ARU ${id}</span>${status(st)}</span></a></li>`;
};

const queue = [
  ['0048190', 'Carex sp.', 'Genus only, 41 days', 'Name it', true],
  ['0048121', 'Rubus spectabilis', 'Provisional, 12 days', 'Review', false],
];
const qcard = ([id, bi, note, act, need]) => `<li class="q${need ? ' need' : ''}"><span class="mini">${sheet(id, 'sheet', '')}</span><span class="qt"><i class="bi">${bi}</i><span class="acc">ARU ${id}</span><span class="qn">${need ? ic('warning') : ic('circle-dashed')}${note}</span></span><button class="btn sm" type="button">${act}</button></li>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Voucher · Light table · Alder Ridge University Herbarium</title>
<style>
@font-face{font-family:"Archivo";src:url("assets/fonts/archivo-var.woff2") format("woff2");font-weight:100 900;font-stretch:62% 125%;font-style:normal;font-display:block}
@font-face{font-family:"Libre Caslon Text";src:url("assets/fonts/caslon-400.woff2") format("woff2");font-weight:400;font-style:normal;font-display:block}
@font-face{font-family:"Libre Caslon Text";src:url("assets/fonts/caslon-400-italic.woff2") format("woff2");font-weight:400;font-style:italic;font-display:block}
@font-face{font-family:"IBM Plex Mono";src:url("assets/fonts/plexmono-400.woff2") format("woff2");font-weight:400;font-style:normal;font-display:block}
@font-face{font-family:"IBM Plex Mono";src:url("assets/fonts/plexmono-500.woff2") format("woff2");font-weight:500;font-style:normal;font-display:block}

:root{
  /* light-table housing: cool powder-coated steel, tone steps not shadows */
  --table:#0E1215; --bar:#151A1F; --panel:#1A2127; --raised:#222A32; --raised-2:#2A343D;
  --line:#333D47; --line-ctl:#6B7783; --line-soft:#26303A;
  /* ink */
  --text:#E7EAED; --muted:#A3AEB9;
  /* cyanotype: Prussian blue on dark, light enough to read */
  --cyan:#8DB4E2; --cyan-ink:#0C1B2E; --cyan-deep:#16314D; --cyan-line:#3E6694;
  /* madder lake: the annotation red of the determination slip */
  --madder:#F2A0AB; --madder-bg:#2E1A1F; --madder-line:#C4596B;
  --focus:#B7D2F2;
  --paper:#ECE4CE;
  --f-ui:"Archivo",system-ui,sans-serif; --f-tax:"Libre Caslon Text",Georgia,serif; --f-id:"IBM Plex Mono",ui-monospace,monospace;
  --s1:4px; --s2:8px; --s3:12px; --s4:16px; --s6:24px; --s8:32px;
}
*{box-sizing:border-box}
html,body{margin:0;height:100%;background:var(--table);color:var(--text);font:400 14px/20px var(--f-ui);font-stretch:100%;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}
button,input{font:inherit;color:inherit}
a{color:inherit;text-decoration:none}
ul{list-style:none;margin:0;padding:0}
h1,h2,p,dl,dd{margin:0}
.ic{width:16px;height:16px;fill:currentColor;flex:none}
.ic.big{width:24px;height:24px}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.bi{font:italic 400 14px/20px var(--f-tax)}
.acc{font:400 13px/18px var(--f-id);color:var(--muted);letter-spacing:0}
kbd{font:500 12px/16px var(--f-id);color:var(--muted);background:var(--table);border:1px solid var(--line-ctl);border-radius:4px;padding:0 4px;margin-left:var(--s2)}
:focus-visible{outline:2px solid var(--focus);outline-offset:2px}

/* ---------- buttons ---------- */
.btn{display:inline-flex;align-items:center;gap:var(--s2);height:32px;padding:4px 12px;border:1px solid var(--line-ctl);border-radius:4px;background:var(--raised);color:var(--text);font-weight:500;cursor:pointer;white-space:nowrap;transition:background-color 90ms}
.btn:hover{background:var(--raised-2)}
.btn.sm{height:28px;padding:4px 8px}
.btn.primary{background:var(--cyan);border-color:var(--cyan);color:var(--cyan-ink);font-weight:600}
.btn.primary:hover{background:#A6C5EA}
.btn.primary kbd{background:transparent;color:var(--cyan-ink);border-color:var(--cyan-ink)}
.btn.ghost{background:transparent;border-color:var(--cyan-line);color:var(--cyan)}
.btn.ghost:hover{background:var(--cyan-deep)}
.btn.ghost kbd{color:var(--cyan);border-color:var(--cyan-line);background:transparent}
.btn.quiet{background:transparent;border-color:transparent;color:var(--muted)}
.btn.quiet:hover{background:var(--raised);color:var(--text)}
.ibtn{padding:4px 8px;display:inline-grid;place-items:center;width:32px;height:32px;border:1px solid transparent;border-radius:4px;background:transparent;color:var(--muted);cursor:pointer;transition:background-color 90ms}
.ibtn:hover{background:var(--raised);color:var(--text)}
.ibtn.bd{border-color:var(--line-ctl);color:var(--text)}

/* ---------- shell ---------- */
.app{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:48px minmax(0,1fr);height:100vh;min-height:0}
.top{min-width:0;display:flex;align-items:center;gap:var(--s6);padding:0 var(--s4);background:var(--bar)}
.brand{display:flex;align-items:baseline;gap:var(--s3);white-space:nowrap}
.brand b{font:600 14px/20px var(--f-ui);font-stretch:112%;letter-spacing:.14em}
.brand span{color:var(--muted);font-size:13px}
.tabs{display:flex;align-items:center;gap:var(--s1);min-width:0}
.tab{display:inline-flex;align-items:center;gap:var(--s2);height:32px;padding:4px 12px;border:1px solid transparent;border-radius:4px;color:var(--muted);font-weight:500;white-space:nowrap;transition:background-color 90ms}
.tab:hover{background:var(--raised);color:var(--text)}
.tab[aria-current="page"]{background:var(--raised-2);border-color:var(--line-ctl);color:var(--text)}
.tab .n{font:400 13px/18px var(--f-id);color:var(--muted)}
.tab[aria-current="page"] .n{color:var(--text)}
.tab .flag{font:500 13px/18px var(--f-id);padding:0 8px;border:1px solid var(--madder-line);border-radius:4px;background:var(--madder-bg);color:var(--madder)}
.who{margin-left:auto;display:flex;align-items:center;gap:var(--s4);white-space:nowrap;color:var(--muted);font-size:13px}
.who b{color:var(--text);font-weight:500;font-size:14px}

.work{display:grid;grid-template-columns:minmax(0,1fr) 400px;min-height:0}
.stage{display:grid;grid-template-rows:auto auto auto minmax(0,1fr) auto;min-height:0;min-width:0;background:var(--table)}

.head{display:flex;align-items:center;gap:var(--s4);padding:var(--s3) var(--s4) var(--s2)}
.head h1{font:400 22px/28px var(--f-tax)}
.head .count{color:var(--muted);font-size:13px}
.head .count b{color:var(--text);font-weight:500}
.head .btn.primary{margin-left:auto}

.tools{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s2);padding:var(--s1) var(--s4) var(--s2)}
.search{position:relative;flex:0 1 288px;min-width:0}
.search input{width:100%;height:32px;padding:4px 32px 4px 32px;border:1px solid var(--line-ctl);border-radius:4px;background:var(--bar);color:var(--text)}
.search input::placeholder{color:var(--muted);opacity:1}
.search .ic{position:absolute;left:8px;top:8px;color:var(--muted)}
.search kbd{position:absolute;right:8px;top:7px;margin:0}
.tools .sp{flex:1 1 0}
.seg{display:inline-flex;gap:var(--s1)}
.seg button{padding:4px 8px;width:32px;height:32px;border:1px solid var(--line-ctl);border-radius:4px;background:var(--bar);color:var(--muted);font-weight:500;cursor:pointer;transition:background-color 90ms}
.seg button:hover{background:var(--raised);color:var(--text)}
.seg button[aria-pressed="true"]{background:var(--cyan-deep);color:var(--cyan);box-shadow:inset 0 0 0 1px var(--cyan-line)}
.lab{color:var(--muted);font-size:13px}

.chips{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s2);padding:var(--s1) var(--s4) var(--s3)}
.chip{display:inline-flex;align-items:center;gap:var(--s1);height:28px;padding:4px 8px;border:1px solid var(--line-ctl);border-radius:4px;background:var(--bar);font-size:13px}
.chip b{font-weight:500}
.chip button{margin-right:-4px;padding:4px;display:grid;place-items:center;width:24px;height:24px;border:0;border-radius:4px;background:transparent;color:var(--muted);cursor:pointer}
.chip button:hover{background:var(--raised);color:var(--text)}
.link{border:0;background:none;padding:4px 8px;color:var(--cyan);font-weight:500;text-decoration:underline;text-underline-offset:3px;cursor:pointer}

/* ---------- gallery: the light table ---------- */
.gallery{min-height:0;overflow:auto;padding:var(--s2) var(--s4) var(--s4);background:var(--table)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(152px,1fr));gap:var(--s4) var(--s2)}
.tile{display:flex;flex-direction:column;gap:var(--s2);padding:var(--s1);border-radius:4px;transition:background-color 90ms}
.tile:hover{background:var(--bar)}
.tile.sel{background:var(--cyan-deep);outline:2px solid var(--cyan)}
.sheet-box{position:relative;display:block;aspect-ratio:224/320;background:var(--paper)}
.sheet-box.need{outline:2px solid var(--madder);outline-offset:2px}
.sheet{display:block;width:100%;height:100%}
.pick{position:absolute;left:var(--s2);top:var(--s2);display:grid;place-items:center;width:24px;height:24px;border-radius:12px;background:var(--cyan);color:var(--cyan-ink)}
.cap{display:flex;flex-direction:column;min-height:58px}
.cap .bi{min-height:20px}
.st{display:inline-flex;align-items:center;gap:var(--s1);font-size:13px;line-height:18px;color:var(--muted);position:relative}
.cap .acc,.cap .st{display:flex}
.cap{position:relative}
.cap .acc{display:block}
.st-prov{color:var(--text)}
.st-need{color:var(--madder);font-weight:500}
.sheet-box.fail{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s2);padding:var(--s2);background:var(--bar);border:1px dashed var(--line-ctl);color:var(--muted);text-align:center}
.fail-t{font-size:13px;line-height:18px}

/* ---------- determinations tray ---------- */
.tray{display:grid;grid-template-columns:152px minmax(0,1fr);gap:var(--s4);align-items:center;padding:var(--s3) var(--s4);background:var(--bar)}
.tray h2{font:600 14px/20px var(--f-ui)}
.tray .sub{display:block;color:var(--muted);font-size:13px;line-height:18px;margin-top:var(--s1)}
.tray .all{margin-top:var(--s2);padding-left:0}
.qs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s3)}
.q{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:var(--s3);align-items:center;padding:var(--s3);border:1px solid var(--line-ctl);border-radius:4px;background:var(--panel)}
.q.need{border-color:var(--madder-line);background:var(--madder-bg)}
.q .mini{display:block;width:40px;aspect-ratio:224/320;background:var(--paper)}
.qt{display:flex;flex-direction:column;min-width:0}
.qt .bi{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.qn{display:flex;align-items:center;gap:var(--s1);color:var(--muted);font-size:13px;line-height:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.q.need .qn{color:var(--madder)}

/* ---------- inspector ---------- */
.inspector{display:flex;flex-direction:column;min-height:0;min-width:0;background:var(--panel)}
.i-head{display:flex;align-items:center;gap:var(--s1);padding:var(--s1) var(--s4);background:var(--bar)}
.i-head h2{font:500 14px/20px var(--f-id);margin-right:auto}
.i-body{flex:1;min-height:0;overflow:auto;padding:var(--s3) var(--s4) var(--s4);display:flex;flex-direction:column;gap:var(--s6)}
.i-top{display:grid;grid-template-columns:136px minmax(0,1fr);gap:var(--s4);align-items:start}
.i-sheet{position:relative;display:block;aspect-ratio:224/320;background:var(--paper)}
.zoom{position:absolute;right:var(--s2);bottom:var(--s2);background:var(--bar);border-color:var(--line-ctl);color:var(--text)}
.zoom:hover{background:var(--raised-2)}
.i-id{display:flex;flex-direction:column;gap:var(--s3);min-width:0}
.i-id .name{font:italic 400 22px/26px var(--f-tax)}
.i-id .au{color:var(--muted);font-size:14px}
.i-id .fam{color:var(--muted);font-size:13px;line-height:18px}
.i-id .fam b{color:var(--text);font-weight:500;font-size:14px}
.state{display:flex;flex-direction:column;gap:var(--s1);font-size:13px;line-height:18px;color:var(--muted)}
.state li{display:flex;align-items:center;gap:var(--s2)}
.state .ok{color:var(--text)}
.sec h2{font:600 14px/20px var(--f-ui);margin-bottom:var(--s2);display:flex;align-items:baseline;gap:var(--s2)}
.sec h2 span{font-weight:400;font-size:13px;color:var(--muted)}
.slips{display:flex;flex-direction:column;gap:var(--s2)}
.slip{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:var(--s1) var(--s3);padding:var(--s2) var(--s3);border:1px solid var(--line-ctl);border-radius:4px;background:var(--bar)}
.slip.cur{border-color:var(--cyan-line);background:var(--cyan-deep)}
.slip .bi{font-size:15px}
.slip .au{font:400 13px/20px var(--f-ui);color:var(--muted);margin-left:var(--s1);font-style:normal}
.slip .tg{display:inline-flex;align-items:center;gap:var(--s1);font-size:13px;line-height:20px;color:var(--text);white-space:nowrap}
.slip.old .bi{color:var(--muted);text-decoration:line-through;text-decoration-thickness:1px}
.slip .by{grid-column:1/-1;color:var(--muted);font-size:13px;line-height:18px}
.kv{display:grid;grid-template-columns:80px minmax(0,1fr);gap:var(--s2) var(--s3);font-size:14px}
.kv dt{color:var(--muted);font-size:13px;line-height:20px}
.kv dd{min-width:0}
.store{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:var(--s4);align-items:center}
.store p{color:var(--muted);font-size:13px;line-height:18px;margin-top:var(--s1)}
.store p b{color:var(--text);font-weight:500;font-size:14px}
.case{display:grid;grid-template-columns:repeat(6,28px);gap:var(--s1)}
.case span{display:grid;place-items:center;height:24px;border:1px solid var(--line-ctl);border-radius:2px;font:400 12px/16px var(--f-id);color:var(--muted)}
.case span.on{background:var(--cyan);border-color:var(--cyan);color:var(--cyan-ink);font-weight:500}
.i-foot{display:flex;align-items:center;gap:var(--s2);padding:var(--s2) var(--s4);background:var(--bar)}
.i-foot .sp{flex:1}

/* ---------- 1100 and below ---------- */
@media (max-width:1100px){
  .work{grid-template-columns:minmax(0,1fr) 360px}
  .brand span{display:none}
  .who .role{display:none}
  .i-top{grid-template-columns:136px minmax(0,1fr)}
  .i-foot kbd{display:none}
  .tabs{overflow-x:auto}
  .tab .ic{display:none}
  .tray{grid-template-columns:minmax(0,1fr)}
  .tray-head{display:flex;align-items:baseline;gap:var(--s3);flex-wrap:wrap}
  .tray .sub{margin:0}
  .tray .all{margin:0}
  .lab{display:none}
  .btn .hide-s{display:none}
}
/* ---------- phones: one column, sheet panel follows the plates ---------- */
@media (max-width:760px){
  html,body{height:auto}
  .app{display:block;height:auto}
  .top{flex-wrap:wrap;gap:var(--s2) var(--s4);padding:var(--s2) var(--s4)}
  .who{margin-left:auto}
  .who .role,.who .kb{display:none}
  .tabs{order:3;flex:1 0 100%;overflow-x:auto;padding-bottom:var(--s1)}
  .tab .ic{display:inline-block}
  .work{display:block}
  .stage{display:block}
  .head{flex-wrap:wrap}
  .head .btn.primary{margin-left:0}
  .gallery{overflow:visible}
  .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tray{display:block}
  .qs{grid-template-columns:minmax(0,1fr);margin-top:var(--s3)}
  .inspector{margin-top:var(--s4)}
  .i-body{overflow:visible}
  .i-top{grid-template-columns:136px minmax(0,1fr)}
  .i-foot kbd{display:inline}
  .search{flex:1 1 100%}
  .tools .seg,.tools .sortbtn{flex:none}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
${defs}
${symbols}
${icons}
</defs></svg>
<div class="app">
  <header class="top">
    <div class="brand"><b>VOUCHER</b><span>Alder Ridge University Herbarium</span></div>
    <nav class="tabs" aria-label="Voucher sections">
      <a class="tab" href="#" aria-current="page">${ic('squares-four')}Light table<span class="n">48,213</span></a>
      <a class="tab" href="#">${ic('seal-question')}Determinations<span class="flag" aria-label="38 waiting">38</span></a>
      <a class="tab" href="#">${ic('frame-corners')}Awaiting mounting<span class="n">96</span></a>
      <a class="tab" href="#">${ic('handshake')}Loans<span class="n">3 out</span></a>
      <a class="tab" href="#">${ic('archive')}Cabinets</a>
    </nav>
    <div class="who"><span><b>A. Pellam</b> <span class="role">Curator, vascular plants</span></span><button class="ibtn kb" type="button" aria-label="Keyboard shortcuts">${ic('keyboard')}</button></div>
  </header>
  <div class="work">
    <main class="stage">
      <div class="head">
        <h1>Light table</h1>
        <span class="count"><b>612</b> of 48,213 sheets match</span>
        <button class="btn primary" type="button">${ic('plus')}Accession specimen<kbd>N</kbd></button>
      </div>
      <div class="tools" role="search">
        <div class="search"><label class="vh" for="q">Search sheets</label>${ic('magnifying-glass')}<input id="q" type="search" placeholder="Accession, taxon, collector" autocomplete="off"><kbd>/</kbd></div>
        <button class="btn" type="button">Status${ic('caret-down')}</button>
        <button class="btn" type="button">Family${ic('caret-down')}</button>
        <button class="btn" type="button">Collector${ic('caret-down')}</button>
        <span class="sp"></span>
        <button class="btn quiet sortbtn" type="button">${ic('sort-descending')}Newest accession${ic('caret-down')}</button>
        <span class="lab" id="sz">Plate size</span>
        <span class="seg" role="group" aria-labelledby="sz"><button type="button" aria-pressed="false" aria-label="Small plates">S</button><button type="button" aria-pressed="true" aria-label="Medium plates">M</button><button type="button" aria-pressed="false" aria-label="Large plates">L</button></span>
      </div>
      <div class="chips" role="group" aria-label="Active filters">
        <span class="chip">Region: <b>Oregon Coast Range</b><button type="button" aria-label="Remove filter Region: Oregon Coast Range">${ic('x')}</button></span>
        <span class="chip">Collected: <b>1950 to 2024</b><button type="button" aria-label="Remove filter Collected: 1950 to 2024">${ic('x')}</button></span>
        <button class="link" type="button">Clear all filters</button>
      </div>
      <section class="gallery" aria-label="Specimen sheets">
        <ul class="grid">
${S.map(tile).join('\n')}
        </ul>
      </section>
      <section class="tray" aria-label="Determinations queue">
        <div class="tray-head"><h2>Determinations queue</h2><span class="sub">38 waiting, oldest 41 days</span><button class="link all" type="button">Open the queue</button></div>
        <ul class="qs">${queue.map(qcard).join('')}</ul>
      </section>
    </main>
    <aside class="inspector" aria-label="Selected sheet">
      <div class="i-head">
        <h2>ARU 0047921</h2>
        <button class="ibtn" type="button" aria-label="Previous sheet">${ic('caret-left')}</button>
        <button class="ibtn" type="button" aria-label="Next sheet">${ic('caret-right')}</button>
        <button class="ibtn" type="button" aria-label="Close panel">${ic('x')}</button>
      </div>
      <div class="i-body">
        <div class="i-top">
          <span class="i-sheet">${sheet('0047921', 'sheet', 'Sheet ARU 0047921: a pressed Gaultheria shallon branch with white urn-shaped flowers, mounted with paper straps, a typed label, a centimetre rule and a carmine accession stamp')}<button class="ibtn zoom" type="button" aria-label="Zoom sheet (Z)">${ic('magnifying-glass-plus')}</button></span>
          <div class="i-id">
            <div><p class="name">Gaultheria shallon</p><p class="au">Pursh</p></div>
            <p class="fam">Family <b>Ericaceae</b></p>
            <ul class="state">
              <li class="ok">${ic('check-circle')}Confirmed 2024</li>
              <li>${ic('frame-corners')}Mounted, one sheet</li>
              <li>${ic('image')}Imaged 2021, 600 dpi</li>
              <li>${ic('archive')}In cabinet, not on loan</li>
            </ul>
          </div>
        </div>
        <section class="sec"><h2>Determination history <span>3 names</span></h2>
          <ul class="slips">
            <li class="slip cur"><span><i class="bi">Gaultheria shallon</i><span class="au">Pursh</span></span><span class="tg">${ic('check-circle')}Current</span><span class="by">12 Mar 2024, A. Pellam, checked against the protologue</span></li>
            <li class="slip old"><span><i class="bi">Gaultheria ovatifolia</i><span class="au">A.Gray</span></span><span class="tg">Superseded</span><span class="by">3 Aug 1984, G. Fennimore, leaves too large</span></li>
            <li class="slip old"><span><i class="bi">Gaultheria sp.</i></span><span class="tg">Field label</span><span class="by">9 Jun 1971, H. Marrable</span></li>
          </ul>
        </section>
        <section class="sec"><h2>Collection data</h2>
          <dl class="kv"><dt>Collector</dt><dd>H. Marrable 2184</dd><dt>Collected</dt><dd>9 Jun 1971</dd><dt>Locality</dt><dd>Cape Perpetua, Lincoln Co., Oregon, 120 m</dd><dt>Habitat</dt><dd>Spruce-hemlock forest understory</dd></dl>
        </section>
        <section class="sec"><h2>Storage</h2>
          <div class="store"><div><p><b>Cabinet C14, case 3, pigeonhole 07</b></p><p>Ericaceae, genus folder Gaultheria</p></div>
          <div class="case" role="img" aria-label="Case 3, pigeonhole 07 of 12 highlighted"><span>01</span><span>02</span><span>03</span><span>04</span><span>05</span><span>06</span><span class="on">07</span><span>08</span><span>09</span><span>10</span><span>11</span><span>12</span></div></div>
        </section>
      </div>
      <div class="i-foot">
        <button class="btn ghost" type="button">Add determination<kbd>D</kbd></button>
        <button class="btn" type="button">Mark for loan<kbd>L</kbd></button>
        <span class="sp"></span>
        <button class="ibtn bd" type="button" aria-label="Print label">${ic('printer')}</button>
      </div>
    </aside>
  </div>
</div>
<script>
// Progressive enhancement only: the render does not depend on this.
document.addEventListener('keydown',function(e){if(e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();document.getElementById('q').focus();}});
</script>
</body>
</html>
`;
writeFileSync(join(root, 'index.html'), html);
console.log('index.html', html.length);
