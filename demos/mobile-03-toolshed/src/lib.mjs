// Shared content + small component helpers for all four renders.
import fs from 'node:fs';
import { SIL } from './sprite.mjs';
const root = new URL('../', import.meta.url).pathname;

const lcache = {}, mcache = {};
export function lu(name, size = 22, sw = 1.75) {
  lcache[name] ??= fs.readFileSync(`${root}assets/icons-lucide/${name}.svg`, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lcache[name]}</svg>`;
}
export function ms(name, size = 24) {
  mcache[name] ??= fs.readFileSync(`${root}assets/icons-material/${name}.svg`, 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return `<svg width="${size}" height="${size}" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true">${mcache[name]}</svg>`;
}

export const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(SIL).map(([k, v]) => `<g id="g-${k}">${v}</g>`).join('')}</defs></svg>`;
export const sil = (k, state, size = 56, extra = '') => `<svg class="sil ${state} ${extra}" style="--s:${size}px" viewBox="-3 -3 70 70" role="img" aria-label="${k} silhouette, ${state === 'on' ? 'on its hook' : 'out on loan'}"><use href="#g-${k}" class="e"/><use href="#g-${k}" class="f"/></svg>`;

export const TOOLS = [
  { k: 'drill', n: 'Cordless drill', st: 'loan', dep: 20, hook: '07' },
  { k: 'tilecutter', n: 'Tile cutter', st: 'back', dep: 30, hook: '12' },
  { k: 'steamer', n: 'Wallpaper steamer', st: 'avail', dep: 15, hook: '14' },
  { k: 'ladder', n: 'Extension ladder', st: 'loan', dep: 25, hook: '02' },
  { k: 'washer', n: 'Pressure washer', st: 'avail', dep: 40, hook: '16' },
  { k: 'sewing', n: 'Sewing machine', st: 'avail', dep: 25, hook: '21' },
  { k: 'level', n: 'Spirit level', st: 'avail', dep: 5, hook: '08' },
  { k: 'hammer', n: 'Claw hammer', st: 'avail', dep: 5, hook: '05' },
  { k: 'saw', n: 'Hand saw', st: 'avail', dep: 5, hook: '06' },
];
export const STATUS_TEXT = { avail: 'Available today', back: 'Back Thursday', loan: 'On loan until 14 Dec', yours: 'Yours, pick up Sat 19 Dec' };
export const LU_ICON = { avail: 'circle-check', back: 'calendar-clock', loan: 'clock', yours: 'ticket' };
export const MS_ICON = { avail: 'check_circle', back: 'event_upcoming', loan: 'schedule', yours: 'confirmation_number' };

// Availability strip, Sat 12 Dec onwards. 2 weeks on phones; 4 weeks plus a week-start column on tablets.
// state per day; a label for every non-free state so nothing depends on colour or hatch alone.
const MONTH = { 12: 'December', 1: 'January' };
export function strip(weeks = 2, pickedState = 'pick') {
  const wd = ['Sa', 'Su', 'Mo', 'Tu', 'We', 'Th', 'Fr'];
  const days = [
    [12, 'out', 'Out'], [13, 'out', 'Out'], [14, 'out', 'Out'], [15, 'free', ''], [16, 'free', ''], [17, 'free', ''], [18, 'free', ''],
    [19, pickedState, 'Pick up'], [20, 'loan', 'Loan'], [21, 'back', 'Back'], [22, 'free', ''], [23, 'free', ''], [24, 'shut', 'Shut'], [25, 'shut', 'Shut'],
    [26, 'shut', 'Shut'], [27, 'shut', 'Shut'], [28, 'free', ''], [29, 'free', ''], [30, 'free', ''], [31, 'free', ''], [1, 'shut', 'Shut'], [2, 'free', ''],
    [3, 'free', ''], [4, 'free', ''], [5, 'out', 'Out'], [6, 'out', 'Out'], [7, 'free', ''], [8, 'free', ''],
  ].slice(0, weeks * 7);
  const mo = (i) => (i < 20 ? 'December' : i < 21 ? 'January' : 'January');
  const cell = ([d, s, l], i) => `<div class="day ${s}" role="img" aria-label="${d} ${i < 20 ? 'December' : 'January'}${l ? ', ' + l : ', free'}"><b>${d}</b><i>${l || '&nbsp;'}</i></div>`;
  const wk = ['12 Dec', '19 Dec', '26 Dec', '2 Jan'];
  let body = '';
  for (let w = 0; w < weeks; w++) body += (weeks > 2 ? `<div class="wl">${wk[w]}</div>` : '') + days.slice(w * 7, w * 7 + 7).map((c, j) => cell(c, w * 7 + j)).join('');
  const last = days[days.length - 1][0];
  return `<div class="strip${weeks > 2 ? ' weeks' : ''}" role="group" aria-label="Availability, 12 December to ${last} ${weeks > 2 ? 'January' : 'December'}">${weeks > 2 ? '<div></div>' : ''}${wd.map(w => `<div class="wd">${w}</div>`).join('')}${body}</div>`;
}
export const hatchSwatch = `<span class="swatch"></span>`;

export const stenc = (t) => `<span class="keytag">${t}</span>`;
// Three hooks on the wall: claw hammer (on), cordless drill (out), spirit level (on). sz is the small silhouette size.
export function hero(cls, sz) {
  return `<div class="hero wall ${cls}">
    <div class="hook">${sil('hammer', 'on', sz)}${stenc('05')}</div>
    <div class="hook">${sil('drill', 'out', sz + 8)}${stenc('07')}</div>
    <div class="hook">${sil('level', 'on', sz)}${stenc('08')}</div>
  </div>`;
}
export function statusIcons() {
  return `<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/></svg><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M1.5 4.2a9.5 9.5 0 0 1 13 0M4 7a6 6 0 0 1 8 0"/><circle cx="8" cy="10" r="1.1" fill="currentColor" stroke="none"/></svg><svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x=".5" y=".5" width="22" height="11" rx="3.2" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="17" height="8" rx="1.8" fill="currentColor"/><rect x="23.5" y="4" width="2" height="4" rx="1" fill="currentColor" opacity=".5"/></svg>`;
}
export const page = (title, css, body, w, h) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=${w}, height=${h}"><title>${title}</title>
<link rel="stylesheet" href="shared.css"><link rel="stylesheet" href="${css}"></head>
<body>${defs}<main class="stage">${body}</main></body></html>`;
