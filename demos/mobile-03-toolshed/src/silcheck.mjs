// Render every silhouette as ink on white, big, and print an ASCII bitmap (verification without eyes).
// usage: node demos/mobile-03-toolshed/src/silcheck.mjs [name ...]
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
import { SIL } from './sprite.mjs'; import { decode, ascii } from './ascii.mjs';
const root = new URL('../', import.meta.url).pathname; const tmp = '/private/tmp/claude-501/s/038913959910/scratchpad/sil/';
const argv = process.argv.slice(2); const out = argv.includes('--out'); const cols = +(argv.find(a => a.startsWith('--cols='))||'--cols=64').split('=')[1];
const names = argv.filter(a => !a.startsWith('--')).length ? argv.filter(a => !a.startsWith('--')) : Object.keys(SIL);
const S = 256;
const html = `<!doctype html><body style="margin:0;background:#fff"><svg width="${S * names.length}" height="${S}" style="display:block">${names.map((k, i) => `<svg x="${i * S}" width="${S}" height="${S}" viewBox="-3 -3 70 70"><g fill="#000" stroke="#000" stroke-width="4" stroke-linejoin="round">${SIL[k]}</g><g fill="${out ? '#fff' : '#000'}">${SIL[k]}</g></svg>`).join('')}</svg>`;
fs.writeFileSync(tmp + 'sil.html', html);
execFileSync('node', [root + '../tools/shot.mjs', tmp + 'sil.html', tmp + 'sil.png', '--w', String(S * names.length), '--h', String(S), '--scale', '1'], { stdio: 'ignore' });
const img = decode(tmp + 'sil.png');
names.forEach((k, i) => { console.log('== ' + k); console.log(ascii(img, i * S, 0, S, S, cols, cols / 2, 128).replace(/\s+$/gm, '')); });
