#!/usr/bin/env node
// Regression check for skills/design-engine/scripts/slop-scan.mjs.
// Run from anywhere: node evals/scanner/check.mjs
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const scanner = join(here, '..', '..', 'skills', 'design-engine', 'scripts', 'slop-scan.mjs');
const expected = { floor: 13, hard: 27, soft: 35, calibrating: 5, waived: 9, stacked: 3 };

let out;
try {
  out = execFileSync(process.execPath, [scanner, 'src', 'native', '--json'], { cwd: here, encoding: 'utf8' });
} catch (e) {
  out = e.stdout; // exit 1 is expected: the fixture contains floor and Hard findings
}
const r = JSON.parse(out);
const got = { floor: r.floor, hard: r.hard, soft: r.soft, calibrating: r.calibrating, waived: r.waived, stacked: r.stacked.length };
const ok = Object.keys(expected).every((k) => expected[k] === got[k]);
console.log(`${ok ? 'PASS' : 'FAIL'}  expected ${JSON.stringify(expected)}  got ${JSON.stringify(got)}`);
process.exitCode = ok ? 0 : 1;
