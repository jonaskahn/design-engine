#!/usr/bin/env node
// design-engine · slop-scan
// Deterministic scan for unchosen AI-default tells and checkable UX rules in UI source.
// Node >= 18, no dependencies. It catches what a regex can catch. It never proves a page is
// good: the visual pass and the review agents in quality/gate.md still run.
//
// Usage:
//   node slop-scan.mjs [paths...] [--design <DESIGN.md>] [--json] [--max-soft <n>] [--rules] [--tables]
//                      [--density compact|regular|comfortable] [--measures <measures.json>]
//                      [--range safe|distinct|bold] [--screen <docs/designs/screens/x.md>]
//                      [--baseline <before.json>] [--platform web|ios|android]
//                      [--fig-json <tree.json>] [--fig-dump]
//
// Tiers: floor (core/rules.md → Floors, never lifted) · hard · soft · cal (calibrating: reported,
// never counted toward soft, the stack, or --max-soft).
// Waivers (a waived finding is reported, not counted):
//   - inline: a comment containing `slop-ok: <rule-id>[, <rule-id>]` on the same or previous line
//     (a family prefix works too: `one-sided` covers every one-sided rule)
//   - DESIGN.md: items under "Deliberate exceptions" in `## Anti-slop ledger`, written as
//       - `<rule-id>`: <value> — <reason> · <source> · <date>
//     A Hard finding is waived only when <source> is `user` or `locked` (core/rules.md → Precedence).
//     (`: <value>` is optional and narrows the waiver, e.g. `font-reflex`: Inter)
//   - fonts named in DESIGN.md front matter (`fontFamily:`) are recorded choices, never flagged
//   - project switches come only from the DESIGN.md front matter `settings:` block:
//       icon-set: <name>       a recorded choice (no `icon-reflex`); `platform` = one native set per target
//                              (no `mixed-icon-sets` across targets, craft/icons.md → Per target)
//       icons: none|essential|balanced|rich   placement density (default balanced)
//       borders: structural|strict             strict flags authored row dividers
//       range: safe|distinct|bold              bold raises the soft stack threshold from 3 to 4
//       text-direction: ltr + rtl              rtl turns on `rtl-physical`
//       density: compact|regular|comfortable   picks the COMFORT row below (default regular)
//       breakpoints: [640, 1024, 1280]         the project's widths in px; turns on `off-scale-breakpoint`
//       look: native|reference|custom|mixed     idiom rules (`idiom-leakage`, `fake-glass-native`,
//       look-scope: [controls, chrome]          `platform-icon-leak`) are reported, not counted, under a custom
//                                              look or a mixed look whose custom layers they touch
//                                              (quality/review/native.md → Layers)
//     Range precedence: --range > `range:` in the --screen file's front matter > settings > distinct.
//     --density overrides density for one run. --measures reads rendered values (quality/verify.md).
//     --baseline reads the regions measured before the edit and compares them with the --measures regions
//     (◐ `layout-drift`, quality/verify.md → Layout drift).
//     --platform names the platform an HTML preview stands for (default web): it sets the TARGET row for
//     ◐ `rendered-target` (an element's own [data-platform] in the measures wins) and turns on Hard `platform-icon-leak`.
//   - floor rules ignore the ledger: a floor can't be chosen. An inline `slop-ok: <id> — <reason>`
//     with a reason records a detector false positive; without a reason it waives nothing.
//
// Cascade (core/build.md → Screen is the truth): one project-wide pass pairs each reset or global rule (a bare
//   element or `*` subject) with the component rules it can land on, from the markup when there is markup, and
//   decides the winner by !important, specificity and order in one file. A reset that takes a box's padding under
//   its floor is Hard `cascade-floor`; other lost values are ◐ `cascade-override`; inline style="" over a
//   component rule is ◐ `inline-override`. Rendered `layer` items in --measures add ◐ `layer-contrast`.
//   This is the fast static pre-check; scripts/probe/ reads the winners from the rendered page.
//
// OpenPencil mockups (library/openpencil.md → Check): a `.fig` named as a path (never found by walking a folder) is
//   read through the OpenPencil CLI (`openpencil eval`, binary from OPENPENCIL_BIN); --fig-json reads a dump saved over
//   MCP instead (--fig-dump prints the script to run there). Copy and style rules run on the node tree: text content,
//   fonts, fills, strokes, effects, padding and gaps. Findings name the layer path and node ID. Rules that need code
//   (markup, ARIA, input types, hover, cascade, breakpoints) are listed as checked at build, never as passed.
//   The tree is measured too (the measure-fig.mjs items), so comfort, target, overflow and group rules run with no
//   --measures; --measures items for a .fig scanned in the same run are skipped.
//   OpenPencil's own lint (`openpencil lint --json`) joins as `op-lint-<rule>`: error Soft, warning and info ◐.
//   It needs the CLI: a --fig-json dump is scanned without it, and the report says lint did not run.
//
// Exit code: 1 when an unwaived floor or hard finding exists, or soft findings exceed --max-soft. 3 when a `.fig`
// could not be read (no CLI and no --fig-json): Not checked, never a pass.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative, resolve } from 'node:path';
import { DUMP, loadFig, lintFig, nodes, pathOf, topFrame, figMeasures } from './fig-tree.mjs';

const WEB = new Set(['.css', '.scss', '.sass', '.less', '.html', '.htm', '.jsx', '.tsx', '.js', '.mjs', '.ts', '.vue', '.svelte', '.astro', '.mdx']);
const NATIVE = new Set(['.swift', '.kt', '.kts', '.xaml', '.axaml', '.qml', '.ui', '.blp', '.dart', '.rs', '.cs', '.vala', '.py', '.go', '.cpp', '.h', '.hpp', '.xml', '.strings', '.json']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'out', '.next', '.nuxt', '.svelte-kit', '.output', 'coverage', 'vendor', 'Pods', '.build', 'DerivedData', 'target', '.gradle', 'bin', 'obj', 'venv', '.venv', '__pycache__', '.turbo', '.cache']);
const MAX_BYTES = 1024 * 1024;

// ---------- helpers ----------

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

// ---------- comfort (the ONLY place comfort numbers live; craft/comfort.md holds principles, no numbers) ----------
// Starting values, tuned by the evals. pad = [vertical, horizontal] floors per component kind, in px.
// icon = the visual inset of an icon-only control (box edge to glyph edge), read only by scripts/probe/ (rendered).
// body = size floor for running text; min = size floor for any text; leading = line-height ratio floor for
// running text; group = how much larger the space between groups must be than the space inside one.
const COMFORT = {
  compact:     { body: 13, min: 11, leading: 1.35, group: 1.25, pad: { card: [12, 12], control: [4, 8],  cell: [6, 8],   chip: [2, 6],  icon: [4, 4] } },
  regular:     { body: 14, min: 12, leading: 1.45, group: 1.5,  pad: { card: [16, 16], control: [6, 12], cell: [8, 12],  chip: [2, 8],  icon: [6, 6] } },
  comfortable: { body: 15, min: 12, leading: 1.5,  group: 1.5,  pad: { card: [24, 24], control: [10, 16], cell: [12, 16], chip: [4, 10], icon: [8, 8] } },
};
const LEVELS = Object.keys(COMFORT);
// TARGET: minimum hit area per platform (UX-F1): CSS px on the web, pt on Apple, dp on Android. Standards, not taste.
// coarse: CSS px for a web page under a coarse pointer (a touch device), read by scripts/probe/invariants/target.mjs.
const TARGET = { web: 24, coarse: 44, ios: 44, android: 48 };
const PLATFORMS = Object.keys(TARGET).filter((k) => k !== 'coarse');
// blockWords / blockLines: the longest block of running text before a break (UX-S3, ◐ wall-of-text).
// maxCh: characters per line on the web and by default; maxChBy: a platform that sets its own (KDE: platforms/kde.md).
const MEASURE = { minCh: 40, maxCh: 80, maxPx: 800, blockWords: 90, blockLines: 5, maxChBy: { kde: 85 } };

// ---------- other taste numbers (prose cites these by name; print them with --tables) ----------
// MOTION: durations in ms, travel in px. timing = [min, max] per surface; exitFaster = share shorter than the entry.
// web: the default duration steps of the web look (apps/web/motion.md names them --motion-duration-<step>); hover is
// the range for color, background or elevation on hover. A web page under a fine pointer keeps to timing.desktop;
// xl (400) is for full-screen spatial motion only, inside fullScreen.
const MOTION = {
  timing: { phone: [100, 400], desktop: [80, 300] }, fullScreen: 500, exitFaster: [0.2, 0.3],
  web: { xs: 100, sm: 150, md: 200, lg: 300, xl: 400, hover: [100, 150] },
  travel: [4, 16], peerFade: 150, popoverScale: 0.96, press: 100,
  follow: 50, stagger: { items: 5, gap: 30, total: 200 },
};
// ICONS: stroke in px at a 20 px icon, the text weights it matches, and the size ramp [icon px, text px range].
const ICONS = { stroke: { at20: 1.5, weights: [400, 500], heavy: 2 }, ramp: [[16, [13, 14]], [20, [15, 16]], [24, [18, 20]]] };
// SCRIPT: per-market reading values for CJK body text. TEXT: localized-string expansion over English.
const SCRIPT = { 'ja-jp': { leading: [1.7, 1.8], body: 16 }, 'zh-cn': { leading: [1.6, 1.8] }, 'ko-kr': { leading: [1.5, 1.7] } };
const TEXT = { expansion: 0.35 };
// DRIFT: how far a region outside the change may move or resize, in px, before ◐ layout-drift reports it.
// bp: how far a media-query width may sit from a project breakpoint (767px beside 768px is the same step).
const DRIFT = { px: 2, bp: 1 };
// CONSIST: when a part differs from the others of its role, size and platform in the rendered probe
// (scripts/probe/invariants/consistency.mjs): more than px AND more than share of the group's median; groups under min are skipped.
const CONSIST = { px: 4, share: 0.25, min: 3 };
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
  ['Google Sans Flex', /google[ _+-]?sans[ _+-]?flex/i],
];

