#!/usr/bin/env node
// Regression check for skills/design-engine/scripts/slop-scan.mjs.
// Run from anywhere: node evals/scanner/check.mjs
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const scanner = join(here, '..', '..', 'skills', 'design-engine', 'scripts', 'slop-scan.mjs');
// Each case: scanner arguments and the counts they must produce.
const cases = [
  { name: 'source only', args: ['src', 'native', '--json'], expected: { floor: 13, hard: 29, soft: 35, calibrating: 16, waived: 7, stacked: 3 } },
  // the rendered values in measures.json add five calibrating findings: tight-padding, small-text, tight-leading, pure-black-white, group-gap
  { name: 'with --measures', args: ['src', 'native', '--measures', 'measures.json', '--json'], expected: { floor: 13, hard: 29, soft: 35, calibrating: 21, waived: 7, stacked: 3 } },
  // the same measures at compact density: the card, the text, the leading, and the pure pair still miss, but the 20px group gap now meets the compact ratio
  { name: 'compact density', args: ['src', 'native', '--measures', 'measures.json', '--density', 'compact', '--json'], expected: { floor: 13, hard: 29, soft: 35, calibrating: 20, waived: 7, stacked: 3 } },
];

let failed = false;
for (const c of cases) {
  let out;
  try {
    out = execFileSync(process.execPath, [scanner, ...c.args], { cwd: here, encoding: 'utf8' });
  } catch (e) {
    out = e.stdout; // exit 1 is expected: the fixture contains floor and Hard findings
  }
  const r = JSON.parse(out);
  const got = { floor: r.floor, hard: r.hard, soft: r.soft, calibrating: r.calibrating, waived: r.waived, stacked: r.stacked.length };
  const ok = Object.keys(c.expected).every((k) => c.expected[k] === got[k]);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${c.name}  expected ${JSON.stringify(c.expected)}  got ${JSON.stringify(got)}`);
  if (!ok) failed = true;
}
process.exitCode = failed ? 1 : 0;
