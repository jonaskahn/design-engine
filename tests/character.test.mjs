// What gives a design its own face, and the words people use for it: what is compared, the first answer, the category
// test, plain words, versions on one page, a review that can be tried again, charts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { read, section } from './rules.mjs';
import { items, stages } from './routes.mjs';

const text = (file, title) => section(read(file), title).join('\n');
const headings = (file) => read(file).split('\n').filter((l) => l.startsWith('## ')).map((l) => l.slice(3));

test('the map names every comparison, and each says what stands side by side, how it is drawn, what it hides and what comes first', () => {
  const rows = section(read('products/index.md'), 'Comparison').filter((l) => l.startsWith('| ')).slice(1);
  const named = rows.map((r) => r.split('|')[2].trim()), shapes = headings('products/comparison.md');
  assert.deepEqual([...named].sort(), [...shapes].sort());
  assert.equal(shapes.length, 7);
  for (const s of shapes) {
    const lines = section(read('products/comparison.md'), s).filter((l) => l.startsWith('- '));
    assert.deepEqual(lines.map((l) => /^- \*\*([^*]+):\*\* /.exec(l)?.[1]), ['Side by side', 'Draw', 'Looks right, is wrong', 'First answer'], s);
    const asks = lines[3].replace(/^.*?:\*\* /, '').split(' · ');
    assert.equal(asks.length, 3, `${s}: three first answers, one per option`);
    for (const a of asks) assert.match(a, /\?$/, `${s}: a question, not a style`);
  }
  assert.match(text('products/index.md', 'Comparison'), /never from a word in the request/);
  // every kind of comparison has its chart, and the other way round
  const charts = section(read('elements/charts.md'), 'Which one').filter((l) => l.startsWith('| ')).slice(1).map((l) => l.split('|')[1].trim());
  assert.deepEqual(charts, ['one against many', 'something against a limit', 'now against before', 'two that should agree', 'now against the usual']);
});

test('options of a work tool answer different questions first, and never move the navigation', () => {
  const first = text('direction/first-view.md', 'First answer');
  assert.match(first, /at least two of the three answer a different one/);
  assert.match(first, /\*\*Navigation stays:\*\* the shell, menu, back, .* are identical in every bundle/);
  assert.match(first, /The answer is there without a tap, a hover or a sum in the head/);
  assert.doesNotMatch(read('direction/pick.md'), /prefer hue, type and shape/);
  assert.match(text('direction/plan-check.md', 'Plan check'), /^9\. \*\*Category test\*\*/m);
  assert.match(text('direction/pick.md', 'Pre-check'), /items 1, 3, 4, 7, 8, 9,/);
});

