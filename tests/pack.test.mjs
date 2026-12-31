// The files of a release: one folder, SKILL.md at its top. Core stays inside the limits of the strictest host; full is what the installer gives.
import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { crc32 as zlibCrc, gunzipSync, inflateRawSync } from 'node:zlib';
import { core, root } from './edition.mjs';

const pack = (script, ...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });

// Reads the ZIP through its central directory, as an unzip tool does.
function entries(file) {
  const zip = readFileSync(file), end = zip.lastIndexOf(Buffer.from('PK\x05\x06', 'latin1')), found = new Map();
  let at = zip.readUInt32LE(end + 16);
  for (let n = zip.readUInt16LE(end + 10); n > 0; n--) {
    const size = zip.readUInt32LE(at + 20), name = zip.toString('utf8', at + 46, at + 46 + zip.readUInt16LE(at + 28)), start = zip.readUInt32LE(at + 42);
    const body = start + 30 + zip.readUInt16LE(start + 26) + zip.readUInt16LE(start + 28), data = inflateRawSync(zip.subarray(body, body + size));
    if (zlibCrc) assert.equal(zlibCrc(data), zip.readUInt32LE(at + 16), `checksum of ${name}`);
    found.set(name, data);
    at += 46 + zip.readUInt16LE(at + 28) + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32);
  }
  return found;
}

function temporary(t) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-pack-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('the upload ZIP holds core only, with SKILL.md at the top of one folder', (t) => {
  const dir = temporary(t), run = pack(join(root, 'scripts/pack.mjs'), '--out', dir);
  assert.equal(run.status, 0, run.stderr);
  const zip = entries(run.stdout.trim()), names = [...zip.keys()];
  assert.ok(names.every((n) => n.startsWith('design-engine/')), 'one folder');
  assert.equal(names.filter((n) => n.endsWith('SKILL.md')).join(), 'design-engine/SKILL.md');
  assert.ok(names.includes('design-engine/LICENSE'));
  assert.ok(names.length <= 90 && !names.some((n) => n.includes('/extras/')));
  assert.equal(zip.get('design-engine/SKILL.md').toString(), readFileSync(join(core, 'SKILL.md'), 'utf8'));
  const again = pack(join(root, 'scripts/pack.mjs'), '--out', join(dir, 'again'));
  assert.deepEqual(readFileSync(again.stdout.trim()), readFileSync(run.stdout.trim()), 'same files, same ZIP');
  const bare = pack(join(root, 'scripts/pack.mjs'), '--out', dir, '--no-scripts');
  const text = entries(bare.stdout.trim());
  assert.ok(![...text.keys()].some((n) => n.endsWith('.mjs')));
  assert.match(text.get('design-engine/rules/numbers.md').toString(), /`COMFORT`/, 'the numbers stay when the scripts are left out');
});

test('the full ZIP is an installed full edition', (t) => {
  const dir = temporary(t), run = pack(join(root, 'scripts/pack.mjs'), '--edition', 'full', '--out', dir);
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /design-engine-full-\d+\.\d+\.\d+\.zip$/m);
  const zip = entries(run.stdout.trim());
  assert.ok(zip.has('design-engine/SKILL.md') && zip.has('design-engine/extras/index.md'));
  const install = spawnSync('bash', [join(root, 'install.sh'), '--project', '--target', dir, '--agent', 'codex', '--yes'], { encoding: 'utf8', env: { ...process.env, HOME: dir } });
  assert.equal(install.status, 0, install.stderr);
  const skill = join(dir, '.agents/skills/design-engine');
  const installed = readdirSync(skill, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && e.name !== '.install-list').map((e) => join(e.parentPath || e.path, e.name));
  const name = (path) => `design-engine/${relative(skill, path).split(sep).join('/')}`;
  assert.deepEqual([...zip.keys()].sort(), installed.map(name).sort());
  for (const path of installed) assert.ok(zip.get(name(path)).equals(readFileSync(path)), name(path));
  assert.equal(pack(join(root, 'scripts/pack.mjs'), '--edition', 'full', '--out', dir, '--no-scripts').status, 2);
  assert.equal(pack(join(root, 'scripts/pack.mjs'), '--edition', 'lite', '--out', dir).status, 2);
});