// width in px of a border value or utility suffix; null when unknown (treated as 1px)
function borderWidth(v) {
  const m = String(v).match(/(\d*\.?\d+)\s*(px|rem|em)?/);
  if (!m) return /\b(thick|medium)\b/.test(v) ? 3 : null;
  const n = parseFloat(m[1]);
  return m[2] === 'rem' || m[2] === 'em' ? n * 16 : n;
}

// returns [{ match, width }] for every single- or two-side border on the line
function oneSidedBorders(line, ext) {
  const hits = [];
  if (WEB.has(ext) || ext === '.ui' || ext === '.qml') {
    // CSS / SCSS / GTK CSS / inline style attributes
    for (const m of line.matchAll(/\bborder-(?:left|right|top|bottom|inline|block|inline-start|inline-end|block-start|block-end)(-(?:width|style|color))?\s*:\s*([^;}{"]+)/gi)) {
      if (NEUTRAL_VALUE.test(m[2])) continue;
      hits.push({ match: m[0].trim(), width: m[1] && m[1] !== '-width' ? null : borderWidth(m[2]) });
    }
    // JS style objects
    for (const m of line.matchAll(/\bborder(?:Left|Right|Top|Bottom|InlineStart|InlineEnd|BlockStart|BlockEnd|Inline|Block)(Width|Style|Color)?\s*:\s*([^,}\n]+)/g)) {
      if (NEUTRAL_VALUE.test(m[2])) continue;
      hits.push({ match: m[0].trim(), width: m[1] && m[1] !== 'Width' ? null : borderWidth(m[2]) });
    }
    // Tailwind single-side and two-side border utilities, and divide-*
    for (const m of line.matchAll(/(?<![\w-])((?:[\w-]+:)*(?:border|divide)-(?:l|r|t|b|s|e|x|y)(?:-(\[[^\]\s]+\]|[\w./%-]+))?)(?![\w-])/g)) {
      const cls = m[1], suffix = m[2] || '';
      if (/-(?:0|transparent|none|reverse)$/.test(cls) || /^\[?0(?:px)?\]?$/.test(suffix)) continue;
      const w = /^\d+$/.test(suffix) ? Number(suffix) : /^\[/.test(suffix) ? borderWidth(suffix) : 1;
      hits.push({ match: cls, width: w });
    }
    // single-side inset shadows used as stripes or underlines
    for (const m of line.matchAll(/(?:box-shadow|boxShadow)\s*:\s*[^;]*?\binset\s+(-?[\d.]+)(?:px|rem|em)?\s+(-?[\d.]+)(?:px|rem|em)?(?:\s+([\d.]+)(?:px|rem|em)?)?/gi)) {
      const x = parseFloat(m[1]), y = parseFloat(m[2]), blur = m[3] ? parseFloat(m[3]) : 0;
      if (blur === 0 && (x === 0) !== (y === 0)) hits.push({ match: m[0].trim(), width: Math.abs(x || y) });
    }
    for (const m of line.matchAll(/shadow-\[inset_(-?[\d.]+)(?:px)?_(-?[\d.]+)(?:px)?_([\d.]+)/g)) {
      const x = parseFloat(m[1]), y = parseFloat(m[2]), blur = parseFloat(m[3]);
      if (blur === 0 && (x === 0) !== (y === 0)) hits.push({ match: m[0], width: Math.abs(x || y) });
    }
  }
  if (ext === '.xaml' || ext === '.axaml') {
    for (const m of line.matchAll(/BorderThickness\s*=\s*"\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*"/g)) {
      const v = m.slice(1, 5).map(Number);
      if (v.some((n) => n === 0) && v.some((n) => n > 0)) hits.push({ match: m[0], width: Math.max(...v) });
    }
  }
  return hits;
}

// Unless Borders is strict, a row separator in a table, list, or menu is structure (craft/anti-slop.md → Hard tells).
const STRUCT_TAG = /<(?:tr|td|th|li|thead|tbody|tfoot|table|dt|dd)\b|\brole=["'{]*(?:row|cell|listitem|menuitem|option|treeitem|gridcell|columnheader)/i;
const STRUCT_LIST = /<(?:ul|ol|table|tbody|menu|dl)\b|\brole=["'{]*(?:list|table|grid|listbox|menu|tree)/i;
const STRUCT_SEL = /(?:^|[\s,>+~.#-])(?:tr|td|th|li|thead|tbody|tfoot|table|dt|dd|row|cell|list|list-item|menu-item|table-row|table-cell|item)(?=$|[\s,:.[>+~_-])|\[role=["']?(?:row|cell|listitem|menuitem|option)/i;
function structuralContext(line, at) {
  if (STRUCT_TAG.test(line)) return true;
  if (/\bdivide-[xy]\b/.test(line) && STRUCT_LIST.test(line)) return true;
  if (!at) return false;
  // CSS: look back for the selector that opens the block this declaration sits in
  for (let j = at.i; j >= Math.max(0, at.i - 12); j--) {
    const l = at.lines[j];
    if (j < at.i && /[}]/.test(l)) break;
    const m = l.match(/^\s*([^{};]+)\{/);
    if (m && !/^\s*@/.test(m[1])) return STRUCT_SEL.test(m[1]);
  }
  return false;
}

const LINE_RULES = [
  {
    id: 'one-sided-accent', tier: 'hard', scope: 'all',
    hint: 'A stripe on one side (>1px, or an inset single-side shadow). Use a full border, a tinted surface, a leading icon, or type weight.',
    test: (line, ext) => oneSidedBorders(line, ext).filter((h) => h.width !== null && h.width > 1).map(({ match }) => ({ match })),
  },
  {
    id: 'one-sided-divider', tier: 'hard', scope: 'all',
    hint: 'A one-sided rule. Separate with spacing, tonal rows, a full-border container, or the platform list component. Custom row separators are allowed only with structural borders.',
    test: (line, ext, at) => {
      const hits = oneSidedBorders(line, ext).filter((h) => h.width === null || h.width <= 1);
      if (!hits.length) return [];
      const structural = at.borders !== 'strict' && structuralContext(line, at);
      return hits.filter((h) => !structural || !/(?:border|divide)-?(?:b|t|y|bottom|top|block)|border-(?:bottom|top)|border(?:Bottom|Top)/.test(h.match)).map(({ match }) => ({ match }));
    },
  },
  {
    id: 'emoji-icon', tier: 'hard', scope: 'all',
    hint: 'Use the platform icon set (SF Symbols, Material Symbols, Fluent, Adwaita, Breeze) or the project set. Real user content (chat messages, reactions) gets `slop-ok: emoji-icon`.',
    test: (line) => [...line.matchAll(/\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F/gu)].map((m) => ({ match: m[0] })),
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
    test: (line) => {
      const out = [];
      for (const m of line.matchAll(/(?<![\w-])(?:[\w-]+:)*(?:from|via|to)-(?:purple|violet|indigo|fuchsia)-\d{2,3}\b/g)) out.push({ match: m[0] });
      for (const m of line.matchAll(/(?:linear|radial|conic)-gradient\(([^;]*)/gi)) {
        const body = m[1];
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
      // a stack that starts with a platform system face only lists the reflex name as a fallback (platforms/<platform>.md)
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
    hint: 'Say what the product does for whom, in the user\'s words (craft/copy.md).',
    test: (line) => BUZZ.filter(([, re]) => re.test(line)).map(([word]) => ({ match: word, value: word })),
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
    test: (line) => { const m = line.match(/[>"'`]\s*(Get [Ss]tarted|Learn [Mm]ore|Start [Nn]ow)\s*[<"'`]/); return m ? [{ match: m[1] }] : []; },
  },  {
    id: 'fake-urgency', tier: 'floor', scope: 'all',
    hint: 'False persuasion (UX-F3). A deadline, stock count, or activity claim must come from real data with its source recorded; otherwise remove it.',
    test: (line) => {
      const pats = [
        /\bonly\s+\d+\s+(?:left|remaining|in stock)\b/i,
        /\b\d+\s+(?:people|others|users|shoppers|customers)\s+(?:are\s+)?(?:viewing|looking at|watching|have this in their cart)\b/i,
        /\b\d+\s+(?:people|others)\s+(?:bought|booked|purchased)\s+(?:this\s+)?(?:in the last|today)\b/i,
        /\b(?:offer|sale|deal|price)\s+ends\s+in\b/i,
        /\b(?:deadline|endsAt|endTime|expiresAt|expiry|countdown|timerEnd)\w*\s*[:=]\s*(?:new Date\(\s*)?Date\.now\(\)\s*\+/i,
      ];
      const out = [];
      for (const p of pats) { const m = line.match(p); if (m) out.push({ match: m[0] }); }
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
    id: 'one-sided-native', tier: 'hard', scope: 'native',
    hint: 'A hand-drawn one-sided rule or stripe in native code. Use the platform list or separator component, a tonal surface, or a full border.',
    test: (line, ext) => {
      if (ext !== '.dart') return [];
      const m = line.match(/\bBorder(?:Directional)?\(\s*(?:top|bottom|left|right|start|end)\s*:\s*BorderSide/);
      return m ? [{ match: m[0] }] : [];
    },
  },
  {
    id: 'idiom-leakage', tier: 'hard', scope: 'native', idiom: ['controls', 'navigation', 'chrome'],
    hint: 'A control from another platform. GNOME apps have no menubar: use a primary menu in the header bar (platforms/gnome.md).',
    test: (line, ext) => {
      if (!['.ui', '.blp', '.vala'].includes(ext)) return [];
      const m = line.match(/\b(?:GtkPopoverMenuBar|Gtk\.PopoverMenuBar|PopoverMenuBar|GtkMenuBar|Gtk\.MenuBar)\b/);
      return m ? [{ match: m[0] }] : [];
    },
  },
  {
    id: 'vague-link', tier: 'soft', scope: 'all',
    hint: 'Link text that means nothing out of context. Name the destination: "Read the refund policy" (craft/copy.md).',
    test: (line) => {
      if (!/<a\b|<Link\b|<NavLink\b|href=|HyperlinkButton|<Hyperlink\b/.test(line)) return [];
      const m = line.match(/>\s*(click here|here|read more|more info|this link)\s*</i);
      return m ? [{ match: m[1] }] : [];
    },
  },
  {
    id: 'generic-error', tier: 'hard', scope: 'all',
    hint: 'An error with no next step (UX-H5). Say what happened and how to fix it, next to the cause.',
    test: (line) => {
      const m = line.match(/[>"'`]\s*(An error (?:has )?occurred[.!]?|Something went wrong[.!]?|Invalid input[.!]?|Invalid value[.!]?|Oops[,!.]?[^<"'`]{0,30})\s*[<"'`]/i);
      return m ? [{ match: m[1] }] : [];
    },
  },
  {
    id: 'div-button', tier: 'hard', scope: 'web',
    hint: 'A click handler on a non-interactive element (UX-H3). Use <button> or <a>, which bring focus, keyboard, and a signifier.',
    test: (line) => {
      const m = line.match(/<(div|span|li|img|p|td|tr)\b(?![^>]*\brole=)[^>]*\s(?:onClick|@click|on:click|v-on:click|\(click\))=/);
      return m ? [{ match: `<${m[1]} … click handler>` }] : [];
    },
  },
  {
    id: 'keystroke-validation', tier: 'soft', scope: 'web',
    hint: 'Validation on every keystroke (UX-S9). Validate high-error fields on blur, the rest on submit (craft/forms.md).',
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

const lineAt = (text, idx) => text.slice(0, idx).split('\n').length - 1;
// lines from i up to n lines, stopping before the next line that opens the same construct
const windowAt = (lines, i, n, opener) => { const out = [lines[i]]; for (let j = i + 1; j < Math.min(lines.length, i + n); j++) { if (opener.test(lines[j])) break; out.push(lines[j]); } return out.join('\n'); };

// [{ selector, body, line }] from stylesheets and <style> blocks; never from JS/TS (braces everywhere)
function cssBlocks(text, ext) {
  const chunks = [];
  if (STYLE_EXT.has(ext)) chunks.push({ src: text, offset: 0 });
  else if (STYLE_IN_MARKUP.has(ext)) for (const m of text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) chunks.push({ src: m[1], offset: m.index + m[0].indexOf(m[1]) });
  const out = [];
  for (const { src, offset } of chunks) {
    for (const m of src.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const selector = m[1].replace(/\/\*[\s\S]*?\*\//g, '').trim();
      if (!selector || selector.startsWith('@')) continue;
      out.push({ selector, body: m[2], line: lineAt(text, offset + m.index + m[0].indexOf(m[1].trim())) });
    }
  }
  return out;
}

const decls = (body) => body.split(';').map((d) => d.trim()).filter(Boolean).map((d) => { const i = d.indexOf(':'); return i < 0 ? null : { prop: d.slice(0, i).trim().toLowerCase(), value: d.slice(i + 1).trim() }; }).filter(Boolean);

const toPx = (n, unit) => (unit === 'rem' || unit === 'em' ? n * 16 : n);

// ---------- cascade (project-level: core/build.md → Screen is the truth → Cascade) ----------
// A reset or global rule (its subject is a bare element or `*`, e.g. `.app button`, `button`, `*`) that beats a
// component rule (its subject carries a class) takes the component's value away. Specificity first, then
// `!important`, then source order; across two files the order is unknown and the pair is skipped. Inline
// `style=""` beats every stylesheet rule without `!important`. This reads the source: the rendered check in
// scripts/probe/ (invariants/cascade.mjs) reads the winning rule from the page itself.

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
  for (const m of text.matchAll(/<(\/?)([a-z][\w-]*)\b((?:[^<>"']|"[^"]*"|'[^']*')*?)(\/?)>/gi)) {
    const [, close, rawTag, attrs, self] = m;
    const tag = rawTag.toLowerCase();
    if (close) { const k = open.map((o) => o.tag).lastIndexOf(tag); if (k >= 0) open.length = k; continue; }
    const cls = attrs.match(/\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*["'`]([^"'`]*)["'`]\s*\})/);
    const sty = attrs.match(/\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/);
    const classes = cls ? (cls[1] ?? cls[2] ?? cls[3] ?? '').split(/\s+/).filter(Boolean) : [];
    if (tag !== 'style' && tag !== 'script') out.push({ file: rel, line: lineAt(text, m.index), tag, classes, up: open.flatMap((o) => o.classes), style: sty ? decls(sty[1] ?? sty[2]) : [] });
    if (!self && !VOID_TAG.test(tag)) open.push({ tag, classes });
  }
  return out;
}

// sheets: [{ file, order, selector, body, line, lines }], elements: markupElements(), ctx: { level }
function cascadeFindings(sheets, elements, ctx) {
  const lv = COMFORT[ctx.level];
  const haveMarkup = elements.length > 0;
  const rules = [];
  for (const b of sheets) {
    if (/@/.test(b.selector)) continue;
    const ds = decls(b.body);
    for (const sel of splitTop(b.selector, /,/)) rules.push({ ...b, sel, spec: specificity(sel), sub: subjectOf(sel), ds, pads: padSides(ds) });
  }
  const globals = rules.filter((r) => isGlobal(r.sub));
  const comps = rules.filter((r) => r.sub.classes.length && !r.sub.ids.length);
  // can a global rule's subject land on an element that carries the component's classes? With markup, an element
  // must exist with the global's tag, the component's classes, and both rules' ancestor classes around it.
  const meets = (g, c) => {
    const gt = g.sub.tag;
    if (c.sub.tag && gt !== '*' && c.sub.tag !== gt) return false;
    if (haveMarkup) {
      return elements.some((e) => (gt === '*' || e.tag === gt) && c.sub.classes.every((k) => e.classes.includes(k))
        && [...g.sub.ancestors, ...c.sub.ancestors].every((a) => e.up.includes(a)));
    }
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
    const box = DRAWS_BOX(comps.filter((x) => x.sub.classes.some((k) => c.sub.classes.includes(k))).flatMap((x) => x.ds)) ;
    for (const g of globals) {
      if (!meets(g, c)) continue;
      // padding: sides the component sets at or above the floor, taken under it by the global rule
      if (box) {
        const lost = [];
        for (const [k, cv] of Object.entries(c.pads)) {
          const gv = g.pads[k];
          if (!gv) continue;
          const vertical = k === '0' || k === '2';
          const floor = lv.pad[kind][vertical ? 0 : 1];
          if (cv.px < floor || gv.px >= floor) continue;
          if (vertical && c.ds.some((d) => /^(?:height|min-height|block-size)$/.test(d.prop))) continue;
          if (beats(g, gv.important, c, cv.important)) lost.push(`${SIDE_NAME[k]} ${gv.px}px (wants ${cv.px}px)`);
        }
        if (lost.length) {
          const key = `${c.file}:${c.line}:${c.sel}:pad`;
          if (!seen.has(key)) { seen.add(key); out.push({ tier: 'hard', id: 'cascade-floor', rule: c, match: `${g.sel.slice(0, 24)} (${g.spec.join(',')}) beats ${c.sel.slice(0, 24)} (${c.spec.join(',')}): ${lost.join(', ')} · floor ${lv.pad[kind][0]}px top/bottom, ${lv.pad[kind][1]}px sides at ${ctx.level}`, at: g }); }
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
    const mine = comps.filter((r) => r.sub.classes.every((k) => e.classes.includes(k)) && (!r.sub.tag || r.sub.tag === e.tag));
    const ePads = padSides(e.style);
    const kind = CHIP_NAME.test(e.classes.join(' ')) ? 'chip' : 'control';
    const box = DRAWS_BOX([...mine.flatMap((r) => r.ds), ...e.style]);
    for (const [k, iv] of Object.entries(ePads)) {
      const vertical = k === '0' || k === '2';
      const floor = lv.pad[kind][vertical ? 0 : 1];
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

// WCAG relative luminance contrast of two colours (hex or rgb()); null when either can't be read
function rgbOf(v) {
  if (typeof v !== 'string') return null;
  let m = v.trim().match(/^#([0-9a-f]{3,8})$/i);
  if (m) { let h = m[1]; if (h.length <= 4) h = h.slice(0, 3).split('').map((c) => c + c).join(''); h = h.slice(0, 6); if (h.length !== 6) return null; return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
  m = v.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  return m ? [+m[1], +m[2], +m[3]] : null;
}
function contrastOf(a, b) {
  const lum = (c) => { const [r, g, bl] = c.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * bl; };
  const x = rgbOf(a), y = rgbOf(b);
  if (!x || !y) return null;
  const [hi, lo] = [lum(x), lum(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
}


// every <input>, <textarea>, <select> tag, joined across lines: [{ tag, name, attrs, line }]
function formTags(lines) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    for (const m of lines[i].matchAll(/<(input|textarea|select)\b/gi)) {
      let buf = lines[i].slice(m.index), j = i;
      while (!/\/?>/.test(buf) && j < i + 12 && j < lines.length - 1) buf += ' ' + lines[++j];
      const end = buf.search(/\/?>/);
      out.push({ tag: m[1].toLowerCase(), attrs: end >= 0 ? buf.slice(0, end) : buf, line: i });
    }
  }
  return out;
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
    for (const m of text.matchAll(/<(\/?)([a-zA-Z][\w.-]*)\b((?:[^<>{]|\{[^{}]*\})*)>/g)) {
      const [, closing, tag, attrs] = m;
      if (closing) {
        const start = parents.findLastIndex((p) => p.tag === tag);
        if (start >= 0) parents.length = start;
        continue;
      }
      if (/^input$/i.test(tag) && (/\b(?:type|role)\s*=\s*[{"'`]*(?:search|searchbox)\b/i.test(attrs) || /^search\b/i.test(attr(attrs, 'aria-label') || attr(attrs, 'placeholder') || ''))) {
        const before = text.slice(Math.max(0, m.index - 300), m.index);
        const after = text.slice(m.index + m[0].length, m.index + m[0].length + 300);
        const adjacent = /(?:<\/(?:svg|i|ion-icon)>|<(?:[A-Z][\w.]*|img)\b[^>]*\/>)\s*$/.test(before) || /^\s*<(?:svg\b|i\b|img\b|ion-icon\b|[A-Z][\w.]*\b[^>]*\/>)/.test(after);
        if (!adjacent && !glyph.test(attrs)) out.push({ line: lineAt(text, m.index), match: 'search input' });
      }
      if (/^(?:button|a)$/i.test(tag) && !/\/\s*$/.test(attrs)) {
        const inner = text.slice(m.index + m[0].length, m.index + m[0].length + 800).match(/^([\s\S]*?)<\/(?:button|a)>/i)?.[1];
        if (inner && !glyph.test(attrs + '>' + inner)) {
          const label = inner.replace(/<[^>]*>/g, '').trim();
          if (/[\p{L}\p{N}]/u.test(label) && (tag !== 'a' || /^back\b/i.test(label))) check(m.index, label, parents.map(p => p.name).join(' '));
        }
      }
      if (!/\/\s*$/.test(attrs) && !/^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i.test(tag)) {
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

const FILE_RULES = [
  {
    id: 'rounded-shadow-everywhere', tier: 'soft', scope: 'web',
    hint: 'rounded-2xl + shadow-lg on everything. Use the shape scale; separate surfaces by tone or a full hairline.',
    test: (lines) => {
      const at = lines.map((l, i) => (/rounded-(?:2xl|3xl)/.test(l) && /shadow-(?:lg|xl|2xl)/.test(l) ? i : -1)).filter((i) => i >= 0);
      return at.length >= 3 ? [{ line: at[0], match: `${at.length} elements` }] : [];
    },
  },
  {
    id: 'eyebrow-everywhere', tier: 'soft', scope: 'web',
    hint: 'Tracked all-caps eyebrow over every section. Keep one where it labels something real.',
    test: (lines) => {
      const at = lines.map((l, i) => ((/\buppercase\b/.test(l) && /tracking-(?:wide|wider|widest|\[)/.test(l)) || /text-transform\s*:\s*uppercase/i.test(l) ? i : -1)).filter((i) => i >= 0);
      return at.length >= 4 ? [{ line: at[0], match: `${at.length} eyebrows` }] : [];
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
      for (const [v, at] of tally) if (at.length >= 4) return [{ line: at[0], match: `py-${v} × ${at.length}` }];
      return [];
    },
  },
  {
    id: 'fade-up-everywhere', tier: 'soft', scope: 'web',
    hint: 'The same reveal on every section. At most one orchestrated moment per product; Bold adds one motion signature (craft/motion.md).',
    test: (lines) => {
      const re = /initial=\{\{\s*opacity:\s*0\s*,\s*y:\s*\d+|data-aos=["']fade-up|animate-fade-(?:up|in-up)|fadeInUp|\bfade-up\b/;
      const at = lines.map((l, i) => (re.test(l) ? i : -1)).filter((i) => i >= 0);
      return at.length >= 3 ? [{ line: at[0], match: `${at.length} reveals` }] : [];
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
    hint: 'Check the component icon slot: search, dialog close and navigation back at essential+, toolbar buttons at balanced+. Keep the text label where required (craft/icons.md → Plan).',
    test: missingIcons,
  },
  {
    id: 'icon-no-name', tier: 'floor', scope: 'all',
    hint: 'An icon-only control with no accessible name (UX-F4). Add aria-label or visually hidden text (web), contentDescription (Compose), tooltip or semanticLabel (Flutter), plus a tooltip on pointer platforms. See craft/icons.md → Icon-only.',
    test: (lines, ext) => {
      const out = [];
      const text = lines.join('\n');
      if (WEB.has(ext)) {
        for (const m of text.matchAll(/<(button|a)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
          const [, tag, attrs, inner] = m;
          if (/\b(?:aria-label|aria-labelledby|title)\s*=|[:[](?:attr\.)?aria-label\]?\s*=|\{\s*\.\.\./i.test(attrs)) continue;
          if (!/<svg\b|<i\b|<[A-Z][\w.]*\b[^>]*\/>|<img\b/.test(inner)) continue;
          if (/<img\b[^>]*\balt\s*=\s*["'][^"']+["']/.test(inner)) continue;
          const rest = inner.replace(/<svg\b[\s\S]*?<\/svg>/g, ' ').replace(/<i\b[^>]*>[\s\S]*?<\/i>/g, ' ').replace(/<[^>]+>/g, ' ');
          if (/[\p{L}\p{N}{]/u.test(rest)) continue;
          out.push({ line: lineAt(text, m.index), match: `<${tag}> icon only, no accessible name` });
        }
      } else if (ext === '.kt' || ext === '.kts') {
        lines.forEach((l, i) => {
          if (!/\bIconButton\s*\(/.test(l)) return;
          const win = windowAt(lines, i, 8, /\bIconButton\s*\(/);
          if (/contentDescription\s*=\s*null/.test(win)) out.push({ line: i, match: 'IconButton with contentDescription = null' });
        });
      } else if (ext === '.dart') {
        lines.forEach((l, i) => {
          if (!/\bIconButton\s*\(/.test(l)) return;
          const win = windowAt(lines, i, 10, /\bIconButton\s*\(/);
          if (!/\btooltip\s*:|\bsemanticLabel\s*:/.test(win) && !/\bSemantics\s*\(/.test(lines.slice(Math.max(0, i - 3), i).join('\n'))) out.push({ line: i, match: 'IconButton without tooltip or semanticLabel' });
        });
      }
      return out;
    },
  },
  {
    id: 'icon-only-nav', tier: 'hard', scope: 'all',
    hint: 'Navigation without the labels its platform expects (UX-H13): tab bars, navigation bars, and mobile bottom navigation always show labels. See craft/icons.md → Icon-only.',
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
      for (const b of cssBlocks(text, ext)) for (const d of decls(b.body)) {
        if (/^(?:margin|padding|border)-(?:left|right)(?:-[\w-]+)?$|^(?:left|right)$/.test(d.prop) || (/^(?:text-align|float|clear)$/.test(d.prop) && /\b(?:left|right)\b/.test(d.value))) at.push({ i: b.line, m: `${d.prop}: ${d.value}` });
      }
      lines.forEach((l, i) => {
        if (!/\bclass(?:Name)?\s*=|@apply\b/.test(l)) return;
        const m = l.match(/(?<![\w-])(?:[\w-]+:)*(?:-?m[lr]-[\w.[\]-]+|p[lr]-[\w.[\]-]+|(?:left|right)-[\w.[\]-]+|rounded-[lr](?:-[\w-]+)?|border-[lr](?:-[\w-]+)?|text-(?:left|right)|float-(?:left|right))(?![\w-])/);
        if (m) at.push({ i, m: m[0] });
      });
      at.sort((a, b) => a.i - b.i);
      return at.length ? [{ line: at[0].i, match: `${at.length} physical (${at[0].m})` }] : [];
    },
  },
  {
    id: 'small-target', tier: 'floor', scope: 'web',
    hint: 'A control smaller than the target floor (UX-F1): 24 × 24 CSS px web, 44 pt Apple, 48 dp Android. Grow the hit area with padding or min-size; the visual pass confirms.',
    test: (lines, ext) => {
      const out = [];
      lines.forEach((l, i) => {
        const m = l.match(/<(button|a)\b[^>]*\bclass(?:Name)?=["'{`][^"'`}]*?(?<![\w-])((?:size|h)-(?:[1-5]|0\.5|1\.5|2\.5|3\.5|\[(?:1?\d|2[0-3])px\]))(?![\w.-])/);
        if (m) out.push({ line: i, match: `<${m[1]}> ${m[2]}` });
      });
      const text = lines.join('\n');
      for (const b of cssBlocks(text, ext)) {
        if (!/(?:^|[\s,>+~])(?:button|\.btn[\w-]*|\.icon-button|\.icon-btn|\[role=["']?button["']?\]|\.chip|\.close)(?=$|[\s,:.[>+~])/.test(b.selector)) continue;
        for (const d of decls(b.body)) {
          if (!/^(?:min-)?(?:height|width|block-size|inline-size)$/.test(d.prop)) continue;
          const v = d.value.match(/^(\d*\.?\d+)(px|rem|em)\b/);
          if (v && toPx(+v[1], v[2]) < 24) { out.push({ line: b.line, match: `${b.selector.slice(0, 40)} { ${d.prop}: ${d.value} }` }); break; }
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
        if (/(?:^|[\s,])(?:p|li|article|main|blockquote|\.prose|\.content|\.body)\s+a(?=$|[\s,:])/.test(b.selector) && ds.some((d) => d.prop === 'text-decoration' && /^none\b/.test(d.value))) {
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
        const before = lines.slice(Math.max(0, f.line - 2), f.line + 1).join(' ');
        if (/<label\b(?![^>]*\b(?:for|htmlFor)=)[^>]*>(?![\s\S]*<\/label>)/.test(before)) continue;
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
          if (/-(?:enter|leave|exit|appear)(?:-from|-to|-active|-done)?(?![\w-])|-(?:from|to)(?![\w-])|data-state|\.is-hidden|:hover|:focus|\[hidden\]/.test(b.selector)) continue;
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
    hint: 'A hand-drawn one-sided rule or stripe in native code. Use the platform list or separator component, a tonal surface, or a full border.',
    test: (lines, ext) => {
      const out = [];
      for (let i = 0; i < lines.length; i++) {
        const win = lines.slice(i, i + 6).join('\n');
        if (ext === '.swift' && /\.overlay\(/.test(lines[i]) && /\.overlay\([\s\S]{0,160}?Rectangle\(\)[\s\S]{0,120}?\.frame\((?:width|height):\s*[\d.]+\s*\)/.test(win) && /alignment:\s*\.(?:top|bottom|leading|trailing)\b/.test(win)) out.push({ line: i, match: '.overlay(Rectangle().frame(…), alignment: edge)' });
        if (ext === '.kt' && /\bdrawBehind\s*\{|drawWithContent\s*\{/.test(lines[i]) && /drawLine\(/.test(win)) out.push({ line: i, match: 'drawBehind { drawLine(…) }' });
        if (ext === '.qml' && /^\s*Rectangle\s*\{/.test(lines[i])) {
          const block = lines.slice(i, i + 8).join('\n');
          if ((/\bheight:\s*[1-4]\b/.test(block) && /anchors\.(?:bottom|top):\s*parent\.(?:bottom|top)/.test(block) && !/anchors\.fill/.test(block)) || (/\bwidth:\s*[1-6]\b/.test(block) && /anchors\.(?:left|right):\s*parent\.(?:left|right)/.test(block))) out.push({ line: i, match: 'Rectangle pinned to one edge' });
        }
      }
      return out;
    },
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
      return at.length >= 3 ? [{ line: at[0], match: `${at.length} primary actions` }] : [];
    },
  },
  {
    id: 'input-type-missing', tier: 'soft', scope: 'web',
    hint: 'A field without the right type, inputmode, or autocomplete (UX-S9). See craft/forms.md → Input types and tolerance.',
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
      return at.length ? [{ line: at[0].i, match: `${at.length} off-scale (${at[0].m})` }] : [];
    },
  },
  {
    id: 'off-scale-breakpoint', tier: 'soft', scope: 'web',
    hint: 'A media query at a width the project does not use. Use a width from `settings.breakpoints` in DESIGN.md, or add the new step there with the user\'s yes (quality/verify.md → Layout drift).',
    test: (lines, ext, ctx) => {
      if (!ctx.breakpoints.size) return [];
      const known = (n) => [...ctx.breakpoints].some((b) => Math.abs(b - n) <= DRIFT.bp);
      const at = [];
      lines.forEach((l, i) => {
        if (/@media\b/.test(l)) for (const m of l.matchAll(/(?:(?:min|max)-width\s*:|width\s*(?:<=?|>=?))\s*(\d*\.?\d+)(px|em|rem)\b/g)) { const n = toPx(+m[1], m[2]); if (!known(n)) at.push({ i, m: m[0] }); }
        for (const m of l.matchAll(/(?<![\w-])(?:min|max)-\[(\d*\.?\d+)(px|em|rem)\]:/g)) { const n = toPx(+m[1], m[2]); if (!known(n)) at.push({ i, m: m[0] }); }
      });
      return at.length ? [{ line: at[0].i, match: `${at.length} off-scale (${at[0].m.trim()})` }] : [];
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
    test: (lines, ext) => {
      const out = [];
      lines.forEach((l, i) => { const m = l.match(/(?:<p\b|<article\b|\bprose\b)[^>]*\b(max-w-(?:none|4xl|5xl|6xl|7xl|full|screen(?:-\w+)?))\b/); if (m) out.push({ line: i, match: m[1] }); });
      for (const b of cssBlocks(lines.join('\n'), ext)) {
        if (!/(?:^|[\s,])(?:p|article|\.prose|\.content|\.body-text|\.article)(?=$|[\s,:.])/.test(b.selector)) continue;
        for (const d of decls(b.body)) {
          if (d.prop !== 'max-width') continue;
          const ch = d.value.match(/^(\d+)ch/); const px = d.value.match(/^(\d+)px/);
          if ((ch && (+ch[1] > MEASURE.maxCh || +ch[1] < MEASURE.minCh)) || (px && +px[1] > MEASURE.maxPx)) out.push({ line: b.line, match: `${b.selector.slice(0, 30)} { max-width: ${d.value} }` });
        }
      }
      return out;
    },
  },
  {
    id: 'tight-padding', tier: 'cal', scope: 'all',
    hint: 'A box component with too little space inside on some side (UX-S13). Use a step of the spacing scale at or above the level\'s floor, or record the deliberate exception (craft/comfort.md).',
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
      at.sort((a, b) => a.i - b.i);
      return at.length ? [{ line: at[0].i, match: `${at.length} tight (${at[0].m})` }] : [];
    },
  },
  {
    id: 'small-text', tier: 'cal', scope: 'web',
    hint: 'Text set smaller than the density level allows (UX-S7, UX-S13). Raise it to the level\'s size, or record the deliberate exception (craft/comfort.md).',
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
      at.sort((a, b) => a.i - b.i);
      return at.length ? [{ line: at[0].i, match: `${at.length} small (${at[0].m})` }] : [];
    },
  },
  {
    id: 'tight-leading', tier: 'cal', scope: 'web',
    hint: 'Running text with less line height than the density level allows (UX-S13). Raise line-height for body text; headings may stay tighter (craft/comfort.md).',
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
      at.sort((a, b) => a.i - b.i);
      return at.length ? [{ line: at[0].i, match: `${at.length} tight (${at[0].m})` }] : [];
    },
  },
  {
    id: 'pure-black-white', tier: 'cal', scope: 'web',
    hint: 'Pure black text on pure white (or the reverse) glares over long reading (UX-S13). Use a near-black on a near-white, or the reverse in dark themes; check contrast still meets the target.',
    test: (lines, ext) => {
      const at = [];
      const text = lines.join('\n');
      for (const b of cssBlocks(text, ext)) {
        const ds = decls(b.body);
        const fg = ds.find((d) => d.prop === 'color');
        const bg = ds.find((d) => d.prop === 'background' || d.prop === 'background-color');
        if (!fg || !bg) continue;
        const f = fg.value.replace(/\s*!important$/, ''), g = bg.value.replace(/\s*!important$/, '').split(/\s+/)[0];
        if ((PURE_BLACK.test(f) && PURE_WHITE.test(g)) || (PURE_WHITE.test(f) && PURE_BLACK.test(g))) at.push({ i: b.line, m: `${b.selector.slice(0, 30)} { color: ${f}; background: ${g} }` });
      }
      lines.forEach((l, i) => {
        if (!/\bclass(?:Name)?\s*=/.test(l)) return;
        for (const m of l.matchAll(/\bclass(?:Name)?=["'{`]+([^"'`}]+)/g)) {
          const t = m[1].split(/\s+/);
          if ((t.includes('text-black') && t.includes('bg-white')) || (t.includes('text-white') && t.includes('bg-black'))) at.push({ i, m: `${t.includes('text-black') ? 'text-black bg-white' : 'text-white bg-black'}` });
        }
      });
      at.sort((a, b) => a.i - b.i);
      return at.length ? [{ line: at[0].i, match: `${at.length} pairs (${at[0].m})` }] : [];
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
    hint: 'Text kept on one line with no plan for a long label (craft/components.md → Every component, Fit). Add an ellipsis (overflow hidden + text-overflow: ellipsis, or Tailwind `truncate`), let it wrap, or give the control room.',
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
    hint: 'Idiom leakage (craft/anti-slop.md → Hard tells): a preview of an iOS screen (--platform ios, or a data-platform="ios" frame) draws Material icons (craft/icons.md → Previews). Use exported SF Symbols where the license allows, or an open stand-in labelled as one; system bars use iOS glyphs. The scan is a hint: the visual pass decides (craft/icons.md → Checks).',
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
    hint: 'A full-height block sized with 100vh only (apps/web/responsive.md → Input and viewport). Phone browsers count the hidden address bar in vh, so the bottom is cut off. Add a dvh or svh value after it (`min-height: 100vh; min-height: 100dvh`), or Tailwind `min-h-dvh`.',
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
    hint: 'A control or detail shown only on hover (apps/web/responsive.md → Input and viewport). Touch screens have no hover. Show it on focus too (`:focus-within`, Tailwind `group-focus-within:`), keep it visible where `@media (hover: none)` or `(pointer: coarse)`, or show it at rest.',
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
    hint: 'A fixed width wider than a phone screen (apps/web/responsive.md → Patterns). At 360px the page scrolls sideways. Use max-width with a fluid width (`width: 100%; max-width: 480px`), minmax() in a grid, or a container query.',
    test: (lines, ext) => {
      const out = [];
      for (const b of cssBlocks(lines.join('\n'), ext)) {
        const d = decls(b.body);
        if (d.some((x) => x.prop === 'max-width' || x.prop === 'max-inline-size')) continue;
        for (const x of d) {
          const m = /^(width|min-width|inline-size|min-inline-size)$/.test(x.prop) && x.value.match(/^(\d+(?:\.\d+)?)(px|rem)\b/);
          if (m && toPx(+m[1], m[2]) >= 400) { out.push({ line: b.line, match: `${b.selector.slice(0, 40)} { ${x.prop}: ${x.value} }` }); break; }
        }
      }
      lines.forEach((l, i) => {
        for (const m of l.matchAll(/\bclass(?:Name)?=["'{`]([^"'`}]*)/g)) {
          const w = m[1].match(/(?:^|\s)((?:min-)?w-\[(\d+)px\])/);
          if (w && +w[2] >= 400 && !/(?:^|\s)max-w-/.test(m[1])) { out.push({ line: i, match: `${w[1]}, no max-w` }); break; }
        }
      });
      return out;
    },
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

// ---------- DESIGN.md waivers ----------

function findDesign(explicit) {
  if (explicit) return existsSync(explicit) ? explicit : null;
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
  const fm = readFileSync(path, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const m = fm ? fm[1].match(/^range:\s*["']?(safe|distinct|bold)\b/im) : null;
  return m ? m[1].toLowerCase() : null;
}

function readLedger(path) {
  const waivers = [];
  const fonts = new Set();
  const spacing = new Set();
  const text = path ? readFileSync(path, 'utf8') : '';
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
  return { waivers, fonts, spacing, iconSet, icons, borders, range, rtl, level, breakpoints, look, lookScope };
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

// ---------- .fig node tree (library/openpencil.md → Check) ----------
// The same rule IDs, tiers and hints as the source rules; only the reading differs. A finding names its layer.

// copy rules that read text content: run on each text layer as `>text<`
const FIG_COPY = ['emoji-icon', 'invented-proof', 'buzzword', 'copy-cadence', 'generic-cta', 'fake-urgency', 'confirmshaming', 'generic-error', 'happy-talk'];
// rules a mockup cannot answer: they need markup, ARIA, input types, handlers, CSS or breakpoints
const FIG_AT_BUILD = ['div-button', 'keystroke-validation', 'vague-link', 'placeholder-label', 'input-type-missing', 'hidden-at-rest', 'hover-only',
  'icon-no-name', 'preticked-consent', 'color-only-state', 'heading-depth', 'rtl-physical', 'off-scale-breakpoint', 'vh-no-dvh', 'nowrap-no-overflow',
  'fade-up-everywhere', 'cascade-floor', 'cascade-override', 'inline-override'];
const FIG_STRUCT = /\b(?:row|cell|list|table|menu|item|option|tr|td|th|li)\b/i;
const GRADIENT = /^GRADIENT_/;

// one .fig: { findings: [{ id, n (layer), match, value }], creams, terras }; tiers and hints come from the source rules
function figFindings(pages, { borders, spacing }) {
  const out = [];
  const once = new Set(); // style rules: one finding per rule and value in each top-level frame
  const add = (id, n, match, value = null, { perFrame = false } = {}) => {
    if (perFrame) { const key = `${id}|${value || match}|${topFrame(n).id}`; if (once.has(key)) return; once.add(key); }
    out.push({ id, n, match, value });
  };
  const copy = LINE_RULES.filter((r) => FIG_COPY.includes(r.id));
  const offScale = [], creams = [], terras = [];
  for (const n of nodes(pages)) {
    if (n.type === 'TEXT' && n.text) {
      for (const line of n.text.split('\n')) for (const rule of copy) for (const hit of rule.test(`>${line}<`, '.html', { lines: [line], i: 0, borders })) add(rule.id, n, hit.match, hit.value || null);
      if (n.fontFamily && !SYSTEM_FACE.test(n.fontFamily)) for (const [name, re] of FONTS) if (re.test(n.fontFamily)) add('font-reflex', n, name, name, { perFrame: true });
      if (n.fills.some((p) => GRADIENT.test(p.type))) add('gradient-text', n, `gradient fill on text "${n.text.slice(0, 30)}"`);
    }
    for (const p of n.fills) if (GRADIENT.test(p.type) && p.stops.some((h) => { const c = hexToHsl(h); return c && isPurple(c); })) add('purple-gradient', n, `${p.type.toLowerCase()} ${p.stops.join(' → ')}`, null, { perFrame: true });
    for (const e of n.effects) {
      if (e.type === 'BACKGROUND_BLUR' || e.type === 'GLASS') add('backdrop-blur', n, `${e.type.toLowerCase()} ${e.radius}px`, null, { perFrame: true });
      if (e.type === 'LAYER_BLUR' && e.radius >= 40) add('glow-blob', n, `layer blur ${e.radius}px`, null, { perFrame: true });
    }
    if (/sparkle|auto[_ -]?awesome/i.test(n.name) && ['INSTANCE', 'VECTOR', 'FRAME', 'COMPONENT', 'GROUP'].includes(n.type)) add('sparkle-ai', n, n.name);
    // one or two sides stroked, not all four (craft/anti-slop.md → Hard tells)
    if (n.strokes.length && n.strokeSides) {
      const drawn = n.strokeSides.map((w, i) => [w, i]).filter(([w]) => w > 0);
      if (drawn.length && drawn.length < 4) {
        const width = Math.max(...drawn.map(([w]) => w));
        const sides = drawn.map(([, i]) => SIDE_NAME[i]).join(' + ');
        const horizontal = drawn.every(([, i]) => i === 0 || i === 2);
        const structural = borders !== 'strict' && horizontal && (FIG_STRUCT.test(n.name) || (n.parent && FIG_STRUCT.test(n.parent.name)));
        if (width > 1) add('one-sided-accent', n, `stroke ${sides} ${width}px`);
        else if (!structural) add('one-sided-divider', n, `stroke ${sides} ${width}px`);
      }
    }
    if (spacing.size) {
      for (const v of [...(n.pad || []), n.layout ? n.gap : null]) if (typeof v === 'number' && v > 1 && !spacing.has(v)) { offScale.push(`${n.name} ${v}px`); break; }
    }
    for (const p of n.fills) if (p.hex) {
      const c = hexToHsl(p.hex);
      if (c && isCream(c)) creams.push({ n, hex: p.hex });
      if (c && isTerracotta(c)) terras.push({ n, hex: p.hex });
    }
  }
  if (offScale.length) out.push({ id: 'off-scale-spacing', n: null, match: `${offScale.length} off-scale (${offScale[0]})`, value: null });
  return { findings: out, creams, terras };
}

// ---------- scan ----------

function walk(p, out) {
  let st;
  try { st = statSync(p); } catch { return; }
  if (st.isDirectory()) {
    for (const name of readdirSync(p)) {
      if (SKIP_DIRS.has(name) || (name.startsWith('.') && name !== '.')) continue;
      walk(join(p, name), out);
    }
  } else if (st.isFile() && st.size <= MAX_BYTES) {
    const ext = extname(p).toLowerCase();
    if (/\.min\.|\.map$|package-lock|pnpm-lock|yarn\.lock/.test(p)) return;
    if (WEB.has(ext) || NATIVE.has(ext)) out.push(p);
  }
}

// a waiver id matches the rule id or its family prefix (`one-sided` covers both one-sided rules)
const idMatches = (id, w) => id === w || id.startsWith(`${w}-`);

// returns null, or { reason } (reason may be '') for an inline `slop-ok` covering this rule
function inlineWaiver(lines, i, id) {
  for (const j of [i, i - 1]) {
    if (j < 0) continue;
    const m = lines[j].match(/slop-ok:?\s*([\w-]+(?:\s*,\s*[\w-]+)*)(?:\s*(?:—|–|--|:)\s*([^*\n]*?))?\s*(?:\*\/|-->|\}|$)/);
    if (m && m[1].split(/\s*,\s*/).some((w) => idMatches(id, w))) return { reason: (m[2] || '').trim() };
  }
  return null;
}

function main() {
  const args = process.argv.slice(2);
  const opt = { paths: [], figs: [], figJson: [], design: null, json: false, maxSoft: Infinity, rules: false, density: null, measures: null, baseline: null, range: null, screen: null, platform: 'web' };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--design') opt.design = args[++i];
    else if (a === '--json') opt.json = true;
    else if (a === '--max-soft') opt.maxSoft = Number(args[++i]);
    else if (a === '--rules') opt.rules = true;
    else if (a === '--tables') opt.tables = true;
    else if (a === '--density') opt.density = String(args[++i] || '').toLowerCase();
    else if (a === '--measures') opt.measures = args[++i];
    else if (a === '--baseline') opt.baseline = args[++i];
    else if (a === '--range') opt.range = String(args[++i] || '').toLowerCase();
    else if (a === '--screen') opt.screen = args[++i];
    else if (a === '--platform') opt.platform = String(args[++i] || '').toLowerCase();
    else if (a === '--fig-json') opt.figJson.push(args[++i]);
    else if (a === '--fig-dump') { console.log(DUMP); return 0; }
    else if (a === '-h' || a === '--help') { console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 64).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); return 0; }
    else if (/\.fig$/i.test(a)) opt.figs.push(a);
    else opt.paths.push(a);
  }
  if (opt.tables) {
    for (const [k, v] of Object.entries({ COMFORT, MEASURE, MOTION, ICONS, SCRIPT, TEXT, DRIFT, CONSIST, TARGET })) console.log(`${k.padEnd(8)} ${JSON.stringify(v)}`);
    return 0;
  }
  if (opt.rules) {
    const rank = { floor: 0, hard: 1, soft: 2, cal: 3 };
    for (const r of [...LINE_RULES, ...FILE_RULES].filter((r, i, a) => a.findIndex((x) => x.id === r.id) === i).sort((a, b) => rank[a.tier] - rank[b.tier])) console.log(`${r.tier.padEnd(5)}  ${r.id.padEnd(26)} ${r.hint}`);
    console.log(`${'cal'.padEnd(5)}  ${'group-gap'.padEnd(26)} Space between groups is not clearly larger than space inside a group. Needs --measures (rendered page).`);
    console.log(`${'cal'.padEnd(5)}  ${'rendered-target'.padEnd(26)} A rendered control whose hit area is under its platform's TARGET row. Needs --measures (rendered targets).`);
    console.log(`${'cal'.padEnd(5)}  ${'content-overflow'.padEnd(26)} Rendered text or a child sticks out of its box with no ellipsis. Needs --measures (rendered overflow).`);
    console.log(`${'cal'.padEnd(5)}  ${'page-overflow'.padEnd(26)} The page scrolls sideways at a viewport of the device set. Needs --measures (measure.mjs --viewports).`);
    console.log(`${'cal'.padEnd(5)}  ${'long-line'.padEnd(26)} Running text longer than MEASURE.maxCh characters per line at a viewport. Needs --measures (measure.mjs --viewports).`);
    console.log(`${'cal'.padEnd(5)}  ${'layout-drift'.padEnd(26)} A region outside the change moved or resized against the baseline. Needs --measures and --baseline (rendered regions).`);
    console.log(`${'hard'.padEnd(5)}  ${'cascade-floor'.padEnd(26)} A reset, global rule or inline style wins over a component rule and leaves a box (background or border) under its padding floor.`);
    console.log(`${'cal'.padEnd(5)}  ${'cascade-override'.padEnd(26)} A reset or global rule wins over a component rule on another property (background, border, colour, size).`);
    console.log(`${'cal'.padEnd(5)}  ${'inline-override'.padEnd(26)} An inline style beats the component's own stylesheet value (e.g. style="bottom:…" on a FAB).`);
    console.log(`${'cal'.padEnd(5)}  ${'layer-contrast'.padEnd(26)} A stacked layer under 3:1 against what is behind it. Needs --measures (rendered layers).`);
    console.log(`${'hard'.padEnd(5)}  ${'mixed-icon-sets'.padEnd(26)} Two icon sets imported across the project. Keep one set with one stroke system.`);
    console.log(`${'soft'.padEnd(5)}  ${'cream-terracotta'.padEnd(26)} Wave-2 "paper editorial" palette found across the project. Ground the palette in the subject.`);
    console.log(`${'soft'.padEnd(5)}  ${'icon-reflex'.padEnd(26)} Lucide (the shadcn default) with no \`icon-set:\` in DESIGN.md settings.`);
    return 0;
  }
  if (!opt.paths.length && !opt.figs.length && !opt.figJson.length) opt.paths.push('.');

  const designPath = findDesign(opt.design);
  const { waivers, fonts, spacing, iconSet, icons, borders, range: designRange, rtl, level: designLevel, breakpoints, look, lookScope } = readLedger(designPath);
  // idiom is judged only where the look is native (quality/review/native.md → Layers)
  const ownLayers = (layers) => look === 'custom' || (look === 'mixed' && layers.some((l) => lookScope.has(l)));
  const platformSets = !!iconSet && /^platform\b/.test(iconSet);
  if (opt.range && !RANGES.includes(opt.range)) { console.error(`--range must be one of: ${RANGES.join(', ')}`); return 2; }
  if (opt.screen && !existsSync(opt.screen)) { console.error(`--screen: cannot read ${opt.screen}`); return 2; }
  const screenRange = opt.screen ? readScreenRange(opt.screen) : null;
  const range = opt.range || screenRange || designRange || 'distinct';
  const rangeFrom = opt.range ? '--range' : screenRange ? opt.screen : designRange ? 'DESIGN.md' : 'default';
  const stackLimit = range === 'bold' ? 4 : 3;
  if (opt.density && !LEVELS.includes(opt.density)) { console.error(`--density must be one of: ${LEVELS.join(', ')}`); return 2; }
  const level = opt.density || designLevel || 'regular';
  if (!PLATFORMS.includes(opt.platform)) { console.error(`--platform must be one of: ${PLATFORMS.join(', ')}`); return 2; }
  const ctx = { spacing, rtl, level, icons, breakpoints, platform: opt.platform };
  const inScope = (rule, isWeb) => rule.scope === 'all' || (rule.scope === 'web' ? isWeb : !isWeb);
  const files = [];
  for (const p of opt.paths) walk(resolve(p), files);

  const findings = [];
  const creams = [], terras = [];
  const iconSets = new Map(); // set name -> first `file:line`
  const sheets = [], elements = [], fileLines = new Map(); // project-wide cascade pass

  for (const file of files) {
    const ext = extname(file).toLowerCase();
    const isWeb = WEB.has(ext);
    const text = readFileSync(file, 'utf8');
    const lines = text.split('\n');
    const rel = relative(process.cwd(), file) || file;
    const push = (rule, i, hit) => findings.push({ tier: rule.tier, id: rule.id, file: rel, line: i + 1, match: hit.match, value: hit.value || null, hint: rule.hint, idiom: rule.idiom, lines, idx: i });
    if (isWeb) {
      fileLines.set(rel, lines);
      cssBlocks(text, ext).forEach((blk, order) => sheets.push({ ...blk, file: rel, order }));
      if (MARKUP_EXT.has(ext)) elements.push(...markupElements(text, rel));
    }

    lines.forEach((line, i) => {
      for (const rule of LINE_RULES) {
        if (!inScope(rule, isWeb)) continue;
        for (const hit of rule.test(line, ext, { lines, i, borders })) push(rule, i, hit);
      }
      for (const c of colorsIn(line)) {
        if (isCream(c)) creams.push(`${rel}:${i + 1} ${c.raw}`);
        if (isTerracotta(c)) terras.push(`${rel}:${i + 1} ${c.raw}`);
      }
    });
    for (const rule of FILE_RULES) {
      if (!inScope(rule, isWeb)) continue;
      for (const hit of rule.test(lines, ext, ctx)) push(rule, hit.line, hit);
    }
    // with `icon-set: platform`, native previews draw each platform's own set (craft/icons.md → Per target); web files are still checked
    const nativePreview = opt.platform !== 'web' || /data-platform=["'](?:ios|android)["']/i.test(text);
    if (isWeb && !(platformSets && nativePreview)) for (const [name, i] of iconSetsIn(text)) if (!iconSets.has(name)) iconSets.set(name, { file: rel, line: i + 1 });
  }

  // OpenPencil mockups: the node tree, read through the CLI or from a saved dump
  const ruleOf = new Map([...LINE_RULES, ...FILE_RULES].map((r) => [r.id, r]));
  const notChecked = [];
  const measured = [], figsMeasured = new Set(); // a .fig is measured from its own tree (the measure-fig.mjs items)
  const lint = [];
  let figsRead = 0;
  for (const src of [...opt.figs.map((fig) => ({ fig })), ...opt.figJson.map((json) => ({ json }))]) {
    const given = src.fig || src.json;
    const rel = relative(process.cwd(), resolve(given)) || given;
    if (!existsSync(given)) { console.error(`cannot read ${given}`); return 2; }
    let tree;
    try { tree = loadFig(src); } catch (e) { console.error(`${rel}: ${e.message}`); return 2; }
    if (tree.missing) { notChecked.push({ file: rel, reason: 'no OpenPencil CLI: run the --fig-dump script through the MCP eval tool, then pass --fig-json' }); continue; }
    figsRead++;
    const r = figFindings(tree.pages, { borders, spacing });
    for (const f of r.findings) {
      const rule = ruleOf.get(f.id);
      findings.push({ tier: rule.tier, id: f.id, file: rel, line: null, match: f.match, value: f.value, hint: rule.hint, idiom: rule.idiom,
        node: f.n ? { id: f.n.id, name: f.n.name, path: pathOf(f.n) } : null, lines: f.n ? [f.n.name] : null, idx: 0 });
    }
    let messages = null;
    if (src.fig) { try { messages = lintFig(src.fig); } catch (e) { lint.push({ file: rel, ran: false, reason: e.message }); } }
    if (messages) {
      lint.push({ file: rel, ran: true, count: messages.length });
      for (const m of messages) findings.push({ tier: m.severity === 'error' ? 'soft' : 'cal', id: `op-lint-${m.ruleId}`, file: rel, line: null, match: m.message, value: null,
        hint: `OpenPencil lint${m.suggest ? `: ${m.suggest}` : ''}. Fix it in the file; \`lint_fix\` applies the safe fixes (library/openpencil.md → Check).`,
        node: { id: m.nodeId, name: m.nodeName, path: (m.nodePath || []).join(' / ') }, lines: [m.nodeName || ''], idx: 0 });
    } else if (!lint.some((l) => l.file === rel)) lint.push({ file: rel, ran: false, reason: src.json ? 'a --fig-json dump has no file to lint' : 'no OpenPencil CLI' });
    measured.push(...figMeasures(tree.pages, rel, { platform: opt.platform }));
    figsMeasured.add(rel);
    for (const c of r.creams) creams.push(`${rel}:0 ${c.hex}`);
    for (const c of r.terras) terras.push(`${rel}:0 ${c.hex}`);
  }

  const CASCADE_HINT = {
    'cascade-floor': 'A reset or global rule (or an inline style) wins over a component rule and leaves a box under its padding floor (core/build.md → Screen is the truth → Cascade). Fix the base layer: scope the reset with :where() or drop the property from it; do not add a stronger override on top.',
    'cascade-override': 'A reset or global rule wins over a component rule on this property, so the component never shows what it sets (core/build.md → Screen is the truth, Cascade). Scope the reset with :where() or remove the property from it; check the rendered value.',
    'inline-override': 'An inline style beats the component\'s own rule (core/build.md → Screen is the truth, Cascade). Move the value into the stylesheet or a variant class; keep inline only for values that are truly per-instance, with a one-line reason.',
  };
  for (const f of cascadeFindings(sheets, elements, { level })) {
    findings.push({ tier: f.tier, id: f.id, file: f.at.file, line: f.at.line + 1, match: f.match, value: null, hint: CASCADE_HINT[f.id], lines: fileLines.get(f.at.file) || null, idx: f.at.line });
  }

  if (opt.measures) {
    let m;
    try { m = JSON.parse(readFileSync(opt.measures, 'utf8')); } catch (e) { console.error(`--measures: cannot read ${opt.measures}: ${e.message}`); return 2; }
    // items of a .fig scanned in this run are measured above already
    for (const it of Array.isArray(m) ? m : m.items || []) if (!figsMeasured.has(String(it.where || '').split('#')[0])) measured.push(it);
  }
  if (measured.length) {
    const lv = COMFORT[level];
    const px = (v) => (typeof v === 'number' ? v : null);
    for (const it of measured) {
      const where = it.where || '(rendered)';
      const name = it.el || it.kind;
      const add = (id, hint, match) => findings.push({ tier: 'cal', id, file: where, line: 1, match, value: null, hint, lines: null, idx: -1 });
      if (lv.pad[it.kind] && Array.isArray(it.padding)) {
        const g = paddingGap(it.kind, it.padding.map(px), lv, { fixedHeight: !!it.fixedHeight });
        if (g) add('tight-padding', 'A box component with too little space inside on some side (UX-S13). Use a step of the spacing scale at or above the level\'s floor, or record the deliberate exception (craft/comfort.md).', `rendered ${name} ${gapText(g, lv, level)}`);
      }
      if (it.kind === 'text') {
        const fs = px(it.fontSize), lh = px(it.lineHeight);
        if (fs !== null && fs < lv.min) add('small-text', 'Text set smaller than the density level allows (UX-S7, UX-S13). Raise it to the level\'s size, or record the deliberate exception.', `rendered ${name} ${fs}px · any text expected ≥ ${lv.min}px at ${level}`);
        else if (fs !== null && it.body && fs < lv.body) add('small-text', 'Text set smaller than the density level allows (UX-S7, UX-S13). Raise it to the level\'s size, or record the deliberate exception.', `rendered ${name} ${fs}px · body text expected ≥ ${lv.body}px at ${level}`);
        if (it.body && fs && lh && lh / fs < lv.leading) add('tight-leading', 'Running text with less line height than the density level allows (UX-S13). Raise line-height for body text.', `rendered ${name} ${(lh / fs).toFixed(2)} < ${lv.leading} at ${level}`);
        if (it.color && it.background && ((PURE_BLACK.test(it.color) && PURE_WHITE.test(it.background)) || (PURE_WHITE.test(it.color) && PURE_BLACK.test(it.background)))) add('pure-black-white', 'Pure black text on pure white (or the reverse) glares over long reading (UX-S13). Use a near-black on a near-white.', `rendered ${name} ${it.color} on ${it.background}`);
      }
      if (it.kind === 'target' && Array.isArray(it.hit)) {
        const plat = PLATFORMS.includes(it.platform) ? it.platform : opt.platform;
        const need = TARGET[plat], [w, h] = it.hit.map(px);
        if (w !== null && h !== null && Math.min(w, h) < need) add('rendered-target', 'A control whose hit area is smaller than its platform\'s minimum (UX-F1). Grow the control to the profile\'s Control metric, or extend its hit area with padding or a positioned pseudo-element.', `rendered ${name} hit ${w}×${h} · ${plat} expects ≥ ${need}×${need}`);
      }
      const at = px(it.width) !== null ? ` at ${it.width}px` : '';
      if (it.kind === 'overflow' && px(it.by) !== null && it.by > 1) add('content-overflow', 'Content wider than its box (craft/components.md → Every component, Fit). Truncate with an ellipsis, wrap, or give the control room; keep icon size, gap and padding fixed.', `rendered ${name}${at} ${it.clipped ? 'clipped' : 'spills'} by ${it.by}px${it.text ? ` · ${it.text}` : ''}`);
      if (it.kind === 'page' && px(it.scrollWidth) !== null && px(it.width) !== null && it.scrollWidth > it.width + 1) add('page-overflow', 'The page scrolls sideways at this width (WCAG 1.4.10, apps/web/responsive.md → Device set). Find the wide element (fixed width, long word, table, image) and let it shrink, wrap or scroll inside its own box.', `page ${it.scrollWidth}px wide in a ${it.width}px viewport${it.widest ? ` · widest: ${it.widest}` : ''}`);
      if (it.kind === 'line' && px(it.chars) !== null && it.chars > MEASURE.maxCh) add('long-line', 'Running text wider than a readable line at this width (UX-S3, apps/web/responsive.md → Large screens). Cap the text column with max-width in ch or a narrower container; use the extra width for a second column, not longer lines.', `rendered ${name}${at} about ${it.chars} characters per line · expected ≤ ${MEASURE.maxCh}`);
      if (it.kind === 'layer') {
        const c1 = contrastOf(it.color, it.behind), c2 = it.border ? contrastOf(it.border, it.behind) : null;
        const best = Math.max(c1 ?? 0, c2 ?? 0);
        if (c1 !== null && best < 3) add('layer-contrast', 'A layer that sits on another (stacked cards, a sheet, a pile) is hard to tell from what is behind it (WCAG 1.4.11, core/build.md → Screen is the truth). Give the layer or its edge at least 3:1 against what is behind it, or separate the layers with space.', `rendered ${name} ${it.color}${it.border ? ` (edge ${it.border})` : ''} on ${it.behind} · ${best.toFixed(2)}:1 · expected ≥ 3:1`);
      }
      if (it.kind === 'group' && px(it.within) !== null && px(it.between) !== null && it.within > 0 && it.between < it.within * lv.group) add('group-gap', 'Space between groups is not clearly larger than space inside a group (UX-S6, UX-S13). Raise the between-group space or lower the in-group space, from the spacing scale.', `rendered ${name} between ${it.between}px vs within ${it.within}px · expected ≥ ${(it.within * lv.group).toFixed(0)}px at ${level}`);
    }
  }

  if (opt.baseline) {
    if (!opt.measures) { console.error('--baseline needs --measures (the regions measured after the edit)'); return 2; }
    let before, after;
    try { before = JSON.parse(readFileSync(opt.baseline, 'utf8')); } catch (e) { console.error(`--baseline: cannot read ${opt.baseline}: ${e.message}`); return 2; }
    after = JSON.parse(readFileSync(opt.measures, 'utf8'));
    for (const d of layoutDrift(before, after)) findings.push({ tier: 'cal', id: 'layout-drift', file: d.where, line: 1, match: d.match, value: null, hint: 'A region outside the change moved or resized against the baseline (modes/tune.md → Scope). Keep it where it was, or widen the boundary with the user\'s yes (quality/verify.md → Layout drift).', lines: null, idx: -1 });
  }

  if (creams.length && terras.length) {
    findings.push({ tier: 'soft', id: 'cream-terracotta', file: creams[0].split(' ')[0].replace(/:\d+$/, ''), line: Number(creams[0].split(' ')[0].split(':').pop()), match: `${creams[0].split(' ')[1]} + ${terras[0].split(' ')[1]} (${terras[0].split(' ')[0]})`, value: null, hint: 'Wave-2 "paper editorial" palette. Ground the palette in the subject (direction/palette.md).', lines: null, idx: -1 });
  }

  if (iconSets.size >= 2) {
    const sets = [...iconSets.entries()];
    const at = sets[1][1];
    findings.push({ tier: 'hard', id: 'mixed-icon-sets', file: at.file, line: at.line, match: sets.map(([n]) => n).join(' + '), value: null, hint: 'Two icon sets on one target. Keep one set with one stroke system (craft/icons.md → Set); record a second only on an explicit user instruction.', lines: null, idx: -1 });
  }
  const lucide = iconSets.get('Lucide');
  if (lucide && !(iconSet && iconSet.includes('lucide'))) {
    findings.push({ tier: 'soft', id: 'icon-reflex', file: lucide.file, line: lucide.line, match: 'Lucide with no `icon-set:` in DESIGN.md settings', value: 'lucide', hint: 'The shadcn default icon set used by reflex. Pick the set for this bundle\'s type and shape, or record Lucide as `icon-set:` in DESIGN.md settings with a reason (craft/icons.md → Set).', lines: null, idx: -1 });
  }

  for (const f of findings) {
    const why = [];
    const inline = f.lines ? inlineWaiver(f.lines, f.idx, f.id) : null;
    if (f.tier === 'floor') {
      // a floor can't be chosen: the ledger never waives it, and an inline waiver needs a reason
      if (inline && inline.reason) why.push(`detector false positive: ${inline.reason}`);
    } else {
      if (inline) why.push('inline slop-ok');
      if (f.idiom && ownLayers(f.idiom)) why.push(`look: ${look}, the product's own system`);
      if (f.id === 'font-reflex' && f.value && [...fonts].some((x) => x.includes(f.value.toLowerCase()))) why.push('DESIGN.md token');
      // a Hard rule lifts only on an explicit user instruction or a locked design (core/rules.md → Precedence)
      const w = waivers.find((x) => idMatches(f.id, x.id) && (!x.value || (f.value || f.match || '').toLowerCase().includes(x.value))
        && (f.tier !== 'hard' || /^(user|locked)\b/.test(x.source)));
      if (w) why.push(`ledger: ${w.reason || 'deliberate exception'}`);
    }
    f.waived = why.length ? why.join('; ') : null;
    delete f.lines; delete f.idx; delete f.idiom;
  }

  const live = findings.filter((f) => !f.waived);
  const floor = live.filter((f) => f.tier === 'floor').length;
  const hard = live.filter((f) => f.tier === 'hard').length;
  const soft = live.filter((f) => f.tier === 'soft').length;
  const calibrating = live.filter((f) => f.tier === 'cal').length;
  const stacked = [];
  const byFile = new Map();
  // the stack counts AI-default tells; OpenPencil's own lint is not one
  for (const f of live.filter((x) => x.tier === 'soft' && !x.id.startsWith('op-lint-'))) { const s = byFile.get(f.file) || new Set(); s.add(f.id); byFile.set(f.file, s); }
  for (const [file, ids] of byFile) if (ids.size >= stackLimit) stacked.push({ file, ids: [...ids] });

  if (opt.json) {
    console.log(JSON.stringify({ design: designPath, level, icons, borders, range, rangeFrom, stackLimit, files: files.length, figs: figsRead, floor, hard, soft, calibrating, waived: findings.length - live.length, stacked, notChecked, lint, atBuild: figsRead ? FIG_AT_BUILD : [], findings }, null, 2));
  } else {
    console.log(`design-engine slop-scan · ${files.length} files${figsRead ? ` · ${figsRead} .fig` : ''}${designPath ? ` · ledger: ${designPath}` : ' · no DESIGN.md found'} · density: ${level} · icons: ${icons} · borders: ${borders}${opt.measures ? ' · measures' : ''}${opt.platform !== 'web' ? ` · platform: ${opt.platform}` : ''}`);
    const order = (f) => ({ floor: 0, hard: 1, soft: 2, cal: 3 })[f.tier];
    for (const f of [...findings].sort((a, b) => order(a) - order(b) || a.file.localeCompare(b.file) || a.line - b.line)) {
      const tag = f.waived ? 'ok' : f.tier.toUpperCase();
      const id = f.value && f.id !== 'buzzword' ? `${f.id}[${f.value}]` : f.id;
      const at = f.node ? `${f.file} › ${f.node.path} (${f.node.id})` : f.line === null ? f.file : `${f.file}:${f.line}`;
      console.log(`${tag.padEnd(5)}  ${id.padEnd(28)} ${at}  ${String(f.match).slice(0, 70)}${f.waived ? `  (waived: ${f.waived})` : ''}`);
    }
    const seen = new Set();
    const hints = live.filter((f) => !seen.has(f.id) && seen.add(f.id));
    if (hints.length) { console.log('\nFix hints'); for (const f of hints) console.log(`  ${f.id}: ${f.hint}`); }
    if (stacked.length) { console.log(`\nStacked (${stackLimit}+ different soft tells in one file)`); for (const s of stacked) console.log(`  ${s.file}: ${s.ids.join(', ')}`); }
    console.log(`\nFloor ${floor} · Hard ${hard} · Soft ${soft} · Calibrating ${calibrating} (not counted) · Waived ${findings.length - live.length}${stacked.length ? ` · Stacked files ${stacked.length}` : ''}`);
    for (const n of notChecked) console.log(`Not checked: ${n.file} · ${n.reason}`);
    for (const l of lint) console.log(l.ran ? `OpenPencil lint: ${l.file} · ${l.count} findings` : `OpenPencil lint not run: ${l.file} · ${l.reason}`);
    if (figsRead) console.log(`Checked at build, not in a mockup (code only): ${FIG_AT_BUILD.join(', ')}`);
    console.log('A clean scan is not a verdict: run the visual pass and the review agents in quality/gate.md.');
  }
  if (floor > 0 || hard > 0 || soft > opt.maxSoft) return 1;
  return notChecked.length ? 3 : 0;
}

process.exitCode = main();
