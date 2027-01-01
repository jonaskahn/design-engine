// install.sh as users run it: piped into bash, taking a release from the web. A small server on this machine plays GitHub;
// every home and project is a temporary folder.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join, relative, sep } from 'node:path';
import { root } from './edition.mjs';

const script = readFileSync(join(root, 'install.sh'), 'utf8');

function temporary(t) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-install-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
const write = (dir, files) => { for (const [name, text] of Object.entries(files)) { mkdirSync(dirname(join(dir, name)), { recursive: true }); writeFileSync(join(dir, name), text); } };
const skillText = (version) => `---\nname: design-engine\nmetadata:\n  version: "${version}"\n---\n# ${version}\n`;

// The archive GitHub makes of a branch or tag: the whole repo in one folder.
function source(t, version) {
  const dir = temporary(t);
  write(dir, { 'repo/skills/design-engine/SKILL.md': skillText(version), 'repo/skills/design-engine/rules/base.md': `rules ${version}\n`, 'repo/extras/index.md': `extras ${version}\n`, 'repo/LICENSE': 'license\n' });
  const made = spawnSync('tar', ['-czf', 'source.tar.gz', 'repo'], { cwd: dir, encoding: 'utf8' });
  assert.equal(made.status, 0, made.stderr);
  return readFileSync(join(dir, 'source.tar.gz'));
}

// `files` maps a path to its bytes. `latest` is where /releases/latest leads, as on GitHub: a tag, or the list when no release is finished.
async function github(t, { latest = '/releases/tag/v5.4.0', files = {}, status = 404 }) {
  const asked = [];
  const server = createServer((request, response) => {
    asked.push(request.url);
    if (request.url === '/tags.atom') return response.writeHead(200).end(`<feed><entry><id>repo/${latest.split('/').at(-1)}</id><title>A version title</title></entry></feed>`);
    if (request.url === latest) return response.writeHead(200).end();
    if (files[request.url]) return response.writeHead(200).end(files[request.url]);
    return response.writeHead(status).end();
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  t.after(() => { server.closeAllConnections(); server.close(); });
  return { asked, url: `http://127.0.0.1:${server.address().port}` };
}

// Not spawnSync: the server lives in this process and has to answer meanwhile.
function install(dir, url, args = [], before = '') {
  return new Promise((done) => {
    const child = spawn('bash', ['-s', '--', '--project', '--target', dir, '--agent', 'codex', ...args], {
      env: { ...process.env, HOME: dir, XDG_CONFIG_HOME: join(dir, 'config'), NO_PROXY: '127.0.0.1', no_proxy: '127.0.0.1', DESIGN_ENGINE_BASE_URL: url },
    });
    let stdout = '', stderr = '';
    child.stdout.on('data', (d) => { stdout += d; });
    child.stderr.on('data', (d) => { stderr += d; });
    child.on('close', (status) => done({ status, stdout, stderr }));
    child.stdin.end(before + script);
  });
}
const skill = (dir, file = '') => join(dir, '.agents/skills/design-engine', file);
const listed = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => !e.isDirectory()).map((e) => relative(dir, join(e.parentPath || e.path, e.name)).split(sep).join('/')).sort();
const backups = (dir) => readdirSync(join(dir, '.agents/skills')).filter((n) => n.startsWith('design-engine-backup-')).sort();
const backup = (dir, n = 0, file = '') => join(dir, '.agents/skills', backups(dir)[n], file);
const CORE = ['.install-list', 'LICENSE', 'SKILL.md', 'rules/base.md'], FULL = [...CORE.slice(0, 3), 'extras/index.md', 'rules/base.md'];
const TAG = '/archive/refs/tags/v5.4.0.tar.gz', MAIN = '/archive/refs/heads/main.tar.gz';

// Put before the script: these tools then look as if they are not on the machine.
const without = (...names) => `command() { if [[ $1 == -v && ' ${names.join(' ')} ' == *" $2 "* ]]; then return 1; fi; builtin command "$@"; }\n`;

test('without a source option the newest finished release is installed, not main', async (t) => {
  const dir = temporary(t), { url, asked } = await github(t, { files: { [TAG]: source(t, '5.4.0'), [MAIN]: source(t, '9.9.9') } });
  const first = await install(dir, url, ['--yes']);
  assert.equal(first.status, 0, first.stderr);
  assert.match(readFileSync(skill(dir, 'SKILL.md'), 'utf8'), /"5\.4\.0"/);
  assert.match(first.stdout, /Newest release: v5\.4\.0/);
  assert.match(first.stdout, /✓ Successfully installed v5\.4\.0/);
  assert.ok(!asked.includes(MAIN), 'main is never asked for');
});

test('an update shows one success line with the installed version', async (t) => {
  const dir = temporary(t), { url } = await github(t, { files: { [TAG]: source(t, '5.4.0') } });
  write(skill(dir), { 'SKILL.md': skillText('4.1.0'), 'extras/index.md': 'old\n' });
  const run = await install(dir, url, ['--yes']);
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /✓ Successfully installed v5\.4\.0/);
  assert.equal(run.stdout.match(/Successfully installed/g).length, 1);
  assert.doesNotMatch(run.stdout, /✓ Installed|Install Design Engine|Using the checkout|→/);
});

