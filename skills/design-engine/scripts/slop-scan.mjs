#!/usr/bin/env node
// design-engine · slop-scan
// Deterministic scan for unchosen AI-default tells and checkable UX rules in UI source.
// Node >= 18, no dependencies. It catches what a regex can catch. It never proves a page is
// good: the visual pass and the second look in checks/quick-check.md still run.
//
// Usage:
//   node slop-scan.mjs [paths...] [--design <DESIGN.md>] [--json] [--max-soft <n>] [--rules] [--tables] [--waivers]
//                      [--changed[=<git ref>]] [--github]
//                      [--density compact|regular|comfortable] [--measures <measures.json>]
//                      [--range safe|distinct|bold] [--screen <docs/designs/screens/x.md>]
//                      [--baseline <before.json>] [--platform web|ios|android|macos|windows|gnome|kde]
//
// Read as code: comments, log calls and thrown messages are never judged. In a folder, test files (*.test.*, __tests__/,
// tests/, *.stories.*) and build output are left out; name a test file to scan it. In doubt it stays quiet: a list row,
// a joined box or a part that may name itself is left to the visual pass. How often it is right: evals/accuracy in the repo.
//
// `--changed` reads only the files that git reports as changed or new (`--changed=origin/main` in a pull request), inside
// the given paths. `--github` prints Floor and Hard as `::error`, Soft as `::warning`, so GitHub shows them beside the code.
//
// Tiers: floor (rules/base.md → Floors, never lifted) · hard · soft · cal (calibrating: reported,
// never counted toward soft, the stack, or --max-soft).
// Waivers (a waived finding is reported, not counted):
//   - inline: a comment containing `slop-ok: <rule-id>[, <rule-id>]` covers its own line and the next line of code, one
//     match at a time also where a rule groups its matches; for a whole project, use the ledger below
//     (a family prefix works too: `one-sided` covers every one-sided rule). A Hard rule needs a reason: `slop-ok: <id> — <reason>`
//   - DESIGN.md: items under "Deliberate exceptions" in `## Anti-slop ledger`, written as
//       - `<rule-id>`: <value> — <reason> · <source> · <date>
//     A Hard finding is waived only when <source> is `user` or `locked` (rules/base.md → Precedence).
//     (`: <value>` is optional and narrows the waiver, e.g. `font-reflex`: Inter)
//   - values: colors in the front matter, and in the token files DESIGN.md names, are what ◐ `off-token-color` compares with
//   - fonts named in DESIGN.md front matter (`fontFamily:`) are recorded choices, never flagged
//   - project switches come only from the DESIGN.md front matter `settings:` block:
//       icon-set: <name>       a recorded choice (no `icon-reflex`); `platform` = one native set per target
//                              (no `mixed-icon-sets` across targets, elements/icons.md → Per target)
//       icons: none|essential|balanced|rich   placement density (default balanced)
//       borders: structural|strict             strict flags authored row dividers, and makes every one-sided line Hard
//       range: safe|distinct|bold              bold raises the soft stack threshold from 3 to 4
//       text-direction: ltr + rtl              rtl turns on `rtl-physical`
//       density: compact|regular|comfortable   picks the COMFORT row below (default regular)
//       breakpoints: [640, 1024, 1280]         the project's widths in px; turns on `off-scale-breakpoint`
//       look: native|reference|custom|mixed     idiom rules (`idiom-leakage`, `fake-glass-native`,
//       look-scope: [controls, chrome]          `platform-icon-leak`) are reported, not counted, under a custom
//                                              look or a mixed look whose custom layers they touch
//                                              (rules/anti-slop.md → Hard tells, item 5)
//     Range precedence: --range > `range:` in the --screen file's front matter > settings > distinct.
//     --density overrides density for one run. --measures reads rendered values.
//     --baseline reads the regions measured before the edit and compares them with the --measures regions
//     (◐ `layout-drift`), and what the first view shows (◐ `first-view-loss`).
//     --platform names the platform an HTML preview stands for (default web): it sets the TARGET row for
//     ◐ `rendered-target` (an element's own [data-platform] in the measures wins) and turns on Hard `platform-icon-leak`.
//   - floor rules ignore the ledger: a floor can't be chosen. An inline `slop-ok: <id> — <reason>`
//     with a reason records a detector false positive; without a reason it waives nothing.
//   - `--waivers` lists the comments and ledger lines that match nothing any more in what was scanned
//
// Cascade (rules/build.md → Screen is the truth): one project-wide pass pairs each reset or global rule (a bare
//   element or `*` subject) with the component rules it can land on, from the markup when there is markup, and
//   decides the winner by !important, specificity and order in one file. A reset that takes a box's padding under
//   its floor is Hard `cascade-floor`; other lost values are ◐ `cascade-override`; inline style="" over a
//   component rule is ◐ `inline-override`. Rendered `layer` items in --measures add ◐ `layer-contrast`.
//   This is the fast static pre-check; the probe reads the winners from the rendered page.
//
// Exit code: 1 when an unwaived floor or hard finding exists, or soft findings exceed --max-soft.
// Exit code 2: a wrong option or path (a --design, --measures, --baseline or --screen file that is not there), or no file to scan. Nothing scanned is never a clean result.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { basename, dirname, join, extname, relative, resolve, sep } from 'node:path';

const WEB = new Set(['.css', '.scss', '.sass', '.less', '.html', '.htm', '.jsx', '.tsx', '.js', '.mjs', '.ts', '.vue', '.svelte', '.astro', '.mdx']);
const NATIVE = new Set(['.swift', '.kt', '.kts', '.xaml', '.axaml', '.qml', '.ui', '.blp', '.dart', '.rs', '.cs', '.vala', '.py', '.go', '.cpp', '.h', '.hpp', '.xml', '.strings', '.json']);
const TEXTS = new Set(['.xcstrings', '.arb', '.resx', '.po']); // translation files: only the wording is judged (COPY_RULES), one finding a key
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'out', '.next', '.nuxt', '.svelte-kit', '.output', 'coverage', 'vendor', 'Pods', '.build', 'DerivedData', 'target', '.gradle', 'bin', 'obj', 'venv', '.venv', '__pycache__', '.turbo', '.cache']);
const MAX_BYTES = 1024 * 1024;
const MAX_PLACES = 5; // lines printed under a finding that groups several matches

// ---------- helpers ----------

// the comment block at the top of this file, printed by --help
function headerOf(source) {
  const lines = source.split('\n').slice(1);
  return lines.slice(0, lines.findIndex((l) => !l.startsWith('//'))).map((l) => l.replace(/^\/\/ ?/, '')).join('\n');
}

// ---------- reading the source ----------
// The rules read code, not notes about code. Before any rule runs, comments, log calls and thrown messages become
// spaces of the same length, so lines and columns stay true. Waivers (`slop-ok`) are read from the raw lines.

