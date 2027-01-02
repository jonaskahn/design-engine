// design-engine · probe · collect
// Runs inside the rendered page (Playwright page.evaluate) and returns one record in the node format of
// README.md: every visible node that is interactive, draws a box, holds its own text, floats, or matches a role
// in the probe spec, with its computed box, padding, colours, font, the edges of what it draws inside (ink), and
// which stylesheet rule won each layout and paint property (the cascade, read from the CSSOM).
// The function is self-contained on purpose: Playwright sends its source to the page.
//
// Use: const rec = await page.evaluate(collectInPage, { roles, scope, platform, units });
// Each node also carries `unit` (the review unit it belongs to, extras/checks/review/component.md → Units) and `stateLabel`
// (the nearest [data-state] a component page wrote, `.sheet-state`; else the nearest one: UI kits write their own).

export function collectInPage(opts = {}) {
  const roles = opts.roles || {};
  const scope = (opts.scope && document.querySelector(opts.scope)) || document.body;
  const px = (v) => (v === 'auto' || v === '' || v == null ? 0 : parseFloat(v) || 0);
  const round = (n) => Math.round(n * 10) / 10;
  const rect = (r) => ({ x: round(r.left), y: round(r.top), w: round(r.width), h: round(r.height) });
  const transparent = (c) => !c || c === 'transparent' || /rgba\([^)]*,\s*0\s*\)$/.test(c) || /\/\s*0\s*\)$/.test(c);

  // ---- cascade: who wins each property, from the CSSOM ----
  const splitTop = (s) => { const out = []; let d = 0, cur = ''; for (const ch of s) { if (ch === '(' || ch === '[') d++; else if (ch === ')' || ch === ']') d--; if (d === 0 && ch === ',') { out.push(cur.trim()); cur = ''; } else cur += ch; } out.push(cur.trim()); return out.filter(Boolean); };
  const spec = (sel) => {
    let a = 0, b = 0, c = 0, s = sel;
    s = s.replace(/:where\((?:[^()]|\([^()]*\))*\)/g, ' ');
    s = s.replace(/:(?:is|not|has)\(((?:[^()]|\([^()]*\))*)\)/g, (_, inner) => { const best = splitTop(inner).map(spec).sort((x, y) => y[0] - x[0] || y[1] - x[1] || y[2] - x[2])[0] || [0, 0, 0]; a += best[0]; b += best[1]; c += best[2]; return ' '; });
    s = s.replace(/\[[^\]]*\]/g, () => { b++; return ' '; });
    s = s.replace(/::[\w-]+(?:\([^)]*\))?/g, () => { c++; return ' '; });
    s = s.replace(/:[\w-]+(?:\([^)]*\))?/g, () => { b++; return ' '; });
    s = s.replace(/#[\w-]+/g, () => { a++; return ' '; });
    s = s.replace(/\.[\w-]+/g, () => { b++; return ' '; });
    for (const t of s.split(/[\s>+~]+/)) if (/^[a-z][\w-]*$/i.test(t)) c++;
    return [a, b, c];
  };
  // a reset or global rule: the rightmost compound names an element or `*` and no class, id or attribute
  const isGlobal = (sel) => { const parts = sel.replace(/:where\((?:[^()]|\([^()]*\))*\)/g, '').split(/[\s>+~]+/).filter(Boolean); const last = (parts[parts.length - 1] || '').replace(/::?[\w-]+(?:\([^)]*\))?/g, ''); return /^([a-z][\w-]*|\*)$/i.test(last); };
  const rules = [];
  let order = 0;
  const walk = (list, layered) => {
    for (const r of list) {
      if (r instanceof CSSStyleRule) rules.push({ r, order: order++, layered });
      else if (typeof CSSMediaRule !== 'undefined' && r instanceof CSSMediaRule) { if (matchMedia(r.media.mediaText).matches) walk(r.cssRules, layered); }
      else if (typeof CSSSupportsRule !== 'undefined' && r instanceof CSSSupportsRule) { if (CSS.supports(r.conditionText)) walk(r.cssRules, layered); }
      else if (typeof CSSLayerBlockRule !== 'undefined' && r instanceof CSSLayerBlockRule) walk(r.cssRules, true);
      else if (r.cssRules) walk(r.cssRules, layered);
    }
  };
  for (const s of document.styleSheets) { try { walk(s.cssRules, false); } catch { /* a cross-origin sheet can't be read */ } }
  const PROPS = ['padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'background-color', 'background-image', 'border-top-width', 'border-top-color', 'color', 'top', 'right', 'bottom', 'left', 'height', 'min-height', 'width', 'border-top-left-radius', 'font-size'];
  const cmp = (x, y) => {
    if (x.important !== y.important) return x.important ? 1 : -1;
    if (x.inline !== y.inline) return x.inline ? 1 : -1;
    if (x.layered !== y.layered) return (x.important ? x.layered : !x.layered) ? 1 : -1;
    for (let i = 0; i < 3; i++) if (x.spec[i] !== y.spec[i]) return x.spec[i] - y.spec[i];
    return x.order - y.order;
  };
  const cascadeOf = (el) => {
    const cands = {};
    for (const { r, order: o, layered } of rules) {
      let best = null;
      for (const part of splitTop(r.selectorText)) { try { if (el.matches(part)) { const s = spec(part); if (!best || s[0] > best.spec[0] || (s[0] === best.spec[0] && (s[1] > best.spec[1] || (s[1] === best.spec[1] && s[2] > best.spec[2])))) best = { sel: part, spec: s }; } } catch { /* an unknown selector */ } }
      if (!best) continue;
      for (const p of PROPS) { const v = r.style.getPropertyValue(p); if (v) (cands[p] ||= []).push({ sel: best.sel, spec: best.spec, value: v.trim(), important: r.style.getPropertyPriority(p) === 'important', inline: false, layered, order: o, global: isGlobal(best.sel) }); }
    }
    for (const p of PROPS) { const v = el.style.getPropertyValue(p); if (v) (cands[p] ||= []).push({ sel: 'style', spec: [1, 0, 0], value: v.trim(), important: el.style.getPropertyPriority(p) === 'important', inline: true, layered: false, order: Infinity, global: false }); }
    const out = {};
    for (const [p, list] of Object.entries(cands)) {
      if (list.length < 2) continue;
      const sorted = [...list].sort(cmp), won = sorted[sorted.length - 1];
      const lost = sorted.slice(0, -1).filter((c) => c.value !== won.value).map(({ sel, spec: s, value, important, global, inline }) => ({ sel, spec: s, value, important, global, inline }));
      if (lost.length) out[p] = { value: won.value, won: won.sel, spec: won.spec, important: won.important, global: won.global, inline: won.inline, lost };
    }
    return out;
  };

  // ---- nodes ----
  const ICON = 'svg, img, [class*="icon"], [class*="material-symbols"], [class*="material-icons"], i';
  const iconFont = (el) => /material-(symbols|icons)/.test(String(el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className || ''));
  const visible = (el) => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0; };
  const label = (el) => { const id = el.id ? `#${el.id}` : ''; const cls = typeof el.className === 'string' && el.className.trim() ? `.${el.className.trim().split(/\s+/).slice(0, 2).join('.')}` : ''; return `${el.tagName.toLowerCase()}${id}${cls}`; };
  const path = (el) => { const out = []; for (let e = el; e && e !== document.body && out.length < 3; e = e.parentElement) out.unshift(label(e)); return out.join(' > '); };
  const interactiveSel = 'button, a[href], [role=button], [role=tab], [role=switch], [role=checkbox], [role=radio], [role=menuitem], [role=option], input:not([type=hidden]), select, textarea, summary, [onclick], [tabindex]:not([tabindex="-1"])';
  const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').replace(/\s+/g, ' ').trim();
  const textOf = (el) => { let t = ''; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) { if (n.parentElement && n.parentElement.closest('svg') ) continue; if (n.parentElement && iconFont(n.parentElement)) continue; t += n.textContent; } return t.replace(/\s+/g, ' ').trim(); };
  const draws = (cs) => !transparent(cs.backgroundColor) || cs.backgroundImage !== 'none' || (px(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none' && !transparent(cs.borderTopColor)) || (cs.boxShadow !== 'none' && !/^rgba\([^)]*,\s*0\)/.test(cs.boxShadow));
  // ---- what a node is painted on ----
  // Only a flat color can be read from styles. A picture, a gradient or a loose layer over the ground can't: the node
  // then names it (`ground`, `behindGround`), and the contrast check says "not measured" instead of guessing.
  // Colors in oklch(), lab() or color() are turned into rgb() by the browser's own canvas; one it can't turn stays as it is.
  const canvas = (() => { try { return Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true }); } catch { return null; } })();
  const plain = (c) => {
    if (!c || /^rgba?\(/.test(c) || transparent(c) || !canvas) return c;
    try {
      canvas.clearRect(0, 0, 1, 1); canvas.fillStyle = 'rgba(1, 2, 3, 0.5)'; const before = canvas.fillStyle; canvas.fillStyle = c;
      if (canvas.fillStyle === before) return c;
      canvas.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
      return a === 255 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${Math.round((a / 255) * 1000) / 1000})`;
    } catch { return c; }
  };
  const parts = (c) => { const m = String(c).match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?/); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : m[5] ? m[4] / 100 : +m[4]] : null; };
  const paint = (cs) => (!cs.backgroundImage || cs.backgroundImage === 'none' ? null : /url\(|image-set\(|element\(|paint\(/.test(cs.backgroundImage) ? 'picture' : 'gradient');
  const loose = (cs) => cs.position === 'absolute' || cs.position === 'fixed';
  const PICTURE = /^(IMG|VIDEO|CANVAS|PICTURE|OBJECT|IFRAME)$/;
  // pictures and loose layers with no text of their own: they can lie under text without being its ancestor
  const painters = [...document.querySelectorAll('*')].flatMap((e) => {
    if (!visible(e) || (e.closest('svg') && e.tagName.toLowerCase() !== 'svg')) return [];
    const cs = getComputedStyle(e);
    const kind = PICTURE.test(e.tagName) ? 'picture' : !loose(cs) || textOf(e) ? null : paint(cs) || (transparent(cs.backgroundColor) ? null : 'layer');
    return kind ? [{ e, kind, r: e.getBoundingClientRect() }] : [];
  });
  const textRects = (el) => { const rs = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n && rs.length < 40; n = w.nextNode()) { if (!n.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(n); rs.push(...[...rg.getClientRects()].filter((r) => r.width > 0)); } return rs; };
  const meets = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
  // from `start` up to the first solid color: { color, ground } where ground is 'color', 'picture', 'gradient' or 'layer'.
  // `own`: a box whose own parts don't count. `whole`: judge the box against the page, so an empty card beside it in a pile doesn't count
  const paintedOn = (start, rects, { own = null, whole = false } = {}) => {
    const layers = [];
    let solid = [255, 255, 255, 1], stop = null, known = true;
    for (let e = start; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      let kind = paint(cs);
      const host = e.getBoundingClientRect();
      for (const p of ['::before', '::after']) {
        const ps = getComputedStyle(e, p);
        if (kind || !ps || ps.content === 'none' || ps.content === 'normal' || !loose(ps) || +ps.opacity === 0 || px(ps.width) * px(ps.height) < (host.width * host.height) / 2) continue;
        kind = paint(ps) || (transparent(ps.backgroundColor) ? null : 'layer');
      }
      if (kind) return { color: null, ground: kind };
      const color = plain(cs.backgroundColor);
      if (transparent(color)) continue;
      const c = parts(color);
      if (!c) { known = false; layers.push(color); stop = e; break; }
      if (c[3] >= 1) { solid = c; stop = e; break; }
      layers.push(c);
    }
    const under = painters.find((p) => p.e !== own && !(whole && p.kind === 'layer') && !(own && own.contains(p.e)) && !p.e.contains(start) && (!stop || stop.contains(p.e)) && rects.some((r) => meets(r, p.r)));
    if (under) return { color: null, ground: under.kind };
    if (!known) return { color: layers.pop(), ground: 'color' };
    const mix = layers.reverse().reduce((u, t) => [0, 1, 2].map((i) => t[i] * t[3] + u[i] * (1 - t[3])), solid);
    return { color: `rgb(${mix.slice(0, 3).map(Math.round).join(', ')})`, ground: 'color' };
  };
  // the edges of what the node draws inside: text glyph boxes and icons
  const inkOf = (el) => {
    const rs = [];
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n && rs.length < 40; n = w.nextNode()) { if (!n.textContent.trim() || (n.parentElement && (n.parentElement.closest('svg') || iconFont(n.parentElement)))) continue; const rg = document.createRange(); rg.selectNodeContents(n); for (const r of rg.getClientRects()) if (r.width > 0) rs.push(r); }
    for (const i of el.querySelectorAll(ICON)) { if (rs.length > 60) break; const r = i.getBoundingClientRect(); if (r.width > 0 && r.height > 0) rs.push(r); }
    if (!rs.length) return null;
    const l = Math.min(...rs.map((r) => r.left)), t = Math.min(...rs.map((r) => r.top)), r2 = Math.max(...rs.map((r) => r.right)), b = Math.max(...rs.map((r) => r.bottom));
    return { x: round(l), y: round(t), w: round(r2 - l), h: round(b - t) };
  };
  const roleOf = (el, cs, { interactive, iconOnly, drawsBox, text }) => {
    for (const [sel, role] of Object.entries(roles)) { try { if (el.matches(sel)) return role; } catch { /* bad selector in the spec */ } }
    const cls = typeof el.className === 'string' ? el.className : '';
    const aria = el.getAttribute('role');
    if (/\bfab\b|floating-action/i.test(cls)) return 'fab';
    if (/chip|pill|topic|\btag\b/i.test(cls)) return 'chip';
    if (/badge/i.test(cls)) return 'badge';
    if (/toast|snack/i.test(cls) || aria === 'status' || aria === 'alert') return 'toast';
    if (el.tagName === 'DIALOG' || aria === 'dialog') return /sheet/i.test(cls) ? 'sheet' : 'dialog';
    if (/sheet/i.test(cls)) return 'sheet';
    if (aria === 'tablist' || /tab-?bar|bottom-nav/i.test(cls)) return 'tab-bar';
    if (aria === 'tab') return 'tab';
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) return 'input';
    if (el.tagName === 'A' && !drawsBox) return 'link';
    if (interactive) return iconOnly ? 'icon-button' : 'button';
    if (el.tagName === 'LI' || aria === 'listitem' || aria === 'option') return drawsBox ? 'list-row' : 'text';
    if (/card|panel|tile/i.test(cls)) return 'card';
    if (drawsBox) return 'box';
    return text ? 'text' : 'box';
  };
  // review units: the nearest [data-component] (id/variant), else the spec's units map, else the nearest [data-region]
  const unitSel = Object.entries(opts.units || {}).map(([id, v]) => [id, typeof v === 'string' ? v : v && v.sel]).filter(([, sel]) => sel);
  const unitOf = (el) => {
    const c = el.closest('[data-component]');
    if (c) { const v = c.getAttribute('data-variant'); return { unit: c.getAttribute('data-component') + (v ? `/${v}` : ''), root: c === el }; }
    for (const [id, sel] of unitSel) { try { const m = el.closest(sel); if (m) return { unit: id, root: m === el }; } catch { /* bad selector in the spec */ } }
    const r = el.closest('[data-region]');
    if (r) return { unit: `section/${r.getAttribute('data-region')}`, root: r === el };
    return { unit: null, root: false };
  };
  const stateOf = (el) => { const s = el.closest('.sheet-state[data-state]') || el.closest('[data-state]'); return s ? s.getAttribute('data-state') : null; };
  const sizeOf = (el) => el.getAttribute('data-size') || ((typeof el.className === 'string' && el.className.match(/(?:^|[-_\s])(xs|sm|small|md|medium|lg|large|xl)(?:$|[-_\s])/i)) || [])[1] || 'default';

  // a price that breaks: its first match in the element's own text, or a short element that is a price as a whole
  const PRICE = /(?:[$€£¥₫₩₹]|\b(?:USD|EUR|GBP|CHF|VND|SEK|NOK|DKK|PLN)\b)\s?\d[\d\s.,']*|\d[\d\s.,']*(?:[$€£¥₫₩₹]|\b(?:USD|EUR|GBP|CHF|VND|SEK|NOK|DKK|PLN|kr)\b)/;
  const brokenPrice = (el, size) => {
    const twoLines = (range) => { const tops = [...range.getClientRects()].filter((r) => r.width > 0).map((r) => r.top + r.height / 2); return tops.length > 1 && Math.max(...tops) - Math.min(...tops) > size / 2; };
    const whole = el.textContent.trim(), m = whole.length <= 24 && whole.match(PRICE);
    if (m && m[0].trim() === whole) { const range = document.createRange(); range.selectNodeContents(el); return twoLines(range) ? whole : null; }
    for (const n of el.childNodes) {
      const found = n.nodeType === 3 && n.textContent.match(PRICE);
      if (!found) continue;
      const range = document.createRange(), price = found[0].trimEnd();
      range.setStart(n, found.index); range.setEnd(n, found.index + price.length);
      if (twoLines(range)) return price;
    }
    return null;
  };

  // ---- what the later steps in the page need: the element of each node, and the part of the view it can show in ----
  // the view cut by every box around it that clips; null when it can't be seen there at all
  const sightOf = (el) => {
    let v = { left: 0, top: 0, right: innerWidth, bottom: innerHeight }, pos = getComputedStyle(el).position;
    if (+getComputedStyle(el).opacity === 0) return null;
    for (let e = el.parentElement; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (+cs.opacity === 0) return null;
      // a fixed box leaves every box around it, an absolute one all up to the first that is positioned
      const holds = cs.transform !== 'none' || (pos === 'fixed' ? false : pos === 'absolute' ? cs.position !== 'static' : true);
      if (!holds) continue;
      if (e !== document.body && e !== document.documentElement && (cs.overflowX !== 'visible' || cs.overflowY !== 'visible')) {
        const r = e.getBoundingClientRect();
        v = { left: Math.max(v.left, r.left), top: Math.max(v.top, r.top), right: Math.min(v.right, r.right), bottom: Math.min(v.bottom, r.bottom) };
      }
      pos = cs.position;
    }
    return v.right - v.left > 1 && v.bottom - v.top > 1 ? v : null;
  };
  // scrolls a part to the middle, and remembers where everything around it was; putBack() undoes all of it
  const was = new Map();
  const bring = (el) => {
    for (let e = el.parentElement; e; e = e.parentElement) if (!was.has(e)) was.set(e, [e.scrollLeft, e.scrollTop]);
    const doc = document.scrollingElement || document.documentElement;
    if (!was.has(doc)) was.set(doc, [doc.scrollLeft, doc.scrollTop]);
    el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
    // a script can scroll a box with hidden overflow, a person can't: those stay where they were
    for (let e = el.parentElement; e; e = e.parentElement) {
      const cs = getComputedStyle(e), [left, top] = was.get(e);
      if (cs.overflowX === 'hidden' && e.scrollLeft !== left) e.scrollTo({ left, behavior: 'instant' });
      if (cs.overflowY === 'hidden' && e.scrollTop !== top) e.scrollTo({ top, behavior: 'instant' });
    }
  };
  const putBack = () => { for (const [e, [left, top]] of was) if (e.scrollLeft !== left || e.scrollTop !== top) e.scrollTo({ left, top, behavior: 'instant' }); was.clear(); };

  const nodes = [], ids = new Map(), els = [];
  const all = [scope, ...scope.querySelectorAll('*')];
  for (const el of all) {
    if (nodes.length >= (opts.max || 1500)) break;
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue;
    if (el.closest('[aria-hidden=true]') && !el.matches(interactiveSel)) continue;
    if (!visible(el)) continue;
    const cs = getComputedStyle(el);
    const interactive = el.matches(interactiveSel);
    const drawsBox = draws(cs);
    const own = ownText(el);
    const floating = cs.position === 'fixed' || cs.position === 'sticky';
    const roleHit = Object.keys(roles).some((s) => { try { return el.matches(s); } catch { return false; } });
    if (!(interactive || drawsBox || own || floating || roleHit)) continue;
    // an icon or a text run inside a control is part of the control, not a node of its own
    if (!interactive && !drawsBox && !floating && !roleHit && el.parentElement && el.parentElement.closest(interactiveSel)) continue;
    const text = interactive || drawsBox ? textOf(el) : own;
    const hasIcon = !!el.querySelector(ICON) || iconFont(el);
    const iconOnly = interactive && hasIcon && !text;
    const r = el.getBoundingClientRect();
    let hw = r.width, hh = r.height;
    for (const pseudo of ['::before', '::after']) {
      const ps = getComputedStyle(el, pseudo);
      if (ps.content === 'none' || ps.position !== 'absolute') continue;
      hw = Math.max(hw, r.width + Math.max(0, -px(ps.left)) + Math.max(0, -px(ps.right)), px(ps.width));
      hh = Math.max(hh, r.height + Math.max(0, -px(ps.top)) + Math.max(0, -px(ps.bottom)), px(ps.height));
    }
    let iconSide = null;
    if (hasIcon && text) {
      const ic = el.querySelector(ICON); const ir = ic && ic.getBoundingClientRect();
      const ink = inkOf(el);
      if (ir && ink) { const left = ir.left - ink.x < ink.x + ink.w - ir.right; iconSide = (left !== (cs.direction === 'rtl')) ? 'start' : 'end'; }
    }
    const fs = px(cs.fontSize);
    const behind = el.parentElement ? paintedOn(el.parentElement, [r], { own: el, whole: true }) : { color: 'rgb(255, 255, 255)', ground: 'color' };
    // text is judged where its letters are; an icon-only control by its box, its own glyph left out
    const on = iconOnly ? paintedOn(el, [r], { own: el }) : interactive || own ? paintedOn(el, textRects(el)) : { ground: 'color' };
    let p = null; for (let e = el.parentElement; e; e = e.parentElement) if (ids.has(e)) { p = ids.get(e); break; }
    const scrollX = el.scrollWidth - el.clientWidth;
    const n = {
      id: nodes.length, parent: p, sel: path(el), tag: el.tagName.toLowerCase(), role: null, size: sizeOf(el),
      name: el.getAttribute('aria-label') || (text || '').slice(0, 60), text: (text || '').slice(0, 80), ownText: !!own,
      box: rect(r), ink: interactive || drawsBox ? inkOf(el) : null,
      padding: ['Top', 'Right', 'Bottom', 'Left'].map((s) => round(px(cs[`padding${s}`]))),
      border: ['Top', 'Right', 'Bottom', 'Left'].map((s) => round(cs[`border${s}Style`] === 'none' ? 0 : px(cs[`border${s}Width`]))),
      borderColor: plain(cs.borderTopColor), bg: plain(cs.backgroundColor), behind: behind.color, color: plain(cs.color), ground: on.ground, behindGround: behind.ground,
      font: { size: fs, weight: +cs.fontWeight || 400, lineHeight: cs.lineHeight === 'normal' ? round(fs * 1.2) : px(cs.lineHeight) },
      radius: px(cs.borderTopLeftRadius), position: cs.position, z: cs.zIndex === 'auto' ? 0 : +cs.zIndex,
      overflow: { by: scrollX > 1 && el.clientWidth ? scrollX : 0, clipped: /hidden|clip/.test(cs.overflowX), ellipsis: cs.textOverflow === 'ellipsis', scrolls: /auto|scroll/.test(cs.overflowX),
        below: el.clientHeight ? Math.max(0, el.scrollHeight - el.clientHeight) : 0, clippedY: /hidden|clip/.test(cs.overflowY), scrollsY: /auto|scroll/.test(cs.overflowY), clamp: !!cs.webkitLineClamp && cs.webkitLineClamp !== 'none' },
      interactive, disabled: !!(el.disabled || el.getAttribute('aria-disabled') === 'true'), hit: { w: round(hw), h: round(hh) },
      icon: hasIcon, iconOnly, iconSide, drawsBox, floating,
      inlineText: el.tagName === 'A' && !!el.parentElement && /^(P|LI|TD|DD|BLOCKQUOTE|SPAN)$/.test(el.parentElement.tagName) && (el.parentElement.textContent || '').trim().length > (el.textContent || '').trim().length + 20,
      inline: [...el.style].filter((k) => PROPS.includes(k) || /^(padding|inset|position|z-index|margin)/.test(k)),
      platform: (el.closest('[data-platform]') && el.closest('[data-platform]').dataset.platform.toLowerCase()) || null,
      selected: el.getAttribute('aria-selected') === 'true' || el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-checked') === 'true',
      cascade: interactive || drawsBox || floating || roleHit ? cascadeOf(el) : {},
    };
    if (opts.main) try { if (el.matches(opts.main)) n.main = true; } catch { /* bad selector in the spec */ }
    if (opts.textScale && text) { const price = brokenPrice(el, fs); if (price) n.brokenPrice = price; }
    const u = unitOf(el);
    n.unit = u.unit; n.unitRoot = u.root; n.stateLabel = stateOf(el);
    n.role = roleOf(el, cs, { interactive, iconOnly, drawsBox, text });
    ids.set(el, n.id);
    els.push(el);
    nodes.push(n);
  }
  // a box that overlaps an earlier sibling box is a stacked layer (a pile of cards, a sheet over content)
  for (const n of nodes) {
    if (!n.drawsBox) continue;
    n.stacked = nodes.some((m) => m.id < n.id && m.parent === n.parent && m.drawsBox && m.box.x < n.box.x + n.box.w && n.box.x < m.box.x + m.box.w && m.box.y < n.box.y + n.box.h && n.box.y < m.box.y + m.box.h);
  }
  // for the steps after this one (words.mjs); a page keeps no trace of it once it closes
  globalThis[Symbol.for('design-engine.probe')] = { els, sightOf, bring, putBack, textRects, path };
  return {
    page: location.pathname + location.search, viewport: { w: innerWidth, h: innerHeight },
    scroll: { w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight },
    platform: opts.platform || 'web', pointer: matchMedia('(pointer: coarse)').matches ? 'coarse' : 'fine', nodes,
  };
}

// Runs in the page after collectInPage. What answers a click at the middle of each control and near its four corners, after
// the control was scrolled into view: { id: { hits: [what answers instead of it] } }, or { id: { unseen: why } } when no
// click can be tried. Everything happens in one go and is scrolled back before the page can notice.
export function hitsInPage(ids) {
  const { els, sightOf, bring, putBack, path } = globalThis[Symbol.for('design-engine.probe')];
  const at = new Map(els.map((e, i) => [e, i]));
  const open = [...document.querySelectorAll('dialog[open], [aria-modal=true]')].filter((d) => {
    const r = d.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(d).visibility !== 'hidden' && (d.getAttribute('aria-modal') === 'true' || d.matches(':modal'));
  });
  const out = {};
  try {
    for (const id of ids) {
      const el = els[id];
      if (!el || !el.isConnected) { out[id] = { unseen: 'it left the page' }; continue; }
      if (open.length && !open.some((d) => d.contains(el))) { out[id] = { unseen: 'behind an open dialog' }; continue; }
      if (el.closest('[inert], [aria-hidden=true]') || getComputedStyle(el).pointerEvents === 'none') { out[id] = { unseen: 'switched off' }; continue; }
      bring(el);
      const sight = sightOf(el);
      // a link that wraps has a box per line: its largest one
      const r = [...el.getClientRects()].filter((b) => b.width > 1 && b.height > 1).sort((a, b) => b.width * b.height - a.width * a.height)[0];
      const seen = (x, y) => sight && x >= sight.left && x < sight.right && y >= sight.top && y < sight.bottom;
      if (!r || !seen(r.left + r.width / 2, r.top + r.height / 2)) { out[id] = { unseen: 'out of sight' }; continue; }
      // near a corner, but inside its round part, and never past a quarter of a small control
      const v = getComputedStyle(el).borderTopLeftRadius, short = Math.min(r.width, r.height);
      const round = Math.min(short / 2, /%$/.test(v) ? (parseFloat(v) / 100) * short : parseFloat(v) || 0);
      const dx = Math.min(r.width / 4, Math.max(4, round * 0.3 + 1)), dy = Math.min(r.height / 4, Math.max(4, round * 0.3 + 1));
      const points = [['middle', r.left + r.width / 2, r.top + r.height / 2], ['top left', r.left + dx, r.top + dy], ['top right', r.right - dx, r.top + dy], ['bottom left', r.left + dx, r.bottom - dy], ['bottom right', r.right - dx, r.bottom - dy]];
      const hits = [];
      for (const [where, x, y] of points) {
        if (!seen(x, y)) continue;
        const hit = document.elementFromPoint(x, y);
        if (!hit || hit === el || el.contains(hit) || [...(el.labels || [])].some((l) => l.contains(hit))) continue;
        let node = null;
        for (let e = hit; e && node === null; e = e.parentElement) if (at.has(e)) node = at.get(e);
        const b = hit.getBoundingClientRect();
        // a manual popover opens by itself and stays, as a toast does
        const layer = hit.closest('dialog, [role=dialog], [role=alertdialog], [role=menu], [role=listbox], [role=tooltip], [popover]:not([popover=manual])');
        const l = layer && layer.getBoundingClientRect();
        hits.push({
          at: where, sel: path(hit) || hit.tagName.toLowerCase(), node, around: hit.contains(el), beside: !!el.parentElement && el.parentElement.contains(hit),
          layer: layer ? layer.getAttribute('role') || (layer.tagName === 'DIALOG' ? 'dialog' : 'popover') : null, modal: open.some((d) => d.contains(hit)),
          box: { x: b.left, y: b.top, w: b.width, h: b.height }, layerBox: l && { x: l.left, y: l.top, w: l.width, h: l.height },
        });
      }
      out[id] = { hits };
    }
  } finally { putBack(); }
  return out;
}

// Runs in the page. Makes every text `times` as large, as a browser's "zoom text only" does: letters and lines grow, boxes
// don't. The sizes are read first and written after, so nothing grows twice. The page is not used for anything else after it.
export function enlargeTextInPage(times) {
  const still = new CSSStyleSheet();
  still.replaceSync('*, *::before, *::after { transition: none !important }');
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, still];
  const all = [document.body], walk = (from) => { for (const e of from.querySelectorAll('*')) { all.push(e); if (e.shadowRoot) walk(e.shadowRoot); } };
  walk(document.body);
  const jobs = [];
  for (const e of all) {
    if (e.closest('svg') || !(/^(BUTTON|INPUT|SELECT|TEXTAREA)$/.test(e.tagName) || [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))) continue;
    const cs = getComputedStyle(e);
    jobs.push([e, parseFloat(cs.fontSize), parseFloat(cs.lineHeight)]);
  }
  for (const [e, size, line] of jobs) {
    e.style.setProperty('font-size', `${size * times}px`, 'important');
    if (line) e.style.setProperty('line-height', `${line * times}px`, 'important');
  }
  return jobs.length;
}