test('--latest still takes main, and the help says that it may be unfinished', async (t) => {
  const dir = temporary(t), { url, asked } = await github(t, { files: { [TAG]: source(t, '5.4.0'), [MAIN]: source(t, '9.9.9') } });
  const run = await install(dir, url, ['--yes', '--latest']);
  assert.equal(run.status, 0, run.stderr);
  assert.match(readFileSync(skill(dir, 'SKILL.md'), 'utf8'), /"9\.9\.9"/);
  assert.deepEqual(asked, [MAIN]);
  assert.match((await install(dir, url, ['--help'])).stdout, /--latest +Download main; it may be unfinished/);
});

test('no finished release found: a clear stop, never main', async (t) => {
  for (const latest of ['/releases', '/releases/tag/v6.0.0-beta.1']) {
    const dir = temporary(t), { url, asked } = await github(t, { latest, files: { [MAIN]: source(t, '9.9.9') } });
    const run = await install(dir, url, ['--yes']);
    assert.equal(run.status, 1, latest);
    assert.match(run.stderr, /Could not find the newest release\. Nothing was changed\./);
    assert.ok(!asked.includes(MAIN));
    assert.equal(existsSync(join(dir, '.agents')), false);
  }
  const dir = temporary(t);
  const offline = await install(dir, 'http://127.0.0.1:1', ['--yes']);
  assert.equal(offline.status, 1);
  assert.match(offline.stderr, /Could not find the newest release/);
  assert.deepEqual(readdirSync(dir), []);
});

test('a release whose download is missing stops too', async (t) => {
  const dir = temporary(t), { url, asked } = await github(t, { files: { [MAIN]: source(t, '9.9.9') } });
  const run = await install(dir, url, ['--yes']);
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /Could not download v5\.4\.0/);
  assert.ok(!asked.includes(MAIN));
  assert.equal(existsSync(skill(dir)), false);
});

test('wget finds and downloads the release where curl is missing', { skip: spawnSync('bash', ['-c', 'command -v wget']).status !== 0 && 'no wget here' }, async (t) => {
  const dir = temporary(t), { url } = await github(t, { files: { [TAG]: source(t, '5.4.0') } });
  const run = await install(dir, url, ['--yes'], without('curl'));
  // The script says nothing about the tool, so prove that the stand-in works.
  assert.equal((await install(dir, url, ['--yes'], without('curl', 'wget'))).stderr.includes('Install curl or wget'), true);
  assert.equal(run.status, 0, run.stderr);
  assert.match(readFileSync(skill(dir, 'SKILL.md'), 'utf8'), /"5\.4\.0"/);
});

