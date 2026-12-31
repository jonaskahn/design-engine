// How often a serious alert (Floor, Hard) is right, from alerts a person judged. The gate for the automatic check.
// Usage: node evals/accuracy/score.mjs [round.json]   (default: the newest round)
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const GATE = 85; // percent, fixed in the plan before the first round
export function score(alerts) {
  const n = alerts.length, right = alerts.filter((a) => a.label === 'true').length, p = right / n, z = 1.96;
  // Wilson interval: what the share could be in projects like these
  const mid = (p + z * z / (2 * n)) / (1 + z * z / n), half = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n);
  const rules = {};
  for (const a of alerts) { const r = rules[a.rule] ??= { right: 0, of: 0 }; r.of++; if (a.label === 'true') r.right++; }
  return { n, right, percent: 100 * p, low: 100 * (mid - half), high: 100 * (mid + half), pass: 100 * p >= GATE, rules };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = dirname(fileURLToPath(import.meta.url)), file = process.argv[2] ?? join(dir, readdirSync(dir).filter((f) => /^round-\d+\.json$/.test(f)).sort((a, b) => parseInt(a.slice(6)) - parseInt(b.slice(6))).at(-1));
  const s = score(JSON.parse(readFileSync(file, 'utf8')).alerts);
  console.log(`${s.right} of ${s.n} alerts right: ${s.percent.toFixed(1)}% (95% interval ${s.low.toFixed(0)} to ${s.high.toFixed(0)}%). Gate ${GATE}%: ${s.pass ? 'met' : 'NOT met'}`);
  for (const [id, r] of Object.entries(s.rules).sort((a, b) => b[1].of - a[1].of)) console.log(`  ${id.padEnd(20)} ${r.right} of ${r.of}`);
}
