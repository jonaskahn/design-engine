#!/usr/bin/env node
// Regression check for extras/scripts/probe/ (the rendered checks).
// Run from anywhere: node evals/probe/check.mjs
// The records are hand-written (make-fixtures.mjs), so this tests the checks, not the collector: collect.mjs
// needs a browser and is checked by `node --check` here and by a real run where Playwright has one.
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const kit = join(here, '..', '..', 'extras', 'scripts', 'probe');
const { checkRecord } = await import(join(kit, 'run.mjs'));
const rec = (f) => JSON.parse(readFileSync(join(here, f), 'utf8'));

const cases = [
  // The bug: `.app button { padding: 0 }` beats the components. Icon button glyph on the edge (4 sides), text
  // button and the centred flex:1 CTA with no guaranteed inset (2 sides each), the reset named as the cause (6),
  // FAB on the toast and the toast in the home indicator area, a clipped label, a 40pt and a 28pt target, a faint
  // caption; Soft: the pile layer, one topic padded twice as wide, the topic that lost its fill, the inline bottom.
  { name: 'bug: reset beats components (iOS)', file: 'before.json', expected: { floor: 3, hard: 17, soft: 4 },
    checks: { inset: 8, cascade: 7, floating: 2, fit: 1, target: 2, contrast: 1, 'layer-contrast': 1, consistency: 1, 'cascade-inline': 1 } },
  // The same screen fixed at the source: nothing left.
  { name: 'fixed at the source (iOS)', file: 'after.json', expected: { floor: 0, hard: 0, soft: 0 }, checks: {} },
  // A deliberate outlier recorded with a reason is not reported; one without a reason still is.
  { name: 'exception with a reason', file: 'before.json', spec: { exceptions: [{ check: 'consistency', sel: 'main.app > button.topic.on:nth(3)', reason: 'the featured topic is wider on purpose' }, { check: 'cascade-inline', sel: 'main.app > button.fab' }] },
    expected: { floor: 3, hard: 17, soft: 3 }, checks: { consistency: 0, 'cascade-inline': 1 } },
  // A Hard finding is not lifted by a spec exception unless its source is the user or a locked design.
  { name: 'Hard exception needs source user', file: 'before.json', spec: { exceptions: [{ check: 'floating', sel: 'div.toast', reason: 'brief says so' }] },
    expected: { floor: 3, hard: 17, soft: 4 }, checks: { floating: 2 } },
  // Android table: 16dp sides under the 24dp button (Soft), the icon side at 16 allowed, a lopsided 12 / 28.
  { name: 'platform table (Android)', file: 'android.json', expected: { floor: 0, hard: 0, soft: 4 },
    checks: { inset: 3, 'inset-balance': 1 } },
];

let failed = false;
for (const c of cases) {
  const out = checkRecord(rec(c.file), c.spec || {});
  const got = { floor: 0, hard: 0, soft: 0 };
  const byCheck = {};
  for (const f of out) { got[f.tier] = (got[f.tier] || 0) + 1; byCheck[f.check] = (byCheck[f.check] || 0) + 1; }
  const ok = ['floor', 'hard', 'soft'].every((t) => got[t] === c.expected[t]) && Object.entries(c.checks).every(([k, v]) => (byCheck[k] || 0) === v);
  if (!ok) failed = true;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${c.name}  expected ${JSON.stringify(c.expected)}  got ${JSON.stringify(got)}${ok ? '' : `  by check ${JSON.stringify(byCheck)}`}`);
}

// what lies on a control: a bar is Hard, a dialog is nothing, a badge on the corner is ◐
for (const [i, want] of [['hard'], [], ['cal']].entries()) {
  const r = rec('covered.json')[i], got = checkRecord(r).map((f) => f.tier);
  const ok = String(got) === String(want);
  if (!ok) failed = true;
  console.log(`${ok ? 'PASS' : 'FAIL'}  covered: ${r.state}  expected [${want}]  got [${got}]`);
}

// the runner, with no page rendered, must say so and never report a pass
const outDir = mkdtempSync(join(tmpdir(), 'de-probe-eval-'));
let status = 0, text = '';
try { text = execFileSync(process.execPath, [join(kit, 'run.mjs'), '--records', join(here, 'after.json'), '--out', outDir], { encoding: 'utf8' }); } catch (e) { status = e.status; text = e.stdout; }
rmSync(outDir, { recursive: true, force: true });
const honest = /Not checked on screen/.test(text) && !/\bpass(es|ed)?\b/i.test(text);
if (!honest) failed = true;
console.log(`${honest ? 'PASS' : 'FAIL'}  records run says "Not checked on screen" and never "passes" (exit ${status})`);

// a picture of another screen: code 3 and the reason, whatever the checks would say
const { checkRecords } = await import(join(kit, 'run.mjs'));
for (const r of rec('pictures.json')) {
  const out = mkdtempSync(join(tmpdir(), 'de-probe-eval-')), want = r.state === 'normal' ? 0 : 3;
  const code = checkRecords(r, {}, { out, quiet: true });
  const { broken } = JSON.parse(readFileSync(join(out, 'summary.json'), 'utf8'));
  rmSync(out, { recursive: true, force: true });
  const ok = code === want && broken.length === (want ? 1 : 0);
  if (!ok) failed = true;
  console.log(`${ok ? 'PASS' : 'FAIL'}  picture: ${r.state}  expected ${want}  got ${code}${broken.length ? `  ${broken[0].text}` : ''}`);
}

process.exit(failed ? 1 : 0);