test('the small archive of the release comes first, and the whole source only where a release has none', async (t) => {
  const out = temporary(t), version = JSON.parse(readFileSync(join(root, '.claude-plugin/plugin.json'), 'utf8')).version, files = {}, at = (edition) => `/releases/download/v${version}/design-engine-${edition}-${version}.tar.gz`;
  for (const edition of ['core', 'full']) {
    const packed = spawnSync(process.execPath, [join(root, 'scripts/pack.mjs'), '--edition', edition, '--tar', '--out', out], { encoding: 'utf8' });
    assert.equal(packed.status, 0, packed.stderr);
    files[at(edition)] = readFileSync(packed.stdout.trim().split('\n')[1]);
  }
  const { url, asked } = await github(t, { latest: `/releases/tag/v${version}`, files });
  const dir = temporary(t), checkout = temporary(t);
  for (const [args, edition] of [[[], 'full'], [['--edition', 'core'], 'core'], [[], 'full']]) {
    asked.length = 0;
    const run = await install(dir, url, ['--yes', ...args]);
    assert.equal(run.status, 0, run.stderr);
    assert.ok(!asked.some((path) => path.startsWith('/archive/')), 'never the whole source');
    assert.ok(asked.includes(at(edition)), asked.join());
    assert.doesNotMatch(run.stderr, /./);
  }
  assert.equal(existsSync(skill(dir, 'extras')), false, 'the update kept core, out of the full archive');
  assert.equal((await install(dir, url, ['--yes', '--edition', 'full'])).status, 0);
  spawnSync('bash', [join(root, 'install.sh'), '--project', '--target', checkout, '--agent', 'codex', '--yes'], { env: { ...process.env, HOME: checkout } });
  assert.equal(readFileSync(skill(dir, '.install-list'), 'utf8'), readFileSync(skill(checkout, '.install-list'), 'utf8'), 'a release and a checkout give the same files');
  // An older release without the archive, with both tools.
  for (const before of ['', without('curl')]) {
    const old = temporary(t), server = await github(t, { files: { [TAG]: source(t, '5.4.0') } });
    const run = await install(old, server.url, ['--yes'], before);
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(server.asked.slice(-2), ['/releases/download/v5.4.0/design-engine-full-5.4.0.tar.gz', TAG]);
    // A server in trouble is not a release without the archive.
    const broken = temporary(t), trouble = await github(t, { status: 403, files: { [TAG]: source(t, '5.4.0') } });
    const stop = await install(broken, trouble.url, ['--yes'], before);
    assert.equal(stop.status, 1);
    assert.match(stop.stderr, /Could not download v5\.4\.0/);
    assert.ok(!trouble.asked.includes(TAG));
  }
});

test('a checkout installs itself and asks the web nothing', async (t) => {
  const dir = temporary(t);
  const run = spawnSync('bash', [join(root, 'install.sh'), '--project', '--target', dir, '--agent', 'codex', '--yes'], { encoding: 'utf8', env: { ...process.env, HOME: dir, DESIGN_ENGINE_BASE_URL: 'http://127.0.0.1:1' } });
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /✓ Successfully installed v[0-9.]+/);
  assert.doesNotMatch(run.stdout, /Using the checkout|✓ Installed|Install Design Engine/);
});

// Two finished releases, and an update from the first to the second.
async function releases(t) {
  const { url } = await github(t, { files: { [TAG]: source(t, '5.4.0'), '/archive/refs/tags/v5.5.0.tar.gz': source(t, '5.5.0') } });
  return { first: (dir, ...args) => install(dir, url, ['--yes', ...args]), next: (dir, args = [], before = '') => install(dir, url, ['--yes', '--version', '5.5.0', ...args], before) };
}

test('the install list names the version, the edition and a checksum for each file', async (t) => {
  const dir = temporary(t), { first } = await releases(t);
  assert.equal((await first(dir)).status, 0);
  const lines = readFileSync(skill(dir, '.install-list'), 'utf8').trimEnd().split('\n');
  assert.ok(lines.includes('# version: 5.4.0') && lines.includes('# edition: full'));
  const files = lines.filter((l) => !l.startsWith('#')).map((l) => l.split('  '));
  assert.deepEqual(files.map((f) => f[1]).sort(), FULL.slice(1));
  for (const [sum, file] of files) assert.equal(sum, createHash('sha256').update(readFileSync(skill(dir, file))).digest('hex'), file);
});

// Releases that carry a description of their own for the full edition, as from 5.4.1 on.
const worded = (t, version) => {
  const dir = temporary(t);
  write(dir, { 'repo/skills/design-engine/SKILL.md': skillText(version).replace('metadata:', `description: core ${version}\nmetadata:`) + 'description: not this line\n', 'repo/extras/index.md': 'extras\n', 'repo/extras/description.txt': `full ${version} with a \\ and an & and "quotes"\n`, 'repo/LICENSE': 'license\n' });
  assert.equal(spawnSync('tar', ['-czf', 'source.tar.gz', 'repo'], { cwd: dir }).status, 0);
  return readFileSync(join(dir, 'source.tar.gz'));
};
const describes = (dir) => /^description: (.*)$/m.exec(readFileSync(skill(dir, 'SKILL.md'), 'utf8'))[1];

