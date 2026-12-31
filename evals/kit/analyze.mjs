#!/usr/bin/env node
// design-engine · test kit, 5 of 5: the answer. Better, same or worse, by the rule fixed in evals/README.md → 1j before any run.
// Usage: node evals/kit/analyze.mjs <out folder of run.mjs> [--votes <file.json | folder of votes>]
// Reads key.json, the results of the builds and faults.json, writes answer.json. Without votes it judges the faults only.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { RULE, isMain, json, options, stop, verdict } from './lib.mjs';
import { builds } from './capture.mjs';

// One brief, one result: 'new', 'old' or null (undecided). `lost`: a side whose build broke, so nobody had to look
export function votesByBrief(key, files, lost = {}) {
  const pairs = Object.fromEntries(key.pairs.map((p) => [p.pair, p])), last = new Map();
  for (const f of files) {
    if (f.page !== key.page) throw new Error(`the votes of ${f.voter ?? 'somebody'} belong to another voting page`);
    last.set(f.voter, f); // the same person twice counts once, the later file wins
  }
  const count = {}, makers = {}, steady = { same: 0, of: 0 };
  for (const f of last.values()) {
    const said = {}, side = (v) => (v.choice === 'left' || v.choice === 'right' ? (pairs[v.pair][v.choice] === key.new ? 'new' : 'old') : v.choice);
    for (const v of f.votes) {
      if (!pairs[v.pair] || !['left', 'right', 'none', 'both-bad'].includes(v.choice)) throw new Error(`${f.voter}: a vote that the page can't give (${v.pair}, ${v.choice})`);
      said[v.pair] = side(v);
    }
    for (const [pair, choice] of Object.entries(said)) {
      const p = pairs[pair];
      if (p.again) { if (p.again in said) { steady.of++; if (said[p.again] === choice) steady.same++; } continue; }
      const c = ((f.maker ? makers : count)[p.brief] ??= { new: 0, old: 0, none: 0, 'both-bad': 0 });
      c[choice]++;
    }
  }
  const briefs = [...new Set([...key.pairs.map((p) => p.brief), ...Object.keys(lost)])];
  const result = Object.fromEntries(briefs.map((b) => {
    if (b in lost) return [b, lost[b] === 'new' ? 'old' : lost[b] === 'old' ? 'new' : null];
    const c = count[b], n = c ? c.new + c.old + c.none + c['both-bad'] : 0;
    if (n < RULE.votes || c.none + c['both-bad'] > n / 2 || c.new === c.old) return [b, null];
    return [b, c.new > c.old ? 'new' : 'old'];
  }));
  const few = briefs.filter((b) => !(b in lost) && Object.values(count[b] ?? {}).reduce((a, n) => a + n, 0) < RULE.votes);
  return { result, count, makers, steady, few, voters: [...last.values()].filter((f) => !f.maker).length };
}
export function judge(result, all) {
  const of = Object.values(result), wins = of.filter((r) => r === 'new').length, losses = of.filter((r) => r === 'old').length;
  return { ...verdict(wins, losses, all ? of.length : 0), undecided: of.length - wins - losses };
}
// Fewer kinds of fault wins the brief; a kind counts once, however often it is there. A broken project test is a kind too
export function faultsByBrief(newer, older) {
  return Object.fromEntries(Object.keys(newer).filter((b) => b in older).map((b) => [b, newer[b] < older[b] ? 'new' : newer[b] > older[b] ? 'old' : null]));
}
export const together = (votes, faults) => (votes?.answer === 'worse' || faults?.answer === 'worse' ? 'worse' : !votes ? 'not judged: no votes yet' : votes.answer);

