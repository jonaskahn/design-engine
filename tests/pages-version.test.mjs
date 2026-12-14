import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const script = fileURLToPath(new URL('../scripts/pages-version.mjs', import.meta.url));
function fixture(t) {
  const directory = mkdtempSync(join(tmpdir(), 'design-engine-pages-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  mkdirSync(join(directory, 'docs'));
  writeFileSync(join(directory, 'index.html'), '<p>Agent Skill · 3.1.1</p><p>Design Engine 3.1.1 · GPL-3.0</p>');
  writeFileSync(join(directory, 'docs/index.html'), '<p>Design Engine 3.1.1 · GPL-3.0</p><code>--tag 3.1.1</code>');
  return directory;
}

for (const tag of ['v3.1.2', '3.1.2']) {
  test(`Pages sync accepts ${tag}, preserves historical examples and is idempotent`, (t) => {
    const directory = fixture(t);
    for (let attempt = 0; attempt < 2; attempt++) {
      const result = spawnSync(process.execPath, [script, directory, tag], { encoding: 'utf8' });
      assert.equal(result.status, 0, result.stderr);
      assert.equal(readFileSync(join(directory, 'index.html'), 'utf8'), '<p>Agent Skill · 3.1.2</p><p>Design Engine 3.1.2 · GPL-3.0</p>');
      assert.equal(readFileSync(join(directory, 'docs/index.html'), 'utf8'), '<p>Design Engine 3.1.2 · GPL-3.0</p><code>--tag 3.1.1</code>');
    }
  });
}

test('Pages sync rejects invalid tags and missing version markers without partial writes', (t) => {
  const directory = fixture(t);
  const original = readFileSync(join(directory, 'index.html'), 'utf8');
  for (const tag of ['v3.1.2-beta.1', 'latest', 'v03.1.2']) {
    assert.notEqual(spawnSync(process.execPath, [script, directory, tag]).status, 0);
  }
  writeFileSync(join(directory, 'docs/index.html'), '<p>No version footer</p>');
  assert.notEqual(spawnSync(process.execPath, [script, directory, 'v3.1.2']).status, 0);
  assert.equal(readFileSync(join(directory, 'index.html'), 'utf8'), original);
});