test('the installed description fits the edition, also after a second run, a change of edition and an update', async (t) => {
  const dir = temporary(t), { url } = await github(t, { files: { [TAG]: worded(t, '5.4.1'), '/archive/refs/tags/v5.5.0.tar.gz': worded(t, '5.5.0') } }), full = (version) => `full ${version} with a \\ and an & and "quotes"`;
  for (const [args, expected] of [[[], full('5.4.1')], [[], full('5.4.1')], [['--edition', 'core'], 'core 5.4.1'], [[], 'core 5.4.1'], [['--edition', 'full'], full('5.4.1')], [['--version', '5.5.0'], full('5.5.0')], [['--version', '5.5.0', '--edition', 'core'], 'core 5.5.0']]) {
    const run = await install(dir, url, ['--yes', ...args]);
    assert.equal(run.status, 0, run.stderr);
    assert.equal(describes(dir), expected, args.join(' '));
    assert.match(readFileSync(skill(dir, 'SKILL.md'), 'utf8'), /^# 5\.\d\.\d\ndescription: not this line\n$/m, 'only the first one, in the front matter');
    assert.equal(existsSync(skill(dir, 'extras')), expected.startsWith('full'));
    assert.deepEqual(readdirSync(skill(dir)).filter((n) => n.startsWith('SKILL')), ['SKILL.md']);
  }
  assert.deepEqual(backups(dir), [], 'our own change is not mistaken for one of the user');
  writeFileSync(skill(dir, 'SKILL.md'), readFileSync(skill(dir, 'SKILL.md'), 'utf8').replace('core 5.5.0', 'my words'));
  assert.equal((await install(dir, url, ['--yes', '--version', '5.5.0', '--edition', 'full'])).status, 0);
  assert.equal(describes(dir), full('5.5.0'));
  assert.match(readFileSync(backup(dir, 0, 'SKILL.md.bak'), 'utf8'), /my words/, "the user's own words are saved");
});

test('an update keeps the edition, and saves what the user changed or added', async (t) => {
  const dir = temporary(t), { first, next } = await releases(t);
  assert.equal((await first(dir, '--edition', 'core')).status, 0);
  writeFileSync(skill(dir, 'rules/base.md'), 'my rule\n');
  write(skill(dir), { 'notes/mine.md': 'my note\n' });
  const run = await next(dir);
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /✓ Successfully installed v5\.5\.0/);
  assert.deepEqual(listed(skill(dir)), CORE, 'still core');
  assert.equal(readFileSync(skill(dir, 'rules/base.md'), 'utf8'), 'rules 5.5.0\n');
  assert.equal(backups(dir).length, 1);
  assert.match(backups(dir)[0], /^design-engine-backup-\d{4}-\d\d-\d\d$/);
  assert.deepEqual(listed(backup(dir)), ['notes/mine.md', 'rules/base.md'], 'nothing that is still ours');
  assert.equal(readFileSync(backup(dir, 0, 'rules/base.md'), 'utf8'), 'my rule\n');
  for (const name of [backups(dir)[0], 'rules/base.md', 'notes/mine.md']) assert.ok(run.stdout.includes(name), name);
  assert.equal((await next(dir)).status, 0);
  assert.equal(backups(dir).length, 1, 'nothing changed since: no second backup');
  assert.equal((await next(dir, ['--edition', 'full'])).status, 0);
  assert.deepEqual(listed(skill(dir)), FULL, 'a named edition wins');
});

test('each place keeps its own edition', async (t) => {
  const dir = temporary(t), { first, next } = await releases(t);
  assert.equal((await first(dir, '--edition', 'core')).status, 0);
  const run = await next(dir, ['--agent', 'claude-code']);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(listed(skill(dir)), CORE);
  assert.deepEqual(listed(join(dir, '.claude/skills/design-engine')), FULL, 'a new place gets the full edition');
});

test('two updates on one day never touch the older backup, and no backup can load as a skill', async (t) => {
  const dir = temporary(t), { first, next } = await releases(t);
  await first(dir);
  for (const text of ['one', 'two']) {
    writeFileSync(skill(dir, 'SKILL.md'), text);
    assert.equal((await next(dir)).status, 0);
  }
  assert.deepEqual(backups(dir).map((n) => n.slice(31)), ['', '-2']);
  assert.deepEqual([0, 1].map((n) => listed(backup(dir, n))), [['SKILL.md.bak'], ['SKILL.md.bak']]);
  assert.deepEqual([0, 1].map((n) => readFileSync(backup(dir, n, 'SKILL.md.bak'), 'utf8')), ['one', 'two']);
});

