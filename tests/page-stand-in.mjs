// A few lines of DOM, enough for the functions the probe sends into a page: boxes, computed styles, text, scrolling and
// hit tests. It shows that their logic holds together. It is no browser: only evals/probe/pages.mjs runs them in one.
import { collectInPage } from '../extras/scripts/probe/collect.mjs';

export const REST = { position: 'static', display: 'block', visibility: 'visible', opacity: '1', backgroundColor: 'rgba(0, 0, 0, 0)', backgroundImage: 'none', color: 'rgb(0, 0, 0)', fontSize: '16px', fontWeight: '400', lineHeight: '24px', boxShadow: 'none', zIndex: 'auto', direction: 'ltr', overflowX: 'visible', textOverflow: 'clip', borderTopStyle: 'none', content: 'none' };

// h('p.lead', { style, box: [x, y, w, h], before: {…pseudo style} }, 'text' or children)
export function h(name, { style = {}, box = [0, 0, 400, 200], before = null, ...attrs } = {}, ...kids) {
  const [tag, ...classes] = name.split('.');
  const el = { nodeType: 1, tagName: tag.toUpperCase(), className: classes.join(' '), attrs, id: '', dataset: {}, style: Object.assign([], { getPropertyValue: () => '' }), parentElement: null, childNodes: [], cs: { ...REST, ...style }, before };
  const rect = (b) => ({ left: b[0], top: b[1], width: b[2], height: b[3], right: b[0] + b[2], bottom: b[1] + b[3] });
  el.getBoundingClientRect = () => rect(box);
  Object.defineProperty(el, 'textContent', { get: () => texts(el).map((n) => n.textContent).join('') });
  el.isConnected = true; el.scrollLeft = 0; el.scrollTop = 0; el.scrollTo = ({ left = el.scrollLeft, top = el.scrollTop }) => { el.scrollLeft = left; el.scrollTop = top; }; el.scrollIntoView = () => {};
  el.getAttribute = (a) => attrs[a] ?? null;
  for (const k of kids) {
    const node = typeof k === 'string' ? { nodeType: 3, textContent: k, rects: [rect([box[0] + 10, box[1] + 10, box[2] - 20, 20])] } : k;
    node.parentElement = el; el.childNodes.push(node);
  }
  Object.defineProperty(el, 'children', { get: () => el.childNodes.filter((n) => n.nodeType === 1) });
  const one = (s) => {
    const m = s.trim().match(/^([a-z][a-z0-9]*|\*)?((?:\.[\w-]+|\[[^\]]+\]|:not\([^)]*\))*)$/i);
    if (!m) return false;
    if (m[1] && m[1] !== '*' && m[1] !== tag) return false;
    return [...m[2].matchAll(/\.([\w-]+)|\[([\w-]+)(?:([*]?)="?([^"\]]*)"?)?\]|:not\(([^)]*)\)/g)].every(([, c, a, op, v, not]) => {
      if (c) return classes.includes(c);
      if (not) return !one(not);
      const got = a === 'class' ? classes.join(' ') : attrs[a];
      return got !== undefined && (v === undefined || (op ? got.includes(v) : got === v));
    });
  };
  el.matches = (sel) => sel.split(',').some(one);
  el.closest = (sel) => { for (let e = el; e; e = e.parentElement) if (e.matches(sel)) return e; return null; };
  const all = () => el.childNodes.filter((n) => n.nodeType === 1).flatMap((n) => [n, ...n.querySelectorAll('*')]);
  el.querySelectorAll = (sel) => all().filter((e) => e.matches(sel));
  el.querySelector = (sel) => el.querySelectorAll(sel)[0] || null;
  el.contains = (x) => { for (let e = x; e; e = e.parentElement) if (e === el) return true; return false; };
  return el;
}
const texts = (el) => el.childNodes.flatMap((n) => (n.nodeType === 3 ? [n] : texts(n)));
// collects a record from `body`; `then(rec)` runs while the stand-in page is still there; `more` adds to its globals, `more.opts` goes to the collector
export function collect(body, then = null, more = {}) {
  Object.assign(body, { tagName: 'BODY' });
  const names = { document: {
    body, styleSheets: [], documentElement: { scrollWidth: 400, scrollHeight: 200 }, querySelector: (s) => body.querySelector(s), querySelectorAll: (s) => [body, ...body.querySelectorAll(s)],
    createElement: () => ({ getContext: () => null }),
    createTreeWalker: (el) => { const list = texts(el); let i = 0; return { nextNode: () => list[i++] || null }; },
    createRange: () => { // a part of a text on one line: the same part of its box
      let node, from = 0, to = 1;
      return { selectNodeContents: (n) => { node = n; }, setStart: (n, i) => { node = n; from = i / n.textContent.length; }, setEnd: (n, i) => { to = i / n.textContent.length; },
        getClientRects: () => { const all = node.rects || texts(node).flatMap((n) => n.rects); return all.length > 1 || (from === 0 && to === 1) ? all : all.map((r) => { const width = r.width * (to - from), left = r.left + r.width * from; return { ...r, left, x: left, width, right: left + width }; }); } };
    },
  }, NodeFilter: { SHOW_TEXT: 4 }, getComputedStyle: (el, pseudo) => (pseudo ? { ...REST, ...(pseudo === '::before' && el.before) } : el.cs), location: { pathname: '/', search: '' }, innerWidth: 400, innerHeight: 200, matchMedia: () => ({ matches: false }) };
  const { document: extra, opts, ...rest } = more;
  Object.assign(names.document, extra);
  Object.assign(names, rest);
  for (const [k, v] of Object.entries(names)) globalThis[k] = v;
  const drop = () => { for (const k of Object.keys(names)) delete globalThis[k]; };
  let kept = false;
  try {
    const rec = collectInPage(opts);
    if (!then) return rec;
    kept = true;
    return Promise.resolve().then(() => then(rec)).finally(drop);
  } finally { if (!kept) drop(); }
}
