// design-engine · probe · png
// Reads a screenshot's pixels in Node, with the built-in zlib only. The page never decodes its own picture: a strict
// content security policy or a photo from another site (a tainted canvas) can't stop it.
// Browsers write 8-bit RGB or RGBA without interlacing. Anything else gives null, and null is "not measured".
import { inflateSync } from 'node:zlib';

// { w, h, at(x, y) → [r, g, b] }, or null
export function decodePng(buf) {
  try {
    if (buf.readUInt32BE(0) !== 0x89504e47) return null;
    let w = 0, h = 0, bytes = 0;
    const packed = [];
    for (let i = 8; i + 8 <= buf.length;) {
      const size = buf.readUInt32BE(i), kind = buf.toString('latin1', i + 4, i + 8), body = buf.subarray(i + 8, i + 8 + size);
      if (kind === 'IHDR') {
        w = body.readUInt32BE(0); h = body.readUInt32BE(4);
        bytes = { 2: 3, 6: 4 }[body[9]];
        if (body[8] !== 8 || !bytes || body[12] !== 0) return null;
      } else if (kind === 'IDAT') packed.push(body);
      else if (kind === 'IEND') break;
      i += size + 12;
    }
    const raw = inflateSync(Buffer.concat(packed)), row = w * bytes;
    if (!w || !h || raw.length < (row + 1) * h) return null;
    const px = new Uint8Array(row * h);
    for (let y = 0; y < h; y++) {
      const filter = raw[y * (row + 1)], from = y * (row + 1) + 1, to = y * row;
      for (let x = 0; x < row; x++) {
        const a = x >= bytes ? px[to + x - bytes] : 0, b = y ? px[to + x - row] : 0, c = x >= bytes && y ? px[to + x - row - bytes] : 0;
        let add = 0;
        if (filter === 1) add = a;
        else if (filter === 2) add = b;
        else if (filter === 3) add = (a + b) >> 1;
        else if (filter === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); add = pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
        else if (filter) return null;
        px[to + x] = raw[from + x] + add;
      }
    }
    return { w, h, at: (x, y) => { const i = y * row + x * bytes; return [px[i], px[i + 1], px[i + 2]]; } };
  } catch { return null; }
}