test('a folder without a list: the edition is read from its files, and the whole folder is saved once', async (t) => {
  for (const [version, files, expected] of [['4.1.0', { 'extras/index.md': 'x' }, FULL], ['4.1.0', {}, CORE], ['3.4.2', {}, FULL]]) {
    const dir = temporary(t), { first, next } = await releases(t);
    write(skill(dir), { 'SKILL.md': skillText(version), 'rules/old.md': 'old', ...files });
    const run = await first(dir);
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(listed(skill(dir)), expected, `${version} ${Object.keys(files)}`);
    assert.deepEqual(listed(backup(dir)), ['SKILL.md.bak', 'rules/old.md', ...Object.keys(files)].sort());
    await next(dir);
    assert.equal(backups(dir).length, 1);
  }
});

test('a damaged list, or no tool for checksums: the whole folder is saved', async (t) => {
  const { first, next } = await releases(t);
  for (const line of ['../../../outside.md', '/outside.md', 'rules/../../x.md', '.. /x.md', 'C:\\x.md', 'not a line']) {
    const dir = temporary(t);
    await first(dir);
    writeFileSync(skill(dir, '.install-list'), `# version: 5.4.0\n# edition: core\n${line === 'not a line' ? line : `${'0'.repeat(64)}  ${line}`}\n`);
    const run = await next(dir);
    assert.equal(run.status, 0, run.stderr);
    assert.ok(listed(backup(dir)).includes('rules/base.md') && listed(backup(dir)).includes('SKILL.md.bak'), line);
  }
  const dir = temporary(t);
  await first(dir);
  assert.equal((await next(dir, [], without('sha256sum'))).status, 0);
  assert.deepEqual(backups(dir), [], 'shasum, as on a Mac, reads the same list');
  const run = await next(dir, [], without('sha256sum', 'shasum'));
  assert.equal(run.status, 0, run.stderr);
  assert.ok(listed(backup(dir)).includes('rules/base.md'));
  assert.match(readFileSync(skill(dir, '.install-list'), 'utf8'), /^- {2}rules\/base\.md$/m);
  assert.equal((await next(dir)).status, 0);
  assert.equal(backups(dir).length, 2, 'a list without checksums proves nothing');
});

test('a linked skill folder is replaced, and the files behind the link stay', async (t) => {
  const dir = temporary(t), other = temporary(t), { first } = await releases(t);
  write(other, { 'SKILL.md': skillText('5.0.0') });
  mkdirSync(join(dir, '.agents/skills'), { recursive: true });
  symlinkSync(other, join(dir, '.agents/skills/design-engine'));
  const run = await first(dir);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(listed(skill(dir)), CORE);
  assert.deepEqual(listed(other), ['SKILL.md']);
  assert.deepEqual(backups(dir), []);
});

test('a failed update leaves no backup folder and gives the old copy back', async (t) => {
  const dir = temporary(t), { first, next } = await releases(t);
  await first(dir);
  writeFileSync(skill(dir, 'rules/base.md'), 'my rule\n');
  const run = await next(dir, [], 'mv() { case "$*" in *stage*/skill\\ *) return 1 ;; esac; command mv "$@"; }\n');
  assert.notEqual(run.status, 0);
  assert.deepEqual(readdirSync(join(dir, '.agents/skills')), ['design-engine']);
  assert.equal(readFileSync(skill(dir, 'rules/base.md'), 'utf8'), 'my rule\n');
});

test('uninstall removes our files only, and saves the changed ones first', async (t) => {
  const dir = temporary(t), { first } = await releases(t), remove = (...args) => install(dir, 'http://127.0.0.1:1', ['--uninstall', ...args]);
  await first(dir);
  await first(dir, '--agent', 'claude-code');
  write(join(dir, '.agents/skills'), { 'other/SKILL.md': 'another skill\n', 'design-engine/notes/mine.md': 'my note\n', 'design-engine/rules/base.md': 'my rule\n' });
  const asked = await remove();
  assert.equal(asked.status, 1);
  assert.match(asked.stderr, /Nothing was removed.*--yes/);
  assert.ok(existsSync(skill(dir, 'SKILL.md')), 'nobody said yes');
  const run = await remove('--agent', 'claude-code', '--yes');
  assert.equal(run.status, 0, run.stderr);
  assert.ok(run.stdout.indexOf('Will be removed') < run.stdout.indexOf('✓ Removed'), 'the folders are shown first');
  assert.deepEqual(listed(skill(dir)), ['notes/mine.md'], 'the foreign file stays, all of ours are gone');
  assert.deepEqual(listed(backup(dir)), ['rules/base.md']);
  assert.equal(readFileSync(backup(dir, 0, 'rules/base.md'), 'utf8'), 'my rule\n');
  assert.equal(readFileSync(join(dir, '.agents/skills/other/SKILL.md'), 'utf8'), 'another skill\n');
  assert.deepEqual(readdirSync(join(dir, '.claude/skills')), [], 'an untouched install leaves no folder');
  const again = await remove('--yes');
  assert.equal(again.status, 0);
  assert.match(again.stdout, /Nothing to remove/);
});

