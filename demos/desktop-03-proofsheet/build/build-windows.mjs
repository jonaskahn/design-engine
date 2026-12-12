import { writeFileSync } from 'node:fs';
import { fl, lu, grid, symbols, fill, loupe, histogram, stars5, EXIF, KEYWORDS } from './lib.mjs';
const ic = { flag: fl('circle', 16), x: fl('dismiss', 16), layers: fl('layer', 20) };
const f16 = (n) => fl(n, 16), f20 = (n) => fl(n, 20);

const caps = `<div class="caps"><span><svg viewBox="0 0 10 10"><path d="M0 5.5h10"/></svg></span><span><svg viewBox="0 0 10 10"><rect x=".5" y=".5" width="9" height="9" rx="1"/></svg></span><span><svg viewBox="0 0 10 10"><path d="M0 0l10 10M10 0L0 10"/></svg></span></div>`;
const title = `<div class="title"><div class="app"><i>${f16('image_multiple')}</i>Proofsheet</div><div class="search">${f16('search')}Search frames, keywords, EXIF<kbd>Ctrl+K</kbd></div>${caps}</div>`;

const cmdbar = `
<div class="cmdbar" role="toolbar" aria-label="Commands">
  <span class="ttl">Quay wedding<span class="nums">412 frames · 38 picks · 71 rejects</span></span>
  <span class="sep"></span>
  <span class="cmd">${f20('filter')}Filter: All${f16('chevron_down').replace('class="ic ', 'class="ic cv ')}</span>
  <span class="cmd">${f20('arrow_sort')}Capture time${f16('chevron_down').replace('class="ic ', 'class="ic cv ')}</span>
  <span class="zoomsl">${f16('grid_dots')}<span class="tr"><i></i><b></b></span>${f16('image')}</span>
  <span class="sep"></span>
  <span class="cmd on" aria-pressed="true">${f20('column_double_compare')}Compare<kbd>C</kbd></span>
  <span class="sp"></span>
  <span class="cmd acc">${f20('arrow_export')}Export Selects<em class="nums">38</em></span>
  <span class="cmd on" aria-label="More, keyboard shortcuts" aria-expanded="true">${f20('more_horizontal')}</span>
</div>`;

const flyout = `
<div class="flyout" role="menu" aria-label="Keyboard shortcuts">
  <div class="hd">Keyboard shortcuts</div>
  <div class="it">${f16('star')}Rate<span class="k">1 – 5</span></div>
  <div class="it">${f16('circle')}Pick<span class="k">P</span></div>
  <div class="it">${f16('dismiss')}Reject<span class="k">X</span></div>
  <div class="it">${f16('arrow_right')}Move between frames<span class="k">← →</span></div>
  <div class="it">${f16('square_multiple')}Compare selected<span class="k">C</span></div>
  <div class="it">${f16('zoom_in')}Zoom to 100%<span class="k">Space</span></div>
  <div class="it">${f16('checkmark')}Keep A, reject B<span class="k">[</span></div>
  <div class="it">${f16('checkmark')}Keep B, reject A<span class="k">]</span></div>
  <div class="rl"></div>
  <div class="it">${f16('arrow_undo')}Undo<span class="k">Ctrl+Z</span></div>
  <div class="it">${f16('arrow_export')}Export Selects<span class="k">Ctrl+E</span></div>
</div>`;

const nav = `
<nav class="nav" aria-label="Shoots">
  <div class="hd">Shoots</div>
  <div class="ni on">${f16('folder_open')}<span>Quay wedding</span><span class="n">412</span></div>
  <div class="ni">${f16('folder')}<span>Marram dunes</span><span class="n">238</span></div>
  <div class="ni">${f16('folder')}<span>Cold store interiors</span><span class="n">164</span></div>
  <div class="ni">${f16('folder')}<span>Salt works, aerial</span><span class="n">305</span></div>
  <div class="ni">${f16('folder')}<span>Ferry timetable stills</span><span class="n">96</span></div>
  <div class="ni">${f16('folder')}<span>Studio tabletop</span><span class="n">72</span></div>
  <div class="ni">${f16('folder')}<span>Net loft, details</span><span class="n">118</span></div>
  <div class="ni">${f16('folder')}<span>Harbour wall, winter</span><span class="n">187</span></div>
  <div class="hd">In Quay wedding</div>
  <div class="ni">${f16('image_multiple')}<span>All frames</span><span class="n">412</span></div>
  <div class="ni">${f16('circle')}<span>Picks</span><span class="n">38</span></div>
  <div class="ni">${f16('dismiss')}<span>Rejects</span><span class="n">71</span></div>
  <div class="ni">${f16('star')}<span>Unrated</span><span class="n">193</span></div>
  <div class="ni">${f16('star')}<span>Rated 4 and up</span><span class="n">52</span></div>
  <div class="ni">${f20('layer')}<span>Bursts</span><span class="n">24</span></div>
  <div class="ni">${f16('zoom_in')}<span>Soft at 100%</span><span class="n">17</span></div>
  <div class="hd">Collections</div>
  <div class="ni">${f16('bookmark')}<span>Selects</span><span class="n">38</span></div>
  <div class="ni">${f16('bookmark')}<span>Second pass</span><span class="n">14</span></div>
  <div class="ni">${f16('bookmark')}<span>Album proof</span><span class="n">12</span></div>
  <div class="hd">Keywords</div>
  <div class="ni">${f16('tag')}<span>harbour</span><span class="n">96</span></div>
  <div class="ni">${f16('tag')}<span>blue hour</span><span class="n">41</span></div>
  <div class="prog"><div class="l"><span>Culled</span><b class="nums">219 of 412 · 53%</b></div><div class="bar"><i class="p"></i><i class="r"></i><i class="o"></i></div><div class="key"><span>${f16('circle')}38 picks</span><span>${f16('dismiss')}71 rejects</span></div><div class="l"><span>This session</span><b class="nums">1 h 52 min · 193 left</b></div></div>
</nav>`;

