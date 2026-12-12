#!/usr/bin/env node
// design-engine · slop-scan
// Deterministic scan for unchosen AI-default tells in UI source. Node >= 18, no dependencies.
// It catches what a regex can catch. It never proves a page is good: the visual pass in
// references/slop-gate.md still runs.
//
// Usage:
//   node slop-scan.mjs [paths...] [--design <DESIGN.md>] [--json] [--max-soft <n>] [--rules]
//
// Waivers (a waived finding is reported, not counted):
//   - inline: a comment containing `slop-ok: <rule-id>[, <rule-id>]` on the same or previous line
//     (a family prefix works too: `one-sided` covers one-sided-accent and one-sided-divider)
//   - DESIGN.md: items under "Deliberate exceptions" in `## Anti-slop ledger`, written as
//       - `<rule-id>`: <value> — <reason> · <source> · <date>
//     (`: <value>` is optional and narrows the waiver, e.g. `font-reflex`: Inter)
//   - fonts named in DESIGN.md front matter (`fontFamily:`) are recorded choices, never flagged
//
// Exit code: 1 when an unwaived hard tell is found, or unwaived soft tells exceed --max-soft.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative, resolve } from 'node:path';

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

const LINE_RULES = [
  {
    id: 'one-sided-accent', tier: 'hard', scope: 'all',
    hint: 'A stripe on one side (>1px, or an inset single-side shadow). Use a full border, a tinted surface, a leading icon, or type weight.',
    test: (line, ext) => oneSidedBorders(line, ext).filter((h) => h.width !== null && h.width > 1).map(({ match }) => ({ match })),
  },
  {
    id: 'one-sided-divider', tier: 'hard', scope: 'all',
    hint: 'A 1px rule on one side. Separate with spacing, a tonal surface change, a full-border container, or the platform list component (its separators are system-drawn).',
    test: (line, ext) => oneSidedBorders(line, ext).filter((h) => h.width === null || h.width <= 1).map(({ match }) => ({ match })),
  },
  {
    id: 'emoji-icon', tier: 'hard', scope: 'all',
    hint: 'Use the platform icon set (SF Symbols, Material Symbols, Fluent, Adwaita, Breeze) or the project set. Real user content (chat messages, reactions) gets `slop-ok: emoji-icon`.',
    test: (line) => [...line.matchAll(/\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F/gu)].map((m) => ({ match: m[0] })),
  },
  {
    id: 'invented-proof', tier: 'hard', scope: 'all',
    hint: 'Proof must be real and sourced (record the source in the ledger) or stay a labeled placeholder: [needs real data].',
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
    hint: 'Say what the product does for whom, in the user\'s words (references/copy.md).',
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
  },
];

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
    hint: 'The same reveal on every section. At most one orchestrated moment per screen (references/motion.md).',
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
];

// ---------- DESIGN.md waivers ----------

function findDesign(explicit) {
  if (explicit) return existsSync(explicit) ? explicit : null;
  for (const p of ['DESIGN.md', 'docs/DESIGN.md', 'design/DESIGN.md']) if (existsSync(p)) return p;
  return null;
}

