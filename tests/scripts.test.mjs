import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, realpathSync, writeFileSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rgba, contrast, median, largeText, excepted } from '../skills/design-engine/scripts/probe/lib.mjs';
import { check as targets } from '../skills/design-engine/scripts/probe/invariants/target.mjs';
import { check as contrasts } from '../skills/design-engine/scripts/probe/invariants/contrast.mjs';
import { readDesign, readSheet, tokenBlock, check } from '../skills/design-engine/scripts/sheet-check.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scripts = join(root, 'skills/design-engine/scripts');
function temporary(t) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
function node(script, args = [], cwd = root) {
  return spawnSync(process.execPath, [script, ...args], { cwd, encoding: 'utf8' });
}

test('colors parse alpha and compute WCAG contrast', () => {
  assert.deepEqual(rgba('#abc'), [170, 187, 204, 1]);
  assert.deepEqual(rgba('rgba(10, 20, 30, 0.5)'), [10, 20, 30, 0.5]);
  assert.equal(rgba('not-a-color'), null);
  assert.equal(contrast('#000', '#fff'), 21);
  assert.equal(contrast('#fff', '#fff'), 1);
  assert.ok(contrast('rgba(0,0,0,0.5)', '#fff') < 4.5);
});

test('median handles empty, odd and even inputs without mutation', () => {
  const values = [9, 1, 3, 5];
  assert.equal(median(values), 4);
  assert.deepEqual(values, [9, 1, 3, 5]);
  assert.equal(median([9, 1, 3]), 3);
  assert.equal(median([]), null);
});

test('large text thresholds include weight and exact boundaries', () => {
  assert.equal(largeText({ size: 24, weight: 400 }), true);
  assert.equal(largeText({ size: 18.66, weight: 700 }), true);
  assert.equal(largeText({ size: 18.65, weight: 700 }), false);
  assert.equal(largeText({ size: 20, weight: 600 }), false);
  assert.equal(largeText(null), false);
});

test('hard exceptions require a reason and an authorized source', () => {
  const entry = { check: 'inset', sel: '.button', reason: 'Approved layout', source: 'brief' };
  const ctx = { exceptions: [entry] };
  assert.ok(excepted(ctx, 'inset', { sel: '.button' }));
  assert.equal(excepted(ctx, 'inset', { sel: '.button' }, { hard: true }), undefined);
  entry.source = 'user';
  assert.ok(excepted(ctx, 'inset', { sel: '.button' }, { hard: true }));
  entry.reason = '';
  assert.equal(excepted(ctx, 'inset', { sel: '.button' }), undefined);
});

for (const [platform, minimum] of Object.entries({ web: 24, ios: 44, android: 48 })) {
  test(`target boundaries and expanded hit areas on ${platform}`, () => {
    const node = { sel: '.button', interactive: true, box: { w: minimum, h: minimum } };
    const ctx = { target: { web: 24, ios: 44, android: 48 } };
    const run = (overrides) => targets({ platform, nodes: [{ ...node, ...overrides }] }, ctx);
    assert.deepEqual(run({}), []);
    assert.equal(run({ box: { w: minimum, h: minimum - 1 } })[0].tier, 'floor');
    assert.deepEqual(run({ box: { w: 10, h: 10 }, hit: { w: minimum, h: minimum } }), []);
    assert.deepEqual(run({ box: { w: 1, h: 1 }, disabled: true }), []);
    assert.deepEqual(run({ box: { w: 1, h: 1 }, inlineText: true }), []);
  });
}

test('contrast floors cannot be waived; disabled controls are exempt', () => {
  const node = { sel: '.label', text: 'Hello', color: '#aaa', bg: '#fff', behind: '#fff', font: { size: 16, weight: 400 } };
  const ctx = { exceptions: [{ check: 'contrast', sel: '.label', reason: 'Requested', source: 'user' }] };
  assert.equal(contrasts({ nodes: [node] }, ctx)[0].tier, 'floor');
  assert.deepEqual(contrasts({ nodes: [{ ...node, disabled: true }] }, ctx), []);
  assert.deepEqual(contrasts({ nodes: [{ ...node, color: '#000' }] }, ctx), []);
});

test('generated sheet tokens round-trip light/dark and typography', () => {
  const design = readDesign(`---\nsettings:\n  status: locked\ncolors:\n  surface: '#fff'\n  surface-dark: '#000'\ntypography:\n  body:\n    fontFamily: Arial\n    fontSize: 16px\nspacing:\n  small: 8px\n---\n`);
  const html = `<p>Generated from DESIGN.md locked</p><style>${tokenBlock(design)}</style>`;
  const sheet = readSheet(html);
  assert.deepEqual(sheet.vars.get('--color-surface'), { light: '#fff', dark: '#000' });
  assert.deepEqual(check({ catalog: [], design, sheet }).counts, { hard: 0, soft: 0 });
  const drift = readSheet(html.replace('16px', '14px'));
  assert.ok(check({ catalog: [], design, sheet: drift }).findings.some((f) => f.id === 'sheet-token-drift'));
});

test('scanner rejects invalid option values with exit 2', () => {
  for (const flag of ['--density', '--range', '--platform']) {
    const result = node(join(scripts, 'slop-scan.mjs'), [flag, 'invalid']);
    assert.equal(result.status, 2, result.stderr);
    assert.match(result.stderr, /must be one of/);
  }
});

