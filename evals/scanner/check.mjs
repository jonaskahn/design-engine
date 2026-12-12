#!/usr/bin/env node
// Regression check for skills/design-engine/scripts/slop-scan.mjs.
// Run from anywhere: node evals/scanner/check.mjs
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const scanner = join(here, '..', '..', 'skills', 'design-engine', 'scripts', 'slop-scan.mjs');
const expected = { hard: 12, soft: 20, waived: 8, stacked: 2 };

let out;
try {
  out = execFileSync(process.execPath, [scanner, 'src', 'native', '--json'], { cwd: here, encoding: 'utf8' });
} catch (e) {
  out = e.stdout; // exit 1 is expected: the fixture contains Hard tells
}
const r = JSON.parse(out);
const got = { hard: r.hard, soft: r.soft, waived: r.waived, stacked: r.stacked.length };
const ok = Object.keys(expected).every((k) => expected[k] === got[k]);
console.log(`${ok ? 'PASS' : 'FAIL'}  expected ${JSON.stringify(expected)}  got ${JSON.stringify(got)}`);
process.exitCode = ok ? 0 : 1;
