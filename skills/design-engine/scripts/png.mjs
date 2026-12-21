// design-engine · png
// Decodes 8-bit PNG files and compares two of them, for fig-convert.mjs's pixel check
// (library/openpencil.md → Pixel check). Node >= 18, no dependencies (node:zlib only).
import { inflateSync } from 'node:zlib';

const SIGNATURE = '89504e470d0a1a0a';
const CHANNELS = { 0: 1, 2: 3, 4: 2, 6: 4 }; // gray, RGB, gray + alpha, RGBA

// { width, height, data: RGBA bytes }. Throws on what it can't read (16-bit, palette, interlaced).
export function decodePNG(buf) {
  if (buf.subarray(0, 8).toString('hex') !== SIGNATURE) throw new Error('not a PNG file');
  let at = 8, width = 0, height = 0, depth = 0, type = 0, interlace = 0;
  const idat = [];
  while (at < buf.length) {
    const len = buf.readUInt32BE(at), kind = buf.toString('latin1', at + 4, at + 8), body = buf.subarray(at + 8, at + 8 + len);
    if (kind === 'IHDR') { width = body.readUInt32BE(0); height = body.readUInt32BE(4); depth = body[8]; type = body[9]; interlace = body[12]; }
    else if (kind === 'IDAT') idat.push(body);
    else if (kind === 'IEND') break;
    at += 12 + len;
  }
  const ch = CHANNELS[type];
  if (depth !== 8 || !ch || interlace !== 0) throw new Error(`unsupported PNG (bit depth ${depth}, color type ${type}, interlace ${interlace})`);
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * ch, rows = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)], line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= ch ? rows[y * stride + x - ch] : 0, b = y ? rows[(y - 1) * stride + x] : 0, c = x >= ch && y ? rows[(y - 1) * stride + x - ch] : 0;
      let p = line[x];
      if (filter === 1) p += a;
      else if (filter === 2) p += b;
      else if (filter === 3) p += (a + b) >> 1;
      else if (filter === 4) { const q = a + b - c, pa = Math.abs(q - a), pb = Math.abs(q - b), pc = Math.abs(q - c); p += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      rows[y * stride + x] = p & 255;
    }
  }
  const data = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const s = i * ch, gray = ch < 3;
    data[i * 4] = rows[s]; data[i * 4 + 1] = rows[gray ? s : s + 1]; data[i * 4 + 2] = rows[gray ? s : s + 2];
    data[i * 4 + 3] = ch === 4 ? rows[s + 3] : ch === 2 ? rows[s + 1] : 255;
  }
  return { width, height, data };
}

// Share of pixels that differ by more than `tolerance` (0–255, on any channel, both flattened on white).
// Images whose sizes differ by more than `slack` px are a size mismatch; the overlap is still compared.
export function comparePNG(a, b, { tolerance = 32, slack = 2 } = {}) {
  const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height);
  const flat = (img, i, c) => { const al = img.data[i + 3] / 255; return img.data[i + c] * al + 255 * (1 - al); };
  let differ = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * a.width + x) * 4, j = (y * b.width + x) * 4;
    for (let c = 0; c < 3; c++) if (Math.abs(flat(a, i, c) - flat(b, j, c)) > tolerance) { differ++; break; }
  }
  const sizeMismatch = Math.abs(a.width - b.width) > slack || Math.abs(a.height - b.height) > slack;
  return { share: w * h ? differ / (w * h) : 1, differ, compared: w * h, sizes: [[a.width, a.height], [b.width, b.height]], sizeMismatch };
}