test('probe CLI writes honest summaries and preserves failure exit codes', (t) => {
  const dir = temporary(t);
  for (const [fixture, status] of [['after.json', 0], ['before.json', 1]]) {
    const out = join(dir, fixture);
    const result = node(join(scripts, 'probe/run.mjs'), ['--records', join(root, 'evals/probe', fixture), '--out', out, '--json']);
    assert.equal(result.status, status, result.stderr);
    const summary = JSON.parse(result.stdout);
    assert.equal(summary.source, 'records');
    assert.equal(summary.checkedOnScreen, false);
    assert.equal(summary.runs, 1);
    assert.match(readFileSync(join(out, 'summary.md'), 'utf8'), /Not checked on screen/);
    assert.deepEqual(JSON.parse(readFileSync(join(out, 'summary.json'), 'utf8')), summary);
  }
  assert.equal(node(join(scripts, 'probe/run.mjs')).status, 2);
});

test('installer installs, updates and deduplicates project destinations', (t) => {
  const dir = temporary(t);
  const project = join(dir, 'project with spaces');
  mkdirSync(project);
  const run = () => spawnSync('bash', [join(root, 'install.sh'), '--project', '--target', project, '--agent', 'codex,cursor', '--yes'], {
    encoding: 'utf8', env: { ...process.env, HOME: dir, XDG_CONFIG_HOME: join(dir, 'config') },
  });
  const first = run();
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /1 location\(s\)/);
  const parent = join(project, '.agents/skills');
  const dest = join(parent, 'design-engine');
  assert.equal(readFileSync(join(dest, 'SKILL.md'), 'utf8'), readFileSync(join(root, 'skills/design-engine/SKILL.md'), 'utf8'));
  writeFileSync(join(dest, 'obsolete.txt'), 'old');
  mkdirSync(join(parent, 'unrelated'));
  const second = run();
  assert.equal(second.status, 0, second.stderr);
  assert.equal(existsSync(join(dest, 'obsolete.txt')), false);
  assert.deepEqual(readdirSync(parent).sort(), ['design-engine', 'unrelated']);
});

test('installer names the /design-engine command only for Claude Code', (t) => {
  const dir = temporary(t);
  const run = (agent) => spawnSync('bash', [join(root, 'install.sh'), '--project', '--target', dir, '--agent', agent, '--yes'], {
    encoding: 'utf8', env: { ...process.env, HOME: dir, XDG_CONFIG_HOME: join(dir, 'config') },
  });
  const claude = run('claude-code');
  assert.equal(claude.status, 0, claude.stderr);
  assert.match(claude.stdout, /type \/design-engine and your request/);
  assert.ok(existsSync(join(dir, '.claude/skills/design-engine/SKILL.md')));
  const codex = run('codex');
  assert.equal(codex.status, 0, codex.stderr);
  assert.doesNotMatch(codex.stdout, /Claude Code: type/);
});

test('installer writes the command wrapper beside each skill, rewritten, and keeps a user\'s own', (t) => {
  const dir = temporary(t);
  const env = { ...process.env, HOME: dir, XDG_CONFIG_HOME: join(dir, 'config') };
  const run = (agent) => spawnSync('bash', [join(root, 'install.sh'), '--project', '--target', dir, '--agent', agent, '--yes'], { encoding: 'utf8', env });
  const first = run('claude-code,codex,cursor');
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /Installed 1 skill in 2 location\(s\)/);
  const claude = join(dir, '.claude/commands/design-engine.md');
  const skill = join(realpathSync(dir), '.claude/skills/design-engine/SKILL.md');
  const wrapper = readFileSync(claude, 'utf8');
  assert.ok(wrapper.includes(`\`${skill}\``), 'points at the installed skill');
  assert.doesNotMatch(wrapper, /CLAUDE_PLUGIN_ROOT/);
  assert.ok(existsSync(join(dir, '.agents/commands/design-engine.md')), 'codex and cursor share one wrapper');
  writeFileSync(claude, 'my own /design-engine\n');
  const again = run('claude-code');
  assert.equal(again.status, 0, again.stderr);
  assert.match(again.stdout, /Kept your own command/);
  assert.equal(readFileSync(claude, 'utf8'), 'my own /design-engine\n');
  assert.deepEqual(readdirSync(join(dir, '.claude/commands')), ['design-engine.md'], 'no stage left behind');
});

test('installer still installs from a checkout without commands/', (t) => {
  const dir = temporary(t);
  const checkout = join(dir, 'checkout');
  mkdirSync(join(checkout, 'skills'), { recursive: true });
  cpSync(join(root, 'skills/design-engine'), join(checkout, 'skills/design-engine'), { recursive: true });
  cpSync(join(root, 'install.sh'), join(checkout, 'install.sh'));
  const project = join(dir, 'project');
  mkdirSync(project);
  const r = spawnSync('bash', [join(checkout, 'install.sh'), '--project', '--target', project, '--agent', 'claude-code', '--yes'], {
    encoding: 'utf8', env: { ...process.env, HOME: dir, XDG_CONFIG_HOME: join(dir, 'config') },
  });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /No commands\/ in the source/);
  assert.ok(existsSync(join(project, '.claude/skills/design-engine/SKILL.md')));
  assert.equal(existsSync(join(project, '.claude/commands')), false);
});

test('installer rejects bad input before touching destinations', (t) => {
  const dir = temporary(t);
  for (const args of [['--agent', 'unknown'], ['--global', '--project'], ['--tag', '../bad'], ['--branch', 'main', '--latest'], ['--target']]) {
    const result = spawnSync('bash', [join(root, 'install.sh'), ...args, '--yes'], {
      encoding: 'utf8', env: { ...process.env, HOME: dir, XDG_CONFIG_HOME: join(dir, 'config') },
    });
    assert.notEqual(result.status, 0);
    assert.deepEqual(readdirSync(dir), []);
  }
});
