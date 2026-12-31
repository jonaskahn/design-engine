// What gives a design its own face, and the words people use for it: jobs and leads, first ideas, plain words,
// versions on one page, a review that remembers, charts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { read, section } from './rules.mjs';
import { items, stages } from './routes.mjs';

const text = (file, title) => section(read(file), title).join('\n');
const headings = (file) => read(file).split('\n').filter((l) => l.startsWith('## ')).map((l) => l.slice(3));

test('the map names every job, and each job says what stays, what is compared, what comes before the tap, what is hard and what leads', () => {
  const rows = section(read('products/index.md'), 'Job').filter((l) => l.startsWith('| ')).slice(1);
  const named = rows.flatMap((r) => r.split('|')[2].trim().split(' · ')), jobs = headings('products/jobs.md');
  assert.deepEqual([...named].sort(), [...jobs].sort());
  assert.equal(jobs.length, 16);
  for (const j of jobs) {
    const lines = section(read('products/jobs.md'), j).filter(Boolean);
    assert.deepEqual(lines.map((l) => /^- \*\*([^*]+):\*\* /.exec(l)?.[1]), ['In view', 'Compare by', 'Before the last tap', 'Hard case', 'Can lead'], j);
    assert.equal(lines[4].split(' · ').length, 3, `${j}: three leads, one per option`);
  }
  assert.match(text('products/index.md', 'Job'), /never by a word in the request/);
});

test('options of a work tool differ in what leads, and never in the navigation', () => {
  const lead = text('direction/first-view.md', 'Lead');
  assert.match(lead, /at least two of the three bundles lead with something different/);
  assert.match(lead, /\*\*Navigation stays:\*\* the shell, menu, back, .* are identical in every bundle/);
  assert.doesNotMatch(read('direction/pick.md'), /prefer hue, type and shape/);
  assert.match(text('direction/plan-check.md', 'Plan check'), /^9\. \*\*First ideas\*\*/m);
  assert.match(text('direction/pick.md', 'Pre-check'), /items 1, 3, 4, 7, 8, 9,/);
});

test('the first idea is noted before the readings and carries one option at most', () => {
  const ideas = text('direction/plan-check.md', 'First ideas');
  assert.match(ideas, /Before the readings/);
  for (const what of ['headline', 'typeface', 'concept']) assert.ok(ideas.includes(what), what);
  assert.match(ideas, /\*\*at most one\*\*/);
  const stub = read('direction/brief.md');
  assert.ok(stub.indexOf('\nFirst ideas ') > 0 && stub.indexOf('\nFirst ideas ') < stub.indexOf('\nReadings '), 'the brief has a line for them, before the readings');
});

test('the first view: one value decides, the idea sits on it, and room that is left has an owner', () => {
  const value = text('direction/first-view.md', 'Deciding value'), space = text('direction/first-view.md', 'Empty space');
  assert.match(value, /`LEAD\.times`/);
  assert.match(value, /whole in the first view at every width, phone included, and stand before the buttons/);
  assert.match(value, /Never blow up a number/);
  assert.match(space, /`LEAD\.empty`/);
  assert.match(space, /Never a new card/);
  for (const m of ['sketch', 'tune']) assert.ok(stages(m).flatMap((s) => items(s.text)).some((i) => i.item === 'direction/first-view.md' && i.when), `${m} opens it in its case`);
});

test('a color has a job before it has a hue', () => {
  const jobs = text('direction/palette.md', 'Color jobs');
  for (const j of ['Action', 'States', 'Kinds', 'Place']) assert.match(jobs, new RegExp(`^\\d\\. \\*\\*${j}`, 'm'), j);
  assert.match(jobs, /two to six, one color each, always with a second sign/);
  assert.match(read('direction/brief.md'), /^Color jobs /m);
  // names of hues are no fault: only what is done with them
  assert.doesNotMatch(text('rules/anti-slop.md', 'Color'), /teal|cyan|emerald/);
  assert.match(read('delivery/design-md-template.md'), /^  kind-1: /m);
});

test('daily use lowers motion only; native, money and health stay safe', () => {
  const rows = section(read('direction/brief.md'), 'Start from the surface');
  assert.match(rows.find((l) => l.startsWith('| app, dashboard, admin')), /\| Distinct \|/);
  for (const k of ['native mobile', 'native desktop', 'regulated']) assert.match(rows.find((l) => l.startsWith(`| ${k}`)), /\| Safe \|/, k);
  assert.match(rows.join('\n'), /Used all day: less motion/);
});

test('the hard part comes before the subject, and the familiar object is one option at most', () => {
  const stub = read('direction/brief.md');
  assert.ok(stub.indexOf('\nHard part ') < stub.indexOf('\nSubject world '));
  assert.match(text('direction/plan-check.md', 'First ideas'), /best-known object of the trade.*"the familiar one"/s);
  assert.match(text('direction/first-view.md', 'Drafts'), /Only for the main screen of a new app/);
});

test('the look check has five answers, for laptop and phone, and none can be skipped in silence', () => {
  const look = text('checks/quick-check.md', 'Look check');
  assert.deepEqual([...look.matchAll(/^(\d)\. \*\*([^:*]+):\*\*/gm)].map((m) => m[2]), ['Leads', 'A yes changes', 'Colors', 'Empty', 'Remembered']);
  assert.match(look, /laptop and phone/);
  assert.match(look, /P1 at the pilot/);
  assert.match(look, /"look check not run"/);
  assert.match(read('extras/checks/review/prompts/page-anti-slop.md'), /closed until step 1 is written: DESIGN\.md with its ledger \{design_md\}, the brief/);
  assert.match(text('checks/quick-check.md', 'Report'), /^Look check, laptop: leads .*filled buttons \d.*\nLook check, phone: leads .*filled buttons \d/m);
});

