import { writeFileSync } from 'node:fs';
import { lu, grid, symbols, fill, loupe, histogram, stars5, EXIF, KEYWORDS, starSvg } from './lib.mjs';
const ic = { flag: lu('circle'), x: lu('x'), layers: lu('layers-2') };
// pick = circle icon, reject = x icon (shape, not colour); override flag glyph
ic.flag = lu('circle', 'pk');

const side = `
<aside class="side" aria-label="Shoots">
  <div class="lights"><i></i><i></i><i></i><span class="tog">${lu('panel-left')}</span></div>
  <div class="list">
    <h3>Shoots</h3>
    <div class="src on strong">${lu('folder-open')}<span>Quay wedding</span><span class="n">412</span></div>
    <div class="src">${lu('folder')}<span>Marram dunes</span><span class="n">238</span></div>
    <div class="src">${lu('folder')}<span>Cold store interiors</span><span class="n">164</span></div>
    <div class="src">${lu('folder')}<span>Salt works, aerial</span><span class="n">305</span></div>
    <div class="src">${lu('folder')}<span>Ferry timetable stills</span><span class="n">96</span></div>
    <div class="src">${lu('folder')}<span>Studio tabletop</span><span class="n">72</span></div>
    <div class="src">${lu('folder')}<span>Net loft, details</span><span class="n">118</span></div>
    <div class="src">${lu('folder')}<span>Harbour wall, winter</span><span class="n">187</span></div>
    <h3>In Quay wedding</h3>
    <div class="src on">${lu('images')}<span>All frames</span><span class="n">412</span></div>
    <div class="src">${lu('circle')}<span>Picks</span><span class="n">38</span></div>
    <div class="src">${lu('x')}<span>Rejects</span><span class="n">71</span></div>
    <div class="src">${lu('circle-dashed')}<span>Unrated</span><span class="n">193</span></div>
    <div class="src">${lu('star')}<span>Rated 4 and up</span><span class="n">52</span></div>
    <div class="src">${lu('layers-2')}<span>Bursts</span><span class="n">24</span></div>
    <div class="src">${lu('focus')}<span>Soft at 100%</span><span class="n">17</span></div>
    <h3>Collections</h3>
    <div class="src">${lu('bookmark')}<span>Selects</span><span class="n">38</span></div>
    <div class="src">${lu('bookmark')}<span>Second pass</span><span class="n">14</span></div>
    <div class="src">${lu('bookmark')}<span>Album proof</span><span class="n">12</span></div>
    <h3>Keywords</h3>
    <div class="src">${lu('tag')}<span>harbour</span><span class="n">96</span></div>
    <div class="src">${lu('tag')}<span>blue hour</span><span class="n">41</span></div>
    <div class="src">${lu('tag')}<span>boats</span><span class="n">63</span></div>
    <div class="src">${lu('tag')}<span>walk to reception</span><span class="n">58</span></div>
    <div class="src">${lu('tag')}<span>masts</span><span class="n">34</span></div>
    <div class="src">${lu('tag')}<span>lanterns</span><span class="n">27</span></div>
    <div class="src">${lu('tag')}<span>rain</span><span class="n">19</span></div>
  </div>
  <div class="prog" aria-label="Culling progress">
    <div class="l"><span>Culled</span><b class="nums">219 of 412 · 53%</b></div>
    <div class="bar"><i class="p"></i><i class="r"></i><i class="o"></i></div>
    <div class="key"><span>${lu('circle')}38 picks</span><span>${lu('x')}71 rejects</span></div>
    <div class="l"><span>This session</span><b class="nums">1 h 52 min · 193 left</b></div>
  </div>
</aside>`;

const tb = `
<header class="tb">
  <div class="ttl"><b>Quay wedding</b><span class="nums">412 frames · 38 picks · 71 rejects</span></div>
  <div class="grp"><span class="tbc">${lu('list-filter')}Filter: All${lu('chevron-down', 'cv')}</span><span class="tbc">${lu('arrow-up-down')}Capture time${lu('chevron-down', 'cv')}</span></div>
  <div class="zoom">${lu('layout-grid')}<div class="track"><i></i><b></b></div>${lu('image')}</div>
  <div class="sep"></div>
  <span class="toggle" role="button" aria-pressed="true">${lu('columns-2')}Compare<kbd>C</kbd></span>
  <div class="sp"></div>
  <span class="primary">${lu('square-arrow-out-up-right')}Export Selects<em class="nums">38</em></span>
  <span class="icon" aria-label="Show inspector">${lu('panel-right')}</span>
</header>`;

const sheetbar = `<div class="sheetbar"><span><b>Capture time</b>, 19 Sep 2026 · frames 0131–0164</span><span class="sp"></span><span class="legend"><i><svg class="gp" viewBox="0 0 20 12"><ellipse cx="10" cy="6" rx="8.5" ry="4.5" stroke="#f2cd4b"/></svg>Pick</i><i><svg class="gp" viewBox="0 0 20 12"><path d="M3 2 L17 10 M17 2 L3 10" stroke="#ff7261"/></svg>Reject</i><i>${lu('layers-2')}Burst stack</i></span></div>`;

