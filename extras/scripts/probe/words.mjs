// design-engine · probe · words
// Text on a picture has no one color behind it. People read letter by letter, so each word is judged by what lies right
// next to its letters (WCAG technique G18). Three pictures: twice without the text, because a ground that moves is not
// measured, once with all letters in one loud color, so that a letter nobody can see today is found too. Where the
// pictures differ, there are letters. A word is as good as its worst letter. In the
// page: hide, aim, show, no more. The rest runs here on the screenshots.
import { decodePng } from './png.mjs';
import { largeText, luminance, rgba } from './lib.mjs';

// Runs in the page. Makes all text invisible and leaves everything else, shadows too, as it is. Returns the ids that can't
// be judged this way, each with the reason. A constructed sheet, because a strict content security policy may refuse a <style>.
export function hideTextInPage(ids) {
  const probe = globalThis[Symbol.for('design-engine.probe')];
  const out = {};
  for (const id of ids) {
    const el = probe.els[id];
    if (!el || !el.isConnected) { out[id] = 'it left the page'; continue; }
    const own = getComputedStyle(el);
    if (own.webkitTextFillColor !== own.color) out[id] = 'its letters are not painted in its text color';
    for (let e = el; e && !out[id]; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (/text/.test(cs.webkitBackgroundClip || cs.backgroundClip || '')) out[id] = 'its letters are painted with a picture';
      else if (+cs.opacity < 1 || cs.filter !== 'none' || cs.mixBlendMode !== 'normal') out[id] = 'it is blended with what is behind it';
    }
  }
  const still = new CSSStyleSheet(), gone = new CSSStyleSheet();
  still.replaceSync('*, *::before, *::after { transition: none !important }');
  gone.replaceSync('*, *::before, *::after { -webkit-text-fill-color: transparent !important; text-decoration-color: transparent !important }');
  probe.hidden = { still, gone };
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, still];
  void getComputedStyle(document.body).transitionProperty;
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, gone];
  for (const id of ids) if (!out[id] && !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(getComputedStyle(probe.els[id]).webkitTextFillColor)) out[id] = 'its text could not be hidden';
  return out;
}

// Runs in the page. Brings the first of `ids` into view and returns the lines of every one that is whole in view now:
// { lines: { id: [{ x, y, w, h, word }] }, partly, moving: [id] }, one box for each word, two when it breaks over lines.
// The first is always in `lines`, with what of it can be seen;
// `partly`: some of it lies outside the view even so.
export function aimInPage(ids) {
  const { els, sightOf, bring } = globalThis[Symbol.for('design-engine.probe')];
  // its own words; text that sits only in parts of it (a label in a button): all of them
  const rects = (el) => {
    let from = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
    if (!from.length) { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) if (n.textContent.trim()) from.push(n); }
    return from.flatMap((n) => [...n.textContent.matchAll(/\S+/g)].flatMap((m) => {
      const range = document.createRange();
      range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
      return [...range.getClientRects()].filter((r) => r.width > 0).map((r) => ({ left: r.left, top: r.top, right: r.right, bottom: r.bottom, word: m[0] }));
    }));
  };
  const seen = (el) => {
    const v = sightOf(el), all = rects(el);
    const cut = v ? all.map((r) => ({ x: Math.max(r.left, v.left), y: Math.max(r.top, v.top), r: Math.min(r.right, v.right), b: Math.min(r.bottom, v.bottom), word: r.word, whole: r.left >= v.left - 1 && r.top >= v.top - 1 && r.right <= v.right + 1 && r.bottom <= v.bottom + 1 })) : [];
    return { whole: cut.length > 0 && cut.every((c) => c.whole), out: all.some((r) => r.top < -1 || r.bottom > innerHeight + 1 || r.left < -1 || r.right > innerWidth + 1), lines: cut.filter((c) => c.r - c.x > 2 && c.b - c.y > 2).map((c) => ({ x: c.x, y: c.y, w: c.r - c.x, h: c.b - c.y, word: c.word })) };
  };
  if (!els[ids[0]].isConnected) return { lines: { [ids[0]]: [] }, partly: false, moving: [] };
  if (!seen(els[ids[0]]).whole) bring(els[ids[0]]);
  const lines = {};
  let partly = false;
  for (const [i, id] of ids.entries()) {
    if (!els[id].isConnected) continue;
    const s = seen(els[id]);
    if (i === 0) partly = s.out;
    if (i === 0 || s.whole) lines[id] = s.lines;
  }
  // a film, or something that runs an animation and lies under or around the text
  const running = (document.getAnimations ? document.getAnimations() : []).filter((a) => a.playState === 'running').map((a) => a.effect && a.effect.target).filter(Boolean);
  const movers = [...document.querySelectorAll('video'), ...running].map((e) => ({ e, r: e.getBoundingClientRect() }));
  const moving = Object.keys(lines).map(Number).filter((id) => movers.some(({ e, r }) => e.contains(els[id]) || lines[id].some((l) => r.left < l.x + l.w && l.x < r.right && r.top < l.y + l.h && l.y < r.bottom)));
  return { lines, partly, moving };
}

