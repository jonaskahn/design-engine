// OpenPencil mockups (library/openpencil.md): the .fig scan, its measures and lint, and that HTML-only
// projects see no change. A stub `openpencil` (OPENPENCIL_BIN) stands in for the CLI, so CI needs no app.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalize, nodes, figMeasures, figRegions, DUMP } from '../skills/design-engine/scripts/fig-tree.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scripts = join(root, 'skills/design-engine/scripts');
const tree = join(root, 'evals/scanner/fig/tree.json');
const posix = { skip: process.platform === 'win32' ? 'the stub CLI is a shebang script' : false };

function temporary(t) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-fig-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
function run(script, args, { cwd, bin } = {}) {
  const env = { ...process.env };
  if (bin === null) env.OPENPENCIL_BIN = join(cwd || tmpdir(), 'no-such-openpencil');
  else if (bin) env.OPENPENCIL_BIN = bin;
  return spawnSync(process.execPath, [join(scripts, script), ...args], { cwd: cwd || root, encoding: 'utf8', env });
}
// A stub CLI: `eval` prints the tree, `lint` prints one error and exits 1, as the real lint does on findings.
// It records each call so a test can check what the scanner asked for.
function stub(dir) {
  const bin = join(dir, 'openpencil');
  writeFileSync(bin, `#!${process.execPath}
const fs = require('node:fs');
const args = process.argv.slice(2);
fs.appendFileSync(${JSON.stringify(join(dir, 'calls.log'))}, args.join(' ') + '\\n');
if (args[0] === 'eval') { fs.readFileSync(0, 'utf8'); process.stdout.write(fs.readFileSync(${JSON.stringify(tree)}, 'utf8')); process.exit(0); }
if (args[0] === 'lint') {
  process.stdout.write(JSON.stringify({ messages: [{ ruleId: 'text-contrast', severity: 'error', message: 'Text contrast 2.1:1', nodeId: '1:4', nodeName: 'Label', nodePath: ['Landing · 1280 · light', 'Button', 'Label'] }], errorCount: 1, warningCount: 0, infoCount: 0, ignored: [] }));
  process.exit(1);
}
process.exit(2);
`);
  chmodSync(bin, 0o755);
  return bin;
}

test('a .fig is read through the CLI, with lint merged as op-lint findings', posix, (t) => {
  const dir = temporary(t);
  const bin = stub(dir);
  writeFileSync(join(dir, 'landing.fig'), 'binary');
  const r = run('slop-scan.mjs', ['landing.fig', '--json'], { cwd: dir, bin });
  assert.equal(r.status, 1, r.stderr);
  const out = JSON.parse(r.stdout);
  assert.equal(out.figs, 1);
  assert.equal(out.files, 0);
  assert.deepEqual(out.lint, [{ file: 'landing.fig', ran: true, count: 1 }]);
  const lint = out.findings.find((f) => f.id === 'op-lint-text-contrast');
  assert.equal(lint.tier, 'soft');
  assert.deepEqual(lint.node, { id: '1:4', name: 'Label', path: 'Landing · 1280 · light / Button / Label' });
  assert.ok(!out.stacked.some((s) => s.ids.includes('op-lint-text-contrast')), 'lint is not a tell in the stack');
  const accent = out.findings.find((f) => f.id === 'one-sided-accent');
  assert.equal(accent.node.id, '1:5');
  assert.equal(accent.node.path, 'Landing · 1280 · light / Callout');
  assert.ok(out.atBuild.includes('div-button') && out.atBuild.includes('placeholder-label'));
  const calls = readFileSync(join(dir, 'calls.log'), 'utf8');
  assert.match(calls, /^eval landing\.fig --stdin --json$/m);
  assert.match(calls, /^lint landing\.fig --json$/m);
});

test('no CLI and no dump: Not checked, exit 3, never a pass', (t) => {
  const dir = temporary(t);
  writeFileSync(join(dir, 'landing.fig'), 'binary');
  const r = run('slop-scan.mjs', ['landing.fig'], { cwd: dir, bin: null });
  assert.equal(r.status, 3, r.stderr);
  assert.match(r.stdout, /Not checked: landing\.fig/);
  const m = run('measure-fig.mjs', ['landing.fig', join(dir, 'm.json')], { cwd: dir, bin: null });
  assert.equal(m.status, 3);
  assert.match(m.stdout, /Not checked/);
});

test('a dump saved over MCP scans with no CLI; lint is reported as not run', (t) => {
  const dir = temporary(t);
  const r = run('slop-scan.mjs', ['--fig-json', tree, '--json'], { cwd: dir, bin: null });
  assert.equal(r.status, 1);
  const out = JSON.parse(r.stdout);
  assert.equal(out.lint[0].ran, false);
  assert.deepEqual(out.notChecked, []);
  assert.ok(!out.findings.some((f) => f.id.startsWith('op-lint-')));
});

