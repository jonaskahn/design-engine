// install.sh as users run it: piped into bash, taking a release from the web. A small server on this machine plays GitHub;
// every home and project is a temporary folder.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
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
    if (request.url === '/releases/latest') return response.writeHead(302, { location: latest }).end();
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
const TAG = '/archive/refs/tags/v5.4.0.tar.gz', MAIN = '/archive/refs/heads/main.tar.gz';

// Put before the script: these tools then look as if they are not on the machine.
const without = (...names) => `command() { if [[ $1 == -v && ' ${names.join(' ')} ' == *" $2 "* ]]; then return 1; fi; builtin command "$@"; }\n`;

test('without a source option the newest finished release is installed, not main', async (t) => {
  const dir = temporary(t), { url, asked } = await github(t, { files: { [TAG]: source(t, '5.4.0'), [MAIN]: source(t, '9.9.9') } });
  const first = await install(dir, url, ['--yes']);
  assert.equal(first.status, 0, first.stderr);
  assert.match(readFileSync(skill(dir, 'SKILL.md'), 'utf8'), /"5\.4\.0"/);
  assert.match(first.stdout, /Newest release: v5\.4\.0/);
  assert.match(first.stdout, /✓ Installed 5\.4\.0/);
  assert.ok(!asked.includes(MAIN), 'main is never asked for');
});

test('an update shows the old and the new version', async (t) => {
  const dir = temporary(t), { url } = await github(t, { files: { [TAG]: source(t, '5.4.0') } });
  write(skill(dir), { 'SKILL.md': skillText('4.1.0'), 'extras/index.md': 'old\n' });
  const run = await install(dir, url, ['--yes']);
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /✓ Installed 4\.1\.0 → 5\.4\.0/);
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

test('a checkout installs itself and asks the web nothing', async (t) => {
  const dir = temporary(t);
  const run = spawnSync('bash', [join(root, 'install.sh'), '--project', '--target', dir, '--agent', 'codex', '--yes'], { encoding: 'utf8', env: { ...process.env, HOME: dir, DESIGN_ENGINE_BASE_URL: 'http://127.0.0.1:1' } });
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /Using the checkout/);
});