if (isMain(import.meta.url)) {
  const usage = 'Usage: node evals/kit/analyze.mjs <out folder of run.mjs> [--votes <file.json | folder of votes>]';
  const o = options(process.argv.slice(2), { values: ['votes'], usage }), out = resolve(o._[0] ?? '');
  if (o._.length !== 1 || !existsSync(join(out, 'key.json')) || (o.votes && !existsSync(o.votes))) stop(usage);
  const key = json(join(out, 'key.json')), all = builds(out), briefs = [...new Set(all.map((b) => b.brief))];
  const build = (brief, version) => all.find((b) => b.brief === brief && b.version === version);
  const blank = (b) => { const file = join(out, 'shots', b.name, 'screen.json'); return existsSync(file) && json(file).blank === true; };
  const broken = (brief, version) => { const b = build(brief, version); return !!b && (b.state !== 'done' || blank(b)); };
  const lost = {};
  for (const b of briefs) { const n = broken(b, key.new), old = broken(b, key.old); if (n || old) lost[b] = n && old ? 'both' : n ? 'new' : 'old'; }

  const found = existsSync(join(out, 'faults.json')) ? json(join(out, 'faults.json')) : null;
  const kinds = (version) => Object.fromEntries(briefs.filter((b) => !(b in lost) && build(b, version)).flatMap((b) => {
    const { name, page, tests } = build(b, version);
    if (page && !found?.[name]) return [];
    return [[b, (page ? found[name].length : 0) + (tests ? !tests.works + !tests.goal : 0)]];
  }));
  const faultsPart = faultsByBrief(kinds(key.new), kinds(key.old)), faults = Object.keys(faultsPart).length ? judge(faultsPart, false) : null;

  let votes = null, people = null;
  if (o.votes) {
    const files = statSync(o.votes).isDirectory() ? readdirSync(o.votes).filter((f) => f.endsWith('.json')).sort().map((f) => join(o.votes, f)) : [o.votes];
    try { people = votesByBrief(key, files.map(json), lost); } catch (e) { stop(`Not usable: ${e.message}`); }
    votes = judge(people.result, true);
  }
  const answer = together(votes, faults), percent = (p) => (p < 0.001 ? 'under 0.1%' : `${(100 * p).toFixed(1)}%`);
  const line = (name, v) => console.log(`${name}: ${v ? `${v.answer.toUpperCase()} · ${v.wins} briefs won, ${v.losses} lost, ${v.undecided} undecided · luck alone does this in ${percent(v.luck)} of tests` : 'not judged'}`);
  const trial = key.fake || all.some((b) => b.fake);
  if (trial) console.log('TRIAL: made-up builds or pictures. This answer says nothing about any skill.');
  console.log(`${key.new} (new) against ${key.old} (old), ${briefs.length} briefs, rule of 2026-12-31`);
  line('People', votes);
  line('Faults', faults);
  if (people) {
    console.log(`Voters: ${people.voters}, and ${Object.values(people.makers).length ? 'votes of makers, shown apart in answer.json and not counted' : 'no makers'}`);
    if (people.steady.of) console.log(`Same answer when a pair came again: ${people.steady.same} of ${people.steady.of}`);
    if (people.few.length) console.log(`Fewer than ${RULE.votes} votes, so undecided: ${people.few.join(', ')}`);
  }
  if (Object.keys(lost).length) console.log(`Broken builds: ${Object.entries(lost).map(([b, who]) => `${b} (${who})`).join(', ')}`);
  for (const [name, version] of [['new', key.new], ['old', key.old]]) {
    const mine = all.filter((b) => b.version === version), sum = (k) => (mine.some((b) => b[k] === null) ? 'unknown' : mine.reduce((a, b) => a + b[k], 0));
    const cost = sum('cost');
    console.log(`Used by ${name}: ${sum('tokens')} tokens, ${cost === 'unknown' ? 'cost unknown' : `$${cost.toFixed(2)}`}, ${Math.round(sum('seconds') / 60)} minutes`);
  }
  console.log(`Answer: ${answer.toUpperCase()}${answer === 'same' ? ' (no clear difference)' : ''}`);
  writeFileSync(join(out, 'answer.json'), `${JSON.stringify({ answer, new: key.new, old: key.old, ...(trial && { trial }), votes, faults, lost, byBrief: { people: people?.result, faults: faultsPart }, counts: people?.count, makers: people?.makers, steady: people?.steady }, null, 2)}\n`);
}
