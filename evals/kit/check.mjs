#!/usr/bin/env node
// design-engine · test kit: tries the whole chain for free. Fake agent, made-up pictures, made-up votes.
// Usage: node evals/kit/check.mjs [--keep <folder>]   (keeps the files there, to look at the voting page)
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { KIT, RULE, chance, isMain, json, options } from './lib.mjs';
import { judge, votesByBrief } from './analyze.mjs';

// Made-up voters. `likes`: how often one of them prefers the new version; `spread`: how much that differs from brief to brief;
// `unsure`: share of "no difference"; `side`: always votes "left" or "right" instead
export function madeUpVotes(key, { seed, voters = 3, likes = 0.5, spread = 0, unsure = 0.1, side = null }) {
  const next = chance(seed), taste = {};
  for (const p of key.pairs) taste[p.brief] ??= Math.min(1, Math.max(0, likes + spread * (2 * next() - 1)));
  return Array.from({ length: voters }, (_, i) => ({
    page: key.page, voter: `voter ${i + 1}`, maker: false,
    votes: key.pairs.map((p) => {
      const choice = side ?? (next() < unsure ? 'none' : (next() < taste[p.brief]) === (p.left === key.new) ? 'left' : 'right');
      return { pair: p.pair, choice, reason: '', seconds: 5 };
    }),
  }));
}
export function madeUpKey(briefs, seed) {
  const next = chance(seed + 7919);
  return { page: 'made-up', new: 'new', old: 'old', pairs: Array.from({ length: briefs }, (_, i) => { const left = next() < 0.5 ? 'new' : 'old'; return { pair: `p${i}`, brief: `b${i}`, left, right: left === 'new' ? 'old' : 'new' }; }) };
}
// How often does the rule give each answer over many made-up tests?
export function rates(tests, briefs, taste) {
  const seen = { better: 0, same: 0, worse: 0 };
  for (let seed = 1; seed <= tests; seed++) {
    const key = madeUpKey(briefs, seed);
    seen[judge(votesByBrief(key, madeUpVotes(key, { seed, ...taste })).result, true).answer]++;
  }
  return Object.fromEntries(Object.entries(seen).map(([k, n]) => [k, n / tests]));
}

export function chain(dir, { briefs, likes, seed = 1 }) {
  const lines = [], step = (script, ...args) => {
    const r = spawnSync(process.execPath, [join(KIT, script), ...args], { encoding: 'utf8', env: { ...process.env, NODE_TEST_CONTEXT: undefined } });
    if (r.status !== 0) throw new Error(`${script} ended with ${r.status}: ${r.stderr}`);
    lines.push(`${script}: ${r.stdout.trim().split('\n').at(-1)}`);
    return r.stdout;
  };
  step('run.mjs', '--out', dir, '--seed', String(seed), ...(briefs ? ['--briefs', briefs] : []));
  step('capture.mjs', dir, '--fake');
  step('faults.mjs', dir);
  step('vote.mjs', dir, '--new', 'with', '--old', 'without', '--seed', String(seed));
  mkdirSync(join(dir, 'votes'), { recursive: true });
  for (const [i, v] of madeUpVotes(json(join(dir, 'key.json')), { seed, likes }).entries()) writeFileSync(join(dir, 'votes', `${i + 1}.json`), JSON.stringify(v));
  return { lines, said: step('analyze.mjs', dir, '--votes', join(dir, 'votes')), answer: json(join(dir, 'answer.json')) };
}

if (isMain(import.meta.url)) {
  const o = options(process.argv.slice(2), { values: ['keep'], usage: 'Usage: node evals/kit/check.mjs [--keep <folder>]' });
  const base = o.keep ? resolve(o.keep) : mkdtempSync(join(tmpdir(), 'design-engine-kit-'));
  let bad = 0;
  const expect = (name, ok, detail) => { console.log(`${ok ? 'ok  ' : 'FAIL'}  ${name}: ${detail}`); if (!ok) bad++; };
  try {
    const page = chain(join(base, 'briefs'), { likes: 0.95 });
    for (const l of page.lines) console.log(`      ${l}`);
    expect('ten briefs, planted winner', page.answer.votes.answer === 'better' && page.answer.faults.answer === 'better' && page.answer.answer === 'better', page.said.trim().split('\n').at(-1));
    const work = chain(join(base, 'projects'), { briefs: 'projects', likes: 0.5 });
    expect('five projects, only the first version repairs them', Object.values(work.answer.byBrief.faults).every((r) => r === 'new') && work.answer.faults.wins === 5, `${work.answer.faults.wins} of 5 won by tests and faults; five briefs are too few for a verdict: ${work.answer.faults.answer}`);
  } finally { if (!o.keep) rmSync(base, { recursive: true, force: true }); }
  const say = (r) => `better ${(100 * r.better).toFixed(1)}%, same ${(100 * r.same).toFixed(1)}%, worse ${(100 * r.worse).toFixed(1)}%`;
  for (const n of [10, 20, 40]) {
    const r = rates(2000, n, {});
    expect(`${n} briefs, random votes, 2,000 tests`, r.better + r.worse <= RULE.chance, `${say(r)}`);
  }
  const uneven = rates(2000, 40, { spread: 0.5 }), left = rates(2000, 40, { side: 'left' });
  expect('40 briefs, each liked differently, no winner', uneven.better + uneven.worse <= RULE.chance, say(uneven));
  expect('40 briefs, voters who always say left', left.better + left.worse <= RULE.chance, say(left));
  const win = rates(1000, 40, { likes: 0.75 }), lose = rates(1000, 40, { likes: 0.25 });
  expect('40 briefs, people like the new one 3 times in 4', win.better >= 0.9 && win.worse === 0, say(win));
  expect('40 briefs, people like the old one 3 times in 4', lose.worse >= 0.9 && lose.better === 0, say(lose));
  console.log(`      For planning, not a test: 10 briefs and a real 70 to 30: ${say(rates(2000, 10, { likes: 0.7 }))}`);
  if (o.keep) console.log(`Kept in ${base}. Open briefs/vote/vote.html in a browser to try the voting page.`);
  process.exitCode = bad ? 1 : 0;
}
