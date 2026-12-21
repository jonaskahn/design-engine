#!/usr/bin/env node
// design-engine · fig-convert
// Turns a checked HTML preview into an OpenPencil `.fig` by conversion, never by redrawing it
// (library/openpencil.md → Convert). Node >= 18, no dependencies: the OpenPencil CLI does the import.
//
// Usage: node fig-convert.mjs <preview.html> [-o <screen.fig>] [--marked <copy.html>] [--modes <json>]
//                             [--design <DESIGN.md>] [--compare <html.png>] [--max-diff 0.02] [--json]
//   -o           the .fig to write (default: beside the HTML, same name)
//   --marked     a copy of the HTML with data-op-* marks added (library/openpencil.md → Mark components). It must
//                equal the HTML apart from those marks; the copy is what gets converted.
//   --modes      variable modes as OpenPencil takes them. Default: Light, plus Dark on `data-theme="dark"` when
//                DESIGN.md has `-dark` colors or the HTML sets `data-theme=dark`.
//   --compare    a screenshot of the HTML preview (the one the gate looked at), compared with the .fig drawn by
//                `openpencil export` at the same scale
//   --max-diff   share of pixels allowed to differ before the .fig is not verified (default 0.02)
//
// Steps: 1. `openpencil import --variables --modes … --components` into a temporary file.
//        2. Font gate: `openpencil fonts --json`; any substituted or unresolved face rejects the file.
//        3. The file moves into place. 4. With --compare: the pixel check.
// Exit code: 0 converted (and verified with --compare) · 1 import failed · 2 bad input · 3 no CLI (Not checked) ·
//            4 rejected: a font was replaced, no .fig written · 5 written but not verified: pixels differ.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { cli, bin } from './fig-tree.mjs';
import { decodePNG, comparePNG } from './png.mjs';

