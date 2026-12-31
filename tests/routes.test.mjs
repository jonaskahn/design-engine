// What each kind of job costs to load, and that every stage loads what its steps use. The routes are read from the
// skill (tests/routes.mjs), so a file added to a batch counts here at once.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { core } from './edition.mjs';
import { read, section } from './rules.mjs';
import { MODES, always, cases, items, size, stages } from './routes.mjs';

const WEB = ['platforms/web/basics.md', 'platforms/web/responsive.md'];
const PHONES = ['products/mobile-app.md', 'platforms/ios/look.md', 'platforms/android/look.md', 'platforms/multi-target.md'];
const FRAMES = ['platforms/ios/frame.md', 'platforms/android/frame.md', 'platforms/device-frames.md'];
// types with their own file: its → Loads says what stands in for the profile, the surface and the duties
const OWN = {
  hosted: { profile: ['products/hosted-app.md', 'platforms/web/basics.md'], duties: ['platforms/duties/all.md', 'platforms/duties/web.md'] },
  game: { profile: ['products/focus-app.md', 'products/game.md'], duties: ['platforms/duties/all.md'] },
  tv: { profile: ['products/focus-app.md', 'platforms/tv/look.md'], duties: ['platforms/duties/all.md'] },
  terminal: { profile: ['products/terminal-app.md'], duties: ['platforms/duties/all.md'] },
};
const surface = (name) => [`products/web/${name}.md`];
const NEW = ['web, icon set open', 'new design or unsettled market', 'pilot screen takes input', 'new screen takes input', 'At confirmation, or with no pilot'];
const DATA = ["built screen shows people's or live data", "new screen shows people's or live data", "a judged screen shows people's or live data"];
const FIRST = 'screen with a job';
const SCREEN = ['new screen', 'text added or edited', 'spacing or type changes', 'part moves, or a new screen', 'part places icons, or a new screen'];

// One heading of a kinds file, the longest there is: a kind is never read as a whole file.
const kinds = ['web', 'mobile', 'desktop'].flatMap((t) => read(`products/kinds/${t}.md`).split('\n## ').slice(1));
const KIND = Math.max(...kinds.map((k) => Buffer.byteLength(k)));

// One heading of the jobs file, the longest: the same way.
const JOB = Math.max(...read('products/jobs.md').split('\n## ').slice(1).map((j) => Buffer.byteLength(j)));

// One surface's heading of the example layouts, for a job that chooses its page structure.
const layouts = Object.fromEntries(read('products/web/layouts.md').split('\n## ').slice(1).map((l) => [l.split('\n')[0].toLowerCase().replace(' ', '-'), Buffer.byteLength(l)]));
const layoutOf = (job) => (job.on.includes('web, page structure open') ? layouts[/([\w-]+)\.md$/.exec(job.surface[0])[1]] : 0);