test('what the category word gave is struck out of each reading, and only a fact of the brief fills the gap', () => {
  const cat = text('direction/plan-check.md', 'Category test');
  assert.match(cat, /\*\*Take each reading and strike out\*\*/);
  for (const what of ['headline', 'typeface', 'picture', 'accent', 'example data']) assert.ok(cat.includes(what), what);
  assert.match(cat, /\*\*Only a fact fills the gap,\*\* from the brief/);
  assert.match(cat, /One option of three may be it/);
  assert.match(cat, /\"to stand out\" is no fact/);
  const stub = read('direction/brief.md');
  assert.ok(stub.indexOf('\nStruck out ') > stub.indexOf('\nReadings '), 'the brief has a line for them, after the readings');
});

test('the first view: one value decides, the idea sits on it, and room that is left has an owner', () => {
  const value = text('direction/first-view.md', 'Deciding value'), space = text('direction/first-view.md', 'Empty space');
  assert.match(value, /`LEAD\.times`/);
  assert.match(value, /whole in the first view at every width, phone included, and stand before the buttons/);
  assert.match(value, /Where the two sides of the comparison meet/);
  assert.match(text('products/comparison.md', 'Nothing to compare'), /Never blow up a number/);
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

test('what is compared comes before the subject, the signature draws it, and the familiar object is one option at most', () => {
  const stub = read('direction/brief.md');
  assert.ok(stub.indexOf('\nCompared ') > 0 && stub.indexOf('\nCompared ') < stub.indexOf('\nSubject world '));
  assert.match(stub, /\*\*The signature is the comparison, drawn\*\*/);
  assert.match(stub, /cover its numbers\. The answer can still be seen/);
  assert.match(text('direction/plan-check.md', 'Category test'), /"the familiar one", and the reply calls it so/);
  assert.match(text('direction/first-view.md', 'Drafts'), /Only for the main screen of a new app/);
});

test('the look check has six answers, for laptop and phone, and none can be skipped in silence', () => {
  const look = text('checks/quick-check.md', 'Look check');
  assert.deepEqual([...look.matchAll(/^(\d)\. \*\*([^:*]+):\*\*/gm)].map((m) => m[2]), ['Leads', 'A yes changes', 'Colors', 'Empty', 'Without words', 'Asked for']);
  assert.match(look, /laptop and phone/);
  assert.match(look, /P1 at the pilot/);
  assert.match(look, /"look check not run"/);
  assert.match(read('extras/checks/review/prompts/page-anti-slop.md'), /closed until step 1 is written: DESIGN\.md with its ledger \{design_md\}, the brief/);
  assert.match(text('checks/quick-check.md', 'Report'), /^Look check, laptop: leads .*filled buttons \d.*\nLook check, phone: leads .*filled buttons \d/m);
});

test('a look the request names is an order: a line in the brief, three readings of the word, a test without text', () => {
  const named = text('direction/character.md', 'Named look');
  assert.match(named, /That word is an order, `\[user\]`\. Nobody translates it away/);
  assert.match(named, /\*\*One source with a date\.\*\*/);
  assert.match(named, /At least two of them change how a part works or answers/);
  assert.match(named, /\*\*The options are three readings of the word,\*\*/);
  const brief = read('direction/brief.md');
  assert.match(brief, /^Named look /m);
  assert.match(brief, /^Promises .*checks\/stress\.md/m);
  assert.match(text('direction/pick.md', 'Build bundles'), /never that word beside two looks nobody asked for/);
  assert.match(text('checks/quick-check.md', 'Look check'), /The person's own photo with an effect on it doesn't count/);
  assert.match(read('SKILL.md'), /^\| `sketch` or `reshape`: the request or DESIGN\.md names a look.*`direction\/character\.md` \|$/m);
});

test('a tool for making gets its character from the control, not from the bars', () => {
  assert.match(section(read('direction/brief.md'), 'Start from the surface').join('\n'), /^\| tool for making: camera, photo, music, drawing, writing \| Distinct;/m);
  const tool = text('direction/character.md', 'The tool in the hand');
  assert.match(tool, /\*\*The rest stays plain:\*\*/);
  assert.match(tool, /at least half the height/);
});

test('an order for a finished app still waits for the yes, and a product to replace is a list of jobs', () => {
  assert.match(text('rules/base.md', 'Unattended'), /An order for a finished app answers no question: direction and pilot wait for the user's yes/);
  assert.match(text('modes/sketch.md', 'How much'), /It skips no question/);
  const jobs = text('intake/questions.md', 'A product to replace');
  for (const g of ['Must have', 'Different here', 'Left out']) assert.ok(jobs.includes(`- **${g}`), g);
  assert.match(jobs, /Each must-have is built, or stands in the report as missing/);
});

test('a page has a first view of its own: what the request names is seen, the headline has its step, one button is filled', () => {
  const page = text('rules/website-tells.md', 'First view of a page');
  assert.match(page, /\*\*What the request names is seen,\*\* not only read/);
  assert.match(page, /at least `LEAD\.headline` × the largest section heading, at every width/);
  assert.match(page, /\*\*One filled button in view\*\*/);
  assert.match(text('rules/usability.md', 'Soft'), /a filled button there and one below are two, the same action too/);
  assert.match(read('direction/first-view.md'), /a page has its own: `rules\/website-tells\.md` → First view of a page/);
  assert.match(read('direction/brief.md'), /^First answer .*a page: picture or headline, what the request names, headline size/m);
  const look = text('checks/quick-check.md', 'Look check');
  assert.match(look, /How many filled buttons\?/);
  assert.match(look, /a line for each \(laptop: 1280 × 720\)/);
  assert.match(look, /First view of a page/);
});

test('the postcard of a place counts as the category, our own habits too, and a long list never hides its prices', () => {
  const cat = text('direction/plan-check.md', 'Category test');
  assert.match(cat, /For a place, the word also gives its postcard: the best-known color, building, hour/);
  assert.match(cat, /\*\*Our own habits count as the word\.\*\*/);
  assert.match(text('checks/quick-check.md', 'Look check'), /a familiar one is named so in the reply/);
  assert.match(text('platforms/web/responsive.md', 'Checks'), /never by hiding prices/);
});

test('every plain word is a scope of tune, known to the router, with a file that loads', () => {
  const scopes = section(read('intake/request.md'), 'Plain words').filter((l) => l.startsWith('| ')).slice(1).map((l) => l.split('|')[2].trim().replaceAll('`', ''));
  assert.deepEqual([...scopes].sort(), ['finish', 'market', 'order', 'stress', 'unify', 'versions']);
  const router = read('SKILL.md').split('\n').find((l) => l.startsWith('- `tune` '));
  const load = stages('tune').flatMap((s) => items(s.text));
  for (const s of scopes) {
    assert.ok(router.includes(`\`${s}\``), `${s}: not in SKILL.md`);
    if (!['market', 'stress'].includes(s)) assert.ok(load.some((i) => i.when?.split(', ').includes(s)), `${s}: no file loads for it`);
  }
  // one cause, three answers: what is seen first is not what is needed first
  const gap = section(read('direction/order.md'), 'Two orders').filter((l) => /^\| /.test(l)).slice(1).map((l) => l.split('|')[3].trim());
  assert.deepEqual(gap.slice(0, 3), ['Raise', 'Lower', 'Take out']);
  for (const h of gap.slice(0, 3)) assert.ok(headings('direction/order.md').includes(h), h);
  assert.match(text('direction/order.md', 'Check'), /Same order as before: the change was decoration\. Undo it/);
});

test('versions are shown on a page of their own; the code waits for the pick', () => {
  assert.match(text('modes/scopes.md', 'Make'), /outside the source/);
  assert.match(text('modes/scopes.md', 'Make'), /The kind of bet says what may change/);
  assert.match(text('modes/scopes.md', 'Ask'), /Nothing in your code has changed yet/);
});

test('a kept finding is a test that can be tried again; a fresh look comes first, and there is no score', () => {
  const next = text('modes/review.md', '6. Kept tests');
  const status = next.split('\n').filter((l) => /^ +\| /.test(l)).map((l) => l.split('|')[1].trim());
  assert.deepEqual(status.slice(-2), ['good', 'bad']);
  assert.match(next, /\| ID \| do this \| bad when \| rule \| level \| state · date \|/);
  assert.match(next, /A kept test belongs to the screen, not to the review/);
  assert.match(next, /Never a score/);
  assert.match(next, /only a test that was tried can turn good/);
  assert.match(next, /\*\*Save after a yes,\*\*/);
  const router = read('SKILL.md').split('\n').filter((l) => /^description:|^- `review` /.test(l));
  assert.equal(router.length, 2);
  for (const l of router) assert.doesNotMatch(l, /score/);
});

test('a small fix ends where nobody else notices, and the code says who does', () => {
  const ends = text('modes/part.md', 'Where it ends');
  assert.match(ends, /project\.mjs reach <\.class \| Component \| --token>/);
  assert.match(ends, /nobody asked for that \| here, at this part alone/);
  assert.match(ends, /something is still missing: .* \| `tune` \|/);
});

test('the first minutes: nothing is asked above its gift, and what comes first asks nothing', () => {
  const run = text('products/flows.md', 'First run');
  assert.match(run, /^\| gives \| asks \|$/m);
  assert.match(run, /\*\*No ask stands above its gift\.\*\*/);
  assert.match(run, /\*\*The first gift asks nothing\.\*\*/);
  assert.match(run, /never come back by themselves/);
});

test('repairs before a release go by what can still be changed tomorrow', () => {
  const order = section(read('modes/scopes.md'), 'Order').filter((l) => /^\d\. /.test(l)).map((l) => /\*\*([^*]+?)\.?\*\*/.exec(l)[1]);
  assert.deepEqual(order, ['It is gone', 'It stays with the person', 'It waits for a new version', 'We can change it tomorrow']);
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
  const run = (n, more) => ({ headline: `h${n}`, typeface: `t${n}`, concept: `c${n}`, accent: ['#C96442', '#226766', '#6D28D9', '#33AA33', '#DDCC22'][n], firstRow: `r${n}`, answer: `a${n % 2}?`, fits: true, ...more });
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

test('our own habits are counted, not guessed: one in four designs is a habit', async () => {
  const { choices, habits } = await import('../evals/variety/habits.mjs');
  const made = (accent, face) => `---\nname: x\ncolors:\n  primary: "#0E5A41"\n  accent: "${accent}"\ntypography:\n  h:\n    fontFamily: ${face}\n  b:\n    fontFamily: ${face}\n  c:\n    fontFamily: -apple-system, sans-serif\n---\n`;
  assert.deepEqual(choices(made('#A3107C', '"Besley", serif')), { accent: { hex: '#a3107c', hue: 'hue 11' }, faces: ['Besley'] });
  const list = ['#a3107c', '#b00e4e', '#226766', '#33aa33', '#ddcc22', '#6d28d9', '#c96442', '#1b4daa'].map((c, n) => ({ name: `d${n}`, ...choices(made(c, `Face ${n}`)) }));
  const { accents, faces } = habits(list);
  assert.deepEqual([accents[0].key, accents[0].in, accents[0].often], ['hue 11', ['d0', 'd1'], true]);
  assert.ok(accents.slice(1).every((a) => !a.often) && faces.every((x) => !x.often));
});
