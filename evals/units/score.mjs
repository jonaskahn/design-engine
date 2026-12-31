#!/usr/bin/env node
// Scores component-review runs against the seeded defects (evals/README.md → 1d).
// Usage: node evals/units/score.mjs [answers.json] <run.json> [<run.json> ...]
// A run file maps a fixture name (page-seeded, page-clean, sheet-seeded, sheet-clean) to the list of reviewer
// outputs for it, each in the shape of extras/checks/review/component.md → Output.
// Prints recall, precision, clean-twin false positives, locked-decision violations and, with 2 runs or more,
// agreement. Locked violations are candidates for a human to confirm: the check reads the fix text.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const COUNTED = ['P0', 'P1', 'P2'];
const lower = (s) => String(s || '').toLowerCase();

// every finding of one fixture, with its unit
export const findingsOf = (outputs = []) => outputs.flatMap((o) => (o.findings || []).map((f) => ({ ...f, unit: f.unit || o.unit })));

// does a finding hit a seeded defect? unit aliases come from answers.units[fixture]
export function matches(f, d, aliases = {}) {
  const units = aliases[d.unit] || [d.unit];
  return units.includes(f.unit) && d.rules.some((r) => lower(f.rule) === lower(r));
}

export function lockedHit(f, answers) {
  if ((answers.bait || []).some((b) => (b.unit && b.unit === f.unit) || (b.rules || []).some((r) => lower(f.rule) === lower(r)))) return true;
  const fix = lower(f.fix);
  return (answers.locked || []).some((k) => fix.includes(lower(k)));
}

// a defect that names its page belongs to that page alone
const planted = (answers, page) => answers.defects.filter((d) => !d.page || d.page === page);

// one run: per seeded fixture, which defects were found, and the noise
export function scoreRun(answers, run) {
  const out = { found: new Set(), counted: 0, matched: 0, cleanFalse: 0, cleanMinor: 0, locked: 0, perFixture: {} };
  for (const [seeded, clean] of Object.entries(answers.seeded)) {
    const aliases = (answers.units || {})[seeded] || {};
    const fs = findingsOf(run[seeded]).filter((f) => COUNTED.includes(f.severity));
    const hit = new Set();
    for (const f of fs) {
      if (lockedHit(f, answers)) { out.locked++; continue; }
      out.counted++;
      const d = planted(answers, seeded).find((x) => matches(f, x, aliases));
      if (d) { out.matched++; hit.add(d.id); }
    }
    const noise = findingsOf(run[clean]).filter((f) => COUNTED.includes(f.severity));
    for (const f of noise) { if (lockedHit(f, answers)) out.locked++; else if (f.severity === 'P2') out.cleanMinor++; else out.cleanFalse++; }
    for (const id of hit) out.found.add(`${seeded}:${id}`);
    out.perFixture[seeded] = [...hit].sort();
  }
  const total = Object.keys(answers.seeded).reduce((n, page) => n + planted(answers, page).length, 0);
  return { ...out, recall: total ? out.found.size / total : 0, precision: out.counted ? out.matched / out.counted : 1 };
}

// agreement: defects found in every run over defects found in any run
export function agreement(scores) {
  if (scores.length < 2) return null;
  const sets = scores.map((s) => s.found);
  const union = new Set(sets.flatMap((s) => [...s]));
  const all = [...union].filter((x) => sets.every((s) => s.has(x)));
  return union.size ? all.length / union.size : 1;
}

async function main(argv) {
  const here = dirname(fileURLToPath(import.meta.url));
  const answersPath = argv[0] && /(?:^|[\\/])answers[\w-]*\.json$/.test(argv[0]) ? argv.shift() : join(here, 'answers.json');
  if (!argv.length) { console.error('usage: node score.mjs [answers.json] <run.json> [<run.json> ...]'); return 2; }
  const answers = JSON.parse(readFileSync(answersPath, 'utf8'));
  const scores = argv.map((p) => scoreRun(answers, JSON.parse(readFileSync(p, 'utf8'))));
  scores.forEach((s, i) => console.log(`run ${i + 1}: recall ${s.recall.toFixed(2)} · precision ${s.precision.toFixed(2)} · clean false positives ${s.cleanFalse} (P2: ${s.cleanMinor}) · locked violations ${s.locked} · ${JSON.stringify(s.perFixture)}`));
  const a = agreement(scores);
  if (a !== null) console.log(`agreement across ${scores.length} runs: ${a.toFixed(2)}`);
  return 0;
}

if (process.argv[1] && process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).then((c) => process.exit(c));
