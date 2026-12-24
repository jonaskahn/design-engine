// Makes the ZIP people upload to Claude, ChatGPT or Gemini: the core edition, one folder, SKILL.md at its top.
// Usage: node scripts/pack.mjs [--out <folder>] [--no-scripts]
//   --out         where the ZIP goes (default: dist)
//   --no-scripts  leave the scanner out, for a host that refuses .mjs files; the skill then searches by hand
// Fails when the core grows past what the strictest host takes, so the limits are never passed by accident.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';

export const LIMITS = { files: 90, textBytes: 28 * 1024 };

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
let out = join(root, 'dist'), scripts = true;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out' && args[i + 1]) out = resolve(args[++i]);
  else if (args[i] === '--no-scripts') scripts = false;
  else fail(`Unknown option: ${args[i]}`, 2);
}

function fail(message, code = 1) { console.error(message); process.exit(code); }

const core = join(root, 'skills/design-engine');
const files = readdirSync(core, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && !e.name.startsWith('.'))
  .map((e) => join(e.parentPath || e.path, e.name))
  .map((path) => ({ name: relative(core, path).split(sep).join('/'), data: readFileSync(path) }))
  .filter((f) => scripts || !f.name.startsWith('scripts/'));
files.push({ name: 'LICENSE', data: readFileSync(join(root, 'LICENSE')) });
files.sort((a, b) => (a.name < b.name ? -1 : 1));

const problems = [];
if (files.length > LIMITS.files) problems.push(`${files.length} files, limit ${LIMITS.files}`);
for (const f of files) if (f.name.endsWith('.md') && f.data.length > LIMITS.textBytes) problems.push(`${f.name}: ${f.data.length} bytes, limit ${LIMITS.textBytes}`);
if (files.some((f) => f.name.startsWith('extras/'))) problems.push('extras/ is inside the core folder');
if (problems.length) fail(`Not packed.\n- ${problems.join('\n- ')}`);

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

const version = /^ {2}version: "([\d.]+)"$/m.exec(readFileSync(join(core, 'SKILL.md'), 'utf8'))[1];
const file = join(out, `design-engine-core-${version}${scripts ? '' : '-no-scripts'}.zip`);
mkdirSync(out, { recursive: true });
writeFileSync(file, zip);
console.log(file);
console.error(`${files.length} files, ${Math.round(zip.length / 1024)} KB`);
