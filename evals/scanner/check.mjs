#!/usr/bin/env node
// Regression check for skills/design-engine/scripts/slop-scan.mjs.
// Run from anywhere: node evals/scanner/check.mjs
import { execFileSync } from 'node:child_process';
import { dirname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const scanner = join(here, '..', '..', 'skills', 'design-engine', 'scripts', 'slop-scan.mjs');
const samples = ['variants', 'src/Icons.tsx', 'native/Icons.swift', 'native/Icons.kt', 'native/icons.dart', '--json'];
// Each case: scanner arguments and the counts they must produce.
const cases = [
  // invented-proof is a floor; generic-error (UX-H5) and div-button (UX-H3) are hard. The ledger's
  // `confirmshaming` line has source `brief`, so it waives nothing (only user or locked lift a Hard rule).
  { name: 'source only', args: ['src', 'native', '--json'], expected: { floor: 17, hard: 22, soft: 51, calibrating: 18, waived: 7, stacked: 3 } },
  // the rendered values in measures.json add five calibrating findings: tight-padding, small-text, tight-leading, pure-black-white, group-gap
  { name: 'with --measures', args: ['src', 'native', '--measures', 'measures.json', '--json'], expected: { floor: 17, hard: 22, soft: 51, calibrating: 23, waived: 7, stacked: 3 } },
  // the same measures at compact density: the card, the text, the leading, and the pure pair still miss, but the 20px group gap now meets the compact ratio
  { name: 'compact density', args: ['src', 'native', '--measures', 'measures.json', '--density', 'compact', '--json'], expected: { floor: 17, hard: 22, soft: 51, calibrating: 22, waived: 7, stacked: 3 } },
  // Same controls and rows in all four cases. The stack inputs have exactly three and four distinct soft tells.
  { name: 'project defaults', args: samples, expected: { floor: 0, hard: 0, soft: 20, stacked: 2, icons: 'balanced', dividers: 0 } },
  { name: 'strict borders', args: [...samples, '--design', 'variants/strict/DESIGN.md'], expected: { floor: 0, hard: 4, soft: 16, stacked: 2, icons: 'essential', dividers: 4 } },
  { name: 'bold range', args: [...samples, '--design', 'variants/bold/DESIGN.md'], expected: { floor: 0, hard: 0, soft: 20, stacked: 1, icons: 'rich', dividers: 0 } },
  // Per-surface range: a Bold screen file inside a project with no Range line, and the one-run overrides.
  { name: 'screen range', args: [...samples, '--screen', 'screens/landing.md'], expected: { floor: 0, hard: 0, soft: 20, stacked: 1, icons: 'balanced', dividers: 0, range: 'bold' } },
  { name: 'range flag', args: [...samples, '--range', 'bold'], expected: { floor: 0, hard: 0, soft: 20, stacked: 1, icons: 'balanced', dividers: 0, range: 'bold' } },
  { name: 'range flag beats project', args: [...samples, '--design', 'variants/bold/DESIGN.md', '--range', 'safe'], expected: { floor: 0, hard: 0, soft: 20, stacked: 2, icons: 'rich', dividers: 0, range: 'safe' } },
  { name: 'no optional icons', args: [...samples, '--design', 'variants/none/DESIGN.md'], expected: { floor: 0, hard: 0, soft: 7, stacked: 2, icons: 'none', dividers: 0 } },
  // Layout: one 900px media query in CSS and one in a Tailwind variant sit off `settings.breakpoints`. Against the
  // baseline, the header grew above the change, `main` (holds the change) got wider, and a region vanished. The
  // region inside the change, the footer pushed down below it, and the nav beside it are not drift.
  { name: 'layout drift', args: ['layout/src', '--design', 'layout/DESIGN.md', '--measures', 'layout/after.json', '--baseline', 'layout/before.json', '--json'], expected: { floor: 0, hard: 0, soft: 2, calibrating: 3, waived: 0, stacked: 0 },
    drift: ['header at 1280px: height 56→72', 'main at 1280px: width 960→1100', 'promo at 1280px is gone'] },
  // 5.2.0: what the first view shows. 14 rows before and 7 after is one finding; 13 after is none.
  { name: 'first view, loss', args: ['layout/src', '--design', 'layout/DESIGN.md', '--measures', 'layout/view-loss.json', '--baseline', 'layout/view-before.json', '--json'], expected: { floor: 0, hard: 0, soft: 2, calibrating: 1, waived: 0, stacked: 0 },
    ids: ['first-view-loss', 'off-scale-breakpoint', 'off-scale-breakpoint'] },
  { name: 'first view, kept', args: ['layout/src', '--design', 'layout/DESIGN.md', '--measures', 'layout/view-kept.json', '--baseline', 'layout/view-before.json', '--json'], expected: { floor: 0, hard: 0, soft: 2, calibrating: 0, waived: 0, stacked: 0 } },
  // Native previews (platforms/device-frames.md, elements/icons.md → Per target). With `icon-set: platform`, Phosphor as the iOS
  // stand-in beside Material Symbols on Android is one set per target, not a mix. ◐ nowrap-no-overflow: the iOS `.btn`
  // keeps one line with no ellipsis (the Android one truncates). Hard platform-icon-leak (idiom leakage): a Material Symbols path
  // (viewBox 0 -960 960 960) inside the iOS frame. The measures add two targets under their platform's row (a 32 pt
  // iOS glass button, a 40 dp Android chip) and one label spilling 18px; a 36 pt button with a 44 pt ::after hit
  // area, a 48 dp icon button, a 24 px web link and a 1px rounding overflow pass.
  { name: 'native preview', args: ['preview/ios.html', 'preview/android.html', '--design', 'preview/DESIGN.md', '--platform', 'ios', '--measures', 'preview/measures.json', '--json'], expected: { floor: 0, hard: 1, soft: 0, calibrating: 4, waived: 0, stacked: 0 },
    ids: ['content-overflow', 'nowrap-no-overflow', 'platform-icon-leak', 'rendered-target', 'rendered-target'] },
  // 3.3.0: the same previews under `look: custom`. Idiom is judged only under a native look, so the Material path in
  // the iOS frame is reported, not counted (extras/checks/review/native.md → Layers).
  { name: 'native preview, own system', args: ['preview/ios.html', 'preview/android.html', '--design', 'preview/custom/DESIGN.md', '--platform', 'ios', '--measures', 'preview/measures.json', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 4, waived: 1, stacked: 0 },
    ids: ['content-overflow', 'nowrap-no-overflow', 'rendered-target', 'rendered-target'] },
  // The same previews under a project with one set for the whole product: two sets is Hard again.
  { name: 'native preview, one set', args: ['preview/ios.html', 'preview/android.html', '--platform', 'ios', '--json'], expected: { floor: 0, hard: 2, soft: 0, calibrating: 1, waived: 0, stacked: 0 },
    ids: ['mixed-icon-sets', 'nowrap-no-overflow', 'platform-icon-leak'] },
  // 3.1.1: under `icon-set: platform` the native previews are left out of the set count, but a web target still
  // keeps one set: Lucide beside Heroicons on the web page is Hard, and Lucide with no web set recorded is icon-reflex.
  { name: 'platform sets, web target', args: ['preview/ios.html', 'preview/android.html', 'targets/web.html', '--design', 'preview/DESIGN.md', '--json'], expected: { floor: 0, hard: 2, soft: 1, calibrating: 1, waived: 0, stacked: 0 },
    ids: ['icon-reflex', 'mixed-icon-sets', 'nowrap-no-overflow', 'platform-icon-leak'] },
  // 3.1.1: a stack that starts with the platform's system face (GNOME's "Adwaita Sans", Inter, …) is not font-reflex;
  // Inter picked first on a web page still is.
  { name: 'platform font stack', args: ['targets/gnome.css', '--json'], expected: { floor: 0, hard: 0, soft: 1, calibrating: 0, waived: 0, stacked: 0 },
    ids: ['font-reflex'] },
  // 5.1.0: faults the code already shows, each with its look-alikes in the good folder: focus given back another way, large
  // or switched-off text, pictures that a script or a template fills, a part that starts at h4, a scrim.
  { name: 'clear faults', args: ['faults/orders.css', 'faults/orders.html', 'faults/Orders.tsx', 'faults/Hero.swift', 'faults/hero.dart', 'faults/Close.kt', '--design', 'faults/DESIGN.md', '--json'], expected: { floor: 1, hard: 0, soft: 0, calibrating: 13, waived: 0, stacked: 0 },
    ids: ['gray-on-color', 'icon-no-name', 'low-contrast', 'low-contrast', 'missing-image', 'native-gradient', 'native-gradient', 'no-focus-style', 'no-focus-style', 'off-token-color', 'skipped-heading', 'table-basics', 'table-basics', 'table-basics'] },
  { name: 'their look-alikes', args: ['faults/good', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 0, waived: 0, stacked: 0 } },
  // 5.1.0: habits that rules/anti-slop.md names. The good folder: tabs, tree lines, focus, dialogs, canvases, a comic button, an account number.
  { name: 'habits', args: ['habits/landing.css', 'habits/landing.html', '--design', 'habits/DESIGN.md', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 16, waived: 0, stacked: 0 },
    ids: ['buzzword', 'cream-page', 'dash-heavy', 'drawn-stripe', 'drawn-stripe', 'grid-background', 'hairline-shadow', 'hard-shadow', 'huge-heading', 'italic-word', 'letter-spacing', 'long-capitals', 'marquee-band', 'nested-cards', 'numbered-labels', 'wavy-cutout'] },
  // 5.4.4: a headline of 51 px over section headings of 56 px on a small laptop, out of sight behind two variables, a clamp() and a width.
  // The good folder: a clear step, a large quote, a dialog, sizes for print and for very wide windows, an app title of 20 px.
  { name: 'flat headline', args: ['habits/headline.html', '--design', 'habits/DESIGN.md', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 1, waived: 0, stacked: 0 },
    ids: ['flat-headline'] },
  { name: 'habits, look-alikes', args: ['habits/good', '--design', 'habits/DESIGN.md', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 0, waived: 0, stacked: 0 } },
  // 5.3.0: apps made for one screen size, old imports. Each project stands alone, because a rule reads its version and whether
  // any file has a wide layout. The good folder: a wide rail, a capped form, a game, a video, an icon font, an older Expo and Flutter.
  { name: 'one fixed screen', args: ['apps/bad', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 11, waived: 0, stacked: 0 },
    ids: ['custom-live-update', 'layout-from-device', 'locked-screen', 'locked-screen', 'old-import', 'old-import', 'one-transition', 'phone-only-nav', 'stretched-control', 'text-scale-off', 'widget-corner'] },
  { name: 'one fixed screen, look-alikes', args: ['apps/good', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 0, waived: 0, stacked: 0 } },
  // 5.1.0: wording in translation files (one finding a key), German where the file says so, and filler text. One key with an
  // English form that was known before is Hard; the new forms are Soft, filler text and German links are reported.
  { name: 'texts', args: ['texts/Localizable.xcstrings', 'texts/app_de.arb', 'texts/Strings.resx', 'texts/messages.po', 'texts/seite.html', '--design', 'texts/DESIGN.md', '--json'], expected: { floor: 0, hard: 1, soft: 7, calibrating: 2, waived: 0, stacked: 0 } },
  { name: 'texts, look-alikes', args: ['texts/good', '--design', 'texts/DESIGN.md', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 0, waived: 0, stacked: 0 } },
  // 5.1.0: code against DESIGN.md. Two files with stray colors, corners, sizes and one font; the good folder holds the same colors in other formats,
  // see-through ones, a dark theme that DESIGN.md does not describe, a chart, a logo, a theme file, inner corners, pills, icon and code fonts.
  { name: 'off DESIGN.md', args: ['drift/orders.css', 'drift/OrderRow.tsx', '--design', 'drift/DESIGN.md', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 7, waived: 0, stacked: 0 },
    ids: ['off-token-color', 'off-token-color', 'off-token-font', 'off-token-radius', 'off-token-radius', 'off-token-size', 'off-token-size'] },
  // the same four in Swift, Kotlin, Dart and XAML: one bad file each; the good folder has system styles, named values, an icon size and a theme file
  ...['OrderRow.swift', 'OrderRow.kt', 'order_row.dart', 'OrderRow.xaml'].map((f) => ({ name: `off DESIGN.md, ${f}`, args: [`drift/native/${f}`, '--design', 'drift/DESIGN.md', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 4, waived: 0, stacked: 0 },
    ids: ['off-token-color', 'off-token-font', 'off-token-radius', 'off-token-size'] })),
  { name: 'on DESIGN.md', args: ['drift/good', 'drift/native/good', '--design', 'drift/DESIGN.md', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 0, waived: 0, stacked: 0 } },
  // Responsive web (platforms/web/responsive.md). Static: a 100vh hero with no dvh, row actions shown on hover only, a
  // 520px fixed width and a Tailwind min-w-[640px] with no max width (the 480px search with max-width: 100% passes).
  // The --viewports measures add sideways scroll at 360px, a 142-character line at 1920px and a header label
  // spilling at 360px; the page at 1280px and the 72-character line at 1280px pass. icon-missing: the search input.
  { name: 'responsive web', args: ['responsive/page.html', '--measures', 'responsive/measures.json', '--json'], expected: { floor: 0, hard: 0, soft: 1, calibrating: 7, waived: 0, stacked: 0 },
    ids: ['content-overflow', 'fixed-wide-width', 'fixed-wide-width', 'hover-only', 'icon-missing', 'long-line', 'page-overflow', 'vh-no-dvh'] },  // Cascade (rules/build.md → Screen is the truth). The reset `.app button { padding: 0; background: none }` is (0,1,1)
  // and beats every one-class component: .btn, .icon-btn, .topic, .fab and the centred flex:1 .cta (whose equal empty
  // sides hide the zero padding on screen) each lose their padding (Hard cascade-floor) and their background
  // (◐ cascade-override). The FAB's inline `bottom` beats its own rule (◐ inline-override). `.ok` sits outside `.app`
  // under a :where() reset, so it is not paired. The reset's own zero padding stays ◐ tight-padding.
  { name: 'cascade reset beats components', args: ['cascade/reset.html', '--design', 'cascade/DESIGN.md', '--json'], expected: { floor: 0, hard: 5, soft: 0, calibrating: 7, waived: 0, stacked: 0 },
    ids: ['cascade-floor', 'cascade-floor', 'cascade-floor', 'cascade-floor', 'cascade-floor', 'cascade-override', 'cascade-override', 'cascade-override', 'cascade-override', 'cascade-override', 'inline-override', 'tight-padding'] },
  // The same page fixed at the source: the reset is scoped with :where() and the inline `bottom` is gone. Only the
  // reset's own ◐ tight-padding is left.
  { name: 'cascade fixed at the source', args: ['cascade/fixed.html', '--design', 'cascade/DESIGN.md', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 1, waived: 0, stacked: 0 },
    ids: ['tight-padding'] },
  // A sheet with no markup: `button { padding: 0 !important }` beats `.chip` (button-like name); `.panel` is not paired.
  { name: 'cascade !important, no markup', args: ['cascade/global.css', '--design', 'cascade/DESIGN.md', '--json'], expected: { floor: 0, hard: 1, soft: 0, calibrating: 1, waived: 0, stacked: 0 },
    ids: ['cascade-floor', 'tight-padding'] },
  // Stacked layers (the "pile"): two layers under 3:1 against what is behind them, edge included; a layer whose edge
  // reaches 3:1 and a white sheet on a dark scrim pass.
  { name: 'layer contrast', args: ['cascade/fixed.html', '--design', 'cascade/DESIGN.md', '--measures', 'cascade/measures.json', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 3, waived: 0, stacked: 0 },
    ids: ['layer-contrast', 'layer-contrast', 'tight-padding'] },
  // 5.4.3: too plain. The main button, the text and the top bar share one ink, and a row without an edge is 1.04:1 against its page.
  // Each look-alike is its own project, because the page color and the text color are read across all files.
  { name: 'too plain', args: ['plain/board.css', '--design', 'habits/DESIGN.md', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 2, waived: 0, stacked: 0 },
    ids: ['action-is-ink', 'faint-layer'] },
  ...['black-button.css', 'dark-bar.css', 'card-head.css', 'edged.css', 'zebra.css', 'inside.html'].map((f) => ({ name: `too plain, look-alike ${f}`, args: [`plain/good/${f}`, '--design', 'habits/DESIGN.md', '--json'], expected: { floor: 0, hard: 0, soft: 0, calibrating: 0, waived: 0, stacked: 0 } })),
  // Colors behind names: a pair two steps deep, a pair that is pure only in the dark theme, a purple gradient.
  { name: 'color variables', args: ['vars/bad.css', '--design', 'layout/DESIGN.md', '--json'], expected: { floor: 0, hard: 0, soft: 1, calibrating: 1, waived: 0, stacked: 0 },
    ids: ['pure-black-white', 'purple-gradient'] },
];

let failed = false;
for (const c of cases) {
  let out, status = 0;
  try {
    out = execFileSync(process.execPath, [scanner, ...c.args], { cwd: here, encoding: 'utf8' });
  } catch (e) {
    if (e.status !== 1) throw e;
    status = e.status;
    out = e.stdout;
  }
  const r = JSON.parse(out);
  const got = { floor: r.floor, hard: r.hard, soft: r.soft, calibrating: r.calibrating, waived: r.waived, stacked: r.stacked.length };
  if (c.expected.range) got.range = r.range;
  if (c.expected.icons) {
    got.icons = r.icons;
    got.dividers = r.findings.filter(f => f.id === 'one-sided-divider' && !f.waived).length;
    // Check actual control locations, not just totals: e.g. a glyph missed on
    // one button must not cancel out a false positive on its neighbour.
    const locations = r.findings.filter(f => f.id === 'icon-missing' && !f.waived).map(f => `${f.file.split(sep).join('/')}:${f.line}`).sort();
    const expected = c.expected.icons === 'none' ? [] : [
      'src/Icons.tsx:3', 'src/Icons.tsx:5', 'src/Icons.tsx:6', 'native/Icons.swift:1', 'native/Icons.swift:4',
      'native/Icons.kt:1', 'native/Icons.kt:8', 'native/icons.dart:1', 'native/icons.dart:4',
    ];
    if (['balanced', 'rich'].includes(c.expected.icons)) expected.push('src/Icons.tsx:8', 'native/Icons.swift:5', 'native/Icons.kt:5', 'native/icons.dart:5');
    if (locations.join() !== expected.sort().join()) { console.error(`FAIL  ${c.name}: icon locations`, locations); failed = true; }
  }
  if (c.drift) {
    const drift = r.findings.filter((f) => f.id === 'layout-drift').map((f) => f.match).sort();
    if (drift.join() !== [...c.drift].sort().join()) { console.error(`FAIL  ${c.name}: drift`, drift); failed = true; }
  }
  if (c.ids) {
    const ids = r.findings.filter((f) => !f.waived).map((f) => f.id).sort();
    if (ids.join() !== [...c.ids].sort().join()) { console.error(`FAIL  ${c.name}: ids`, ids); failed = true; }
  }
  const ok = status === Number(c.expected.hard + c.expected.floor > 0) && Object.keys(c.expected).every((k) => c.expected[k] === got[k]);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${c.name}  expected ${JSON.stringify(c.expected)}  got ${JSON.stringify(got)}`);
  if (!ok) failed = true;
}
process.exitCode = failed ? 1 : 0;