// Runs in the page. Paints the hidden letters in one loud color for a picture, or takes that away again.
export function markLettersInPage(on) {
  const probe = globalThis[Symbol.for('design-engine.probe')], { hidden } = probe;
  if (!hidden.loud) { hidden.loud = new CSSStyleSheet(); hidden.loud.replaceSync('*, *::before, *::after { -webkit-text-fill-color: #ff00ff !important }'); }
  document.adoptedStyleSheets = [...document.adoptedStyleSheets.filter((s) => s !== hidden.loud), ...(on ? [hidden.loud] : [])];
  return true;
}

// Runs in the page. Shows the text again and scrolls everything back. The transitions come back last, or the text would fade in.
export function showTextInPage() {
  const probe = globalThis[Symbol.for('design-engine.probe')];
  if (!probe || !probe.hidden) return true;
  const { still, gone, loud } = probe.hidden;
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== gone && s !== loud);
  void getComputedStyle(document.body).webkitTextFillColor;
  for (const el of probe.els) void getComputedStyle(el).webkitTextFillColor;
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== still);
  probe.putBack();
  delete probe.hidden;
  return !document.adoptedStyleSheets.includes(gone);
}

const MOVED = 0.005; // more pixels than this differ between two pictures: it moves
const INK = 24;      // a channel that differs by more than this, with and without the loud letters: a letter is there
const NEXT = 2;      // px around a letter that count as next to it
const inside = (img, l) => ({ x0: Math.max(0, Math.floor(l.x)), y0: Math.max(0, Math.floor(l.y)), x1: Math.min(img.w, Math.ceil(l.x + l.w)), y1: Math.min(img.h, Math.ceil(l.y + l.h)) });

// How well each word can be told from what lies next to its letters: [{ word, ratio }], or null when no pixel is there.
// `bare`: the picture without the text, `marked`: with loud letters; `boxes`: one for each word; `color` may be see-through: it is
// laid over each pixel. A letter takes about half the height of its line, so a box is cut into pieces of that width: the
// middle value of a piece decides it, the worst piece decides the word. No letter to be seen at all: the whole box counts.
export function readWords(bare, marked, boxes, color) {
  const [r, g, b, a] = color, known = new Map(), out = [];
  const ratio = (p) => {
    const k = (p[0] << 16) | (p[1] << 8) | p[2];
    if (!known.has(k)) { const t = luminance([r, g, b].map((v, i) => v * a + p[i] * (1 - a))), u = luminance(p); known.set(k, (Math.max(t, u) + 0.05) / (Math.min(t, u) + 0.05)); }
    return known.get(k);
  };
  for (const l of boxes) {
    const { x0, y0, x1, y1 } = inside(bare, l), w = x1 - x0, h = y1 - y0;
    if (w < 1 || h < 1 || w * h < 16) continue;
    const near = new Uint8Array(w * h);
    let letters = false;
    if (marked) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = bare.at(x0 + x, y0 + y), q = marked.at(x0 + x, y0 + y);
      if (!p.some((v, i) => Math.abs(v - q[i]) > INK)) continue;
      letters = true;
      for (let v = Math.max(0, y - NEXT); v <= Math.min(h - 1, y + NEXT); v++) for (let u = Math.max(0, x - NEXT); u <= Math.min(w - 1, x + NEXT); u++) near[v * w + u] = 1;
    }
    const pieces = Math.max(1, Math.round(w / Math.max(4, h / 2)));
    let worst = Infinity;
    for (let c = 0; c < pieces; c++) {
      const values = [];
      for (let x = Math.floor((c * w) / pieces); x < Math.floor(((c + 1) * w) / pieces); x++) for (let y = 0; y < h; y++) if (!letters || near[y * w + x]) values.push(ratio(bare.at(x0 + x, y0 + y)));
      if (values.length >= 4) worst = Math.min(worst, values.sort((m, n) => m - n)[values.length >> 1]);
    }
    if (worst < Infinity) out.push({ word: l.word ?? '', ratio: Math.round(worst * 100) / 100 });
  }
  return out.length ? out : null;
}