// kB (1,000 bytes) an agent reads, SKILL.md included. `on`: the bracketed conditions this job meets.
// Each limit is the size measured in 5.1 plus 5 KB; the 12 jobs that grew in 5.4.3 have that size plus 1 to 2 KB.
// It goes up only with a reason in the changelog.
const JOBS = {
  'small fix': { limit: 28, mode: 'part', on: [] },
  'small fix, the part takes input': { limit: 37, mode: 'part', on: ['takes input', 'gets new words'] },
  'small fix, the part moves': { limit: 41, mode: 'part', on: ['moves, opens or closes, and that changes', 'moves, opens or closes, and that changes · web'] },
  'color change': { limit: 144, mode: 'tune', surface: surface('application'), on: ['color'], duties: false, cases: ['intake/questions.md', 'intake/project.md', 'direction/palette-change.md'] },
  'larger change of one part, web': { limit: 140, mode: 'tune', surface: surface('application'), on: ['spacing or type changes'], cases: ['intake/project.md'] },
  'new screen in an existing web product': { limit: 188, mode: 'tune', surface: surface('application'), kind: true, job: true, on: [...SCREEN, DATA[1], 'part takes input'], cases: ['intake/project.md'] },
  'new web app': { limit: 221, mode: 'sketch', surface: surface('application'), kind: true, job: true, on: [FIRST, ...NEW, DATA[0], 'web', 'web, page structure open'], cases: ['intake/questions.md'] },
  'new work tool': { limit: 228, mode: 'sketch', surface: surface('application'), kind: true, job: true, on: [FIRST, ...NEW, DATA[0], 'web', 'web, page structure open'], cases: ['intake/questions.md', 'products/web/line-of-business.md'] },
  'new dashboard with charts': { limit: 227, mode: 'sketch', surface: surface('application'), kind: true, job: true, on: [FIRST, ...NEW, DATA[0], 'web', 'web, page structure open', 'screen has a chart', 'new screen has a chart'], cases: ['intake/questions.md'] },
  'make a part louder, quieter or simpler, web': { limit: 143, mode: 'tune', surface: surface('application'), on: ['louder, quieter, simpler', 'spacing or type changes'], cases: ['intake/project.md'] },
  'ready to ship, web': { limit: 147, mode: 'tune', surface: surface('application'), on: ['finish', 'finish, with live data', 'spacing or type changes'], cases: ['intake/project.md'] },
  'landing page': { limit: 214, mode: 'sketch', surface: surface('marketing'), kind: true, on: [...NEW, 'web', 'web, page structure open'], cases: ['intake/questions.md', 'rules/website-tells.md'] },
  'new app for two phones': { limit: 258, mode: 'sketch', type: 'mobile', surface: [], kind: true, job: true, on: [FIRST, ...NEW.slice(1), DATA[0], 'native'], cases: ['intake/questions.md', 'intake/look.md'] },
  'new app for phone, tablet and foldable': { limit: 264, mode: 'sketch', type: 'mobile', surface: [], kind: true, job: true, on: [FIRST, ...NEW.slice(1), DATA[0], 'native'], cases: ['intake/questions.md', 'intake/look.md', 'platforms/ios/large.md', 'platforms/android/large.md'] },
  'browser extension': { limit: 214, mode: 'sketch', type: 'hosted', surface: surface('application'), job: true, on: [FIRST, ...NEW.slice(1), DATA[0], 'web'], cases: ['intake/questions.md'] },
  'game menus': { limit: 199, mode: 'sketch', type: 'game', job: true, on: [FIRST, ...NEW.slice(1), DATA[0]], cases: ['intake/questions.md'] },
  'TV app': { limit: 202, mode: 'sketch', type: 'tv', job: true, on: [FIRST, ...NEW.slice(1), DATA[0]], cases: ['intake/questions.md', 'intake/look.md'] },
  'terminal app': { limit: 196, mode: 'sketch', type: 'terminal', job: true, on: [FIRST, ...NEW.slice(1), DATA[0]], cases: ['intake/questions.md'] },
  'review, web': { limit: 139, mode: 'review', surface: surface('application'), kind: true, job: true, on: ['States only', DATA[2], 'a judged screen takes input'], cases: ['intake/project.md'] },
  'review of a dashboard': { limit: 141, mode: 'review', surface: surface('application'), kind: true, job: true, on: ['States only', DATA[2], 'a judged screen has a chart'], cases: ['intake/project.md'] },
  'review, two phones': { limit: 174, mode: 'review', type: 'mobile', surface: [], kind: true, job: true, on: ['States only', DATA[2], 'a judged screen takes input'], cases: ['intake/project.md'] },
};
// Every condition a route may use. A new one fails the test below until someone decides which jobs meet it.
const OFF = ['native, sample pages asked', 'Resumed here without stage 2', 'part adds to the shell', 'density', 'motion', 'icons',
  'market, or a market-bound part whose market the user has not settled', 'design-only native preview', 'live URL', 'Motion Map', 'native app screenshot',
  'icon choice', 'unsettled market', 'its steps 4–13', 'Web structure reopened', 'gets another icon', 'cannot be scanned', 'is a chart', 'unify', 'versions', 'is a dialog, menu, tab, table or picker whose behavior changes'];

function load({ mode, type = 'web', surface: own = [], on, duties = true, cases: extra = [] }, last = 9) {
  const words = { profile: OWN[type]?.profile ?? (type === 'web' ? WEB : PHONES), surface: own, check: ['checks/quick-check.md', ...(duties ? OWN[type]?.duties ?? ['platforms/duties/all.md', `platforms/duties/${type}.md`] : [])], 'preview files': FRAMES };
  const out = new Set(mode === 'part' ? [] : [...always(), ...extra]);
  for (const s of stages(mode)) if (s.stage <= last) for (const { item, when } of items(s.text)) if (!when || when === 'States only' || on.includes(when)) for (const f of words[item] ?? [item]) out.add(f);
  return [...out];
}

test('each kind of job stays inside its size', (t) => {
  const over = [];
  for (const [name, job] of Object.entries(JOBS)) {
    const list = load(job), kb = (size(list) + (job.kind ? KIND : 0) + (job.job ? JOB : 0) + layoutOf(job)) / 1000;
    t.diagnostic(`${name}: ${list.length + 1} files, ${kb.toFixed(1)} of ${job.limit} KB`);
    if (kb > job.limit) over.push(`${name}: ${kb.toFixed(1)} KB, limit ${job.limit}`);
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
    count({ mode: 'sketch', surface: surface('content'), on: ['new design or unsettled market', 'web, page structure open'], cases: ['intake/questions.md', 'rules/website-tells.md'] }),
  ];
  assert.deepEqual(lines.map((l) => +/load (\d+) files/.exec(l)[1]), want);
});