test('a folder walk never picks up a .fig, so HTML-only scans do not change', (t) => {
  const dir = temporary(t);
  writeFileSync(join(dir, 'page.html'), '<main><p>Plain page</p></main>\n');
  writeFileSync(join(dir, 'old.fig'), 'binary');
  const r = run('slop-scan.mjs', ['.', '--json'], { cwd: dir, bin: null });
  assert.equal(r.status, 0, r.stdout);
  const out = JSON.parse(r.stdout);
  assert.equal(out.files, 1);
  assert.equal(out.figs, 0);
  assert.deepEqual(out.notChecked, []);
  assert.deepEqual(out.atBuild, []);
});

test('--fig-dump prints the script for the MCP eval tool', () => {
  const r = run('slop-scan.mjs', ['--fig-dump']);
  assert.equal(r.status, 0);
  assert.equal(r.stdout.trim(), DUMP.trim());
  assert.match(DUMP, /paddingTop/);
});

test('measure-fig writes measures.json items and regions that drive --baseline', (t) => {
  const dir = temporary(t);
  const before = join(dir, 'before.json'), after = join(dir, 'after.json');
  const r = run('measure-fig.mjs', ['--fig-json', tree, before, '--regions'], { cwd: dir, bin: null });
  assert.equal(r.status, 0, r.stderr);
  const items = JSON.parse(readFileSync(before, 'utf8')).items;
  const control = items.find((it) => it.kind === 'control');
  assert.deepEqual(control.padding, [4, 6, 4, 6]);
  assert.ok(items.some((it) => it.kind === 'target' && it.hit.join() === '120,40'));
  assert.ok(items.some((it) => it.kind === 'region' && it.key === 'Callout' && it.box.join() === '40,200,600,80'));
  // move the callout 30px right: drift outside the change
  const moved = JSON.parse(readFileSync(tree, 'utf8'));
  moved.pages[0].children[0].children.find((c) => c.name === 'Callout').x = 70;
  // the same `where` in both runs: the same file name
  writeFileSync(join(dir, 'tree.json'), readFileSync(tree));
  run('measure-fig.mjs', ['--fig-json', 'tree.json', before, '--regions'], { cwd: dir, bin: null });
  writeFileSync(join(dir, 'tree.json'), JSON.stringify(moved));
  run('measure-fig.mjs', ['--fig-json', 'tree.json', after, '--regions'], { cwd: dir, bin: null });
  writeFileSync(join(dir, 'page.html'), '<main><p>Plain page</p></main>\n');
  const s = run('slop-scan.mjs', ['page.html', '--measures', after, '--baseline', before, '--json'], { cwd: dir, bin: null });
  const drift = JSON.parse(s.stdout).findings.filter((f) => f.id === 'layout-drift').map((f) => f.match);
  assert.deepEqual(drift, ['Callout at 1280px: x 40→70']);
});

test('get_node and get_page_tree output normalize; missing fields are not checked', () => {
  const pageTree = normalize({ page: 'Home', pageId: '0:1', children: [{ id: '1:1', type: 'FRAME', name: 'Home', w: 390, h: 844, children: [{ id: '1:2', type: 'TEXT', name: 'Title', w: 200, h: 24, text: 'Get started' }] }] });
  const text = [...nodes(pageTree)].find((n) => n.type === 'TEXT');
  assert.equal(text.text, 'Get started');
  assert.equal(text.pad, null);
  const node = normalize({ id: '2:1', type: 'FRAME', name: 'Card', width: 300, height: 200, layoutMode: 'VERTICAL', itemSpacing: 12, children: [] });
  assert.equal(node[0].frames[0].gap, 12);
  assert.equal(node[0].frames[0].pad, null, 'get_node has no padding');
  assert.deepEqual(figMeasures(node, 'x.json').filter((it) => it.kind === 'card'), [], 'no padding, no card item');
  assert.deepEqual(figRegions(node, 'x.json'), []);
  assert.throws(() => normalize({ nothing: true }), /not an OpenPencil node tree/);
});

test('HTML-only routes load nothing new: the guide is a lazy file only', () => {
  const skill = readFileSync(join(root, 'skills/design-engine/SKILL.md'), 'utf8');
  const batches = skill.slice(skill.indexOf('\n## Load batches\n'));
  const lines = batches.split('\n').filter((l) => l.includes('library/openpencil.md'));
  assert.equal(lines.length, 1);
  assert.match(lines[0], /^- \*\*Lazy files\*\*/);
  assert.match(lines[0], /`library\/openpencil\.md` \(`mockup` not `html`/);
});