test('a page has a first view of its own: what the request names is seen, the headline has its step, one button is filled', () => {
  const page = text('rules/website-tells.md', 'First view of a page');
  assert.match(page, /\*\*What the request names is seen,\*\* not only read/);
  assert.match(page, /at least `LEAD\.headline` × the largest section heading, at every width/);
  assert.match(page, /\*\*One filled button in view\*\*/);
  assert.match(text('rules/usability.md', 'Soft'), /a filled button there and one below are two, the same action too/);
  assert.match(read('direction/first-view.md'), /a page has its own: `rules\/website-tells\.md` → First view of a page/);
  assert.match(read('direction/brief.md'), /^Lead .*a page: picture or headline, what the request names, headline size/m);
  const look = text('checks/quick-check.md', 'Look check');
  assert.match(look, /How many filled buttons\?/);
  assert.match(look, /a line for each \(laptop: 1280 × 720\)/);
  assert.match(look, /First view of a page/);
});

test('the familiar picture of a place is noted and named, and a long list never hides its prices', () => {
  const ideas = text('direction/plan-check.md', 'First ideas');
  assert.match(ideas, /headline, typeface, concept, picture, accent color/);
  assert.match(ideas, /the postcard of a place .* are noted too.*"the familiar one"/);
  assert.match(text('checks/quick-check.md', 'Look check'), /a familiar picture is named so in the reply/);
  assert.match(text('platforms/web/responsive.md', 'Checks'), /never by hiding prices/);
});

test('every plain word is a scope of tune, known to the router, with a file that loads', () => {
  const scopes = section(read('intake/request.md'), 'Plain words').filter((l) => l.startsWith('| ')).slice(1).map((l) => l.split('|')[2].trim().replaceAll('`', ''));
  assert.deepEqual([...scopes].sort(), ['finish', 'louder', 'market', 'quieter', 'simpler', 'stress', 'unify', 'versions']);
  const router = read('SKILL.md').split('\n').find((l) => l.startsWith('- `tune` '));
  const load = stages('tune').flatMap((s) => items(s.text));
  for (const s of scopes) {
    assert.ok(router.includes(`\`${s}\``), `${s}: not in SKILL.md`);
    if (!['market', 'stress'].includes(s)) assert.ok(load.some((i) => i.when?.split(', ').includes(s)), `${s}: no file loads for it`);
  }
  for (const h of ['Louder', 'Quieter', 'Simpler']) assert.ok(headings('direction/intensity.md').includes(h), h);
});

test('versions are shown on a page of their own; the code waits for the pick', () => {
  assert.match(text('direction/versions.md', 'Make'), /outside the source/);
  assert.match(text('direction/versions.md', 'Make'), /Each version changes one named thing/);
  assert.match(text('direction/versions.md', 'Ask'), /Nothing in your code has changed yet/);
});

test('a second review says what changed, judges before it reads the old list, and gives no score', () => {
  const next = text('modes/review.md', '6. Next round');
  const status = next.split('\n').filter((l) => /^ +\| /.test(l)).map((l) => l.split('|')[1].trim());
  for (const s of ['fixed', 'partly', 'still open', 'came back', 'not checked', 'new']) assert.ok(status.includes(s), s);
  assert.match(next, /\*\*Judge first, then open the old list\.\*\*/);
  assert.match(next, /Never a score/);
  assert.match(next, /Missing from today's findings never means fixed/);
  assert.match(next, /\*\*Keep the list, after a yes\.\*\*/);
  const router = read('SKILL.md').split('\n').filter((l) => /^description:|^- `review` /.test(l));
  assert.equal(router.length, 2);
  for (const l of router) assert.doesNotMatch(l, /score/);
});

test('the chart guide opens only for a chart, in every mode that builds or judges one', () => {
  for (const mode of ['part', 'sketch', 'tune', 'review']) {
    const at = stages(mode).flatMap((s) => items(s.text)).filter((i) => i.item === 'elements/charts.md');
    assert.ok(at.length, `${mode} never opens it`);
    for (const i of at) assert.match(i.when ?? '', /chart/, mode);
  }
  assert.match(text('elements/charts.md', 'Honest axes'), /Bars and areas start at zero/);
});

test('the variety gate counts what came back, groups near colors, and refuses a run with a gap', async () => {
  const { score, hue } = await import('../evals/variety/score.mjs');
  const run = (n, more) => ({ headline: `h${n}`, typeface: `t${n}`, concept: `c${n}`, accent: ['#C96442', '#226766', '#6D28D9', '#33AA33', '#DDCC22'][n], firstRow: `r${n}`, lead: `l${n % 2}`, fits: true, ...more });
  const five = (more = () => ({})) => ({ briefs: [{ name: 'b', runs: [0, 1, 2, 3, 4].map((n) => run(n, more(n))) }] });
  assert.equal(hue('#C96442'), hue('#CC6A3F'));
  assert.notEqual(hue('#C96442'), hue('#226766'));
  assert.equal(score(five())[0].ok, true);
  const slab = score(five((n) => (n < 3 ? { typeface: n ? 'space grotesk' : 'Space Grotesk' } : {})))[0];
  assert.deepEqual(slab.same.filter((s) => !s.ok).map((s) => [s.trait, s.count]), [['typeface', 3]]);
  assert.equal(score(five(() => ({ typeface: 'locked' })))[0].ok, true, 'a locked choice is not sameness');
  assert.equal(score(five((n) => ({ fits: n > 0 })))[0].ok, false, 'different but wrong for the job fails too');
  assert.throws(() => score(five((n) => (n ? {} : { headline: '' }))), /no headline/);
  assert.throws(() => score({ briefs: [{ name: 'b', runs: [] }] }), /5 runs needed/);
});
