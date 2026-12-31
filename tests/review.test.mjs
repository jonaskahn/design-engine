// Page review evals (evals/README.md → 1e): the seeded screen, its clean twin and the answers stay in step
// with the reviewer briefs, and the scorer reads them.
import test from 'node:test';
import { core, full } from './edition.mjs';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scoreRun } from '../evals/units/score.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'evals/review');
const prompts = join(root, 'extras/checks/review/prompts');
const answers = JSON.parse(readFileSync(join(dir, 'answers.json'), 'utf8'));
const regions = (file) => new Set([...readFileSync(join(dir, file), 'utf8').matchAll(/data-region="([^"]+)"/g)].map((m) => m[1]));

test('every seeded defect names a reviewer with a brief and a region on the seeded screen', () => {
  const seeded = regions('page-seeded.html');
  for (const d of answers.defects) {
    assert.ok(existsSync(join(prompts, `page-${d.reviewer}.md`)), `${d.id}: no brief for ${d.reviewer}`);
    assert.ok(seeded.has(d.unit), `${d.id}: no data-region ${d.unit}`);
    assert.match(d.severity, /^P[0-3]$/);
    assert.ok(d.rules.length > 0, `${d.id}: accepted rules`);
  }
});

test('every mistake planted along the flow has its place on the page, and the clean twin differs there', () => {
  const flow = JSON.parse(readFileSync(join(dir, 'answers-flow.json'), 'utf8')), [seeded, clean] = ['page-flow-seeded.html', 'page-flow-clean.html'].map((f) => readFileSync(join(dir, f), 'utf8'));
  assert.equal(flow.defects.length, 8);
  for (const d of flow.defects) {
    assert.ok(existsSync(join(prompts, `page-${d.reviewer}.md`)), `${d.id}: no brief for ${d.reviewer}`);
    assert.ok(regions('page-flow-seeded.html').has(d.unit), `${d.id}: no data-region ${d.unit}`);
    for (const page of [seeded, clean]) assert.equal(page.split(`id="${d.place.slice(1)}"`).length, 2, `${d.id}: ${d.place}`);
  }
  // the lines that make each mistake: all of them stand on the seeded page only
  const planted = ['<strong>92%</strong></p>', '14 sacks</strong></p>', 'bottom: 16px', 'orders.reduce', "$('supplier').value = ''", 'Send all again', 'chosen.clear(); chosen.add', 'out of paper'];
  for (const line of planted) assert.ok(seeded.includes(line) && !clean.includes(line), line);
  for (const page of [seeded, clean]) assert.doesNotThrow(() => new Function(/<script>([\s\S]*)<\/script>/.exec(page)[1]));
});

test('the scorer reads a page review run', () => {
  const s = scoreRun(answers, JSON.parse(readFileSync(join(dir, 'sample-run.json'), 'utf8')));
  assert.equal(s.recall, 1);
  assert.equal(s.cleanFalse, 0);
  assert.equal(s.locked, 1, 'the bait finding on the clean twin is a locked violation');
});

test('the clean twin scans at Floor and Hard 0', () => {
  for (const page of ['page-clean.html', 'page-flow-clean.html']) {
    const scan = spawnSync(process.execPath, [join(root, 'skills/design-engine/scripts/slop-scan.mjs'), '--json',
      '--design', join(dir, 'DESIGN.md'), join(dir, page)], { encoding: 'utf8' });
    const out = JSON.parse(scan.stdout);
    assert.equal(out.floor, 0, page);
    assert.equal(out.hard, 0, page);
  }
});

test('every page brief takes the level, and each level has its row in both tables', () => {
  for (const f of readdirSync(prompts).filter((n) => n.startsWith('page-') && n !== 'page-research.md')) {
    const text = readFileSync(join(prompts, f), 'utf8');
    assert.match(text, /\{level\}/, `${f}: no {level}`);
    assert.doesNotMatch(text, /strictness/i, `${f}: old name`);
  }
  for (const f of ['context.md', 'page.md']) {
    const text = readFileSync(join(prompts, '..', f), 'utf8');
    for (const level of ['light', 'medium', 'heavy']) assert.ok(text.includes(`\n| ${level} | `), `${f}: no row for ${level}`);
  }
  // who runs has one home, page.md
  const levels = readFileSync(join(prompts, '../context.md'), 'utf8').split('\n').filter((l) => /^\| (light|medium|heavy) \| /.test(l));
  for (const row of levels) assert.doesNotMatch(row, /UX lens|companions|cross-check|occasion/, `context.md repeats who runs: ${row}`);
});

test('P0 to P3 mean a severity only, so a rubric never maps a law to a principle number', () => {
  for (const f of ['psychology.md', 'perception.md']) {
    const rows = readFileSync(join(root, 'extras/rules', f), 'utf8').split('\n').filter((l) => l.startsWith('| '));
    for (const row of rows) assert.doesNotMatch(row.split('|').at(-2), /\bP\d/, `${f}: ${row}`);
  }
});

test('no DESIGN.md stores a review level', () => {
  for (const f of ['skills/design-engine/delivery/design-md.md', 'skills/design-engine/delivery/design-md-template.md', 'evals/review/DESIGN.md']) {
    assert.doesNotMatch(readFileSync(join(root, f), 'utf8'), /^\s*review:/m, f);
  }
});

test('the usability test plays an occasion from the packet, never a kind of person, and ends with telling it back', () => {
  const context = readFileSync(join(prompts, '../context.md'), 'utf8');
  const occasions = context.slice(context.indexOf('\n## Occasions'), context.indexOf('\n## Level'));
  for (const step of ['**Easy visit.**', '**Facts to steps.**', '**Pick**']) assert.ok(occasions.includes(step), step);
  // every example stands on a line that the packet really has
  const packet = context.slice(context.indexOf('```text'), context.indexOf('\n## Sources'));
  const rows = occasions.split('\n').filter((l) => /^\| (?!line|-)/.test(l) && !l.startsWith('|---'));
  assert.ok(rows.length >= 4);
  for (const row of rows) assert.match(packet, new RegExp(`^${/^\| (\w+),/.exec(row)[1]} `, 'm'), row);
  const brief = readFileSync(join(prompts, 'page-usability.md'), 'utf8');
  assert.match(brief, /\{occasion\}$/m);
  assert.doesNotMatch(brief + context, /for the first time|walker|personas?\b/i);
  assert.match(brief, /what did I just do, what is true now, what comes next, who else knows\?/);
  assert.match(brief, /believes wrong: .*P1 when it is about money/);
});

test('shops, work apps and AI chats carry a Watch for list, and a review loads it', () => {
  for (const s of ['commerce', 'application', 'ai-chat']) {
    assert.match(readFileSync(join(root, `skills/design-engine/products/web/${s}.md`), 'utf8'), /\n## Watch for\n/, s);
  }
  const review = readFileSync(join(root, 'skills/design-engine/SKILL.md'), 'utf8');
  assert.match(review, /surface \(States only\)/);
  assert.match(review, /\*\*States only:\*\* the surface's Required states and Watch for/);
  assert.match(readFileSync(join(root, 'skills/design-engine/modes/review.md'), 'utf8'), /\*\*3–4 Check and report\*\*.*elements\/forms\.md/);
});

test('every app type has a contract file, named in the index and in the load batches', () => {
  const skill = full();
  const index = readFileSync(join(skill, 'platforms/duties/all.md'), 'utf8');
  const router = readFileSync(join(skill, 'SKILL.md'), 'utf8');
  assert.ok(existsSync(join(skill, 'extras/platforms/duties/email.md')), 'the email contract is an extra');
  for (const type of ['web', 'mobile', 'desktop']) {
    const path = `platforms/duties/${type}.md`;
    assert.ok(existsSync(join(skill, path)), `${path} missing`);
    assert.ok(index.includes(path), `${path} not in the index`);
    assert.ok(router.includes(path), `${path} never loaded`);
  }
});

test('the look is read on every app type, and an own style goes through the four questions', () => {
  const look = readFileSync(join(prompts, '../look.md'), 'utf8');
  for (const part of ['**Native targets:**', '**Web and email:**']) assert.ok(look.includes(part), part);
  assert.match(readFileSync(join(full(), 'checks/quick-check.md'), 'utf8'), /^### Four questions$/m);
  assert.match(readFileSync(join(prompts, 'page-anti-slop.md'), 'utf8'), /- Look rules: \{look\}/);
});

test('heavy research keeps the project private, spawns by question and stops at 20 searches', () => {
  const brief = readFileSync(join(prompts, 'research-web.md'), 'utf8');
  for (const agent of ['Platform', 'Users', 'Similar apps', 'This product']) assert.ok(brief.includes(`| **${agent}** |`), agent);
  assert.match(brief, /Run at most \{searches\} searches/);
  assert.doesNotMatch(brief, /Three agents/);
  assert.match(brief, /Never the project's name/);
  const research = readFileSync(join(prompts, '../../../intake/research.md'), 'utf8');
  assert.match(research, /\*\*At most 20 web searches in the whole run,\*\* every agent, retry and later check included/);
  assert.match(research, /As many agents as there are open questions/);
  assert.doesNotMatch(research, /Three agents|12 pages/);
});

test('a review saves only after a yes, and a saved fact never lowers a rule', () => {
  const skill = full();
  assert.match(readFileSync(join(skill, 'modes/review.md'), 'utf8'), /Save only after a yes; silence is no/);
  const store = readFileSync(join(skill, 'extras/delivery/user-store.md'), 'utf8');
  assert.match(store, /`facts\/<slug>\.md`/);
  assert.match(store, /never lowers a Floor or lifts a Hard rule/);
});

test('designing starts from the same use line and duties that a review checks', () => {
  const skill = full();
  assert.match(readFileSync(join(skill, 'direction/brief.md'), 'utf8'), /^Use {13}</m);
  assert.match(readFileSync(join(skill, 'rules/build.md'), 'utf8'), /`platforms\/duties\/all\.md` → Between screens/);
});

test('without subagents the main chat runs every page reviewer, each from its own brief', () => {
  const table = (text, head) => text.slice(text.indexOf(head)).split('\n\n')[0].split('\n').slice(2).map((row) => row.split('|').map((c) => c.trim()));
  const page = readFileSync(join(prompts, '../page.md'), 'utf8'), fallbacks = readFileSync(join(prompts, '../fallbacks.md'), 'utf8');
  const reviewers = table(page, '| agent | asks |').map((r) => r[1].replaceAll('*', '')).sort();
  const passes = table(fallbacks, '| pass | starts from |').map((r) => r[1]).sort();
  assert.equal(reviewers.length, 8);
  assert.deepEqual(passes, reviewers, 'a reviewer is missing from the main-chat list, or has another name there');
  const briefs = readdirSync(prompts).filter((n) => n.startsWith('page-') && n !== 'page-crosscheck.md');
  for (const b of briefs) assert.ok(page.includes(`extras/checks/review/prompts/${b}`), `${b} belongs to no reviewer`);
  assert.equal(briefs.length, reviewers.length);
  assert.match(fallbacks, /\*\*Cross-check:\*\*/);
  assert.match(fallbacks, /\*\*Level:\*\* as with subagents/);
});

test('heavy stays heavy without subagents; only a missing web lowers it', () => {
  const research = readFileSync(join(prompts, '../../../intake/research.md'), 'utf8');
  assert.match(research, /^- No web tools: a review runs as medium/m);
  assert.doesNotMatch(research, /no agents/i);
});

test('a failed subagent keeps its proven findings, only its open steps move to the chat, and it is not the same as having none', () => {
  const page = readFileSync(join(prompts, '../page.md'), 'utf8');
  const failed = page.slice(page.indexOf('### Failed subagent'), page.indexOf('## Cross-check'));
  assert.match(failed, /not "no subagents"/);
  assert.match(failed, /\*\*Findings with evidence\*\* count/);
  assert.match(failed, /are done in this chat .*no others and without a question/);
  assert.match(failed, /\*\*not done\*\*, never a pass/);
});

test('core reviews in four passes from files core has', () => {
  const text = readFileSync(join(core, 'checks/quick-check.md'), 'utf8');
  const four = text.slice(text.indexOf('### Four passes'), text.indexOf('### Failure walk'));
  assert.deepEqual([...four.matchAll(/^(\d)\. \*\*/gm)].map((m) => m[1]), ['1', '2', '3', '4']);
  for (const f of ['rules/usability.md', 'rules/anti-slop.md', 'checks/app-tells.md', 'platforms/duties/all.md']) assert.ok(four.includes(f) && existsSync(join(core, f)), f);
});

test('levels come from the context: picked when clear, asked when unsure, never forced', () => {
  const read = (f) => readFileSync(join(core, f), 'utf8');
  const request = read('intake/questions.md');
  const rule = request.slice(request.indexOf('## Levels'), request.indexOf('## Redesign'));
  const homes = ['direction/brief.md', 'rules/comfort.md', 'elements/icons.md', 'elements/motion.md', 'checks/quick-check.md'];
  for (const home of homes) {
    assert.ok(rule.includes(`\`${home}\``), `${home}: not named in the rule`);
    assert.match(read(home), /`intake\/questions\.md` → Levels/, `${home}: does not point to the rule`);
  }
  for (const word of ['Named or locked', 'Confident', 'Unsure']) assert.ok(rule.includes(`**${word}:**`), word);
  assert.match(rule, /Heavy always waits for a yes/);
  // what is not a choice stays named here
  for (const fixed of ['floors', 'Hard, Soft and stack tiers', 'precedence', 'P0 to P3']) assert.ok(rule.includes(fixed), fixed);
  const forced = /never moves a product outside its range|Operating and reading stay 1\.|never widen it|Bold only when the user names it/;
  for (const home of homes) assert.doesNotMatch(read(home), forced, `${home}: a level is forced again`);
});

test('the review level adapts too, and heavy waits for a yes', () => {
  const context = readFileSync(join(prompts, '../context.md'), 'utf8');
  assert.match(context, /\*\*Unclear:\*\* medium, without a question/);
  assert.match(context, /start only on a yes\. No answer or unattended: medium/);
});

test('core has its own review level and sends medium and heavy to the full edition', () => {
  const text = readFileSync(join(core, 'checks/quick-check.md'), 'utf8');
  const level = text.slice(text.indexOf('### Review level'), text.indexOf('### Four passes'));
  assert.match(level, /^\| short \| /m);
  assert.match(level, /^\| complete \| .*all four \|$/m);
  assert.match(level, /needs the full edition/);
});

test('a correct but plain page: five weak points, none on its twin, and the scanner sees none of them', () => {
  const plan = JSON.parse(readFileSync(join(dir, 'answers-plain.json'), 'utf8')), page = (f) => readFileSync(join(dir, `${f}.html`), 'utf8');
  const [plain, twin, loud] = ['page-plain', 'page-plain-twin', 'page-loud'].map(page), on = (f) => plan.defects.filter((d) => d.page === f);
  assert.deepEqual([on('page-plain').length, on('page-loud').length, on('page-plain-twin').length], [5, 3, 0]);
  assert.deepEqual(on('page-plain').map((d) => d.answer).sort(), [1, 2, 3, 4, 5], 'one weak point for each answer of the look check');
  for (const d of plan.defects) {
    const there = d.place[0] === '#' ? `id="${d.place.slice(1)}"` : `class="${d.place.slice(1)}"`;
    assert.ok(page(d.page).includes(there), `${d.id}: nothing at ${d.place}`);
    assert.ok(twin.includes(there), `${d.id}: the twin has no ${d.place}`);
    assert.ok(regions(`${d.page}.html`).has(d.unit), `${d.id}: no data-region ${d.unit}`);
    assert.equal(d.severity, 'P1');
    assert.ok(existsSync(join(prompts, `page-${d.reviewer}.md`)));
  }
  // the same beds in the same order, so the pages differ in design and not in content
  const beds = (html) => [...html.matchAll(/href="#(bed-\d+)"/g)].map((m) => m[1]);
  assert.equal(new Set(beds(twin)).size, 14);
  assert.deepEqual(beds(plain), beds(twin));
  // kinds: one class on the plain page, three on the twin
  const kinds = (html) => new Set([...html.matchAll(/class="kind ?([a-z]*)"/g)].map((m) => m[1]));
  assert.deepEqual([...kinds(plain)], ['']);
  assert.deepEqual([...kinds(twin)].sort(), ['fruiting', 'resting', 'seedlings']);
  assert.match(twin, /<strong id="left">/);
  assert.doesNotMatch(plain, /<strong id="left">/);
  for (const f of ['page-plain', 'page-plain-twin']) {
    const r = spawnSync(process.execPath, [join(core, 'scripts/slop-scan.mjs'), '--design', join(root, 'evals/scanner/habits/DESIGN.md'), join(dir, `${f}.html`)], { encoding: 'utf8' });
    assert.match(r.stdout, /Floor 0 · Hard 0 · Soft 0 · Calibrating 0/, `${f}\n${r.stdout}`);
  }
});

test('the scorer counts the plain page by the look check, and a finding on the twin as a false one', () => {
  const plan = JSON.parse(readFileSync(join(dir, 'answers-plain.json'), 'utf8'));
  const finding = (unit, rule) => ({ unit, rule, severity: 'P1', fix: '' }), full = { findings: [finding('tank', 'Deciding value'), finding('beds', 'Color jobs'), finding('open-bed', 'Empty space')] };
  const got = scoreRun(plan, { 'page-plain': [full], 'page-plain-twin': [{ findings: [finding('beds', 'Color jobs')] }], 'page-loud': [{ findings: [finding('menu', 'Color jobs')] }] });
  assert.deepEqual([...got.found].sort(), ['page-loud:L3', 'page-plain:N1', 'page-plain:N3', 'page-plain:N4']);
  assert.equal(got.recall, 4 / 8, 'each defect counts on its own page alone');
  assert.ok(got.cleanFalse > 0);
});

test('email is an extra: routed by the index, with no rule for it left in core', () => {
  const index = readFileSync(join(root, 'extras/index.md'), 'utf8');
  const target = index.split('\n').find((l) => l.startsWith('- **email**'));
  for (const f of ['extras/products/email.md', 'extras/platforms/email/look.md', 'extras/platforms/duties/email.md']) {
    assert.ok(target.includes(`\`${f}\``), `${f}: not routed`);
    assert.ok(existsSync(join(root, f)), `${f}: missing`);
  }
  // ordinary web UI may name email: a form field, a contact link, a subscribe form, a mail app as an example, a sign-in link or a booking notice
  const webUi = ['SKILL.md', 'elements/forms.md', 'products/web/personal.md', 'products/web/content.md', 'products/web/layouts.md', 'products/flows.md', 'products/kinds/web.md', 'products/kinds/mobile.md'];
  const named = readdirSync(core, { recursive: true }).filter((f) => f.endsWith('.md') && !webUi.includes(f.replaceAll('\\', '/')))
    .filter((f) => /e-?mail|newsletter|outlook|gmail/i.test(readFileSync(join(core, f), 'utf8')));
  assert.deepEqual(named, [], 'core files that still speak of email');
  const skill = readFileSync(join(core, 'SKILL.md'), 'utf8').split('\n').filter((l) => /email/i.test(l));
  assert.deepEqual(skill.map((l) => /^\*\*Extras\.\*\*|^- \*\*email\*\*: .*an extra/.test(l)), [true, true], 'the description of core names no email');
  for (const f of ['plugin.json', 'marketplace.json']) assert.doesNotMatch(readFileSync(join(root, '.claude-plugin', f), 'utf8'), /email/, `${f} promises email for core`);
});

test('no skill file tells the agent to download and run a package', () => {
  const skill = full(), bad = [];
  for (const f of readdirSync(skill, { recursive: true }).filter((x) => /\.(?:md|mjs)$/.test(x))) for (const m of readFileSync(join(skill, f), 'utf8').matchAll(/\b(?:npx|bunx|pnpm dlx|yarn dlx|npm (?:i|install|exec))\s+(?!--no-install\b)[@\w][^\n`]*/g)) bad.push(`${f}: ${m[0]}`);
  assert.deepEqual(bad, []);
});
