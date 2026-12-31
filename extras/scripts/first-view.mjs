// design-engine · first view
// Eight facts about what people see before they scroll (direction/first-view.md, for a page rules/website-tells.md → First view of a
// page, direction/palette.md → Color jobs), for `measure.mjs --first-view`. `inPage` runs in the page and returns boxes; `facts` and `strongColors` are plain functions.
// Facts, never a grade: more color is not better, and no number here has a target. A number is a reason to look.

// lead, idea: the CSS selectors of the deciding value and of the signature, given by whoever knows the brief
export function inPage({ lead, idea }) {
  const px = (v) => parseFloat(v) || 0, clear = (c) => !c || /transparent|rgba\([^)]*,\s*0\)/.test(c);
  const box = (r) => [r.left, r.top, r.width, r.height].map((n) => Math.round(n * 10) / 10);
  const shown = (el) => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && +cs.opacity > 0; };
  const edge = (cs) => ['Top', 'Right', 'Bottom', 'Left'].some((s) => px(cs[`border${s}Width`]) > 0 && !clear(cs[`border${s}Color`]) && cs[`border${s}Style`] !== 'none');
  const name = (el) => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '');
  // the largest words inside an element, in px
  const wordsIn = (el) => Math.max(0, ...[el, ...el.querySelectorAll('*')].filter((x) => shown(x) && [...x.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).map((x) => px(getComputedStyle(x).fontSize)));
  const seen = (sel) => {
    const el = sel ? [...document.querySelectorAll(sel)].find(shown) : null;
    if (!el) return sel ? { selector: sel, found: false } : null;
    // the value may sit in a child
    return { selector: sel, found: true, box: box(el.getBoundingClientRect()), size: Math.max(px(getComputedStyle(el).fontSize), wordsIn(el)) };
  };
  // the page's own headline and section headings, the whole page long; a closed dialog has no size
  const heads = Object.fromEntries(['h1', 'h2'].map((tag) => [tag, Math.max(0, ...[...document.querySelectorAll(tag)].filter((el) => shown(el) && el.getBoundingClientRect().width > 1).map(wordsIn)) || null]));
  // oklch(), lab() and color() become rgb() on the browser's own canvas; one it can't turn stays as it is
  const canvas = (() => { try { return Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true }); } catch { return null; } })();
  const plain = (c) => { if (/^rgba?\(/.test(c) || !canvas) return c; canvas.clearRect(0, 0, 1, 1); canvas.fillStyle = c; canvas.fillRect(0, 0, 1, 1); const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data; return a === 255 ? `rgb(${r}, ${g}, ${b})` : c; };
  const paint = (el) => { const cs = getComputedStyle(el); return cs.backgroundImage !== 'none' ? (/url\(/.test(cs.backgroundImage) ? 'picture' : 'gradient') : clear(cs.backgroundColor) ? null : plain(cs.backgroundColor); };
  // buttons and links with a fill of their own, 32 px high or more; a whole card that is a link is no button
  const buttons = [...document.querySelectorAll('button, a, [role=button], input[type=submit], input[type=button]')].filter((el) => shown(el) && !el.closest('[aria-hidden=true], [inert]')).map((el) => {
    const r = el.getBoundingClientRect(), color = paint(el);
    if (!color || r.height < 32 || r.height > 120) return null;
    let up = el.parentElement, behind = null;
    for (; up && !behind; up = up.parentElement) behind = paint(up);
    return { words: (el.textContent.trim() || el.getAttribute('aria-label') || el.value || '').replace(/\s+/g, ' ').slice(0, 40), box: box(r), color, behind: behind ?? 'rgb(255, 255, 255)' };
  }).filter(Boolean);
  const long = Math.max(document.documentElement?.scrollHeight || 0, document.body?.scrollHeight || 0);
  const texts = [], panels = [], marks = [], bars = [];
  for (const el of document.querySelectorAll('body *')) {
    if (!shown(el) || el.closest('[aria-hidden=true][hidden], script, style, template')) continue;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (cs.position === 'fixed' && r.bottom >= innerHeight - 1 && r.height < innerHeight / 3 && r.width > innerWidth / 2) bars.push(box(r));
    for (const n of el.childNodes) {
      if (n.nodeType !== 3 || !n.textContent.trim()) continue;
      const range = document.createRange(); range.selectNodeContents(n);
      for (const t of range.getClientRects()) if (t.width > 0 && t.height > 0) { marks.push(box(t)); texts.push({ size: px(cs.fontSize), n: n.textContent.trim().length, top: t.top }); break; }
      for (const t of [...range.getClientRects()].slice(1)) marks.push(box(t));
    }
    const filled = !clear(cs.backgroundColor) || cs.backgroundImage !== 'none', drawn = filled || edge(cs);
    if (/^(?:IMG|SVG|CANVAS|VIDEO|INPUT|SELECT|TEXTAREA|BUTTON|PROGRESS|METER)$/i.test(el.tagName) || (drawn && !el.children.length)) marks.push(box(r));
    // the room between the columns of a row belongs to the row
    else if (el.matches('li, tr, [role=row], [role=listitem], [role=option]') && r.height < 120) marks.push(box(r));
    // a panel: a drawn box with content of its own, a tenth of the view or more
    else if (drawn && r.width * r.height >= innerWidth * innerHeight / 10 && r.width > 160 && r.height > 120 && !/^(?:BODY|HTML|MAIN)$/.test(el.tagName) && el.textContent.trim()) panels.push({ el: name(el), box: box(r) });
    // a smaller drawn box, such as a row, owns its room; a page frame does not
    else if (drawn && !/^(?:BODY|HTML|MAIN)$/.test(el.tagName) && r.width * r.height < innerWidth * innerHeight / 10) marks.push(box(r));
  }
  return { view: [innerWidth, innerHeight], lead: seen(lead), idea: seen(idea), heads, buttons, long, texts, panels, marks, bars };
}

// the largest empty rectangle of a box in steps of 8 px: [x, y, w, h]
export function emptiest([bx, by, bw, bh], marks, step = 8) {
  const cols = Math.floor(bw / step), rows = Math.floor(bh / step), heights = new Array(cols).fill(0);
  const near = marks.filter(([x, y, w, h]) => x < bx + bw && x + w > bx && y < by + bh && y + h > by);
  let best = [0, 0, 0, 0];
  for (let r = 0; r < rows; r++) {
    const y = by + r * step, row = near.filter((m) => m[1] < y + step && m[1] + m[3] > y);
    for (let c = 0; c < cols; c++) { const x = bx + c * step; heights[c] = row.some((m) => m[0] < x + step && m[0] + m[2] > x) ? 0 : heights[c] + 1; }
    const stack = [];
    for (let c = 0; c <= cols; c++) {
      const h = c < cols ? heights[c] : 0;
      let from = c;
      while (stack.length && stack.at(-1)[1] >= h) { const [at, tall] = stack.pop(); from = at; if (tall * (c - at) * step * step > best[2] * best[3]) best = [bx + at * step, by + (r - tall + 1) * step, (c - at) * step, tall * step]; }
      stack.push([from, h]);
    }
  }
  return best;
}

const share = (n) => Math.round(n * 1000) / 1000;
const rgb = (c) => { const m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?/.exec(c); return m && (m[4] === undefined || +m[4] > 0.9) ? [+m[1], +m[2], +m[3]] : null; };
const hex = (c) => `#${c.map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}`;
const light = (c) => { const [r, g, b] = c.map((n) => (n / 255 <= 0.04045 ? n / 255 / 12.92 : ((n / 255 + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const vivid = (c) => { const hi = Math.max(...c), d = hi - Math.min(...c); return d > 40 && d / hi > 0.35; };
// a fill that says "press here": a vivid color, or 3:1 against what lies behind it. A pale chip or a gray tool button is quiet.
function strongFill({ color, behind }) {
  if (color === 'gradient') return 'a gradient';
  const own = rgb(color), back = rgb(behind);
  if (!own) return null;
  if (!back) return hex(own); // on a picture or a gradient every fill stands out
  const [a, b] = [light(own), light(back)].sort((x, y) => y - x), ratio = (a + 0.05) / (b + 0.05);
  return ratio >= 3 || (vivid(own) && (ratio > 1.2 || Math.max(...own.map((n, i) => Math.abs(n - back[i]))) > 60)) ? hex(own) : null;
}
export function facts({ view: [wide, high], lead, idea, heads = {}, buttons = [], long = 0, texts, panels, marks, bars }) {
  // normal text: the size most letters of the first view have
  const letters = new Map();
  for (const t of texts) if (t.top < high) letters.set(t.size, (letters.get(t.size) || 0) + t.n);
  const body = [...letters].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  const floor = Math.min(high, ...bars.map((b) => b[1]));
  const place = (x) => x && (x.found ? { selector: x.selector, inView: x.box[1] >= 0 && x.box[1] + x.box[3] <= floor + 1, below: Math.max(0, Math.round(x.box[1] + x.box[3] - floor)) } : { selector: x.selector, found: false });
  // a panel that holds other panels is a frame, not a box somebody left empty
  const holds = (a, b) => a !== b && a.box[0] <= b.box[0] && a.box[1] <= b.box[1] && a.box[0] + a.box[2] >= b.box[0] + b.box[2] && a.box[1] + a.box[3] >= b.box[1] + b.box[3];
  const holes = panels.filter((p) => !panels.some((q) => holds(p, q) && !holds(q, p))).map((p) => { const e = emptiest(p.box, marks); return { panel: p.el, share: share(e[2] * e[3] / (p.box[2] * p.box[3])), size: [e[2], e[3]] }; }).sort((a, b) => b.share - a.share);
  // filled buttons whose middle is in the first view, by color
  const filled = new Map();
  for (const b of buttons) {
    const [x, y] = [b.box[0] + b.box[2] / 2, b.box[1] + b.box[3] / 2], color = x >= 0 && x <= wide && y >= 0 && y <= high ? strongFill(b) : null;
    if (color) filled.set(color, [...(filled.get(color) ?? []), b.words]);
  }
  return {
    headline: { h1: heads.h1 ?? null, h2: heads.h2 ?? null, step: heads.h1 && heads.h2 ? Math.round(heads.h1 / heads.h2 * 100) / 100 : null },
    buttons: [...filled].map(([color, words]) => ({ color, words })),
    screens: long ? Math.round(long / high * 10) / 10 : null,
    lead: lead && (lead.found ? { ...place(lead), px: lead.size, body, times: body ? Math.round(lead.size / body * 100) / 100 : null } : place(lead)),
    idea: place(idea),
    hole: holes[0] ?? null,
  };
}

// strong colors of a picture (probe/png.mjs → decodePng): the share of all points, and one line for each group of hues
export function strongColors(img, step = 2) {
  const found = new Map(); let all = 0, strong = 0;
  for (let y = 0; y < img.h; y += step) for (let x = 0; x < img.w; x += step) {
    const c = img.at(x, y), hi = Math.max(...c), d = hi - Math.min(...c); all++;
    if (d <= 40 || d / hi <= 0.35) continue; // ink and pale steps are quiet
    strong++;
    const [r, g, b] = c, hue = Math.round((hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60);
    const key = Math.round(hue / 30) % 12, at = found.get(key) || { n: 0, colors: new Map() };
    at.n++; const name = hex(c); at.colors.set(name, (at.colors.get(name) || 0) + 1); found.set(key, at);
  }
  // under a thousandth of the view it is the edge of a letter
  const groups = [...found.values()].filter((g) => g.n / all >= 0.001).sort((a, b) => b.n - a.n).map((g) => ({ color: [...g.colors].sort((a, b) => b[1] - a[1])[0][0], share: share(g.n / all) }));
  return { share: share(strong / all), colors: groups };
}

const pct = (n) => `${Math.round(n * 1000) / 10}%`;
export function say(width, f, colors) {
  const where = (x) => (x.found === false ? 'not found' : x.inView ? 'whole in the first view' : `not whole in the first view, ends ${x.below} px below it`);
  const said = (words) => [...new Set(words)].map((w) => { const n = words.filter((x) => x === w).length; return `${w ? `"${w}"` : 'no words'}${n > 1 ? ` (${n} times)` : ''}`; }).join(', ');
  return [`${width} px`,
    f.headline.h1 ? `headline: ${Math.round(f.headline.h1)} px, ${f.headline.h2 ? `largest section heading ${Math.round(f.headline.h2)} px, a step of ${f.headline.step}` : 'no section heading'}` : 'headline: no h1 to see',
    f.buttons.length ? `filled buttons in the first view: ${f.buttons.map((b) => `${b.words.length} in ${b.color}, ${said(b.words)}`).join(' · ')}` : 'filled buttons in the first view: none',
    f.screens ? `length: ${f.screens} screens` : 'length: not measured',
    f.lead ? `deciding value (${f.lead.selector}): ${f.lead.found === false ? 'not found' : `${f.lead.px} px, ${f.lead.times} × normal text of ${f.lead.body} px, ${where(f.lead)}`}` : 'deciding value: not named (--lead <selector>)',
    f.idea ? `special idea (${f.idea.selector}): ${where(f.idea)}` : 'special idea: not named (--idea <selector>)',
    f.hole ? `biggest empty piece: ${pct(f.hole.share)} of ${f.hole.panel}, ${f.hole.size.join(' × ')} px` : 'biggest empty piece: no panel of a tenth of the view',
    colors ? `strong colors: ${pct(colors.share)} of the view${colors.colors.length ? `, ${colors.colors.map((c) => `${c.color} ${pct(c.share)}`).join(' · ')}. What is the job of each?` : ''}` : 'strong colors: the picture could not be read',
  ].join('\n  ');
}