function readLedger(path) {
  const waivers = [];
  const fonts = new Set();
  if (!path) return { waivers, fonts };
  const text = readFileSync(path, 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  if (fm) for (const m of fm[1].matchAll(/fontFamily:\s*["']?([^"'\n#,]+)/g)) fonts.add(m[1].trim().toLowerCase());
  let inLedger = false, inExceptions = false;
  for (const raw of text.split('\n')) {
    if (/^##\s+/.test(raw)) { inLedger = /^##\s+Anti-slop ledger/i.test(raw); inExceptions = false; continue; }
    if (!inLedger) continue;
    const label = raw.match(/^(?:###\s+|\*\*)([^*]+?)(?:\*\*)?:?\s*$/);
    if (label) { inExceptions = /exception/i.test(label[1]); continue; }
    if (!inExceptions) continue;
    const m = raw.match(/^\s*[-*]\s*`([a-z0-9-]+)`(?:\s*:\s*([^—–]+?))?\s*(?:[—–]\s*(.*))?$/);
    if (m) waivers.push({ id: m[1], value: m[2] ? m[2].trim().toLowerCase() : null, reason: (m[3] || '').trim() });
  }
  return { waivers, fonts };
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

function inlineWaived(lines, i, id) {
  for (const j of [i, i - 1]) {
    if (j < 0) continue;
    const m = lines[j].match(/slop-ok:?\s*([\w-]+(?:\s*,\s*[\w-]+)*)/);
    if (m && m[1].split(/\s*,\s*/).some((w) => idMatches(id, w))) return true;
  }
  return false;
}

function main() {
  const args = process.argv.slice(2);
  const opt = { paths: [], design: null, json: false, maxSoft: Infinity, rules: false };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--design') opt.design = args[++i];
    else if (a === '--json') opt.json = true;
    else if (a === '--max-soft') opt.maxSoft = Number(args[++i]);
    else if (a === '--rules') opt.rules = true;
    else if (a === '-h' || a === '--help') { console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 19).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); return 0; }
    else opt.paths.push(a);
  }
  if (opt.rules) {
    for (const r of [...LINE_RULES, ...FILE_RULES]) console.log(`${r.tier.padEnd(4)}  ${r.id.padEnd(26)} ${r.hint}`);
    console.log(`${'soft'.padEnd(4)}  ${'cream-terracotta'.padEnd(26)} Wave-2 "paper editorial" palette found across the project. Ground the palette in the subject.`);
    return 0;
  }
  if (!opt.paths.length) opt.paths.push('.');

  const designPath = findDesign(opt.design);
  const { waivers, fonts } = readLedger(designPath);
  const files = [];
  for (const p of opt.paths) walk(resolve(p), files);

  const findings = [];
  const creams = [], terras = [];

  for (const file of files) {
    const ext = extname(file).toLowerCase();
    const isWeb = WEB.has(ext);
    const text = readFileSync(file, 'utf8');
    const lines = text.split('\n');
    const rel = relative(process.cwd(), file) || file;
    const push = (rule, i, hit) => findings.push({ tier: rule.tier, id: rule.id, file: rel, line: i + 1, match: hit.match, value: hit.value || null, hint: rule.hint, lines, idx: i });

    lines.forEach((line, i) => {
      for (const rule of LINE_RULES) {
        if (rule.scope === 'web' && !isWeb) continue;
        for (const hit of rule.test(line, ext)) push(rule, i, hit);
      }
      for (const c of colorsIn(line)) {
        if (isCream(c)) creams.push(`${rel}:${i + 1} ${c.raw}`);
        if (isTerracotta(c)) terras.push(`${rel}:${i + 1} ${c.raw}`);
      }
    });
    for (const rule of FILE_RULES) {
      if (rule.scope === 'web' && !isWeb) continue;
      for (const hit of rule.test(lines)) push(rule, hit.line, hit);
    }
  }

  if (creams.length && terras.length) {
    findings.push({ tier: 'soft', id: 'cream-terracotta', file: creams[0].split(' ')[0].replace(/:\d+$/, ''), line: Number(creams[0].split(' ')[0].split(':').pop()), match: `${creams[0].split(' ')[1]} + ${terras[0].split(' ')[1]} (${terras[0].split(' ')[0]})`, value: null, hint: 'Wave-2 "paper editorial" palette. Ground the palette in the subject (references/palette.md).', lines: null, idx: -1 });
  }

  for (const f of findings) {
    const why = [];
    if (f.lines && inlineWaived(f.lines, f.idx, f.id)) why.push('inline slop-ok');
    if (f.id === 'font-reflex' && f.value && [...fonts].some((x) => x.includes(f.value.toLowerCase()))) why.push('DESIGN.md token');
    const w = waivers.find((x) => idMatches(f.id, x.id) && (!x.value || (f.value || f.match || '').toLowerCase().includes(x.value)));
    if (w) why.push(`ledger: ${w.reason || 'deliberate exception'}`);
    f.waived = why.length ? why.join('; ') : null;
    delete f.lines; delete f.idx;
  }

  const live = findings.filter((f) => !f.waived);
  const hard = live.filter((f) => f.tier === 'hard').length;
  const soft = live.filter((f) => f.tier === 'soft').length;
  const stacked = [];
  const byFile = new Map();
  for (const f of live.filter((x) => x.tier === 'soft')) { const s = byFile.get(f.file) || new Set(); s.add(f.id); byFile.set(f.file, s); }
  for (const [file, ids] of byFile) if (ids.size >= 3) stacked.push({ file, ids: [...ids] });

  if (opt.json) {
    console.log(JSON.stringify({ design: designPath, files: files.length, hard, soft, waived: findings.length - live.length, stacked, findings }, null, 2));
  } else {
    console.log(`design-engine slop-scan · ${files.length} files${designPath ? ` · ledger: ${designPath}` : ' · no DESIGN.md found'}`);
    const order = (f) => (f.tier === 'hard' ? 0 : 1);
    for (const f of [...findings].sort((a, b) => order(a) - order(b) || a.file.localeCompare(b.file) || a.line - b.line)) {
      const tag = f.waived ? 'ok  ' : f.tier.toUpperCase();
      const id = f.value && f.id !== 'buzzword' ? `${f.id}[${f.value}]` : f.id;
      console.log(`${tag.padEnd(4)}  ${id.padEnd(28)} ${f.file}:${f.line}  ${String(f.match).slice(0, 70)}${f.waived ? `  (waived: ${f.waived})` : ''}`);
    }
    const seen = new Set();
    const hints = live.filter((f) => !seen.has(f.id) && seen.add(f.id));
    if (hints.length) { console.log('\nFix hints'); for (const f of hints) console.log(`  ${f.id}: ${f.hint}`); }
    if (stacked.length) { console.log('\nStacked (3+ different soft tells in one file)'); for (const s of stacked) console.log(`  ${s.file}: ${s.ids.join(', ')}`); }
    console.log(`\nHard ${hard} · Soft ${soft} · Waived ${findings.length - live.length}${stacked.length ? ` · Stacked files ${stacked.length}` : ''}`);
    console.log('A clean scan is not a verdict: run the visual pass in references/slop-gate.md.');
  }
  return hard > 0 || soft > opt.maxSoft ? 1 : 0;
}

process.exitCode = main();