const sheetbar = `<div class="sheetbar"><span><b>Capture time</b>, 19 Sep 2026 · frames 0131–0164</span><span class="sp"></span><span class="legend"><i><svg class="gp" viewBox="0 0 20 12"><ellipse cx="10" cy="6" rx="8.5" ry="4.5" stroke="#f2cd4b"/></svg>Pick</i><i><svg class="gp" viewBox="0 0 20 12"><path d="M3 2 L17 10 M17 2 L3 10" stroke="#ff7261"/></svg>Reject</i><i>${f20('layer')}Burst stack</i></span></div>`;

const keep = (L) => `<span class="keep">${f16('checkmark')}Keep ${L}<kbd>${L === 'A' ? '[' : ']'}</kbd></span>`;
const panel = (L, id, rate, soft, lx) => `
<div class="panel"><div class="shot">${fill(id)}<span class="badge ${L === 'B' ? 'b' : ''}">${L}</span><span class="loupe-cap">${f16('zoom_in')}100%</span>${loupe(id, lx, 262, 70)}</div>
<div class="meta"><b class="nums">${id}</b>${stars5(rate)}<span class="verdict ${soft ? 'soft' : 'ok'}">${soft ? f16('circle') + 'Soft at 100%' : f16('checkmark') + 'Sharp at 100%'}</span><span class="sp"></span>${keep(L)}</div></div>`;
const stage = `<section class="stage" aria-label="Compare"><div class="stagebar">${f20('column_double_compare')}<b>Compare</b><span class="nums">0142 and 0143 · burst of 3, 0.4 s apart</span><span class="sp"></span><span class="seg2"><span class="on">2-up</span><span>4-up</span></span><span class="sync"><span class="cb">${f16('checkmark')}</span>Sync zoom</span></div><div class="panels">${panel('A', '0142', 4, false, 168)}${panel('B', '0143', 3, true, 184)}</div></section>`;

const insp = `
<aside class="insp" aria-label="Inspector">
  <div><div class="fn nums">0142 · QW_0142.dng</div><div class="fs nums">Frame A in Compare · burst 1 of 3 · 9.6 MB</div></div>
  <div><h4>Rating</h4><div class="starrow">${stars5(4)}<span class="v nums">4 of 5</span></div>
    <div class="seg" role="group" aria-label="Flag"><span class="s on">${f16('circle')}Pick</span><span class="s">${f16('dismiss')}Reject</span><span class="s">${f16('arrow_counterclockwise')}Clear</span></div></div>
  <div><h4>Exposure<span class="hs nums">0 clipped · shadows 62%</span></h4>${histogram()}</div>
  <div><h4>Capture</h4><dl class="exif">${EXIF.filter(([k]) => k !== 'Focal length').map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>
  <div><h4>Burst<span class="hs">3 frames, 0.4 s</span></h4><div class="burst">
    <div class="b on"><span class="l">A</span><b>0142</b><span>Sharp at 100%</span><span class="st nums">${f16('circle')}4</span></div>
    <div class="b"><span class="l">B</span><b>0143</b><span>Soft at 100%</span><span class="st nums">3</span></div>
    <div class="b"><span class="l">–</span><b>0144</b><span>Motion blur</span><span class="st nums">${f16('dismiss')}Reject</span></div></div></div>
  <div><h4>Caption</h4><div class="field">Harbour wall, before the speeches</div></div>
  <div><h4>Keywords</h4><div class="kw">${KEYWORDS.map((k) => `<span>${k}${f16('dismiss')}</span>`).join('')}<span class="add">${f16('add')}Add</span></div></div>
  <div class="info" role="status">${f16('dismiss')}<span>0144 rejected.</span><span class="u">${f16('arrow_undo')}Undo</span></div>
</aside>`;

const hint = `<footer class="hint"><span class="h"><kbd>1</kbd>–<kbd>5</kbd>Rate</span><span class="h"><kbd>P</kbd>Pick</span><span class="h"><kbd>X</kbd>Reject</span><span class="h"><kbd>←</kbd><kbd>→</kbd>Move</span><span class="h"><kbd>C</kbd>Compare</span><span class="h"><kbd>Space</kbd>100% zoom</span><span class="h"><kbd>[</kbd><kbd>]</kbd>Keep A / B</span><span class="sp"></span><span class="nums">Frames 1–32 of 412 · filter: All</span></footer>`;

const taskbar = `<div class="taskbar" aria-hidden="true"><span class="tb-i"></span><span class="tb-i"></span><span class="tb-i act"></span><span class="tb-i"></span><span class="tb-r">21:12<br>19/09/2026</span></div>`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Proofsheet · Windows</title>
<link rel="stylesheet" href="shared.css"><link rel="stylesheet" href="windows.css"></head><body>
${symbols()}
<div class="win" role="application" aria-label="Proofsheet">${title}${cmdbar}<div class="bodyw">${nav}<div class="centre">${sheetbar}<div class="sheet">${grid(ic)}</div>${stage}</div>${insp}</div>${hint}${flyout}</div>
${taskbar}</body></html>`;
writeFileSync(new URL('../windows.html', import.meta.url), html);
