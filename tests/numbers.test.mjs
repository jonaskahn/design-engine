// Every taste-number table the scanner prints says where its values come from (docs/sources/numbers.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = execFileSync(process.execPath, [join(root, 'skills/design-engine/scripts/slop-scan.mjs'), '--tables'], { encoding: 'utf8' });
const tables = Object.fromEntries(out.split('\n').map((l) => /^([A-Z]+)\s+(\{.*\})$/.exec(l)).filter(Boolean).map((m) => [m[1], JSON.parse(m[2])]));
const doc = readFileSync(join(root, 'docs/sources/numbers.md'), 'utf8');

test('every scanner table has a labelled origin', () => {
  assert.ok(Object.keys(tables).length >= 9);
  const rows = doc.split('\n').filter((l) => /^\| `/.test(l));
  for (const name of Object.keys(tables)) assert.ok(rows.some((r) => r.split('|')[1].includes(`\`${name}\``)), `${name} has no row`);
  for (const r of rows) assert.match(r.split('|')[3], /^ (official|research|opinion) $/, r);
});

test('platforms that set their own line length keep it', () => {
  assert.deepEqual(tables.MEASURE.maxChBy, { android: 75, kde: 85 });
});
