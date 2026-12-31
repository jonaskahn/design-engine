// Every taste-number table the scanner prints says where its values come from (docs/sources/numbers.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FILES, motionFile, numbersFile, tables as fromScanner } from '../scripts/numbers.mjs';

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

test('the numbers in the text are the scanner\'s own', () => {
  const t = fromScanner(), text = readFileSync(FILES.numbers, 'utf8'), motion = readFileSync(FILES.motion, 'utf8');
  const again = 'run: node scripts/numbers.mjs';
  assert.equal(text, numbersFile(t), again);
  assert.equal(motion, motionFile(motion, t), again);
  for (const step of ['xs', 'sm', 'md', 'lg', 'xl']) assert.match(motion, new RegExp(`--motion-duration-${step}: ${t.MOTION.web[step]}ms;`));
  for (const name of Object.keys(t)) assert.ok(text.includes(`\`${name}`), `${name} is written out`);
  assert.doesNotMatch(text, /undefined|NaN|\[object/);
  assert.ok(Buffer.byteLength(text) <= 2048, 'small enough to load with every job');
});
