// design-engine · probe · picture
// Does the picture show the screen it should? The best answer is a proof: one thing that only this screen shows, named in
// the spec, and seen in the page. With it no guess is needed. Without it, what is left are signs of another screen: blank,
// a sign-in page, another address, the wrong theme. Such a picture says nothing about the design, so nobody may judge it
// (extras/checks/gate.md → 3. Look). One small function reads facts in the page; every decision is made here, outside it.
import { luminance, rgba } from './lib.mjs';

// Runs in the page. What is there at all, open shadow roots included; a closed one counts as a picture (its inside is unknown).
export function shownInPage({ scope, proof } = {}) {
  const root = (scope && document.querySelector(scope)) || document.body;
  const clear = (c) => !c || c === 'transparent' || /[,/]\s*0\s*\)$/.test(c);
  const all = [root];
  const walk = (from) => { for (const e of from.querySelectorAll('*')) { all.push(e); if (e.shadowRoot) walk(e.shadowRoot); } };
  if (root.shadowRoot) walk(root.shadowRoot);
  walk(root);
  const out = { address: location.href, chars: 0, controls: 0, pictures: 0, boxes: 0, password: false, background: null, frame: null, proof: null };
  for (const e of all) {
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    if (r.width < 1 || r.height < 1 || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
    for (const n of e.childNodes) if (n.nodeType === 3) out.chars += n.textContent.trim().length;
    const box = !clear(cs.backgroundColor) || cs.backgroundImage !== 'none' || (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none') || cs.boxShadow !== 'none';
    if (box && r.width * r.height < innerWidth * innerHeight * 0.9) out.boxes++;
    if (e.matches('button, a[href], input:not([type=hidden]), select, textarea, [role=button], [contenteditable=true]')) out.controls++;
    if (/^(IMG|SVG|CANVAS|VIDEO|IFRAME|OBJECT|EMBED)$/i.test(e.tagName) || (e.tagName.includes('-') && !e.shadowRoot && !e.childNodes.length)) out.pictures++;
    if (e.matches('input[type=password]')) out.password = true;
  }
  // a selector, or `text=` and words as they stand on the screen; it counts when some of it is painted in the first view
  if (proof) {
    const words = /^text=/.test(proof) ? proof.slice(5).trim().toLowerCase() : null;
    const hits = words === null ? all.filter((e) => e.matches(proof)) : all.filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.replace(/\s+/g, ' ').toLowerCase().includes(words)));
    out.proof = { asked: proof, seen: hits.some((e) => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width > 1 && r.height > 1 && cs.visibility !== 'hidden' && +cs.opacity > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }) };
  }
  for (let e = root; e; e = e.parentElement) {
    const cs = getComputedStyle(e);
    if (cs.backgroundImage !== 'none') break;
    if (!clear(cs.backgroundColor)) { out.background = cs.backgroundColor; break; }
  }
  if (root !== document.body) { const r = root.getBoundingClientRect(); out.frame = { x: r.left, y: r.top, w: r.width, h: r.height }; }
  return out;
}

const NEAR = 3; // how far a channel may be off and still be the same color
// the share of the most common color, and of light and dark pixels, inside `frame` or the whole picture; null without a picture
export function pixelStats(img, frame = null) {
  if (!img) return null;
  const x0 = Math.max(0, Math.round(frame ? frame.x : 0)), y0 = Math.max(0, Math.round(frame ? frame.y : 0));
  const x1 = Math.min(img.w, Math.round(frame ? frame.x + frame.w : img.w)), y1 = Math.min(img.h, Math.round(frame ? frame.y + frame.h : img.h));
  const all = (x1 - x0) * (y1 - y0);
  if (x1 <= x0 || y1 <= y0) return null;
  const count = new Map();
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const [r, g, b] = img.at(x, y), k = (r << 16) | (g << 8) | b; count.set(k, (count.get(k) || 0) + 1); }
  const rgb = (k) => [k >> 16, (k >> 8) & 255, k & 255];
  const top = rgb([...count].reduce((a, b) => (b[1] > a[1] ? b : a))[0]);
  let flat = 0, light = 0, dark = 0;
  for (const [k, n] of count) {
    const c = rgb(k), l = luminance(c);
    if (c.every((v, i) => Math.abs(v - top[i]) <= NEAR)) flat += n;
    if (l > 0.4) light += n; else if (l < 0.1) dark += n;
  }
  return { flat: flat / all, light: light / all, dark: dark / all };
}

