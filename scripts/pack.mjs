// Makes the files of a release. Each holds one folder, design-engine/, with SKILL.md at its top.
// Usage: node scripts/pack.mjs [--edition core|full] [--out <folder>] [--tar] [--no-scripts]
//   --edition     core (default): what people upload to Claude, ChatGPT or Gemini
//                 full: core with extras/ inside, the same files install.sh installs
//   --out         where the ZIP goes (default: dist)
//   --tar         also write the same files as .tar.gz, which install.sh and install.ps1 download. SKILL.md keeps the
//                 description of core there, because an installer can take core out of the full one; it writes the full one itself
//   --no-scripts  leave the scanner out, for a host that refuses .mjs files; the skill then searches by hand
// Core fails when it grows past what the strictest host takes, so the limits are never passed by accident. Full has no such limits.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync, gzipSync } from 'node:zlib';

export const LIMITS = { files: 90, textBytes: 28 * 1024 };

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
let out = join(root, 'dist'), scripts = true, tar = false, edition = 'core';
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out' && args[i + 1]) out = resolve(args[++i]);
  else if (args[i] === '--edition' && ['core', 'full'].includes(args[i + 1])) edition = args[++i];
  else if (args[i] === '--tar') tar = true;
  else if (args[i] === '--no-scripts') scripts = false;
  else fail(`Unknown option: ${args[i]}`, 2);
}
if (!scripts && edition === 'full') fail('--no-scripts is for core only: the checks in extras/ need the scanner', 2);

function fail(message, code = 1) { console.error(message); process.exit(code); }

const core = join(root, 'skills/design-engine');
const read = (dir, prefix = '') => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && !e.name.startsWith('.'))
  .map((e) => join(e.parentPath || e.path, e.name))
  .map((path) => ({ name: prefix + relative(dir, path).split(sep).join('/'), data: readFileSync(path) }));
const files = read(core).filter((f) => scripts || !f.name.startsWith('scripts/'));
files.push({ name: 'LICENSE', data: readFileSync(join(root, 'LICENSE')) });

const problems = [];
if (files.some((f) => f.name.startsWith('extras/'))) problems.push('extras/ is inside the core folder');
if (edition === 'core') {
  if (files.length > LIMITS.files) problems.push(`${files.length} files, limit ${LIMITS.files}`);
  for (const f of files) if (f.name.endsWith('.md') && f.data.length > LIMITS.textBytes) problems.push(`${f.name}: ${f.data.length} bytes, limit ${LIMITS.textBytes}`);
}
if (problems.length) fail(`Not packed.\n- ${problems.join('\n- ')}`);
if (edition === 'full') files.push(...read(join(root, 'extras'), 'extras/'));
files.sort((a, b) => (a.name < b.name ? -1 : 1));
const forInstaller = [...files];
if (edition === 'full') {
  const at = files.findIndex((f) => f.name === 'SKILL.md'), text = readFileSync(join(root, 'extras/description.txt'), 'utf8').split(/\r?\n/)[0];
  files[at] = { name: 'SKILL.md', data: Buffer.from(files[at].data.toString('utf8').replace(/^description: .*$/m, () => `description: ${text}`)) };
}

const table = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (data) => { let c = 0xffffffff; for (const byte of data) c = table[(c ^ byte) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };

// Fixed date (1980-01-01), so the same files always give the same ZIP.
const local = [], central = [];
let offset = 0;
for (const f of files) {
  const name = Buffer.from(`design-engine/${f.name}`), body = deflateRawSync(f.data, { level: 9 });
  const shared = Buffer.alloc(26);
  shared.writeUInt16LE(20, 0); shared.writeUInt16LE(0x0800, 2); shared.writeUInt16LE(8, 4); shared.writeUInt16LE(0x21, 8);
  shared.writeUInt32LE(crc32(f.data), 10); shared.writeUInt32LE(body.length, 14); shared.writeUInt32LE(f.data.length, 18); shared.writeUInt16LE(name.length, 22);
  const tail = Buffer.alloc(14);
  tail.writeUInt32LE(0, 6); tail.writeUInt32LE(offset, 10);
  local.push(Buffer.from('PK\x03\x04', 'latin1'), shared, name, body);
  central.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), shared, tail, name);
  offset += 30 + name.length + body.length;
}
const directory = Buffer.concat(central), end = Buffer.alloc(22);
end.write('PK\x05\x06', 'latin1');
end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(directory.length, 12); end.writeUInt32LE(offset, 16);
const zip = Buffer.concat([...local, directory, end]);

// The plain ustar format, with the same fixed date and no owner, so these bytes repeat too.
function archive() {
  const parts = [], pad = (length) => Buffer.alloc((512 - (length % 512)) % 512);
  for (const f of forInstaller) {
    const name = Buffer.from(`design-engine/${f.name}`), head = Buffer.alloc(512);
    if (name.length > 100) fail(`Not packed: the name is over 100 bytes: ${f.name}`);
    const octal = (value, at, digits) => head.write(value.toString(8).padStart(digits, '0'), at, 'latin1');
    name.copy(head);
    octal(0o644, 100, 7); octal(0, 108, 7); octal(0, 116, 7); octal(f.data.length, 124, 11); octal(Date.UTC(1980, 0, 1) / 1000, 136, 11);
    head.write('        0', 148, 'latin1'); head.write('ustar\x0000', 257, 'latin1');
    octal(head.reduce((sum, byte) => sum + byte, 0), 148, 6); head[154] = 0;
    parts.push(head, f.data, pad(f.data.length));
  }
  const packed = gzipSync(Buffer.concat([...parts, Buffer.alloc(1024)]), { level: 9 });
  packed[9] = 255; // the system it was made on: unknown
  return packed;
}

const version = /^ {2}version: "([\d.]+)"$/m.exec(readFileSync(join(core, 'SKILL.md'), 'utf8'))[1];
const file = join(out, `design-engine-${edition}-${version}${scripts ? '' : '-no-scripts'}.zip`);
mkdirSync(out, { recursive: true });
writeFileSync(file, zip);
console.log(file);
if (tar) {
  const small = file.replace(/\.zip$/, '.tar.gz');
  writeFileSync(small, archive());
  console.log(small);
}
console.error(`${files.length} files, ${Math.round(zip.length / 1024)} KB`);