// The marks OpenPencil reads with --components (data-op-component, data-op-component-set, data-op-instance, …).
const MARK = /\s+data-op-[\w-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g;
export const unmarked = (html) => html.replace(MARK, '');
export const markCount = (html) => (html.match(/\sdata-op-component(?:-set)?\s*=/g) || []).length;

// Light, plus Dark when the design ships a dark theme the preview switches with data-theme.
export function defaultModes(html, designText) {
  const dark = /^\s+[\w-]+-dark\s*:/m.test(designText || '') || /data-theme\s*=\s*["']?dark|\[data-theme=["']?dark/.test(html);
  return dark ? [{ name: 'Light', rootAttributes: { 'data-theme': 'light' } }, { name: 'Dark', rootAttributes: { 'data-theme': 'dark' } }] : [{ name: 'Light' }];
}

// Where to get a font the converter could not load.
export function fontFix(family) {
  if (/^(?:SF Pro|SF Compact|SF Mono|New York)\b/i.test(family)) return `install ${family} from https://developer.apple.com/fonts/ (macOS), then convert again`;
  if (/^Segoe\b/i.test(family)) return `${family} ships with Windows: convert on Windows, or use a web font the HTML loads`;
  return `install ${family} on this machine, or load it as a web font the HTML links, then convert again`;
}

function main() {
  const args = process.argv.slice(2);
  const opt = { html: null, out: null, marked: null, modes: null, design: null, compare: null, maxDiff: 0.02, json: false };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '-o' || a === '--out') opt.out = args[++i];
    else if (a === '--marked') opt.marked = args[++i];
    else if (a === '--modes') opt.modes = args[++i];
    else if (a === '--design') opt.design = args[++i];
    else if (a === '--compare') opt.compare = args[++i];
    else if (a === '--max-diff') opt.maxDiff = Number(args[++i]);
    else if (a === '--json') opt.json = true;
    else if (a === '-h' || a === '--help') { console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 22).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); return 0; }
    else opt.html = a;
  }
  const say = (report, code) => {
    if (opt.json) console.log(JSON.stringify(report, null, 2));
    else for (const line of report.lines) console.log(line);
    return code;
  };
  if (!opt.html || !existsSync(opt.html)) { console.error(`usage: node fig-convert.mjs <preview.html> [-o screen.fig]${opt.html ? ` · cannot read ${opt.html}` : ''}`); return 2; }
  if (!(opt.maxDiff >= 0 && opt.maxDiff <= 1)) { console.error('--max-diff must be a share from 0 to 1'); return 2; }
  const html = readFileSync(opt.html, 'utf8');
  let source = opt.html;
  if (opt.marked) {
    if (!existsSync(opt.marked)) { console.error(`--marked: cannot read ${opt.marked}`); return 2; }
    if (unmarked(readFileSync(opt.marked, 'utf8')) !== unmarked(html)) {
      console.error(`--marked: ${opt.marked} changes more than data-op-* marks. Mark a fresh copy of ${opt.html}; never edit the checked preview.`);
      return 2;
    }
    source = opt.marked;
  }
  const out = resolve(opt.out || join(dirname(opt.html), `${basename(opt.html, extname(opt.html))}.fig`));
  const designPath = opt.design || ['DESIGN.md', 'docs/DESIGN.md', 'design/DESIGN.md'].find((p) => existsSync(p));
  let modes;
  try { modes = opt.modes ? JSON.parse(opt.modes) : defaultModes(html, designPath ? readFileSync(designPath, 'utf8') : ''); } catch { console.error('--modes is not JSON'); return 2; }
  const report = { input: opt.html, converted: source, output: out, modes: modes.map((m) => m.name), components: markCount(readFileSync(source, 'utf8')), fonts: null, pixels: null, status: null, lines: [] };

  mkdirSync(dirname(out), { recursive: true });
  const work = mkdtempSync(join(dirname(out), '.design-engine-convert-'));
  try {
    const temp = join(work, basename(out));
    const imp = cli(['import', source, '-o', temp, '--variables', '--modes', JSON.stringify(modes), '--components', '--json']);
    if (!imp) { report.status = 'not checked'; report.lines.push(`Not checked: no OpenPencil CLI (${bin()}). The HTML preview stays the mockup.`); return say(report, 3); }
    if (imp.status !== 0 || !existsSync(temp)) { report.status = 'failed'; report.lines.push(`Import failed: ${(imp.stderr || imp.stdout).trim().split('\n')[0] || `exit ${imp.status}`}. The HTML preview stays the mockup.`); return say(report, 1); }

    // Font gate: a replaced font draws another face silently; that file is never delivered.
    const f = cli(['fonts', temp, '--json']);
    let fonts;
    try { fonts = JSON.parse(f.stdout); } catch { report.status = 'failed'; report.lines.push('Font check failed: `openpencil fonts --json` gave no JSON. The HTML preview stays the mockup.'); return say(report, 1); }
    const faces = fonts.faces || [];
    const replaced = faces.filter((x) => x.status === 'substituted' || x.status === 'unresolved');
    const saved = faces.filter((x) => x.status === 'saved-glyphs');
    report.fonts = { faces: faces.length, replaced: replaced.map((x) => ({ family: x.family, style: x.style, substitute: x.substituteFamily, layers: (x.nodeIds || []).length, fix: fontFix(x.family) })), savedGlyphs: saved.map((x) => `${x.family} ${x.style}`) };
    if (replaced.length) {
      report.status = 'rejected';
      report.lines.push(`Rejected: ${replaced.length} font face(s) replaced, so no .fig was written.`);
      for (const r of report.fonts.replaced) report.lines.push(`  ${r.family} ${r.style} → ${r.substitute || 'nothing'} on ${r.layers} layer(s): ${r.fix}`);
      return say(report, 4);
    }
    renameSync(temp, out);
    report.lines.push(`Converted ${opt.html}${source !== opt.html ? ` (marked copy ${source})` : ''} → ${out} · modes ${report.modes.join(', ')} · ${report.components} marked component(s) · ${faces.length} font face(s), none replaced`);
    for (const s of saved) report.lines.push(`  Note: ${s} draws from saved glyphs; install it to edit that text.`);

    if (!opt.compare) { report.status = 'converted'; report.lines.push('Pixel check not run (no --compare): the .fig is converted, not verified.'); return say(report, 0); }
    const png = join(work, 'fig.png');
    const ex = cli(['export', out, '-f', 'png', '-s', '1', '-o', png]);
    if (!ex || ex.status !== 0 || !existsSync(png)) { report.status = 'not verified'; report.lines.push('Not verified: `openpencil export` gave no image to compare.'); return say(report, 5); }
    let cmp;
    try { cmp = comparePNG(decodePNG(readFileSync(opt.compare)), decodePNG(readFileSync(png))); } catch (e) { report.status = 'not verified'; report.lines.push(`Not verified: ${e.message}.`); return say(report, 5); }
    report.pixels = { share: Number(cmp.share.toFixed(4)), max: opt.maxDiff, sizes: cmp.sizes, sizeMismatch: cmp.sizeMismatch };
    const ok = !cmp.sizeMismatch && cmp.share <= opt.maxDiff;
    report.status = ok ? 'verified' : 'not verified';
    report.lines.push(`${ok ? 'Verified' : 'Not verified'}: ${(cmp.share * 100).toFixed(1)}% of pixels differ (limit ${(opt.maxDiff * 100).toFixed(1)}%) · HTML ${cmp.sizes[0].join('×')} · .fig ${cmp.sizes[1].join('×')}${cmp.sizeMismatch ? ' · sizes differ' : ''}`);
    return say(report, ok ? 0 : 5);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) process.exitCode = main();
