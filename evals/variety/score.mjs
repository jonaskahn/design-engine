#!/usr/bin/env node
// Do fresh runs of one brief still look alike? Reads what somebody wrote down from each run (evals/README.md → 1g) and
// counts how often the same choice came back. It judges sameness only: whether a run fits its job is `fits`, set by a person.
//   node evals/variety/score.mjs runs.json     exit 1: the gate fails · 2: the file is not usable
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const RUNS = 5;
// most runs of one brief that may share a value; there are few good first answers, so it may repeat more
const MOST = { headline: 2, typeface: 2, concept: 2, accent: 2, firstRow: 2, answer: 3 };

const word = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
// #C96442 and #CC6A3F are one accent to the eye: twelve hue groups, and one for greys
export function hue(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex ?? '');
  if (!m) return word(hex);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255), max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  if (d < 0.08) return 'grey';
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return `hue ${Math.round(h * 2) % 12}`;
}

export function score({ briefs }) {
  if (!Array.isArray(briefs) || !briefs.length) throw new Error('no briefs');
  return briefs.map(({ name, runs }) => {
    if (runs?.length !== RUNS) throw new Error(`${name}: ${RUNS} runs needed, ${runs?.length ?? 0} given`);
    const same = Object.entries(MOST).map(([trait, most]) => {
      const seen = {};
      for (const run of runs) {
        if (!run[trait]) throw new Error(`${name}: a run has no ${trait}; write "locked" when the brief fixed it`);
        const v = trait === 'accent' ? hue(run[trait]) : word(run[trait]);
        if (v !== 'locked') seen[v] = (seen[v] ?? 0) + 1;
      }
      const [value, count] = Object.entries(seen).sort((a, b) => b[1] - a[1])[0] ?? ['locked', 0];
      return { trait, value, count, most, ok: count <= most };
    });
    if (runs.some((r) => typeof r.fits !== 'boolean')) throw new Error(`${name}: every run needs fits: true or false`);
    const misfits = runs.filter((r) => !r.fits).length;
    return { name, same, misfits, ok: same.every((s) => s.ok) && !misfits };
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let result;
  try { result = score(JSON.parse(readFileSync(process.argv[2], 'utf8'))); } catch (e) { console.error(`Not usable: ${e.message}`); process.exit(2); }
  for (const b of result) {
    console.log(`${b.ok ? 'pass' : 'FAIL'}  ${b.name} · ${b.misfits} of ${RUNS} do not fit the job`);
    for (const s of b.same) console.log(`      ${s.ok ? 'ok  ' : 'same'} ${s.trait}: "${s.value}" in ${s.count} of ${RUNS}, at most ${s.most}`);
  }
  process.exitCode = result.every((b) => b.ok) ? 0 : 1;
}
