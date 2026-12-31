// Finding Playwright and refusing to judge a page that was never filled in. No real browser: a fake package stands in.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scripts = join(root, 'extras/scripts');
const NO_BROWSER = `throw new Error("Executable doesn't exist")`;

function setup(t, where, launch) {
  const dir = realpathSync(mkdtempSync(join(tmpdir(), 'design-engine-browser-')));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const project = join(dir, 'project'), prefix = join(dir, 'global');
  mkdirSync(project); mkdirSync(join(prefix, 'lib/node_modules'), { recursive: true });
  if (where) {
    const kit = join(where === 'global' ? join(prefix, process.platform === 'win32' ? '' : 'lib') : project, 'node_modules/playwright');
    mkdirSync(kit, { recursive: true });
    writeFileSync(join(kit, 'package.json'), '{"name":"playwright","main":"index.js"}');
    writeFileSync(join(kit, 'index.js'), `module.exports = { chromium: { async launch(o = {}) { ${launch} } } };`);
  }
  writeFileSync(join(project, 'page.html'), '<h1>Orders</h1>');
  writeFileSync(join(project, 'x.json'), JSON.stringify({ name: 'x', url: 'page.html' }));
  const env = { ...process.env, npm_config_prefix: prefix, NODE_PATH: '' };
  return { dir, project, run: (script, ...args) => spawnSync(process.execPath, [join(scripts, script), ...args], { cwd: project, encoding: 'utf8', env }) };
}

for (const where of ['project', 'global']) {
  test(`Playwright is found in the ${where} packages, and a missing browser is said plainly`, (t) => {
    const { run } = setup(t, where, NO_BROWSER);
    const probe = run('probe/run.mjs', 'x.json', '--out', 'out');
    assert.equal(probe.status, 3, probe.stderr);
    assert.match(probe.stdout, /Not checked on screen.*Playwright is installed but no browser could start/);
    const measure = run('measure.mjs', 'page.html');
    assert.equal(measure.status, 3, measure.stderr);
    assert.match(measure.stderr, /^Not checked on screen: Playwright is installed but no browser could start/);
  });
}

// a page object that answers evaluate() with what each step expects
const page = (holes) => `const page = { on: () => {}, url: () => '', waitForLoadState: async () => {}, goto: async () => {}, click: async () => {}, waitForTimeout: async () => {}, close: async () => {},
  evaluate: async (fn) => fn.name === 'placeholdersInPage' ? ${holes} : [] };
  return { newPage: async () => page, newContext: async () => ({ newPage: async () => page, close: async () => {} }), close: async () => {} };`;

// what Playwright 1.63 says when a browser is not there: its own, then a channel
const missing = `if (!o.channel) throw new Error("browserType.launch: Executable doesn't exist at /x/headless_shell\\nLooks like"); throw new Error("browserType.launch: Chromium distribution '" + o.channel + "' is not found at /x\\nRun npx");`;

test('the installed Chrome is used when Playwright has no browser of its own, then Edge, and the summary names it', (t) => {
  for (const [channel, name] of [['chrome', 'the installed Chrome'], ['msedge', 'the installed Edge']]) {
    const asked = `require('fs').appendFileSync('asked.txt', (o.channel || 'own') + ' ');`;
    const { project, run } = setup(t, 'project', `${asked} if (o.channel !== '${channel}') { ${missing} } ${page(`['{{title}}']`)}`);
    const probe = run('probe/run.mjs', 'x.json', '--out', 'out', '--json');
    assert.equal(JSON.parse(probe.stdout).browser, name, probe.stderr);
    assert.equal(readFileSync(join(project, 'asked.txt'), 'utf8'), channel === 'chrome' ? 'own chrome ' : 'own chrome msedge ');
  }
});

test('no browser at all: one reason in plain words, not three error texts', (t) => {
  const probe = setup(t, 'project', missing).run('probe/run.mjs', 'x.json', '--out', 'out');
  assert.equal(probe.status, 3);
  assert.match(probe.stdout, /no browser could start: its own browser was never downloaded, and neither Chrome nor Edge is installed/);
  assert.doesNotMatch(probe.stdout, /Executable|distribution|npx/);
  // a browser that is there and fails is a different problem: its own first line, once
  const broken = setup(t, 'project', `if (o.channel === 'chrome') throw new Error("browserType.launch: No usable sandbox!\\nmore"); ${missing}`).run('probe/run.mjs', 'x.json', '--out', 'out');
  assert.match(broken.stdout, /no browser could start: the installed Chrome is there but did not start \(No usable sandbox!\)/);
});

test('no Playwright anywhere: both scripts say so and exit 3', (t) => {
  const { run } = setup(t);
  for (const r of [run('probe/run.mjs', 'x.json', '--out', 'out'), run('measure.mjs', 'page.html')]) {
    assert.equal(r.status, 3, r.stderr);
    assert.match(r.stdout + r.stderr, /Playwright is not installed in the skill, the project or the global packages/);
  }
});

test('an unfilled template is never judged: no findings, exit 3', (t) => {
  const { run } = setup(t, 'project', page(`['{{title}}']`));
  const probe = run('probe/run.mjs', 'x.json', '--out', 'out', '--json');
  assert.equal(probe.status, 3, probe.stderr);
  const summary = JSON.parse(probe.stdout);
  assert.equal(summary.checkedOnScreen, false);
  assert.deepEqual(summary.findings, []);
  assert.match(summary.reason, /template that was not filled in \(\{\{title\}\}\)/);
  const measure = run('measure.mjs', 'page.html');
  assert.equal(measure.status, 3, measure.stderr);
  assert.match(measure.stderr, /template that was not filled in/);
});

test('placeholders count in text and attributes, not in code samples', async () => {
  const { placeholdersInPage } = await import('../extras/scripts/browser.mjs');
  const el = (text, { inCode = false, ...attrs } = {}) => ({ closest: () => (inCode ? {} : null), childNodes: [{ nodeType: 3, nodeValue: text }], getAttribute: (a) => attrs[a] ?? null });
  const holes = (...els) => { globalThis.document = { querySelectorAll: () => els }; try { return placeholdersInPage(); } finally { delete globalThis.document; } };
  assert.deepEqual(holes(el('Hello {{ user.name }}'), el('', { style: 'color: {{accent}}' })), ['{{ user.name }}', '{{accent}}']);
  assert.deepEqual(holes(el('Write {{title}} here', { inCode: true }), el('Costs {5} or {{}}')), []);
});
