// Shared by the kit: seeded chance, plain files, the rule for better, same and worse.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const KIT = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(KIT, '../..');
export const NOT_CHECKED = 3; // the same exit code as measure.mjs and the probe
export const json = (file) => JSON.parse(readFileSync(file, 'utf8'));
export const hash = (data) => createHash('sha256').update(data).digest('hex');
export const isMain = (url) => !!process.argv[1] && resolve(process.argv[1]) === fileURLToPath(url);

// The same seed always gives the same order (mulberry32)
export function chance(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32; };
}
export function shuffle(list, next) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

// Reads `--name value` and `--switch`; anything unknown is an error, so a typing mistake never starts the wrong run
export function options(argv, { values = [], switches = [], usage }) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const name = argv[i].replace(/^--/, '');
    if (!argv[i].startsWith('--')) out._.push(argv[i]);
    else if (values.includes(name) && argv[i + 1] !== undefined) out[name] = argv[++i];
    else if (switches.includes(name)) out[name] = true;
    else stop(`Unknown or incomplete option: ${argv[i]}\n${usage}`);
  }
  return out;
}
export function stop(message, code = 2) { console.error(message); process.exit(code); }

// evals/README.md → 1j. The numbers have one home: evals/briefs/baseline.json
export const RULE = json(resolve(ROOT, 'evals/briefs/baseline.json')).verdict;
// How often would luck alone give a result at least this uneven, in either direction? (exact sign test)
export function luck(wins, losses) {
  const n = wins + losses;
  if (!n) return 1;
  let one = 0.5 ** n, tail = 0;
  for (let k = 0; k <= Math.min(wins, losses); k++) { tail += one; one *= (n - k) / (k + 1); }
  return Math.min(1, 2 * tail);
}
// `of`: all briefs, when too many undecided ones forbid a verdict (votes). Faults leave it out.
export function verdict(wins, losses, of = 0) {
  const n = wins + losses, p = luck(wins, losses), share = n ? Math.max(wins, losses) / n : 0;
  const clear = p <= RULE.chance && share >= RULE.share && n >= of * RULE.decided;
  return { answer: !clear ? 'same' : wins > losses ? 'better' : 'worse', wins, losses, luck: p };
}