const panel = (L, id, rate, soft, loupeX, extra) => `
<div class="panel">
  <div class="shot">${fill(id)}<span class="badge ${L === 'B' ? 'b' : ''}">${L}</span><span class="loupe-cap">${lu('zoom-in')}100%</span>${loupe(id, loupeX, 262, 70)}</div>
  <div class="meta"><b class="nums">${id}</b>${stars5(rate)}<span class="verdict ${soft ? 'soft' : 'ok'}">${soft ? lu('circle-dashed') + 'Soft at 100%' : lu('check') + 'Sharp at 100%'}</span><span class="sp"></span><span class="keep">${lu('check')}Keep ${L}<kbd>${L === 'A' ? '[' : ']'}</kbd></span></div>
</div>`;
const stage = `
<section class="stage" aria-label="Compare">
  <div class="stagebar">${lu('columns-2')}<b>Compare</b><span class="nums">0142 and 0143 · burst of 3, 0.4 s apart</span><span class="sp"></span><span class="seg2"><span class="on">2-up</span><span>4-up</span></span><span class="sync"><span class="cb">${lu('check')}</span>Sync zoom</span></div>
  <div class="panels">${panel('A', '0142', 4, false, 168)}${panel('B', '0143', 3, true, 184)}</div>
</section>`;

const insp = `
<aside class="insp" aria-label="Inspector">
  <div><div class="fn nums">0142 · QW_0142.dng</div><div class="fs nums">Frame A in Compare · burst 1 of 3 · 9.6 MB</div></div>
  <div><h4>Rating</h4><div class="starrow">${stars5(4)}<span class="v nums">4 of 5</span></div>
    <div class="seg" role="group" aria-label="Flag"><span class="s on">${lu('circle')}Pick<kbd>P</kbd></span><span class="s">${lu('x')}Reject<kbd>X</kbd></span><span class="s">${lu('rotate-ccw')}Clear<kbd>U</kbd></span></div></div>
  <div><h4>Exposure<span class="hs nums">0 clipped</span></h4>${histogram()}<div class="hr"><span>Shadows 62%</span><span>Mids 31%</span><span>Highlights 7%</span></div></div>
  <div><h4>Capture</h4><dl class="exif">${EXIF.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>
  <div><h4>Burst<span class="hs">3 frames, 0.4 s</span></h4><div class="burst">
    <div class="b on"><span class="l">A</span><b>0142</b><span>Sharp at 100%</span><span class="st nums">${lu('circle')}4</span></div>
    <div class="b"><span class="l">B</span><b>0143</b><span>Soft at 100%</span><span class="st nums">3</span></div>
    <div class="b"><span class="l">–</span><b>0144</b><span>Motion blur</span><span class="st nums">${lu('x')}Reject</span></div></div></div>
  <div><h4>Caption</h4><div class="field">Harbour wall, before the speeches</div></div>
  <div><h4>Keywords</h4><div class="kw">${KEYWORDS.map((k) => `<span>${k}${lu('x')}</span>`).join('')}<span class="add">${lu('plus')}Add</span></div></div>
  <div class="expo"><b>Export Selects</b> sends the 38 picks as 6000 × 4000 JPEG, quality 92, sRGB, to Quay wedding / Selects.</div>
</aside>`;

const hint = `<footer class="hint"><span class="h"><kbd>1</kbd>–<kbd>5</kbd>Rate</span><span class="h"><kbd>P</kbd>Pick</span><span class="h"><kbd>X</kbd>Reject</span><span class="h"><kbd>←</kbd><kbd>→</kbd>Move</span><span class="h"><kbd>C</kbd>Compare</span><span class="h"><kbd>Space</kbd>100% zoom</span><span class="h"><kbd>[</kbd><kbd>]</kbd>Keep A / B</span><span class="sp"></span><span class="nums">Frames 1–32 of 412 · filter: All</span></footer>`;

const R = (k, label, key, o = '') => `<div class="row ${o}">${label}<span class="k">${key}</span></div>`;
const menu = `
<div class="menu" role="menu">
  ${R(0, 'Rate 1–5 Stars', '1–5')}${R(0, 'Clear Rating', '0')}
  <div class="rule"></div>
  ${R(0, 'Pick', 'P')}${R(0, 'Reject', 'X')}${R(0, 'Clear Flag', 'U')}
  <div class="rule"></div>
  ${R(0, 'Next Frame', '→')}${R(0, 'Previous Frame', '←')}${R(0, 'Compare Selected', 'C')}
  ${R(0, 'Zoom to 100%', 'Space')}${R(0, 'Keep A, Reject B', '[')}${R(0, 'Keep B, Reject A', ']')}
</div>`;

const menubar = `
<nav class="menubar" aria-label="Menu bar">
  <span class="mi app">Proofsheet</span><span class="mi">File</span><span class="mi">Edit</span><span class="mi">View</span><span class="mi on">Photo${menu}</span><span class="mi">Window</span><span class="mi">Help</span>
  <span class="sp"></span>
  <span class="sys">${lu('wifi')}${lu('battery-medium')}${lu('search')}<span class="nums">Sat 19 Sep  21:12</span></span>
</nav>`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Proofsheet · macOS</title>
<link rel="stylesheet" href="shared.css"><link rel="stylesheet" href="macos.css"></head><body>
${symbols()}
${menubar}
<div class="win" role="application" aria-label="Proofsheet">
${side}
<div class="main">${tb}<div class="body"><div class="centre">${sheetbar}<div class="sheet">${grid(ic)}</div>${stage}</div>${insp}</div>${hint}</div>
</div></body></html>`;
writeFileSync(new URL('../macos.html', import.meta.url), html);