// 'light' or 'dark' when the theme's name or its colorScheme says so
export const wantedTone = (theme = {}) => [theme.name, theme.colorScheme].map((v) => /dark|night/i.test(v || '') ? 'dark' : /light|day/i.test(v || '') ? 'light' : null).find(Boolean) || null;

// host, path and a hash route; not the protocol, the query, `www.` or an index file
function place(address) {
  try {
    const u = new URL(address);
    return decodeURIComponent(u.host.replace(/^www\./, '') + u.pathname.replace(/\/index\.html?$/, '/').replace(/\/+$/, '')) + (/^#!?\//.test(u.hash) ? u.hash.replace(/\?.*$/, '').replace(/\/+$/, '') : '');
  } catch { return String(address); }
}
const samePlace = (asked, ended) => { const a = place(asked), b = place(ended); return a === b || (!a.includes('#') && a === b.split('#')[0]); };
const short = (address) => { try { const u = new URL(address); return u.pathname + (/^#!?\//.test(u.hash) ? u.hash : ''); } catch { return String(address); } };

const SIGN_IN = /(log|sign)[-_ ]?(in|on|up)\b|regist|password|\bauth/i;
// a line of text at 1280 × 800 already differs in more pixels than this
const FLAT = 0.9999, BARE = 0.997, MOSTLY = 0.6;

// why nobody should judge this run, in plain words, or null. `rec.shown`: shownInPage() + pixelStats() + { asked, wants }.
// `expect` (spec or state): 'proof', 'address', 'password', 'flat', 'empty', 'theme' for a screen that is meant to be so
export function whyBroken(rec, { expect = [], name = '' } = {}) {
  const s = rec.shown;
  if (!s) return null;
  // while it loads, one line or one drawn thing is enough; else the page is bare only when the picture agrees
  const waits = /load|splash|wait|slow/i.test(rec.state || '');
  const bare = waits ? !s.chars && !s.controls && !s.pictures && !s.boxes : s.chars < 20 && !s.controls && !s.pictures && s.boxes < 2;
  // a dark photo on a light page is no wrong theme: the ground color must say the same as the pixels
  const ground = s.background && rgba(s.background), l = ground && luminance(ground);
  const other = s.wants === 'dark' ? 'light' : 'dark';
  // the proof is there: address, password field and bare page can't say otherwise. It is not: nothing else matters
  const proven = s.proof && s.proof.seen;
  const found = [
    ['proof', s.proof && !s.proof.seen, () => `${s.proof.asked} is not in the first view, so this is probably another screen${s.password ? ', one with a password field' : ''}`],
    ['address', !proven && s.asked && s.address && !samePlace(s.asked, s.address), () => `the page asked for was ${short(s.asked)}, it ended on ${short(s.address)}${s.password ? ', a page with a password field' : ''}`],
    ['password', !proven && s.password && !SIGN_IN.test(`${name} ${rec.state || ''} ${s.asked || ''}`), () => 'the page shows a password field nobody asked for: probably a sign-in page'],
    ['flat', s.flat >= FLAT, () => 'the picture is one flat color'],
    ['empty', !proven && bare && (s.flat === undefined || s.flat >= BARE), () => `the page is almost empty (${s.chars} letters, no control, no picture)`],
    ['theme', s.wants && s[other] >= MOSTLY && (!ground || (other === 'light' ? l > 0.4 : l < 0.1)), () => `the ${s.wants} theme was asked for, the page is ${other}`],
  ].find(([kind, is]) => is && !expect.includes(kind));
  return found ? { kind: found[0], text: `${found[2]()} · meant to be so: expect: ['${found[0]}'] in the spec` } : null;
}
