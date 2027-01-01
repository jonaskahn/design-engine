// What each kind of job costs to load, and that every stage loads what its steps use. The routes are read from the
// skill (tests/routes.mjs), so a file added to a batch counts here at once.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { core } from './edition.mjs';
import { read, section } from './rules.mjs';
import { MODES, always, cases, items, stages } from './routes.mjs';
import { JOBS, OFF, layouts, load, measure, surface } from './loads.mjs';

test('each kind of job stays inside its size', (t) => {
  const over = [];
  for (const [name, { files, kb }] of Object.entries(measure())) {
    t.diagnostic(`${name}: ${files} files, ${kb.toFixed(1)} of ${JOBS[name].limit} KB`);
    if (kb > JOBS[name].limit) over.push(`${name}: ${kb.toFixed(1)} KB, limit ${JOBS[name].limit}`);
  }
  assert.deepEqual(over, []);
});

test('every condition in a route is one the sizes know', () => {
  const known = new Set([...OFF, 'States only', ...Object.values(JOBS).flatMap((j) => j.on)]);
  const seen = MODES.flatMap((m) => stages(m).flatMap((s) => items(s.text).map((i) => i.when))).filter(Boolean);
  assert.deepEqual([...new Set(seen.filter((w) => !known.has(w)))], []);
  assert.deepEqual([...known].filter((w) => !seen.includes(w)), [], 'a condition no route uses any more');
});

test('every routed file exists, and every mode has its stages in order', () => {
  for (const m of MODES) {
    const list = stages(m), later = list.slice(1).map((s) => s.stage);
    assert.ok(items(list[0].text).some((i) => i.item === `modes/${m}.md`), `${m} opens its own mode file first`);
    assert.ok(later.length, `${m} has later stages`);
    assert.deepEqual(later, [...later].sort(), m);
    for (const i of list.flatMap((s) => items(s.text))) if (i.item.includes('/')) assert.ok(existsSync(join(core, i.item)), `${m}: ${i.item}`);
  }
});

test('the floors and the numbers load first, in every mode', () => {
  for (const f of ['rules/base.md', 'rules/numbers.md']) {
    assert.ok(always().includes(f), f);
    assert.ok(items(stages('part')[0].text).some((i) => i.item === f && !i.when), `part: ${f}`);
  }
});

// Whoever builds or judges a screen needs these, whatever the condition; a small fix has the scanner's hints instead.
test('no mode builds or judges without the UX rules, the tells and the check', () => {
  for (const mode of ['sketch', 'tune', 'mirror', 'review']) {
    const fixed = new Set(stages(mode).slice(1).flatMap((s) => items(s.text)).filter((i) => !i.when).map((i) => i.item));
    for (const f of ['rules/usability.md', 'rules/anti-slop.md', 'checks/app-tells.md', 'check']) assert.ok(fixed.has(f), `${mode}: ${f}`);
  }
});

test('a step of sketch uses only files that its stage or an earlier one loads', () => {
  const at = {}, list = stages('sketch');
  for (const s of list) for (const { item } of items(s.text)) at[item] ??= s.stage;
  for (const f of ['checks/quick-check.md', 'platforms/duties/all.md']) at[f] = at.check;
  const free = [...always(), ...cases()], late = [];
  for (const line of section(read('modes/sketch.md'), 'Steps')) {
    const step = +/^(\d+)\. /.exec(line)?.[1];
    if (!step) continue;
    const stage = list.find((s) => s.steps && step >= s.steps[0] && step <= s.steps[1])?.stage;
    assert.ok(stage, `step ${step} belongs to a stage`);
    for (const [, f] of line.matchAll(/`([a-z]+\/[\w./-]+\.md)`/g)) if (at[f] && !free.includes(f) && at[f] > stage) late.push(`step ${step} uses ${f}, loaded in stage ${at[f]}`);
  }
  assert.deepEqual(late, []);
});

test('a small fix keeps what makes it safe', () => {
  // the batch is named twice, for the agent that opens the mode file first: both say the same
  const call = section(read('modes/part.md'), 'Load').find((l) => l.startsWith('One call: '));
  const [router] = stages('part');
  assert.deepEqual(['modes/part.md', ...[...call.matchAll(/`([a-z]+\/[\w./-]+\.md)`/g)].map((m) => m[1])], items(router.text).map((i) => i.item));
  const steps = section(read('modes/part.md'), 'Steps').filter((l) => /^\d\. \*\*/.test(l)).map((l) => /\*\*([^*]+)\*\*/.exec(l)[1].replace(/[.,:]$/, ''));
  assert.deepEqual(steps, ['Find the cause', 'Lock', 'Fix it at the cause', 'Neighbours stay', 'Try every state it has', 'Scan', 'Look at it']);
});

test('example layouts are read by one heading, and only while the page structure is open', () => {
  const surfaces = [...read('SKILL.md').matchAll(/`products\/web\/([\w-]+)\.md`/g)].map((m) => m[1]).filter((n, i, a) => a.indexOf(n) === i && !['line-of-business', 'page-structures', 'layouts'].includes(n));
  assert.deepEqual(Object.keys(layouts).sort(), surfaces.sort());
  for (const n of surfaces) {
    const own = section(read(`products/web/${n}.md`), 'Archetypes').join('\n');
    assert.ok(own.length < 700, `${n}: names only`);
    for (const [, name] of read('products/web/layouts.md').split('\n## ').find((l) => l.toLowerCase().replace(' ', '-').startsWith(`${n}\n`)).matchAll(/^### (.+)$/gm)) assert.ok(own.includes(name.replace(/ \(.*\)/, '')), `${n}: ${name}`);
  }
  for (const m of MODES) for (const s of stages(m)) assert.ok(!items(s.text).some((i) => i.item === 'products/web/layouts.md'), `${m}: the whole file is never a batch`);
});

test('the example route lines count their files right', () => {
  const lines = section(read('SKILL.md'), 'Route line').filter((l) => l.startsWith('Route: '));
  const count = (job) => load(job, 1).length;
  const want = [
    count(JOBS['small fix']),
    count(JOBS['color change']),
    count({ mode: 'sketch', surface: surface('content'), on: ['web, page structure open'], cases: ['intake/questions.md', 'rules/website-tells.md', 'direction/character.md'] }),
  ];
  assert.deepEqual(lines.map((l) => +/load (\d+) files/.exec(l)[1]), want);
});

test('a camera opens the rules for its look, its drafts and its stress test', () => {
  const camera = new Set([1, 2, 3, 4].flatMap((n) => load(JOBS['new camera or editor, web'], n)));
  for (const f of ['direction/character.md', 'direction/first-view.md', 'checks/stress.md']) assert.ok(camera.has(f), f);
  const draftsFor = /`direction\/first-view\.md` \(([^)]*)\)/.exec(read('modes/sketch.md'))[1];
  assert.match(draftsFor, /a new app's main screen/);
  assert.match(read('modes/sketch.md'), /`checks\/stress\.md` \(built screen shows people's or live data, or keeps, records or sends something\)/);
});
