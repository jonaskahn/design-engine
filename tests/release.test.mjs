import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, readFileSync, readdirSync, rmSync, chmodSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
test('CI validates manual tags without publishing releases or committing Pages changes', () => {
  assert.equal(existsSync(join(root, '.github/workflows/auto-tag.yml')), false);
  const release = readFileSync(join(root, '.github/workflows/release.yml'), 'utf8');
  assert.match(release, /tags: \['v\*'\]/);
  assert.match(release, /merge-base --is-ancestor/);
  assert.doesNotMatch(release, /contents: write|publish-release\.sh|gh release/);
  assert.doesNotMatch(release, /scripts\/(release\.sh|version\.mjs)/);
  const pages = readFileSync(join(root, '.github/workflows/pages.yml'), 'utf8');
  assert.match(pages, /pages-version\.mjs site/);
  assert.doesNotMatch(pages, /gh release|types: \[published/);
  assert.doesNotMatch(pages, /git (commit|push)/);
});

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-release-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'scripts'));
  mkdirSync(join(dir, '.claude-plugin'));
  for (const file of ['scripts/version.mjs', 'scripts/release.sh', 'scripts/fresh.mjs', 'scripts/publish-release.sh', 'scripts/pack.mjs', 'LICENSE']) copyFileSync(join(root, file), join(dir, file));
  for (const name of ['plugin', 'marketplace']) writeFileSync(join(dir, `.claude-plugin/${name}.json`), '{"name":"design-engine","version":"3.1.1"}\n');
  mkdirSync(join(dir, 'skills/design-engine'), { recursive: true });
  writeFileSync(join(dir, 'skills/design-engine/SKILL.md'), '---\nmetadata:\n  version: "3.1.1"\n---\n');
  mkdirSync(join(dir, 'extras'));
  writeFileSync(join(dir, 'extras/index.md'), '# Extras\n');
  writeFileSync(join(dir, 'extras/description.txt'), 'Full.\n');
  writeFileSync(join(dir, 'CHANGELOG.md'), '# Changelog\n\n## 3.1.1\n');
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

test('the version has a changelog entry, and it is the first one', () => {
  const version = JSON.parse(readFileSync(join(root, '.claude-plugin/plugin.json'), 'utf8')).version;
  const first = /^## (\d+\.\d+\.\d+)\b/m.exec(readFileSync(join(root, 'CHANGELOG.md'), 'utf8'))?.[1];
  assert.equal(first, version, 'write what changed under "## x.y.z" before the version goes out');
});

test('CI runs tests on Linux only, with Node 22 and 24', () => {
  const ci = readFileSync(join(root, '.github/workflows/test.yml'), 'utf8');
  assert.match(ci, /runs-on: ubuntu-latest/);
  assert.match(ci, /node: \[22, 24\]/);
  assert.doesNotMatch(ci, /windows-latest|shell: pwsh|Install, update and uninstall on Windows/);
  assert.match(ci, /shell: bash/);
});

const entry = (dir, version) => writeFileSync(join(dir, 'CHANGELOG.md'), `# Changelog\n\n## ${version} — new\n\n## 3.1.1\n`);

