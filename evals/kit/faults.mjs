#!/usr/bin/env node
// design-engine · test kit, 3 of 5: neutral faults. Things that are wrong whatever the taste, and that no skill in the test
// has a rule for, so nobody was trained to pass. How that was checked: evals/README.md → 1k.
// Usage: node evals/kit/faults.mjs <out folder of run.mjs>   writes faults.json
//        node evals/kit/faults.mjs <page.html>               prints the faults of one page
// It reads the page as the browser built it when capture.mjs saved that, else the file. No browser needed.
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { isMain, options, stop } from './lib.mjs';
import { builds } from './capture.mjs';

// `taken`: words that would mean the skill does teach this. tests/kit.test.mjs looks for them in every skill file.
export const FAULTS = {
  'broken-tags': { what: 'a tag that is never closed, or closed where nothing is open', taken: /unclosed|misnest|closing tag|well-formed/i },
  'double-attribute': { what: 'the same attribute twice on one tag: browsers drop the second', taken: /(duplicate|repeated|same) attribute|attribute twice/i },
  'control-in-control': { what: 'a link or button inside another link or button', taken: /(button|link|control)s? (inside|within|nested in) (a |an |another )?(button|link|control)|nested (controls?|buttons?|links?)/i },
  'loose-item': { what: 'a list item outside a list, or a cell outside a table', taken: /<li> outside|item outside (a|its) list|cell outside/i },
  'uneven-table': { what: 'rows of one table with a different number of cells', taken: /colspan|rowspan|uneven (rows?|table)|cells per row/i },
  'lost-reference': { what: 'for, aria-labelledby and others that name an id that is not there', taken: /(missing|unknown|dangling) id\b|id that (is not|does not)/i },
  'two-chosen': { what: 'two options chosen where only one can be', taken: /(two|both) (radio|option)s? (checked|selected|chosen)|one radio/i },
  'unset-variable': { what: 'a CSS variable that is used but never set, with no fallback', taken: /(unset|undefined|undeclared) (css )?(variable|custom propert)/i },
  'lost-animation': { what: 'an animation whose @keyframes are missing', taken: /(?:missing|undefined|without) @?keyframes|keyframes (?:are|is) (?:missing|not there)/i },
  'raw-value': { what: '"NaN", "undefined" or "[object Object]" where people read it', taken: /\[object |["`]NaN["`]|["`]undefined["`]|Invalid Date/ },
};

const VOID = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
const RAW = new Set(['script', 'style', 'textarea', 'title']);
// Tags whose end tag may be left out, and which open item a new one ends
const LOOSE_END = new Set('html head body p li dt dd tr td th thead tbody tfoot colgroup option optgroup caption rp rt'.split(' '));
const ENDS = { li: ['li'], dt: ['dt', 'dd'], dd: ['dt', 'dd'], td: ['td', 'th'], th: ['td', 'th'], tr: ['td', 'th', 'tr'], option: ['option'], optgroup: ['option', 'optgroup'] };
for (const part of ['thead', 'tbody', 'tfoot']) ENDS[part] = ['caption', 'colgroup', 'td', 'th', 'tr', 'thead', 'tbody', 'tfoot'];
const ENDS_P = new Set('address article aside blockquote details dialog div dl fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr main menu nav ol p pre search section table ul'.split(' '));
const TOKEN = /<!--[^]*?(?:-->|$)|<!\[CDATA\[[^]*?\]\]>|<![^>]*>|<(\/?)([a-zA-Z][^\s/>]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
const ATTRIBUTE = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

// A small HTML reader: the tree, and what was wrong with the tags on the way
export function read(html) {
  const root = { tag: '#page', attrs: {}, children: [], parent: null }, broken = [], twice = [];
  let at = root, last = 0;
  const text = (to) => { if (to > last) at.children.push({ text: html.slice(last, to), parent: at }); };
  const inside = (node, tag) => { for (let n = node; n; n = n.parent) if (n.tag === tag) return n; return null; };
  TOKEN.lastIndex = 0;
  for (let m; (m = TOKEN.exec(html));) {
    text(m.index);
    last = TOKEN.lastIndex;
    if (!m[2]) continue;
    const tag = m[2].toLowerCase();
    if (m[1]) {
      const open = inside(at, tag);
      if (!open) { broken.push(`</${tag}> with nothing open`); continue; }
      for (let n = at; n !== open; n = n.parent) if (!LOOSE_END.has(n.tag)) broken.push(`<${n.tag}> is not closed before </${tag}>`);
      at = open.parent;
      continue;
    }
    const attrs = {};
    for (const [, name, a, b, c] of m[3].matchAll(ATTRIBUTE)) {
      const key = name.toLowerCase();
      if (key in attrs) twice.push(`<${tag}> has ${key} twice`); else attrs[key] = a ?? b ?? c ?? '';
    }
    if (tag !== 'table' || at.tag !== 'td') while (ENDS[tag]?.includes(at.tag) || (at.tag === 'p' && (ENDS_P.has(tag) || ENDS[tag]))) at = at.parent;
    const node = { tag, attrs, children: [], parent: at };
    at.children.push(node);
    const drawing = inside(at, 'svg') || inside(at, 'math') || tag === 'svg';
    if (VOID.has(tag) || (drawing && /\/\s*$/.test(m[3]))) continue;
    if (RAW.has(tag)) {
      const end = new RegExp(`</${tag}\\s*>`, 'ig');
      end.lastIndex = last;
      const close = end.exec(html);
      node.children.push({ text: html.slice(last, close?.index), parent: node });
      if (!close) broken.push(`<${tag}> is never closed`);
      last = TOKEN.lastIndex = close ? end.lastIndex : html.length;
      continue;
    }
    at = node;
  }
  text(html.length);
  for (let n = at; n.parent; n = n.parent) if (!LOOSE_END.has(n.tag)) broken.push(`<${n.tag}> is never closed`);
  return { root, broken, twice };
}

const REFERENCES = ['for', 'form', 'list', 'headers', 'aria-labelledby', 'aria-describedby', 'aria-controls', 'aria-owns', 'aria-activedescendant', 'aria-errormessage', 'aria-details'];
const SHOWN = ['alt', 'title', 'placeholder', 'aria-label', 'value'];
const HOLE = /\bNaN\b|\bundefined\b|\[object \w+\]|\bInvalid Date\b/;
const KEYWORDS = new Set('none normal reverse alternate alternate-reverse infinite forwards backwards both running paused linear ease ease-in ease-out ease-in-out step-start step-end initial inherit unset revert revert-layer auto replace add accumulate'.split(' '));

// `source`: the file as written, for what a browser repairs silently; `html`: the page as it stood on the screen
export function faults(html, source = html) {
  const found = {}, hit = (id, where) => { const f = (found[id] ??= { id, count: 0, first: where }); f.count++; };
  const written = read(source), { root } = read(html), nodes = [], ids = new Set(), css = [], code = [];
  for (const b of written.broken) hit('broken-tags', b);
  for (const t of written.twice) hit('double-attribute', t);
  (function walk(node) {
    if (node.text !== undefined) return;
    nodes.push(node);
    if (node.attrs.id) ids.add(node.attrs.id);
    if (node.attrs.style) css.push(`x{${node.attrs.style}}`);
    if (node.tag === 'style') css.push(node.children.map((c) => c.text).join(''));
    if (node.tag === 'script') code.push(node.children.map((c) => c.text).join(''));
    if (node.tag !== 'template') node.children.forEach(walk);
  })(root);
  const up = (node, test) => { for (let n = node.parent; n; n = n.parent) if (test(n)) return n; return null; };
  const control = (n) => n.tag === 'button' || (n.tag === 'a' && 'href' in n.attrs);
  const chosen = {};
  for (const n of nodes) {
    if ((control(n) || (['input', 'select', 'textarea'].includes(n.tag) && n.attrs.type !== 'hidden')) && up(n, control)) hit('control-in-control', `<${n.tag}> inside <${up(n, control).tag}>`);
    if (n.tag === 'li' && !['ul', 'ol', 'menu', 'template'].includes(n.parent.tag)) hit('loose-item', `<li> inside <${n.parent.tag}>`);
    if (['td', 'th'].includes(n.tag) && !up(n, (p) => p.tag === 'table')) hit('loose-item', `<${n.tag}> outside a table`);
    // A closed menu may name a list that is only built when it opens
    const closed = 'aria-expanded' in n.attrs && n.attrs['aria-expanded'] !== 'true';
    for (const name of REFERENCES) if (!(closed && name === 'aria-controls')) for (const id of (n.attrs[name] ?? '').split(/\s+/).filter(Boolean)) if (!ids.has(id)) hit('lost-reference', `<${n.tag} ${name}="${id}">`);
    if (n.tag === 'input' && n.attrs.type?.toLowerCase() === 'radio' && 'checked' in n.attrs && n.attrs.name) {
      const form = up(n, (p) => p.tag === 'form'), key = `${n.attrs.name}\0${nodes.indexOf(form)}`;
      if ((chosen[key] = (chosen[key] ?? 0) + 1) > 1) hit('two-chosen', `radio "${n.attrs.name}"`);
    }
    if (n.tag === 'select' && !('multiple' in n.attrs) && nodes.filter((o) => o.tag === 'option' && 'selected' in o.attrs && up(o, (p) => p === n)).length > 1) hit('two-chosen', `<select ${n.attrs.name ?? n.attrs.id ?? ''}>`);
    if (n.tag === 'table') {
      // a cell with rowspan also fills the rows under it; rowspan="0" goes to the end
      const rows = nodes.filter((r) => r.tag === 'tr' && up(r, (p) => p.tag === 'table') === n), left = [], widths = new Set();
      for (const row of rows) {
        let width = left.filter((l) => l > 0).length;
        for (let i = 0; i < left.length; i++) left[i]--;
        for (const cell of row.children.filter((c) => c.tag === 'td' || c.tag === 'th')) {
          const wide = Number(cell.attrs.colspan) || 1, tall = cell.attrs.rowspan === '0' ? Infinity : Number(cell.attrs.rowspan) || 1;
          width += wide;
          for (let i = 0; i < wide; i++) left.push(tall - 1);
        }
        // an empty row waits for a script to fill it
        if (width) widths.add(width);
      }
      if (widths.size > 1) hit('uneven-table', `rows of ${[...widths].join(' and ')} cells`);
    }
    if (!['script', 'style', 'template'].includes(n.tag) && !up(n, (p) => ['code', 'pre', 'kbd', 'samp'].includes(p.tag)) && !['code', 'pre', 'kbd', 'samp'].includes(n.tag)) {
      for (const t of [...n.children.filter((c) => c.text !== undefined).map((c) => c.text), ...SHOWN.map((a) => n.attrs[a] ?? '')]) if (HOLE.test(t)) hit('raw-value', t.trim().slice(0, 60));
    }
  }
  const styles = css.join('\n').replace(/\/\*[^]*?\*\//g, ''), scripts = code.join('\n');
  // Set anywhere counts, also from a script: a quiet check that is right beats a loud one
  const set = new Set([...`${styles}`.matchAll(/(--[\w-]+)\s*:/g), ...scripts.matchAll(/(--[\w-]+)/g), ...styles.matchAll(/@property\s+(--[\w-]+)/g)].map((m) => m[1]));
  const files = nodes.some((n) => n.tag === 'link' && /stylesheet/i.test(n.attrs.rel ?? '')) || /@import/.test(styles);
  if (!files) {
    for (const name of new Set([...styles.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)].map((m) => m[1]))) if (!set.has(name)) hit('unset-variable', name);
    const frames = new Set([...styles.matchAll(/@(?:-webkit-)?keyframes\s+["']?([\w-]+)/g)].map((m) => m[1]));
    for (const [, property, value] of styles.matchAll(/[{;\s](?:-webkit-)?(animation|animation-name)\s*:\s*([^;}]+)/g)) {
      let plain = value.replace(/!important/, '');
      while (/\([^()]*\)/.test(plain)) plain = plain.replace(/[\w-]*\([^()]*\)/g, ' ');
      for (const one of plain.split(',')) {
        const names = one.trim().split(/\s+/).filter((w) => /^-?[a-z_][\w-]*$/i.test(w) && !KEYWORDS.has(w.toLowerCase()));
        for (const name of names) if (!frames.has(name) && !scripts.includes(name)) hit('lost-animation', `${property}: ${name}`);
      }
    }
  }
  return Object.values(found);
}

if (isMain(import.meta.url)) {
  const usage = 'Usage: node evals/kit/faults.mjs <out folder of run.mjs | page.html>', o = options(process.argv.slice(2), { usage }), target = o._[0];
  if (o._.length !== 1 || !existsSync(target)) stop(usage);
  if (statSync(target).isFile()) {
    const list = faults(readFileSync(target, 'utf8'));
    for (const f of list) console.log(`${f.id} ×${f.count}: ${FAULTS[f.id].what} · ${f.first}`);
    console.log(`${list.length} of ${Object.keys(FAULTS).length} kinds of fault`);
  } else {
    const out = resolve(target), all = {};
    let onScreen = 0;
    for (const b of builds(out).filter((r) => r.page)) {
      const source = readFileSync(join(b.dir, 'work', b.page), 'utf8'), saved = join(out, 'shots', b.name, 'page.html');
      if (existsSync(saved)) onScreen++;
      all[b.name] = faults(existsSync(saved) ? readFileSync(saved, 'utf8') : source, source);
      console.log(`${b.name}: ${all[b.name].length ? all[b.name].map((f) => f.id).join(', ') : 'none'}`);
    }
    writeFileSync(join(out, 'faults.json'), `${JSON.stringify(all, null, 2)}\n`);
    console.log(`${Object.keys(all).length} pages read, ${onScreen} of them as they stood on the screen${onScreen < Object.keys(all).length ? '. In the others, what a script adds was not checked' : ''}`);
  }
}
