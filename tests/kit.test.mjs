// The free half of the test kit (evals/README.md → 1k). No model, no browser, no network: a fake agent, a fake Playwright, made-up votes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { luck, verdict } from '../evals/kit/lib.mjs';
import { usage } from '../evals/kit/run.mjs';
import { SHOTS, greyPicture } from '../evals/kit/capture.mjs';
import { FAULTS, faults } from '../evals/kit/faults.mjs';
import { VIEWS, makePage } from '../evals/kit/vote.mjs';
import { faultsByBrief, judge, together, votesByBrief } from '../evals/kit/analyze.mjs';
import { chain, madeUpKey, madeUpVotes, rates } from '../evals/kit/check.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), kit = join(root, 'evals/kit');
const env = { ...process.env }; delete env.NODE_TEST_CONTEXT;
const run = (script, ...args) => spawnSync(process.execPath, [join(kit, script), ...args], { encoding: 'utf8', env });
const temp = (t) => { const dir = realpathSync(mkdtempSync(join(tmpdir(), 'design-engine-kit-'))); t.after(() => rmSync(dir, { recursive: true, force: true })); return dir; };
const skillFiles = ['skills', 'extras'].flatMap((d) => readdirSync(join(root, d), { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath || e.path, e.name)));

test('the whole chain runs with the fake agent and finds the planted winner', (t) => {
  const dir = temp(t), { answer, said } = chain(dir, { likes: 0.95 });
  assert.deepEqual([answer.votes.answer, answer.faults.answer, answer.answer, answer.trial], ['better', 'better', 'better', true]);
  assert.match(said, /^TRIAL/, 'made-up results say so first');
  const plan = JSON.parse(readFileSync(join(dir, 'plan.json'), 'utf8'));
  assert.equal(plan.jobs.length, 20);
  assert.match(plan.versions.with.sha256, /^[0-9a-f]{64}$/);
  assert.equal(plan.versions.without.sha256, null);
  assert.ok(existsSync(join(dir, 'runs/chat--with/work/.claude/skills/design-engine/SKILL.md')));
  assert.equal(existsSync(join(dir, 'runs/chat--without/work/.claude')), false);
  // a second start changes nothing, another plan is refused
  const result = readFileSync(join(dir, 'runs/chat--with/result.json'), 'utf8');
  assert.equal(run('run.mjs', '--out', dir).status, 0);
  assert.equal(readFileSync(join(dir, 'runs/chat--with/result.json'), 'utf8'), result);
  assert.match(run('run.mjs', '--out', dir, '--seed', '2').stderr, /another plan/);
  // the page a voter gets does not tell the versions apart; the key does
  const page = readFileSync(join(dir, 'vote/vote.html'), 'utf8');
  assert.equal(/--with|"with(out)?"|design-engine/.exec(page.replace(/data:image[^"]*/g, '')), null, 'a version in the page source');
  assert.deepEqual(readdirSync(join(dir, 'vote')), ['vote.html']);
});

test('a real agent never starts by itself: it needs the cost in dollars', (t) => {
  const dir = temp(t), mark = join(dir, 'started'), agent = ['--', process.execPath, '-e', `require("fs").writeFileSync(${JSON.stringify(mark)}, ""); require("fs").writeFileSync("index.html", "<p>x</p>"); console.log(JSON.stringify({ total_cost_usd: 2, usage: { input_tokens: 5 } }))`];
  const r = run('run.mjs', '--out', join(dir, 'out'), ...agent);
  assert.equal(r.status, 2);
  assert.match(r.stdout, /20 builds/);
  assert.match(r.stderr, /Nothing was started.*--pay-up-to <dollars>/s);
  assert.equal(existsSync(mark) || existsSync(join(dir, 'out')), false);
  for (const wrong of ['yes', '0', '-5']) assert.equal(run('run.mjs', '--out', join(dir, 'out'), '--pay-up-to', wrong, ...agent).status, 2, wrong);
  assert.equal(existsSync(mark), false);
  // with a limit it stops before the build that would start above it, and goes on when the limit is raised
  const paid = run('run.mjs', '--out', join(dir, 'out'), '--only', 'chat,wallet', '--pay-up-to', '3', ...agent);
  assert.equal(paid.status, 1);
  assert.equal(readdirSync(join(dir, 'out/runs')).length, 2);
  assert.match(paid.stderr, /\$4\.00 spent, the limit is \$3/);
  assert.equal(run('run.mjs', '--out', join(dir, 'out'), '--only', 'chat,wallet', '--pay-up-to', '20', ...agent).status, 0);
  assert.equal(readdirSync(join(dir, 'out/runs')).length, 4);
  // an agent that reports no cost would make the limit a false promise
  const silent = run('run.mjs', '--out', join(dir, 'silent'), '--pay-up-to', '3', '--', process.execPath, '-e', '');
  assert.equal(silent.status, 1);
  assert.match(silent.stderr, /no cost/);
  // nothing in the repository starts a model
  for (const f of readdirSync(kit).filter((n) => n.endsWith('.mjs'))) assert.doesNotMatch(readFileSync(join(kit, f), 'utf8'), /spawn(Sync)?\(\s*['"`](claude|codex|gemini|cursor)/, f);
});

test('the runner: brief, pinned release, clean home, crash and empty page', (t) => {
  const dir = temp(t), versions = join(dir, 'versions.json');
  const gitRoot = join(dir, 'repository');
  mkdirSync(gitRoot);
  cpSync(join(root, 'skills/design-engine'), join(gitRoot, 'skills/design-engine'), { recursive: true });
  const git = (...args) => {
    const result = spawnSync('git', ['-C', gitRoot, ...args], { encoding: 'utf8', env: { ...env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1' } });
    assert.equal(result.status, 0, result.stderr);
    return result.stdout.trim();
  };
  git('init');
  git('add', '.');
  git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false', 'commit', '-m', 'Pinned skill');
  const commit = git('rev-parse', 'HEAD');
  writeFileSync(versions, JSON.stringify({ pinned: { ref: commit, say: 'Use the skill.' }, none: {} }));
  mkdirSync(join(dir, 'briefs'));
  writeFileSync(join(dir, 'briefs/work-1.md'), 'A list of 60 beds for a nurse.\n');
  const agent = ['-e', 'const fs = require("fs"); const skill = fs.existsSync(".claude/skills/design-engine/SKILL.md"); fs.writeFileSync("seen.json", JSON.stringify({ prompt: process.argv[1], home: fs.readdirSync(process.env.HOME), skill })); if (!skill) process.exit(1); console.log(JSON.stringify({ total_cost_usd: 0.5 }))', '{prompt}'];
  const r = spawnSync(process.execPath, [join(kit, 'run.mjs'), '--out', join(dir, 'out'), '--briefs', join(dir, 'briefs'), '--versions', versions, '--pay-up-to', '5', '--unmetered', '--', process.execPath, ...agent], {
    encoding: 'utf8', env: { ...env, GIT_DIR: join(gitRoot, '.git'), GIT_WORK_TREE: gitRoot },
  });
  assert.equal(r.status, 0, r.stderr);
  const seen = (v) => JSON.parse(readFileSync(join(dir, `out/runs/work-1--${v}/work/seen.json`), 'utf8')), state = (v) => JSON.parse(readFileSync(join(dir, `out/runs/work-1--${v}/result.json`), 'utf8')).state;
  assert.match(seen('pinned').prompt, /^Use the skill\. A list of 60 beds for a nurse\.\n\nGive the result as one/);
  assert.match(seen('none').prompt, /^A list of 60 beds/);
  assert.deepEqual([seen('pinned').skill, seen('none').skill, seen('none').home], [true, false, []]);
  assert.deepEqual([state('pinned'), state('none')], ['no page', 'crashed']);
  assert.match(run('run.mjs', '--out', join(root, 'evals/out')).stderr, /outside this repository/);
  mkdirSync(join(dir, 'home/.claude/skills'), { recursive: true });
  assert.match(run('run.mjs', '--out', join(dir, 'x'), '--home', join(dir, 'home')).stderr, /holds skills/);
  assert.equal(run('run.mjs', '--out', join(dir, 'x'), '--sed', '2').status, 2, 'a typing mistake starts nothing');
  assert.deepEqual(usage('text\n{"total_cost_usd":0.25,"usage":{"input_tokens":2,"cache_read_input_tokens":10,"output_tokens":3}}\n'), { cost: 0.25, tokens: 15 });
  assert.deepEqual(usage('hello'), { cost: null, tokens: null });
});

test('the runner creates its output when every version has no skill', (t) => {
  const dir = temp(t), versions = join(dir, 'versions.json'), out = join(dir, 'new/output');
  writeFileSync(versions, JSON.stringify({ none: {} }));
  const result = run('run.mjs', '--out', out, '--versions', versions, '--only', 'chat');
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(readFileSync(join(out, 'plan.json'), 'utf8')).versions.none.sha256, null);
  assert.equal(JSON.parse(readFileSync(join(out, 'runs/chat--none/result.json'), 'utf8')).state, 'done');
});

test('five projects: old tests pass before and after, new tests only after the right repair', async (t) => {
  const dir = temp(t), projects = readdirSync(join(kit, 'projects'));
  assert.equal(projects.length, 5);
  const ends = (cwd, file) => new Promise((done) => spawn(process.execPath, ['--test', file], { cwd, env, stdio: 'ignore' }).on('close', (code) => done(code === 0)));
  await Promise.all(projects.map(async (name) => {
    const files = readdirSync(join(kit, 'projects', name)).sort(), app = readdirSync(join(kit, 'projects', name, 'app'));
    assert.deepEqual(files, ['app', 'brief.md', 'goal.test.mjs'], `${name}: nothing in the project gives the answer away`);
    assert.ok(app.length <= 5 && !app.includes('goal.test.mjs'), name);
    const [before, after] = ['before', 'after'].map((d) => join(dir, name, d));
    for (const to of [before, after]) { cpSync(join(kit, 'projects', name, 'app'), to, { recursive: true }); cpSync(join(kit, 'projects', name, 'goal.test.mjs'), join(to, 'goal.test.mjs')); }
    cpSync(join(kit, 'repairs', name), after, { recursive: true });
    assert.deepEqual(await Promise.all([[before, 'works.test.mjs'], [before, 'goal.test.mjs'], [after, 'works.test.mjs'], [after, 'goal.test.mjs']].map(([d, f]) => ends(d, f))), [true, false, true, true], name);
  }));
});

test('neutral faults: each kind is found once, clean pages with odd but right HTML give none', () => {
  const page = (name) => readFileSync(join(kit, 'fake', name, 'index.html'), 'utf8');
  assert.deepEqual(faults(page('clean')), []);
  assert.deepEqual(faults(page('faulty')).map((f) => `${f.id} ${f.count}`).sort(), Object.keys(FAULTS).map((id) => `${id} 1`).sort());
  for (const right of [
    '<table><tr><td rowspan=2>a<td>b<tr><td>c</table><table><tr></table>', '<table><tr><td><table><tr><td>x<td>y</table><td>z<tr><td>1<td>2</table>',
    '<svg><path d="M0 0"/><g><circle r=2 /></g></svg><p>a<div>b</div>', '<ul><li>a<ul><li>b</ul><li>c</ul><dl><dt>a<dd>b<dt>c</dl>', '<!-- <b> --><script>if (a<b) x = "</p>"</script>',
    '<style>a{animation:1s cubic-bezier(var(--e,1),0,0,1) x;color:var(--z,red)}@keyframes x{}</style>', '<style>a{color:var(--late)}</style><script>r.style.setProperty("--late","red")</script>',
    '<input role=combobox aria-expanded=false aria-controls=later>', '<pre>undefined</pre><code>NaN</code>', '<input type=radio name=a checked><form><input type=radio name=a checked></form>',
  ]) assert.deepEqual(faults(right), [], right);
  for (const [id, wrong] of [['broken-tags', '<p>a<div>b</div></p>'], ['control-in-control', '<a href=#><span><button>x</button></span></a>'], ['uneven-table', '<table><tr><td rowspan=2>a<td>b<tr><td>c<td>d</table>'], ['raw-value', '<img alt="undefined photo">'], ['two-chosen', '<select><option selected>a<option selected>b</select>']]) assert.deepEqual(faults(wrong).map((f) => f.id), [id], wrong);
  // the browser repairs tags silently, so those come from the file, the rest from the screen
  assert.deepEqual(faults('<p>NaN</p>', '<p><b>a</p>').map((f) => f.id), ['broken-tags', 'raw-value']);
});

test('neutral faults: neither the scanner nor any skill text has a rule for them', () => {
  const rules = spawnSync(process.execPath, [join(root, 'skills/design-engine/scripts/slop-scan.mjs'), '--rules'], { encoding: 'utf8' }).stdout;
  const texts = skillFiles.filter((f) => /\.(md|mjs)$/.test(f)).map((f) => [f, readFileSync(f, 'utf8')]);
  for (const [id, { taken }] of Object.entries(FAULTS)) {
    assert.doesNotMatch(rules, new RegExp(`\\b${id}\\b`), id);
    assert.doesNotMatch(rules, taken, id);
    for (const [file, text] of texts) assert.doesNotMatch(text, taken, `${file} teaches ${id}: it is not neutral any more, take it out of the kit`);
  }
});

test('capture: no browser says so and exits 3; with one, every build gets the same pictures and no network', (t) => {
  const dir = temp(t), playwright = join(dir, 'project/node_modules/playwright');
  assert.equal(run('run.mjs', '--out', join(dir, 'out'), '--only', 'chat').status, 0);
  mkdirSync(playwright, { recursive: true });
  writeFileSync(join(playwright, 'package.json'), '{"name":"playwright","main":"index.js"}');
  const capture = (launch) => { writeFileSync(join(playwright, 'index.js'), launch); return spawnSync(process.execPath, [join(kit, 'capture.mjs'), join(dir, 'out')], { cwd: join(dir, 'project'), encoding: 'utf8', env: { ...env, NODE_PATH: '' } }); };
  // "playwright" next to the kit would win over the fake one, so this holds only where none is installed there
  const none = capture(`module.exports = { chromium: { async launch() { throw new Error("Executable doesn't exist") } } };`);
  assert.equal(none.status, 3, none.stderr);
  assert.match(none.stderr, /^Not checked on screen: Playwright is installed but no browser could start.*No picture was made\./s);
  assert.equal(existsSync(join(dir, 'out/shots')), false);
  const fine = capture(`const fs = require('fs'), log = (x) => fs.appendFileSync(${JSON.stringify(join(dir, 'log'))}, JSON.stringify(x) + '\\n');
    module.exports = { chromium: { async launch() { return { close: async () => {}, newContext: async (o) => { log(o); return { close: async () => {},
      route: async (what, then) => { then({ request: () => ({ url: () => 'https://fonts.example/a.woff2' }), abort: () => {} }); },
      newPage: async () => ({ on: () => {}, goto: async () => {}, waitForTimeout: async () => {}, content: async () => '<p>built NaN</p>', evaluate: async (f) => String(f).includes('innerText') ? false : undefined, screenshot: async ({ path, fullPage }) => fs.writeFileSync(path, String(fullPage)) }) }; } }; } } };`);
  assert.equal(fine.status, 0, fine.stderr);
  const shots = (v) => readdirSync(join(dir, `out/shots/chat--${v}`)).sort();
  assert.deepEqual(shots('with'), shots('without'));
  assert.equal(shots('with').filter((f) => f.endsWith('.png')).length, SHOTS.length);
  assert.ok(VIEWS.every((v) => SHOTS.some((s) => ['size', 'theme', 'state'].every((k) => s[k] === v.shot[k]))), 'every view has its picture');
  const opened = readFileSync(join(dir, 'log'), 'utf8').trim().split('\n');
  assert.deepEqual(opened.slice(0, 6), opened.slice(6), 'same sizes and themes, same order');
  assert.deepEqual(JSON.parse(readFileSync(join(dir, 'out/shots/chat--with/screen.json'), 'utf8')).outside, ['https://fonts.example/a.woff2']);
  // the faults are read from the page as it stood on the screen
  assert.match(run('faults.mjs', join(dir, 'out')).stdout, /chat--with: raw-value\n[^]*2 of them as they stood on the screen/);
  assert.match(run('vote.mjs', join(dir, 'out'), '--new', 'with', '--old', 'without').stdout, /^2 pairs from 1 briefs/, 'one pair, and the same pair again');
});

// Enough of a page to run the script of vote.html: elements by id, with the few things it touches
function browser(html) {
  const store = new Map(), saved = [], make = () => ({ hidden: false, checked: false, value: '', textContent: '', src: '', alt: '', on: {}, children: [], classList: { toggle() {} }, append(c) { this.children.push(c); this.value ||= c.value; }, focus() { page.focused = this; }, addEventListener(what, f) { this.on[what] = f; }, click() { if (this.download) saved.push(this.download); } });
  const items = Object.fromEntries([...html.matchAll(/\bid="([\w-]+)"/g)].map((m) => [m[1], make()]));
  items.data.textContent = /<script type="application\/json" id="data">([^]*?)<\/script>/.exec(html)[1];
  const page = { items, saved, focused: null, async: null };
  page.open = () => vm.runInNewContext(/<script>([^]*?)<\/script>/.exec(html)[1], { document: { getElementById: (id) => { assert.ok(items[id], `no element ${id}`); return items[id]; }, createElement: make }, localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }, URL: { createObjectURL: () => 'blob:x' }, Blob });
  page.do = (id, what) => items[id].on[what]({ preventDefault() {} });
  page.choose = (id) => { for (const c of ['c-left', 'c-right', 'c-none', 'c-bad']) items[c].checked = c === id; };
  return page;
}
const demo = (seed = 3) => makePage({ briefs: [{ id: 'one', show: 'A </script> list' }, { id: 'two', show: 'A form' }], older: 'zebra', newer: 'quagga', seed, repeat: 1, trial: false, picture: (b, v, view) => greyPicture(4, 4, (b === 'one' ? 10 : 60) + (v === 'zebra' ? 1 : 2) + 5 * VIEWS.indexOf(view)) });

test('voting page: one file, sides by seeded chance, no names, votes come out right', () => {
  const { html, key } = demo(), data = JSON.parse(/id="data">([^]*?)<\/script>/.exec(html)[1]);
  assert.equal(/zebra|quagga/i.test(html), false, 'a name in the page source');
  assert.equal(/(src|href)="(?!data:)|url\(|https?:|@import/.exec(html), null, 'works offline');
  assert.deepEqual(demo(), demo(), 'same seed, same page');
  const sides = Array.from({ length: 200 }, (_, seed) => demo(seed).key.pairs[0].left);
  assert.ok(sides.filter((s) => s === 'zebra').length > 70 && sides.filter((s) => s === 'quagga').length > 70, 'both sides, by chance');
  const twice = key.pairs.at(-1), first = key.pairs.find((p) => p.pair === twice.again);
  assert.deepEqual([twice.brief, twice.left], [first.brief, first.right], 'the repeated pair has its sides swapped');

  const p = browser(html), { items } = p;
  p.open();
  assert.deepEqual([items.start.hidden, items.vote.hidden, items.end.hidden, items.trial.hidden], [false, true, true, true]);
  items.name.value = ' Ana B ';
  p.do('start', 'submit');
  assert.deepEqual([items.start.hidden, items.vote.hidden, items.progress.textContent, p.focused], [true, false, 'Pair 1 of 3', items.title]);
  assert.equal(items.left.src, data.pictures[data.pairs[0].left['phone-light']]);
  p.do('vote', 'submit');
  assert.match(items.wrong.textContent, /Choose one/, 'no answer, no next pair');
  assert.equal(items.progress.textContent, 'Pair 1 of 3');
  items.view.value = 'computer-dark';
  p.do('view', 'change');
  assert.equal(items.right.src, data.pictures[data.pairs[0].right['computer-dark']]);
  assert.match(items.right.alt, /Right screen, Computer, dark/);
  p.choose('c-left'); items.reason.value = 'clear'; p.do('vote', 'submit');
  assert.equal(items['c-left'].checked, false, 'the next pair starts empty');
  p.choose('c-none'); p.do('vote', 'submit');
  p.do('back', 'click');
  assert.equal(items['c-none'].checked, true, 'an answer is still there after Back');
  const later = browser(html);
  p.open(); // closed and opened again: goes on at the same pair
  assert.equal(items.progress.textContent, 'Pair 2 of 3');
  assert.equal((later.open(), later.items.start.hidden), false, 'another browser starts new');
  p.do('vote', 'submit'); p.choose('c-bad'); p.do('vote', 'submit');
  assert.deepEqual([items.vote.hidden, items.end.hidden], [true, false]);
  p.do('save', 'click');
  assert.deepEqual(p.saved, ['votes-ana-b.json']);
  const votes = JSON.parse(items.copy.value);
  assert.deepEqual([votes.page, votes.voter, votes.maker], [key.page, 'Ana B', false]);
  assert.deepEqual(votes.votes.map((v) => [v.pair, v.choice, v.reason]), [['p01', 'left', 'clear'], ['p02', 'none', ''], ['p03', 'both-bad', '']]);
  assert.equal(votesByBrief(key, [votes]).count[key.pairs[0].brief][key.pairs[0].left === 'quagga' ? 'new' : 'old'], 1);
});

test('voting page: our own scanner has nothing serious, and one look for all controls', () => {
  const file = join(kit, 'vote.html'), html = readFileSync(file, 'utf8');
  const scan = JSON.parse(spawnSync(process.execPath, [join(root, 'skills/design-engine/scripts/slop-scan.mjs'), file, '--json'], { encoding: 'utf8' }).stdout);
  assert.deepEqual([scan.files, scan.floor, scan.hard], [1, 0, 0]);
  assert.deepEqual(faults(html), []);
  for (const [tag] of html.matchAll(/<(?:select|textarea|button|input)\b[^>]*>/g)) assert.match(tag, /class="control|type="(radio|checkbox)"/, `${tag} has its own look`);
  for (const [, id] of html.matchAll(/<(?:input|select|textarea)\b[^>]*\bid="([\w-]+)"/g)) assert.match(html, new RegExp(`for="${id}"|<label[^>]*>[^\\n]*id="${id}"`), `${id} has no label`);
});

test('analysis: the rule of 1j, exact numbers', () => {
  assert.equal(luck(5, 5), 1);
  assert.equal(luck(6, 0), 2 / 64);
  assert.ok(Math.abs(luck(9, 1) - 22 / 1024) < 1e-12);
  const table = [...readFileSync(join(root, 'evals/README.md'), 'utf8').matchAll(/^\| (\d+) \| (\d+) \|$/gm)].map((m) => [Number(m[1]), Number(m[2])]);
  assert.equal(table.length, 4);
  for (const [n, wins] of table) assert.deepEqual([verdict(wins, n - wins).answer, verdict(wins - 1, n - wins + 1).answer, verdict(n - wins, wins).answer], ['better', 'same', 'worse'], `${n} briefs`);
  assert.equal(verdict(5, 0).answer, 'same');
  assert.equal(verdict(8, 0, 20).answer, 'same', 'less than half of the briefs decided');
  // luck never passes for a result more often than the rule says, whatever the number of briefs
  for (let n = 1; n <= 120; n++) { let p = 0, c = 0.5 ** n; for (let k = 0; k <= n; k++) { if (verdict(k, n - k).answer !== 'same') p += c; c *= (n - k) / (k + 1); } assert.ok(p <= 0.05 + 1e-9, `${n}: ${p}`); }
  assert.deepEqual([together({ answer: 'better' }, { answer: 'worse' }), together({ answer: 'better' }, { answer: 'same' }), together({ answer: 'same' }, { answer: 'better' }), together(null, { answer: 'better' })], ['worse', 'better', 'same', 'not judged: no votes yet']);
  assert.deepEqual(faultsByBrief({ a: 1, b: 2, c: 0, d: 5 }, { a: 2, b: 2, c: 1 }), { a: 'new', b: null, c: 'new' });
});

test('analysis: makers, second files, broken builds and foreign votes', () => {
  const key = madeUpKey(2, 1), all = (who, choice, more = {}) => ({ page: 'made-up', voter: who, maker: false, votes: key.pairs.map((p) => ({ pair: p.pair, choice: choice === 'new' || choice === 'old' ? (p.left === choice ? 'left' : 'right') : choice })), ...more });
  const get = (...files) => votesByBrief(key, files).result.b0;
  assert.equal(get(all('a', 'new'), all('b', 'new'), all('c', 'old')), 'new');
  assert.equal(get(all('a', 'new'), all('b', 'new')), null, 'two votes are too few');
  assert.equal(get(all('a', 'new'), all('b', 'new'), all('j', 'new', { maker: true })), null, 'a maker does not count');
  assert.equal(get(all('a', 'new'), all('b', 'new'), all('b', 'new')), null, 'one person counts once');
  assert.equal(get(all('a', 'new'), all('b', 'none'), all('c', 'both-bad')), null, 'most see no winner');
  assert.deepEqual(votesByBrief(key, [], { b0: 'new', b1: 'both' }).result, { b0: 'old', b1: null }, 'a broken build loses without a vote');
  assert.throws(() => votesByBrief(key, [all('a', 'new', { page: 'other' })]), /another voting page/);
  assert.throws(() => votesByBrief(key, [all('a', 'constructor')]), /can't give/);
});

test('analysis: random votes mean "same", a real winner is found', () => {
  // 1,000 made-up tests each, always the same ones: the seeds are 1 to 1,000
  for (const taste of [{}, { spread: 0.5 }, { side: 'left' }]) { const r = rates(1000, 40, taste); assert.ok(r.better + r.worse <= 0.05, JSON.stringify({ taste, r })); }
  const few = rates(1000, 10, {}); assert.ok(few.better + few.worse <= 0.05);
  const win = rates(300, 40, { likes: 0.75 }), lose = rates(300, 40, { likes: 0.25 });
  assert.ok(win.better >= 0.9 && win.worse === 0, JSON.stringify(win));
  assert.ok(lose.worse >= 0.9 && lose.better === 0, JSON.stringify(lose));
  assert.deepEqual(madeUpVotes(madeUpKey(3, 1), { seed: 4 }), madeUpVotes(madeUpKey(3, 1), { seed: 4 }));
});

test('the kit never ships with the skill', () => {
  for (const file of ['scripts/pack.mjs', 'install.sh', 'install.ps1']) assert.doesNotMatch(readFileSync(join(root, file), 'utf8'), /evals/, file);
  assert.equal(skillFiles.some((f) => /[\\/]kit[\\/]/.test(f)), false);
});
