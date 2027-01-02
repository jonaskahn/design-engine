#!/usr/bin/env node
// design-engine · controls
// Finds controls that do nothing and buttons that don't answer a press (UX-H15). Node >= 18, no dependencies.
//
// Usage:
//   node controls.mjs [paths...] [--click] [--json]
//
// Read as text, always: a web page's buttons, links, sliders and switches against its own scripts and styles, React, Vue,
// Svelte and Astro markup against its handlers, and empty handlers in SwiftUI, Compose and Flutter. In doubt it stays
// quiet: a page that loads a script it can't read, a spread of props or a part that hands its own handler down.
//
// `--click` also loads each web page in jsdom, when the project already has it, and uses every control once: what changes
// nothing is dead. It runs the page's own scripts inside jsdom, which is no sandbox: use it on the project's own pages.
// jsdom loads no picture or font and draws no canvas, so stand-ins answer for them, and a page that waits for them still
// draws. It fetches nothing, installs nothing and writes nothing. A page that draws itself by script is only checked this way.
//
// Exit code: 1 when a control is dead or has no pressed state. 2: a wrong path, no file to read, or a page not checked:
// its scripts draw buttons and none appeared.

import { existsSync, statSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { walk, readText, codeOf, tagsIn, TEST_FILE } from './slop-scan.mjs';

const PAGES = new Set(['.html', '.htm']);
const MARKUP = new Set(['.jsx', '.tsx', '.vue', '.svelte', '.astro']);
const NATIVE = new Set(['.swift', '.kt', '.dart']);
const ROLES = /^(?:button|tab|switch|checkbox|radio|slider|menuitem|menuitemradio|menuitemcheckbox|option|link)$/;
// a mockup carries its pictures and fonts inside, far over the scanner's limit for a source file
const MAX_PAGE = 16 * 1024 * 1024;
const VOID = /^(?:input|img|br|hr|meta|link|source|area|base|col|embed|track|wbr)$/;
const HANDLER = /(?:^|\s)(?:on[A-Za-z]+|@[\w.:-]+|v-on(?::[\w.-]+)?|on:[a-z]+|\([a-z]+\)|x-on:[\w.-]+|hx-[a-z-]+)\s*=|(?:^|\s)(?:bind:[\w-]+|ref)(?=[\s=]|$)/;
// a script that makes buttons: where none appears, the page did not draw and nothing was checked
const DRAWS = /<button\b|<input\b[^>]*\btype=\\?["']?(?:range|button|submit)\b|createElement\(\s*['"`](?:button)['"`]/i;
const DEAD_HREF = /^(?:|#|#!|javascript:\s*(?:void\s*\(?\s*0?\s*\)?)?;?)$/i;

const value = (attrs, name) => {
  const m = new RegExp(`(?:^|\\s)${name}(?:\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{([^}]*)\\}|([^\\s>]+)))?(?=\\s|$|/)`, 'i').exec(attrs);
  return m ? m[1] ?? m[2] ?? m[3] ?? m[4] ?? '' : null;
};
const has = (attrs, name) => value(attrs, name) !== null;
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const lineOf = (text, i) => text.slice(0, i).split('\n').length;
const local = (ref, page) => {
  if (/^(?:[a-z]+:|\/\/)/i.test(ref)) return null;
  const file = resolve(dirname(page), ref.replace(/[?#].*$/, '').replace(/^\//, ''));
  return existsSync(file) && statSync(file).isFile() ? file : null;
};

// the page's own scripts and styles; `hidden` is true when some of them can't be read here
export function sources(html, page) {
  const out = { scripts: [], styles: [], hidden: { script: false, style: false }, module: false };
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const type = value(m[1], 'type') ?? '';
    if (type === 'module') out.module = true;
    if (/json|template/i.test(type)) continue;
    const src = value(m[1], 'src');
    if (src === null) out.scripts.push(m[2]);
    else if (local(src, page)) out.scripts.push(readText(local(src, page)));
    else out.hidden.script = true;
  }
  for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) out.styles.push(m[1]);
  for (const m of html.matchAll(/<link\b([^>]*)>/gi)) {
    if (!/\bstylesheet\b/i.test(value(m[1], 'rel') ?? '')) continue;
    const file = local(value(m[1], 'href') ?? '', page);
    if (file) out.styles.push(readText(file)); else out.hidden.style = true;
  }
  return out;
}

// [{ tag, attrs, index, inner, above: [{ tag, attrs }] }], one for every element that reads as a control
export function controlsIn(text) {
  const out = [], open = [];
  const tags = tagsIn(text);
  for (const [k, t] of tags.entries()) {
    if (t.close) {
      const at = open.map((o) => o.tag).lastIndexOf(t.tag);
      if (at >= 0) open.length = at;
      continue;
    }
    const role = value(t.attrs, 'role') ?? '', type = (value(t.attrs, 'type') ?? '').toLowerCase();
    const control = /^(?:button|a)$/.test(t.tag) || ROLES.test(role) || (t.tag === 'input' && /^(?:button|submit|reset|range)$/.test(type));
    if (control) {
      const end = t.self ? null : tags.slice(k + 1).find((x) => x.close && x.tag === t.tag);
      const inner = end ? text.slice(t.end + 1, end.index).replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
      out.push({ tag: t.tag, attrs: t.attrs, index: t.index, inner, above: open.slice() });
    }
    if (!t.self && !VOID.test(t.tag)) open.push({ tag: t.tag, attrs: t.attrs });
  }
  return out;
}

const label = (c) => {
  const name = value(c.attrs, 'aria-label') || c.inner || value(c.attrs, 'value') || value(c.attrs, 'title') || value(c.attrs, 'id') || value(c.attrs, 'class') || '';
  return `<${c.tag}> ${String(name).slice(0, 48)}`.trim();
};

// works with no script of the project's own
function byItself(c) {
  const a = c.attrs, type = (value(a, 'type') ?? '').toLowerCase();
  if (has(a, 'disabled') || value(a, 'aria-disabled') === 'true' || value(a, 'aria-hidden') === 'true') return true;
  if (HANDLER.test(a) || /\{\s*\.\.\./.test(a)) return true;
  if (['popovertarget', 'commandfor', 'formaction', 'form', 'download'].some((n) => has(a, n))) return true;
  if (c.tag === 'a') { const href = value(a, 'href') ?? value(a, ':href') ?? value(a, '[href]'); return href !== null && !DEAD_HREF.test(href.trim()); }
  if (type === 'submit' || type === 'reset') return true;
  const inForm = c.above.some((p) => p.tag === 'form');
  return inForm && (c.tag === 'input' ? type === 'range' : c.tag === 'button' && type !== 'button');
}

// does any script say something that picks this control out? Tolerant on purpose.
function hooked(c, script) {
  const a = c.attrs;
  const said = (re) => new RegExp(re).test(script);
  const quoted = (s) => s && s.length <= 60 && said(`(['"\`])${escape(s)}\\1|(['"\`])[^'"\`\\n]*=\\s*["']?${escape(s)}["']?\\]`);
  const key = (s) => /^[A-Za-z_]\w*$/.test(s) && said(`[{,]\\s*${s}\\s*:`);
  // a script that takes every button as it is: nothing to say about any one of them
  if (said(`(?:querySelectorAll|getElementsByTagName)\\(\\s*(['"\`])\\s*(?:${c.tag}|\\[role[^\\]]*\\])\\s*\\1`)) return true;
  const id = value(a, 'id');
  if (id && said(`(['"\`#])${escape(id)}(?![\\w-])`)) return true;
  for (const cls of (value(a, 'class') ?? '').split(/\s+/).filter(Boolean)) if (said(`\\.${escape(cls)}(?![\\w-])|(['"\`])${escape(cls)}\\1`)) return true;
  for (const m of a.matchAll(/(?:^|\s)data-([\w-]+)/g)) if (said(`data-${m[1]}(?![\\w-])|dataset(?:\\.|\\[['"])${m[1].replace(/-(\w)/g, (_, x) => x.toUpperCase())}(?![\\w])`)) return true;
  for (const s of [value(a, 'name'), value(a, 'aria-label'), value(a, 'title'), c.inner]) if (s && (quoted(s) || key(s))) return true;
  for (const p of c.above) {
    const names = [value(p.attrs, 'id') && `#${value(p.attrs, 'id')}`, ...(value(p.attrs, 'class') ?? '').split(/\s+/).filter(Boolean).map((x) => `.${x}`)].filter(Boolean);
    if (names.some((n) => said(`['"\`][^'"\`\\n]*${escape(n)}(?![\\w-])[^'"\`\\n]*[\\s>](?:${c.tag}\\b|\\[role)`))) return true;
  }
  return false;
}

// the compounds that a pressed rule asks for: `.bar button:active` → button
function pressRules(css) {
  const out = [];
  for (const m of css.replace(/\/\*[\s\S]*?\*\//g, ' ').matchAll(/([^{}]+)\{/g)) {
    if (m[1].trim().startsWith('@')) continue;
    for (const selector of m[1].split(/,(?![^()]*\))/)) {
      for (const part of selector.trim().split(/\s*[>+~]\s*|\s+/)) {
        if (/:active\b|\[data-pressed|\.(?:is-)?pressed\b/.test(part)) out.push(part.replace(/::?[\w-]+(?:\([^)]*\))?/g, '').replace(/\[data-pressed[^\]]*\]|\.(?:is-)?pressed\b/g, ''));
      }
    }
  }
  return out;
}
function matches(compound, el) {
  const tag = /^[a-z][\w-]*/i.exec(compound)?.[0];
  if (tag && tag.toLowerCase() !== el.tag) return false;
  const classes = (value(el.attrs, 'class') ?? '').split(/\s+/);
  if ([...compound.replace(/\[[^\]]*\]/g, '').matchAll(/\.([\w-]+)/g)].some(([, c]) => !classes.includes(c))) return false;
  if ([...compound.replace(/\[[^\]]*\]/g, '').matchAll(/#([\w-]+)/g)].some(([, i]) => value(el.attrs, 'id') !== i)) return false;
  return [...compound.matchAll(/\[([\w-]+)(?:[~|^$*]?=\s*["']?([^\]"']*)["']?)?\]/g)].every(([, name, want]) => has(el.attrs, name) && (want === undefined || value(el.attrs, name).includes(want)));
}
const pressable = (c) => c.tag === 'button' || /^(?:button|tab)$/.test(value(c.attrs, 'role') ?? '') || (c.tag === 'input' && /^(?:button|submit|reset)$/i.test(value(c.attrs, 'type') ?? ''));

// one web page: controls that no script picks out, and buttons that no style presses
export function checkPage(raw, page) {
  const code = codeOf(raw, '.html');
  const { scripts, styles, hidden } = sources(code, page);
  const text = code.replace(/(<(script|style)\b[^>]*>)([\s\S]*?)(<\/\2>)/gi, (_, a, n, body, z) => a + body.replace(/[^\n]/g, ' ') + z);
  const script = scripts.join('\n'), css = styles.join('\n');
  const press = pressRules(css), dead = [], flat = [];
  const all = controlsIn(text);
  for (const c of all) {
    // inside a screen that is shown as a picture
    if (c.above.some((p) => value(p.attrs, 'aria-hidden') === 'true')) continue;
    const at = { line: lineOf(text, c.index), control: label(c) };
    if (!byItself(c) && !hidden.script && !hooked(c, script)) dead.push({ ...at, why: script.trim() ? 'no script mentions it' : 'the page has no script' });
    if (css.trim() && !hidden.style && pressable(c) && !has(c.attrs, 'disabled') && !/(?:^|\s)[\w-]*active:/.test(value(c.attrs, 'class') ?? '') && !press.some((p) => [c, ...c.above].some((el) => matches(p, el)))) flat.push(at);
  }
  return { controls: all.length, dead, flat };
}

// markup in a framework: the handler is on the element, or it is not there
export function checkMarkup(raw, ext) {
  const code = codeOf(raw, ext);
  const text = ext === '.vue' || ext === '.svelte' || ext === '.astro' ? code.replace(/(<(script|style)\b[^>]*>)([\s\S]*?)(<\/\2>)/gi, (_, a, n, body, z) => a + body.replace(/[^\n]/g, ' ') + z) : code;
  const dead = [];
  // a script in the same file may pick the element out itself
  const own = ext === '.astro' || ext === '.svelte' || ext === '.vue' ? [...code.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join('\n') : '';
  const all = controlsIn(text).filter((c) => c.tag === 'button' || c.tag === 'a');
  for (const c of all) {
    // `<Menu.Trigger asChild><button>`: a part around it hands the handler down
    const parent = c.above.at(-1);
    if (parent && (/^[A-Z]|\./.test(parent.tag) || /\basChild\b/.test(parent.attrs))) continue;
    if (byItself(c) || (own && hooked(c, own))) continue;
    if (c.tag === 'a' && value(c.attrs, 'href') === null) continue;
    dead.push({ line: lineOf(text, c.index), control: label(c), why: 'no handler' });
  }
  for (const m of text.matchAll(/(?:\bon[A-Z]\w*\s*=\s*\{\s*(?:async\s*)?(?:\(\s*\w*\s*\)|\w+)\s*=[>\uE000]\s*(?:\{\s*\}|null|undefined)\s*\}|(?:@click|v-on:click)\s*=\s*""|\bon:?click\s*=\s*\{\s*\(\s*\)\s*=>\s*\{\s*\}\s*\})/g)) {
    dead.push({ line: lineOf(text, m.index), control: m[0].replace(/\s+/g, ' ').slice(0, 48), why: 'empty handler' });
  }
  return { controls: all.length, dead, flat: [] };
}

const EMPTY = {
  '.kt': /\bon(?:Click|CheckedChange|ValueChange|Select)\s*=\s*\{\s*(?:\w+\s*->\s*)?\}/g,
  '.swift': /\bButton\s*\([^()]*\)\s*\{\s*\}|\bButton\s*\([^()]*?action\s*:\s*\{\s*\}|\bButton\s*\{\s*\}\s*label\s*:|\.onTapGesture\s*\{\s*\}/g,
  '.dart': /\bon(?:Pressed|Tap|Changed)\s*:\s*\([^()]*\)\s*(?:async\s*)?\{\s*\}/g,
};
export function checkNative(raw, ext) {
  const code = codeOf(raw, ext), dead = [];
  for (const m of code.matchAll(EMPTY[ext])) {
    const before = code.slice(0, m.index);
    // a preview draws a screen with handlers that go nowhere, on purpose
    const head = ext === '.kt' ? before.slice(Math.max(0, before.lastIndexOf('\n}'))) : before.slice(Math.max(before.lastIndexOf('#Preview'), before.lastIndexOf('PreviewProvider')));
    if (ext === '.kt' ? /@Preview\b/.test(head) : /^(?:#Preview|PreviewProvider)/.test(head) && !/\n\}/.test(head)) continue;
    dead.push({ line: lineOf(code, m.index), control: m[0].replace(/\s+/g, ' ').slice(0, 48), why: 'empty handler' });
  }
  return { controls: dead.length, dead, flat: [] };
}

// ---------- --click: use every control once in jsdom ----------

const USED = 'button,a,input[type=button],input[type=submit],input[type=reset],input[type=range],[role=button],[role=tab],[role=switch],[role=checkbox],[role=radio],[role=slider],[role=menuitem],[role=option]';

export function loadJsdom(from = process.cwd()) {
  try { return createRequire(join(resolve(from), 'controls.js'))('jsdom'); } catch { return null; }
}

// the page with its local scripts inside and its pictures and fonts cut short, so that it loads fast and fetches nothing
function standalone(raw, page) {
  let n = 0;
  return raw
    .replace(/data:(?:image|font|video|audio)\/[\w.+-]+;base64,[A-Za-z0-9+/=]+/g, () => `data:,${n++}`)
    .replace(/<script\b([^>]*)>\s*<\/script>/gi, (all, attrs) => {
      const file = value(attrs, 'src') === null ? null : local(value(attrs, 'src'), page);
      return file ? `<script>${readText(file).replace(/<\/script/gi, '<\\/script')}</script>` : all;
    });
}

// what jsdom never does, answered at once: pictures and fonts arrive, a canvas takes what is drawn on it
function standIns(w, drew) {
  const later = (done) => w.setTimeout(done, 0);
  const picture = w.HTMLImageElement.prototype;
  Object.defineProperty(picture, 'src', { configurable: true, get() { return this.getAttribute('src') ?? ''; }, set(v) { this.setAttribute('src', v); later(() => this.dispatchEvent(new w.Event('load'))); } });
  for (const [name, answer] of [['complete', true], ['naturalWidth', 100], ['naturalHeight', 100]]) Object.defineProperty(picture, name, { configurable: true, get: () => answer });
  picture.decode = () => Promise.resolve();
  w.createImageBitmap ??= () => Promise.resolve({ width: 100, height: 100, close() {} });
  const pixels = (width, height) => ({ width, height, data: new w.Uint8ClampedArray(Math.max(0, Math.min(width * height * 4, 4e6)) || 0) });
  const PAINTS = /^(?:drawImage|putImageData|fill|fillRect|fillText|stroke|strokeRect|strokeText|clearRect)$/;
  const contexts = new WeakMap();
  w.HTMLCanvasElement.prototype.getContext = function getContext() {
    if (contexts.has(this)) return contexts.get(this);
    const kept = { canvas: this };
    const context = new Proxy(kept, {
      get: (_, key) => {
        if (key in kept) return kept[key];
        if (key === 'getImageData') return (x, y, width, height) => pixels(width, height);
        if (key === 'createImageData') return pixels;
        if (key === 'measureText') return () => ({ width: 0 });
        if (typeof key !== 'string' || key === 'then') return undefined;
        return () => { if (PAINTS.test(key)) drew(); return context; };
      },
    });
    context.addColorStop = () => {};
    contexts.set(this, context);
    return context;
  };
  w.HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
  w.HTMLCanvasElement.prototype.toBlob = (done) => later(() => done(new w.Blob([])));
  Object.defineProperty(w.document, 'fonts', { configurable: true, value: { ready: Promise.resolve(), load: () => Promise.resolve([]), check: () => true, add() {}, addEventListener() {}, removeEventListener() {} } });
  w.FontFace ??= class { load() { return Promise.resolve(this); } };
  w.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} };
  w.IntersectionObserver ??= class { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } };
}

const pause = (ms) => new Promise((done) => setTimeout(done, ms));
const drawn = (d) => [...d.querySelectorAll(USED)].filter((el) => el.localName !== 'a' || el.hasAttribute('role')).length;

async function use(jsdom, html, i, draws = false) {
  const { JSDOM, VirtualConsole } = jsdom, effects = [], errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', (e) => errors.push(String(e.message)));
  // a promise that the page drops reaches this process and would end the whole run
  const dropped = (e) => errors.push(String(e?.message ?? e));
  process.on('unhandledRejection', dropped);
  let painted = 0;
  const dom = new JSDOM(html, {
    url: 'http://localhost/page.html', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole,
    beforeParse(w) {
      const note = (what) => function noted() { effects.push(what); return Promise.resolve(); };
      for (const name of ['scrollTo', 'scrollBy', 'scroll', 'open', 'alert', 'confirm', 'prompt', 'print']) w[name] = note(name);
      for (const name of ['scrollIntoView', 'scrollTo', 'scrollBy']) w.Element.prototype[name] = note(name);
      for (const name of ['showModal', 'show', 'close']) if (w.HTMLDialogElement) w.HTMLDialogElement.prototype[name] = note(name);
      for (const name of ['play', 'pause']) w.HTMLMediaElement.prototype[name] = note(name);
      standIns(w, () => painted++);
      w.matchMedia ??= (query) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
      Object.defineProperty(w.navigator, 'share', { value: note('share'), configurable: true });
      Object.defineProperty(w.navigator, 'vibrate', { value: note('vibrate'), configurable: true });
      Object.defineProperty(w.navigator, 'clipboard', { value: { writeText: note('copy'), write: note('copy') }, configurable: true });
    },
  });
  const w = dom.window, d = w.document;
  try {
    await new Promise((done) => (d.readyState === 'complete' ? done() : w.addEventListener('load', done)));
    // let the page draw: until it stops changing, longer while a button it should draw is still missing
    let changes = 0;
    const start = new w.MutationObserver((list) => { changes += list.length; });
    start.observe(d.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
    for (let n = 0, seen = -1; n < 50; n++) {
      const waiting = draws && !drawn(d);
      if (!waiting && (n >= 10 || seen === changes + painted)) break;
      seen = changes + painted;
      await pause(20);
    }
    start.disconnect();
    // a page that paints on its own would make every control look alive
    const still = painted;
    if (still) await pause(40);
    const restless = painted !== still;
    const all = [...d.querySelectorAll(USED)];
    if (i === null) return { count: all.length, drawn: drawn(d), errors };
    const el = all[i];
    if (!el) return { skip: true };
    const words = el.cloneNode(true);
    for (const x of words.querySelectorAll('svg,style,script')) x.remove();
    const name = `<${el.localName}> ${(el.getAttribute('aria-label') || words.textContent.trim() || el.getAttribute('value') || el.id || el.getAttribute('class') || '').replace(/\s+/g, ' ').trim().slice(0, 48)}`.trim();
    const role = el.getAttribute('role'), href = el.getAttribute('href');
    // switched off and saying so, or the one already chosen
    if (el.disabled || el.closest('[aria-disabled=true],[aria-hidden=true],[inert]')) return { skip: true };
    // one of a group of which one is always pressed: pressing it again changes nothing, and should
    if (el.getAttribute('aria-pressed') === 'true' && el.parentElement?.querySelectorAll(':scope > [aria-pressed]').length > 1) return { skip: true };
    if ((el.hasAttribute('aria-current') && el.getAttribute('aria-current') !== 'false') || (/^(?:tab|radio|option|menuitemradio)$/.test(role) && (el.getAttribute('aria-selected') === 'true' || el.getAttribute('aria-checked') === 'true'))) return { skip: true };
    if (href !== null && !DEAD_HREF.test(href.trim()) && !(href.startsWith('#') && !d.getElementById(href.slice(1)) && !d.getElementsByName(href.slice(1)).length)) return { name };
    const state = () => [...d.querySelectorAll('input,select,textarea')].map((f) => `${f.value}${f.checked}`).join('|') + w.location.href + w.history.length;
    const watch = new w.MutationObserver((list) => effects.push(...list.map((m) => m.type)));
    effects.length = 0;
    const paintedBefore = painted;
    watch.observe(d.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
    const range = el.localName === 'input' && el.type === 'range';
    if (range) el.value = el.value === (el.max || '100') ? el.min || '0' : el.max || '100';
    const before = state(), fire = (type, Event = w.MouseEvent, more = {}) => el.dispatchEvent(new Event(type, { bubbles: true, cancelable: true, ...more }));
    if (range) { fire('input', w.Event); fire('change', w.Event); }
    else {
      for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) fire(type);
      el.click();
      if (role === 'slider') fire('keydown', w.KeyboardEvent, { key: 'ArrowRight' });
    }
    await pause(40);
    effects.push(...watch.takeRecords().map((m) => m.type));
    if (!restless && painted !== paintedBefore) effects.push('paint');
    const moved = d.activeElement && d.activeElement !== d.body && d.activeElement !== el;
    return effects.length || moved || state() !== before ? { name } : { name, dead: true };
  } finally {
    w.close();
    // a dropped promise is reported only after the present turn
    await new Promise((done) => setImmediate(done));
    process.off('unhandledRejection', dropped);
  }
}

export async function clickPage(jsdom, raw, page) {
  const html = standalone(raw, page);
  const draws = DRAWS.test(sources(codeOf(raw, '.html'), page).scripts.join('\n'));
  const first = await use(jsdom, html, null, draws);
  const { count, errors } = first;
  const dead = [];
  let clicked = 0;
  for (let i = 0; i < count; i++) {
    const r = await use(jsdom, html, i, draws);
    if (r.skip) continue;
    clicked++;
    if (r.dead) dead.push({ control: r.name, why: 'used it, nothing changed' });
  }
  return { count, clicked, dead, unchecked: draws && !first.drawn, errors: [...new Set(errors)] };
}

// ---------- main ----------

async function main(args) {
  const click = args.includes('--click'), json = args.includes('--json');
  const wrong = args.find((a) => a.startsWith('--') && !['--click', '--json', '--help'].includes(a));
  if (wrong) { console.error(`Nothing was read: unknown option ${wrong}.`); return 2; }
  if (args.includes('--help')) { console.log('node controls.mjs [paths...] [--click] [--json]\nDead controls and buttons with no pressed state (UX-H15).'); return 0; }
  const paths = args.filter((a) => !a.startsWith('--'));
  const files = [];
  for (const p of paths.length ? paths : ['.']) {
    if (!existsSync(p)) { console.error(`Nothing was read: ${p} does not exist.`); return 2; }
    if (statSync(p).isFile()) files.push(resolve(p)); else walk(resolve(p), files, true, false, MAX_PAGE);
  }
  const jsdom = click ? loadJsdom() : null;
  const notes = [], results = [];
  if (click && !jsdom) notes.push('--click did not run: this project has no jsdom. Press each control yourself, or report "controls not clicked".');
  for (const file of files) {
    const ext = extname(file).toLowerCase(), rel = relative(process.cwd(), file) || file;
    if (TEST_FILE.test(rel) || !(PAGES.has(ext) || MARKUP.has(ext) || NATIVE.has(ext))) continue;
    const raw = readText(file);
    const found = PAGES.has(ext) ? checkPage(raw, file) : MARKUP.has(ext) ? checkMarkup(raw, ext) : checkNative(raw, ext);
    if (PAGES.has(ext)) {
      const { hidden, module, scripts } = sources(codeOf(raw, '.html'), file);
      if (hidden.script) notes.push(`${rel}: loads a script that is not here, so its controls were not read against scripts.`);
      if (jsdom) {
        if (module) notes.push(`${rel}: not clicked, jsdom runs no module script.`);
        else {
          const r = await clickPage(jsdom, raw, file);
          // what was pressed and did something is not dead, whatever the text said
          found.dead = r.dead.map((d) => ({ ...d, line: null }));
          found.controls = r.count;
          found.clicked = r.clicked;
          found.unchecked = r.unchecked;
          if (r.unchecked) notes.push(`${rel}: not checked, its scripts draw buttons and none appeared.`);
          if (r.errors.length) notes.push(`${rel}: script error while loading or clicking: ${r.errors[0].slice(0, 120)}`);
          if (hidden.script) notes.push(`${rel}: clicked without that script.`);
        }
      } else if (!found.controls && scripts.length) notes.push(`${rel}: no control in its markup; if a script draws them, only --click can check them.`);
    }
    results.push({ file: rel, ...found });
  }
  if (!results.length) { console.error('Nothing was read: no page or screen file in these paths.'); return 2; }
  const sum = (key) => results.reduce((n, r) => n + r[key].length, 0), dead = sum('dead'), flat = sum('flat');
  const clicked = results.reduce((n, r) => n + (r.clicked ?? 0), 0);
  const unchecked = results.filter((r) => r.unchecked).length;
  if (json) { console.log(JSON.stringify({ files: results.length, dead, flat, clicked, unchecked, notes, results }, null, 2)); }
  else {
    for (const r of results) {
      for (const d of r.dead) console.log(`DEAD   ${r.file}${d.line ? `:${d.line}` : ''}  ${d.control}  (${d.why})`);
      for (const f of r.flat) console.log(`PRESS  ${r.file}:${f.line}  ${f.control}  (no pressed state)`);
    }
    for (const n of notes) console.log(`NOTE   ${n}`);
    console.log(`\nFiles ${results.length} · dead controls ${dead} · no pressed state ${flat} · clicked ${clicked}${unchecked ? ` · pages not checked ${unchecked}` : ''}`);
    if (!clicked) console.log('Read as text only: a control that a script mentions may still do nothing.');
  }
  return dead || flat ? 1 : unchecked ? 2 : 0;
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) process.exitCode = await main(process.argv.slice(2));