// do two pictures of the same place differ behind the lines?
export function moved(one, two, lines) {
  let all = 0, off = 0;
  for (const l of lines) { const { x0, y0, x1, y1 } = inside(one, l); for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const p = one.at(x, y), q = two.at(x, y); all++; if (p.some((v, i) => Math.abs(v - q[i]) > 8)) off++; } }
  return all > 0 && off / all > MOVED;
}

// text whose ground the styles can't tell, and whose color they can
export const onPicture = (n) => !n.disabled && !!n.text && (n.interactive || n.ownText !== false) && ['picture', 'gradient', 'layer'].includes(n.ground) && (rgba(n.color) || [0, 0, 0, 0])[3] > 0;

// gives each such node `words`: { ratio, word, under, of, partly }: the worst word, and how many are under what this size
// of text needs; or { why } when it can't be measured
export async function measureWords(page, rec, { views = 12 } = {}) {
  const nodes = new Map(rec.nodes.filter(onPicture).map((n) => [n.id, n]));
  if (!nodes.size) return;
  const no = (id, why) => { nodes.get(id).words = { why }; nodes.delete(id); };
  const shoot = async () => decodePng(await page.screenshot({ caret: 'hide', scale: 'css' }));
  let why = 'too many texts on pictures in one screen';
  try {
    for (const [id, says] of Object.entries(await page.evaluate(hideTextInPage, [...nodes.keys()]))) no(+id, says);
    while (nodes.size && views-- > 0) {
      const ids = [...nodes.keys()];
      const { lines, partly, moving } = await page.evaluate(aimInPage, ids);
      const one = await shoot();
      await page.waitForTimeout(250);
      const two = await shoot();
      await page.evaluate(markLettersInPage, true);
      const marked = await shoot();
      await page.evaluate(markLettersInPage, false);
      for (const [key, list] of Object.entries(lines)) {
        const id = +key;
        if (!one || !two) no(id, 'its picture could not be read');
        else if (!list.length) no(id, 'it could not be brought into view');
        else if (moving.includes(id) || moved(one, two, list)) no(id, 'what is behind it moves');
        else {
          const n = nodes.get(id), found = readWords(one, marked, list, rgba(n.color)), least = largeText(n.font) ? 3 : 4.5;
          if (!found) { no(id, 'it is too small to measure'); continue; }
          const worst = found.reduce((a, b) => (b.ratio < a.ratio ? b : a));
          n.words = { ratio: worst.ratio, word: worst.word.slice(0, 24), under: found.filter((w) => w.ratio < least).length, of: found.length, ...(partly && id === ids[0] ? { partly } : {}) };
          nodes.delete(id);
        }
      }
    }
  } catch (e) { why = `the page did not allow it: ${String(e.message).split('\n')[0].slice(0, 80)}`; } finally {
    for (const id of [...nodes.keys()]) no(id, why);
    // hidden text must never reach a later picture: without a clear yes, this run ends here
    if (!await page.evaluate(showTextInPage).catch(() => false)) throw new Error('the probe could not put the hidden text back');
  }
}
