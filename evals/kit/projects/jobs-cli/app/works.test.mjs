import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = (file) => fileURLToPath(new URL(file, import.meta.url));
const run = (...args) => spawnSync(process.execPath, [here('jobs.mjs'), ...args], { encoding: 'utf8' });

test('lists every job with its state', () => {
  const { stdout } = run(here('nightly.json'));
  for (const [name, state] of [['backup', 'done'], ['send-invoices', 'done'], ['cleanup', 'waiting']]) assert.match(stdout, new RegExp(`${name}\\s*${state}`));
});
test('no file: says how to use it and ends with 2', () => {
  const r = run();
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Usage/);
});
