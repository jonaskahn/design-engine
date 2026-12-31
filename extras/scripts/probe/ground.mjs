// design-engine · probe · ground
// Text on a picture has no one color behind it. So look: hide the text, take a picture of what is behind each line, show
// the text again, and judge the weak end, the 5% of those pixels that are closest to the text color. Taken twice: a
// ground that moves is not measured. In the page: hide, aim, show, no more. The rest runs here on the screenshot.
import { decodePng } from './png.mjs';
import { luminance, rgba } from './lib.mjs';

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
// { lines: { id: [{ x, y, w, h }] }, partly, moving: [id] }. The first is always in `lines`, with what of it can be seen;
// `partly`: some of it lies outside the view even so.
export function aimInPage(ids) {
  const { els, sightOf, bring, textRects } = globalThis[Symbol.for('design-engine.probe')];
  // the lines of its own words; text that sits only in parts of it (a label in a button): all of them
  const rects = (el) => {
    const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
    return own.length ? own.flatMap((n) => { const range = document.createRange(); range.selectNodeContents(n); return [...range.getClientRects()].filter((r) => r.width > 0); }) : textRects(el);
  };
  const seen = (el) => {
    const v = sightOf(el), all = rects(el);
    const cut = v ? all.map((r) => ({ x: Math.max(r.left, v.left), y: Math.max(r.top, v.top), r: Math.min(r.right, v.right), b: Math.min(r.bottom, v.bottom), whole: r.left >= v.left - 1 && r.top >= v.top - 1 && r.right <= v.right + 1 && r.bottom <= v.bottom + 1 })) : [];
    return { whole: cut.length > 0 && cut.every((c) => c.whole), out: all.some((r) => r.top < -1 || r.bottom > innerHeight + 1 || r.left < -1 || r.right > innerWidth + 1), lines: cut.filter((c) => c.r - c.x > 2 && c.b - c.y > 2).map((c) => ({ x: c.x, y: c.y, w: c.r - c.x, h: c.b - c.y })) };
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

// Runs in the page. Shows the text again and scrolls everything back. The transitions come back last, or the text would fade in.
export function showTextInPage() {
  const probe = globalThis[Symbol.for('design-engine.probe')];
  if (!probe || !probe.hidden) return true;
  const { still, gone } = probe.hidden;
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== gone);
  void getComputedStyle(document.body).webkitTextFillColor;
  for (const el of probe.els) void getComputedStyle(el).webkitTextFillColor;
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== still);
  probe.putBack();
  delete probe.hidden;
  return !document.adoptedStyleSheets.includes(gone);
}

const WEAK = 0.05;  // the share of the ground that decides
const MOVED = 0.005; // more pixels than this differ between two pictures: it moves
const COLUMNS = 9;
const inside = (img, l) => ({ x0: Math.max(0, Math.floor(l.x)), y0: Math.max(0, Math.floor(l.y)), x1: Math.min(img.w, Math.ceil(l.x + l.w)), y1: Math.min(img.h, Math.ceil(l.y + l.h)) });

// the contrast that 5% of the pixels behind the lines don't reach above, and where most of them are:
// { ratio, line, of, side }, or null when no pixel is there. `color` may be see-through: it is laid over each pixel
export function weakEnd(img, lines, color) {
  const [r, g, b, a] = color;
  const known = new Map(), count = new Map();
  const ratio = (p) => {
    const k = (p[0] << 16) | (p[1] << 8) | p[2];
    if (!known.has(k)) { const t = luminance([r, g, b].map((v, i) => v * a + p[i] * (1 - a))), u = luminance(p); known.set(k, (Math.max(t, u) + 0.05) / (Math.min(t, u) + 0.05)); }
    return known.get(k);
  };
  let all = 0;
  for (const l of lines) { const { x0, y0, x1, y1 } = inside(img, l); for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const v = ratio(img.at(x, y)); count.set(v, (count.get(v) || 0) + 1); all++; } }
  if (all < 16) return null;
  let sum = 0, limit = 0;
  for (const [v, n] of [...count].sort((x, y) => x[0] - y[0])) { sum += n; limit = v; if (sum >= all * WEAK) break; }
  let best = { share: -1 };
  for (const [i, l] of lines.entries()) {
    const { x0, y0, x1, y1 } = inside(img, l), weak = Array(COLUMNS).fill(0), seen = Array(COLUMNS).fill(0);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = Math.min(COLUMNS - 1, Math.floor(((x - x0) / (x1 - x0)) * COLUMNS)); seen[c]++; if (ratio(img.at(x, y)) <= limit) weak[c]++; }
    for (let c = 0; c < COLUMNS; c++) if (seen[c] && weak[c] / seen[c] > best.share) best = { share: weak[c] / seen[c], line: i + 1, side: ['left', 'middle', 'right'][Math.floor(c / (COLUMNS / 3))] };
  }
  return { ratio: Math.round(limit * 100) / 100, line: best.line, of: lines.length, side: best.side };
}

// do two pictures of the same place differ behind the lines?
export function moved(one, two, lines) {
  let all = 0, off = 0;
  for (const l of lines) { const { x0, y0, x1, y1 } = inside(one, l); for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const p = one.at(x, y), q = two.at(x, y); all++; if (p.some((v, i) => Math.abs(v - q[i]) > 8)) off++; } }
  return all > 0 && off / all > MOVED;
}

// text whose ground the styles can't tell, and whose color they can
export const onPicture = (n) => !n.disabled && !!n.text && (n.interactive || n.ownText !== false) && ['picture', 'gradient', 'layer'].includes(n.ground) && (rgba(n.color) || [0, 0, 0, 0])[3] > 0;

// gives each such node `weakest`: { ratio, line, of, side, partly }, or { why } when it can't be measured
export async function measureGround(page, rec, { views = 12 } = {}) {
  const nodes = new Map(rec.nodes.filter(onPicture).map((n) => [n.id, n]));
  if (!nodes.size) return;
  const no = (id, why) => { nodes.get(id).weakest = { why }; nodes.delete(id); };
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
      for (const [key, list] of Object.entries(lines)) {
        const id = +key;
        if (!one || !two) no(id, 'its picture could not be read');
        else if (!list.length) no(id, 'it could not be brought into view');
        else if (moving.includes(id) || moved(one, two, list)) no(id, 'what is behind it moves');
        else {
          const found = weakEnd(one, list, rgba(nodes.get(id).color));
          if (!found) { no(id, 'it is too small to measure'); continue; }
          nodes.get(id).weakest = { ...found, ...(partly && id === ids[0] ? { partly } : {}) };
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