for (const [increment, expected] of [[undefined, '3.1.2'], ['minor', '3.2.0'], ['major', '4.0.0']]) {
  test(`release ${increment || 'default patch'} updates metadata and creates a tag`, (t) => {
    const { dir, git } = fixture(t);
    entry(dir, expected);
    const result = spawnSync('bash', ['scripts/release.sh', ...increment ? [increment] : []], { cwd: dir, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.match(git('show', '--format=', '--name-only', 'HEAD'), /^CHANGELOG\.md$/m, 'the entry goes into the same commit');
    for (const name of ['plugin', 'marketplace']) assert.equal(JSON.parse(readFileSync(join(dir, `.claude-plugin/${name}.json`))).version, expected);
    assert.ok(readFileSync(join(dir, 'README.md'), 'utf8').includes(`version-${expected}-`));
    assert.ok(readFileSync(join(dir, 'skills/design-engine/SKILL.md'), 'utf8').includes(`version: "${expected}"`));
    assert.equal(git('rev-parse', `v${expected}^{commit}`), git('rev-parse', 'HEAD'));
    assert.equal(git('status', '--porcelain'), '');
    // GitHub reads these words in the tagged commit and then never starts the release
    assert.doesNotMatch(git('log', '-1', '--format=%B'), /\[(skip ci|ci skip|no ci|skip actions|actions skip)\]|skip-checks/i);
    assert.ok(result.stdout.includes(`git push --atomic origin main v${expected}`), 'says how it is published');
  });
}

test('release uses highest stable tag and ignores prereleases', (t) => {
  const { dir, git } = fixture(t);
  git('tag', 'v3.10.9');
  git('tag', 'v99.0.0-beta.1');
  entry(dir, '3.10.10');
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

test('release stops without a changelog entry or off main, and changes nothing', (t) => {
  const { dir, git } = fixture(t), run = (...args) => spawnSync('bash', ['scripts/release.sh', ...args], { cwd: dir, encoding: 'utf8' });
  const missing = run('minor');
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /CHANGELOG\.md starts with 3\.1\.1\. Write "## 3\.2\.0"/);
  assert.equal(git('status', '--porcelain'), '');
  git('checkout', '-q', '-b', 'other');
  entry(dir, '3.1.2');
  assert.match(run().stderr, /Release from main/);
  assert.equal(git('tag', '--list'), 'v2.7.1');
});

test('"current" tags a version that is in the files but has no tag, and skips no number', (t) => {
  const { dir, git } = fixture(t), head = git('rev-parse', 'HEAD'), run = () => spawnSync('bash', ['scripts/release.sh', 'current'], { cwd: dir, encoding: 'utf8' });
  assert.equal(run().status, 0);
  assert.equal(git('rev-parse', 'v3.1.1^{commit}'), head, 'nothing to commit, so no commit');
  assert.match(run().stderr, /v3\.1\.1 has a tag already/);
});

const fresh = (dir, ...args) => spawnSync(process.execPath, [join(dir, 'scripts/fresh.mjs'), ...args], { encoding: 'utf8' });

test('platform facts: December files are fresh on December 31 and old on June 1', () => {
  const now = fresh(root, '--today', '2026-12-31');
  assert.equal(now.status, 0, now.stderr);
  assert.doesNotMatch(now.stdout, /^2026-12-/m, 'nothing from December is old in December');
  const june = fresh(root, '--today', '2027-06-01');
  assert.equal(june.status, 0, 'old facts warn, they never fail');
  const files = [...june.stdout.matchAll(/^(\d{4}-\d{2}-\d{2}) {2}(\S+)/gm)];
  assert.deepEqual(files.map((f) => f[1]), files.map((f) => f[1]).toSorted(), 'oldest first');
  // the dates move with every new check, so compare with what each file says
  for (const os of ['ios', 'android', 'macos', 'windows', 'web', 'tv']) {
    const file = `skills/design-engine/platforms/${os}/look.md`, date = /Verified as of: (\S+?)\./.exec(readFileSync(join(root, file), 'utf8'))[1];
    assert.equal(files.some((f) => f[2] === file), date < '2027-02-01', `${file}, checked ${date}`);
  }
  for (const f of readdirSync(join(root, 'docs/sources'))) assert.match(readFileSync(join(root, 'docs/sources', f), 'utf8').split('\n').slice(0, 4).join('\n'), /(Verified as of|Read|Read on) \d{4}-\d{2}-\d{2}/, `docs/sources/${f} has a date`);
});

test('platform facts: 120 days is still fresh, a mixed date counts as its oldest part, and links are named', (t) => {
  const { dir } = fixture(t), write = (file, text) => { mkdirSync(dirname(join(dir, file)), { recursive: true }); writeFileSync(join(dir, file), text); };
  write('skills/design-engine/platforms/a/look.md', '# A\n\nVerified as of: 2027-01-01; two rows 2026-11-20. Sources: https://example.com/a.\n');
  write('skills/design-engine/platforms/b/look.md', '# B\n\nVerified as of: 2026-12-02. Sources: docs/sources/b.md\n');
  write('docs/sources/b.md', '# B: sources\n\nNotes for `skills/design-engine/platforms/b/look.md`. Read 2026-12-01.\n\n- Guide: https://example.com/b\n');
  write('extras/never.md', 'Verified as of: never — a copy, last edited 2020-01-01; check it.\n');
  write('extras/rule.md', '`Verified as of:` older than 3 months, or `Verified as of: <date>`: read again. Shipped 2020-01-01.\n');
  const edge = fresh(dir, '--today', '2027-04-01').stdout; // 2026-12-02 is 120 days back
  assert.deepEqual([...edge.matchAll(/^2\S+ {2}(\S+)/gm)].map((f) => f[1]), ['skills/design-engine/platforms/a/look.md', 'docs/sources/b.md']);
  assert.match(edge, /^2026-11-20 .*\(132 days\)\n {2}https:\/\/example\.com\/a$/m);
  assert.match(edge, /Never checked: 1 /);
  assert.match(fresh(dir, '--today', '2027-04-02').stdout, /b\/look\.md \(121 days\)\n {2}https:\/\/example\.com\/b\n {2}notes: docs\/sources\/b\.md/);
  assert.equal(fresh(dir, '--today', 'June').status, 2);
});

test('a release warns about old facts and still goes out', (t) => {
  const { dir, git } = fixture(t);
  writeFileSync(join(dir, 'extras/index.md'), 'Verified as of: 2020-01-01. https://example.com/old\n');
  git('commit', '-am', 'Old fact');
  entry(dir, '3.1.2');
  const r = spawnSync('bash', ['scripts/release.sh'], { cwd: dir, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stderr, /Warning: 1 of 1 dated files[^]*2020-01-01 {2}extras\/index\.md/);
  assert.match(r.stdout, /Tagged v3\.1\.2/);
});

// A gh that keeps one release in a JSON file and writes down every call. Nothing leaves the machine.
function publisher(t) {
  const { dir } = fixture(t), bin = join(dir, '.git/bin'), log = join(dir, '.git/gh.log'), state = join(dir, '.git/release.json');
  mkdirSync(bin);
  writeFileSync(join(bin, 'gh'), `#!${process.execPath}
const fs = require('node:fs'), path = require('node:path'), args = process.argv.slice(2), state = ${JSON.stringify(state)};
fs.appendFileSync(${JSON.stringify(log)}, args.join(' ') + '\\n');
const release = fs.existsSync(state) ? JSON.parse(fs.readFileSync(state)) : null, zips = args.filter((a) => /\\.(zip|tar\\.gz)$/.test(a));
const save = (r) => fs.writeFileSync(state, JSON.stringify(r)), add = (r) => { for (const z of zips) r.assets[path.basename(z)] = fs.existsSync(z) ? 'uploaded' : 'missing file'; save(r); };
if (args[0] !== 'release') process.exit(9);
if (args[1] === 'create') add({ draft: false, assets: {} });
else if (!release) process.exit(1);
else if (args[1] === 'upload') add(release);
else if (args[1] === 'edit' && args.includes('--draft=false')) save({ ...release, draft: false });
else if (args.includes('isDraft')) console.log(release.draft);
else if (args.includes('assets')) console.log(Object.entries(release.assets).filter(([, s]) => s === 'uploaded').map(([n]) => n).join('\\n'));
`);
  chmodSync(join(bin, 'gh'), 0o755);
  const run = (tag) => {
    writeFileSync(log, '');
    const r = spawnSync('bash', ['scripts/publish-release.sh', tag], { cwd: dir, encoding: 'utf8', env: { ...process.env, PATH: `${bin}:${process.env.PATH}` } });
    return { ...r, calls: readFileSync(log, 'utf8').split('\n').filter((l) => /^release (create|upload|edit|delete)/.test(l)) };
  };
  return { dir, run, set: (r) => writeFileSync(state, JSON.stringify(r)), get: () => JSON.parse(readFileSync(state, 'utf8')) };
}
const CORE = 'design-engine-core-3.1.1.zip', FULL = 'design-engine-full-3.1.1.zip', SMALL = [CORE, FULL].map((name) => name.replace('.zip', '.tar.gz'));
const uploaded = (...names) => Object.fromEntries(names.map((name) => [name, 'uploaded']));

test('tag publisher creates a release with a ZIP and a small archive of each edition, and rejects missing or invalid tags', (t) => {
  const { run, get } = publisher(t), first = run('v2.7.1');
  assert.equal(first.status, 0, first.stderr);
  assert.equal(first.calls.length, 1);
  assert.match(first.calls[0], /^release create v2\.7\.1(?: \S+\.(?:zip|tar\.gz)){4} --verify-tag --generate-notes --title v2\.7\.1$/);
  assert.deepEqual(get(), { draft: false, assets: uploaded(CORE, FULL, ...SMALL) });
  assert.deepEqual(run('v2.7.1').calls, [], 'a second run changes nothing');
  assert.notEqual(run('v8.0.0').status, 0);
  assert.equal(run('invalid').status, 2);
});

test('a rerun adds only the files that are missing or broken', (t) => {
  const { run, set, get } = publisher(t);
  set({ draft: false, assets: uploaded(CORE, 'notes.pdf', ...SMALL) });
  const one = run('v2.7.1');
  assert.equal(one.status, 0, one.stderr);
  assert.equal(one.calls.length, 1);
  assert.match(one.calls[0], /^release upload v2\.7\.1 \S+design-engine-full-3\.1\.1\.zip --clobber$/);
  set({ draft: true, assets: { [CORE]: 'starter' } });
  const draft = run('v2.7.1');
  assert.equal(draft.status, 0, draft.stderr);
  assert.deepEqual(draft.calls.map((c) => c.split(' ')[1]), ['upload', 'upload', 'upload', 'upload', 'edit'], 'all files first, then the draft goes public');
  assert.equal(draft.calls[4], 'release edit v2.7.1 --draft=false', 'notes and title stay');
  assert.deepEqual(get(), { draft: false, assets: uploaded(CORE, FULL, ...SMALL) });
});

test('a release that cannot be packed is not published', (t) => {
  const { dir, run } = publisher(t);
  writeFileSync(join(dir, 'skills/design-engine/long.md'), 'x'.repeat(29 * 1024));
  const stopped = run('v2.7.1');
  assert.equal(stopped.status, 1);
  assert.deepEqual(stopped.calls, []);
});