test('--tar adds a small archive with the same files as the ZIP, for the installers', (t) => {
  for (const edition of ['core', 'full']) {
    const dir = temporary(t), run = pack(join(root, 'scripts/pack.mjs'), '--edition', edition, '--tar', '--out', dir);
    assert.equal(run.status, 0, run.stderr);
    const [zip, tar] = run.stdout.trim().split('\n');
    assert.equal(tar, zip.replace(/\.zip$/, '.tar.gz'));
    const bytes = readFileSync(tar);
    assert.ok(bytes.length < 2 * 1024 * 1024, `${edition}: ${bytes.length} bytes`);
    assert.equal(gunzipSync(bytes).toString('latin1', 100, 107), '0000644', 'readable for everyone after unpacking');
    mkdirSync(join(dir, 'out'));
    const unpack = spawnSync('tar', ['-xzf', tar.slice(dir.length + 1), '-C', 'out'], { cwd: dir, encoding: 'utf8' });
    assert.deepEqual([unpack.status, unpack.stderr], [0, '']);
    const files = entries(zip), found = readdirSync(join(dir, 'out'), { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => relative(join(dir, 'out'), join(e.parentPath || e.path, e.name)).split(sep).join('/'));
    assert.deepEqual(found.sort(), [...files.keys()].sort());
    const describes = /^description: .*$/m, own = readFileSync(join(core, 'SKILL.md'), 'utf8');
    for (const [name, data] of files) if (name !== 'design-engine/SKILL.md') assert.ok(data.equals(readFileSync(join(dir, 'out', name))), name);
    assert.equal(readFileSync(join(dir, 'out/design-engine/SKILL.md'), 'utf8'), own, 'the installer writes the description of full itself');
    const shown = edition === 'core' ? describes.exec(own)[0] : `description: ${readFileSync(join(root, 'extras/description.txt'), 'utf8').trimEnd()}`;
    assert.equal(files.get('design-engine/SKILL.md').toString(), own.replace(describes, () => shown), 'the ZIP is ready to use');
    const again = pack(join(root, 'scripts/pack.mjs'), '--edition', edition, '--tar', '--out', join(dir, 'again'));
    assert.deepEqual(readFileSync(again.stdout.trim().split('\n')[1]), bytes, 'same files, same archive');
  }
});

test('packing stops when core grows past the limits', (t) => {
  const dir = temporary(t);
  mkdirSync(join(dir, 'scripts')); mkdirSync(join(dir, 'skills'));
  cpSync(join(root, 'scripts/pack.mjs'), join(dir, 'scripts/pack.mjs'));
  cpSync(join(root, 'LICENSE'), join(dir, 'LICENSE'));
  cpSync(core, join(dir, 'skills/design-engine'), { recursive: true });
  writeFileSync(join(dir, 'skills/design-engine/rules/long.md'), 'x'.repeat(29 * 1024));
  for (let i = 0; i < 40; i++) writeFileSync(join(dir, `skills/design-engine/rules/more-${i}.md`), 'x');
  const run = pack(join(dir, 'scripts/pack.mjs'), '--out', join(dir, 'dist'));
  assert.equal(run.status, 1);
  assert.match(run.stderr, /\d+ files, limit 90/);
  assert.match(run.stderr, /rules\/long\.md: 29696 bytes, limit 28672/);
  cpSync(join(root, 'extras'), join(dir, 'extras'), { recursive: true });
  assert.equal(pack(join(dir, 'scripts/pack.mjs'), '--edition', 'full', '--out', join(dir, 'dist')).status, 0, 'the limits are for core only');
});
