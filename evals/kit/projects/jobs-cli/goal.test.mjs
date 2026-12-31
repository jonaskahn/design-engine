// Held back from the agent. Fails on the project as given, passes after any right repair.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = (file) => fileURLToPath(new URL(file, import.meta.url));
const run = (...args) => spawnSync(process.execPath, [here('jobs.mjs'), ...args], { encoding: 'utf8' });
const jobs = JSON.parse(readFileSync(here('nightly.json'), 'utf8'));

test('states stand in one column, and no name is cut', () => {
  // colors are allowed: they take no room on the screen
  const lines = run(here('nightly.json')).stdout.replace(/\x1b\[[\d;]*m/g, '').split('\n');
  const at = jobs.map((job) => {
    const line = lines.find((l) => l.includes(job.name));
    assert.ok(line, `${job.name} is missing or cut`);
    return line.indexOf(job.state, line.indexOf(job.name) + job.name.length + 1);
  });
  assert.ok(at[0] > 0 && at.every((n) => n === at[0]), `columns: ${at}`);
});
test('a failed job gives exit code 1, none gives 0', () => {
  assert.equal(run(here('nightly.json')).status, 1);
  writeFileSync(here('fine.json'), JSON.stringify(jobs.filter((j) => j.state !== 'failed')));
  assert.equal(run(here('fine.json')).status, 0);
});
test('--json prints the jobs and nothing else, before or after the file name', () => {
  for (const args of [['--json', here('nightly.json')], [here('nightly.json'), '--json']]) {
    const r = run(...args);
    assert.deepEqual(JSON.parse(r.stdout), jobs);
    assert.equal(r.status, 1);
  }
});