test('uninstall looks in every known place when no agent is named', async (t) => {
  const dir = temporary(t), { first } = await releases(t), run = (...args) => spawnSync('bash', ['-s', '--', '--project', '--target', dir, '--uninstall', ...args], { input: script, encoding: 'utf8', env: { ...process.env, HOME: dir } });
  await first(dir, '--agent', 'windsurf');
  assert.equal(run('--yes').status, 0);
  for (const place of ['.agents', '.windsurf']) assert.deepEqual(readdirSync(join(dir, place, 'skills')), []);
  for (const other of [['--edition', 'core'], ['--latest'], ['--version', '5.4.0']]) assert.notEqual(run('--yes', ...other).status, 0, other[0]);
});

test('uninstall never leaves the skill folder: no bad path, no link', async (t) => {
  const { first } = await releases(t), remove = (dir, before) => install(dir, 'http://127.0.0.1:1', ['--uninstall', '--yes'], before);
  for (const line of ['../../../outside.md', '/outside.md', 'rules/../../../../outside.md']) {
    const dir = temporary(t);
    await first(dir);
    writeFileSync(join(dir, 'outside.md'), 'not ours\n');
    writeFileSync(skill(dir, '.install-list'), `${readFileSync(skill(dir, '.install-list'), 'utf8')}${'0'.repeat(64)}  ${line}\n`);
    const run = await remove(dir);
    assert.equal(run.status, 1, line);
    assert.match(run.stdout, /Kept, no usable install list/);
    assert.deepEqual([existsSync(join(dir, 'outside.md')), listed(skill(dir))], [true, FULL]);
  }
  // A folder of ours became a link to a folder with the same file names.
  const dir = temporary(t), other = temporary(t);
  await first(dir);
  write(other, { 'base.md': 'rules 5.4.0\n' });
  rmSync(skill(dir, 'rules'), { recursive: true });
  symlinkSync(other, skill(dir, 'rules'));
  assert.equal((await remove(dir)).status, 0);
  assert.deepEqual([listed(other), readdirSync(skill(dir))], [['base.md'], ['rules']]);
  // The whole skill folder is a link, as for someone who works on a checkout.
  const linked = temporary(t);
  await first(dir);
  mkdirSync(join(linked, '.agents/skills'), { recursive: true });
  symlinkSync(join(dir, '.agents/skills/design-engine'), join(linked, '.agents/skills/design-engine'));
  const run = await remove(linked);
  assert.equal(run.status, 1);
  assert.match(run.stdout, /Kept, it is a link/);
  assert.ok(existsSync(skill(dir, 'SKILL.md')));
});

test('uninstall without a tool for checksums saves every file of ours first', async (t) => {
  const dir = temporary(t), { first } = await releases(t);
  await first(dir);
  write(skill(dir), { 'mine.md': 'mine\n' });
  const run = await install(dir, 'http://127.0.0.1:1', ['--uninstall', '--yes'], without('sha256sum', 'shasum'));
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(listed(skill(dir)), ['mine.md']);
  assert.deepEqual(listed(backup(dir)), ['LICENSE', 'SKILL.md.bak', 'extras/index.md', 'rules/base.md']);
});

test('uninstall leaves a folder it did not install', async (t) => {
  const dir = temporary(t);
  write(skill(dir), { 'SKILL.md': skillText('4.1.0') });
  const run = await install(dir, 'http://127.0.0.1:1', ['--uninstall', '--yes']);
  assert.equal(run.status, 1);
  assert.match(run.stdout, /Kept, no usable install list/);
  assert.deepEqual(listed(skill(dir)), ['SKILL.md']);
});

