// HTML to .fig by conversion (library/openpencil.md → Convert): import flags, the marked-copy guard, the font
// gate and the pixel check. A stub `openpencil` (OPENPENCIL_BIN) stands in for the CLI, so CI needs no app.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';
import { decodePNG, comparePNG } from '../skills/design-engine/scripts/png.mjs';
import { unmarked, defaultModes, fontFix } from '../skills/design-engine/scripts/fig-convert.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const convert = join(root, 'skills/design-engine/scripts/fig-convert.mjs');
const posix = { skip: process.platform === 'win32' ? 'the stub CLI is a shebang script' : false };

function temporary(t) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-convert-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

// A plain RGB PNG with one filter type per row, so the decoder's unfilter paths run.
function png(width, height, pixel) {
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, body) => { const len = Buffer.alloc(4); len.writeUInt32BE(body.length); const tb = Buffer.concat([Buffer.from(type, 'latin1'), body]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(tb)); return Buffer.concat([len, tb, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr[8] = 8; ihdr[9] = 2;
  const stride = width * 3, raw = Buffer.alloc((stride + 1) * height), plain = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) plain.set(pixel(x, y), y * stride + x * 3);
  for (let y = 0; y < height; y++) {
    const f = y % 5; raw[y * (stride + 1)] = f;
    for (let i = 0; i < stride; i++) {
      const a = i >= 3 ? plain[y * stride + i - 3] : 0, b = y ? plain[(y - 1) * stride + i] : 0, c = i >= 3 && y ? plain[(y - 1) * stride + i - 3] : 0;
      const pred = f === 0 ? 0 : f === 1 ? a : f === 2 ? b : f === 3 ? (a + b) >> 1 : (() => { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); return pa <= pb && pa <= pc ? a : pb <= pc ? b : c; })();
      raw[y * (stride + 1) + 1 + i] = (plain[y * stride + i] - pred) & 255;
    }
  }
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
const card = (x, y) => (x > 4 && x < 15 && y > 4 && y < 15 ? [37, 99, 235] : [250, 250, 249]);

// Stub: `import` writes a file and logs its arguments; `fonts` answers from FONTS; `export` copies FIG_PNG.
function stub(dir) {
  const bin = join(dir, 'openpencil');
  writeFileSync(bin, `#!${process.execPath}
const fs = require('node:fs');
const args = process.argv.slice(2);
fs.appendFileSync(${JSON.stringify(join(dir, 'calls.log'))}, JSON.stringify(args) + '\\n');
const out = args[args.indexOf('-o') + 1];
if (args[0] === 'import') { fs.writeFileSync(out, 'fig'); process.stdout.write('{}'); process.exit(0); }
if (args[0] === 'fonts') {
  const replaced = process.env.FONTS === 'replaced';
  process.stdout.write(JSON.stringify({ faithful: !replaced, faces: [
    { family: 'Source Serif 4', style: 'Regular', status: 'available', substituteFamily: null, nodeIds: ['1:2'] },
    { family: replaced ? 'SF Pro' : 'Inter', style: 'Semibold', status: replaced ? 'substituted' : 'available', substituteFamily: replaced ? 'Inter' : null, nodeIds: ['1:3', '1:4'] },
  ], issues: [] }));
  process.exit(0);
}
if (args[0] === 'export') { fs.copyFileSync(process.env.FIG_PNG, out); process.exit(0); }
process.exit(2);
`);
  chmodSync(bin, 0o755);
  return bin;
}
function run(dir, args, env = {}) {
  return spawnSync(process.execPath, [convert, ...args], { cwd: dir, encoding: 'utf8', env: { ...process.env, OPENPENCIL_BIN: stub(dir), ...env } });
}
const page = '<!doctype html><html data-theme="light"><head><style>:root[data-theme=dark] { color-scheme: dark; }</style></head><body><button class="btn">Save</button></body></html>\n';

test('the decoder reads every filter type and the comparison counts differing pixels', () => {
  const a = decodePNG(png(20, 20, card));
  assert.equal(a.width, 20);
  assert.deepEqual([...a.data.subarray((7 * 20 + 7) * 4, (7 * 20 + 7) * 4 + 4)], [37, 99, 235, 255]);
  assert.equal(comparePNG(a, a).share, 0);
  const moved = decodePNG(png(20, 20, (x, y) => card(x - 2, y)));
  const r = comparePNG(a, moved);
  assert.ok(r.share > 0.05 && r.share < 0.2, String(r.share));
  assert.equal(comparePNG(a, decodePNG(png(26, 20, card))).sizeMismatch, true);
  assert.throws(() => decodePNG(Buffer.from('not a png')), /not a PNG/);
});

test('converts with variables, modes and components, then the font gate passes', posix, (t) => {
  const dir = temporary(t);
  writeFileSync(join(dir, 'orders.html'), page);
  const r = run(dir, ['orders.html', '--json']);
  assert.equal(r.status, 0, r.stderr);
  const out = JSON.parse(r.stdout);
  assert.equal(out.status, 'converted');
  assert.deepEqual(out.modes, ['Light', 'Dark']);
  assert.ok(existsSync(join(dir, 'orders.fig')));
  const importArgs = JSON.parse(readFileSync(join(dir, 'calls.log'), 'utf8').split('\n')[0]);
  assert.equal(importArgs[0], 'import');
  for (const flag of ['--variables', '--modes', '--components']) assert.ok(importArgs.includes(flag), flag);
  assert.deepEqual(JSON.parse(importArgs[importArgs.indexOf('--modes') + 1])[1], { name: 'Dark', rootAttributes: { 'data-theme': 'dark' } });
  assert.deepEqual(readdirSync(dir).filter((n) => n.startsWith('.design-engine-convert-')), [], 'no work folder left');
});

test('a replaced font rejects the conversion and writes no .fig', posix, (t) => {
  const dir = temporary(t);
  writeFileSync(join(dir, 'orders.html'), page);
  const r = run(dir, ['orders.html'], { FONTS: 'replaced' });
  assert.equal(r.status, 4);
  assert.match(r.stdout, /Rejected: 1 font face\(s\) replaced/);
  assert.match(r.stdout, /SF Pro Semibold → Inter on 2 layer\(s\): install SF Pro from https:\/\/developer\.apple\.com\/fonts\//);
  assert.equal(existsSync(join(dir, 'orders.fig')), false);
});

test('the pixel check verifies a close match and refuses a different one', posix, (t) => {
  const dir = temporary(t);
  writeFileSync(join(dir, 'orders.html'), page);
  writeFileSync(join(dir, 'html.png'), png(20, 20, card));
  writeFileSync(join(dir, 'same.png'), png(20, 20, card));
  writeFileSync(join(dir, 'moved.png'), png(20, 20, (x, y) => card(x - 3, y)));
  const same = run(dir, ['orders.html', '--compare', 'html.png', '--json'], { FIG_PNG: join(dir, 'same.png') });
  assert.equal(same.status, 0, same.stderr);
  assert.equal(JSON.parse(same.stdout).status, 'verified');
  const moved = run(dir, ['orders.html', '--compare', 'html.png'], { FIG_PNG: join(dir, 'moved.png') });
  assert.equal(moved.status, 5);
  assert.match(moved.stdout, /Not verified: \d+\.\d% of pixels differ/);
  assert.ok(existsSync(join(dir, 'orders.fig')), 'a converted file stays, reported as not verified');
});

test('a marked copy may add data-op marks and nothing else', posix, (t) => {
  const dir = temporary(t);
  writeFileSync(join(dir, 'orders.html'), page);
  writeFileSync(join(dir, 'marked.html'), page.replace('<button class="btn">', '<button class="btn" data-op-component="Button" data-op-text=\'Label\'>'));
  const ok = run(dir, ['orders.html', '--marked', 'marked.html', '--json']);
  assert.equal(ok.status, 0, ok.stderr);
  assert.equal(JSON.parse(ok.stdout).components, 1);
  writeFileSync(join(dir, 'changed.html'), page.replace('Save', 'Save all').replace('<button', '<button data-op-component="Button"'));
  const bad = run(dir, ['orders.html', '--marked', 'changed.html']);
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /changes more than data-op-\* marks/);
});

test('no CLI: Not checked, exit 3, the HTML stays the mockup', (t) => {
  const dir = temporary(t);
  writeFileSync(join(dir, 'orders.html'), page);
  const r = spawnSync(process.execPath, [convert, 'orders.html'], { cwd: dir, encoding: 'utf8', env: { ...process.env, OPENPENCIL_BIN: join(dir, 'missing') } });
  assert.equal(r.status, 3);
  assert.match(r.stdout, /Not checked: no OpenPencil CLI/);
  assert.equal(existsSync(join(dir, 'orders.fig')), false);
});

test('helpers: marks strip cleanly, modes follow the design, fonts name their fix', () => {
  assert.equal(unmarked('<div data-op-component-set="Tabs"><a data-op-variant="State=On" data-op-hidden>x</a></div>'), '<div><a>x</a></div>');
  assert.deepEqual(defaultModes('<html>', 'colors:\n  surface: "#fff"\n'), [{ name: 'Light' }]);
  assert.equal(defaultModes('<html>', 'colors:\n  surface-dark: "#111"\n').length, 2);
  assert.match(fontFix('Segoe UI Variable'), /ships with Windows/);
  assert.match(fontFix('Fraunces'), /install Fraunces/);
});