const JS_EXT = new Set(['.js', '.mjs', '.jsx', '.ts', '.tsx']);
const PAGE_EXT = new Set(['.html', '.htm', '.vue', '.svelte', '.astro', '.mdx', '.xaml', '.axaml', '.ui', '.xml']);
const CSS_EXT = new Set(['.css', '.scss', '.sass', '.less']);
// file text with one kind of line ending and no byte-order mark
const readText = (path) => readFileSync(path, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');

// s[i] opens a quote: the index after its closing quote, or -1 when the line ends first (an apostrophe, not a string)
function endOfString(s, i) {
  const q = s[i];
  for (let j = i + 1; j < s.length && s[j] !== '\n'; j++) { if (s[j] === '\\') j++; else if (s[j] === q) return j + 1; }
  return -1;
}
// "don't": an apostrophe after a letter or digit opens no string
const isApostrophe = (s, i) => s[i] === "'" && i > 0 && /[\p{L}\p{N}]/u.test(s[i - 1]);

// adds the comment ranges of s[i..end) to `out`; with `inBraces`, stops after the unmatched `}` (a template's `${ }`)
function commentsIn(s, i, end, lang, out, inBraces = false) {
  const slash = lang !== 'css' && lang !== 'py';
  let last = '', depth = 0; // last = the last character that is not a space
  while (i < end) {
    const c = s[i], next = s[i + 1];
    if (/\s/.test(c)) { i++; continue; }
    if (lang === 'py' ? c === '#' : slash && c === '/' && next === '/' && !/[:(]/.test(s[i - 1] || '')) {
      let e = s.indexOf('\n', i); if (e < 0 || e > end) e = end;
      out.push([i, e]); i = e; continue;
    }
    if (lang !== 'py' && c === '/' && next === '*' && !(lang === 'js' && /\w/.test(s[i - 1] || ''))) {
      const e = s.indexOf('*/', i + 2) + 2;
      if (e > 1 && e <= end) {
        const jsx = lang === 'js' && s[i - 1] === '{' && s[e] === '}'; // {/* a JSX comment */} goes with its braces
        out.push(jsx ? [i - 1, e + 1] : [i, e]);
        if (jsx) { if (depth) depth--; i = e + 1; } else i = e;
        continue;
      }
    }
    if ((c === '"' || c === "'") && lang !== 'css' && s.startsWith(c.repeat(3), i)) {
      const e = s.indexOf(c.repeat(3), i + 3);
      if (e >= 0) {
        if (lang === 'py' && (last === '' || last === ':')) out.push([i, e + 3]); // a docstring
        last = c; i = e + 3; continue;
      }
    }
    if ((c === '"' || c === "'") && !(lang === 'js' && isApostrophe(s, i))) {
      const e = endOfString(s, i);
      if (e > 0) { last = c; i = e; continue; }
    }
    if (c === '`' && lang === 'js') { i = templateEnd(s, i, end, out); last = c; continue; }
    if (c === '`' && lang === 'go') { const e = s.indexOf('`', i + 1); if (e >= 0) { last = c; i = e + 1; continue; } }
    if (c === '/' && lang === 'js' && (/^$|[(,=:[!&|?{;]/.test(last) || (last === '>' && /=>\s*$/.test(s.slice(Math.max(0, i - 12), i))))) {
      const m = s.slice(i, i + 500).match(/^\/(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\[\n])+\/[a-z]*/);
      if (m) { last = '/'; i += m[0].length; continue; }
    }
    if (inBraces && c === '{') depth++;
    if (inBraces && c === '}' && depth-- === 0) return i + 1;
    last = c; i++;
  }
  return i;
}
// s[i] is a backtick: the index after the closing one. CSS comments in a styled template count, a glob like src/**/*.ts does not
function templateEnd(s, i, end, out) {
  for (i++; i < end; i++) {
    if (s[i] === '\\') i++;
    else if (s[i] === '`') return i + 1;
    else if (s[i] === '$' && s[i + 1] === '{') i = commentsIn(s, i + 2, end, 'js', out, true) - 1;
    else if (s[i] === '/' && s[i + 1] === '*' && /[\s;{}`]/.test(s[i - 1])) {
      const e = s.indexOf('*/', i + 2), close = s.indexOf('`', i + 1);
      if (e > 0 && (close < 0 || e < close)) { out.push([i, e + 2]); i = e + 1; }
    }
  }
  return i;
}
function commentRanges(text, ext) {
  const out = [];
  if (ext === '.json') return out;
  if (CSS_EXT.has(ext)) commentsIn(text, 0, text.length, ext === '.css' ? 'css' : 'scss', out);
  else if (JS_EXT.has(ext)) commentsIn(text, 0, text.length, 'js', out);
  else if (!PAGE_EXT.has(ext)) commentsIn(text, 0, text.length, ext === '.py' ? 'py' : ext === '.go' ? 'go' : 'c', out);
  else {
    const front = ext === '.astro' && text.match(/^---\n[\s\S]*?\n---/);
    if (front) commentsIn(text, 0, front[0].length, 'js', out);
    const parts = /<!--[\s\S]*?-->|\{\s*\/\*[\s\S]*?\*\/\s*\}|<(script|style)\b[^>]*>/gi;
    parts.lastIndex = front ? front[0].length : 0;
    for (let m = parts.exec(text); m; m = parts.exec(text)) {
      if (!m[1]) { if (m[0][0] === '<' || /\.(?:svelte|astro|mdx)/.test(ext)) out.push([m.index, parts.lastIndex]); continue; }
      const close = text.slice(parts.lastIndex).search(new RegExp(`</${m[1]}`, 'i'));
      const to = close < 0 ? text.length : parts.lastIndex + close;
      const lang = /script/i.test(m[1]) ? 'js' : /lang=["']?(?:scss|sass|less)/i.test(m[0]) ? 'scss' : 'css';
      commentsIn(text, parts.lastIndex, to, lang, out);
      parts.lastIndex = to;
    }
  }
  return out;
}

// s[i] opens a bracket: the index of the one that closes it, strings skipped, or -1
function closing(s, i) {
  const open = s[i], close = { '(': ')', '{': '}', '[': ']' }[open];
  let depth = 0;
  for (let j = i; j < s.length && j - i < 20000; j++) {
    const c = s[j];
    if (c === open) depth++;
    else if (c === close) { if (--depth === 0) return j; }
    else if (c === '"' || (c === "'" && !isApostrophe(s, j))) { const e = endOfString(s, j); if (e > 0) j = e - 1; }
    else if (c === '`') { const e = templateEnd(s, j, s.length, []); if (e < s.length) j = e - 1; }
  }
  return -1;
}
// a log line or a thrown message is written for developers: it is not copy on a screen
const DEV_MESSAGE = new RegExp([
  String.raw`\b(?:console|log|logger|logging|Log|Logger|Timber|slog|tracing|winston|pino)(?:\.|::)(?:log|info|debug|warn|warning|error|trace|verbose|fatal|critical|exception|notice|success|assert|group|groupCollapsed|table|[deivw]|wtf)!?\s*\(`,
  String.raw`\b(?:NSLog|os_log|debugPrint|println!?|eprintln!|fmt\.\w*[Pp]rint\w*|Console\.Write(?:Line)?|Debug\.\w+|g_(?:print|warning|message|debug|critical))\s*\(`,
  String.raw`\b(?:throw|raise)\s+(?:new\s+)?[\w.]+\s*\(`,
  String.raw`\b[A-Z]\w*(?:Error|Exception)\s*\(`,
  String.raw`\b(?:fatalError|preconditionFailure|panic!?)\s*\(`,
].join('|'), 'g');
const PRINT = /(?<![\w.])print\s*\(/g; // the console in these languages; window.print() elsewhere
function devMessageRanges(text, ext) {
  const out = [];
  if (CSS_EXT.has(ext) || ['.json', '.xml', '.xaml', '.axaml', '.ui', '.strings'].includes(ext)) return out;
  for (const re of ['.swift', '.dart', '.py', '.kt', '.kts'].includes(ext) ? [DEV_MESSAGE, PRINT] : [DEV_MESSAGE]) {
    for (const m of text.matchAll(re)) {
      const from = m.index + m[0].length, to = closing(text, from - 1);
      if (to > from) out.push([from, to]);
    }
  }
  return out;
}
function blank(text, ranges) {
  let out = '', at = 0;
  for (const [a, b] of ranges.sort((x, y) => x[0] - y[0])) {
    if (b <= at) continue;
    const from = Math.max(a, at);
    out += text.slice(at, from) + text.slice(from, b).replace(/[^\n]/g, ' ');
    at = b;
  }
  return out + text.slice(at);
}
function codeOf(text, ext) {
  const code = blank(text, commentRanges(text, ext));
  return blank(code, devMessageRanges(code, ext));
}

// The one tag reader: every tag as { index, end, tag, close, self, attrs }. A `>` inside quotes or braces
// (`onClick={() => close()}`, `[&>svg]:size-4`) does not end a tag; a tag inside an attribute is its own entry.
const TS_TYPE = /^(?:string|number|boolean|unknown|any|void|never|null|undefined|object|bigint|symbol|keyof|typeof|[A-Z][\w.]*)$/;
let tagCache = { text: null, tags: [] };
function tagsIn(text) {
  if (tagCache.text === text) return tagCache.tags;
  const tags = [];
  for (const m of text.matchAll(/<(\/?)([A-Za-z][\w.:-]*)/g)) {
    // useState<string>() is a type argument, not a tag
    if (!m[1] && /[\w$]/.test(text[m.index - 1] || '') && TS_TYPE.test(m[2])) continue;
    const from = m.index + m[0].length, end = tagEnd(text, from);
    if (end < 0) continue;
    const self = text[end - 1] === '/';
    tags.push({ index: m.index, end, tag: m[2], close: !!m[1], self, attrs: text.slice(from, self ? end - 1 : end) });
  }
  tagCache = { text, tags };
  return tags;
}
function tagEnd(s, i) {
  let last = '';
  for (; i < s.length; i++) {
    const c = s[i];
    if (c === '>') return i;
    if (c === '<') return -1;
    if (c === '{') { i = closing(s, i); if (i < 0) return -1; }
    else if ((c === '"' || c === "'") && last === '=') { i = s.indexOf(c, i + 1); if (i < 0) return -1; }
    if (!/\s/.test(c)) last = c;
  }
  return -1;
}
// The rules find attributes with `[^>]*`, so a `>` that does not end a tag is swapped for a stand-in, one character
// for one; shown() puts it back before anything is printed.
const STAND_IN = '\uE000';
const shown = (v) => (typeof v === 'string' ? v.replaceAll(STAND_IN, '>') : v);
function markTags(text) {
  const tags = tagsIn(text), ends = new Set(tags.map((t) => t.end)), hide = new Set();
  for (const t of tags) for (let k = text.indexOf('>', t.index); k >= 0 && k < t.end; k = text.indexOf('>', k + 1)) if (!ends.has(k) && !/[</]/.test(text[k - 1])) hide.add(k);
  if (!hide.size) return text;
  const chars = text.split(''); // UTF-16 units, so the indexes hold
  for (const k of hide) chars[k] = STAND_IN;
  const marked = chars.join('');
  tagCache = { text: marked, tags: tags.map((t) => ({ ...t, attrs: marked.slice(t.index + 1 + t.close + t.tag.length, t.self ? t.end - 1 : t.end) })) };
  return marked;
}

// tests describe a screen, they are not one; a minified bundle is somebody else's build output
const TEST_FILE = /(?:^|[\\/])(?:__tests__|__mocks__)[\\/]|\.(?:test|spec|cy|stories)\.[cm]?[jt]sx?$|_test\.(?:dart|go|py)$|(?:^|[\\/])test_[^\\/]*\.py$|[a-z]Tests?\.(?:kt|swift|cs)$/;
// folders that hold tests; `components/test/` in a testing tool is a screen, so under a screen folder the plain words stay in
const TEST_DIRS = new Set(['e2e', 'fixtures', '__fixtures__', 'androidTest', 'commonTest', 'jvmTest']);
const TEST_WORDS = new Set(['test', 'tests', 'testing', 'Tests']);
const SCREEN_DIR = /^(?:components|pages|routes|views|screens|features)$/;
// server code, build scripts and sample data show nothing on this product's screens
const OFF_SCREEN = /(?:^|[\\/])(?:server|backend|scripts?|bin|cli|tools|build-logic|extra|migrations|notification-providers)[\\/][^\n]*\.(?:[cm]?[jt]s|kts?|dart|py|swift)$|(?:^|[\\/])src[\\/]debug[\\/]|(?:^|[\\/])(?:examples?|samples?|playground|catalog|storybook)[\\/][^\n]*\.(?:ts|js|kts?|dart|swift)$|(?:^|[\\/])[^\\/]*-(?:server|backend|cli)[\\/][^\n]*\.[cm]?[jt]s$|(?:Preview(?:Parameter)?Provider|[Ss]ample-?[Dd]ata|[Mm]ock-?[Dd]ata|[Ss]eed|[Ss]torybook\w*|[_-]mocked)\w*\.\w+$/;
// a stylesheet or page of one long line per rule set is build output or a saved page, and a known library is not this project's
const LIBRARY = /(?:^|[\\/])(?:bootstrap|leaflet|jquery|font-?awesome|swagger-ui|ckeditor|tinymce|mathjax|katex|highlight(?:\.?js)?|prism|normalize|pdfjs|pdf_viewer|jquery-?ui|jstree|uppy|github-markdown)(?:[-.\w]*\.(?:s?css|less|js)$|[\\/])|(?:^|[\\/])(?:css|js|styles?|scripts?|assets|static)[\\/](?:libs?|third[-_]?party|plugins)[\\/]/i;
const longLines = (text) => text.length > 2000 && text.length / text.split('\n').length > 400;
const isBundle = (text, ext, rel = '') => LIBRARY.test(rel) || (/^\.(?:css|html?|xml)$/.test(ext) && longLines(text)) || (ext === '.css' && /--tw-divide-y-reverse|\/\*! tailwindcss v/.test(text)) || /\.(?:g|generated)\.\w+$/.test(rel) || /^\.m?js$/.test(ext) && (/^\s*(?:\/\*[\s\S]*?\*\/\s*)?!function\s*\(/.test(text) || (text.length > 2000 && text.length / text.split('\n').length > 500));

const NEUTRAL_VALUE = /^\s*['"]?\s*(none|0|0px|0rem|hidden|transparent|initial|unset|inherit)\s*['"]?\s*(!important)?\s*$/i;

function hexToHsl(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split('').map((c) => c + c).join('');
  if (h.length === 8) h = h.slice(0, 6);
  if (h.length !== 6) return null;
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  return rgbToHsl(r, g, b);
}

function rgbToHsl(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return { h: h * 60, s, l };
}

function colorsIn(text) {
  const out = [];
  for (const m of text.matchAll(/#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b/gi)) {
    const hsl = hexToHsl(m[0]);
    if (hsl) out.push({ ...hsl, raw: m[0] });
  }
  for (const m of text.matchAll(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/gi)) {
    out.push({ ...rgbToHsl(+m[1] / 255, +m[2] / 255, +m[3] / 255), raw: m[0] });
  }
  for (const m of text.matchAll(/hsla?\(\s*(-?[\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/gi)) {
    out.push({ h: ((+m[1] % 360) + 360) % 360, s: +m[2] / 100, l: +m[3] / 100, raw: m[0] });
  }
  for (const m of text.matchAll(/oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)/gi)) {
    out.push({ oklch: true, L: parseFloat(m[1]) / (m[1].endsWith('%') ? 100 : 1), C: +m[2], H: +m[3], raw: m[0] });
  }
  return out;
}

function isPurple(c) {
  if (c.oklch) return c.C > 0.08 && c.H >= 265 && c.H <= 330;
  return c.s >= 0.25 && c.l > 0.2 && c.l < 0.85 && c.h >= 245 && c.h <= 300;
}
const isCream = (c) => !c.oklch && c.l >= 0.9 && c.l < 0.985 && c.s >= 0.12 && c.h >= 25 && c.h <= 55;
const isTerracotta = (c) => !c.oklch && c.l >= 0.35 && c.l <= 0.65 && c.s >= 0.35 && c.s <= 0.8 && c.h >= 5 && c.h <= 28;

// ---------- comfort (the ONLY place comfort numbers live; rules/comfort.md holds principles, no numbers) ----------
// Where every number below comes from (official, research or opinion): docs/sources/numbers.md in the repo.
// Opinion, tuned by the evals, except leading 1.5: WCAG 1.4.8 (AAA). pad = [vertical, horizontal] floors per component kind, in px.
// icon = the visual inset of an icon-only control (box edge to glyph edge), read only by the probe (rendered).
// body = size floor for running text; min = size floor for any text; leading = line-height ratio floor for
// running text; group = how much larger the space between groups must be than the space inside one.
const COMFORT = {
  compact:     { body: 13, min: 11, leading: 1.35, group: 1.25, pad: { card: [12, 12], control: [4, 8],  cell: [6, 8],   chip: [2, 6],  icon: [4, 4] } },
  regular:     { body: 14, min: 12, leading: 1.42, group: 1.5,  pad: { card: [16, 16], control: [6, 12], cell: [8, 12],  chip: [2, 8],  icon: [6, 6] } },
  comfortable: { body: 15, min: 12, leading: 1.5,  group: 1.5,  pad: { card: [24, 24], control: [10, 16], cell: [12, 16], chip: [4, 10], icon: [8, 8] } },
};
const LEVELS = Object.keys(COMFORT);
// TARGET: minimum hit area per platform (UX-F1): CSS px on the web, pt on Apple, dp on Android. Standards, not taste.
// Desktop rows are pointer minimums (platforms/duties/desktop.md): macOS publishes 20; the others take WCAG's 24.
// coarse: CSS px for a web page under a coarse pointer (a touch device), read by the probe.
const TARGET = { web: 24, coarse: 44, ios: 44, android: 48, macos: 20, windows: 24, gnome: 24, kde: 24 };
const PLATFORMS = Object.keys(TARGET).filter((k) => k !== 'coarse');
const NATIVE_FRAME = new RegExp(`data-platform=["'](?:${PLATFORMS.filter((p) => p !== 'web').join('|')})["']`, 'i');
// blockWords: the longest block of running text before a break (UX-S3, ◐ wall-of-text).
// maxCh: characters per line on the web and by default, WCAG 1.4.8 (AAA); maxChBy: a platform that sets its own
// (Android: platforms/android/look.md, KDE: its own look file). The other values are opinion.
const MEASURE = { minCh: 40, maxCh: 80, maxPx: 800, blockWords: 90, maxChBy: { android: 75, kde: 85 } };

// ---------- other taste numbers (prose cites these by name; print them with --tables) ----------
// MOTION: durations in ms, travel in px. phone, press and fullScreen are research (NN/g); the rest is opinion. timing = [min, max] per surface; exitFaster = share shorter than the entry.
// web: the default duration steps of the web look (platforms/web/motion.md names them --motion-duration-<step>); hover is
// the range for color, background or elevation on hover. A web page under a fine pointer keeps to timing.desktop;
// xl (400) is for full-screen spatial motion only, inside fullScreen.
const MOTION = {
  timing: { phone: [100, 400], desktop: [80, 300] }, fullScreen: 500, exitFaster: [0.2, 0.3],
  web: { xs: 100, sm: 150, md: 200, lg: 300, xl: 400, hover: [100, 150] },
  travel: [4, 16], peerFade: 150, popoverScale: 0.96, press: 100,
  follow: 50, stagger: { items: 5, gap: 30, total: 200 },
};
// ICONS (opinion): stroke in px at a 20 px icon, the text weights it matches, and the size ramp [icon px, text px range].
const ICONS = { stroke: { at20: 1.5, weights: [400, 500], heavy: 2 }, ramp: [[16, [13, 14]], [20, [15, 16]], [24, [18, 20]]] };
// SCRIPT and TEXT are opinion. SCRIPT: per-market reading values for CJK body text. TEXT: localized-string expansion over English.
const SCRIPT = { 'ja-jp': { leading: [1.7, 1.8], body: 16 }, 'zh-cn': { leading: [1.6, 1.8] }, 'ko-kr': { leading: [1.5, 1.7] } };
const TEXT = { expansion: 0.35 };
// DRIFT: how far a region outside the change may move or resize, in px, before ◐ layout-drift reports it.
// bp: how far a media-query width may sit from a project breakpoint (767px beside 768px is the same step).
const DRIFT = { px: 2, bp: 1 };
// CONSIST: when a part differs from the others of its role, size and platform in the rendered probe
// (the probe's consistency check): more than px AND more than share of the group's median; groups under min are skipped.
const CONSIST = { px: 4, share: 0.25, min: 3 };
// the value people decide with, against body text; a page headline against its largest section heading
// (rules/website-tells.md); the part of a panel that may stay empty in one piece (direction/first-view.md);
// a box without a border against its page (`faint-layer`)
const LEAD = { times: 1.5, headline: 1.2, empty: 0.25 };
const LAYER = { min: 1.06 };
const TW_TEXT = { 'text-xs': 12, 'text-sm': 14, 'text-base': 16, 'text-lg': 18, 'text-xl': 20 };
const TW_LEAD = { 'leading-none': 1, 'leading-tight': 1.25, 'leading-snug': 1.375 };
const PURE_BLACK = /^(?:#000(?:000)?|black|rgba?\(\s*0\s*[, ]\s*0\s*[, ]\s*0\s*(?:[,/]\s*1(?:\.0+)?\s*)?\))$/i;
const PURE_WHITE = /^(?:#fff(?:fff)?|white|rgba?\(\s*255\s*[, ]\s*255\s*[, ]\s*255\s*(?:[,/]\s*1(?:\.0+)?\s*)?\))$/i;

// [top, right, bottom, left] in px from a padding shorthand, or null when any part is not a plain length
function boxSides(value) {
  const parts = value.trim().replace(/\s*!important$/, '').split(/\s+/);
  if (parts.length < 1 || parts.length > 4) return null;
  const px = parts.map((p) => { if (/^0(?:\.0+)?$/.test(p)) return 0; const m = p.match(/^(\d*\.?\d+)(px|rem|em)$/); return m ? toPx(+m[1], m[2]) : null; });
  if (px.some((v) => v === null)) return null;
  const [a, b = a, c = a, d = b] = px;
  return [a, b, c, d];
}
// Tailwind spacing token value in px: 4 -> 16, 0.5 -> 2, px -> 1, [12px] -> 12; null when unknown
function twPx(v) { if (v === 'px') return 1; const m = v.match(/^\[(\d*\.?\d+)px\]$/); if (m) return +m[1]; return /^\d*\.?\d+$/.test(v) ? +v * 4 : null; }
const TW_SIDE = { p: [0, 1, 2, 3], px: [1, 3], py: [0, 2], pt: [0], pr: [1], pb: [2], pl: [3], ps: [3], pe: [1] };
const SIDE_NAME = ['top', 'right', 'bottom', 'left'];

// returns the first side under its floor, as { side, got, floor }, or a lopsided card
function paddingGap(kind, sides, lv, { fixedHeight = false } = {}) {
  const [fv, fh] = lv.pad[kind];
  for (let k = 0; k < 4; k++) {
    if (sides[k] === null || sides[k] === undefined) continue;
    const vertical = k === 0 || k === 2;
    if (vertical && fixedHeight && kind === 'control') continue;
    const floor = vertical ? fv : fh;
    if (sides[k] < floor) return { side: SIDE_NAME[k], got: sides[k], floor, zero: sides[k] === 0 };
  }
  if (kind === 'card') {
    for (const [a, b] of [[0, 2], [1, 3]]) {
      if (sides[a] === null || sides[b] === null || sides[a] === undefined || sides[b] === undefined) continue;
      const hi = Math.max(sides[a], sides[b]), lo = Math.min(sides[a], sides[b]);
      if (hi > 0 && lo < hi / 2) return { side: `${SIDE_NAME[a]}/${SIDE_NAME[b]}`, got: lo, floor: hi / 2, lopsided: true };
    }
  }
  return null;
}
const gapText = (g, lv, level) => g.lopsided ? `${g.side} ${g.got}px against ${g.floor * 2}px opposite · keep sides within half of each other` : `${g.side} ${g.got}px · expected ≥ ${g.floor}px at ${level}${g.zero ? ' · zero padding' : ''}`;

// ---------- line rules ----------

const BUZZ = [
  ['supercharge', /\bsupercharg(?:e|es|ed|ing)\b/i],
  ['unlock', /\bunlock(?:s|ing)?\s+(?:the\s+power|your|new|the\s+full)\b/i],
  ['seamless', /\bseamless(?:ly)?\b/i],
  ['effortless', /\beffortless(?:ly)?\b/i],
  ['empower', /\bempower(?:s|ing|ed)?\b/i],
  ['elevate', /\belevat(?:e|es|ing)\s+(?:your|the|every)\b/i],
  ['streamline', /\bstreamlin(?:e|es|ed|ing)\b/i],
  ['revolutionize', /\brevolutioni[sz](?:e|es|ing)\b/i],
  ['next-level', /\bnext[- ]level\b|\bto the next level\b/i],
  ['game-changer', /\bgame[- ]chang(?:er|ing)\b/i],
  ['cutting-edge', /\bcutting[- ]edge\b/i],
  ['all-in-one', /\ball[- ]in[- ]one\b/i],
  ['transform the way', /\btransform(?:s|ing)?\s+(?:the way|how)\s+(?:you|teams|we)\b/i, 'cal'],
  ['reimagined', /\b\w+,?\s+reimagined\b/i, 'cal'],
  ['new heights', /\bto\s+new\s+heights\b/i, 'cal'],
  ['built for the modern', /\b(?:built|designed|made)\s+for\s+(?:the\s+)?modern\b/i, 'cal'],
  ['works like magic', /\b(?:works|feels)\s+like\s+magic\b/i, 'cal'],
  ['delve', /\bdelv(?:e|es|ing)\s+into\b/i, 'cal'],
  ['theater', /\b(?:not|no|without(?:\s+the)?|zero)\s+(?!an?\b|the\b)(?:\w+\s+)?theat(?:er|re)\b/i, 'cal'],
  ['unleash', /\bunleash(?:es|ing)?\b/i],
  ['harness', /\bharness(?:es|ing)?\s+the\s+power\b/i],
  ['world-class', /\b(?:world|best)[- ]in[- ]class\b|\bworld[- ]class\b/i],
  ['modern-teams', /\bfor\s+modern\s+(?:teams|businesses|developers)\b/i],
  ['fast-paced', /\bin\s+today'?s\s+fast[- ]paced\b/i],
  ['build-the-future', /\b(?:build|shape|built for)\s+the\s+future\b/i],
];

// platform system faces: a font stack that starts with one of these is the platform's own stack
const SYSTEM_FACE = /^(?:["']?(?:Adwaita Sans|Cantarell|Noto Sans|Segoe UI(?: Variable)?(?: (?:Text|Display))?|SF Pro(?: Text| Display)?|Roboto(?: Flex)?|-apple-system|BlinkMacSystemFont|system-ui|ui-sans-serif)["']?)(?:\s*,|\s*$)/i;

const FONTS = [
  ['Inter', /\bInter(?:[ +]Tight)?\b(?![\w-])|@fontsource(?:-variable)?\/inter\b|family=Inter\b/],
  ['Geist', /\bGeist(?: Mono)?\b|geist\/font|@fontsource\/geist/],
  ['Space Grotesk', /space[ _+-]?grotesk/i],
  ['Space Mono', /space[ _+-]?mono/i],
  ['Instrument Serif', /instrument[ _+-]?serif/i],
  ['Fraunces', /\bfraunces\b/i],
  ['Plus Jakarta Sans', /plus[ _+-]?jakarta/i],
  ['DM Sans', /\bDM[ _+-]?Sans\b|@fontsource\/dm-sans/i],
  ['Manrope', /\bmanrope\b/i],
  ['Poppins', /\bpoppins\b/i],
  ['Outfit', /\bOutfit\b|@fontsource\/outfit/],
  ['Sora', /\bSora\b|@fontsource\/sora/],
];

// width in px of a border value or utility suffix; null when unknown (treated as 1px)
function borderWidth(v) {
  // the numbers inside color-mix(…) or oklch(…) are not a width
  const m = (/^\[/.test(v) ? v : withoutParens(String(v))).match(/(\d*\.?\d+)\s*(px|rem|em)?/);
  if (!m) return /\b(thick|medium)\b/.test(v) ? 3 : null;
  const n = parseFloat(m[1]);
  return m[2] === 'rem' || m[2] === 'em' ? n * 16 : n;
}

// a border drawn in `transparent` shows nothing; a mix with transparent inside parentheses still does
const withoutParens = (v) => v.replace(/\([^()]*(?:\([^()]*\)[^()]*)*\)/g, '');
const seeThrough = (v) => /\btransparent\b/i.test(withoutParens(v));

// returns [{ match, at, width }] (plus side and only for CSS) for every single- or two-side border on the line
function oneSidedBorders(line, ext) {
  const hits = [];
  if (WEB.has(ext) || ext === '.ui' || ext === '.qml') {
    // CSS / SCSS / GTK CSS / inline style attributes
    for (const m of line.matchAll(/(?<![\w-])border-(?:left|right|top|bottom|inline|block|inline-start|inline-end|block-start|block-end)(-(?:width|style|color))?\s*:\s*([^;}{"]+)/gi)) {
      if (NEUTRAL_VALUE.test(m[2]) || seeThrough(m[2])) continue;
      hits.push({ match: m[0].trim(), at: m.index, side: m[0].match(/border-(\w+)/i)[1].toLowerCase(), only: m[1] && m[1] !== '-width' ? m[1].slice(1) : null, width: m[1] && m[1] !== '-width' ? null : borderWidth(m[2]) });
    }
    // JS style objects
    for (const m of line.matchAll(/\bborder(?:Left|Right|Top|Bottom|InlineStart|InlineEnd|BlockStart|BlockEnd|Inline|Block)(Width|Style|Color)?\s*:\s*([^,}\n]+)/g)) {
      if (NEUTRAL_VALUE.test(m[2]) || seeThrough(m[2])) continue;
      hits.push({ match: m[0].trim(), at: m.index, side: m[0].match(/border([A-Z][a-z]+)/)[1].toLowerCase(), only: m[1] && m[1] !== 'Width' ? m[1].toLowerCase() : null, width: m[1] && m[1] !== 'Width' ? null : borderWidth(m[2]) });
    }
    // Tailwind single-side and two-side border utilities, and divide-*
    for (const m of line.matchAll(/(?<![\w.-])((?:[\w-]+:)*(?:border|divide)-(?:l|r|t|b|s|e|x|y)(?:-(\[[^\]\s]+\]|[\w./%-]+))?)(?![\w-])/g)) {
      const cls = m[1], suffix = m[2] || '';
      if (/-(?:0|transparent|none|reverse)$/.test(cls) || /^\[?0(?:px)?\]?$/.test(suffix)) continue;
      // border-l-amber-500 only colors a border another class draws
      if (suffix && !/^\d+$|^\[(?:length:)?\d*\.?\d/.test(suffix)) continue;
      const w = /^\d+$/.test(suffix) ? Number(suffix) : /^\[/.test(suffix) ? borderWidth(suffix) : 1;
      hits.push({ match: cls, at: m.index, width: w });
    }
    // single-side inset shadows used as stripes or underlines
    for (const m of line.matchAll(/(?:box-shadow|boxShadow)\s*:\s*[^;]*?\binset\s+(-?[\d.]+)(?:px|rem|em)?\s+(-?[\d.]+)(?:px|rem|em)?(?:\s+([\d.]+)(?:px|rem|em)?)?/gi)) {
      const x = parseFloat(m[1]), y = parseFloat(m[2]), blur = m[3] ? parseFloat(m[3]) : 0;
      if (blur === 0 && (x === 0) !== (y === 0)) hits.push({ match: m[0].trim(), at: m.index, width: Math.abs(x || y) });
    }
    for (const m of line.matchAll(/shadow-\[inset_(-?[\d.]+)(?:px)?_(-?[\d.]+)(?:px)?_([\d.]+)/g)) {
      const x = parseFloat(m[1]), y = parseFloat(m[2]), blur = parseFloat(m[3]);
      if (blur === 0 && (x === 0) !== (y === 0)) hits.push({ match: m[0], at: m.index, width: Math.abs(x || y) });
    }
  }
  if (ext === '.xaml' || ext === '.axaml') {
    for (const m of line.matchAll(/BorderThickness\s*=\s*"\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*"/g)) {
      const v = m.slice(1, 5).map(Number);
      if (v.some((n) => n === 0) && v.some((n) => n > 0)) hits.push({ match: m[0], at: m.index, width: Math.max(...v) });
    }
  }
  return hits;
}

// Unless Borders is strict, a row separator in a table, list, or menu is structure (rules/anti-slop.md → Hard tells).
const STRUCT_TAG = /<(?:tr|td|th|li|thead|tbody|tfoot|table|dt|dd)\b|<(?:[A-Z]\w*\.)?(?:Table(?:Row|Cell|Head|Header|Body|Footer)?|DataRow|Tr|Td|Th|(?:List|Menu|Command)Item)\b|\brole=["'{]*(?:row|cell|listitem|menuitem|option|treeitem|gridcell|columnheader)/i;
const STRUCT_LIST = /<(?:ul|ol|table|tbody|menu|dl)\b|\brole=["'{]*(?:list|table|grid|listbox|menu|tree)/i;
const STRUCT_SEL = /(?:^|[\s,>+~.#-])(?:tr|td|th|li|thead|tbody|tfoot|table|dt|dd|row|cell|list|list-item|menu-item|table-row|table-cell|table-header|[\w-]*[a-z](?:Row|Cell|Item)|(?:dropdown|menu)-(?:divider|separator)|item)(?=$|[\s,:.[>+~_-])|[+~]\s*[.&\w]|:not\(:(?:last|first)-child\)|:(?:last|first)-child|\[role=["']?(?:row|cell|listitem|menuitem|option)/i;
// the innermost tag whose attributes hold this column
const tagAround = (at, col) => (MARKUP_EXT.has(at.ext) || JS_EXT.has(at.ext) ? tagsIn(at.text).findLast((t) => !t.close && t.index < at.offset + col && t.end > at.offset + col) : undefined);
// the declarations or classes that style the same element: its tag, else the text between the nearest braces
function styleAround(at, col) {
  const tag = tagAround(at, col);
  if (tag) return at.text.slice(tag.index, tag.end);
  let a = at.offset + col, b = a;
  while (a > 0 && !/[{}]/.test(at.text[a - 1])) a--;
  while (b < at.text.length && !/[{}]/.test(at.text[b])) b++;
  return at.text.slice(a, b);
}
const ZERO_BOX = [/(?:^|[\s;{,"'])width\s*:\s*["']?0(?:px)?\s*(?:["';,}]|$)/, /(?:^|[\s;{,"'])height\s*:\s*["']?0(?:px)?\s*(?:["';,}]|$)/];
// Borders can draw a thing instead of a line: a tooltip arrow (an empty box, or sides that meet two transparent
// ones) and a spinner (a turning circle). These are not stripes or dividers.
const selectorBefore = (at, col) => { const s = at.text.slice(0, at.offset + col), open = s.lastIndexOf('{'); return /resiz|handle|chevron|caret|check/i.test(s.slice(Math.max(0, s.lastIndexOf('}', open)), open)) ? ' rotate(' : ''; };
// a text field's own line, a key cap, a drag handle and a marked word are drawn with borders on purpose
const DRAWN = /(?:^|[\s,>+~.#&_-])(?:input|textarea|text-?(?:box|field)|field|underline|kbd|key|resize\w*|handle|grip|changed|mark|highlight\w*|ins|del|hr|divider|separator)(?![a-z])/i;
function drawnOnPurpose(at, col) {
  const tag = tagAround(at, col), next = tag && at.text.slice(tag.end + 1, tag.end + 12);
  // an empty box is a separator somebody placed; `styled(Input)` and `const Separator = styled.div` say what they are
  if (tag && !tag.self && new RegExp(`^\\s*</${tag.tag}`).test(next)) return true;
  const styled = JS_EXT.has(at.ext) && /(?:const|let)\s+(\w+)\s*=\s*styled(?:\.\w+|\([^`]*?\))[^`]*`[^`]*$/.exec(at.text.slice(Math.max(0, at.offset + col - 1500), at.offset + col));
  if (styled && /(?:Input|Textarea|TextField|Separator|Divider|Hr)$/.test(styled[1])) return true;
  if (tag) return /^(?:input|textarea|hr|kbd|mark|ins|del)$/i.test(tag.tag) || (tag.self && /menu|dropdown|options/i.test(at.rel)) || /\b(?:depth|indent|level)\b/.test(tag.attrs);
  if (!CSS_EXT.has(at.ext) && !IN_PAGE.test(at.rel)) return false;
  const s = at.text.slice(0, at.offset + col), open = s.lastIndexOf('{'), from = Math.max(s.lastIndexOf('}', open), s.lastIndexOf(';', open), s.lastIndexOf('{', open - 1));
  const last = s.slice(from + 1, open).split(',')[0].trim().split(/\s+/).at(-1);
  return DRAWN.test(last) || /^\.(?:border|divide)-(?:start|end|top|bottom|left|right|[lrtbsexy])$/.test(last); // the second: a utility class defined, not used
}
function drawsShape(at, col) {
  const css = styleAround(at, col);
  if (drawnOnPurpose(at, col)) return true;
  const sides = new Set([...css.matchAll(/\bborder-?(left|right|top|bottom)(?:-?width)?["']?\s*:\s*["']?(?!0|none)/gi)].map((m) => m[1].toLowerCase()));
  if (sides.size === 3) return true;
  const small = (name) => { const m = new RegExp(`(?:^|[\\s;{])${name}\\s*:\\s*(\\d*\\.?\\d+)(px|r?em)`).exec(css); return m && +m[1] * (m[2] === 'px' ? 1 : 16) <= 16; };
  if (sides.size === 2 && sides.has('left') !== sides.has('right') && small('width') && small('height')) return true;
  // three sides, or one side given to the neighbour (`border-left: 0`), are a box joined to the next one
  if (/(?<![\w-])border-x(?![\w-])/.test(css) && /(?<![\w-])border-[tb](?![\w-])/.test(css)) return true;
  if (/\bborder\s*:\s*(?!0|none)[^;]+;/.test(css) && /\bborder-(?:left|right|top|bottom)\s*:\s*(?:0|none)/.test(css)) return true;
  const reset = /\bborder-(left|right|top|bottom)\s*:\s*(?:0|none)\b/.exec(css), drawnSide = /\bborder-(left|right|top|bottom)\s*:\s*(?!0|none)/.exec(css);
  if (reset && drawnSide && { left: 'right', right: 'left', top: 'bottom', bottom: 'top' }[reset[1]] === drawnSide[1]) return true;
  if (/\bborder\s*:\s*(?!0|none)[^;]+;/.test(css) && /\binset\b/.test(css.slice(css.indexOf('shadow')))) return true;
  if (ZERO_BOX.every((re) => re.test(css)) || (/\bw-0\b/.test(css) && /\bh-0\b/.test(css)) || /(?<![\w-])size-0\b/.test(css)) return true;
  if (/border-radius\s*:\s*(?:50%|9{3,}px)|borderRadius\s*:\s*["']?(?:50%|9{3,})|\brounded-full\b/.test(css) && /\banimation(?:-name)?\s*:|\banimate-/.test(css)) return true;
  // two sides that meet in a round corner or a turned box draw a connector, a check mark or a chevron
  const drawn = new Set([...css.matchAll(/\bborder-(left|right|top|bottom)(?:-width)?\s*:\s*(?!0|none)/gi)].map((m) => m[1].toLowerCase()));
  if (drawn.size === 2 && drawn.has('left') !== drawn.has('right') && /border-(?:top|bottom)-(?:left|right)-radius\s*:|\brotate(?:Z)?\s*[(:]/i.test(css + selectorBefore(at, col))) return true;
  if (/\bborder-?(?:left|right|top|bottom)[^;}\n]*var\(--[\w-]*(?:connector|line-color|edge)/i.test(css)) return true;
  let clear = 0;
  for (const m of css.matchAll(/\bborder-?(left|right|top|bottom|inline|block)(?:-?(?:start|end))?\s*:\s*([^;}]*?)(?=[;}\n,]|$)/gi)) if (seeThrough(m[2]) && borderWidth(m[2])) clear += /^(?:inline|block)$/i.test(m[1]) && !/start|end/i.test(m[0]) ? 2 : 1;
  for (const m of css.matchAll(/\bborder-([lrtbsexy])-transparent\b/g)) clear += /[xy]/.test(m[1]) ? 2 : 1;
  return clear >= 2;
}
// `border-bottom-color` alone draws nothing: it counts when the same side is drawn clear at rest (an underline tab)
function paintsClearSide(at, hit) {
  const re = new RegExp(`border-?${hit.side}\\s*:\\s*([^;}\\n]+)`, 'gi');
  for (const m of at.text.matchAll(re)) if (seeThrough(m[1]) && borderWidth(m[1]) && !drawsShape({ ...at, offset: 0 }, m.index)) return true;
  return false;
}
const oneSided = (line, ext, at) => oneSidedBorders(line, ext).filter((h) => !/var\(--[\w-]*(?:text-?(?:box|field)|input)/i.test(h.match) && (!h.only || (h.only === 'color' && paintsClearSide(at, h))) && !drawsShape(at, h.at));

// A thin line in a border color is a quiet divider (Soft); the same line in the accent color is a stripe (Hard).
const HUES = 'red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const HUE_WORD = new RegExp(`(?<![\\w-])(?:${HUES}|crimson|tomato|coral|gold|navy|magenta|turquoise|orchid|salmon|maroon|(?:dark|deep|light|medium|royal|sky|steel|dodger|forest|sea|hot|spring)-?(?:${HUES}))(?![\\w-])`, 'i');
const ACCENT_NAME = /(?<![a-z])(?:accent|primary|brand|tint|danger|error|destructive|success|warning|info|highlight)(?![a-z])/i, QUIET_NAME = /text|foreground|(?:^|[^a-z])on(?:[^a-z]|$)|border|line|divider|separator|outline|surface|background|(?:^|[^a-z])bg|muted|subtle|label/i;
function accented(text, vars) {
  const v = lookUp(text, 'light', vars) ?? text;
  const strong = (c) => (c.oklch ? c.C >= 0.06 : c.s * (1 - Math.abs(2 * c.l - 1)) >= 0.2);
  const native = [...v.matchAll(/\b0x[0-9a-f]{2}([0-9a-f]{6})\b/gi)].map((m) => `#${m[1]}`).join(' ');
  if (colorsIn(`${v} ${native}`).some(strong) || HUE_WORD.test(v)) return true;
  // `colorAccent` and `colorScheme.primary` name the accent; `--text-primary` and `--primary-border` do not
  return [...v.matchAll(/[\w-]+(?:\.[\w-]+)*/g)].some(([w]) => { const word = w.replace(/([a-z])([A-Z])/g, '$1-$2'); return ACCENT_NAME.test(word) && !QUIET_NAME.test(word); });
}
const TW_COLOR = new RegExp(`^border-(?:[lrtbsexy]-)?(?:(?:${HUES})-\\d+|(?:primary|accent|brand|destructive|danger|success|warning|info))(?:/(\\d+))?$`);
function inAccentColor(line, h, at) {
  if (/^(?:[\w-]+:)*(?:border|divide)-/.test(h.match) && !h.match.includes(' ') && !/:\s|;/.test(h.match)) {
    const variant = /^(?:[\w-]+:)*/.exec(h.match)[0], list = styleAround(at, h.at).split(/[\s"'`{}]+/);
    return list.some((c) => { const m = c.startsWith(variant) && TW_COLOR.exec(c.slice(variant.length)); return m && !(m[1] && +m[1] <= 30); });
  }
  if (/BorderThickness/.test(h.match)) return accented(/\bBorderBrush\s*=\s*"([^"]*)"/.exec(styleAround(at, h.at))?.[1] ?? '', at.vars);
  const own = line.slice(h.at).split(/[;}"]/)[0].replace(/^[\w-]+\s*:/, '');
  if (/[a-z#(]/i.test(own.replace(/\b\d*\.?\d+(?:px|r?em)|\b(?:solid|dashed|dotted|double|inset|thin|medium|thick)\b|!important/gi, ''))) return accented(own, at.vars);
  const side = /\bborder(?:-\w+)*-?color\s*:\s*([^;}\n]+)/i.exec(styleAround(at, h.at));
  return !!side && accented(side[1], at.vars);
}
// the thin one-sided lines the author drew for looks: no row separators, no marked words
function thinLines(line, ext, at) {
  const hits = oneSided(line, ext, at).filter((h) => h.width === null || h.width <= 1);
  if (!hits.length) return [];
  // a dotted or dashed underline marks a word that explains itself, as a browser draws <abbr>
  const mark = (h) => /^border-?bottom[^,;]*\b(?:dashed|dotted)\b/i.test(h.match);
  const structural = (h) => at.borders !== 'strict' && structuralContext(line, at, h.at);
  return hits.filter((h) => !mark(h) && !BETWEEN.test(line) && (!structural(h) || !/(?:border|divide)-?(?:b|t|y|bottom|top|block)|border-(?:bottom|top)|border(?:Bottom|Top)/.test(h.match)));
}
// one-sided lines drawn by hand in native code: [{ line, match, win, width }]
function nativeLines(lines, ext) {
  const out = [], num = (re, s) => { const m = re.exec(s); return m ? +m[1] : null; };
  for (let i = 0; i < lines.length; i++) {
    const win = lines.slice(i, i + 6).join('\n');
    if (ext === '.dart') {
      const m = lines[i].match(/\bBorder(?:Directional)?\(\s*(?:top|bottom|left|right|start|end)\s*:\s*BorderSide/), side = m && callAt(win, win.indexOf('BorderSide'));
      if (m) out.push({ line: i, match: m[0], win: side, width: num(/\bwidth\s*:\s*(\d*\.?\d+)/, side) ?? (/\bwidth\s*:/.test(side) ? null : 1) });
    }
    if (ext === '.swift' && /\.overlay\(/.test(lines[i]) && /\.overlay\([\s\S]{0,160}?Rectangle\(\)[\s\S]{0,120}?\.frame\((?:width|height):\s*[\d.]+\s*\)/.test(win) && /alignment:\s*\.(?:top|bottom|leading|trailing)\b/.test(win)) {
      const call = callAt(win, win.indexOf('.overlay('));
      out.push({ line: i, match: '.overlay(Rectangle().frame(…), alignment: edge)', win: call, width: num(/\.frame\((?:width|height):\s*([\d.]+)/, call) });
    }
    if (ext === '.kt' && /\bdrawBehind\s*\{|drawWithContent\s*\{/.test(lines[i]) && /drawLine\(/.test(win)) {
      const call = callAt(win, win.indexOf('drawLine('));
      out.push({ line: i, match: 'drawBehind { drawLine(…) }', win: call, width: num(/\bstrokeWidth\s*=\s*(\d*\.?\d+)(?:\.dp|f)?/, call) });
    }
    if (ext === '.qml' && /^\s*Rectangle\s*\{/.test(lines[i])) {
      const block = lines.slice(i, i + 8).join('\n').split(/\n\s*\}/)[0];
      const flat = /\bheight:\s*[1-4]\b/.test(block) && /anchors\.(?:bottom|top):\s*parent\.(?:bottom|top)/.test(block) && !/anchors\.fill/.test(block), upright = /\bwidth:\s*[1-6]\b/.test(block) && /anchors\.(?:left|right):\s*parent\.(?:left|right)/.test(block);
      if (flat || upright) out.push({ line: i, match: 'Rectangle pinned to one edge', win: block, width: num(flat ? /\bheight:\s*(\d+)/ : /\bwidth:\s*(\d+)/, block) });
    }
  }
  return out;
}
const DIVIDER_HINT = 'A thin rule on one side, drawn for looks. Soft: spacing or a tonal step often does it better. Under `borders: strict` it is Hard. In the accent color it is a stripe (one-sided-accent).';

const ROW_NAME = /(?:class(?:Name)?|data-testid|data-slot)\s*=\s*[{"'`]*[^>"'`]*["'`]?[^>"'`]*(?<![\w-])(?:[\w-]+-)?(?:table-(?:row|header|head|cell)|list-item|menu-item|group\/(?:row|item))(?![\w-])/i;
// one of many: the element is drawn once per item, so a line under it separates rows
const repeated = (at, tag) => /(?:^|\s)(?::?key\s*=|v-for\s*=|\*ngFor)/.test(tag.attrs) || /\{#each\b[^\n]*\}\s*$/.test(at.text.slice(Math.max(0, tag.index - 200), tag.index));
// drawn for all but the first or last of many: `i > 0 && …`, `last:border-0`
const BETWEEN = /\b(?:i|idx|index|col|row|n)\s*(?:>|!==?)\s*0\b|!\s*(?:is)?(?:last|first)\b|\b(?:last|first):border-(?:\w-)?(?:0|none)\b|\b(?:last|first):hidden\b/i;
const ITEM_NAME = /(?:const|function)\s+\w*(?:option|row|item|cell)\w*\s*[=(][^;]{0,400}$/i;
function structuralContext(line, at, col = 0) {
  if (/(?<![\w-])divide-y(?![\w-])/.test(line.slice(col, col + 40).split(/[\s"'`]/)[0])) return true;
  if (STRUCT_TAG.test(line)) return true;
  if (/\bdivide-[xy]\b/.test(line) && STRUCT_LIST.test(line)) return true;
  if (!at) return false;
  const tag = tagAround(at, col);
  if (tag) return STRUCT_TAG.test(at.text.slice(tag.index, tag.end)) || ROW_NAME.test(tag.attrs) || repeated(at, tag) || (/hover:|cursor-pointer/.test(tag.attrs) && ITEM_NAME.test(at.text.slice(Math.max(0, tag.index - 400), tag.index)));
  if (/:\s*\w*row\w*\s*,?\s*$/i.test(line)) return true; // borderBottom: rowBorder
  // CSS: look back for the selector that opens the block this declaration sits in
  for (let j = at.i; j >= Math.max(0, at.i - 12); j--) {
    const l = at.lines[j];
    if (j < at.i && /[}]/.test(l)) break;
    const m = l.match(/^\s*([^{};]+)\{/);
    if (m && !/^\s*@/.test(m[1])) {
      if (STRUCT_SEL.test(m[1]) || !m[1].includes('&')) return STRUCT_SEL.test(m[1]);
      // `.dark & { … }`: the block around it names the element
      const depth = l.search(/\S/), up = at.lines.slice(Math.max(0, j - 60), j).findLast((x) => /\{\s*$/.test(x) && x.search(/\S/) < depth);
      return !!up && STRUCT_SEL.test(up);
    }
  }
  return false;
}

// a Python, Go or Rust file shows a screen only when it uses a UI toolkit
const UI_TOOLKIT = /\b(?:gi\.repository|gtk\d*|adw|libadwaita|relm4|PyQt\d|PySide\d|tkinter|customtkinter|kivy|flet|streamlit|gradio|nicegui|textual|wx|gotk4|fyne|gioui|bubbletea|lipgloss|iced|egui|eframe|slint|dioxus|leptos|yew|ratatui)\b/;
// "only 3 left" and "ends in" sell only where something is sold
const SELLS = /\b(?:offers?|sale|deals?|discounts?|promo\w*|coupons?|checkout|cart|hurry|limited)\b|countdown/i;

// inside ``` … ``` of a page written in MDX
const fenced = (at) => at.lines.slice(0, at.i).filter((l) => /^\s*(?:```|~~~)/.test(l)).length % 2 === 1;
const EMOJI = /\p{Emoji_Presentation}|(?![©®™])\p{Extended_Pictographic}\uFE0F/gu;
// a file with a hundred emoji, or a script with forty, is a picker's table, not a screen
let emojiCount = { text: null, n: 0 };
function emojiTable(text, ext) {
  if (emojiCount.text !== text) emojiCount = { text, n: [...text.matchAll(EMOJI)].length };
  return emojiCount.n >= (/^\.m?[jt]s$/.test(ext) ? 40 : 100);
}
// An icon opens its text or closes a short one ("✨ Browse", "Saved ✅"). Inside a sentence, or after a long one, it is what somebody wrote.
function standsAsIcon(line, m) {
  const before = line.slice(0, m.index).split(/["'`>]/).at(-1), after = line.slice(m.index + m[0].length).split(/["'`<]/)[0];
  const words = (v) => /[\p{L}\p{N}]/u.test(v.replace(/\$?\{[^}]*\}/g, ' '));
  return !words(before) || (!words(after) && before.trim().length <= 30);
}

// German wording is judged in files that say they are German: lang="de", a `de` in the name, or the language of the entry
let lastText = null, lastGerman = false; // asked once a line: the file is judged once
const german = (at) => {
  if (at.lang) return /^de\b/i.test(at.lang);
  if (at.text !== lastText) { lastText = at.text; lastGerman = /(?:^|[\\/._-])(?:values-)?de(?:[-_](?:DE|AT|CH))?(?:\.lproj)?(?=[\\/._-]|$)|\b(?:german|deutsch)\b/i.test(at.rel) || /<html[^>]*\blang=["']de\b/i.test(at.text); }
  return lastGerman;
};

const LINE_RULES = [
  {
    id: 'one-sided-accent', tier: 'hard', scope: 'all',
    hint: 'A stripe on one side (over 1px, in the accent color, or an inset single-side shadow). Use a full border, a tinted surface, a leading icon, or type weight.',
    test: (line, ext, at) => [
      ...oneSided(line, ext, at).filter((h) => h.width !== null && h.width > 1 && h.width < 12 && !(h.width <= 2 && at.borders !== 'strict' && /(?:border|divide)-(?:b|t|y|bottom|top)/.test(h.match) && structuralContext(line, at, h.at) && /<t(?:r|h|d|head|body|foot)\b/.test(line + (tagAround(at, h.at) ? `<${tagAround(at, h.at).tag} ` : '')))),
      ...thinLines(line, ext, at).filter((h) => inAccentColor(line, h, at)),
    ].map(({ match }) => ({ match })),
  },
  {
    id: 'one-sided-divider', tier: 'soft', scope: 'all',
    hint: DIVIDER_HINT,
    test: (line, ext, at) => thinLines(line, ext, at).filter((h) => !inAccentColor(line, h, at)).map(({ match }) => ({ match, tier: at.borders === 'strict' ? 'hard' : undefined })),
  },
  {
    id: 'emoji-icon', tier: 'hard', scope: 'all',
    hint: 'Use the platform icon set (SF Symbols, Material Symbols, Fluent, Adwaita, Breeze) or the project set. Real user content (chat messages, reactions) gets `slop-ok: emoji-icon — <reason>`.',
    test: (line, ext, at) => {
      const hits = [...line.matchAll(EMOJI)];
      if (!hits.length || ext === '.json' || (['.py', '.go', '.rs'].includes(ext) && !UI_TOOLKIT.test(at.text)) || OFF_SCREEN.test(at.rel) || /emoji/i.test(at.rel) || /\b(?:name|id|key)\s*=\s*["'][^"']*sample/i.test(line) || (ext === '.mdx' && fenced(at)) || emojiTable(at.text, ext) || hits.length >= 6) return [];
      // `value: "👍"`, `reaction="🎉"`: the emoji is the data, picked by a user
      // and so is a key: `"👍": "thumbs up"`
      const hit = hits.find((m) => !/^["']\s*:/.test(line.slice(m.index + m[0].length)) && !/\b(?:value|reactions?)["']?\s*[:=]\s*[[{]*\s*["'`]$/i.test(line.slice(0, m.index)) && standsAsIcon(line, m));
      return hit ? [{ match: hit[0] }] : []; // one a line: two in a label are one repair
    },
  },
  {
    id: 'invented-proof', tier: 'floor', scope: 'all',
    hint: 'Proof must be real or stay a labeled placeholder: [needs real data]. Real, sourced proof: an inline `slop-ok: invented-proof — <source>` records the false positive.',
    test: (line) => {
      const out = [];
      const pats = [
        /\b(?:i\.)?pravatar\.cc\b|\brandomuser\.me\b|thispersondoesnotexist|xsgames\.co\/randomusers/i,
        /\b\d[\d,.]*\s?[kKmM]?\+\s+(?:happy\s+|satisfied\s+|active\s+)?(?:users|customers|teams|companies|developers|businesses|creators|clients)\b/,
        /\b\d+x\s+(?:faster|better|cheaper|more\s+productive)\b/i,
        /\btrusted\s+by\s+(?:\d|thousands|millions|over|leading|the\s+world)/i,
      ];
      for (const p of pats) { const m = line.match(p); if (m) out.push({ match: m[0] }); }
      return out;
    },
  },
  {
    id: 'gradient-text', tier: 'soft', scope: 'web',
    hint: 'Solid text color from the palette; let type size and weight carry emphasis.',
    test: (line) => { const m = line.match(/(?:-webkit-)?background-clip\s*:\s*text|\bbg-clip-text\b|backgroundClip\s*:\s*['"]text/i); return m ? [{ match: m[0] }] : []; },
  },
  {
    id: 'purple-gradient', tier: 'soft', scope: 'web',
    hint: 'Wave-1 tell. If the brief needs a gradient, derive it from the locked palette and give the reason in the ledger.',
    test: (line, ext, at) => {
      const out = [];
      for (const m of line.matchAll(/(?<![\w-])(?:[\w-]+:)*(?:from|via|to)-(?:purple|violet|indigo|fuchsia)-\d{2,3}\b/g)) out.push({ match: m[0] });
      for (const m of line.matchAll(/(?:linear|radial|conic)-gradient\(([^;]*)/gi)) {
        const body = colorsShown([m[1]], false, at.vars).map((c) => c.values[0] ?? m[1]).join(' ');
        if (/\b(?:purple|violet|indigo|fuchsia|magenta|blueviolet|mediumpurple|rebeccapurple)\b/i.test(body) || colorsIn(body).some(isPurple)) out.push({ match: m[0].slice(0, 80) });
      }
      return out;
    },
  },
  {
    id: 'font-reflex', tier: 'soft', scope: 'all',
    hint: 'A reflex face. Fine when chosen for this brief or locked: record it under Deliberate exceptions with the reason.',
    test: (line) => {
      if (!/font|family/i.test(line)) return [];
      // a stack that starts with a platform system face only lists the reflex name as a fallback (platforms/<platform>/look.md)
      const stack = line.match(/font-family\s*:\s*([^;}]+)|fontFamily\s*:\s*["'`]([^"'`]+)/i);
      if (stack && SYSTEM_FACE.test((stack[1] || stack[2]).trim())) return [];
      return FONTS.filter(([, re]) => re.test(line)).map(([name]) => ({ match: name, value: name }));
    },
  },
  {
    id: 'backdrop-blur', tier: 'soft', scope: 'web',
    hint: 'Glass by reflex. Use a solid or tonal surface unless content scrolls under it and legibility was checked.',
    test: (line) => { const m = line.match(/backdrop-filter\s*:\s*(?!none)[^;]+|\bbackdrop-blur(?:-[\w[\]]+)?\b|backdropFilter\s*:/i); return m ? [{ match: m[0].trim() }] : []; },
  },
  {
    id: 'glow-blob', tier: 'soft', scope: 'web',
    hint: 'Decorative blur blobs. Remove, or replace with an artifact from the subject.',
    test: (line) => { const m = line.match(/\bblur-(?:2xl|3xl)\b|\bblur-\[(?:[4-9]\d|\d{3,})px\]|filter\s*:\s*blur\(\s*(?:[4-9]\d|\d{3,})px/); return m ? [{ match: m[0] }] : []; },
  },
  {
    id: 'sparkle-ai', tier: 'soft', scope: 'all',
    hint: 'Sparkle as shorthand for "AI". Name what the feature does instead.',
    test: (line) => { const m = line.match(/\bSparkles?(?:Icon)?\b(?=[\s,}>/)])|\bAutoAwesome\b|\bauto_awesome\b/); return m ? [{ match: m[0] }] : []; },
  },
  {
    id: 'buzzword', tier: 'soft', scope: 'all',
    hint: 'Say what the product does for whom, in the user\'s words (elements/copy.md).',
    test: (line) => BUZZ.filter(([, re]) => re.test(line)).map(([word, , tier]) => ({ match: word, value: word, tier })),
  },
  {
    id: 'copy-cadence', tier: 'soft', scope: 'all',
    hint: 'Template cadence. Write one plain sentence with the specific claim.',
    test: (line) => {
      const pats = [/\bNot (?:just )?an? [\w-]+(?: [\w-]+)?\.\s+An? [\w-]+/, /\bNo [\w-]+\.\s+No [\w-]+\.\s+(?:Just|Only)\b/, /\bIt[’']?s not just\b/i];
      const out = [];
      for (const p of pats) { const m = line.match(p); if (m) out.push({ match: m[0] }); }
      return out;
    },
  },
  {
    id: 'generic-cta', tier: 'soft', scope: 'all',
    hint: 'Name the outcome: "Plan a trip", "Create invoice", not "Get started" / "Learn more".',
    test: (line, ext, at) => {
      const m = line.match(/[>"'`]\s*(Get [Ss]tarted|Learn [Mm]ore|Start [Nn]ow)\s*[<"'`]/);
      if (m) return [{ match: m[1] }];
      const de = german(at) && line.match(/[>"'`]\s*(Mehr erfahren|Jetzt (?:starten|loslegen|entdecken)|Loslegen)\s*[<"'`]/);
      return de ? [{ match: de[1] }] : [];
    },
  },  {
    id: 'fake-urgency', tier: 'floor', scope: 'all',
    hint: 'False persuasion (UX-F3). A deadline, stock count, or activity claim must come from real data with its source recorded; otherwise remove it.',
    test: (line, ext, at) => {
      const pats = [
        // "Only 3 remaining steps are shown" counts steps, not stock
        /\bonly\s+\d+\s+(?:left(?!-|\s+(?:side|column|to\s+(?:do|go|review|answer)))|in stock|remaining(?!\s+(?:steps?|questions?|pages?|tasks?|attempts?|tries|days?|hours?|minutes?|characters?|fields?|items?\s+to)))\b/i,
        /\b\d+\s+(?:people|others|users|shoppers|customers)\s+(?:are\s+)?(?:viewing|looking at|watching|have this in their cart)\b/i,
        /\b\d+\s+(?:people|others)\s+(?:bought|booked|purchased)\s+(?:this\s+)?(?:in the last|today)\b/i,
        /\b(?:offer|sale|deal|price)\s+ends\s+in\b/i,
      ];
      // a session's `expiresAt` or a request's `deadline` is not a sales timer
      const timer = line.match(/\b(?:deadline|endsAt|endTime|expiresAt|expiry|countdown|timerEnd)\w*\s*[:=]\s*(?:new Date\(\s*)?Date\.now\(\)\s*\+/i);
      const out = [];
      for (const p of pats) { const m = line.match(p); if (m) out.push({ match: m[0] }); }
      if (timer && !/\.[cm]?[jt]s$/.test(at.rel) && SELLS.test(at.text)) out.push({ match: timer[0] });
      return out;
    },
  },
  {
    id: 'confirmshaming', tier: 'hard', scope: 'all',
    hint: 'Decline copy that shames the user (UX-H9). Use a neutral "Not now" or "No thanks".',
    test: (line) => {
      const pats = [
        /\bno,?\s+thanks?,?\s+I\s+(?:don[’']?t|do not|prefer|[’']?d rather|would rather|like|hate|enjoy|love)\b/i,
        /\bI\s+(?:don[’']?t|do not)\s+(?:want|like|need|care about)\s+(?:to\s+)?(?:sav(?:e|ing)|free|discounts?|deals|money|better|improv\w*|grow\w*|success)/i,
        /\bno,?\s+I[’']?(?:m| am)\s+(?:fine|happy|ok|okay)\s+(?:paying|with|missing|losing|staying)\b/i,
      ];
      for (const p of pats) { const m = line.match(p); if (m) return [{ match: m[0] }]; }
      return [];
    },
  },
  {
    id: 'idiom-leakage', tier: 'hard', scope: 'native', idiom: ['controls', 'navigation', 'chrome'],
    hint: 'A control from another platform. GNOME apps have no menubar: use a primary menu in the header bar.',
    test: (line, ext) => {
      if (!['.ui', '.blp', '.vala'].includes(ext)) return [];
      const m = line.match(/\b(?:GtkPopoverMenuBar|Gtk\.PopoverMenuBar|PopoverMenuBar|GtkMenuBar|Gtk\.MenuBar)\b/);
      return m ? [{ match: m[0] }] : [];
    },
  },
  {
    id: 'vague-link', tier: 'soft', scope: 'all',
    hint: 'Link text that means nothing out of context. Name the destination: "Read the refund policy" (elements/copy.md).',
    test: (line, ext, at) => {
      if (!/<a\b|<Link\b|<NavLink\b|href=|HyperlinkButton|<Hyperlink\b/.test(line)) return [];
      const m = line.match(/>\s*(click here|here|read more|more info|this link)\s*</i);
      if (m) return [{ match: m[1] }];
      const de = german(at) && line.match(/>\s*(hier klicken|hier|weiterlesen|mehr lesen|mehr (?:Infos?|Informationen)|mehr)\s*</i);
      return de ? [{ match: de[1], tier: 'cal' }] : [];
    },
  },
  {
    id: 'generic-error', tier: 'hard', scope: 'all',
    hint: 'An error with no next step (UX-H5). Say what happened and how to fix it, next to the cause.',
    test: (line, ext, at) => {
      if (OFF_SCREEN.test(at.rel) || (/["']?title["']?\s*[:=]/i.test(line) && /["']?(?:description|message|body|detail)[\w-]*["']?\s*[:=]/i.test(`${at.lines[at.i - 1] ?? ''}${at.lines[at.i + 1] ?? ''}`))) return [];
      if (ext === '.json') line = line.replace(/^\s*"(?:[^"\\]|\\.)*"\s*:/, '');
      if (/^\.kts?$/.test(ext) && /@\w*Preview/.test(at.lines.slice(Math.max(0, at.i - 15), at.i).join('\n').split(/\n}/).at(-1))) return [];
      if (/\bextends\s+\w*Error\b/.test(at.lines.slice(Math.max(0, at.i - 15), at.i).join('\n'))) return [];
      const m = line.match(/[>"'`]\s*(An error (?:has )?occurred[.!]?|Something went wrong[.!]?|Invalid input[.!]?|Invalid value[.!]?|Oops[,!.]?[^<"'`]{0,30})\s*[<"'`]/i);
      if (m) return [{ match: m[1] }];
      // "try again" names no cause either; "Failed to load orders" does, and passes
      const again = [...line.matchAll(/[>"'`]\s*((?:An (?:unknown |unexpected )?error (?:has )?occurred|Something went wrong|Oops)[^<"'`]{0,4}\s(?:Please\s)?try again(?:\s(?:later|in a (?:few )?(?:moment|minute)s?))?[.!]?|An (?:unknown|unexpected) error (?:has )?occurred[.!]?|(?:Failed|Unable) to load[.!]?)\s*[<"'`]/gi)];
      if (german(at)) again.push(...line.matchAll(/[>"'`]\s*((?:Es ist )?(?:ein )?(?:unbekannter |unerwarteter )?Fehler (?:ist )?aufgetreten[.!]?(?:\s[^<"'`]{0,20}(?:erneut|noch ?mal)[^<"'`]{0,14})?|(?:Da ist )?etwas (?:ist )?schief ?ge(?:laufen|gangen)[.!]?(?:\s[^<"'`]{0,20}(?:erneut|noch ?mal)[^<"'`]{0,14})?|Ungültige (?:Eingabe|Werte?)[.!]?|Laden fehlgeschlagen[.!]?|(?:Hoppla|Ups)[,!.]?[^<"'`]{0,30})\s*[<"'`]/gi));
      // an API's answer, or a title beside it that says what failed (`x-title` next to `x-subtitle`)
      if (/(?:^|[\\/])(?:api|errors?|graphql|services?)[\\/]/i.test(at.rel) || (/[-_.](?:sub-?title|message|body|description|text)["']?\s*[:=]/i.test(line) && /[-_.]title["']?\s*[:=]\s*["'][^"']{12,}/i.test(`${at.lines[at.i - 1] ?? ''}\n${at.lines[at.i + 1] ?? ''}`))) return [];
      return again.filter((x) => !/^\s*["']?\s*:/.test(line.slice(x.index + x[0].length - 1).replace(/^["'`]/, ''))).map((x) => ({ match: x[1], tier: 'soft' })); // a key is no text
    },
  },
  {
    id: 'keystroke-validation', tier: 'soft', scope: 'web',
    hint: 'Validation on every keystroke (UX-S9). Validate high-error fields on blur, the rest on submit (elements/forms.md).',
    test: (line) => {
      const m = line.match(/(?:onChange|onInput|@input|v-on:input|on:input|\(input\))\s*=\s*\{?\s*["'`]?[^}"'`]*\bvalidat\w*/i) || line.match(/\bmode\s*:\s*["'](?:onChange|all)["']/);
      return m ? [{ match: m[0].slice(0, 60) }] : [];
    },
  },
  {
    id: 'happy-talk', tier: 'cal', scope: 'all',
    hint: 'Happy talk or instructions on the primary path (UX-S5). If the screen needs instructions, fix the design.',
    test: (line) => {
      const pats = [/[>"'`][^<"'`]*\bWelcome to\b/, /\b(?:use|fill (?:in|out)|complete) the form below\b/i, /\bsimply (?:click|tap|enter|select|fill)\b/i, /\bjust (?:click|tap)\b/i, /\bbelow you (?:can|will)\b/i];
      const out = [];
      for (const p of pats) { const m = line.match(p); if (m) out.push({ match: m[0].replace(/^[>"'`]/, '').slice(0, 50) }); }
      return out;
    },
  },
];

// ---------- CSS blocks and tags ----------

const STYLE_EXT = new Set(['.css', '.scss', '.sass', '.less']);
const STYLE_IN_MARKUP = new Set(['.html', '.htm', '.vue', '.svelte', '.astro']);
const MARKUP_EXT = new Set(['.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte', '.astro']);

let lineCache = { text: null, starts: [] };
function lineAt(text, idx) {
  if (lineCache.text !== text) { lineCache = { text, starts: [0] }; for (let k = text.indexOf('\n'); k >= 0; k = text.indexOf('\n', k + 1)) lineCache.starts.push(k + 1); }
  let lo = 0, hi = lineCache.starts.length - 1;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lineCache.starts[mid] <= idx) lo = mid; else hi = mid - 1; }
  return lo;
}
// lines from i up to n lines, stopping before the next line that opens the same construct
const windowAt = (lines, i, n, opener) => { const out = [lines[i]]; for (let j = i + 1; j < Math.min(lines.length, i + n); j++) { if (opener.test(lines[j])) break; out.push(lines[j]); } return out.join('\n'); };

// ---------- color variables ----------
// `color: var(--ink)` is judged by the color behind the name. Names come from all CSS of the scan, light and dark apart;
// a name with two values in one theme, or with none, is unknown, and an unknown color is never judged.
const DARK = /prefers-color-scheme\s*:\s*dark|(?:^|[\s.:([-])dark(?:-theme|-mode)?(?![\w-])|data-[\w-]*(?:theme|mode|scheme)\s*=\s*["']?dark/i;
const OTHER_MEDIA = /@media[^{]*\b(?:print|prefers-contrast|forced-colors)\b/i;
function readVars(css, vars) {
  if (!css.includes('--')) return;
  const open = []; let from = 0;
  const flush = (to) => {
    const m = /^\s*(--[\w-]+)\s*:\s*([\s\S]+?)\s*(?:!important\s*)?$/.exec(css.slice(from, to));
    if (!m || open.some((o) => o.other)) return;
    const theme = vars[open.some((o) => o.dark) ? 'dark' : 'light'], value = m[2].toLowerCase();
    theme.set(m[1], !theme.has(m[1]) || theme.get(m[1]) === value ? value : null);
  };
  for (const m of css.matchAll(/[{};]/g)) {
    if (m[0] === ';' && /\([^)]*$/.test(css.slice(from, m.index))) continue; // url(data:…;base64,…)
    if (m[0] === '{') { const head = css.slice(from, m.index); open.push({ dark: DARK.test(head), other: OTHER_MEDIA.test(head) }); } else flush(m.index);
    if (m[0] === '}') open.pop();
    from = m.index + 1;
  }
}
// one theme's value with its variables replaced, three steps deep at most; null when a name is unknown
function lookUp(value, theme, vars, steps = 3) {
  let v = value.replace(/\blight-dark\(\s*([^,()]+(?:\([^()]*\))?)\s*,\s*([^,()]+(?:\([^()]*\))?)\s*\)/gi, (_, a, b) => (theme === 'dark' ? b : a).trim());
  if (!/\bvar\(/.test(v)) return v;
  if (!steps) return null;
  let known = true;
  v = v.replace(/\bvar\(\s*(--[\w-]+)\s*(?:,((?:[^()]|\((?:[^()]|\([^()]*\))*\))*))?\)/g, (_, name, fallback) => {
    const at = theme === 'dark' && vars.dark.has(name) ? vars.dark : vars.light;
    const got = at.has(name) ? at.get(name) : fallback?.trim();
    if (!got) known = false;
    return got || '';
  });
  return known ? lookUp(v, theme, vars, steps - 1) : null;
}
// what a declaration can show: one entry per theme, one alone when both read the same
function colorsShown(values, dark, vars) {
  const of = (theme) => ({ theme, values: values.map((v) => lookUp(v, theme, vars)) });
  if (dark) return [of('dark')];
  const light = of('light');
  if (!values.some((v) => /\bvar\(|\blight-dark\(/.test(v))) return [light];
  const night = of('dark');
  return night.values.join() === light.values.join() ? [light] : [light, night];
}
// `var(--ink) = #000`: the name leads to the place to fix
const named = (value, got) => (value === got || got === null ? value : `${value} = ${got}`);

// where a stylesheet is inside `@media (prefers-color-scheme: dark)`
function darkRanges(src) {
  const out = [];
  for (const m of src.matchAll(/@media[^{};]*prefers-color-scheme\s*:\s*dark[^{};]*\{/gi)) {
    let depth = 1, i = m.index + m[0].length;
    for (; i < src.length && depth; i++) if (src[i] === '{') depth++; else if (src[i] === '}') depth--;
    out.push([m.index, i]);
  }
  return out;
}

// [{ selector, body, line, local, dark }] (local: the block styles only its own page or component) from stylesheets and <style> blocks; never from JS/TS (braces everywhere)
function cssChunks(text, ext) {
  const chunks = [];
  if (STYLE_EXT.has(ext)) chunks.push({ src: text, offset: 0 });
  else if (STYLE_IN_MARKUP.has(ext)) for (const m of text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) chunks.push({ src: m[1], offset: m.index + m[0].indexOf(m[1]), local: ext === '.vue' ? /^<style\b[^>]*\b(?:scoped|module)\b/i.test(m[0]) : !/^<style\b[^>]*\b(?:is:global|global)\b/i.test(m[0]) });
  return chunks;
}
function cssBlocks(text, ext) {
  const out = [];
  for (const { src, offset, local = false } of cssChunks(text, ext)) {
    const night = darkRanges(src);
    for (const m of src.matchAll(/(?<=^|[{}])([^{}]+)\{([^{}]*)\}/g)) {
      const selector = m[1].replace(/\/\*[\s\S]*?\*\//g, '').trim();
      if (!selector || selector.startsWith('@')) continue;
      out.push({ selector, body: m[2], local: local && !/:global\b/.test(selector), dark: DARK.test(selector) || night.some(([a, b]) => m.index > a && m.index < b), line: lineAt(text, offset + m.index + m[0].indexOf(m[1].trim())) });
    }
  }
  return out;
}

// the same for nested CSS and SCSS: `&` and nesting are written out, and each block holds only its own declarations.
// Keyframes and font faces are left out. `at`: the @media, @supports and @layer lines around a block, outermost first.
function flatBlocks(text, ext) {
  const out = [];
  for (const { src: whole, offset } of cssChunks(text, ext)) {
    const src = whole.replace(/#\{[^{}]*\}/g, (m) => '_'.repeat(m.length)), stack = [];
    let from = 0;
    const own = (to) => { const top = stack.at(-1), d = src.slice(from, to).trim(); if (top && !top.skip && top.selector && d) top.body.push(d); };
    const close = () => { const b = stack.pop(); if (b && !b.skip && b.own && b.body.length) out.push({ selector: b.selector, body: b.body.join(';'), dark: b.dark, at: b.at, line: b.line }); return b; };
    for (const m of src.matchAll(/[{};]/g)) {
      if (m.index < from || (m[0] === ';' && /\([^)]*$/.test(src.slice(from, m.index)))) continue;
      if (m[0] === ';') own(m.index);
      else if (m[0] === '{') {
        const raw = src.slice(from, m.index), head = raw.replace(/\/\*[\s\S]*?\*\//g, '').trim(), up = stack.findLast((b) => b.selector), at = head.startsWith('@');
        const skip = stack.at(-1)?.skip || /^@(?:-\w+-)?(?:keyframes|font-face|page|property|mixin|function|if|else|each|for|while|counter-style)/.test(head);
        const parents = up ? splitTop(up.selector, /,/).slice(0, 4) : [''];
        const selector = at ? up?.selector ?? '' : parents.flatMap((q) => splitTop(head, /,/).map((x) => (x.includes('&') ? x.replaceAll('&', q) : `${q} ${x}`).replace(/\s+/g, ' ').trim())).slice(0, 24).join(', ');
        // `@include focus {`, `@media … {`: the declarations inside still belong to the selector around them
        const b = { selector, own: !!selector, body: [], skip, dark: DARK.test(head) || !!stack.at(-1)?.dark, at: [...(stack.at(-1)?.at ?? []), ...(at ? [head] : [])], line: lineAt(text, offset + from + raw.length - raw.trimStart().length) };
        stack.push(b);
      } else { own(m.index); close(); }
      from = m.index + 1;
    }
  }
  return out.sort((a, b) => a.line - b.line);
}

const decls = (body) => body.split(';').map((d) => d.trim()).filter(Boolean).map((d) => { const i = d.indexOf(':'); return i < 0 ? null : { prop: d.slice(0, i).trim().toLowerCase(), value: d.slice(i + 1).trim() }; }).filter(Boolean);

const toPx = (n, unit) => (unit === 'rem' || unit === 'em' ? n * 16 : n);

// ---------- cascade (project-level: rules/build.md → Screen is the truth → Cascade) ----------
// A reset or global rule (its subject is a bare element or `*`, e.g. `.app button`, `button`, `*`) that beats a
// component rule (its subject carries a class) takes the component's value away. Specificity first, then
// `!important`, then source order; across two files the order is unknown and the pair is skipped. Inline
// `style=""` beats every stylesheet rule without `!important`. This reads the source: the rendered check in
// The probe reads the winning rule from the page itself.

// top-level split on a character, ignoring anything inside () or []
function splitTop(s, sep) {
  const out = []; let depth = 0, cur = '';
  for (const ch of s) {
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth--;
    if (depth === 0 && sep.test(ch)) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}
// [ids, classes/attributes/pseudo-classes, elements/pseudo-elements] of one complex selector
function specificity(sel) {
  let a = 0, b = 0, c = 0;
  let s = sel;
  // :where() counts 0; :is(), :not(), :has() count their most specific argument
  s = s.replace(/:where\((?:[^()]|\([^()]*\))*\)/g, ' ');
  s = s.replace(/:(?:is|not|has|matches)\(((?:[^()]|\([^()]*\))*)\)/g, (_, inner) => {
    const best = splitTop(inner, /,/).map(specificity).sort((x, y) => y[0] - x[0] || y[1] - x[1] || y[2] - x[2])[0] || [0, 0, 0];
    a += best[0]; b += best[1]; c += best[2]; return ' ';
  });
  s = s.replace(/\[[^\]]*\]/g, () => { b++; return ' '; });
  s = s.replace(/::[\w-]+(?:\([^)]*\))?/g, () => { c++; return ' '; });
  s = s.replace(/:[\w-]+(?:\([^)]*\))?/g, () => { b++; return ' '; });
  s = s.replace(/#[\w-]+/g, () => { a++; return ' '; });
  s = s.replace(/\.[\w-]+/g, () => { b++; return ' '; });
  for (const t of s.split(/[\s>+~,]+/)) if (/^[a-z][\w-]*$/i.test(t)) c++;
  return [a, b, c];
}
const cmpSpec = (x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
// the rightmost compound of a complex selector: { tag, classes, ids, attrs, ancestors (classes left of it) }
function subjectOf(sel) {
  const parts = splitTop(sel.replace(/::?[\w-]+(?:\((?:[^()]|\([^()]*\))*\))?/g, (m) => (/^:(?:is|where)\(/.test(m) ? m.replace(/^:(?:is|where)\(|\)$/g, '') : '')), /[\s>+~]/);
  const last = parts[parts.length - 1] || '';
  const tag = (last.match(/^([a-z][\w-]*|\*)/i) || [])[1]?.toLowerCase() || null;
  const classes = [...last.matchAll(/\.([\w-]+)/g)].map((m) => m[1]);
  const ids = [...last.matchAll(/#([\w-]+)/g)].map((m) => m[1]);
  const attrs = /\[/.test(last);
  const ancestors = parts.slice(0, -1).flatMap((p) => [...p.matchAll(/\.([\w-]+)/g)].map((m) => m[1]));
  return { tag, classes, ids, attrs, ancestors };
}
const isGlobal = (sub) => !!sub.tag && !sub.classes.length && !sub.ids.length && !sub.attrs;
const LOGICAL_PAD = { 'padding-inline': [3, 1], 'padding-inline-start': [3], 'padding-inline-end': [1], 'padding-block': [0, 2], 'padding-block-start': [0], 'padding-block-end': [2] };
// { side index -> { px, important } } from one declaration list (logical sides read as left-to-right)
function padSides(ds) {
  const out = {};
  for (const d of ds) {
    const important = /!important\s*$/i.test(d.value);
    const v = d.value.replace(/\s*!important\s*$/i, '');
    const s = /^padding/.test(d.prop) ? boxSides(v) : null;
    if (!s) continue;
    if (d.prop === 'padding') { s.forEach((n, k) => { out[k] = { px: n, important }; }); continue; }
    const m = d.prop.match(/^padding-(top|right|bottom|left)$/);
    if (m) { out[SIDE_NAME.indexOf(m[1])] = { px: s[0], important }; continue; }
    if (LOGICAL_PAD[d.prop]) LOGICAL_PAD[d.prop].forEach((k, j) => { out[k] = { px: s[j], important }; });
  }
  return out;
}
const DRAWS_BOX = (ds) => ds.some((d) => /^(?:background|background-color|box-shadow)$/.test(d.prop) && !NEUTRAL_VALUE.test(d.value.replace(/\s*!important\s*$/i, ''))) || ds.some((d) => /^border(?:-width)?$/.test(d.prop) && !NEUTRAL_VALUE.test(d.value.replace(/\s*!important\s*$/i, '')));
const CASCADE_PROPS = /^(?:background|background-color|border|border-width|border-color|border-radius|box-shadow|color|height|min-height|width|min-width|font-size|line-height|gap|top|right|bottom|left|inset|margin|display)$/;
const CHIP_NAME = /chip|badge|tag|pill|topic/i;

// markup elements: { file, line, tag, classes, up (classes of the open elements around it), style (declarations) }
// from html/jsx/tsx/vue/svelte/astro; nesting is read from open and close tags, so a stray tag only blurs `up`
const VOID_TAG = /^(?:area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr|path|circle|rect|line|polyline|polygon|use)$/i;
function markupElements(text, rel) {
  const out = [], open = [];
  for (const { index, tag: rawTag, close, self, attrs } of tagsIn(text)) {
    const tag = rawTag.toLowerCase();
    if (close) { const k = open.map((o) => o.tag).lastIndexOf(tag); if (k >= 0) open.length = k; continue; }
    const cls = attrs.match(/\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*["'`]([^"'`]*)["'`]\s*\})/);
    const sty = attrs.match(/\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/);
    const classes = cls ? (cls[1] ?? cls[2] ?? cls[3] ?? '').split(/\s+/).filter(Boolean) : [];
    if (tag !== 'style' && tag !== 'script') out.push({ file: rel, line: lineAt(text, index), tag, classes, up: open.flatMap((o) => o.classes), style: sty ? decls(sty[1] ?? sty[2]) : [] });
    if (!self && !VOID_TAG.test(tag)) open.push({ tag, classes });
  }
  return out;
}

// a file that can hold its own <style> block
// ---------- too plain (project-level: direction/palette.md → Color jobs, rules/numbers.md → LAYER) ----------
// Two weak points that code shows: the main button wears the color of the text and of a filled bar, and a card or row
// without an edge is almost the page itself. Light theme only, plain stylesheets only; both are reported, never counted.
const PLAIN_HINT = {
  'action-is-ink': 'The main button has the color of the text, and a bar or menu is filled with it too, so nothing on the screen says "press here". Give the action a color of its own (direction/palette.md → Color jobs). A black button alone is a fair style. Reported, never counted.',
  'faint-layer': 'A card, panel or row with no border and no shadow is almost the color of its page (`LAYER.min` in rules/numbers.md), so on many screens it is not there. A clearer step, a thin border, or no box at all. Reported, never counted.',
};
const MAIN_BUTTON = /^(?:[\w-]*[-_])?(?:btn|button)[-_]{1,2}(?:primary|main|filled|solid)$|^(?:primary|main)[-_]?(?:btn|button|action|cta)$|^cta$/i;
const FILLED_BAR = /^(?:(?:app|site|main|page|global)[-_]?)?(?:top|nav|navigation|navbar|top[-_]?(?:bar|nav)|app[-_]?bar|header|sidebar|side[-_]?(?:bar|nav)|menu[-_]?bar|rail)$/i;
const LAYER_NAME = /^(?:[\w-]*[-_])?(?:card|panel|tile|row|list[-_]?item)$/i, NO_LAYER = /table|grid|flex|form|skeleton|button|btn|toolbar|nav|icon|chart|hero/i;
const RESTING = (sel) => !/:(?!where\(|is\(|root\b)|\[/.test(sel);
function plainFindings(sheets, elements, vars, tokens) {
  const rules = sheets.filter((b) => !b.dark).flatMap((b) => splitTop(b.selector, /,/).map((sel) => ({ b, sel, ds: decls(b.body), sub: subjectOf(sel) })));
  const seen = (v) => { const c = v && lookUp(v.replace(/\s*!important$/, ''), 'light', vars); return c && !/gradient|url\(|transparent|mix\(|(?:rgba|hsla)\(|\/\s*[\d.]+%?\s*\)|#(?:[0-9a-f]{4}|[0-9a-f]{8})\b/i.test(c) && rgbOf(splitTop(c, /\s/)[0]) ? splitTop(c, /\s/)[0] : null; };
  const ground = (ds) => seen(ds.findLast((d) => /^background(?:-color)?$/.test(d.prop))?.value);
  const page = (get, name) => { for (const r of rules.filter((x) => /^(?:html|body|:root)$/.test(x.sel)).reverse()) { const c = get(r.ds); if (c) return c; } return tokens.color.find((t) => t.name === name)?.raw ?? null; };
  const ink = page((ds) => seen(ds.findLast((d) => d.prop === 'color')?.value), 'on-surface'), ground0 = page(ground, 'surface');
  const out = [], near = (a, b, by = 24) => a && b && Math.max(...rgbOf(a).map((n, i) => Math.abs(n - rgbOf(b)[i]))) <= by;

  const buttons = rules.filter((r) => RESTING(r.sel) && (r.sub.classes.some((c) => MAIN_BUTTON.test(c)) || (r.sub.classes.includes('primary') && (r.sub.tag === 'button' || r.sub.classes.some((c) => /^(?:btn|button)$/i.test(c)))))).map((r) => ({ ...r, color: ground(r.ds) })).filter((r) => r.color);
  const bar = rules.find((r) => RESTING(r.sel) && (/^(?:nav|header)$/.test(r.sub.tag ?? '') || r.sub.classes.some((c) => FILLED_BAR.test(c))) && near(ground(r.ds), ink));
  if (buttons.length && bar && buttons.every((r) => near(r.color, ink))) out.push({ id: 'action-is-ink', b: buttons[0].b, m: `${buttons[0].sel} ${buttons[0].color} = text ${ink} = ${bar.sel}` });

  const edged = new Set(rules.filter((r) => RESTING(r.sel) && r.ds.some((d) => /^(?:border|outline|box-shadow)/.test(d.prop) && !/radius|spacing|collapse/.test(d.prop) && !NEUTRAL_VALUE.test(d.value) && !seeThrough(lookUp(d.value, 'light', vars) ?? d.value))).flatMap((r) => r.sub.classes));
  const filled = new Set(rules.filter((r) => ground(r.ds)).flatMap((r) => r.sub.classes));
  for (const r of rules) {
    const name = r.sub.classes.find((c) => LAYER_NAME.test(c) && !NO_LAYER.test(c));
    if (!name || !RESTING(r.sel) || r.sub.ancestors.length || r.sub.classes.some((c) => edged.has(c)) || out.some((o) => o.name === name)) continue;
    // inside another filled box the page is not what lies behind it
    if (elements.some((e) => e.classes.includes(name) && e.up.some((u) => filled.has(u)))) continue;
    const c = ground(r.ds), ratio = c && ground0 ? contrastOf(c, ground0) : null;
    // the same lightness in another hue is still a step
    if (ratio > 1.004 && ratio < LAYER.min && near(c, ground0, 11)) out.push({ id: 'faint-layer', name, b: r.b, m: `.${name} ${c} on ${ground0}, ${ratio.toFixed(2)}:1` });
  }
  return out;
}

// ---------- flat headline (page by page: rules/website-tells.md → First view of a page, rules/numbers.md → LEAD) ----------
// The largest h1 against the largest h2 of one page, worked out from its CSS at a phone and two laptops. Two sizes that each look
// fine can still meet between their `clamp()` ends, and nobody sees that in the code. It reads the page's own <style> and the sheets it
// links or imports, when they are in the scan. Whatever it can't work out keeps it silent: Tailwind sizes, container
// units, class names built in code, a sheet it can't read. Under FLAT.app the h1 is the name of a screen, and there the value leads.
const FLAT = { app: 28, views: [[390, 844], [1280, 720], [1440, 900]] };
const FLAT_HINT = { 'flat-headline': 'The page headline is less than `LEAD.headline` (rules/numbers.md) times the largest section heading at this width, so both seem equally important. Make the section headings smaller or the headline larger, also between the ends of a clamp(). Reported, never counted.' };
const NOT_SHOWN = /^(?:dialog|template|noscript|script|style|svg|head)$/, UNSEEN_CLASS = /^(?:sr-only|(?:visually|screen-reader)-(?:hidden|text|only)|visuallyhidden|hidden)$/;

// 1rem, 5vw, clamp(…), calc(…) in px; NaN for anything else. No eval: a scanned file never runs.
function lengthOf(text, { w, h, rem, em }) {
  const tokens = text.toLowerCase().match(/\d*\.?\d+(?:e[+-]?\d+)?(?:[a-z]+|%)?|[a-z-]+\(|[()+*\/,-]|\S/g) ?? [];
  const unit = { '': 1, px: 1, rem, em, '%': em / 100, vw: w / 100, vi: w / 100, vh: h / 100, vb: h / 100, vmin: Math.min(w, h) / 100, vmax: Math.max(w, h) / 100, pt: 4 / 3 };
  let at = 0;
  const sum = () => { let n = product(); while (tokens[at] === '+' || tokens[at] === '-') n = tokens[at++] === '+' ? n + product() : n - product(); return n; };
  const product = () => { let n = one(); while (tokens[at] === '*' || tokens[at] === '/') n = tokens[at++] === '*' ? n * one() : n / one(); return n; };
  const one = () => {
    const t = tokens[at++] ?? '';
    if (t === '-') return -one();
    const call = /^(?:(clamp|min|max|calc)?)\($/.exec(t);
    if (call) {
      const args = [sum()];
      while (tokens[at] === ',') { at++; args.push(sum()); }
      if (tokens[at++] !== ')') return NaN;
      if (call[1] === 'clamp') return args.length === 3 ? Math.max(args[0], Math.min(args[1], args[2])) : NaN;
      return call[1] === 'min' ? Math.min(...args) : call[1] === 'max' ? Math.max(...args) : args.length === 1 ? args[0] : NaN;
    }
    const m = /^([\d.]+(?:e[+-]?\d+)?)([a-z]*|%)$/.exec(t);
    return m ? +m[1] * (unit[m[2].replace(/^[dsl](?=v)/, '')] ?? NaN) : NaN;
  };
  const n = sum();
  return at === tokens.length ? n : NaN;
}
const allOf = (list) => (list.includes(false) ? false : list.includes(null) ? null : true), someOf = (list) => (list.includes(true) ? true : list.includes(null) ? null : false);
// does an @media line hold on a plain light screen of this size? null: a feature this doesn't know
function mediaHolds(head, [w, h]) {
  return someOf(splitTop(head.replace(/^@media\s*/i, ''), /,/).map((query) => {
    if (/^(?:only\s+)?(?:print|speech)\b/i.test(query)) return false;
    if (/\bor\b|\bnot\b/i.test(query)) return null;
    return allOf([...query.matchAll(/\(([^()]+)\)/g)].map(([, f]) => {
      const side = /height/.test(f) ? h : w, px = (v, u) => toPx(+v, u);
      const old = /^\s*(min|max)-(?:width|height)\s*:\s*([\d.]+)(px|r?em)\s*$/.exec(f);
      if (old) return old[1] === 'min' ? side >= px(old[2], old[3]) : side <= px(old[2], old[3]);
      const range = /^\s*(?:([\d.]+)(px|r?em)\s*(<=?)\s*)?(?:width|height)\s*(?:([<>]=?)\s*([\d.]+)(px|r?em))?\s*$/.exec(f);
      if (range && (range[1] || range[4])) {
        const holds = (a, sign, b) => (sign === '<' ? a < b : sign === '<=' ? a <= b : sign === '>' ? a > b : a >= b);
        return (!range[1] || holds(px(range[1], range[2]), range[3], side)) && (!range[4] || holds(side, range[4], px(range[5], range[6])));
      }
      if (/^\s*orientation\s*:/.test(f)) return /portrait/.test(f) === h >= w;
      if (/^\s*(?:any-)?(?:hover|pointer)\s*:/.test(f)) return /:\s*(?:hover|fine)/.test(f) === w > 1024;
      if (/^\s*prefers-[\w-]+\s*:/.test(f)) return /no-preference|:\s*light/.test(f);
      return null;
    }));
  }));
}
// the elements of a page as a tree: { tag, classes, id, attrs, up, text (letters of its own), line, open (its look is built in code) }
function pageTree(text) {
  const html = { tag: 'html', classes: [], id: null, attrs: '', up: null, inside: [] }, body = { ...html, tag: 'body', up: html, inside: [] }, all = [];
  let now = body, from = 0;
  for (const t of tagsIn(text)) {
    if (t.index < from) continue; // a tag inside an attribute
    if (!/^(?:script|style)$/.test(now.tag) && text.slice(from, t.index).trim()) now.text = true;
    from = t.end + 1;
    const tag = t.tag.toLowerCase();
    if (/^(?:script|style)$/.test(now.tag) && !(t.close && tag === now.tag)) continue;
    if (t.close) { for (let n = now; n; n = n.up) if (n.tag === tag && n !== html && n !== body) { now = n.up; break; } continue; }
    const cls = /(?<![\w:.-])class(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*["'`]([^"'`$]*)["'`]\s*\})/.exec(t.attrs), attr = (n) => new RegExp(`(?<![\\w:.-])${n}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`).exec(t.attrs);
    const node = { tag, attrs: t.attrs, classes: (cls?.[1] ?? cls?.[2] ?? cls?.[3] ?? '').split(/\s+/).filter(Boolean), id: attr('id')?.slice(1).find(Boolean) ?? null, line: lineAt(text, t.index), inside: [],
      style: decls(attr('style')?.slice(1).find(Boolean) ?? ''), open: /(?:\bclass(?:Name|:[\w-]+)?|\bstyle)\s*=\s*\{|(?:^|\s)(?:v-bind)?:(?:class|style)\s*=|\{\.\.\.|\{\{/.test(t.attrs) && !(cls && !/\bstyle\s*=\s*\{/.test(t.attrs) && cls[3] !== undefined) };
    if (tag === 'html' || tag === 'body') { Object.assign(tag === 'html' ? html : body, { ...node, up: tag === 'html' ? null : html, inside: (tag === 'html' ? html : body).inside }); continue; }
    node.up = now; now.inside.push(node); all.push(node);
    if (!t.self && !VOID_TAG.test(tag)) now = node;
  }
  return all;
}
// true, false, or null: this selector asks something the source can't answer
function selects(sel, node) {
  const parts = splitTop(sel.replace(/\s*([>+~])\s*(?![^(]*\))/g, ' $1 '), /\s/), last = parts.pop();
  const own = [];
  const rest = last.replace(/:(where|is|not|global)\(((?:[^()]|\([^()]*\))*)\)/g, (_, how, inner) => { const got = someOf(splitTop(inner, /,/).map((x) => selects(x, node))); own.push(how === 'not' ? (got === null ? null : !got) : got); return ''; })
    .replace(/\[\s*([\w-]+)\s*(?:=\s*["']?([^"'\]]*)["']?\s*)?\]/g, (_, name, value) => { own.push(new RegExp(`(?:^|\\s)${name}${value === undefined ? '(?![\\w-])' : `\\s*=\\s*["']?${value.replace(/[^\w-]/g, '\\$&')}["'\\s]?(?=$|["'\\s])`}`).test(node.attrs)); return ''; });
  if (/::|:(?:before|after|first-line|first-letter|hover|focus|active|visited|target|checked|disabled|invalid|placeholder)/.test(rest)) return false;
  for (const [, mark, name] of rest.matchAll(/(^|[.#:])([\w-]+|\*)(?:\([^)]*\))?/g)) own.push(mark === '.' ? node.classes.includes(name) : mark === '#' ? node.id === name : mark === ':' ? (name === 'root' ? node.tag === 'html' : null) : name === '*' || node.tag === name.toLowerCase());
  if (/[[&%$@]/.test(rest)) own.push(null);
  const here = allOf(own);
  if (here === false || !parts.length) return here;
  const how = /^[>+~]$/.test(parts.at(-1)) ? parts.pop() : ' ', left = parts.join(' ');
  if (how === '+' || how === '~') return null;
  const above = []; for (let n = node.up; n; n = how === '>' ? null : n.up) above.push(selects(left, n));
  return allOf([here, someOf(above)]);
}
// what a page shows at one size: size(node) in px (null: nobody set it, NaN: can't tell) and hidden(node)
function pageAt(rules, view) {
  const [w, h] = view, live = rules.map((r) => ({ ...r, on: allOf(r.at.map((a) => (/^@media/i.test(a) ? mediaHolds(a, view) : /^@(?:container|scope)/i.test(a) ? null : !/^@supports\s+not|^@starting-style/i.test(a)))) })).filter((r) => r.on !== false);
  const wins = (node, prop) => {
    let best = null;
    const rank = (r) => [+r.important, r.layer ? 0 : 1, ...r.spec];
    for (const r of live) {
      const d = r.ds.findLast((x) => prop.test(x.prop));
      if (!d) continue;
      const important = /!\s*important\s*$/i.test(d.value), next = { value: d.value, important, layer: r.layer, spec: r.spec };
      if (best && rank(next).map((n, i) => n - rank(best)[i]).find((n) => n) < 0) continue;
      const hit = allOf([r.on, selects(r.sel, node)]);
      if (hit !== false) best = { ...next, value: hit ? d.value : null };
    }
    const inline = node.style?.findLast((x) => prop.test(x.prop));
    if (inline && !best?.important) return { value: inline.value };
    return best;
  };
  // the variables of a value, read from the element up; null when a name has no value
  const filled = (value, node, deep = 0) => {
    if (value === null || !/\bvar\(/.test(value)) return value;
    if (deep > 8) return null;
    let known = true;
    const v = value.replace(/\bvar\(\s*(--[\w-]+)\s*(?:,((?:[^()]|\((?:[^()]|\([^()]*\))*\))*))?\)/g, (_, name, fallback) => {
      for (let n = node; n; n = n.up) { const got = wins(n, new RegExp(`^${name}$`, 'i')); if (got) { if (got.value === null) known = false; return got.value ?? ''; } }
      if (fallback === undefined) known = false;
      return fallback ?? '';
    });
    return known ? filled(v, node, deep + 1) : null;
  };
  const sizes = new Map();
  const size = (node) => {
    if (sizes.has(node)) return sizes.get(node);
    const up = node.up ? size(node.up) : null, around = up ?? 16, set = wins(node, /^font(?:-size)?$/);
    let px = up;
    if (set) {
      const value = filled(set.value, node)?.replace(/!\s*important\s*$/i, '').trim(), rem = node.tag === 'html' ? 16 : size(rootOf(node)) ?? 16, scale = { w, h, rem, em: around };
      // the size in a `font` shorthand: the first part that has a unit or is a formula
      const parts = value ? splitTop(value.replace(/\s*\/\s*(?![^(]*\))/g, ' / '), /\s/) : [];
      const said = parts.length > 1 && !/^[\w-]+\($/.test(value) ? parts.find((p) => /^(?:clamp|min|max|calc)\(|^[\d.]+(?:[a-z]+|%)$/i.test(p)) : value;
      px = /^(?:inherit|unset|100%|1em)$/i.test(value ?? '') ? up : said ? lengthOf(said, scale) : NaN;
    } else if (/^h[1-6]$/.test(node.tag)) px = NaN; // the browser's own size, or a sheet nobody showed us
    if (node.open || node.classes.some((c) => /(?:^|:)text-/.test(c) && !live.some((r) => r.sel.includes(`.${c}`)))) px = NaN;
    sizes.set(node, px);
    return px;
  };
  const hidden = (node) => { for (let n = node; n?.up; n = n.up) if (NOT_SHOWN.test(n.tag) || n.classes.some((c) => UNSEEN_CLASS.test(c)) || /(?:^|\s)(?:hidden(?![\w-])|aria-hidden\s*=\s*["']?true)/.test(n.attrs) || /^none\b/i.test(wins(n, /^display$/)?.value ?? '') || /inset\(\s*50%|rect\(\s*0/i.test(wins(n, /^clip(?:-path)?$/)?.value ?? '')) return true; return false; };
  return { size, hidden };
}
const rootOf = (node) => { let n = node; while (n.up) n = n.up; return n; };
const FONTS_ONLY = /^(?:https?:)?\/\/(?:fonts\.(?:googleapis|bunny)\.\w+|use\.typekit\.net|api\.fontshare\.com|rsms\.me\/inter)\b|^@fontsource/i;
// sources: path → { code } of everything in the scan. Returns [{ file, line, m }]
function flatHeadlines(sources) {
  const out = [], sheets = new Map();
  const rulesOf = (path, code) => flatBlocks(code, path).filter((b) => !b.dark).flatMap((b) => { const ds = decls(b.body); return ds.some((d) => /^(?:font|font-size|display|clip|clip-path|--.*)$/.test(d.prop)) ? splitTop(b.selector, /,/).map((sel) => ({ sel, ds, at: b.at, layer: b.at.some((a) => /^@layer/i.test(a)), spec: specificity(sel) })) : []; });
  // the rules of a stylesheet and of those it imports; null when one of them is not in the scan
  const sheet = (file, seen = []) => {
    if (seen.includes(file)) return [];
    if (!sources.has(file) || !STYLE_EXT.has(extname(file).toLowerCase())) return null;
    if (sheets.has(file)) return sheets.get(file);
    const code = sources.get(file).code, got = [named(code, dirname(file), [...seen, file]), rulesOf(extname(file).toLowerCase(), code)];
    sheets.set(file, got[0] && [...got[0], ...got[1]]);
    return sheets.get(file);
  };
  const linked = (href, dir, seen) => (FONTS_ONLY.test(href) ? [] : /^(?:https?:)?\/\/|^[\w@][^.]*$|\btailwind/i.test(href) ? null : sheet(resolve(dir, href.replace(/[?#].*$/, '').replace(/^\//, '')), seen));
  const joined = (list) => (list.includes(null) ? null : list.flat());
  const named = (css, dir, seen) => joined([...css.matchAll(/@import\s+(?:url\(\s*)?["']?([^"')\s;]+)/g)].map((m) => linked(m[1], dir, seen)));
  for (const [file, { code }] of sources) {
    const ext = extname(file).toLowerCase();
    if (!MARKUP_EXT.has(ext) || !/<h1\b/i.test(code) || !/<h2\b/i.test(code) || NATIVE_FRAME.test(code)) continue;
    const links = [...code.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]).filter((l) => /\brel\s*=\s*["']?stylesheet/i.test(l) && !/\bmedia\s*=\s*["']?print/i.test(l)).map((l) => /\bhref\s*=\s*["']?([^"'\s>]+)/i.exec(l)?.[1] ?? '');
    const imports = [...code.matchAll(/^\s*import\s+["']([^"']+\.(?:css|scss|sass|less))["']/gm)].map((m) => m[1]);
    const own = cssChunks(code, ext).map((c) => c.src).join('\n');
    const rules = joined([...links, ...imports].map((href) => linked(href, dirname(file), [])).concat([named(own, dirname(file), []), rulesOf(ext, code)]));
    if (!rules?.length) continue;
    const all = pageTree(code), at = [];
    const texts = (node) => [...(node.text ? [node] : []), ...node.inside.flatMap(texts)];
    for (const view of FLAT.views) {
      const { size, hidden } = pageAt(rules, view), largest = (tag, sure) => {
        const list = all.filter((n) => n.tag === tag && !hidden(n)).map((n) => ({ n, px: texts(n).map(size) }));
        // an h1 nobody can work out may be the largest; an h2 nobody can work out only makes the step smaller
        if (sure && (!list.length || list.some((x) => !x.px.length || x.px.some((p) => !(p > 0))))) return null;
        return list.map((x) => ({ n: x.n, px: Math.max(0, ...x.px.filter((p) => p > 0)) })).sort((a, b) => b.px - a.px)[0] ?? null;
      };
      const h1 = largest('h1', true), h2 = largest('h2', false);
      if (h1 && h2?.px && h1.px >= FLAT.app && h1.px / h2.px < LEAD.headline - 0.005) at.push({ w: view[0], h1: h1.px, h2: h2.px, line: h1.n.line });
    }
    if (!at.length) continue;
    const worst = [...at].sort((a, b) => a.h1 / a.h2 - b.h1 / b.h2)[0], others = at.filter((a) => a !== worst).map((a) => a.w);
    out.push({ file, line: worst.line, m: `h1 ${Math.round(worst.h1)}px, h2 ${Math.round(worst.h2)}px at ${worst.w}px (${(worst.h1 / worst.h2).toFixed(2)} ×)${others.length ? `, too flat at ${others.join(' and ')}px too` : ''}` });
  }
  return out;
}

const IN_PAGE = /\.(?:html?|vue|svelte|astro)$/i;
// sheets: [{ file, order, selector, body, line, lines }], elements: markupElements(), ctx: { level }
function cascadeFindings(sheets, elements, ctx) {
  // a native preview keeps its platform's own padding: only a value near zero is broken there (rules/comfort.md → Levels)
  const native = ctx.platform !== 'web';
  const web = COMFORT[ctx.level].pad;
  const edge = (kind) => web[kind].map((v) => Math.min(CONSIST.px, v));
  const pads = native ? { chip: edge('chip'), control: edge('control') } : web;
  const haveMarkup = elements.length > 0;
  const rules = [];
  for (const b of sheets) {
    if (/@/.test(b.selector)) continue;
    const ds = decls(b.body);
    for (const sel of splitTop(b.selector, /,/)) rules.push({ ...b, sel, spec: specificity(sel), sub: subjectOf(sel), ds, pads: padSides(ds), at: rules.length });
  }
  const globals = rules.filter((r) => isGlobal(r.sub));
  const comps = rules.filter((r) => r.sub.classes.length && !r.sub.ids.length);
  if (!comps.length || (!globals.length && !elements.some((e) => e.style.length))) return [];
  // Large projects have thousands of rules and tags, so nothing below compares every rule with every tag: look up
  // by class, and keep one of each group of elements that no rule can tell apart.
  const byClass = (list, classesOf) => { const map = new Map(); for (const x of list) for (const k of new Set(classesOf(x))) { if (!map.has(k)) map.set(k, []); map.get(k).push(x); } return map; };
  const alike = new Map();
  for (const e of elements) if (e.classes.length) { const key = `${IN_PAGE.test(e.file) ? e.file : ''}|${e.tag}|${e.classes.join(' ')}|${e.up.join(' ')}`; if (!alike.has(key)) alike.set(key, e); }
  const elementsBy = byClass(alike.values(), (e) => e.classes);
  const compsBy = byClass(comps, (c) => c.sub.classes);
  const boxed = new Set(comps.filter((c) => DRAWS_BOX(c.ds)).flatMap((c) => c.sub.classes));
  // the elements that carry all of a component's classes, inside its ancestors
  const wearers = (c) => {
    const lists = c.sub.classes.map((k) => elementsBy.get(k) || []);
    return lists.reduce((a, b) => (b.length < a.length ? b : a)).filter((e) => c.sub.classes.every((k) => e.classes.includes(k)) && c.sub.ancestors.every((a) => e.up.includes(a)));
  };
  // can a global rule's subject land on an element that carries the component's classes? With markup, an element
  // must exist with the global's tag, the component's classes, and both rules' ancestor classes around it.
  // A page's own <style> block, or a component's scoped one, reaches only the tags of that file.
  const meets = (g, c, worn) => {
    const page = [g, c].filter((r) => r.local).map((r) => r.file);
    if (page.length === 2 && page[0] !== page[1]) return false;
    const gt = g.sub.tag;
    if (c.sub.tag && gt !== '*' && c.sub.tag !== gt) return false;
    if (haveMarkup) return worn().some((e) => (gt === '*' || e.tag === gt) && (!page.length || e.file === page[0]) && g.sub.ancestors.every((a) => e.up.includes(a)));
    if (gt === '*' || c.sub.tag === gt) return true;
    return /^(?:button|input|select|textarea|a)$/.test(gt) && c.sub.classes.some((k) => /btn|button|chip|fab|pill|tag|badge|icon|topic|tab|seg/i.test(k));
  };
  // does rule g win over rule c for one declaration? null when the order can't be known
  const beats = (g, gImp, c, cImp) => {
    if (gImp !== cImp) return gImp;
    const s = cmpSpec(g.spec, c.spec);
    if (s) return s > 0;
    if (g.file !== c.file) return null;
    return g.line > c.line || (g.line === c.line && g.order > c.order);
  };
  const out = [];
  const seen = new Set();
  for (const c of comps) {
    const kind = CHIP_NAME.test(c.sub.classes.join(' ')) ? 'chip' : 'control';
    const box = c.sub.classes.some((k) => boxed.has(k));
    let list = null;
    const worn = () => (list ??= wearers(c));
    const props = new Set(c.ds.map((d) => d.prop).filter((p) => CASCADE_PROPS.test(p)));
    const sides = Object.keys(c.pads);
    for (const g of globals) {
      if (!sides.some((k) => g.pads[k]) && !g.ds.some((d) => props.has(d.prop))) continue; // nothing to take away
      if (!meets(g, c, worn)) continue;
      // padding: sides the component sets at or above the floor, taken under it by the global rule
      if (box) {
        const lost = [];
        for (const [k, cv] of Object.entries(c.pads)) {
          const gv = g.pads[k];
          if (!gv) continue;
          const vertical = k === '0' || k === '2';
          const floor = pads[kind][vertical ? 0 : 1];
          if (cv.px < floor || gv.px >= floor) continue;
          if (vertical && c.ds.some((d) => /^(?:height|min-height|block-size)$/.test(d.prop))) continue;
          if (beats(g, gv.important, c, cv.important)) lost.push(`${SIDE_NAME[k]} ${gv.px}px (wants ${cv.px}px)`);
        }
        if (lost.length) {
          const key = `${c.file}:${c.line}:${c.sel}:pad`;
          if (!seen.has(key)) { seen.add(key); out.push({ tier: 'hard', id: 'cascade-floor', rule: c, match: `${g.sel.slice(0, 24)} (${g.spec.join(',')}) beats ${c.sel.slice(0, 24)} (${c.spec.join(',')}): ${lost.join(', ')} · floor ${pads[kind][0]}px top/bottom, ${pads[kind][1]}px sides at ${ctx.level}`, at: g }); }
        }
      }
      // any other property the component sets and the global rule takes away
      const gProps = new Map(g.ds.filter((d) => CASCADE_PROPS.test(d.prop)).map((d) => [d.prop, d]));
      for (const d of c.ds) {
        const gd = gProps.get(d.prop);
        if (!gd) continue;
        if (beats(g, /!important\s*$/i.test(gd.value), c, /!important\s*$/i.test(d.value))) {
          const key = `${c.file}:${c.line}:${c.sel}:${d.prop}`;
          if (seen.has(key)) continue; seen.add(key);
          out.push({ tier: 'cal', id: 'cascade-override', rule: c, at: g, match: `${g.sel.slice(0, 24)} (${g.spec.join(',')}) beats ${c.sel.slice(0, 24)} (${c.spec.join(',')}) on ${d.prop}: ${gd.value.slice(0, 20)} instead of ${d.value.slice(0, 20)}` });
        }
      }
    }
  }
  // inline style="" beats every stylesheet value without !important
  for (const e of elements) {
    if (!e.style.length || !e.classes.length) continue;
    const near = new Set(e.classes.flatMap((k) => compsBy.get(k) || []));
    const mine = [...near].sort((x, y) => x.at - y.at).filter((r) => (!r.local || r.file === e.file) && r.sub.classes.every((k) => e.classes.includes(k)) && (!r.sub.tag || r.sub.tag === e.tag));
    const ePads = padSides(e.style);
    const kind = CHIP_NAME.test(e.classes.join(' ')) ? 'chip' : 'control';
    const box = DRAWS_BOX([...mine.flatMap((r) => r.ds), ...e.style]);
    for (const [k, iv] of Object.entries(ePads)) {
      const vertical = k === '0' || k === '2';
      const floor = pads[kind][vertical ? 0 : 1];
      const won = mine.find((r) => r.pads[k] && !r.pads[k].important && r.pads[k].px >= floor);
      if (box && won && iv.px < floor) out.push({ tier: 'hard', id: 'cascade-floor', el: e, at: e, match: `inline style on <${e.tag} class="${e.classes.join(' ').slice(0, 20)}"> beats ${won.sel.slice(0, 24)}: ${SIDE_NAME[k]} ${iv.px}px (wants ${won.pads[k].px}px) · floor ${floor}px at ${ctx.level}` });
    }
    for (const d of e.style) {
      if (/^padding/.test(d.prop)) continue;
      const r = mine.find((x) => x.ds.some((y) => y.prop === d.prop && !/!important\s*$/i.test(y.value)));
      if (!r) continue;
      const theirs = r.ds.find((y) => y.prop === d.prop).value;
      if (theirs.trim() === d.value.trim()) continue;
      out.push({ tier: 'cal', id: 'inline-override', el: e, at: e, match: `style="${d.prop}: ${d.value.slice(0, 20)}" on <${e.tag} class="${e.classes.join(' ').slice(0, 20)}"> beats ${r.sel.slice(0, 24)} { ${d.prop}: ${theirs.slice(0, 20)} }` });
    }
  }
  return out;
}

// [r, g, b] (0 to 255) of a color written as hex, rgb(), hsl() or oklch(), or as black or white; null for anything else.
// WCAG contrast of two of them: null when either can't be read
function rgbOf(v) {
  if (typeof v !== 'string') return null;
  v = v.trim().toLowerCase();
  if (v === 'black') return [0, 0, 0];
  if (v === 'white') return [255, 255, 255];
  let m = v.match(/^#([0-9a-f]{3,8})$/);
  if (m) { let h = m[1]; if (h.length <= 4) h = h.slice(0, 3).split('').map((c) => c + c).join(''); h = h.slice(0, 6); if (h.length !== 6) return null; return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
  m = v.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
  if (m) return [+m[1], +m[2], +m[3]];
  m = v.match(/^hsla?\(\s*(-?[\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/);
  if (m) { const [h, sat, l] = [((+m[1] % 360) + 360) % 360, +m[2] / 100, +m[3] / 100], a = sat * Math.min(l, 1 - l); return [0, 8, 4].map((n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }); }
  m = v.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)(%?)\s+([\d.]+)/);
  if (!m) return null;
  const L = +m[1] / (m[2] ? 100 : 1), C = +m[3] * (m[4] ? 0.004 : 1), a = C * Math.cos(+m[5] * Math.PI / 180), b = C * Math.sin(+m[5] * Math.PI / 180);
  const [x, y, z] = [L + 0.3963377774 * a + 0.2158037573 * b, L - 0.1055613458 * a - 0.0638541728 * b, L - 0.0894841775 * a - 1.291485548 * b].map((n) => n ** 3);
  return [4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z, -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z, -0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z]
    .map((n) => Math.round(255 * Math.min(1, Math.max(0, n <= 0.0031308 ? 12.92 * n : 1.055 * n ** (1 / 2.4) - 0.055))));
}
function contrastOf(a, b) {
  const lum = (c) => { const [r, g, bl] = c.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; };
  const x = rgbOf(a), y = rgbOf(b);
  if (!x || !y) return null;
  const [hi, lo] = [lum(x), lum(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
}


// every <input>, <textarea>, <select> tag (and components with those names): [{ tag, attrs, line, index }]
function formTags(lines) {
  const text = lines.join('\n');
  return tagsIn(text).filter((t) => !t.close && /^(?:input|textarea|select)$/i.test(t.tag))
    .map((t) => ({ tag: t.tag.toLowerCase(), attrs: t.attrs, line: lineAt(text, t.index), index: t.index }));
}

const attr = (attrs, name) => { const m = attrs.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{\\s*["'\`]([^"'\`]*)["'\`]\\s*\\}|\\{([^}]*)\\})`, 'i')); return m ? (m[1] ?? m[2] ?? m[3] ?? m[4] ?? '') : null; };
const hasAttr = (attrs, name) => new RegExp(`(?:^|\\s)${name}(?=[\\s=/>]|$)`, 'i').test(attrs);

// ---------- missing icons (soft: source cannot see rendered component slots) ----------

function missingIcons(lines, ext, { icons }) {
  if (icons === 'none') return [];
  const toolbar = icons === 'balanced' || icons === 'rich';
  const out = [];
  const text = lines.join('\n');
  function check(index, label, context) {
    let match;
    if (/^close\b/i.test(label) && /(?:dialog|modal)(?:[-_ ]?header|.*\bheader\b)/i.test(context)) match = 'dialog close';
    else if (/^back\b/i.test(label) && /\bnav\b|nav(?:igation)?[-_ ]?(?:bar|header)|appbar/i.test(context)) match = 'navigation back';
    else if (toolbar && /toolbar|appbar/i.test(context)) match = 'toolbar button';
    if (match) out.push({ line: lineAt(text, index), match });
  }
  if (WEB.has(ext) && !STYLE_EXT.has(ext)) {
    // Keep ancestry, so the button after a toolbar is not part of it. Ignore
    // attributes like onClick={...} when deciding whether a button has a glyph.
    const parents = [];
    const glyph = /<(?:svg|img|i|ion-icon)\b|<[A-Z][\w.]*\b[^>]*\/>|\b(?:icon|startIcon|endIcon|prefixIcon)\s*=|material-symbols|[×←]|&times;/;
    for (const m of tagsIn(text)) {
      const { close, tag, self, attrs } = m;
      if (close) {
        const start = parents.findLastIndex((p) => p.tag === tag);
        if (start >= 0) parents.length = start;
        continue;
      }
      if (/^input$/i.test(tag) && (/\b(?:type|role)\s*=\s*[{"'`]*(?:search|searchbox)\b/i.test(attrs) || /^search\b/i.test(attr(attrs, 'aria-label') || attr(attrs, 'placeholder') || ''))) {
        const before = text.slice(Math.max(0, m.index - 300), m.index);
        const after = text.slice(m.end + 1, m.end + 1 + 300);
        const adjacent = /(?:<\/(?:svg|i|ion-icon)>|<(?:[A-Z][\w.]*|img)\b[^>]*\/>)\s*$/.test(before) || /^\s*<(?:svg\b|i\b|img\b|ion-icon\b|[A-Z][\w.]*\b[^>]*\/>)/.test(after);
        if (!adjacent && !glyph.test(attrs)) out.push({ line: lineAt(text, m.index), match: 'search input' });
      }
      if (/^(?:button|a)$/i.test(tag) && !self) {
        const inner = text.slice(m.end + 1, m.end + 1 + 800).match(/^([\s\S]*?)<\/(?:button|a)>/i)?.[1];
        if (inner && !glyph.test(attrs + '>' + inner)) {
          const label = inner.replace(/<[^>]*>/g, '').trim();
          if (/[\p{L}\p{N}]/u.test(label) && (tag !== 'a' || /^back\b/i.test(label))) check(m.index, label, parents.map(p => p.name).join(' '));
        }
      }
      if (!self && !/^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i.test(tag)) {
        parents.push({ tag, name: [tag, attr(attrs, 'role'), attr(attrs, 'className'), attr(attrs, 'class')].join(' ') });
      }
    }
  } else if (['.swift', '.kt', '.kts', '.dart'].includes(ext)) {
    // Native calls can span several lines and contain closures. Bound each
    // control at its own closing delimiter, not the next unrelated icon.
    let contexts = [];
    const calls = /\b((?:Outlined|Basic)?TextField|TextFormField|(?:Text|Outlined|Elevated|Filled)?Button|Toolbar\w*|toolbar|\w*AppBar|\w*(?:Dialog|Modal)Header|NavigationBar|NavHeader|Dialog|Header)\b\s*(?=[({])/g;
    for (const m of text.matchAll(calls)) {
      contexts = contexts.filter(c => c.end > m.index);
      const start = m.index + m[0].length;
      const block = text.slice(start, start + 4096);
      let end = 0, depth = 0;
      for (const t of block.matchAll(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[(){}]/g)) {
        if (t[0].length > 1) continue;
        depth += /[({]/.test(t[0]) ? 1 : -1;
        if (depth === 0) {
          end = t.index + 1;
          if (!/^\s*(?:label\s*:\s*)?\{/.test(block.slice(end))) break;
        }
      }
      if (!end) continue;
      const body = block.slice(0, end);
      if (!/(?:Field|Button)$/.test(m[1])) {
        contexts.push({ name: m[1] + (/navigationBarLeading/.test(body) ? ' navigationBarLeading' : ''), end: start + end });
        continue;
      }
      if (/\b(?:Icon|Image|Label)\s*\(|\bsystemImage\s*:|\b(?:leadingIcon|prefixIcon|suffixIcon)\s*[:=]\s*(?!\s*null\b)/.test(body)) continue;
      if (m[1].endsWith('Field')) {
        if (/["']search\b/i.test(body) && !/Image\(systemName:\s*"magnifyingglass"\)\s*;?\s*$/.test(text.slice(Math.max(0, m.index - 100), m.index))) out.push({ line: lineAt(text, m.index), match: 'search input' });
      } else {
        const label = body.match(/(?:^\(|\bText\s*\()\s*["']([^"']+)["']/)?.[1];
        if (label) check(m.index, label, contexts.map(c => c.name).join(' '));
      }
    }
  }
  return out;
}

// ---------- file rules (stacked patterns) ----------

// a component that brings its own words: by its name, or by a prop that carries them
const WORDS = /^(?:[A-Z][\w.]*)?(?:Text|Label|Title|Message|Trans|Translate|Translation|Name|Caption|VisuallyHidden|ScreenReaderOnly)\b|^[A-Z][\w.]* (?:[\s\S]*\s)?(?:aria-label|label|text|title|alt|i18nKey|defaultMessage|children)\s*=/;

// `<X/>` from an icon package, or a name that says icon; a component this file never imports counts as one
const ICON_FROM = /icon|lucide|phosphor|tabler|feather|remix|awesome|glyph|svg/i;
function isGlyph(name, text) {
  if (/icon|svg|glyph|spinner|loader/i.test(name)) return true;
  const from = [...text.matchAll(/\bimport\s+(?:type\s+)?([^;'"]*?)\s+from\s+["']([^"']+)["']/g)].find((m) => new RegExp(`\\b${name.split('.')[0]}\\b`).test(m[1]));
  return !from || ICON_FROM.test(from[2]);
}
// the name of the call whose brackets hold an index: Tooltip(message: …, child: | )
function callAround(text, index) {
  let depth = 0;
  for (let i = index - 1; i >= Math.max(0, index - 3000); i--) {
    if (/[)\]}]/.test(text[i])) depth++;
    else if (/[([{]/.test(text[i]) && depth-- === 0) return text[i] === '(' ? /([\w.]+)\s*$/.exec(text.slice(Math.max(0, i - 80), i))?.[1] ?? '' : '';
  }
  return '';
}
// s from `name(` to its closing bracket, with a trailing `{ … }` block
function callAt(text, from) {
  const open = text.indexOf('(', from), end = open < 0 ? -1 : closing(text, open);
  if (end < 0) return text.slice(from, from + 600);
  const block = /^\s*\{/.exec(text.slice(end + 1, end + 40)), last = block ? closing(text, end + block[0].length) : end;
  return text.slice(from, (last < 0 ? end : last) + 1);
}
// tags still open at an index, innermost last
function openAround(tags, index) {
  const open = [];
  for (const t of tags) {
    if (t.index >= index) break;
    if (t.close) { const k = open.findLastIndex((x) => x.tag === t.tag); if (k >= 0) open.length = k; }
    else if (!t.self && !VOID_TAG.test(t.tag)) open.push(t);
  }
  return open;
}

// Several matches of one rule in one file, told as one finding: `${n} small (…)`. Waivers are read for each match first
// (main → waivers), so one comment hides one match. at: [{ i: line, m: text }]; under `min` open matches it is no pattern.
function grouped(at, label, min = 1) {
  at.sort((a, b) => a.i - b.i);
  const say = (list) => `${list.length} ${label}${list[0].m ? ` (${list[0].m})` : ''}`;
  return at.length >= min ? [{ line: at[0].i, match: say(at), group: { at, say, min } }] : [];
}

// The folder a file's project starts in, and whether any of its files says `re`. A rule asks only after it found something.
const GRADLE = ['settings.gradle', 'settings.gradle.kts'], projects = new Map();
function projectOf(rel, names) {
  for (let dir = dirname(resolve(rel)), up = 0; up < 12; up++, dir = dirname(dir)) if (names.some((n) => existsSync(join(dir, n)))) return dir;
  return null;
}
function inProject(rel, names, ext, re) {
  const home = projectOf(rel, names) ?? dirname(resolve(rel)), key = `${home} ${re}`;
  if (!projects.has(key)) { const files = []; walk(home, files); projects.set(key, files.filter((f) => f.endsWith(ext)).slice(0, 3000).some((f) => re.test(readText(f)))); }
  return projects.get(key);
}
// a call from its opening bracket to the one that closes it
function callText(text, open) {
  let depth = 0;
  for (let i = open; i < text.length && i < open + 3000; i++) if ('([{'.includes(text[i])) depth++; else if (')]}'.includes(text[i]) && !--depth) return text.slice(open, i + 1);
  return text.slice(open, open + 3000);
}

// Left and right that read the same in both directions: a box centred with 50% and moved back by half its width, and two
// sides with one value (`left: 0; right: 0`). A logical property would break the first and change nothing in the second.
const HALF_BACK = { left: /translate(?:X|3d)?\(\s*-50%/, right: /translate(?:X|3d)?\(\s*50%/ };
function mirrored(ds, { prop, value }) {
  const side = /(?:^|-)(left|right)(?=$|-)/.exec(prop)?.[1];
  if (!side) return false;
  const get = (name) => ds.findLast((d) => d.prop === name)?.value;
  if (get(prop.replace(side, side === 'left' ? 'right' : 'left')) === value) return true;
  const centred = (s) => /^50%/.test(get(s) ?? '') && (HALF_BACK[s].test(get('transform') ?? '') || (s === 'left' ? /^-50%/ : /^50%/).test(get('translate') ?? '') || /^-\d/.test(get(`margin-${s}`) ?? ''));
  return prop === side ? centred(side) : prop === `margin-${side}` && centred(side);
}
const TW_CENTRED = [[/^left-(?:1\/2|\[50%\])$/, /^(?:-translate-x-1\/2|translate-x-\[-50%\])$/], [/^right-(?:1\/2|\[50%\])$/, /^translate-x-(?:1\/2|\[50%\])$/]];
const TW_PAIR = { left: 'right', ml: 'mr', pl: 'pr' };
function withoutMirrored(line) {
  return line.replace(/(?<=["'`]|@apply\s)[^"'`;]*/g, (text) => {
    const list = text.split(/\s+/), drop = new Set();
    for (const [side, back] of TW_CENTRED) if (list.some((c) => back.test(c))) for (const c of list) if (side.test(c)) drop.add(c);
    for (const c of list) {
      const other = c.replace(/^((?:[\w-]+:)*-?)(left|ml|pl)(?=-)/, (_, before, k) => before + TW_PAIR[k]);
      if (other !== c && list.includes(other)) drop.add(c).add(other);
    }
    return drop.size ? text.replace(/\S+/g, (c) => (drop.has(c) ? ' '.repeat(c.length) : c)) : text;
  });
}

// the class names of a tag's attributes: every literal joined, or (`apart`) one entry per literal, because the branches of a condition don't meet
function classesOf(attrs, apart = false) {
  const m = /\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|(\{))/.exec(attrs);
  if (!m) return null;
  let all = [m[1] ?? m[2]];
  if (m[3]) { const from = m.index + m[0].length - 1, end = closing(attrs, from); all = [...attrs.slice(from, end < 0 ? undefined : end).matchAll(/"([^"]*)"|'([^']*)'|`([^`]*)`/g)].map((x) => x[1] ?? x[2] ?? x[3]); }
  return apart ? all : all.join(' ');
}

const FILE_RULES = [
  {
    id: 'div-button', tier: 'hard', scope: 'web',
    hint: 'A click handler on a non-interactive element (UX-H3). Use <button> or <a>, which bring focus, keyboard, and a signifier.',
    test: (lines) => {
      const out = [];
      const text = lines.join('\n');
      for (const t of tagsIn(text)) {
        if (t.close || !/^(?:div|span|li|img|p|td|tr)$/.test(t.tag) || /\brole\s*=/.test(t.attrs)) continue;
        const m = t.attrs.match(/(?:^|\s)(?:onClick|@click|on:click|v-on:click|\(click\))\s*=\s*/);
        if (!m) continue;
        // a scrim closes what lies over it, and a control with its own keys is reachable (its role is the reviewer's)
        if (/backdrop|overlay|scrim|(?:fixed|absolute)\s[^"'`]*\binset-0\b/i.test(t.attrs) || /(?:onKey|@key|on:key|onkey|\(key)\w+/i.test(t.attrs)) continue;
        // `<div @click="close">` around menu items: the items are the controls, the wrapper only closes after them
        if (!/\bclass(?:Name)?\s*=|\bstyle\s*=/.test(t.attrs) && /=\s*["'{]+\s*close(?:\(\))?\s*["'}]/.test(t.attrs)) continue;
        // a handler that only stops the event from reaching a parent is not an action
        if (/^[{"'\s]*\(?\s*(\w+)\s*\)?\s*=[>\uE000]\s*\{?\s*\1\.(?:stopPropagation|preventDefault)\(\)\s*;?\s*\}?\s*[}"']/.test(t.attrs.slice(m.index + m[0].length))) continue;
        out.push({ line: lineAt(text, t.index), match: `<${t.tag} … click handler>` });
      }
      return out;
    },
  },
  {
    id: 'rounded-shadow-everywhere', tier: 'soft', scope: 'web',
    hint: 'rounded-2xl + shadow-lg on everything. Use the shape scale; separate surfaces by tone or a full hairline.',
    test: (lines) => {
      const at = lines.map((l, i) => (/rounded-(?:2xl|3xl)/.test(l) && /shadow-(?:lg|xl|2xl)/.test(l) ? i : -1)).filter((i) => i >= 0);
      return grouped(at.map((i) => ({ i })), 'elements', 3);
    },
  },
  {
    id: 'eyebrow-everywhere', tier: 'soft', scope: 'web',
    hint: 'Tracked all-caps eyebrow over every section. Keep one where it labels something real.',
    test: (lines) => {
      const at = lines.map((l, i) => ((/\buppercase\b/.test(l) && /tracking-(?:wide|wider|widest|\[)/.test(l)) || /text-transform\s*:\s*uppercase/i.test(l) ? i : -1)).filter((i) => i >= 0);
      return grouped(at.map((i) => ({ i })), 'eyebrows', 4);
    },
  },
  {
    id: 'uniform-section-padding', tier: 'soft', scope: 'web',
    hint: 'Every section has the same padding. Give sections a rhythm from their content.',
    test: (lines) => {
      const tally = new Map();
      lines.forEach((l, i) => {
        if (!/<section\b/i.test(l)) return;
        const m = l.match(/\bpy-(\d+|\[[^\]]+\])\b/);
        if (m) { const t = tally.get(m[1]) || []; t.push(i); tally.set(m[1], t); }
      });
      for (const [v, at] of tally) if (at.length >= 4) return grouped(at.map((i) => ({ i })), `sections with py-${v}`, 4);
      return [];
    },
  },
  {
    id: 'fade-up-everywhere', tier: 'soft', scope: 'web',
    hint: 'The same reveal on every section. At most one orchestrated moment per product; Bold adds one motion signature (elements/motion.md).',
    test: (lines) => {
      const re = /initial=\{\{\s*opacity:\s*0\s*,\s*y:\s*\d+|data-aos=["']fade-up|animate-fade-(?:up|in-up)|fadeInUp|\bfade-up\b/;
      const at = lines.map((l, i) => (re.test(l) ? i : -1)).filter((i) => i >= 0);
      return grouped(at.map((i) => ({ i })), 'reveals', 3);
    },
  },
  {
    id: 'lucide-five', tier: 'soft', scope: 'web',
    hint: 'The stock icon set for "features". Pick icons that show this product\'s objects, or drop the icons.',
    test: (lines) => {
      const set = new Set(['Sparkles', 'Zap', 'Shield', 'ShieldCheck', 'BarChart3', 'Rocket', 'TrendingUp', 'Layers', 'Globe']);
      const found = new Set();
      let first = -1;
      lines.forEach((l, i) => {
        if (!/lucide/.test(l) && !/from\s+['"]lucide/.test(l)) return;
        for (const m of l.matchAll(/\b([A-Z]\w+)\b/g)) if (set.has(m[1])) { found.add(m[1]); if (first < 0) first = i; }
      });
      return found.size >= 3 ? [{ line: first, match: [...found].join(', ') }] : [];
    },
  },
  {
    id: 'icon-missing', tier: 'soft', scope: 'all',
    hint: 'Check the component icon slot: search, dialog close and navigation back at essential+, toolbar buttons at balanced+. Keep the text label where required (elements/icons.md → Plan).',
    test: missingIcons,
  },
  {
    id: 'icon-no-name', tier: 'floor', scope: 'all',
    hint: 'An icon-only control with no accessible name (UX-F4). Add aria-label or visually hidden text (web), contentDescription (Compose), tooltip or semanticLabel (Flutter), plus a tooltip on pointer platforms. See elements/icons.md → Icon-only.',
    test: (lines, ext) => {
      const out = [];
      const text = lines.join('\n');
      const starts = []; lines.reduce((n, l) => (starts.push(n), n + l.length + 1), 0);
      if (WEB.has(ext)) {
        const tags = tagsIn(text);
        for (const [k, t] of tags.entries()) {
          const { tag, attrs } = t;
          if (t.close || t.self || !/^(?:button|a)$/.test(tag)) continue;
          const end = tags.slice(k + 1).find((x) => x.close && x.tag === tag);
          if (!end) continue;
          const inner = text.slice(t.end + 1, end.index);
          if (/\b(?:aria-label|aria-labelledby|title)\s*=|\baria-hidden\s*=\s*["'{]+true|[:[](?:attr\.)?aria-label\]?\s*=|\{\s*\.\.\./i.test(attrs)) continue;
          if (!/<svg\b|<i\b|<[A-Z][\w.]*\b[^>]*\/>|<img\b/.test(inner)) continue;
          // a component that renders words (<FormattedMessage id="…"/>, <Trans/>) is a label, not a glyph
          if (tagsIn(text).some((x) => x.index > t.end && x.index < end.index && WORDS.test(x.tag + ' ' + x.attrs))) continue;
          if (/<img\b[^>]*\balt\s*=\s*(?:["'][^"']+["']|\{)/.test(inner) || /<(?:img|svg|i)\b[^>]*\btitle\s*=/.test(inner) || /<title\b/.test(inner)) continue;
          // a part of the project (<Logo/>, <Avatar/>, <SearchBar/>) may bring its own name: only a glyph surely has none
          if ([...inner.matchAll(/<([A-Z][\w.]*)/g)].some(([, name]) => !isGlyph(name, text))) continue;
          const rest = inner.replace(/<svg\b[\s\S]*?<\/svg>/g, ' ').replace(/<i\b[^>]*>[\s\S]*?<\/i>/g, ' ').replace(/<[^>]+>/g, ' ');
          if (/[\p{L}\p{N}{]/u.test(rest)) continue;
          out.push({ line: lineAt(text, t.index), match: `<${tag}> icon only, no accessible name` });
        }
      } else if (ext === '.kt' || ext === '.kts') {
        lines.forEach((l, i) => {
          if (!/\bIconButton\s*\(/.test(l)) return;
          const win = callAt(text, starts[i] + l.search(/\bIconButton\s*\(/));
          if ((/contentDescription\s*=\s*null/.test(win) || /\bIcon\(\s*[\w.]+(?:\([^()]*\))?\s*,\s*null\b/.test(win)) && !/contentDescription\s*=\s*(?!null)\S|\bText\s*\(/.test(win)) out.push({ line: i, match: 'IconButton with contentDescription = null' });
        });
      } else if (ext === '.dart') {
        lines.forEach((l, i) => {
          if (!/\bIconButton\s*\(/.test(l)) return;
          const win = callAt(text, starts[i] + l.search(/\bIconButton\s*\(/));
          const at = starts[i] + l.search(/\bIconButton\s*\(/), glyph = /\bicon\s*:\s*(?:const\s+)?([\w.]+)\s*\(/.exec(win)?.[1];
          // named by the Tooltip or Semantics it sits in; an icon part of the project may name itself
          if (/^(?:\w*Tooltip|Semantics)$/.test(callAround(text, at)) || (glyph && /^[A-Z]/.test(glyph) && !/^(?:\w*Icon|FaIcon|SvgPicture\.\w+|Image\.\w+)$/.test(glyph)) || (glyph && /^(?!Icon$|FaIcon$|AdaptiveIcon$)\w+Icon$/.test(glyph) && !/\bIcons\.|[Ii]con\s*:.*\bicon\s*:/s.test(win))) return;
          if (!/\btooltip\s*:|\bsemanticLabel\s*:|\blabel\s*:/.test(win) && !/\b(?:Tooltip|Semantics)\s*\([^()]*$/.test(text.slice(Math.max(0, starts[i] - 300), starts[i]))) out.push({ line: i, match: 'IconButton without tooltip or semanticLabel' });
        });
      }
      return out;
    },
  },
  {
    id: 'icon-only-nav', tier: 'hard', scope: 'all',
    hint: 'Navigation without the labels its platform expects (UX-H13): tab bars, navigation bars, and mobile bottom navigation always show labels. See elements/icons.md → Icon-only.',
    test: (lines, ext) => {
      const out = [];
      const text = lines.join('\n');
      if (WEB.has(ext)) {
        for (const m of text.matchAll(/<nav\b([^>]*)>([\s\S]*?)<\/nav>/g)) {
          if (!/bottom|tab-?bar|mobile-nav|bottom-nav/i.test(m[1])) continue;
          const items = [...m[2].matchAll(/<(a|button)\b[^>]*>([\s\S]*?)<\/\1>/g)];
          const iconOnly = items.filter((it) => !/[\p{L}\p{N}{]/u.test(it[2].replace(/<svg\b[\s\S]*?<\/svg>/g, ' ').replace(/<i\b[^>]*>[\s\S]*?<\/i>/g, ' ').replace(/<[^>]+>/g, ' ')));
          if (items.length >= 3 && iconOnly.length === items.length) out.push({ line: lineAt(text, m.index), match: `${items.length} icon-only items in bottom navigation` });
        }
      } else if (ext === '.kt' || ext === '.kts') {
        lines.forEach((l, i) => {
          if (!/\bNavigationBarItem\s*\(/.test(l)) return;
          const win = windowAt(lines, i, 10, /\bNavigationBarItem\s*\(/);
          if (!/\blabel\s*=/.test(win) || /alwaysShowLabel\s*=\s*false/.test(win)) out.push({ line: i, match: 'NavigationBarItem without a shown label' });
        });
      } else if (ext === '.swift') {
        lines.forEach((l, i) => {
          if (!/\.tabItem\s*\{/.test(l)) return;
          const win = windowAt(lines, i, 4, /\.tabItem\s*\{/);
          if (/\bImage\s*\(/.test(win) && !/\b(?:Text|Label)\s*\(/.test(win)) out.push({ line: i, match: '.tabItem with an image and no label' });
        });
      } else if (ext === '.dart') {
        lines.forEach((l, i) => {
          if (/show(?:Selected|Unselected)Labels\s*:\s*false|NavigationDestinationLabelBehavior\.alwaysHide/.test(l)) out.push({ line: i, match: l.trim().slice(0, 60) });
        });
      }
      return out;
    },
  },
  {
    id: 'rtl-physical', tier: 'soft', scope: 'web',
    hint: 'RTL is in scope (DESIGN.md text-direction) but layout uses physical left/right. Use logical properties: margin-inline-start, padding-inline-end, inset-inline-start, text-align: start; Tailwind ms-/me-/ps-/pe-/start-/end-.',
    test: (lines, ext, ctx) => {
      if (!ctx.rtl) return [];
      const at = [];
      const text = lines.join('\n');
      for (const b of cssBlocks(text, ext)) {
        const ds = decls(b.body);
        for (const d of ds) {
          if (mirrored(ds, d)) continue;
          if (/^(?:margin|padding|border)-(?:left|right)(?:-[\w-]+)?$|^(?:left|right)$/.test(d.prop) || (/^(?:text-align|float|clear)$/.test(d.prop) && /\b(?:left|right)\b/.test(d.value))) at.push({ i: b.line, m: `${d.prop}: ${d.value}` });
        }
      }
      lines.forEach((l, i) => {
        if (!/\bclass(?:Name)?\s*=|@apply\b/.test(l)) return;
        const m = withoutMirrored(l).match(/(?<![\w-])(?:[\w-]+:)*(?:-?m[lr]-[\w.[\]-]+|p[lr]-[\w.[\]-]+|(?:left|right)-[\w.[\]-]+|rounded-[lr](?:-[\w-]+)?|border-[lr](?:-[\w-]+)?|text-(?:left|right)|float-(?:left|right))(?![\w-])/);
        if (m) at.push({ i, m: m[0] });
      });
      return grouped(at, 'physical');
    },
  },
  {
    id: 'small-target', tier: 'floor', scope: 'web',
    hint: 'A control smaller than the target floor (UX-F1): 24 × 24 CSS px web, 44 pt Apple, 48 dp Android. Grow the hit area with padding or min-size; the visual pass confirms.',
    test: (lines, ext, ctx) => {
      const out = [];
      const need = Math.min(TARGET.web, TARGET[ctx.platform]); // a macOS preview may go down to its own 20
      lines.forEach((l, i) => {
        for (const tag of l.matchAll(/<(button|a)\b[^>]*?\bclass(?:Name)?=["'{`]([^"'`}]*)/g)) {
          for (const m of tag[2].matchAll(/(?<![\w-])((?:size|h)-(?:([1-5]|0\.5|1\.5|2\.5|3\.5)|\[(1?\d|2[0-3])px\]))(?![\w.-])/g)) {
            if ((m[3] ? +m[3] : 4 * m[2]) < need) { out.push({ line: i, match: `<${tag[1]}> ${m[1]}` }); return; }
          }
        }
      });
      const text = lines.join('\n');
      for (const b of cssBlocks(text, ext)) {
        if (!/(?:^|[\s,>+~])(?:button|\.btn[\w-]*|\.icon-button|\.icon-btn|\[role=["']?button["']?\]|\.chip|\.close)(?=$|[\s,:.[>+~])/.test(b.selector)) continue;
        for (const d of decls(b.body)) {
          if (!/^(?:min-)?(?:height|width|block-size|inline-size)$/.test(d.prop)) continue;
          const v = d.value.match(/^(\d*\.?\d+)(px|rem|em)\b/);
          if (v && toPx(+v[1], v[2]) < need) { out.push({ line: b.line, match: `${b.selector.slice(0, 40)} { ${d.prop}: ${d.value} }` }); break; }
        }
      }
      return out;
    },
  },
  {
    id: 'color-only-state', tier: 'floor', scope: 'web',
    hint: 'State carried by color alone (UX-F2). Add text, an icon, an underline, or a weight change; check the grayscale capture.',
    test: (lines, ext) => {
      const out = [];
      const text = lines.join('\n');
      const hasCue = /error[-_]?(?:message|text|hint)|field[-_]?error|helper|aria-describedby|::(?:before|after)/i.test(text);
      for (const b of cssBlocks(text, ext)) {
        const ds = decls(b.body);
        if (/(?:^|[\s,])(?:p|li|article|main|blockquote|\.prose|\.content|\.body)\s+a(?=$|[\s,:])/.test(b.selector) && !/nav|menu|sidebar|toc|chapter|breadcrumb|pagination|footer|header|tabs?\b/i.test(b.selector) && ds.some((d) => d.prop === 'text-decoration' && /^none\b/.test(d.value))) {
          out.push({ line: b.line, match: `${b.selector.slice(0, 40)} { text-decoration: none }` });
          continue;
        }
        const stateSel = /:invalid|\[aria-invalid/.test(b.selector) || (/\.(?:error|is-invalid|has-error|invalid)(?![\w-])/.test(b.selector) && /input|textarea|select|field|control/i.test(b.selector));
        if (hasCue || !stateSel || !ds.length) continue;
        if (ds.every((d) => /^(?:color|border-color|outline-color|background-color|border(?:-(?:top|right|bottom|left))?-color)$/.test(d.prop) || (/^(?:border|outline)$/.test(d.prop) && /^\d*\.?\d+px\s+solid\s+\S+$/.test(d.value)))) {
          out.push({ line: b.line, match: `${b.selector.slice(0, 40)} { ${ds.map((d) => d.prop).join('; ')} }` });
        }
      }
      return out;
    },
  },
  {
    id: 'preticked-consent', tier: 'floor', scope: 'web',
    hint: 'A pre-checked consent or marketing box (UX-F3). Leave it unchecked; the user opts in.',
    test: (lines) => {
      const out = [];
      const words = /newsletter|marketing|offers|promotion|subscribe|consent|partners|third[- ]part|share my|updates|tips|personali[sz]/i;
      for (const f of formTags(lines)) {
        if (f.tag !== 'input' || !/^checkbox$/i.test(attr(f.attrs, 'type') || '')) continue;
        const checked = hasAttr(f.attrs, 'checked') && !/\bchecked\s*=\s*\{(?!\s*true\s*\})/.test(f.attrs) || hasAttr(f.attrs, 'defaultChecked') && !/\bdefaultChecked\s*=\s*\{\s*false\s*\}/.test(f.attrs);
        if (!checked) continue;
        const ctx = lines.slice(Math.max(0, f.line - 1), f.line + 3).join(' ');
        if (words.test(ctx)) out.push({ line: f.line, match: 'checked consent box' });
      }
      return out;
    },
  },
  {
    id: 'placeholder-label', tier: 'hard', scope: 'web',
    hint: 'An input labelled only by its placeholder (UX-H4). Add a visible <label>, and mark required or optional in text.',
    test: (lines) => {
      const out = [];
      const text = lines.join('\n');
      const forIds = new Set([...text.matchAll(/\b(?:for|htmlFor)\s*=\s*["'{`]+([\w-]+)/g)].map((m) => m[1]));
      for (const f of formTags(lines)) {
        const type = (attr(f.attrs, 'type') || '').toLowerCase();
        if (['hidden', 'submit', 'button', 'reset', 'image', 'checkbox', 'radio'].includes(type)) continue;
        if (attr(f.attrs, 'placeholder') === null) continue;
        if (attr(f.attrs, 'aria-label') !== null || attr(f.attrs, 'aria-labelledby') !== null) continue;
        const id = attr(f.attrs, 'id');
        if (id && forIds.has(id)) continue;
        if (attr(f.attrs, 'label') !== null || attr(f.attrs, 'accessibilityLabel') !== null || /(?:^|\s):?read[Oo]nly(?=[\s=/>]|$)/.test(f.attrs)) continue;
        // `placeholder={placeholder}`: a reusable field, named where it is used
        if (/^(?:\$?props\.|this\.)?placeholder$/.test((attr(f.attrs, 'placeholder') || '').trim()) && /[:{]/.test(f.attrs)) continue;
        if (openAround(tagsIn(text), f.index).some((t) => /Field|FormItem|FormControl|FormGroup|FormRow|Setting|Label/.test(t.tag) && /(?:^|\s):?(?:label|title)\s*=/.test(t.attrs))) continue;
        // a label right before it is seen, even when it is not tied to the field
        const near = tagsIn(text).findLast((t) => t.index < f.index && t.close && /(?:^|\.)\w*label$/i.test(t.tag));
        if (near && f.index - near.end < 400 && !/<(?:input|textarea|select)\b/i.test(text.slice(near.end, f.index))) continue;
        // a wrapper that passes its props on gets its label from the caller; register("email") brings none
        if (/\{\s*\.\.\.[\w$.]+\s*\}|\bv-bind\s*=\s*["']\$attrs/.test(f.attrs)) continue;
        const label = tagsIn(text).findLast((t) => t.index < f.index && /^label$/i.test(t.tag) && !t.self);
        if (label && !label.close) continue;
        out.push({ line: f.line, match: `<${f.tag} placeholder="${(attr(f.attrs, 'placeholder') || '').slice(0, 30)}">` });
      }
      return out;
    },
  },
  {
    id: 'hidden-at-rest', tier: 'hard', scope: 'web',
    hint: 'Content that stays invisible if the reveal script or observer never runs. Start visible, or hide it only after JS runs (a .js class, @media (scripting: enabled)).',
    test: (lines, ext) => {
      const out = [];
      const text = lines.join('\n');
      const fallback = /scripting\s*:\s*(?:none|enabled)|\.no-js|<noscript|html\.js\b|\.js\s+[.#[\w]/.test(text);
      if (!fallback) {
        for (const b of cssBlocks(text, ext)) {
          if (!/reveal|fade|animate|aos|appear|in-?view|on-?scroll|data-animate/i.test(b.selector)) continue;
          if (/-(?:enter|leave|exit|appear)(?:-from|-to|-active|-done)?(?![\w-])|-(?:from|to)(?![\w-])|data-state|(?:^|[.\w-])[-_.]?hid(?:e|den)\b|:hover|:focus|\[hidden\]/.test(b.selector)) continue;
          // a menu, scrim or toast is closed at rest; it opens on an action, not on a reveal script
          if (/overlay|backdrop|scrim|menu|dropdown|modal|dialog|tooltip|popover|toast|drawer/i.test(b.selector) || decls(b.body).some((d) => d.prop === 'pointer-events' && /^none\b/.test(d.value))) continue;
          if (decls(b.body).some((d) => d.prop === 'opacity' && /^0(?:\.0+)?\s*(?:!important)?$/.test(d.value))) out.push({ line: b.line, match: `${b.selector.slice(0, 40)} { opacity: 0 }` });
        }
      }
      lines.forEach((l, i) => {
        if (/\bdata-aos=/.test(l) && !fallback) out.push({ line: i, match: 'data-aos (hidden until AOS runs)' });
        else if (/whileInView/.test(l) && /initial=\{\{[^}]*\bopacity:\s*0(?![.\d])/.test(l)) out.push({ line: i, match: 'initial opacity 0 + whileInView' });
      });
      return out;
    },
  },
  {
    id: 'one-sided-native', tier: 'hard', scope: 'native',
    hint: 'A hand-drawn stripe on one side in native code. Use the platform list or separator component, a tonal surface, or a full border.',
    test: (lines, ext, ctx) => nativeLines(lines, ext).filter((h) => !(h.width !== null && h.width <= 1) || accented(h.win, ctx.vars)),
  },
  {
    id: 'one-sided-divider', tier: 'soft', scope: 'native',
    hint: DIVIDER_HINT,
    test: (lines, ext, ctx) => nativeLines(lines, ext).filter((h) => h.width !== null && h.width <= 1 && !accented(h.win, ctx.vars)).map((h) => ({ ...h, tier: ctx.borders === 'strict' ? 'hard' : undefined })),
  },
  {
    id: 'fake-glass-native', tier: 'hard', scope: 'native', idiom: ['chrome', 'controls'],
    hint: 'Blur plus a light translucent edge: fake glass on a non-Apple target. Use the platform material (Mica, Acrylic) or a solid tonal surface.',
    test: (lines, ext) => {
      if (['.swift'].includes(ext)) return [];
      const text = lines.join('\n');
      const blur = text.search(/Modifier\.blur\(|\.blur\(\s*[\d.]+\.dp|BackdropFilter\s*\(|ImageFilter\.blur|\bFastBlur\b|\bGaussianBlur\b|blurEnabled:\s*true/);
      if (blur < 0) return [];
      if (!/Color\.White\.copy\(\s*alpha|Colors\.white\.with(?:Opacity|Values|Alpha)|border\.color:\s*["']#(?:[0-9a-f]{2})ffffff["']|rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*0?\.\d+\s*\)|Qt\.rgba\(\s*1\s*,\s*1\s*,\s*1\s*,\s*0?\.\d+\)/i.test(text)) return [];
      return [{ line: lineAt(text, blur), match: 'blur + translucent white edge' }];
    },
  },
  {
    id: 'multiple-primary', tier: 'soft', scope: 'all',
    hint: 'Several primary actions in one view (UX-S1). Keep one dominant action; make the rest secondary or tertiary.',
    test: (lines) => {
      const re = /variant=\{?["']primary["']|\bbtn-primary\b|\bbutton--primary\b|\bsuggested-action\b|AccentButtonStyle|\.borderedProminent\b|\.glassProminent\b/;
      const at = lines.map((l, i) => (re.test(l) ? i : -1)).filter((i) => i >= 0);
      return grouped(at.map((i) => ({ i })), 'primary actions', 3);
    },
  },
  {
    id: 'input-type-missing', tier: 'soft', scope: 'web',
    hint: 'A field without the right type, inputmode, or autocomplete (UX-S9). See elements/forms.md → Input types and tolerance.',
    test: (lines) => {
      const out = [];
      for (const f of formTags(lines)) {
        if (f.tag !== 'input') continue;
        const type = (attr(f.attrs, 'type') || 'text').toLowerCase();
        const key = [attr(f.attrs, 'name'), attr(f.attrs, 'id'), attr(f.attrs, 'placeholder'), attr(f.attrs, 'aria-label')].filter(Boolean).join(' ').toLowerCase();
        const ac = attr(f.attrs, 'autocomplete');
        let miss = null;
        if (type === 'number' && /card|cc-?num|zip|postal|postcode|phone|tel|otp|code|cvc|cvv|pin/.test(key)) miss = 'type="number" on a digit string: use inputmode="numeric"';
        else if (/e-?mail/.test(key) && type !== 'email' && !ac) miss = 'email without type="email"';
        else if (/phone|\btel\b|mobile/.test(key) && type !== 'tel' && !ac) miss = 'phone without type="tel"';
        else if (/\botp\b|one-?time|verification code/.test(key) && ac !== 'one-time-code') miss = 'code without autocomplete="one-time-code"';
        else if (/zip|postal|postcode|address|first-?name|last-?name|full-?name|card-?number|cc-/.test(key) && !ac) miss = 'no autocomplete token';
        if (miss) out.push({ line: f.line, match: miss });
      }
      return out;
    },
  },
  {
    id: 'off-scale-spacing', tier: 'soft', scope: 'web',
    hint: 'Spacing off the token scale (UX-S6). Use a DESIGN.md spacing token; keep space between groups larger than within them.',
    test: (lines, ext, ctx) => {
      const at = [];
      lines.forEach((l, i) => { for (const m of l.matchAll(/(?<![\w-])(?:[\w-]+:)*(?:p|px|py|pt|pb|pl|pr|ps|pe|m|mx|my|mt|mb|ml|mr|ms|me|gap|gap-x|gap-y|space-x|space-y)-\[(\d+(?:\.\d+)?)px\]/g)) if (!ctx.spacing.size || !ctx.spacing.has(+m[1])) at.push({ i, m: m[0] }); });
      if (ctx.spacing.size) {
        const text = lines.join('\n');
        for (const b of cssBlocks(text, ext)) for (const d of decls(b.body)) {
          if (!/^(?:padding|margin|gap|row-gap|column-gap)(?:-[\w-]+)?$/.test(d.prop)) continue;
          for (const v of d.value.matchAll(/(\d*\.?\d+)px/g)) if (+v[1] > 1 && !ctx.spacing.has(+v[1])) { at.push({ i: b.line, m: `${d.prop}: ${d.value}` }); break; }
        }
      }
      return grouped(at, 'off-scale');
    },
  },
  {
    id: 'off-scale-breakpoint', tier: 'soft', scope: 'web',
    hint: 'A media query at a width the project does not use. Use a width from `settings.breakpoints` in DESIGN.md, or add the new step there with the user\'s yes.',
    test: (lines, ext, ctx) => {
      if (!ctx.breakpoints.size) return [];
      const known = (n) => [...ctx.breakpoints].some((b) => Math.abs(b - n) <= DRIFT.bp);
      const at = [];
      lines.forEach((l, i) => {
        if (/@media\b/.test(l)) for (const m of l.matchAll(/(?:(?:min|max)-width\s*:|width\s*(?:<=?|>=?))\s*(\d*\.?\d+)(px|em|rem)\b/g)) { const n = toPx(+m[1], m[2]); if (!known(n)) at.push({ i, m: m[0].trim() }); }
        for (const m of l.matchAll(/(?<![\w-])(?:min|max)-\[(\d*\.?\d+)(px|em|rem)\]:/g)) { const n = toPx(+m[1], m[2]); if (!known(n)) at.push({ i, m: m[0] }); }
      });
      return grouped(at, 'off-scale');
    },
  },
  {
    id: 'heading-depth', tier: 'soft', scope: 'web',
    hint: 'Headings more than three levels below the page title (h5, h6) (UX-S3). Keep content areas to h2–h4; style is not a heading level.',
    test: (lines) => {
      const i = lines.findIndex((l) => /<h[56]\b|^\s*#{5,6}\s/.test(l));
      return i >= 0 ? [{ line: i, match: lines[i].trim().slice(0, 40) }] : [];
    },
  },
  {
    id: 'measure', tier: 'cal', scope: 'web',
    hint: 'Running text too wide or too narrow (UX-S7): keep a measure a reader can follow (the MEASURE range in this script).',
    test: (lines, ext, ctx) => {
      const out = [];
      const maxCh = MEASURE.maxChBy[ctx.platform] ?? MEASURE.maxCh;
      lines.forEach((l, i) => { const m = l.match(/(?:<p\b|<article\b|\bprose\b)[^>]*\b(max-w-(?:none|4xl|5xl|6xl|7xl|full|screen(?:-\w+)?))\b/); if (m) out.push({ line: i, match: m[1] }); });
      for (const b of cssBlocks(lines.join('\n'), ext)) {
        if (!/(?:^|[\s,])(?:p|article|\.prose|\.content|\.body-text|\.article)(?=$|[\s,:.])/.test(b.selector)) continue;
        for (const d of decls(b.body)) {
          if (d.prop !== 'max-width') continue;
          const ch = d.value.match(/^(\d+)ch/); const px = d.value.match(/^(\d+)px/);
          if ((ch && (+ch[1] > maxCh || +ch[1] < MEASURE.minCh)) || (px && +px[1] > MEASURE.maxPx)) out.push({ line: b.line, match: `${b.selector.slice(0, 30)} { max-width: ${d.value} }` });
        }
      }
      return out;
    },
  },
  {
    id: 'tight-padding', tier: 'cal', scope: 'all',
    hint: 'A box component with too little space inside on some side (UX-S13). Use a step of the spacing scale at or above the level\'s floor, or record the deliberate exception (rules/comfort.md).',
    test: (lines, ext, ctx) => {
      const lv = COMFORT[ctx.level];
      const at = [];
      const text = lines.join('\n');
      if (WEB.has(ext)) {
        const KIND = [
          ['chip', /(?:^|[\s,.#>+~])[\w-]*(?:chip|badge|tag|pill)[\w-]*(?=$|[\s,:.[>+~])/i],
          ['control', /(?:^|[\s,>+~])(?:button|input|select|textarea)(?=$|[\s,:.[>+~])|\.(?:btn|button|input|field-control|select)[\w-]*(?=$|[\s,:.[>+~])/i],
          ['cell', /(?:^|[\s,>+~])(?:td|th)(?=$|[\s,:.[>+~])|\.(?:cell|table-cell)(?=$|[\s,:.[>+~])/i],
          ['card', /\.[\w-]*(?:card|panel|dialog|modal|popover|sheet|callout|tile)[\w-]*/i],
        ];
        for (const b of cssBlocks(text, ext)) {
          if (/::|@/.test(b.selector)) continue;
          const kind = (KIND.find(([, re]) => re.test(b.selector)) || [])[0];
          if (!kind) continue;
          const ds = decls(b.body);
          const hasBox = ds.some((d) => /^(?:background|background-color|box-shadow)$/.test(d.prop) && !NEUTRAL_VALUE.test(d.value)) || ds.some((d) => /^border(?:-width)?$/.test(d.prop) && !NEUTRAL_VALUE.test(d.value));
          if ((kind === 'card' || kind === 'chip') && !hasBox) continue;
          const sides = [null, null, null, null];
          for (const d of ds) {
            if (d.prop === 'padding') { const v = boxSides(d.value); if (v) v.forEach((n, k) => { sides[k] = n; }); }
            else { const m = d.prop.match(/^padding-(top|right|bottom|left)$/); if (m) { const v = boxSides(d.value); if (v) sides[SIDE_NAME.indexOf(m[1])] = v[0]; } }
          }
          if (sides.every((n) => n === null)) continue;
          const fixedHeight = ds.some((d) => /^(?:height|min-height|block-size|line-height)$/.test(d.prop));
          const g = paddingGap(kind, sides, lv, { fixedHeight });
          if (g) at.push({ i: b.line, m: `${b.selector.slice(0, 30)} ${gapText(g, lv, ctx.level)}` });
        }
        lines.forEach((l, i) => {
          if (!/\bclass(?:Name)?\s*=/.test(l)) return;
          for (const m of l.matchAll(/<(button|input|select|textarea|td|th|div|section|article|li|span|a)\b[^>]*?\bclass(?:Name)?=["'{`]+([^"'`}]+)/g)) {
            const [, tag, cls] = m;
            const tokens = cls.split(/\s+/);
            const has = (re) => tokens.some((t) => re.test(t));
            let kind = null;
            if (/^(?:button|input|select|textarea)$/.test(tag) || (tag === 'a' && has(/^(?:btn|button)(?:-[\w-]+)?$/))) kind = 'control';
            else if (tag === 'td' || tag === 'th') kind = 'cell';
            else if (has(/^(?:badge|chip|tag|pill)$/)) kind = 'chip';
            else if (/^(?:div|section|article|li)$/.test(tag) && has(/^rounded(?:-[a-z0-9]+)?$/) && !has(/^rounded-full$/) && has(/^(?:border|shadow(?:-[\w[\]]+)?|bg-[\w[\]/#-]+)$/)) kind = 'card';
            if (!kind) continue;
            if (has(/^size-/) || (has(/^w-/) && has(/^h-/))) continue;
            const sides = [null, null, null, null];
            let any = false;
            for (const key of ['p', 'px', 'py', 'pt', 'pr', 'pb', 'pl', 'ps', 'pe']) {
              for (const t of tokens) {
                const mm = t.match(new RegExp(`^${key}-(.+)$`));
                if (!mm) continue;
                const n = twPx(mm[1]);
                if (n === null) continue;
                any = true;
                TW_SIDE[key].forEach((k) => { sides[k] = n; });
              }
            }
            if (!any) continue;
            const g = paddingGap(kind, sides, lv, { fixedHeight: has(/^h-/) });
            if (g) at.push({ i, m: `<${tag}> ${gapText(g, lv, ctx.level)}` });
          }
        });
      } else {
        const numIn = (str) => { const m = str.match(/(\d*\.?\d+)/); return m ? +m[1] : null; };
        lines.forEach((l, i) => {
          let sides = null;
          const near = (a, b) => lines.slice(Math.max(0, i + a), i + b + 1).join('\n');
          if (ext === '.swift') {
            const m = l.match(/\.padding\(\s*(?:\.(horizontal|vertical|all)\s*,\s*)?(\d*\.?\d+)\s*\)/);
            if (!m || !/\.background\(/.test(near(0, 3)) || !/\.cornerRadius\(|\.clipShape\(|\.overlay\(/.test(near(0, 4))) return;
            const n = +m[2];
            sides = m[1] === 'horizontal' ? [null, n, null, n] : m[1] === 'vertical' ? [n, null, n, null] : [n, n, n, n];
          } else if (ext === '.kt' || ext === '.kts') {
            const m = l.match(/\.padding\(\s*(?:(all|horizontal|vertical)\s*=\s*)?(\d*\.?\d+)\.dp\s*(?:,\s*(?:(vertical|horizontal)\s*=\s*)?(\d*\.?\d+)\.dp)?\s*\)/);
            if (!m || !/\b(?:Card|ElevatedCard|OutlinedCard|Surface)\s*\(/.test(near(-5, 0))) return;
            const a = +m[2], b = m[4] ? +m[4] : null;
            sides = m[1] === 'horizontal' || (b !== null && m[3] === 'vertical') ? [b, a, b, a] : m[1] === 'vertical' ? [a, null, a, null] : [a, a, a, a];
          } else if (ext === '.dart') {
            const all = l.match(/EdgeInsets\.all\(\s*(\d*\.?\d+)\s*\)/);
            const sym = l.match(/EdgeInsets\.symmetric\(([^)]*)\)/);
            if (!all && !sym) return;
            if (!/\bdecoration\s*:\s*BoxDecoration|\bCard\s*\(/.test(near(-4, 4))) return;
            if (all) sides = [+all[1], +all[1], +all[1], +all[1]];
            else { const v = sym[1].match(/vertical\s*:\s*(\d*\.?\d+)/), h = sym[1].match(/horizontal\s*:\s*(\d*\.?\d+)/); sides = [v ? +v[1] : null, h ? +h[1] : null, v ? +v[1] : null, h ? +h[1] : null]; }
          } else return;
          const g = paddingGap('card', sides, lv);
          if (g) at.push({ i, m: `card ${gapText(g, lv, ctx.level)}` });
        });
      }
      return grouped(at, 'tight');
    },
  },
  {
    id: 'small-text', tier: 'cal', scope: 'web',
    hint: 'Text set smaller than the density level allows (UX-S7, UX-S13). Raise it to the level\'s size, or record the deliberate exception (rules/comfort.md).',
    test: (lines, ext, ctx) => {
      const lv = COMFORT[ctx.level];
      const at = [];
      const text = lines.join('\n');
      const BODYISH = /(?:^|[\s,>+~])(?:html|body|p|li|td|th|input|textarea|select|blockquote|dd)(?=$|[\s,:.[>+~])|\.(?:prose|content|body|body-text|text|article|lead|description)(?=$|[\s,:.[>+~])/i;
      for (const b of cssBlocks(text, ext)) {
        if (/::|@/.test(b.selector)) continue;
        for (const d of decls(b.body)) {
          if (d.prop !== 'font-size') continue;
          const v = d.value.match(/^(\d*\.?\d+)(px|rem|em)\b/);
          if (!v) continue;
          const px = toPx(+v[1], v[2]);
          if (px < lv.min) at.push({ i: b.line, m: `${b.selector.slice(0, 30)} { font-size: ${d.value} } · any text expected ≥ ${lv.min}px at ${ctx.level}` });
          else if (BODYISH.test(b.selector) && px < lv.body) at.push({ i: b.line, m: `${b.selector.slice(0, 30)} { font-size: ${d.value} } · body text expected ≥ ${lv.body}px at ${ctx.level}` });
        }
      }
      lines.forEach((l, i) => {
        if (!/\bclass(?:Name)?\s*=/.test(l)) return;
        for (const m of l.matchAll(/<(\w+)\b[^>]*?\bclass(?:Name)?=["'{`]+([^"'`}]+)/g)) {
          const [, tag, cls] = m;
          for (const t of cls.split(/\s+/)) {
            const arb = t.match(/^text-\[(\d*\.?\d+)px\]$/);
            const px = arb ? +arb[1] : TW_TEXT[t];
            if (!px) continue;
            if (px < lv.min) at.push({ i, m: `<${tag}> ${t} · any text expected ≥ ${lv.min}px at ${ctx.level}` });
            else if (/^(?:p|li|td|th|input|textarea|select|blockquote|dd)$/.test(tag) && px < lv.body) at.push({ i, m: `<${tag}> ${t} · body text expected ≥ ${lv.body}px at ${ctx.level}` });
          }
        }
      });
      return grouped(at, 'small');
    },
  },
  {
    id: 'tight-leading', tier: 'cal', scope: 'web',
    hint: 'Running text with less line height than the density level allows (UX-S13). Raise line-height for body text; headings may stay tighter (rules/comfort.md).',
    test: (lines, ext, ctx) => {
      const lv = COMFORT[ctx.level];
      const at = [];
      const text = lines.join('\n');
      const BODYISH = /(?:^|[\s,>+~])(?:html|body|p|li|td|dd|blockquote)(?=$|[\s,:.[>+~])|\.(?:prose|content|body|body-text|text|article|lead|description)(?=$|[\s,:.[>+~])/i;
      for (const b of cssBlocks(text, ext)) {
        if (/::|@/.test(b.selector) || !BODYISH.test(b.selector) || /(?:^|[\s,>+~])h[1-6](?=$|[\s,:.[>+~])/.test(b.selector)) continue;
        const ds = decls(b.body);
        const fs = ds.find((d) => d.prop === 'font-size');
        const fsPx = fs && (fs.value.match(/^(\d*\.?\d+)(px|rem|em)\b/) ? toPx(+fs.value.match(/^(\d*\.?\d+)/)[1], fs.value.match(/(px|rem|em)\b/)[1]) : null);
        for (const d of ds) {
          if (d.prop !== 'line-height') continue;
          let ratio = null;
          if (/^\d*\.?\d+$/.test(d.value)) ratio = +d.value;
          else if (/^\d*\.?\d+%$/.test(d.value)) ratio = parseFloat(d.value) / 100;
          else { const v = d.value.match(/^(\d*\.?\d+)(px|rem|em)\b/); if (v && v[2] !== 'em' && fsPx) ratio = toPx(+v[1], v[2]) / fsPx; else if (v && v[2] === 'em') ratio = +v[1]; }
          if (ratio !== null && ratio < lv.leading) at.push({ i: b.line, m: `${b.selector.slice(0, 30)} { line-height: ${d.value} } · ${ratio.toFixed(2)} < ${lv.leading} at ${ctx.level}` });
        }
      }
      lines.forEach((l, i) => {
        if (!/\bclass(?:Name)?\s*=/.test(l)) return;
        for (const m of l.matchAll(/<(p|li|td|dd|blockquote)\b[^>]*?\bclass(?:Name)?=["'{`]+([^"'`}]+)/g)) {
          for (const t of m[2].split(/\s+/)) {
            const arb = t.match(/^leading-\[(\d*\.?\d+)\]$/);
            const ratio = arb ? +arb[1] : TW_LEAD[t];
            if (ratio && ratio < lv.leading) at.push({ i, m: `<${m[1]}> ${t} · ${ratio} < ${lv.leading} at ${ctx.level}` });
          }
        }
      });
      return grouped(at, 'tight');
    },
  },
  {
    id: 'pure-black-white', tier: 'cal', scope: 'web',
    hint: 'Pure black text on pure white (or the reverse) glares over long reading (UX-S13). Use a near-black on a near-white, or the reverse in dark themes; check contrast still meets the target.',
    test: (lines, ext, ctx) => {
      const at = [];
      const text = lines.join('\n');
      for (const b of cssBlocks(text, ext)) {
        const ds = decls(b.body);
        const fg = ds.find((d) => d.prop === 'color');
        const bg = ds.find((d) => d.prop === 'background' || d.prop === 'background-color');
        if (!fg || !bg) continue;
        const f = fg.value.replace(/\s*!important$/, ''), g = splitTop(bg.value.replace(/\s*!important$/, ''), /\s/)[0] ?? '';
        for (const { values: [x, y] } of colorsShown([f, g], b.dark, ctx.vars)) {
          if (!((PURE_BLACK.test(x) && PURE_WHITE.test(y)) || (PURE_WHITE.test(x) && PURE_BLACK.test(y)))) continue;
          at.push({ i: b.line, m: `${b.selector.slice(0, 30)} { color: ${named(f, x)}; background: ${named(g, y)} }` });
          break;
        }
      }
      lines.forEach((l, i) => {
        if (!/\bclass(?:Name)?\s*=/.test(l)) return;
        for (const m of l.matchAll(/\bclass(?:Name)?=["'{`]+([^"'`}]+)/g)) {
          const t = m[1].split(/\s+/);
          if ((t.includes('text-black') && t.includes('bg-white')) || (t.includes('text-white') && t.includes('bg-black'))) at.push({ i, m: `${t.includes('text-black') ? 'text-black bg-white' : 'text-white bg-black'}` });
        }
      });
      return grouped(at, 'pairs');
    },
  },
  {
    id: 'wall-of-text', tier: 'cal', scope: 'web',
    hint: 'A paragraph over MEASURE.blockWords words (UX-S3). Break it with a subheading, a list, or an emphasized key phrase.',
    test: (lines) => {
      const text = lines.join('\n');
      for (const m of text.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)) {
        const words = m[1].replace(/<[^>]+>|\{[^}]*\}/g, ' ').trim().split(/\s+/).filter(Boolean).length;
        if (words > MEASURE.blockWords) return [{ line: lineAt(text, m.index), match: `${words} words in one paragraph` }];
      }
      return [];
    },
  },
  {
    id: 'nowrap-no-overflow', tier: 'cal', scope: 'web',
    hint: 'Text kept on one line with no plan for a long label (elements/components.md → Every component, Fit). Add an ellipsis (overflow hidden + text-overflow: ellipsis, or Tailwind `truncate`), let it wrap, or give the control room.',
    test: (lines, ext) => {
      const out = [];
      lines.forEach((l, i) => {
        for (const m of l.matchAll(/\bclass(?:Name)?=["'{`]([^"'`}]*)/g)) {
          if (/(?:^|\s)whitespace-nowrap(?:\s|$)/.test(m[1]) && !/(?:^|\s)(?:truncate|text-ellipsis|overflow-(?:x-)?(?:auto|scroll))(?:\s|$)/.test(m[1])) { out.push({ line: i, match: 'whitespace-nowrap, no truncate' }); break; }
        }
      });
      for (const b of cssBlocks(lines.join('\n'), ext)) {
        const d = decls(b.body);
        if (!d.some((x) => x.prop === 'white-space' && /^nowrap\b/.test(x.value))) continue;
        if (d.some((x) => x.prop === 'text-overflow' || (/^overflow(?:-x)?$/.test(x.prop) && /auto|scroll/.test(x.value)))) continue;
        out.push({ line: b.line, match: `${b.selector.slice(0, 40)} { white-space: nowrap }` });
      }
      return out;
    },
  },
  {
    id: 'platform-icon-leak', tier: 'hard', scope: 'web', idiom: ['controls', 'chrome'],
    hint: 'Idiom leakage (rules/anti-slop.md → Hard tells): a preview of an iOS screen (--platform ios, or a data-platform="ios" frame) draws Material icons (elements/icons.md → Previews). Use exported SF Symbols where the license allows, or an open stand-in labelled as one; system bars use iOS glyphs. The scan is a hint: the visual pass decides (elements/icons.md → Checks).',
    test: (lines, ext, ctx) => {
      // frames that say what they stand for (data-platform) win over --platform
      const text = lines.join('\n');
      const declared = new Set([...text.matchAll(/data-platform=["'](ios|android|web)["']/gi)].map((m) => m[1].toLowerCase()));
      if (!(declared.size ? declared.has('ios') : ctx.platform === 'ios')) return [];
      const i = lines.findIndex((l) => /material-symbols-(?:outlined|rounded|sharp)|family=Material\+(?:Symbols|Icons)|\bmaterial-icons\b|from\s+['"]@(?:material-symbols|mui\/icons-material)|viewBox=["']0 -960 960 960["']/.test(l));
      if (i < 0) return [];
      // a file with iOS and Android frames may use Material on the Android ones: flag only when Material is its only set
      if (declared.has('android') && [...iconSetsIn(text).keys()].some((n) => !/^Material|^MUI/.test(n))) return [];
      return [{ line: i, match: lines[i].trim().slice(0, 50) }];
    },
  },
  {
    id: 'vh-no-dvh', tier: 'cal', scope: 'web',
    hint: 'A full-height block sized with 100vh only (platforms/web/responsive.md → Input and viewport). Phone browsers count the hidden address bar in vh, so the bottom is cut off. Add a dvh or svh value after it (`min-height: 100vh; min-height: 100dvh`), or Tailwind `min-h-dvh`.',
    test: (lines, ext) => {
      const text = lines.join('\n');
      if (/\d+(?:d|s|l)vh\b|\b(?:min-|max-)?h-(?:dvh|svh|lvh)\b/.test(text)) return [];
      const out = [];
      lines.forEach((l, i) => {
        for (const m of l.matchAll(/\bclass(?:Name)?=["'{`]([^"'`}]*)/g)) if (/(?:^|\s)(?:min-)?h-screen(?:\s|$)/.test(m[1])) { out.push({ line: i, match: 'h-screen, no dvh' }); break; }
      });
      for (const b of cssBlocks(text, ext)) for (const d of decls(b.body)) if (/^(?:min-|max-)?height$/.test(d.prop) && /^100vh\b/.test(d.value)) out.push({ line: b.line, match: `${b.selector.slice(0, 40)} { ${d.prop}: 100vh }` });
      return out;
    },
  },
  {
    id: 'hover-only', tier: 'cal', scope: 'web',
    hint: 'A control or detail shown only on hover (platforms/web/responsive.md → Input and viewport). Touch screens have no hover. Show it on focus too (`:focus-within`, Tailwind `group-focus-within:`), keep it visible where `@media (hover: none)` or `(pointer: coarse)`, or show it at rest.',
    test: (lines, ext) => {
      const text = lines.join('\n');
      const out = [];
      const shows = (v) => /^(?:1|visible|block|flex|grid|inline(?:-\w+)?)\b/.test(v);
      if (!/:focus-within|:focus-visible|@media\s*\(\s*(?:hover|any-hover|pointer)/.test(text)) {
        for (const b of cssBlocks(text, ext)) {
          if (!/:hover\b/.test(b.selector)) continue;
          const d = decls(b.body);
          if (d.some((x) => (x.prop === 'opacity' || x.prop === 'visibility' || x.prop === 'display') && shows(x.value))) out.push({ line: b.line, match: `${b.selector.slice(0, 40)} reveals on hover` });
        }
      }
      lines.forEach((l, i) => {
        for (const m of l.matchAll(/\bclass(?:Name)?=["'{`]([^"'`}]*)/g)) {
          if (/(?:^|\s)(?:group-)?hover:(?:opacity-100|visible|block|flex|grid|inline-flex)(?:\s|$)/.test(m[1]) && !/(?:group-)?focus(?:-within|-visible)?:|(?:pointer-coarse|hover-none):/.test(m[1])) { out.push({ line: i, match: 'shown on hover only' }); break; }
        }
      });
      return out;
    },
  },
  {
    id: 'fixed-wide-width', tier: 'cal', scope: 'web',
    hint: 'A fixed width over 320px (platforms/web/responsive.md → Patterns). On a narrow phone the page scrolls sideways. Use max-width with a fluid width (`width: 100%; max-width: 480px`), minmax() in a grid, or a container query.',
    test: (lines, ext) => {
      const out = [];
      for (const b of cssBlocks(lines.join('\n'), ext)) {
        const d = decls(b.body);
        if (d.some((x) => x.prop === 'max-width' || x.prop === 'max-inline-size')) continue;
        for (const x of d) {
          const m = /^(width|min-width|inline-size|min-inline-size)$/.test(x.prop) && x.value.match(/^(\d+(?:\.\d+)?)(px|rem)\b/);
          if (m && toPx(+m[1], m[2]) > 320) { out.push({ line: b.line, match: `${b.selector.slice(0, 40)} { ${x.prop}: ${x.value} }` }); break; }
        }
      }
      lines.forEach((l, i) => {
        for (const m of l.matchAll(/\bclass(?:Name)?=["'{`]([^"'`}]*)/g)) {
          const w = m[1].match(/(?:^|\s)((?:min-)?w-\[(\d+)px\])/);
          if (w && +w[2] > 320 && !/(?:^|\s)max-w-/.test(m[1])) { out.push({ line: i, match: `${w[1]}, no max-w` }); break; }
        }
      });
      return out;
    },
  },
  {
    id: 'lorem-ipsum', tier: 'cal', scope: 'all',
    hint: 'Filler text on a finished screen. Write the real words from the brief; mark a draft with `[draft copy]` (elements/copy.md).',
    test: (lines, ext, ctx, rel) => {
      if (!(MARKUP_EXT.has(ext) || ext === '.mdx' || TEXTS.has(rel.slice(rel.lastIndexOf('.')).toLowerCase())) || OFF_SCREEN.test(rel) || /(?:tests?|testutils|fixtures?|mocks?|mockups?|demos?|docs|examples?|samples?|storybook|seeds?|debug\w*|playground|specs?)(?=[\\/._-])|\w(?:Test|Debug)\w*\.\w+$/i.test(rel)) return [];
      return grouped(lines.map((l, i) => ({ i, m: l.match(/\blorem\s+ipsum\b[^<"'`]{0,24}/i)?.[0].trim() })).filter((x) => x.m && !(ext === '.mdx' && fenced({ lines, i: x.i })) && !/\b(?:import|require|match|includes|test|loremIpsum|SKELETON)\b|title:\s*["']Test/i.test(`${lines[x.i - 1] ?? ''}${lines[x.i]}`)), 'filler texts');
    },
  },
  // ---------- faults that the code already shows (5.1.0, reported, never counted: evals/README.md → 1h, new rules) ----------
  {
    id: 'no-focus-style', tier: 'cal', scope: 'web',
    hint: 'The focus outline is taken away on a button or link and nothing replaces it (rules/base.md → Floors). Give `:focus-visible` a ring or a border that shows.',
    test: (lines, ext) => {
      const text = lines.join('\n'), blocks = flatBlocks(text, ext), at = [];
      const SHOWS = /^(?:outline(?!-offset)|box-shadow|border|background|text-decoration|filter)/, bare = (sel) => sel.replace(/:{1,2}(?:focus(?:-visible|-within)?|active|hover)\b/g, '').replace(/\s+/g, ' ').trim();
      const shows = (b) => decls(b.body).some((d) => SHOWS.test(d.prop) && !/^(?:none|0(?:px)?|transparent|unset)\s*(?:!important)?$/.test(d.value));
      const focused = blocks.filter((b) => /:focus|\[data-focus/.test(b.selector) && shows(b)).flatMap((b) => splitTop(b.selector, /,/).map(bare));
      for (const b of blocks) {
        const off = decls(b.body).find((d) => /^outline(?:-style|-width)?$/.test(d.prop) && /^(?:none|0(?:px)?)\s*(?:!important)?$/.test(d.value));
        // a text field shows the caret (WCAG 2.4.7), so only buttons and links are judged; a new color counts as a style
        if (!off || shows(b) || (/:focus/.test(b.selector) && decls(b.body).some((d) => /^(?:color|opacity|transform)$/.test(d.prop)))) continue;
        const left = splitTop(b.selector, /,/).map((x) => x.trim()).filter((sel) => {
          if (/:focus:not\(:focus-visible\)|:not\(:focus-visible\)|:active\b|:hover\b|::?-moz-|::-webkit/.test(sel) || /:focus-within/.test(text)) return false; // the box around the field shows it
          const subject = bare(sel).split(/[\s>+~]+/).pop();
          if (!subject || !/^(?:a|button|summary)\b|btn|button|link(?![a-z])|\[role=["']?button/i.test(subject) || /^(?:html|body|main|section|div|h[1-6]|dialog|iframe|canvas|svg|video|td|tr)\b/.test(subject) || /tabindex|editor|editable|ProseMirror|dialog|modal|popover|popup|drawer|overlay|sheet|panel|content|container|wrapper|viewport|menu(?![\w-]*(?:item|button|link))|list(?:box)?$|slider|range|thumb|canvas|handwriting|prompt|composer|command|search|combobox|tag-?input|widget|global\(/i.test(subject)) return false;
          return !focused.some((f) => f === '' || f === '*' || f === bare(sel) || f.split(/[\s>+~]+/).pop() === subject || (/^(?:\*|a|button|input|select|textarea)$/.test(f) && subject.startsWith(f)));
        });
        if (left.length) at.push({ i: b.line, m: `${left[0].slice(0, 40)} { ${off.prop}: ${off.value} }` });
      }
      if (!blocks.some((b) => /^(?:\*|:where\([^)]*\))?:focus-visible$|(?:^|,)\s*:focus-visible/.test(b.selector) && shows(b)) && MARKUP_EXT.has(ext)) for (const t of tagsIn(text)) {
        if (t.close || !/^(?:a|button)$/i.test(t.tag) || /tabindex=["'{]*-1/i.test(t.attrs)) continue;
        const c = classesOf(t.attrs);
        if (c && /(?:^|\s)(?:focus(?:-visible)?:)?outline-(?:none|hidden|0)(?=\s|$)/.test(c) && !/focus-?(?:ring|style|input)/i.test(t.attrs) && !/focus-within/.test(text) && !/(?:focus|group-focus|peer-focus|data-\[focus)[\w-]*\]?:(?!outline-(?:none|hidden|0)(?:\s|$))|focus-?ring|\bring-/.test(c) && !/type=["'](?:range|hidden|file)/.test(t.attrs)) at.push({ i: lineAt(text, t.index), m: `<${t.tag}> ${c.match(/\S*outline-(?:none|hidden|0)/)[0]}` });
      }
      return grouped(at, 'without a focus style');
    },
  },
  {
    id: 'missing-image', tier: 'cal', scope: 'web',
    hint: 'A picture with an empty source: people see a broken frame. Point it at a real file, or take it out.',
    test: (lines, ext) => {
      if (!MARKUP_EXT.has(ext)) return [];
      const text = lines.join('\n');
      // a script fills an <img id>; a picture made to be hidden is no picture yet
      const at = tagsIn(text).filter((t) => !t.close && t.tag === 'img' && /(?:^|\s)src\s*=\s*(["'])\s*#?\s*\1/.test(t.attrs) && !/(?:^|\s)(?:id|hidden|srcset|data-[\w-]+)\b|[:[]src|\{\s*\.\.\./i.test(t.attrs));
      return grouped(at.map((t) => ({ i: lineAt(text, t.index), m: '<img src="">' })), 'broken pictures');
    },
  },
  {
    id: 'low-contrast', tier: 'cal', scope: 'web',
    hint: 'Text and its background, set in one rule, are under 4.5:1 (3:1 for large text) (rules/base.md → Floors). Darken or lighten one of them, and check the page: a photo or a gradient behind is not seen here.',
    test: (lines, ext, ctx) => {
      const at = [];
      for (const b of flatBlocks(lines.join('\n'), ext)) {
        if (/hljs|token\b|radio|checkbox|disabled|placeholder|logo|::(?:selection|before|after|marker)|icon|check|dot\b|bullet|swatch|avatar|spinner|\[aria-disabled|:not\(:enabled\)|progress|skeleton|::-webkit/i.test(b.selector)) continue;
        const ds = decls(b.body), get = (re) => ds.findLast((d) => re.test(d.prop))?.value.replace(/\s*!important$/, '');
        const fg = get(/^color$/), bg = get(/^background(?:-color)?$/);
        if (!fg || !bg || /gradient|url\(|\/\s*[\d.]+%?\s*\)|(?:rgba|hsla)\(|#(?:[0-9a-f]{4}|[0-9a-f]{8})\b|transparent|mix\(/i.test(`${fg} ${bg}`) || ds.some((d) => d.prop === 'background-image' || (/^font-size$/.test(d.prop) && /^0/.test(d.value)))) continue;
        const size = get(/^font-size$/)?.match(/^([\d.]+)(px|rem|em)/), px = size ? toPx(+size[1], size[2]) : 16, bold = /^(?:bold|[789]00)$/.test(get(/^font-weight$/) ?? '');
        const need = px >= 24 || (bold && px >= 18.66) ? 3 : 4.5;
        for (const { values: [x, y] } of colorsShown([fg, splitTop(bg, /\s/)[0] ?? ''], b.dark, ctx.vars)) {
          const ratio = x && y && !/(?:rgba|hsla)\(|\/\s*[\d.]+%?\s*\)|#(?:[0-9a-f]{4}|[0-9a-f]{8})$|mix\(/i.test(`${x} ${y}`) && !/#(?:[0-9a-f]{4}|[0-9a-f]{8})$/i.test(x) ? contrastOf(x, y) : null;
          if (ratio === null || ratio >= need || ratio < 1.05) continue; // the same color twice hides text on purpose
          at.push({ i: b.line, m: `${b.selector.slice(0, 30)} { ${named(fg, x)} on ${named(bg, y)} } ${ratio.toFixed(1)}:1` });
          break;
        }
      }
      return grouped(at, 'pairs');
    },
  },
  {
    id: 'gray-on-color', tier: 'cal', scope: 'web',
    hint: 'Gray text on a colored background looks washed out and is hard to read. Use a light or dark step of the background\'s own hue, or the "on" color of the palette.',
    test: (lines, ext) => {
      if (!MARKUP_EXT.has(ext)) return [];
      const text = lines.join('\n'), at = [];
      for (const t of tagsIn(text)) {
        const c = t.close ? null : classesOf(t.attrs, true);
        for (const one of c ?? []) {
          const fg = one.match(/(?:^|\s)text-(?:gray|slate|zinc|neutral|stone)-([3-7]00)(?=\s|$)/), bg = one.match(/(?:^|\s)bg-(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-([3-7]00)(?=\s|$)/);
          if (fg && bg) { at.push({ i: lineAt(text, t.index), m: `${fg[0].trim()} ${bg[0].trim()}` }); break; }
        }
      }
      return grouped(at, 'gray on color');
    },
  },
  {
    id: 'skipped-heading', tier: 'cal', scope: 'web',
    hint: 'A heading level is skipped (h2, then h4): people who move by headings think a part is missing (UX-S3). Use the next level and style it as you like.',
    test: (lines, ext) => {
      const text = lines.join('\n');
      if (!/^\.html?$/.test(ext) || !/<html\b|<body\b|<!doctype/i.test(text)) return [];
      const at = [];
      let last = 0;
      for (const t of tagsIn(text)) {
        const n = !t.close && /^h([1-6])$/i.exec(t.tag)?.[1];
        if (!n || /aria-level|aria-hidden=["']true|\bhidden\b/.test(t.attrs)) continue;
        if (last && n - last > 1) at.push({ i: lineAt(text, t.index), m: `h${last}, then h${n}` });
        last = +n;
      }
      return grouped(at, 'skips');
    },
  },
  {
    id: 'table-basics', tier: 'cal', scope: 'web',
    hint: 'Three basics of a list or table: with headers at the top and at the side, each says what it heads (`scope="col"` or `"row"`), rows are at least 24px high, and a delete never hangs on the browser\'s own confirm box (use undo, or a dialog that names the thing).',
    test: (lines, ext) => {
      const text = lines.join('\n'), out = [];
      if (MARKUP_EXT.has(ext)) {
        // a table with headers on one side only is clear without it (W3C, Tables tutorial)
        for (const m of text.matchAll(/<table\b[\s\S]*?<\/table>/g)) {
          const rows = m[0].split(/<tr\b/).slice(1), bare = (r) => /<th(?=[\s>])(?![^>]*\bscope\s*=)/.test(r);
          const top = rows.findIndex((r) => (r.match(/<th(?=[\s>])/g) ?? []).length > 1 && !/<td\b/.test(r)), side = rows.findIndex((r) => (r.match(/<th(?=[\s>])/g) ?? []).length === 1 && /<td\b/.test(r));
          if (top >= 0 && side >= 0 && (bare(rows[top]) || bare(rows[side]))) out.push({ line: lineAt(text, m.index), match: 'headers at the top and at the side, without scope' });
        }
      }
      const low = [];
      for (const b of flatBlocks(text, ext)) {
        if (!/(?:^|[\s>,])(?:tr|td|tbody tr|\.(?:table-)?row)$/.test(b.selector)) continue;
        const h = decls(b.body).find((d) => /^(?:max-)?height$/.test(d.prop))?.value.match(/^([\d.]+)(px|rem)$/);
        if (h && toPx(+h[1], h[2]) < 24 && toPx(+h[1], h[2]) > 8) low.push({ i: b.line, m: `${b.selector.slice(0, 30)} { height: ${h[0]} }` });
      }
      out.push(...grouped(low, 'rows under 24px'));
      const ask = [];
      lines.forEach((l, i) => { const m = l.match(/(?<![\w.])(?:window\.)?confirm\(\s*(["'`])[^"'`]*\b(?:delete|remove|discard|erase|clear|l(?:ö|oe)schen|entfernen)\b[^"'`]*\1/i); if (m) ask.push({ i, m: m[0].slice(0, 50) }); });
      out.push(...grouped(ask, 'deletes behind confirm()'));
      return out;
    },
  },
  {
    id: 'native-gradient', tier: 'cal', scope: 'native',
    hint: 'A purple or indigo to blue gradient in native code: the same default look as on the web (rules/anti-slop.md → Color). Use the platform\'s own background or a color of the product.',
    test: (lines, ext) => {
      if (!['.swift', '.kt', '.dart'].includes(ext)) return [];
      const at = [];
      lines.forEach((l, i) => {
        if (!/\b(?:Linear|Radial|Angular|Sweep|Mesh)Gradient\s*\(|\bGradient\(colors|\bBrush\.\w*[gG]radient\s*\(/.test(l)) return;
        const body = `${l}\n${lines.slice(i + 1, i + 7).join('\n')}`.split(/\n\s*[)}\]]+,?\s*\n/)[0], names = [...body.matchAll(/(?:\.|\bColors?\.)(purple|indigo|violet|deepPurple|Magenta|pink|blue|cyan|mint|teal)\w*/gi)].map((m) => m[1].toLowerCase());
        const values = nativeColors(body.replace(/\n/g, ' '), ext).map(([raw, v]) => ({ v, raw })).filter((c) => c.v);
        const purple = names.some((n) => /purple|indigo|violet|magenta/.test(n)) || values.some(({ v: [r, g, b] }) => isPurple(rgbToHsl(r / 255, g / 255, b / 255)));
        const two = names.length + values.length > 1 && !/\b(?:clear|transparent|black|white)\b/i.test(body);
        if (purple && two) at.push({ i, m: body.replace(/\s+/g, ' ').trim().slice(0, 60) });
      });
      return grouped(at, 'gradients');
    },
  },
  // ---------- one fixed screen, old imports (5.3.0, reported, never counted) ----------
  {
    id: 'locked-screen', tier: 'cal', scope: 'native',
    hint: 'The app locks its rotation, size or shape. Large Android screens ignore the lock, small ones show bars (platforms/android/large.md → Rotation and size locks). Remove it and lay out by window size.',
    test: (lines, ext, ctx, rel) => {
      const text = lines.join('\n'), at = [];
      if (basename(rel) === 'AndroidManifest.xml') {
        if (/android:appCategory="game"|android:isGame="true"/.test(text) || /android\.software\.leanback"[^>]*required="true"|android\.hardware\.type\.(?:watch|automotive)/.test(text)) return [];
        for (const tag of text.matchAll(/<(?:activity|application|meta-data)\b[^>]*>/g)) {
          if (/tools:(?:replace|node)=/.test(tag[0])) continue; // someone else's screen
          for (const m of tag[0].matchAll(/android:(?:resizeableActivity="false"|screenOrientation="(?:(?:reverse|sensor|user)?(?:portrait|landscape)|nosensor|locked)"|m(?:ax|in)AspectRatio="[\d.]+")|android:name="android\.max_aspect"/gi)) at.push({ i: text.slice(0, tag.index + m.index).split('\n').length - 1, m: m[0] });
        }
      } else if (ext === '.kt' && !/SCREEN_ORIENTATION_(?:UNSPECIFIED|(?:FULL_)?(?:SENSOR|USER)\b)/.test(text)) {
        lines.forEach((l, i) => { const m = l.match(/requestedOrientation\s*=(?!=)\s*(?:\w+\.)*SCREEN_ORIENTATION_\w+|setRequestedOrientation\([^)]*SCREEN_ORIENTATION_\w+/i); if (m) at.push({ i, m: m[0] }); });
      }
      return grouped(at, 'locks');
    },
  },
  {
    id: 'phone-only-nav', tier: 'cal', scope: 'native',
    hint: 'A bottom navigation bar, and nothing for a wide window. Use `NavigationSuiteScaffold`, or a wide rail from 600 dp (platforms/android/look.md → Structure).',
    test: (lines, ext, ctx, rel) => {
      if (ext !== '.kt') return [];
      const at = lines.flatMap((l, i) => (/(?<![\w.])(?:Short)?NavigationBar\s*[({]/.test(l) && !/^\s*(?:private |internal )?fun /.test(l) ? [{ i, m: l.trim().slice(0, 40) }] : []));
      return at.length && !inProject(rel, GRADLE, '.kt', /Navigation(?:Rail|SuiteScaffold|Drawer)|\w*NavigationRail|windowSizeClass|WindowSizeClass|WindowAdaptiveInfo/) ? grouped(at, 'bars') : [];
    },
  },
  {
    id: 'stretched-control', tier: 'cal', scope: 'native',
    hint: 'A field or button across the full width in an app with a wide layout: on a tablet it runs from edge to edge (platforms/android/large.md → Tablets). Add a maximum, like `widthIn(max = …)`. A sheet keeps its own maximum of 640 dp.',
    test: (lines, ext, ctx, rel) => {
      if (ext !== '.kt') return [];
      const text = lines.join('\n'), at = [];
      lines.forEach((l, i) => { if (/sheetMaxWidth\s*=\s*Dp\.Unspecified/.test(l)) at.push({ i, m: l.trim() }); });
      if (!/widthIn\s*\(|sizeIn\s*\(|PaneScaffold|NavigationSuite|AlertDialog|BottomSheet|Dialog\s*[({]/.test(text) && inProject(rel, GRADLE, '.kt', /NavigationRail|NavigationSuiteScaffold|PaneScaffold|WindowAdaptiveInfo|isWidthAtLeastBreakpoint/)) {
        for (const m of text.matchAll(/(?<![\w.])((?:Outlined|Secure|Basic)?TextField|(?:Filled|Outlined|FilledTonal|Elevated|Tonal)?Button)\s*\(/g)) {
          const call = callText(text, m.index + m[0].length - 1);
          if (/\bfillMaxWidth\(\s*\)/.test(call.replace(/\{[\s\S]*\}/g, '')) && !/\.weight\(/.test(call)) at.push({ i: text.slice(0, m.index).split('\n').length - 1, m: `${m[1]} … fillMaxWidth()` });
        }
      }
      return grouped(at, 'controls with no maximum width');
    },
  },
  {
    id: 'layout-from-device', tier: 'cal', scope: 'native',
    hint: 'The layout asks which device it runs on, not how much room it has. An app window on iPad and iPhone Duo is smaller than the screen (platforms/ios/look.md → Default rules, rule 14). Use the size class, or the size of the view or scene.',
    test: (lines, ext) => {
      if (ext !== '.swift') return [];
      const at = [];
      lines.forEach((l, i) => {
        const screen = l.match(/UIScreen\.main\.(?:nativeB|b)ounds(?:\.\w+)*/);
        if (screen) return void (/\(frame:\s*UIScreen\.main\.bounds\s*\)/.test(l) || at.push({ i, m: screen[0] })); // a first frame that constraints replace
        const idiom = l.match(/userInterfaceIdiom\s*==\s*\.\w+/);
        if (idiom && /\b(?:frame|width|height|padding|columns?|spacing|inset|offset|constraint|HStack|VStack|Grid|Split)\w*/i.test([l.replace(idiom[0], ''), ...lines.slice(i + 1, i + 3)].join(' '))) at.push({ i, m: idiom[0] });
      });
      return grouped(at, 'places');
    },
  },
  {
    id: 'text-scale-off', tier: 'cal', scope: 'native',
    hint: 'Text that ignores the size the person set (platforms/duties/mobile.md → text). Let it scale. Only an icon font may stay fixed.',
    test: (lines, ext) => {
      if (ext !== '.dart') return [];
      const at = [];
      lines.forEach((l, i) => {
        const m = l.match(/TextScaler\.noScaling|TextScaler\.linear\(\s*1(?:\.0)?\s*\)|textScaleFactor:\s*1(?:\.0)?\b/);
        if (m && !/icon|glyph|emoji|badge|chart|canvas|TextPainter/i.test(lines.slice(Math.max(0, i - 4), i + 4).join(' '))) at.push({ i, m: m[0] });
      });
      return grouped(at, 'places');
    },
  },
  {
    id: 'one-transition', tier: 'cal', scope: 'native',
    hint: 'One page transition on every system: the back gesture of iOS or Android gets lost (platforms/multi-target.md → Who draws the control?). Leave Flutter\'s default, or set a builder for each platform.',
    test: (lines, ext) => {
      if (ext !== '.dart') return [];
      const text = lines.join('\n'), at = [];
      for (const m of text.matchAll(/PageTransitionsTheme\s*\(/g)) {
        const body = callText(text, m.index + m[0].length - 1), builders = [...body.matchAll(/TargetPlatform\.(\w+)\s*:\s*(?:const\s+)?(\w+)/g)], of = (p) => builders.find((b) => b[1] === p)?.[2];
        if ((of('iOS') && of('iOS') === of('android')) || /TargetPlatform\.values/.test(body)) at.push({ i: text.slice(0, m.index).split('\n').length - 1, m: `${of('iOS') ?? 'one builder'} on iOS and Android` });
      }
      return grouped(at, 'themes');
    },
  },
  {
    id: 'old-import', tier: 'cal', scope: 'all',
    hint: 'An import that the project\'s own version has replaced (see the framework\'s migration page). Flutter: `material_ui` and `cupertino_ui`, moved with `dart fix --apply --code=migrate_design_widgets`. Expo 58 and later: `expo-router/native-tabs`.',
    test: (lines, ext, ctx, rel) => {
      const old = ext === '.dart' ? /^\s*import\s+['"]package:flutter\/(material|cupertino)\.dart['"](?!\s+as\b)/ : /\.[jt]sx?$/.test(ext) ? /from\s+['"]expo-router\/unstable-native-tabs['"]/ : null;
      const at = old ? lines.flatMap((l, i) => (old.test(l) ? [{ i, m: l.trim() }] : [])) : [];
      if (!at.length) return [];
      const home = projectOf(rel, ext === '.dart' ? ['pubspec.yaml'] : ['package.json']);
      if (!home) return [];
      if (ext === '.dart') { const has = readText(join(home, 'pubspec.yaml')); return grouped(at.filter(({ m }) => new RegExp(`^\\s+${/material/.test(m) ? 'material' : 'cupertino'}_ui:`, 'm').test(has)), 'imports'); }
      return +(readText(join(home, 'package.json')).match(/"expo"\s*:\s*"[^\d"]*(\d+)/)?.[1] ?? 0) >= 58 ? grouped(at, 'imports') : [];
    },
  },
  {
    id: 'widget-corner', tier: 'cal', scope: 'native',
    hint: 'A fixed corner on the outside of an Android widget. The phone maker sets this radius: use `android.R.dimen.system_app_widget_background_radius`, and a fixed number only as the way back for Android 11.',
    test: (lines, ext) => {
      const text = lines.join('\n');
      if (ext !== '.kt' || !/androidx\.glance/.test(text) || /system_app_widget_background_radius|Build\.VERSION/.test(text)) return [];
      const at = [...text.matchAll(/provideContent\s*\{|:\s*GlanceAppWidget\b/g)].slice(0, 1).flatMap(() => {
        // the outermost box: the first chain that fills the widget
        const m = text.match(/\.fillMaxSize\(\)[\s\S]{0,200}?\.cornerRadius\(\s*[\d.]+\.dp\s*\)|\.cornerRadius\(\s*[\d.]+\.dp\s*\)[\s\S]{0,120}?\.fillMaxSize\(\)/);
        if (!m || /[{}]/.test(m[0])) return [];
        const c = m[0].match(/\.cornerRadius\([^)]*\)/);
        return [{ i: text.slice(0, m.index + c.index).split('\n').length - 1, m: c[0].slice(1) }];
      });
      return grouped(at, 'corners');
    },
  },
  {
    id: 'custom-live-update', tier: 'cal', scope: 'native',
    hint: 'A Live Update with its own view. Android shows it as a normal notification then. Use a system style: Standard, BigText, Call, Progress or Metric.',
    test: (lines, ext) => {
      const text = lines.join('\n');
      if (ext !== '.kt' || !/[rR]equestPromotedOngoing\s*(?:\(\s*true|=\s*true)/.test(text)) return [];
      return grouped(lines.flatMap((l, i) => { const m = l.match(/setCustom(?:Big|HeadsUp)?ContentView\s*\(/); return m ? [{ i, m: m[0].slice(0, -1) }] : []; }), 'custom views');
    },
  },
  // ---------- habits that rules/anti-slop.md names (5.1.0, reported, never counted) ----------
  {
    id: 'drawn-stripe', tier: 'cal', scope: 'web',
    hint: 'The one-sided stripe again, drawn with ::before, ::after or an empty element (rules/anti-slop.md → Hard tells, item 1). Use a full border, a tinted surface or an icon.',
    test: (lines, ext, ctx) => {
      const text = lines.join('\n'), at = [];
      const FINE = /active|selected|current|state|timeline|tree|step|progress|indicator|thumb|track|scroll|resiz|handle|caret|cursor|quote|connector|rail|marker|line-|divider|separator|tab(?:s|-|\b)|nav|menu/i;
      const px = (v) => { const m = v?.match(/^(-?[\d.]+)(px|rem)?$/); return m ? toPx(+m[1], m[2] || 'px') : null; };
      for (const b of flatBlocks(text, ext)) {
        if (!/::?(?:before|after)\b/.test(b.selector) || FINE.test(b.selector) || /:hover|:focus/.test(b.selector)) continue;
        const d = Object.fromEntries(decls(b.body).map((x) => [x.prop, x.value]));
        const width = px(d.width ?? d['inline-size']), sides = splitTop(d.inset ?? '', /\s/);
        const tall = (/^0/.test(d.top ?? d['inset-block'] ?? sides[0] ?? '') && (/^0/.test(d.bottom ?? d['inset-block'] ?? sides[2] ?? sides[0] ?? ''))) || /^100%$/.test(d.height ?? '');
        const side = [d.left, d['inset-inline-start'], d.right, d['inset-inline-end'], sides[3], sides[1]].some((v) => /^-?[01](?:px)?$/.test(v ?? ''));
        const bg = d.background ?? d['background-color'];
        if (d.position !== 'absolute' || width === null || width < 2 || width > 10 || !tall || !side || !bg || /transparent|none|url\(/.test(bg)) continue;
        if (accented(bg, ctx.vars)) at.push({ i: b.line, m: `${b.selector.slice(0, 40)} { width: ${d.width ?? d['inline-size']} }` });
      }
      if (MARKUP_EXT.has(ext)) for (const t of tagsIn(text)) {
        const c = t.close ? null : classesOf(t.attrs);
        if (c && /(?:^|\s)absolute(?=\s|$)/.test(c) && /(?:^|\s)(?:left|start|right|end)-0(?=\s|$)/.test(c) && /(?:^|\s)(?:inset-y-0|h-full)(?=\s|$)/.test(c) && !/rounded-full/.test(c) && /(?:^|\s)w-(?:0\.5|1|1\.5|2|\[[2-9]px\])(?=\s|$)/.test(c) && /(?:^|\s)bg-(?!(?:gray|slate|zinc|neutral|stone|white|black|border|muted|transparent)\b)/.test(c) && !FINE.test(t.attrs) && !/cursor-|group-hover|opacity-0/.test(c)) at.push({ i: lineAt(text, t.index), m: c.slice(0, 60) });
      }
      return grouped(at, 'drawn stripes');
    },
  },
  {
    id: 'marquee-band', tier: 'cal', scope: 'web',
    hint: 'A band of words or logos that never stops. People can\'t read it at their own speed (WCAG 2.2.2 asks for a way to stop it). Show the few that matter.',
    test: (lines) => grouped(lines.map((l, i) => ({ i, m: l.match(/<marquee\b|@keyframes\s+[\w-]*(?:marquee|ticker|logo-?scroll)[\w-]*|(?<![\w-])animate-(?:marquee|ticker|infinite-scroll)\b|<Marquee\b/i)?.[0] })).filter((x) => x.m), 'moving bands'),
  },
  {
    id: 'long-capitals', tier: 'cal', scope: 'web',
    hint: 'A sentence set in capitals is slow to read. Keep capitals for labels of one to three words.',
    test: (lines, ext) => {
      if (!MARKUP_EXT.has(ext)) return [];
      const text = lines.join('\n'), at = [], caps = flatBlocks(text, ext).filter((b) => /text-transform\s*:\s*uppercase/.test(b.body)).flatMap((b) => splitTop(b.selector, /,/).map((x) => x.trim())).filter((x) => /^(?:\.[\w-]+|p|h[1-6]|blockquote|li)$/.test(x));
      for (const t of tagsIn(text)) {
        if (t.close || t.self) continue;
        const c = classesOf(t.attrs) ?? '', own = caps.some((x) => (x[0] === '.' ? c.split(/\s+/).includes(x.slice(1)) : x === t.tag));
        const words = /^[^<{]*/.exec(text.slice(t.end + 1))[0].trim();
        if (words.length >= 40 && words.split(/\s+/).length >= 6 && (own || /(?:^|\s)uppercase(?=\s|$)/.test(c) || (words === words.toUpperCase() && words.split(/\s+/).filter((w) => /^[A-Z,.'’]{2,}$/.test(w)).length >= 5 && /^(?:p|h[1-6]|li|span|div)$/.test(t.tag)))) at.push({ i: lineAt(text, t.index), m: words.slice(0, 40) });
      }
      return grouped(at, 'sentences in capitals');
    },
  },
  {
    id: 'letter-spacing', tier: 'cal', scope: 'web',
    hint: 'Letters pushed too close (tighter than -0.05em they touch), or pulled apart in Arabic, whose letters must join. Stay between -0.03em and 0 for headings; Arabic always 0.',
    test: (lines, ext) => {
      const text = lines.join('\n'), at = [];
      for (const b of flatBlocks(text, ext)) {
        const ds = decls(b.body), v = ds.findLast((d) => d.prop === 'letter-spacing')?.value.match(/^(-?[\d.]+)(em|rem|px)$/);
        if (!v || /logo|brand|wordmark|icon/i.test(b.selector)) continue;
        const size = ds.find((d) => d.prop === 'font-size')?.value.match(/^([\d.]+)(px|rem)$/), em = v[2] === 'em' ? +v[1] : size ? toPx(+v[1], v[2]) / toPx(+size[1], size[2]) : toPx(+v[1], v[2]) / 60;
        if (em < -0.05) at.push({ i: b.line, m: `${b.selector.slice(0, 30)} { letter-spacing: ${v[0]} }` });
        else if (em > 0 && /:lang\(["']?(?:ar|fa|ur|ps|ckb)|\[lang[|^~]?=["']?(?:ar|fa|ur)/.test(b.selector)) at.push({ i: b.line, m: `Arabic, ${v[0]}` });
      }
      lines.forEach((l, i) => { const m = l.match(/(?<![\w-])tracking-\[(-0?\.\d+)em\]/); if (m && +m[1] < -0.05) at.push({ i, m: m[0] }); });
      if (MARKUP_EXT.has(ext)) for (const t of tagsIn(text)) if (!t.close && /\blang=["'](?:ar|fa|ur)\b/.test(t.attrs) && /(?:^|\s)tracking-(?:wide|wider|widest)(?=\s|$)/.test(classesOf(t.attrs) ?? '')) at.push({ i: lineAt(text, t.index), m: 'Arabic, tracking-wide' });
      return grouped(at, 'faults');
    },
  },
  {
    id: 'grid-background', tier: 'cal', scope: 'web',
    hint: 'Graph paper or stripes behind a page that has nothing to measure. Leave the ground plain, or use a pattern from the subject.',
    test: (lines, ext) => {
      const text = lines.join('\n'), at = [], FINE = /canvas|editor|board|graph|chart|timeline|calendar|schedule|gantt|ruler|map|skeleton|progress|disabled|transparent|checker|barber|blueprint|flow|diagram|grid-lines/i;
      const ruled = (v) => (v.match(/linear-gradient\((?:(?!linear-gradient)[\s\S])*?\b1(?:\.\d+)?px\s*,\s*transparent\s+1/g) ?? []).length >= 2 || /repeating-linear-gradient\(/.test(v);
      for (const b of flatBlocks(text, ext)) { const v = decls(b.body).filter((d) => /^background(?:-image)?$/.test(d.prop)).map((d) => d.value).join(); if (ruled(v) && !FINE.test(b.selector) && /(?:^|[\s,>.#_-])(?:html|body|main|section|page|hero|landing|app|root|background|bg|grid|backdrop|container|wrapper|layout)\b/i.test(b.selector) && !decls(b.body).some((d) => /^(?:width|height|inline-size|block-size)$/.test(d.prop) && /^\d+px/.test(d.value))) at.push({ i: b.line, m: b.selector.slice(0, 40) }); }
      lines.forEach((l, i) => { const m = l.match(/bg-\[(?:linear-gradient|repeating-linear-gradient)\([^\]]*\]/); if (m && ruled(m[0].replaceAll('_', ' ')) && !FINE.test(l.replace(m[0], ''))) at.push({ i, m: m[0].slice(0, 60) }); });
      return grouped(at, 'patterned grounds');
    },
  },
  {
    id: 'hard-shadow', tier: 'cal', scope: 'web',
    hint: 'A hard shadow moved right and down on boxes: the third default wave. On a button it can be a chosen style; on every card it is a costume.',
    test: (lines, ext) => {
      const at = [], hard = (v) => splitTop(v, /,/).some((one) => { const n = one.trim().match(/^(\d+)px\s+(\d+)px\s+0(?:px)?(?:\s+0(?:px)?)?\s+(?:#|rgb|hsl|var|black|\w)/); return n && +n[1] >= 3 && +n[2] >= 3; });
      for (const b of flatBlocks(lines.join('\n'), ext)) { if (/btn|button|:hover|:active|\bkbd\b|key/i.test(b.selector)) continue; const d = decls(b.body).find((x) => x.prop === 'box-shadow' && hard(x.value)); if (d) at.push({ i: b.line, m: `${b.selector.slice(0, 30)} { box-shadow: ${d.value.slice(0, 40)} }` }); }
      lines.forEach((l, i) => { const m = l.match(/(?<![\w:-])shadow-\[(\d+)px_(\d+)px_0(?:px)?(?:_0(?:px)?)?_[^\]]+\]/); if (m && +m[1] >= 3 && +m[2] >= 3 && !/<(?:button|Button|a)\b/.test(l)) at.push({ i, m: m[0] }); });
      return grouped(at, 'hard shadows');
    },
  },
  {
    id: 'nested-cards', tier: 'cal', scope: 'web',
    hint: 'A card inside a card: two frames for one thing. Keep the outer one and separate the inside with space, a heading or a hairline.',
    test: (lines, ext) => {
      if (!MARKUP_EXT.has(ext)) return [];
      const text = lines.join('\n'), at = [], open = [];
      const isCard = (t) => t.tag === 'Card' || /(?:^|\s)(?:(?!bg-|text-|border-|ring-|from-|to-|fill-|mini)[\w]+[-_])?card(?=\s|$)/i.test(/^[A-Z]/.test(t.tag) ? '' : classesOf(t.attrs) ?? '');
      for (const t of tagsIn(text)) {
        if (t.close) { const k = open.findLastIndex((o) => o.tag === t.tag); if (k >= 0) open.length = k; continue; }
        const card = isCard(t);
        // a grid named "cards" or a flip card's faces hold no second frame
        if (card && open.some((o) => o.card) && !/face|front|back|flip|stack|preview|aria-hidden/i.test(t.attrs)) at.push({ i: lineAt(text, t.index), m: `<${t.tag}> in <${open.findLast((o) => o.card).tag}>` });
        if (!t.self && !/^(?:img|input|br|hr|meta|link|source|area|col|embed|track|wbr|path|circle|rect)$/.test(t.tag)) open.push({ tag: t.tag, card });
      }
      return grouped(at, 'nested cards');
    },
  },
  {
    id: 'hairline-shadow', tier: 'cal', scope: 'web',
    hint: 'Three or more boxes with a thin border and a wide soft shadow together. One of the two is enough to lift a box.',
    test: (lines, ext) => {
      const at = [];
      for (const b of flatBlocks(lines.join('\n'), ext)) {
        const ds = decls(b.body);
        if (/dialog|modal|popover|menu|dropdown|tooltip|toast|sheet|drawer/i.test(b.selector)) continue;
        if (ds.some((d) => d.prop === 'border' && /^1px\s+solid/.test(d.value) && !/transparent/.test(d.value)) && ds.some((d) => d.prop === 'box-shadow' && splitTop(d.value, /,/).some((x) => +(x.trim().match(/^-?[\d.]+(?:px)?\s+-?[\d.]+(?:px)?\s+([\d.]+)px/)?.[1] ?? 0) >= 20))) at.push({ i: b.line, m: b.selector.slice(0, 40) });
      }
      lines.forEach((l, i) => { for (const m of l.matchAll(/\bclass(?:Name)?=["'{`]+([^"'`}]+)/g)) if (/(?:^|\s)border(?=\s|$)/.test(m[1]) && /(?:^|\s)shadow-(?:lg|xl|2xl)(?=\s|$)/.test(m[1]) && /(?:^|\s)rounded/.test(m[1]) && !/absolute|fixed|z-/.test(m[1])) at.push({ i, m: m[1].slice(0, 50) }); });
      return grouped(at, 'boxes', 3);
    },
  },
  {
    id: 'cream-page', tier: 'cal', scope: 'web',
    hint: 'A cream page color with nothing in the subject that asks for it: the second default wave (rules/anti-slop.md → Generations). Name where the color comes from, or use a neutral.',
    test: (lines, ext, ctx) => {
      const text = lines.join('\n'), at = [];
      for (const b of flatBlocks(text, ext)) {
        if (b.dark || !/^(?:html|body|:root|html\s*,\s*body)$/.test(b.selector)) continue;
        for (const d of decls(b.body)) { if (!/^background(?:-color)?$|^--(?:bg|background|surface|page|paper|canvas)$/.test(d.prop)) continue; const v = lookUp(d.value, 'light', ctx.vars) ?? '', c = colorsIn(v)[0]; if (c && isCream(c)) { at.push({ i: b.line, m: `${b.selector} { ${d.prop}: ${d.value} }` }); break; } }
      }
      lines.forEach((l, i) => { const m = l.match(/<body\b[^>]*\bbg-(\[#[0-9a-f]{6}\]|(?:amber|orange|yellow)-50)\b/i); if (m && (m[1][0] !== '[' || isCream(hexToHsl(m[1].slice(1, -1))))) at.push({ i, m: `bg-${m[1]}` }); });
      return grouped(at, 'cream grounds');
    },
  },
  {
    id: 'italic-word', tier: 'cal', scope: 'web',
    hint: 'One italic, serif or colored word inside the main heading. Let the words carry the stress.',
    test: (lines, ext) => {
      if (!MARKUP_EXT.has(ext)) return [];
      const text = lines.join('\n'), at = [];
      for (const m of text.matchAll(/<h1\b[^>]*>([\s\S]{0,600}?)<\/h1>/g)) {
        const w = m[1].match(/<(em|i|span)\b([^>]*)>\s*([^<{]{2,40}?)\s*<\/\1>/), plain = m[1].replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
        if (w && plain - w[3].split(/\s+/).length >= 2 && w[3].split(/\s+/).length <= 3 && (w[1] === 'em' || (w[1] === 'i' && !/class/.test(w[2])) || /\bitalic\b|font-serif|text-(?:primary|accent|brand|[a-z]+-[4-7]00)/.test(w[2])) && !/sr-only|hidden/.test(w[2])) at.push({ i: lineAt(text, m.index), m: w[3] });
      }
      return grouped(at, 'marked words');
    },
  },
  {
    id: 'numbered-labels', tier: 'cal', scope: 'web',
    hint: 'Sections marked 01, 02, 03 that are no steps. Keep numbers for things people do in order.',
    test: (lines, ext) => {
      if (!MARKUP_EXT.has(ext)) return [];
      const text = lines.join('\n'), at = [...text.matchAll(/>\s*\(?(0[1-9])\)?\s*(?:[—–\/·.]\s*[^<]{0,30})?<\/(?:span|p|div|small|h\d)>/g)].map((m) => ({ i: lineAt(text, m.index), m: m[1], n: +m[1] }));
      const run = at.length >= 3 && at.some((a) => a.n === 1) && at.some((a) => a.n === 2) && at.some((a) => a.n === 3);
      return run && !/\bstep|how it works|schritt|lesson|chapter|track|episode/i.test(text) ? grouped(at, 'numbers') : [];
    },
  },
  {
    id: 'huge-heading', tier: 'cal', scope: 'web',
    hint: 'A main heading of 96px or more: it pushes what people came for below the first screen. Size it so that the heading and the first action fit together.',
    test: (lines, ext) => {
      const text = lines.join('\n'), at = [];
      for (const b of flatBlocks(text, ext)) { if (!/(?:^|[\s,>])(?:h1|\.(?:hero|display)[\w-]*(?:title|heading|headline))$/.test(b.selector)) continue; const v = decls(b.body).findLast((d) => d.prop === 'font-size')?.value; const max = Math.max(0, ...[...(v ?? '').matchAll(/([\d.]+)(px|rem)/g)].map((m) => toPx(+m[1], m[2]))); if (max >= 96) at.push({ i: b.line, m: `${b.selector.slice(0, 30)} { font-size: ${v} }` }); }
      if (MARKUP_EXT.has(ext)) for (const t of tagsIn(text)) { const m = !t.close && t.tag === 'h1' && (classesOf(t.attrs) ?? '').match(/\S*text-(?:8xl|9xl|\[(?:9[6-9]|\d{3,})px\]|\[(?:[6-9]|\d\d)(?:\.\d+)?rem\])/); if (m) at.push({ i: lineAt(text, t.index), m: m[0] }); }
      return grouped(at, 'headings');
    },
  },
  {
    id: 'dash-heavy', tier: 'cal', scope: 'web',
    hint: 'A long dash in sentence after sentence is a habit of generated text. Use a full stop or a comma (elements/copy.md → Tells).',
    test: (lines, ext) => {
      if (!MARKUP_EXT.has(ext)) return [];
      const text = lines.join('\n'), at = [...text.matchAll(/>([^<>{}]*[\p{L},]\s?—\s?[\p{L}][^<>{}]*)</gu)].filter((m) => m[1].trim().split(/\s+/).length >= 6).map((m) => ({ i: lineAt(text, m.index), m: m[1].trim().slice(0, 40) }));
      return grouped(at, 'sentences with a long dash', 5);
    },
  },
  {
    id: 'wavy-cutout', tier: 'cal', scope: 'web',
    hint: 'A wave cut into the edge of a section: a stock divider. End the section with space or a change of tone.',
    test: (lines) => grouped(lines.map((l, i) => ({ i, m: /<svg\b[^>]*viewBox=["']0 0 (?:1440|1200|1000|100) \d+(?:\.\d+)?["']/.test(l) && /preserveAspectRatio=["']none["']/.test(`${l}${lines[i + 1] ?? ''}`) && /\bd=["']M[^"']*[CQSc]/.test(lines.slice(i, i + 6).join(' ')) ? 'svg wave' : l.match(/\b(?:wave|curve)-divider\b/)?.[0] })).filter((x) => x.m), 'waves'),
  },
];

// ---------- layout drift ----------
// Regions come from `measure.mjs --regions`: { kind: 'region', key, where, width, box: [x, y, w, h], scope }.
// scope 'inside' (part of the change): skipped. scope 'contains' (holds the change): may grow in height,
// never in x or width. Any other region: x and width always; y and height too when it sits above the change.
function layoutDrift(before, after) {
  const regions = (m) => (Array.isArray(m) ? m : m.items || []).filter((it) => it.kind === 'region' && Array.isArray(it.box));
  const id = (r) => `${r.where} @${r.width} ${r.key}`;
  const b = regions(before), a = new Map(regions(after).map((r) => [id(r), r]));
  const top = new Map();
  for (const r of [...b, ...a.values()]) if (r.scope) { const k = `${r.where} @${r.width}`; top.set(k, Math.min(top.get(k) ?? Infinity, r.box[1])); }
  const out = [];
  for (const r of b) {
    const n = a.get(id(r));
    const scope = r.scope || n?.scope;
    if (scope === 'inside') continue;
    if (!n) { out.push({ where: r.where, match: `${r.key} at ${r.width}px is gone` }); continue; }
    const [x0, y0, w0, h0] = r.box, [x1, y1, w1, h1] = n.box;
    const above = y0 + h0 <= (top.get(`${r.where} @${r.width}`) ?? Infinity);
    const moved = [['x', x0, x1], ['width', w0, w1]];
    if (scope !== 'contains' && above) moved.push(['y', y0, y1], ['height', h0, h1]);
    const off = moved.filter(([, p, q]) => Math.abs(q - p) > DRIFT.px);
    if (off.length) out.push({ where: r.where, match: `${r.key} at ${r.width}px: ${off.map(([k, p, q]) => `${k} ${p}→${q}`).join(', ')}` });
  }
  return out;
}

// what the first view showed before the change and shows no more: rows or numbers down by over a fifth, and by two or more
function firstViewLoss(before, after) {
  const views = (m) => (Array.isArray(m) ? m : m.items || []).filter((it) => it.kind === 'view'), id = (v) => `${v.where} @${v.width}`;
  const now = new Map(views(after).map((v) => [id(v), v]));
  return views(before).flatMap((v) => {
    const n = now.get(id(v));
    if (!n) return [];
    const lost = ['rows', 'numbers'].filter((k) => v[k] - n[k] >= 2 && n[k] < v[k] * 0.8);
    return lost.length ? [{ where: v.where, match: `at ${v.width}px: ${lost.map((k) => `${v[k]} ${k} → ${n[k]}`).join(', ')}` }] : [];
  });
}

// ---------- translation files ----------
const COPY_RULES = new Set(['generic-error', 'generic-cta', 'lorem-ipsum', 'buzzword', 'copy-cadence', 'happy-talk', 'fake-urgency', 'confirmshaming']);
// [{ key, value, lang, i }]: what each entry shows; the key itself where an app uses it as the source text
function textEntries(text, ext, rel) {
  const out = [], at = (needle, from = 0) => { const k = text.indexOf(needle, from); return k < 0 ? from : k; };
  const named = rel.match(/[._/\\-]([a-z]{2})(?:[-_][A-Za-z]{2})?(?:\.lproj[\\/][^\\/]*|[\\/][^\\/]*)?\.\w+$/)?.[1] ?? '';
  if (ext === '.arb' || ext === '.xcstrings') {
    let data; try { data = JSON.parse(text); } catch { return out; }
    if (ext === '.arb') { for (const [key, value] of Object.entries(data)) if (key[0] !== '@' && typeof value === 'string') out.push({ key, value, lang: data['@@locale'] ?? named, i: lineAt(text, at(JSON.stringify(key))) }); return out; }
    let from = 0;
    for (const [key, one] of Object.entries(data.strings ?? {})) {
      from = at(JSON.stringify(key), from);
      const source = data.sourceLanguage ?? 'en', local = one.localizations ?? {};
      const units = (o) => (o && typeof o === 'object' ? (typeof o.value === 'string' ? [o.value] : Object.values(o).flatMap(units)) : []);
      if (!local[source] && /\s/.test(key)) out.push({ key, value: key, lang: source, i: lineAt(text, from) });
      for (const [lang, l] of Object.entries(local)) for (const value of units(l)) out.push({ key, value, lang, i: lineAt(text, at(JSON.stringify(value), from)) });
    }
    return out;
  }
  if (ext === '.resx') { for (const m of text.matchAll(/<data\s+name="([^"]+)"[^>]*>\s*<value>([\s\S]*?)<\/value>/g)) out.push({ key: m[1], value: m[2], lang: named, i: lineAt(text, m.index + m[0].indexOf('<value>')) }); return out; }
  const lang = text.match(/^"Language:\s*([\w-]+)/m)?.[1] ?? named, one = (s) => [...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]).join('');
  for (const m of text.matchAll(/^msgid((?:\s*"(?:[^"\\]|\\.)*")+)\s*(?:msgid_plural(?:\s*"(?:[^"\\]|\\.)*")+\s*)?((?:msgstr(?:\[\d\])?(?:\s*"(?:[^"\\]|\\.)*")+\s*)+)/gm)) {
    const key = one(m[1]), value = one(m[2].split(/\bmsgstr/)[1] ?? '');
    if (key) out.push({ key, value: value || key, lang: value ? lang : 'en', i: lineAt(text, m.index) });
  }
  return out;
}

// ---------- drift: code that leaves DESIGN.md ----------
// A color, corner, text size or font written straight into the code is compared with what DESIGN.md lists. Quiet for definitions of variables,
// shadows, masks, drawings, charts and theme files, and for the whole project when none of its colors is a listed one:
// then DESIGN.md belongs to something else. A font of the list counts as well as a color.
const COLOR = String.raw`#[0-9a-f]{3,8}\b|(?:rgb|hsl)a?\([^()]*\)|oklch\([^()]*\)`;
const COLOR_PROP = /^(?:color|background(?:-color)?|border(?:-(?:top|right|bottom|left|inline|block)(?:-(?:start|end))?)?(?:-color)?|outline(?:-color)?|fill|stroke|caret-color|accent-color|text-decoration(?:-color)?|column-rule(?:-color)?)$/;
const JS_COLOR = new RegExp(String.raw`\b(?:color|background(?:Color)?|border(?:Top|Right|Bottom|Left)?(?:Color)?|outline(?:Color)?|caretColor|accentColor)["']?\s*:\s*["'\`][^"'\`]*?(${COLOR})`, 'gi');
const TW_ARBITRARY = new RegExp(String.raw`(?<![\w-])(?:bg|text|border(?:-[lrtbxyse])?|ring|outline|divide|caret|accent|decoration|placeholder|from|via|to)-\[(?:color:)?(${COLOR})\]`, 'gi');
const THEME_FILE = /(?:^|[\\/._-])(?:(?:design-?)?tokens?|themes?|palettes?|colou?rs?|variables|tailwind\.config|globals?)(?=[._-][\w.-]*$|[\\/])/i;
const DRAWING = /(?:^|[^a-z])(?:charts?|graphs?|plot|map|illustration|logo|flag|avatar|swatch|syntax|hljs|token|prism)(?:[^a-z]|$)/i;
const CHART_LIB = /from\s+["'](?:recharts|d3[\w-]*|chart\.js|react-chartjs-2|echarts[\w-]*|@visx\/[\w-]+|@nivo\/[\w-]+|highcharts[\w-]*|victory[\w-]*|apexcharts|plotly[\w.-]*|three|@react-three\/\w+)["']/;
const kebab = (name) => name.replace(/([a-z])([A-Z])/g, '$1-$2');
const ourName = (raw) => /^var\(|[{$]/.test(raw) || GENERIC_FONT.test(raw) || OTHER_FONT.test(raw);
// the colors of one line of Swift, Kotlin, Dart or XAML: [raw, [r, g, b], alpha 0 to 1]
function nativeColors(l, ext) {
  const out = [], hex = (raw, h, alphaFirst = true) => {
    h = h.replace(/^(?:#|0x)/i, '');
    if (h.length !== 6 && h.length !== 8) return;
    const a = h.length === 6 ? 'ff' : alphaFirst ? h.slice(0, 2) : h.slice(6), c = h.length === 6 ? h : alphaFirst ? h.slice(2) : h.slice(0, 6);
    out.push([raw, rgbOf(`#${c}`), parseInt(a, 16) / 255]);
  };
  if (ext === '.swift') {
    for (const m of l.matchAll(/\b(?:UI|NS)?Color\((?:\.\w+,\s*)?red:\s*([\d.]+)(\s*\/\s*255(?:\.0)?)?,\s*green:\s*([\d.]+)(?:\s*\/\s*255(?:\.0)?)?,\s*blue:\s*([\d.]+)(?:\s*\/\s*255(?:\.0)?)?(?:,\s*(?:alpha|opacity):\s*([\d.]+))?/g)) out.push([m[0].replace(/\s+/g, ' ') + ')', [m[1], m[3], m[4]].map((n) => Math.round(n * (m[2] ? 1 : 255))), +(m[5] ?? 1)]);
    for (const m of l.matchAll(/\b(?:UI|NS)?Color\((?:hex(?:String)?:\s*)?["(]?((?:#|0x)?[0-9a-f]{6}(?:[0-9a-f]{2})?)\b/gi)) hex(m[1], m[1], false);
  }
  if (ext === '.kt' || ext === '.dart') for (const m of l.matchAll(/\bColor\(\s*(0x[0-9a-f]{8})\b/gi)) hex(m[1], m[1]);
  if (ext === '.dart') for (const m of l.matchAll(/\bColor\.from(ARGB|RGBO)\(\s*([\w.]+),\s*([\w.]+),\s*([\w.]+),\s*([\w.]+)\s*\)/g)) { const n = m.slice(2, 6).map(Number); if (!n.some(Number.isNaN)) out.push(m[1] === 'ARGB' ? [m[0], n.slice(1), n[0] / 255] : [m[0], n.slice(0, 3), n[3]]); }
  if (XAML_EXT.has(ext)) for (const m of l.matchAll(/"(#[0-9a-f]{6}(?:[0-9a-f]{2})?)"/gi)) hex(m[1], m[1]);
  return out;
}
const XAML_EXT = new Set(['.xaml', '.axaml']);
const NATIVE_DRIFT = new Set(['.swift', '.kt', '.dart', ...XAML_EXT]);
const NAMED_VALUE = /\b(?:static\s+)?(?:let|val|var|const|final)\s+(?:Color\s+)?\w+(?:\s*:\s*\w+)?\s*=|<(?:Color|SolidColorBrush|x:Double|CornerRadius|FontFamily)\b[^>]*x:Key/; // a named value is a token of its own
const NATIVE_SHAPE = {
  '.swift': [/\bcorner(?:Radius|Size)?(?::|\()\s*([\d.]+)|\.cornerRadius\s*=\s*([\d.]+)/g, /\.system\(\s*size:\s*([\d.]+)|\bofSize:\s*([\d.]+)|\.custom\([^)]*?size:\s*([\d.]+)/g, /\.custom\(\s*"([^"]+)"|\bUIFont\(\s*name:\s*"([^"]+)"/g],
  '.kt': [/\bRoundedCornerShape\(([^)]*\d\.dp[^)]*)\)/g, /\bfontSize\s*=\s*([\d.]+)\.sp/g, /\bR\.font\.(\w+)/g],
  '.dart': [/\b(?:Border)?Radius\.circular\(\s*([\d.]+)/g, /\bfontSize:\s*([\d.]+)/g, /\bfontFamily:\s*["']([^"']+)|\bGoogleFonts\.([a-z]\w*)\(/g],
  '.xaml': [/\bCornerRadius(?:"\s+Value)?="([\d., ]+)"/g, /\bFontSize(?:"\s+Value)?="([\d.]+)"/g, /\bFontFamily(?:"\s+Value)?="([^"{]+)"/g],
};
NATIVE_SHAPE['.axaml'] = NATIVE_SHAPE['.xaml'];
function nativeLiterals(text, lines, ext, rel) {
  const out = [];
  if (THEME_FILE.test(kebab(rel)) || DRAWING.test(kebab(basename(rel))) || /^\s*import (?:Charts|DGCharts)\b|\bpackage:(?:fl_chart|syncfusion_flutter_charts)|\bcom\.patrykandpatrick\.vico|\b(?:light|dark)ColorScheme\(|\bThemeData\(|<ResourceDictionary\b(?![\s\S]*<(?:Page|Window|UserControl)\b)/m.test(text)) return out;
  const gaps = [...text.matchAll(/\b(?:padding|Padding|spacing|EdgeInsets\.all)\b[^\n\d]{0,24}(\d+(?:\.\d+)?)/g)].map((m) => +m[1]).filter(Boolean);
  lines.forEach((l, i) => {
    if (NAMED_VALUE.test(l)) return;
    const dark = /dark/i.test(l);
    for (const [raw, value, alpha] of nativeColors(l, ext)) if (value && alpha > 0 && !(alpha < 1 && (value.every((n) => n === 0) || value.every((n) => n === 255)))) out.push({ kind: 'color', value, raw, i, dark });
    if (/\bshadow|Shadow/.test(l)) for (let k = out.length - 1; k >= 0 && out[k].i === i && out[k].kind === 'color'; k--) out.pop();
    const [radius, size, font] = NATIVE_SHAPE[ext], found = (m) => m.slice(1).find((v) => v !== undefined), box = [...l.matchAll(/\b(?:width|height|size|Width|Height)\b\s*[:=(]\s*"?(\d+(?:\.\d+)?)/g)].map((m) => +m[1]);
    for (const m of l.matchAll(radius)) for (const [raw] of found(m).matchAll(/\d+(?:\.\d+)?/g)) if (+raw && +raw < 100 && !box.some((side) => raw * 2 >= side - 1)) out.push({ kind: 'radius', value: +raw, raw, i, gaps });
    for (const m of l.matchAll(size)) if (!/\bImage\(|\bIcon\(|systemName|SymbolIcon|FontIcon/.test(l)) out.push({ kind: 'size', value: +found(m), raw: found(m), i });
    for (const m of l.matchAll(font)) { const name = found(m).split(',')[0].trim(); if (!ourName(name)) out.push({ kind: 'font', value: name.replace(/^.*#/, ''), raw: name, i }); }
  });
  return out;
}
// [{ kind, value, raw, i, dark }]: every literal of one file that DESIGN.md could own
const GENERIC_FONT = /^(?:inherit|initial|unset|revert|serif|sans-serif|cursive|fantasy|emoji|math|system-ui|ui-[\w-]+|-apple-system|BlinkMacSystemFont)$/i;
const OTHER_FONT = /icon|symbol|awesome|glyph|emoji|mono|code|consol|menlo|courier|katex/i; // icons and code keep their own face
function literalsIn(text, lines, ext, rel) {
  const out = [];
  if (THEME_FILE.test(kebab(rel)) || DRAWING.test(kebab(basename(rel))) || CHART_LIB.test(text)) return out;
  const color = (raw, i, dark = false) => {
    const value = rgbOf(raw), clear = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})0+$/i.test(raw) || /[,/]\s*0(?:\.0+)?%?\s*\)$/.test(raw);
    const faint = /^#(?:[0-9a-f]{4}|[0-9a-f]{8})$/i.test(raw) || /(?:rgba|hsla)\(|\/\s*[\d.]+%?\s*\)$/i.test(raw);
    // see-through black and white shade what lies under them
    if (value && !clear && !(faint && (value.every((n) => n === 0) || value.every((n) => n === 255)))) out.push({ kind: 'color', value, raw, i, dark });
  };
  const read = (ds, i, dark) => {
    for (const { prop, value } of ds) if (COLOR_PROP.test(prop)) for (const m of value.replace(/\b(?:url|var)\([^)]*\)/gi, '').matchAll(new RegExp(COLOR, 'gi'))) color(m[0], i, dark);
  };
  const REM = /font-size\s*:\s*62\.5%/.test(text) ? 10 : 16, sx = /\bsx=\{/.test(text); // in MUI's sx a bare number counts theme steps
  // every listed corner may lose the padding between the outer and the inner box
  const gaps = [...text.matchAll(/\b(?:padding|gap|inset|border)(?:-?(?:Width|top|right|bottom|left|block|inline))?["']?\s*:\s*["']?(\d*\.?\d+)(px|rem)?/gi)].map((m) => (m[2] === 'rem' ? m[1] * REM : +m[1])).filter(Boolean);
  const shape = (kind, v, i, box = []) => {
    if (kind === 'font') {
      const first = v.split(',')[0].trim().replace(/^["']|["']$/g, '');
      if (first && !ourName(first)) out.push({ kind, value: first, raw: first, i });
      return;
    }
    for (const m of v.replace(/\b(?:var|calc|clamp|min|max)\((?:[^()]|\([^()]*\))*\)/g, '').matchAll(/(?<![\w.#-])(\d*\.?\d+)(px|rem)?(?![\w%.])/g)) {
      const n = m[2] === 'rem' ? m[1] * REM : +m[1];
      if (!n || (sx && !m[2]) || (kind === 'radius' && (n >= 100 || box.some((side) => n * 2 >= side - 1)))) continue; // 0, a full circle or a pill
      out.push({ kind, value: n, raw: m[0], i, gaps });
    }
  };
  const shapes = (ds, i) => {
    const box = ds.filter((d) => /^(?:height|width|block-size|inline-size)$/.test(d.prop)).map((d) => d.value.match(/^(\d*\.?\d+)(px|rem)$/)).filter(Boolean).map((m) => (m[2] === 'rem' ? m[1] * REM : +m[1]));
    for (const { prop, value } of ds) {
      if (/^border(?:-\w+)*-radius$/.test(prop)) shape('radius', value, i, box);
      if (prop === 'font-size') shape('size', value, i);
      if (prop === 'font-family') shape('font', value, i);
      const short = prop === 'font' && value.match(/(?<![\w.])([\d.]+(?:px|rem))(?:\s*\/\s*[\w.%]+)?\s+(.+)$/);
      if (short) { shape('size', short[1], i); shape('font', short[2], i); }
    }
  };
  for (const b of flatBlocks(text, ext)) if (!DRAWING.test(b.selector)) { read(decls(b.body), b.line, b.dark); shapes(decls(b.body), b.line); }
  if (!MARKUP_EXT.has(ext) && !JS_EXT.has(ext)) return out;
  if (ext !== '.vue' && ext !== '.svelte') for (const m of text.matchAll(/\sstyle\s*=\s*"([^"{]*)"/g)) if (!/<(?:svg|path|circle|rect|g|line|text)\b[^>]*$/i.test(text.slice(Math.max(0, m.index - 300), m.index))) { read(decls(m[1]), lineAt(text, m.index), false); shapes(decls(m[1]), lineAt(text, m.index)); }
  lines.forEach((l, i) => {
    for (const m of l.matchAll(TW_ARBITRARY)) color(m[1].replaceAll('_', ' '), i, /(?:^|[\s"'`])dark:/.test(l.slice(Math.max(0, m.index - 24), m.index)));
    for (const m of l.matchAll(/(?<![\w-])(?:(rounded)(?:-[a-z]{1,2})?|(text)|(font))-\[(?:length:|family-name:)?([^\]]+)\]/g)) if (!m[2] || /^[\d.]+(?:px|rem)$/.test(m[4])) if (!m[3] || !/^\d/.test(m[4])) shape(m[1] ? 'radius' : m[2] ? 'size' : 'font', m[4].replaceAll('_', ' '), i);
    if (!JS_EXT.has(ext)) return;
    for (const m of l.matchAll(JS_COLOR)) color(m[1], i);
    for (const m of l.matchAll(/\b(?:(border(?:Top|Bottom)?(?:Left|Right|Start|End)?Radius)|(fontSize)|(fontFamily))["']?\s*:\s*(?:(["'`])(.+?)\4|([\d.]+))(?=\s*[,;}\n]|$)/g)) shape(m[1] ? 'radius' : m[2] ? 'size' : 'font', m[5] ?? m[6], i, [...l.matchAll(/\b(?:width|height)\s*:\s*(\d+)/g)].map((b) => +b[1]));
  });
  return out;
}
// does this file hold a listed color at all? Variables and theme files count here
const usesToken = (text, tokens, ext) => tokens.font.some((t) => text.includes(t.name)) || (NATIVE_DRIFT.has(ext) && text.split('\n').some((l) => nativeColors(l, ext).some(([, v]) => v && tokens.color.some((t) => sameColor(t.value, v))))) || [...text.matchAll(new RegExp(COLOR, 'gi'))].some(([raw]) => { const v = rgbOf(raw); return v && tokens.color.some((t) => sameColor(t.value, v)); });
const sameColor = (a, b) => a.every((n, k) => Math.abs(n - b[k]) <= 1);
// one finding per rule and file, `places` holding the rest; tokens: what DESIGN.md lists, by kind
function designDrift(found, tokens) {
  const listed = tokens.color, plain = (n) => n.toLowerCase().replace(/[^a-z\d]/g, '');
  const noDark = !listed.some((t) => /-dark$/.test(t.name));
  const nearest = (v) => listed.map((t) => ({ t, d: t.value.reduce((n, x, k) => n + [2, 4, 3][k] * (x - v[k]) ** 2, 0) })).sort((a, b) => a.d - b.d)[0].t;
  const out = [];
  for (const f of found) {
    if (!tokens[f.kind].length) continue;
    if (f.kind === 'font') {
      if (!tokens.font.some((t) => plain(f.value).includes(plain(t.name)) || plain(t.name).includes(plain(f.value)))) out.push({ ...f, id: 'off-token-font', m: `${f.raw}, listed: ${tokens.font.map((t) => t.name).join(', ')}` });
      continue;
    }
    if (f.kind !== 'color') {
      const list = tokens[f.kind], fits = (v) => Math.abs(v - f.value) <= 0.5;
      if (list.some((t) => fits(t.value) || (f.kind === 'radius' && f.gaps.some((g) => t.value > g && fits(t.value - g))))) continue;
      const n = [...list].sort((a, b) => Math.abs(a.value - f.value) - Math.abs(b.value - f.value))[0];
      out.push({ ...f, id: `off-token-${f.kind}`, m: `${f.raw}, nearest \`${n.name}\` ${n.raw}` });
      continue;
    }
    if (f.dark && noDark) continue; // the file says nothing about its dark theme
    if (!listed.some((t) => sameColor(t.value, f.value))) { const n = nearest(f.value); out.push({ ...f, id: 'off-token-color', m: `${f.raw}, nearest \`${n.name}\` ${n.raw}` }); }
  }
  return out;
}
const DRIFT_HINT = {
  'off-token-color': 'A color in the code that DESIGN.md does not list. Use the token it means, or add the color to DESIGN.md with the user\'s yes. Reported, never counted: a DESIGN.md may be behind the code.',
  'off-token-radius': 'A corner in the code that DESIGN.md does not list. Use a listed one. An inner corner is the outer one minus the padding between them. Reported, never counted.',
  'off-token-size': 'A text size in the code that is not a step of DESIGN.md. Use the nearest step. Reported, never counted.',
  'off-token-font': 'A font in the code that DESIGN.md does not name. Use a listed one, or add this one to DESIGN.md with the user\'s yes. Reported, never counted.',
};

// ---------- DESIGN.md waivers ----------

function findDesign(explicit) {
  if (explicit) return explicit; // main() made sure it exists
  for (const p of ['DESIGN.md', 'docs/DESIGN.md', 'design/DESIGN.md']) if (existsSync(p)) return p;
  return null;
}

const RANGES = ['safe', 'distinct', 'bold'];
// Front matter `settings:` block: one `key: value` per indented line.
function readSettings(fmText) {
  const out = {};
  const block = String(fmText || '').match(/^settings:[ \t]*\r?\n((?:[ \t]+.*(?:\r?\n|$))*)/m);
  if (!block) return out;
  for (const m of block[1].matchAll(/^[ \t]+([a-z-]+):[ \t]*["']?([^"'\n]*?)["']?[ \t]*$/gm)) out[m[1].toLowerCase()] = m[2].trim();
  return out;
}
function pick(value, allowed) {
  const v = String(value || '').toLowerCase().match(/^[a-z]+/)?.[0];
  return allowed.includes(v) ? v : null;
}
// The screen file's effective range: its front matter `range:`.
function readScreenRange(path) {
  const fm = readText(path).match(/^---\n([\s\S]*?)\n---/);
  const m = fm ? fm[1].match(/^range:\s*["']?(safe|distinct|bold)\b/im) : null;
  return m ? m[1].toLowerCase() : null;
}

function readLedger(path) {
  const waivers = [];
  const fonts = new Set();
  const spacing = new Set();
  const text = path ? readText(path) : '';
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  // Project switches live only in the front matter `settings:` block.
  const s = readSettings(fm ? fm[1] : '');
  const icons = pick(s.icons, ['none', 'essential', 'balanced', 'rich']) ?? 'balanced';
  const borders = pick(s.borders, ['strict', 'structural']) ?? 'structural';
  const range = pick(s.range, RANGES);
  const iconSet = s['icon-set'] ? s['icon-set'].toLowerCase() : null;
  const rtl = /\brtl\b/i.test(s['text-direction'] || '');
  const level = pick(s.density, ['compact', 'regular', 'comfortable']);
  const look = pick(s.look, ['native', 'reference', 'custom', 'mixed']);
  const lookScope = new Set(String(s['look-scope'] || '').toLowerCase().match(/[a-z]+/g) || []);
  const breakpoints = new Set([...String(s.breakpoints || '').matchAll(/(\d*\.?\d+)(px|em|rem)?/g)].map((m) => toPx(+m[1], m[2] || 'px')));
  if (fm) {
    for (const m of fm[1].matchAll(/fontFamily:\s*["']?([^"'\n#,]+)/g)) fonts.add(m[1].trim().toLowerCase());
    const sp = fm[1].match(/^spacing:\s*\n((?:[ \t]+.*\n?)*)/m);
    if (sp) for (const m of sp[1].matchAll(/:\s*["']?(\d*\.?\d+)(px|rem)\b/g)) spacing.add(toPx(+m[1], m[2]));
  }
  const tokens = readTokens(fm ? fm[1] : '', text, path);
  let inLedger = false, inExceptions = false;
  for (const raw of text.split('\n')) {
    if (/^##\s+/.test(raw)) { inLedger = /^##\s+Anti-slop ledger/i.test(raw); inExceptions = false; continue; }
    if (!inLedger) continue;
    const label = raw.match(/^(?:###\s+|\*\*)([^*]+?)(?:\*\*)?:?\s*$/);
    if (label) { inExceptions = /exception/i.test(label[1]); continue; }
    if (!inExceptions) continue;
    const m = raw.match(/^\s*[-*]\s*`([a-z0-9-]+)`(?:\s*:\s*([^—–]+?))?\s*(?:[—–]\s*(.*))?$/);
    if (m) {
      const [reason = '', source = ''] = (m[3] || '').split('·').map((s) => s.trim());
      waivers.push({ id: m[1], value: m[2] ? m[2].trim().toLowerCase() : null, reason, source: source.toLowerCase() });
    }
  }
  return { waivers, fonts, spacing, iconSet, icons, borders, range, rtl, level, breakpoints, look, lookScope, tokens };
}
// the lines of one front matter group: [name, value]
function group(fmText, name) {
  const at = new RegExp(`^${name}:[ \\t]*\\n((?:[ \\t]+.*(?:\\n|$)|[ \\t]*\\n)*)`, 'm').exec(fmText);
  return at ? [...at[1].matchAll(/^[ \t]+([\w-]+):[ \t]*(?:"([^"\n]*)"|'([^'\n]*)'|(\S.*?))(?:[ \t]+#.*)?[ \t]*$/gm)].map((m) => [m[1], (m[2] ?? m[3] ?? m[4]).trim()]) : [];
}
// what DESIGN.md lists, plus the colors of the token files it names
function readTokens(fmText, text, path) {
  const tokens = { color: [], radius: [], size: [], font: [] }, { color, radius, size, font } = tokens;
  const px = (raw) => [...raw.matchAll(/(\d*\.?\d+)(px|rem|pt|dp|sp|epx)?(?![\w%.])/g)].map((m) => (m[2] === 'rem' ? m[1] * 16 : +m[1])).filter(Boolean);
  const add = (name, raw) => { const value = rgbOf(raw); if (value) color.push({ name, raw, value }); };
  for (const [name, value] of group(fmText, 'colors')) add(name, value);
  for (const [name, raw] of group(fmText, 'rounded')) for (const value of px(raw)) radius.push({ name, raw, value });
  let step = 'text';
  for (const l of (new RegExp('^typography:[ \\t]*\\n((?:[ \\t]+.*(?:\\n|$)|[ \\t]*\\n)*)', 'm').exec(fmText)?.[1] ?? '').split('\n')) {
    const m = l.match(/^[ \t]+([\w-]+):[ \t]*["']?([^"'#{}]*)/);
    if (!m) continue;
    if (!m[2].trim()) step = m[1];
    else if (/^font-?size$/i.test(m[1])) for (const value of px(m[2])) size.push({ name: step, raw: m[2].trim(), value });
    else if (/^font-?family$/i.test(m[1])) { const name = m[2].split(',')[0].trim(); if (name && !font.some((f) => f.name === name)) font.push({ name }); }
  }
  if (color.length) for (const [, file] of text.matchAll(/(?<![\w/.-])((?:\.{0,2}\/)?[\w./-]+\.(?:css|scss|less|json|[jt]s))\b/g)) {
    const at = [join(dirname(path), file), file].find((f) => existsSync(f) && statSync(f).isFile() && statSync(f).size <= MAX_BYTES);
    if (at && THEME_FILE.test(file)) for (const m of readText(at).matchAll(new RegExp(COLOR, 'gi'))) add(basename(file), m[0]);
  }
  return tokens;
}

// ---------- icon sets (project-level) ----------

const ICON_SETS = [
  ['Lucide', /from\s+['"](?:lucide-react|lucide-vue-next|lucide-svelte|lucide-solid|lucide-angular|lucide-preact|lucide|@lucide\/[\w-]+)['"]|<i\b[^>]*\bdata-lucide=/],
  ['Heroicons', /from\s+['"]@heroicons\//],
  ['Phosphor', /from\s+['"](?:@phosphor-icons\/[\w-]+|phosphor-react)['"]|\bclass(?:Name)?=["'][^"']*\bph(?:-(?:bold|fill|light|thin|duotone))?\s+ph-[\w-]+/],
  ['Tabler', /from\s+['"]@tabler\/icons|\bti\s+ti-[\w-]+/],
  ['Radix Icons', /from\s+['"]@radix-ui\/react-icons['"]/],
  ['MUI icons', /from\s+['"]@mui\/icons-material/],
  ['Font Awesome', /from\s+['"]@fortawesome\/|\bfa-(?:solid|regular|brands|light|thin|duotone)\b/],
  ['Iconoir', /from\s+['"]iconoir(?:-react)?['"]/],
  ['Remix Icon', /from\s+['"]@remixicon\/|\bri-[a-z0-9-]+-(?:line|fill)\b/],
  ['Bootstrap Icons', /from\s+['"]react-bootstrap-icons['"]|\bbi\s+bi-[\w-]+/],
  ['Material Symbols', /material-symbols-(?:outlined|rounded|sharp)|family=Material\+Symbols|from\s+['"]@material-symbols\//],
  ['Material Icons', /\bmaterial-icons(?:-outlined|-round|-sharp)?\b|family=Material\+Icons/],
  ['Ionicons', /<ion-icon\b|from\s+['"]ionicons/],
  ['Carbon icons', /from\s+['"]@carbon\/icons/],
  ['Fluent icons', /from\s+['"]@fluentui\/react-icons['"]/],
  ['Feather', /from\s+['"](?:react-feather|feather-icons)['"]/],
];

// returns the icon sets a web file uses, as names (react-icons subsets count as their own set)
function iconSetsIn(text) {
  const found = new Map();
  text.split('\n').forEach((l, i) => {
    for (const [name, re] of ICON_SETS) if (re.test(l) && !found.has(name)) found.set(name, i);
    const ri = l.match(/from\s+['"]react-icons\/(\w+)['"]/);
    if (ri && !found.has(`react-icons/${ri[1]}`)) found.set(`react-icons/${ri[1]}`, i);
  });
  return found;
}

// ---------- scan ----------

function walk(p, out, named = true, onScreen = false) {
  let st;
  try { st = statSync(p); } catch { return; }
  if (st.isDirectory()) {
    for (const name of readdirSync(p)) {
      if (SKIP_DIRS.has(name) || TEST_DIRS.has(name) || (TEST_WORDS.has(name) && !onScreen) || (name.startsWith('.') && name !== '.')) continue;
      walk(join(p, name), out, false, onScreen || SCREEN_DIR.test(name));
    }
  } else if (st.isFile() && st.size <= MAX_BYTES) {
    const ext = extname(p).toLowerCase();
    if (/\.min\.|\.map$|package-lock|pnpm-lock|yarn\.lock/.test(p)) return;
    if (!named && TEST_FILE.test(p)) return; // a test file is read only when the caller names it
    if (WEB.has(ext) || NATIVE.has(ext) || TEXTS.has(ext)) out.push(p);
  }
}

// true for a file that walk() would leave out of a folder: scripts/hook.mjs asks it about one edited file
function leftOut(rel) {
  const parts = rel.split(/[\\/]/), name = parts.pop();
  let onScreen = false;
  for (const d of parts) {
    if (SKIP_DIRS.has(d) || TEST_DIRS.has(d) || (TEST_WORDS.has(d) && !onScreen) || d.startsWith('.')) return true;
    onScreen ||= SCREEN_DIR.test(d);
  }
  const ext = extname(name).toLowerCase();
  return /\.min\.|\.map$|package-lock/.test(name) || TEST_FILE.test(rel) || !(WEB.has(ext) || NATIVE.has(ext) || TEXTS.has(ext));
}

// a waiver id matches the rule id or its family prefix (`one-sided` covers both one-sided rules)
// absolute paths of the files that differ from a git ref, new ones included; a string says why it can't be known
function changedFiles(ref) {
  const git = (...args) => spawnSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 26 });
  if (ref.startsWith('-')) return `${ref} is not a git ref`;
  const top = git('rev-parse', '--show-toplevel');
  if (top.error || top.status) return 'this folder is not in a git repository';
  const root = top.stdout.trim(), known = !git('rev-parse', '--verify', '--quiet', `${ref}^{commit}`).status;
  if (!known && ref !== 'HEAD') return `git does not know ${ref}`;
  // against a branch: what this side added since the two parted
  const base = ref === 'HEAD' ? ref : git('merge-base', ref, 'HEAD').stdout.trim() || ref;
  const lists = [known ? git('-C', root, 'diff', '--name-only', '--diff-filter=ACMR', '-z', base) : git('-C', root, 'ls-files', '-z'), git('-C', root, 'ls-files', '--others', '--exclude-standard', '-z')];
  return [...new Set(lists.flatMap((r) => r.stdout.split('\0')).filter(Boolean))].map((f) => resolve(root, f)).filter((f) => existsSync(f));
}

const idMatches = (id, w) => id === w || id.startsWith(`${w}-`);

// returns null, or { reason } (reason may be '') for an inline `slop-ok` covering this rule. A comment covers its own
// line and the next line of code: blank lines and lines that hold only a comment are stepped over, code is not.
const SLOP_OK = /slop-ok:?\s*([\w-]+(?:\s*,\s*[\w-]+)*)(?:\s*(?:—|–|--(?!>)|:)\s*([^*\n]*?))?\s*(?:\*\/|-->|\}|$)/;
function inlineWaiver(lines, code, i, id) {
  for (let j = i; j >= 0; j--) {
    const m = lines[j].match(SLOP_OK), rule = m && m[1].split(/\s*,\s*/).find((w) => idMatches(id, w));
    if (rule) return { reason: (m[2] || '').trim(), line: j, rule };
    if (j < i && code[j]?.trim()) break;
  }
  return null;
}

function main() {
  const args = process.argv.slice(2);
  const opt = { paths: [], design: null, json: false, maxSoft: Infinity, rules: false, density: null, measures: null, baseline: null, range: null, screen: null, platform: 'web' };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--design') opt.design = args[++i] ?? '';
    else if (a === '--json') opt.json = true;
    else if (a === '--max-soft') opt.maxSoft = Number(args[++i]);
    else if (a === '--rules') opt.rules = true;
    else if (a === '--tables') opt.tables = true;
    else if (a === '--waivers') opt.waivers = true;
    else if (a === '--github') opt.github = true;
    else if (a === '--changed' || a.startsWith('--changed=')) opt.changed = a.slice(10) || 'HEAD';
    else if (a === '--density') opt.density = String(args[++i] || '').toLowerCase();
    else if (a === '--measures') opt.measures = args[++i] ?? '';
    else if (a === '--baseline') opt.baseline = args[++i] ?? '';
    else if (a === '--range') opt.range = String(args[++i] || '').toLowerCase();
    else if (a === '--screen') opt.screen = args[++i] ?? '';
    else if (a === '--platform') opt.platform = String(args[++i] || '').toLowerCase();
    else if (a === '-h' || a === '--help') { console.log(headerOf(readFileSync(new URL(import.meta.url), 'utf8'))); return 0; }
    else opt.paths.push(a);
  }
  if (opt.tables) {
    for (const [k, v] of Object.entries({ COMFORT, MEASURE, MOTION, ICONS, SCRIPT, TEXT, DRIFT, CONSIST, LEAD, LAYER, TARGET })) console.log(`${k.padEnd(8)} ${JSON.stringify(v)}`);
    return 0;
  }
  if (opt.rules) {
    const rank = { floor: 0, hard: 1, soft: 2, cal: 3 };
    for (const r of [...LINE_RULES, ...FILE_RULES].filter((r, i, a) => a.findIndex((x) => x.id === r.id) === i).sort((a, b) => rank[a.tier] - rank[b.tier])) console.log(`${r.tier.padEnd(5)}  ${r.id.padEnd(26)} ${r.hint}`);
    console.log(`${'cal'.padEnd(5)}  ${'group-gap'.padEnd(26)} Space between groups is not clearly larger than space inside a group. Needs --measures (rendered page).`);
    console.log(`${'cal'.padEnd(5)}  ${'rendered-target'.padEnd(26)} A rendered control whose hit area is under its platform's TARGET row. Needs --measures (rendered targets).`);
    console.log(`${'cal'.padEnd(5)}  ${'content-overflow'.padEnd(26)} Rendered text or a child sticks out of its box with no ellipsis. Needs --measures (rendered overflow).`);
    console.log(`${'cal'.padEnd(5)}  ${'page-overflow'.padEnd(26)} The page scrolls sideways at a viewport of the device set. Needs --measures (measure.mjs --viewports).`);
    console.log(`${'cal'.padEnd(5)}  ${'long-line'.padEnd(26)} Running text longer than its platform's MEASURE row (maxChBy, else maxCh) at a viewport. Needs --measures (measure.mjs --viewports).`);
    console.log(`${'cal'.padEnd(5)}  ${'first-view-loss'.padEnd(26)} The first view shows over a fifth fewer rows or numbers than the baseline. Needs --measures and --baseline.`);
    console.log(`${'cal'.padEnd(5)}  ${'layout-drift'.padEnd(26)} A region outside the change moved or resized against the baseline. Needs --measures and --baseline (rendered regions).`);
    console.log(`${'hard'.padEnd(5)}  ${'cascade-floor'.padEnd(26)} A reset, global rule or inline style wins over a component rule and leaves a box (background or border) under its padding floor.`);
    console.log(`${'cal'.padEnd(5)}  ${'cascade-override'.padEnd(26)} A reset or global rule wins over a component rule on another property (background, border, colour, size).`);
    console.log(`${'cal'.padEnd(5)}  ${'inline-override'.padEnd(26)} An inline style beats the component's own stylesheet value (e.g. style="bottom:…" on a FAB).`);
    console.log(`${'cal'.padEnd(5)}  ${'layer-contrast'.padEnd(26)} A stacked layer under 3:1 against what is behind it. Needs --measures (rendered layers).`);
    for (const [id, hint] of Object.entries({ ...PLAIN_HINT, ...FLAT_HINT, ...DRIFT_HINT })) console.log(`${'cal'.padEnd(5)}  ${id.padEnd(26)} ${hint}`);
    console.log(`${'hard'.padEnd(5)}  ${'mixed-icon-sets'.padEnd(26)} Two icon sets imported across the project. Keep one set with one stroke system.`);
    console.log(`${'soft'.padEnd(5)}  ${'cream-terracotta'.padEnd(26)} Wave-2 "paper editorial" palette found across the project. Ground the palette in the subject.`);
    console.log(`${'soft'.padEnd(5)}  ${'icon-reflex'.padEnd(26)} Lucide (the shadcn default) with no \`icon-set:\` in DESIGN.md settings.`);
    return 0;
  }
  if (!opt.paths.length) opt.paths.push('.');
  // a file the caller names is part of the question: scanning without it would answer another one
  for (const name of ['design', 'measures', 'baseline', 'screen']) {
    if (opt[name] === null) continue;
    if (!opt[name] || !existsSync(opt[name]) || statSync(opt[name]).isDirectory()) { console.error(`Nothing was scanned: --${name} names ${opt[name] ? `${opt[name]}, which is not a file here` : 'no file'}.`); return 2; }
  }

  const designPath = findDesign(opt.design);
  const { waivers, fonts, spacing, iconSet, icons, borders, range: designRange, rtl, level: designLevel, breakpoints, look, lookScope, tokens } = readLedger(designPath);
  // idiom is judged only where the look is native (rules/anti-slop.md → Hard tells, item 5)
  const ownLayers = (layers) => look === 'custom' || (look === 'mixed' && layers.some((l) => lookScope.has(l)));
  const platformSets = !!iconSet && /^platform\b/.test(iconSet);
  if (opt.range && !RANGES.includes(opt.range)) { console.error(`--range must be one of: ${RANGES.join(', ')}`); return 2; }
  const screenRange = opt.screen ? readScreenRange(opt.screen) : null;
  const range = opt.range || screenRange || designRange || 'distinct';
  const rangeFrom = opt.range ? '--range' : screenRange ? opt.screen : designRange ? 'DESIGN.md' : 'default';
  const stackLimit = range === 'bold' ? 4 : 3;
  if (opt.density && !LEVELS.includes(opt.density)) { console.error(`--density must be one of: ${LEVELS.join(', ')}`); return 2; }
  const level = opt.density || designLevel || 'regular';
  if (!PLATFORMS.includes(opt.platform)) { console.error(`--platform must be one of: ${PLATFORMS.join(', ')}`); return 2; }
  const vars = { light: new Map(), dark: new Map() };
  const ctx = { spacing, rtl, level, icons, borders, breakpoints, platform: opt.platform, vars };
  // the web comfort numbers don't judge a native preview (rules/comfort.md → Levels)
  const WEB_COMFORT = new Set(['tight-padding', 'small-text', 'tight-leading']);
  const inScope = (rule, isWeb) => !(isWeb && opt.platform !== 'web' && WEB_COMFORT.has(rule.id)) && (rule.scope === 'all' || (rule.scope === 'web' ? isWeb : !isWeb));
  const files = [];
  if (opt.changed) {
    const named = opt.paths.filter((p) => existsSync(p)).map((p) => resolve(p)), changed = changedFiles(opt.changed);
    if (typeof changed === 'string') { console.error(`Nothing was scanned: --changed: ${changed}`); return 2; }
    opt.paths = changed.filter((f) => named.some((p) => f === p || f.startsWith(p.endsWith(sep) ? p : p + sep)) && !leftOut(relative(process.cwd(), f)));
    if (!opt.paths.length) { if (opt.json) console.log(JSON.stringify({ files: 0, floor: 0, hard: 0, soft: 0, calibrating: 0, waived: 0, stacked: [], findings: [] }, null, 2)); else console.log('design-engine slop-scan · no changed file that the scanner reads'); return 0; }
  }
  for (const p of opt.paths) {
    if (!existsSync(p)) { console.error(`Nothing was scanned: ${p} does not exist.`); return 2; }
    walk(resolve(p), files);
  }
  // "Floor 0" on no files would read as a clean result; rendered measures can still be checked on their own
  if (!files.length && !opt.measures) { console.error(`Nothing was scanned: no file this scanner reads in ${opt.paths.join(', ')}.`); return 2; }

  // read once; a bundle is left out like node_modules is
  const sources = new Map();
  for (const file of files) {
    const raw = readText(file), ext = extname(file).toLowerCase();
    if (!isBundle(raw, ext, relative(process.cwd(), file))) sources.set(file, { raw, code: codeOf(raw, ext) });
  }
  if (files.length && !sources.size) { console.error(`Nothing was scanned: only build output or known libraries in ${opt.paths.join(', ')}.`); return 2; }

  for (const [file, { code }] of sources) for (const { src } of cssChunks(code, extname(file).toLowerCase())) readVars(src, /(?:^|[^a-z])(?:dark|night)(?:[^a-z]|$)/i.test(basename(file)) ? { light: vars.dark, dark: vars.dark } : vars);

  const findings = [];
  const creams = [], terras = [];
  const iconSets = new Map(); // set name -> first `file:line`
  const sheets = [], elements = [], fileLines = new Map(); // project-wide cascade pass
  const literals = []; let ours = false; // project-wide drift pass; ours: the code uses at least one color of DESIGN.md

  for (const file of sources.keys()) {
    const ext = extname(file).toLowerCase();
    const isWeb = WEB.has(ext);
    const { raw, code } = sources.get(file);
    const text = isWeb && !STYLE_EXT.has(ext) ? markTags(code) : code;
    const lines = text.split('\n');
    const rawLines = raw.split('\n'), codeLines = code.split('\n');
    const rel = relative(process.cwd(), file) || file;
    const push = (rule, i, hit) => findings.push({ tier: hit.tier || rule.tier, id: rule.id, file: rel, line: i + 1, match: shown(hit.match), value: hit.value || null, hint: rule.hint, idiom: rule.idiom, lines: rawLines, code: codeLines, idx: i, group: hit.group });
    if (TEXTS.has(ext)) {
      const said = new Set();
      for (const { key, value, lang, i } of textEntries(raw, ext, rel)) for (const rule of [...LINE_RULES, ...FILE_RULES]) {
        if (!COPY_RULES.has(rule.id) || said.has(`${key} ${rule.id}`)) continue;
        const one = [`"${value.replace(/[\n"]/g, ' ')}"`], [hit] = LINE_RULES.includes(rule) ? rule.test(one[0], '.json', { lines: one, i: 0, borders, text: one[0], ext: '.json', offset: 0, rel, vars, lang }) : rule.test(one, '.json', ctx, rel);
        if (hit) { said.add(`${key} ${rule.id}`); push(rule, i, { ...hit, match: `${key}: ${hit.group ? hit.group.at[0].m : hit.match}`, group: undefined }); }
      }
      continue;
    }
    if (isWeb) {
      fileLines.set(rel, [rawLines, codeLines]);
      cssBlocks(text, ext).forEach((blk, order) => sheets.push({ ...blk, file: rel, order }));
      if (MARKUP_EXT.has(ext)) elements.push(...markupElements(text, rel));
    }
    if ((isWeb || NATIVE_DRIFT.has(ext)) && (tokens.color.length || tokens.font.length)) {
      fileLines.set(rel, [rawLines, codeLines]);
      ours ||= usesToken(text, tokens, ext);
      literals.push(...(NATIVE_DRIFT.has(ext) ? nativeLiterals : literalsIn)(text, lines, ext, rel).map((l) => ({ ...l, file: rel })));
    }

    let offset = 0;
    lines.forEach((line, i) => {
      for (const rule of LINE_RULES) {
        if (!inScope(rule, isWeb)) continue;
        for (const hit of rule.test(line, ext, { lines, i, borders, text, ext, offset, rel, vars })) push(rule, i, hit);
      }
      offset += line.length + 1;
      for (const c of colorsIn(line)) {
        if (isCream(c)) creams.push(`${rel}:${i + 1} ${c.raw}`);
        if (isTerracotta(c)) terras.push(`${rel}:${i + 1} ${c.raw}`);
      }
    });
    for (const rule of FILE_RULES) {
      if (!inScope(rule, isWeb)) continue;
      for (const hit of rule.test(lines, ext, ctx, rel)) push(rule, hit.line, hit);
    }
    // with `icon-set: platform`, native previews draw each platform's own set (elements/icons.md → Per target); web files are still checked
    const nativePreview = opt.platform !== 'web' || NATIVE_FRAME.test(text);
    if (isWeb && !(platformSets && nativePreview)) for (const [name, i] of iconSetsIn(text)) if (!iconSets.has(name)) iconSets.set(name, { file: rel, line: i + 1 });
  }

  const CASCADE_HINT = {
    'cascade-floor': 'A reset or global rule (or an inline style) wins over a component rule and leaves a box under its padding floor (rules/build.md → Screen is the truth → Cascade). Fix the base layer: scope the reset with :where() or drop the property from it; do not add a stronger override on top.',
    'cascade-override': 'A reset or global rule wins over a component rule on this property, so the component never shows what it sets (rules/build.md → Screen is the truth, Cascade). Scope the reset with :where() or remove the property from it; check the rendered value.',
    'inline-override': 'An inline style beats the component\'s own rule (rules/build.md → Screen is the truth, Cascade). Move the value into the stylesheet or a variant class; keep inline only for values that are truly per-instance, with a one-line reason.',
  };
  for (const f of cascadeFindings(sheets, elements, { level, platform: opt.platform })) {
    findings.push({ tier: f.tier, id: f.id, file: f.at.file, line: f.at.line + 1, match: f.match, value: null, hint: CASCADE_HINT[f.id], lines: fileLines.get(f.at.file)?.[0] || null, code: fileLines.get(f.at.file)?.[1], idx: f.at.line });
  }

  const plain = new Map();
  for (const p of plainFindings(sheets, elements, vars, tokens)) { const key = `${p.id} ${p.b.file}`; if (!plain.has(key)) plain.set(key, []); plain.get(key).push({ i: p.b.line, m: p.m }); }
  for (const [key, list] of plain) {
    const [id, file] = [key.slice(0, key.indexOf(' ')), key.slice(key.indexOf(' ') + 1)], [hit] = grouped(list, id === 'faint-layer' ? 'faint boxes' : 'main buttons'), at = fileLines.get(file);
    findings.push({ tier: 'cal', id, file, line: hit.line + 1, match: hit.match, value: null, hint: PLAIN_HINT[id], lines: at[0], code: at[1], idx: hit.line, group: hit.group });
  }

  if (opt.platform === 'web') for (const f of flatHeadlines(sources)) {
    const rel = relative(process.cwd(), f.file) || f.file, at = fileLines.get(rel);
    if (at) findings.push({ tier: 'cal', id: 'flat-headline', file: rel, line: f.line + 1, match: f.m, value: null, hint: FLAT_HINT['flat-headline'], lines: at[0], code: at[1], idx: f.line });
  }

  const drift = new Map();
  const strays = designDrift(literals, tokens);
  // one file rarely shows whose DESIGN.md it is: look at the rest of its folder before staying quiet
  if (strays.length && !ours) { const near = []; walk(dirname(designPath), near); ours = near.slice(0, 600).some((f) => usesToken(readText(f), tokens, extname(f).toLowerCase())); }
  for (const d of ours ? strays : []) { const key = `${d.id} ${d.file}`; if (!drift.has(key)) drift.set(key, []); drift.get(key).push(d); }
  for (const list of drift.values()) {
    const [hit] = grouped(list, 'not in DESIGN.md'), { id, file } = list[0], at = fileLines.get(file);
    findings.push({ tier: 'cal', id, file, line: hit.line + 1, match: hit.match, value: null, hint: DRIFT_HINT[id], lines: at[0], code: at[1], idx: hit.line, group: hit.group });
  }

  // DESIGN.md's own pairs: `on-primary` on `primary`
  const pale = tokens.color.filter((t) => /^on-/.test(t.name)).map((t) => ({ t, on: tokens.color.find((c) => c.name === t.name.slice(3)) })).filter(({ t, on }) => on && contrastOf(t.raw, on.raw) < 4.5);
  if (pale.length) {
    const text = readText(designPath).split('\n'), [hit] = grouped(pale.map(({ t, on }) => ({ i: Math.max(0, text.findIndex((l) => l.trim().startsWith(`${t.name}:`))), m: `${t.name} ${t.raw} on ${on.name} ${on.raw}, ${contrastOf(t.raw, on.raw).toFixed(1)}:1` })), 'pairs');
    findings.push({ tier: 'cal', id: 'low-contrast', file: relative(process.cwd(), designPath) || designPath, line: hit.line + 1, match: hit.match, value: null, hint: FILE_RULES.find((r) => r.id === 'low-contrast').hint, lines: text, code: text, idx: hit.line, group: hit.group });
  }

  if (opt.measures) {
    let m;
    try { m = JSON.parse(readFileSync(opt.measures, 'utf8')); } catch (e) { console.error(`--measures: cannot read ${opt.measures}: ${e.message}`); return 2; }
    const lv = COMFORT[level];
    const px = (v) => (typeof v === 'number' ? v : null);
    for (const it of Array.isArray(m) ? m : m.items || []) {
      const where = it.where || '(rendered)';
      const name = it.el || it.kind;
      // a native preview keeps its platform's own metrics (rules/comfort.md → Levels): the web comfort numbers don't judge it
      const plat = PLATFORMS.includes(it.platform) ? it.platform : opt.platform, web = plat === 'web';
      const add = (id, hint, match) => findings.push({ tier: 'cal', id, file: where, line: 1, match, value: null, hint, lines: null, idx: -1 });
      if (web && lv.pad[it.kind] && Array.isArray(it.padding)) {
        const g = paddingGap(it.kind, it.padding.map(px), lv, { fixedHeight: !!it.fixedHeight });
        if (g) add('tight-padding', 'A box component with too little space inside on some side (UX-S13). Use a step of the spacing scale at or above the level\'s floor, or record the deliberate exception (rules/comfort.md).', `rendered ${name} ${gapText(g, lv, level)}`);
      }
      if (it.kind === 'text') {
        const fs = px(it.fontSize), lh = px(it.lineHeight);
        if (!web) { /* platform sizes: platforms/<platform>/look.md */ }
        else if (fs !== null && fs < lv.min) add('small-text', 'Text set smaller than the density level allows (UX-S7, UX-S13). Raise it to the level\'s size, or record the deliberate exception.', `rendered ${name} ${fs}px · any text expected ≥ ${lv.min}px at ${level}`);
        else if (fs !== null && it.body && fs < lv.body) add('small-text', 'Text set smaller than the density level allows (UX-S7, UX-S13). Raise it to the level\'s size, or record the deliberate exception.', `rendered ${name} ${fs}px · body text expected ≥ ${lv.body}px at ${level}`);
        if (web && it.body && fs && lh && lh / fs < lv.leading) add('tight-leading', 'Running text with less line height than the density level allows (UX-S13). Raise line-height for body text.', `rendered ${name} ${(lh / fs).toFixed(2)} < ${lv.leading} at ${level}`);
        if (it.color && it.background && ((PURE_BLACK.test(it.color) && PURE_WHITE.test(it.background)) || (PURE_WHITE.test(it.color) && PURE_BLACK.test(it.background)))) add('pure-black-white', 'Pure black text on pure white (or the reverse) glares over long reading (UX-S13). Use a near-black on a near-white.', `rendered ${name} ${it.color} on ${it.background}`);
      }
      if (it.kind === 'target' && Array.isArray(it.hit)) {
        const need = TARGET[plat], [w, h] = it.hit.map(px);
        if (w !== null && h !== null && Math.min(w, h) < need) add('rendered-target', 'A control whose hit area is smaller than its platform\'s minimum (UX-F1). Grow the control to the profile\'s Control metric, or extend its hit area with padding or a positioned pseudo-element.', `rendered ${name} hit ${w}×${h} · ${plat} expects ≥ ${need}×${need}`);
      }
      const at = px(it.width) !== null ? ` at ${it.width}px` : '';
      if (it.kind === 'overflow' && px(it.by) !== null && it.by > 1) add('content-overflow', 'Content wider than its box (elements/components.md → Every component, Fit). Truncate with an ellipsis, wrap, or give the control room; keep icon size, gap and padding fixed.', `rendered ${name}${at} ${it.clipped ? 'clipped' : 'spills'} by ${it.by}px${it.text ? ` · ${it.text}` : ''}`);
      if (it.kind === 'page' && px(it.scrollWidth) !== null && px(it.width) !== null && it.scrollWidth > it.width + 1) add('page-overflow', 'The page scrolls sideways at this width (WCAG 1.4.10, platforms/web/responsive.md → Device set). Find the wide element (fixed width, long word, table, image) and let it shrink, wrap or scroll inside its own box.', `page ${it.scrollWidth}px wide in a ${it.width}px viewport${it.widest ? ` · widest: ${it.widest}` : ''}`);
      const maxCh = MEASURE.maxChBy[plat] ?? MEASURE.maxCh;
      if (it.kind === 'line' && px(it.chars) !== null && it.chars > maxCh) add('long-line', 'Running text wider than a readable line at this width (UX-S7, platforms/web/responsive.md → Large screens). Cap the text column with max-width in ch or a narrower container; use the extra width for a second column, not longer lines.', `rendered ${name}${at} about ${it.chars} characters per line · expected ≤ ${maxCh}`);
      if (it.kind === 'layer') {
        const c1 = contrastOf(it.color, it.behind), c2 = it.border ? contrastOf(it.border, it.behind) : null;
        const best = Math.max(c1 ?? 0, c2 ?? 0);
        if (c1 !== null && best < 3) add('layer-contrast', 'A layer that sits on another (stacked cards, a sheet, a pile) is hard to tell from what is behind it (WCAG 1.4.11, rules/build.md → Screen is the truth). Give the layer or its edge at least 3:1 against what is behind it, or separate the layers with space.', `rendered ${name} ${it.color}${it.border ? ` (edge ${it.border})` : ''} on ${it.behind} · ${best.toFixed(2)}:1 · expected ≥ 3:1`);
      }
      if (it.kind === 'group' && px(it.within) !== null && px(it.between) !== null && it.within > 0 && it.between < it.within * lv.group) add('group-gap', 'Space between groups is not clearly larger than space inside a group (UX-S6, UX-S13). Raise the between-group space or lower the in-group space, from the spacing scale.', `rendered ${name} between ${it.between}px vs within ${it.within}px · expected ≥ ${(it.within * lv.group).toFixed(0)}px at ${level}`);
    }
  }

  if (opt.baseline) {
    if (!opt.measures) { console.error('--baseline needs --measures (the regions measured after the edit)'); return 2; }
    let before, after;
    try { before = JSON.parse(readFileSync(opt.baseline, 'utf8')); } catch (e) { console.error(`--baseline: cannot read ${opt.baseline}: ${e.message}`); return 2; }
    after = JSON.parse(readFileSync(opt.measures, 'utf8'));
    for (const d of firstViewLoss(before, after)) findings.push({ tier: 'cal', id: 'first-view-loss', file: d.where, line: 1, match: d.match, value: null, hint: 'The first view shows fewer rows or numbers than before the change (modes/tune.md → Baseline). Bring them back, or get the user\'s yes to the loss.', lines: null, idx: -1 });
    for (const d of layoutDrift(before, after)) findings.push({ tier: 'cal', id: 'layout-drift', file: d.where, line: 1, match: d.match, value: null, hint: 'A region outside the change moved or resized against the baseline (modes/tune.md → Scope). Keep it where it was, or widen the boundary with the user\'s yes.', lines: null, idx: -1 });
  }

  if (creams.length && terras.length) {
    findings.push({ tier: 'soft', id: 'cream-terracotta', file: creams[0].split(' ')[0].replace(/:\d+$/, ''), line: Number(creams[0].split(' ')[0].split(':').pop()), match: `${creams[0].split(' ')[1]} + ${terras[0].split(' ')[1]} (${terras[0].split(' ')[0]})`, value: null, hint: 'Wave-2 "paper editorial" palette. Ground the palette in the subject (direction/palette.md).', lines: null, idx: -1 });
  }

  if (iconSets.size >= 2) {
    const sets = [...iconSets.entries()];
    const at = sets[1][1];
    findings.push({ tier: 'hard', id: 'mixed-icon-sets', file: at.file, line: at.line, match: sets.map(([n]) => n).join(' + '), value: null, hint: 'Two icon sets on one target. Keep one set with one stroke system (elements/icons.md → Set); record a second only on an explicit user instruction.', lines: null, idx: -1 });
  }
  const lucide = iconSets.get('Lucide');
  if (lucide && !(iconSet && iconSet.includes('lucide'))) {
    findings.push({ tier: 'soft', id: 'icon-reflex', file: lucide.file, line: lucide.line, match: 'Lucide with no `icon-set:` in DESIGN.md settings', value: 'lucide', hint: 'The shadcn default icon set used by reflex. Pick the set for this bundle\'s type and shape, or record Lucide as `icon-set:` in DESIGN.md settings with a reason (elements/icons.md → Set).', lines: null, idx: -1 });
  }

  const spent = new Set(); // comments (`file:line rule`) and ledger lines that covered something
  const waive = (f) => {
    const why = [];
    const inline = f.lines ? inlineWaiver(f.lines, f.code, f.idx, f.id) : null;
    if (inline) spent.add(`${f.file}:${inline.line + 1} ${inline.rule}`);
    if (f.tier === 'floor') {
      // a floor can't be chosen: the ledger never waives it, and an inline waiver needs a reason
      if (inline && /[\p{L}\p{N}]/u.test(inline.reason)) why.push(`detector false positive: ${inline.reason}`);
    } else {
      // a Hard rule needs the reason in the comment too: a bare marker never hides one
      if (inline && (f.tier !== 'hard' || /[\p{L}\p{N}]/u.test(inline.reason))) why.push(inline.reason ? `inline slop-ok: ${inline.reason}` : 'inline slop-ok');
      if (f.idiom && ownLayers(f.idiom)) why.push(`look: ${look}, the product's own system`);
      if (f.id === 'font-reflex' && f.value && [...fonts].some((x) => x.includes(f.value.toLowerCase()))) why.push('DESIGN.md token');
      // a Hard rule lifts only on an explicit user instruction or a locked design (rules/base.md → Precedence)
      const w = waivers.find((x) => idMatches(f.id, x.id) && (!x.value || (f.value || f.match || '').toLowerCase().includes(x.value))
        && (f.tier !== 'hard' || /^(user|locked)\b/.test(x.source)));
      if (w) spent.add(w);
      if (w) why.push(`ledger: ${w.reason || 'deliberate exception'}`);
    }
    return why.length ? why.join('; ') : null;
  };
  // a grouped finding is judged match by match, then told again as one finding per answer: open, and each reason
  const oneByOne = new Set(); // rules where a comment covered some matches and left others open
  findings.splice(0, Infinity, ...findings.flatMap((f) => {
    if (!f.group) return [{ ...f, waived: waive(f) }];
    const { at, say, min } = f.group, answers = new Map();
    for (const a of at) { const w = waive({ ...f, idx: a.i, match: shown(a.m) }); if (!answers.has(w)) answers.set(w, []); answers.get(w).push(a); }
    if (answers.size > 1 && [...answers.keys()].some((w) => /^inline/.test(w ?? ''))) oneByOne.add(f.id);
    return [...answers].filter(([w, list]) => w || list.length >= min).map(([waived, list]) => ({
      ...f, line: list[0].i + 1, match: shown(say(list)), waived, ...(list.length > 1 && { places: list.map((a) => ({ line: a.i + 1, ...(a.m && { match: shown(a.m) }) })) }),
    }));
  }));
  if (opt.waivers) {
    const unused = [];
    for (const [file, { raw }] of sources) raw.split('\n').forEach((l, i) => {
      const at = `${relative(process.cwd(), file) || file}:${i + 1}`;
      for (const rule of l.match(SLOP_OK)?.[1].split(/\s*,\s*/) ?? []) if (!spent.has(`${at} ${rule}`)) unused.push(`${at}  ${rule}`);
    });
    // a ledger line may name a rule that only a reviewer checks: say nothing about those
    const known = [...LINE_RULES, ...FILE_RULES].map((r) => r.id).concat(Object.keys(PLAIN_HINT), Object.keys(FLAT_HINT), Object.keys(DRIFT_HINT), Object.keys(CASCADE_HINT), 'mixed-icon-sets', 'cream-terracotta', 'icon-reflex');
    for (const w of waivers) if (!spent.has(w) && known.some((id) => idMatches(id, w.id)) && !(w.id === 'font-reflex' && w.value && [...fonts].some((x) => x.includes(w.value)))) unused.push(`${designPath}  ${w.id}${w.value ? `: ${w.value}` : ''}`);
    if (opt.json) console.log(JSON.stringify({ files: sources.size, unused }, null, 2));
    else console.log(unused.length ? `Exceptions that match nothing in ${sources.size} files:\n${unused.map((u) => `  ${u}`).join('\n')}` : `Every exception still matches something (${sources.size} files).`);
    return 0;
  }
  for (const f of findings) { delete f.lines; delete f.code; delete f.idx; delete f.idiom; delete f.group; }

  const live = findings.filter((f) => !f.waived);
  const floor = live.filter((f) => f.tier === 'floor').length;
  const hard = live.filter((f) => f.tier === 'hard').length;
  const soft = live.filter((f) => f.tier === 'soft').length;
  const calibrating = live.filter((f) => f.tier === 'cal').length;
  const stacked = [];
  const byFile = new Map();
  for (const f of live.filter((x) => x.tier === 'soft')) { const s = byFile.get(f.file) || new Set(); s.add(f.id); byFile.set(f.file, s); }
  for (const [file, ids] of byFile) if (ids.size >= stackLimit) stacked.push({ file, ids: [...ids] });

  if (opt.github) {
    const esc = (v) => String(v).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A'), prop = (v) => esc(v).replace(/:/g, '%3A').replace(/,/g, '%2C');
    for (const f of live) if (f.tier !== 'cal') for (const at of f.places ?? [{ line: f.line, match: f.match }]) console.log(`::${f.tier === 'soft' ? 'warning' : 'error'} file=${prop(f.file.split(sep).join('/'))},line=${at.line},title=${prop(f.id)}::${esc(`${at.match ?? f.match}. ${f.hint}`)}`);
    console.log(`design-engine slop-scan · ${sources.size} files · Floor ${floor} · Hard ${hard} · Soft ${soft} · Calibrating ${calibrating} (not counted) · Waived ${findings.length - live.length}`);
  } else if (opt.json) {
    console.log(JSON.stringify({ design: designPath, level, icons, borders, range, rangeFrom, stackLimit, files: sources.size, floor, hard, soft, calibrating, waived: findings.length - live.length, stacked, findings }, null, 2));
  } else {
    console.log(`design-engine slop-scan · ${sources.size} files${designPath ? ` · ledger: ${designPath}` : ' · no DESIGN.md found'} · density: ${level} · icons: ${icons} · borders: ${borders}${opt.measures ? ' · measures' : ''}${opt.platform !== 'web' ? ` · platform: ${opt.platform}` : ''}`);
    const order = (f) => ({ floor: 0, hard: 1, soft: 2, cal: 3 })[f.tier];
    for (const f of [...findings].sort((a, b) => order(a) - order(b) || a.file.localeCompare(b.file) || a.line - b.line)) {
      const tag = f.waived ? 'ok' : f.tier.toUpperCase();
      const id = f.value && f.id !== 'buzzword' ? `${f.id}[${f.value}]` : f.id;
      console.log(`${tag.padEnd(5)}  ${id.padEnd(28)} ${f.file}:${f.line}  ${String(f.match).slice(0, 70)}${f.waived ? `  (waived: ${f.waived})` : ''}`);
      const more = (f.waived ? [] : f.places ?? []).slice(1), room = more.length > MAX_PLACES ? MAX_PLACES - 1 : MAX_PLACES;
      for (const p of more.slice(0, room)) console.log(`${' '.repeat(36)}${f.file}:${p.line}${p.match ? `  ${p.match.slice(0, 70)}` : ''}`);
      if (more.length > room) console.log(`${' '.repeat(36)}and ${more.length - room} more`);
    }
    const seen = new Set();
    const hints = live.filter((f) => !seen.has(f.id) && seen.add(f.id));
    if (hints.length) { console.log('\nFix hints'); for (const f of hints) console.log(`  ${f.id}: ${f.hint}${oneByOne.has(f.id) ? ' A `slop-ok` comment covers one line; for the whole project, write it under "Deliberate exceptions" in DESIGN.md.' : ''}`); }
    if (stacked.length) { console.log(`\nStacked (${stackLimit}+ different soft tells in one file)`); for (const s of stacked) console.log(`  ${s.file}: ${s.ids.join(', ')}`); }
    console.log(`\nFloor ${floor} · Hard ${hard} · Soft ${soft} · Calibrating ${calibrating} (not counted) · Waived ${findings.length - live.length}${stacked.length ? ` · Stacked files ${stacked.length}` : ''}`);
    console.log('A clean scan is not a verdict: look at the rendered screen and take the second look (checks/quick-check.md).');
  }
  return floor > 0 || hard > 0 || soft > opt.maxSoft ? 1 : 0;
}

// scripts/project.mjs and scripts/hook.mjs borrow these; importing them must not start a scan
export { walk, leftOut, readTokens, usesToken, readText, codeOf, tagsIn, closing, iconSetsIn, TEST_FILE };
if (!['project.mjs', 'hook.mjs'].includes(basename(process.argv[1] ?? ''))) process.exitCode = main();
