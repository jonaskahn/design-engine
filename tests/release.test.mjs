import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, readFileSync, rmSync, chmodSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
test('CI publishes manual tags without creating versions or committing Pages changes', () => {
  assert.equal(existsSync(join(root, '.github/workflows/auto-tag.yml')), false);
  const release = readFileSync(join(root, '.github/workflows/release.yml'), 'utf8');
  assert.match(release, /tags: \['v\*'\]/);
  assert.match(release, /merge-base --is-ancestor/);
  assert.doesNotMatch(release, /scripts\/(release\.sh|version\.mjs)/);
  const pages = readFileSync(join(root, '.github/workflows/pages.yml'), 'utf8');
  assert.match(pages, /pages-version\.mjs site/);
  assert.doesNotMatch(pages, /git (commit|push)/);
});

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-release-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'scripts'));
  mkdirSync(join(dir, '.claude-plugin'));
  for (const file of ['scripts/version.mjs', 'scripts/release.sh', 'scripts/publish-release.sh', 'scripts/pack.mjs', 'LICENSE']) copyFileSync(join(root, file), join(dir, file));
  for (const name of ['plugin', 'marketplace']) writeFileSync(join(dir, `.claude-plugin/${name}.json`), '{"name":"design-engine","version":"3.1.1"}\n');
  mkdirSync(join(dir, 'skills/design-engine'), { recursive: true });
  writeFileSync(join(dir, 'skills/design-engine/SKILL.md'), '---\nmetadata:\n  version: "3.1.1"\n---\n');
  writeFileSync(join(dir, 'README.md'), '![version](https://img.shields.io/badge/version-3.1.1-226766)\n');
  const git = (...args) => execFileSync('git', args, { cwd: dir, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1' } }).trim();
  git('init', '--initial-branch=main');
  git('config', 'user.name', 'Release Test');
  git('config', 'user.email', 'test@example.com');
  git('config', 'commit.gpgsign', 'false');
  git('config', 'tag.gpgsign', 'false');
  git('add', '.');
  git('commit', '-m', 'Initial');
  git('tag', 'v2.7.1');
  return { dir, git };
}

test('manifests, skill and README badge carry one version', () => {
  const read = (file) => readFileSync(join(root, file), 'utf8');
  const version = JSON.parse(read('.claude-plugin/plugin.json')).version;
  assert.equal(JSON.parse(read('.claude-plugin/marketplace.json')).version, version);
  assert.match(read('skills/design-engine/SKILL.md'), new RegExp(`^ {2}version: "${version.replaceAll('.', '\\.')}"$`, 'm'));
  assert.ok(read('README.md').includes(`badge/version-${version}-`));
});

for (const [increment, expected] of [[undefined, '3.1.2'], ['minor', '3.2.0'], ['major', '4.0.0']]) {
  test(`release ${increment || 'default patch'} updates metadata and creates a tag`, (t) => {
    const { dir, git } = fixture(t);
    const output = join(dir, '.git/output');
    const result = spawnSync('bash', ['scripts/release.sh', ...increment ? [increment] : []], { cwd: dir, encoding: 'utf8', env: { ...process.env, GITHUB_OUTPUT: output } });
    assert.equal(result.status, 0, result.stderr);
    for (const name of ['plugin', 'marketplace']) assert.equal(JSON.parse(readFileSync(join(dir, `.claude-plugin/${name}.json`))).version, expected);
    assert.ok(readFileSync(join(dir, 'README.md'), 'utf8').includes(`version-${expected}-`));
    assert.ok(readFileSync(join(dir, 'skills/design-engine/SKILL.md'), 'utf8').includes(`version: "${expected}"`));
    assert.equal(git('rev-parse', `v${expected}^{commit}`), git('rev-parse', 'HEAD'));
    assert.equal(git('status', '--porcelain'), '');
    assert.equal(readFileSync(output, 'utf8'), `tag=v${expected}\n`);
  });
}

test('release uses highest stable tag and ignores prereleases', (t) => {
  const { dir, git } = fixture(t);
  git('tag', 'v3.10.9');
  git('tag', 'v99.0.0-beta.1');
  const result = spawnSync('bash', ['scripts/release.sh'], { cwd: dir, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.ok(git('tag', '--list', 'v3.10.10'));
});

test('release rejects dirty trees and invalid increments without creating tags', (t) => {
  const { dir, git } = fixture(t);
  const before = git('tag', '--list');
  assert.equal(spawnSync('bash', ['scripts/release.sh', 'invalid'], { cwd: dir }).status, 2);
  writeFileSync(join(dir, 'README.md'), 'user changes');
  assert.equal(spawnSync('bash', ['scripts/release.sh'], { cwd: dir }).status, 1);
  assert.equal(readFileSync(join(dir, 'README.md'), 'utf8'), 'user changes');
  assert.equal(git('tag', '--list'), before);
});

test('tag publisher creates a release once and rejects missing or invalid tags', (t) => {
  const { dir } = fixture(t);
  const bin = join(dir, '.git/bin');
  mkdirSync(bin);
  const log = join(dir, '.git/gh.log');
  const gh = join(bin, 'gh');
  writeFileSync(gh, '#!/usr/bin/env bash\necho "$*" >> "$GH_LOG"\nif [[ "$2" == view ]]; then exit "${VIEW_STATUS:-1}"; fi\n');
  chmodSync(gh, 0o755);
  const run = (tag, viewStatus = '1') => spawnSync('bash', ['scripts/publish-release.sh', tag], {
    cwd: dir, encoding: 'utf8', env: { ...process.env, PATH: `${bin}:${process.env.PATH}`, GH_LOG: log, VIEW_STATUS: viewStatus },
  });
  assert.equal(run('v2.7.1').status, 0);
  assert.match(readFileSync(log, 'utf8'), /release create v2.7.1 \S+design-engine-core-3\.1\.1\.zip --verify-tag --generate-notes --title v2.7.1/);
  writeFileSync(log, '');
  assert.equal(run('v2.7.1', '0').status, 0);
  assert.doesNotMatch(readFileSync(log, 'utf8'), /create/);
  assert.notEqual(run('v8.0.0').status, 0);
  assert.equal(run('invalid').status, 2);
});