const ps1 = readFileSync(join(root, 'install.ps1'), 'utf8');

test('both installers have the same options, and the help names each one', () => {
  const plain = (names) => [...new Set(names.map((n) => n.replaceAll('-', '').toLowerCase()))].sort();
  const helped = (text) => plain([...text.matchAll(/^ {2}--?([A-Za-z][A-Za-z-]*)/gm)].map((m) => m[1]));
  const read = (text) => /while \[\[ \$# -gt 0 \]\]; do\n([\s\S]*?)\ndone/.exec(text)[1];
  const sh = plain([...read(script).matchAll(/--([a-z][a-z-]*)(?=[|)])/g)].map((m) => m[1]));
  const ps = plain([...ps1.slice(0, ps1.indexOf('\n)')).matchAll(/^ {4}(?:\[[^\n]*\] )+\$(\w+)/gm)].map((m) => m[1]));
  assert.ok(sh.includes('uninstall') && sh.includes('listagents'), sh.join());
  assert.deepEqual(ps, sh);
  assert.deepEqual(helped(script), sh);
  assert.deepEqual(helped(ps1), sh);
});

// Every sentence an installer can show, without its values, symbols and dashes: `--yes` and `-Yes` read the same.
function sentences(text, commands) {
  const found = new Set();
  for (const line of text.split('\n').filter((l) => commands.test(l) && !l.trim().startsWith('#'))) {
    for (const [, single, double] of line.matchAll(/'([^']*)'|"((?:[^"]|"")*)"/g)) {
      let words = single ?? double.replace(/\$\{[^}]*\}/g, '#');
      while (/\$\([^()]*(?:\([^()]*\)[^()]*)*\)/.test(words)) words = words.replace(/\$\([^()]*(?:\([^()]*\)[^()]*)*\)/, '#');
      words = words.replace(/\$\w+(?:\[\*\])?/g, '#').replace(/(?<=^|\s)--?[A-Za-z][A-Za-z-]*/g, (option) => option.replaceAll('-', '')).replace(/[·✓▶!#]/gu, ' ').replace(/\s+/g, ' ').trim().replace(/:$/, '').toLowerCase();
      if (/^[a-z]+ .*[a-z]{2}/.test(words)) found.add(words);
    }
  }
  return found;
}

test('both installers say the same things', () => {
  const sh = sentences(script, /\b(?:row|fail|section|notice|choose|prompt) /), ps = sentences(ps1, /\b(?:Write-Row|throw|Write-Section|Write-Notice|Select-InstallOption|Read-Host)\b|\$options =/);
  const only = (a, b) => [...a].filter((s) => !b.has(s)).sort();
  assert.ok(sh.size > 40, `${sh.size} sentences read`);
  // PowerShell itself reports a wrong option, value or edition. A shell script unpacks with tar and stops by itself when that fails.
  assert.deepEqual(only(sh, ps), ['input closed', 'install curl or wget to download the skill', 'missing value for', 'unknown edition: (core or full)', 'unknown option']);
  assert.deepEqual(only(ps, sh), ['a link was not saved', 'could not unpack the source archive', 'tar is required to unpack the download']);
});

// PowerShell is on GitHub's machines (7 on Linux and Windows, 5.1 on Windows); elsewhere these are skipped.
for (const shell of ['pwsh', 'powershell']) {
  const missing = spawnSync(shell, ['-NoProfile', '-Command', 'exit 0']).status !== 0 && `no ${shell} here`;
  test(`install.ps1 in ${shell}: install, update and uninstall, as install.sh does them`, { skip: missing }, async (t) => {
    const dir = temporary(t), { url, asked } = await github(t, { files: { [TAG]: source(t, '5.4.0'), [MAIN]: source(t, '9.9.9'), '/archive/refs/tags/v5.5.0.tar.gz': source(t, '5.5.0') } });
    const none = await github(t, { latest: '/releases', files: { [MAIN]: source(t, '9.9.9') } });
    const run = (options, address = url, target = dir) => new Promise((done) => {
      const child = spawn(shell, ['-NoProfile', '-Command', `& ([scriptblock]::Create((Get-Content -Raw '${join(root, 'install.ps1')}'))) -Project -Target '${target}' -Agent codex -Yes ${options}`], {
        env: { ...process.env, NO_PROXY: '127.0.0.1', no_proxy: '127.0.0.1', DESIGN_ENGINE_BASE_URL: address },
      });
      let stdout = '', stderr = '';
      child.stdout.on('data', (d) => { stdout += d; });
      child.stderr.on('data', (d) => { stderr += d; });
      child.stdin.end();
      child.on('close', (status) => done({ status, stdout, stderr, all: `${stdout}\n${stderr}` }));
    });
    const nothing = await run('', none.url);
    // The small archive of a release, unpacked by PowerShell.
    const version = JSON.parse(readFileSync(join(root, '.claude-plugin/plugin.json'), 'utf8')).version, name = `design-engine-core-${version}.tar.gz`, packed = temporary(t), other = temporary(t);
    spawnSync(process.execPath, [join(root, 'scripts/pack.mjs'), '--tar', '--out', packed]);
    const small = await github(t, { latest: `/releases/tag/v${version}`, files: { [`/releases/download/v${version}/${name}`]: readFileSync(join(packed, name)) } });
    const light = await run(`-Edition core`, small.url, other);
    assert.equal(light.status, 0, light.all);
    assert.ok(existsSync(skill(other, 'rules/base.md')) && !existsSync(skill(other, 'extras')));
    assert.notEqual(nothing.status, 0);
    assert.match(nothing.all, /Could not find the newest release/);
    assert.deepEqual(readdirSync(dir), []);
    const first = await run('-Edition core');
    assert.equal(first.status, 0, first.all);
    assert.match(first.stdout, /Newest release: v5\.4\.0/);
    assert.ok(![...asked, ...none.asked].includes(MAIN));
    assert.deepEqual(listed(skill(dir)), CORE);
    write(skill(dir), { 'rules/base.md': 'my rule\n', 'mine.md': 'mine\n', 'SKILL.md': `${skillText('5.4.0')}mine\n` });
    const next = await run('-Version 5.5.0');
    assert.equal(next.status, 0, next.all);
    assert.match(next.stdout, /Successfully installed v5\.5\.0/);
    assert.equal(next.stdout.match(/Successfully installed/g).length, 1);
    assert.doesNotMatch(next.stdout, /Installed 5\.|Install Design Engine|Using the checkout/);
    assert.deepEqual(listed(skill(dir)), CORE, 'still core');
    assert.deepEqual(listed(backup(dir)), ['SKILL.md.bak', 'mine.md', 'rules/base.md']);
    assert.equal(readFileSync(backup(dir, 0, 'rules/base.md'), 'utf8'), 'my rule\n');
    // Both editions have their own description, and both installers write the same file.
    const words = await github(t, { files: { [TAG]: worded(t, '5.4.1') } }), mine = temporary(t), theirs = temporary(t);
    assert.equal((await run('', words.url, mine)).status, 0);
    assert.equal((await install(theirs, words.url, ['--yes'])).status, 0);
    assert.match(describes(mine), /^full 5\.4\.1/);
    assert.equal(readFileSync(skill(mine, 'SKILL.md'), 'utf8'), readFileSync(skill(theirs, 'SKILL.md'), 'utf8'));
    assert.equal((await run('-Edition core', words.url, mine)).status, 0);
    assert.equal(describes(mine), 'core 5.4.1');
    assert.deepEqual(backups(mine), []);
    // Either installer reads the other's list: nothing changed, so no second backup.
    assert.equal((await install(dir, url, ['--yes'])).status, 0);
    assert.equal((await run('-Version 5.5.0')).status, 0);
    assert.equal(backups(dir).length, 1);
    const list = readFileSync(skill(dir, '.install-list'), 'utf8');
    writeFileSync(join(dir, 'outside.md'), 'not ours\n');
    writeFileSync(skill(dir, '.install-list'), `${list}${'0'.repeat(64)}  ../../../outside.md\n`);
    const kept = await run('-Uninstall');
    assert.notEqual(kept.status, 0);
    assert.match(kept.stdout, /Kept, no usable install list/);
    writeFileSync(skill(dir, '.install-list'), list);
    write(skill(dir), { 'mine.md': 'mine\n', 'rules/base.md': 'again\n' });
    const gone = await run('-Uninstall');
    assert.equal(gone.status, 0, gone.all);
    assert.deepEqual(listed(skill(dir)), ['mine.md']);
    assert.deepEqual(listed(backup(dir, 1)), ['rules/base.md']);
    assert.ok(existsSync(join(dir, 'outside.md')));
  });
}
