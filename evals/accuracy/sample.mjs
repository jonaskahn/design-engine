// Draws the alerts to judge: up to <n> serious (Floor, Hard) ones per project, at random with a fixed seed.
// Usage: node evals/accuracy/sample.mjs <scanner.mjs> <folder of checkouts> <n> <seed> <out.json>
// It only reads the checkouts. Prints each alert with the lines around it; <out.json> gets the list to label.
import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const [scanner, dir, per, seed, out] = process.argv.slice(2);
let s = +seed; const rnd = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32; };
const all = [];
for (const repo of readdirSync(dir).sort()) {
  const t0 = Date.now(), r = spawnSync(process.execPath, [scanner, '.', '--json'], { cwd: join(dir, repo), encoding: 'utf8', maxBuffer: 1 << 30 });
  if (r.status === 2 || !r.stdout) { console.log(repo, 'ERR', r.stderr.slice(0, 200)); continue; }
  const j = JSON.parse(r.stdout), live = j.findings.filter((f) => !f.waived && (f.tier === 'floor' || f.tier === 'hard')).sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.id.localeCompare(b.id));
  const by = {}; for (const f of live) by[f.id] = (by[f.id] || 0) + 1;
  console.log(repo, `files ${j.files} floor ${j.floor} hard ${j.hard} ${((Date.now() - t0) / 1000).toFixed(1)}s`, JSON.stringify(by));
  const pool = [...live]; for (let i = pool.length - 1; i > 0; i--) { const k = Math.floor(rnd() * (i + 1)); [pool[i], pool[k]] = [pool[k], pool[i]]; }
  for (const f of pool.slice(0, +per)) all.push({ repo, tier: f.tier, id: f.id, file: f.file, line: f.line, match: f.match, value: f.value, of: live.length });
}
writeFileSync(out, JSON.stringify(all, null, 1));
all.forEach((f, n) => { const l = readFileSync(join(dir, f.repo, f.file), 'utf8').split(/\r?\n/); console.log(`\n#${n + 1} ${f.repo} ${f.id}[${f.value ?? ''}] ${f.file}:${f.line} «${String(f.match).slice(0, 90)}»`); for (let i = Math.max(0, f.line - 4); i < Math.min(l.length, f.line + 5); i++) console.log(`${i + 1 === f.line ? '>' : ' '} ${l[i].slice(0, 190)}`); });
