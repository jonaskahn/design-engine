import test from 'node:test';
import { core, full } from './edition.mjs';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, realpathSync, writeFileSync, existsSync, readdirSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rgba, contrast, median, largeText, excepted, scannerTables } from '../extras/scripts/probe/lib.mjs';
import { check as targets } from '../extras/scripts/probe/invariants/target.mjs';
import { check as insets } from '../extras/scripts/probe/invariants/inset.mjs';
import { check as contrasts } from '../extras/scripts/probe/invariants/contrast.mjs';
import { readDesign, readSheet, tokenBlock, check } from '../extras/scripts/sheet-check.mjs';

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

const tables = scannerTables();
for (const [platform, minimum] of Object.entries(tables.TARGET).filter(([k]) => k !== 'coarse')) {
  test(`target boundaries and expanded hit areas on ${platform}`, () => {
    // the neighbour keeps the web spacing exception out of the way
    const node = { sel: '.button', interactive: true, box: { x: 0, y: 0, w: minimum, h: minimum } };
    const neighbour = { sel: '.next', interactive: true, box: { x: 0, y: minimum, w: minimum, h: minimum } };
    const run = (overrides) => targets({ platform, nodes: [{ ...node, ...overrides }, neighbour] }, { target: tables.TARGET });
    const box = (w, h) => ({ x: 0, y: minimum - h, w, h });
    assert.deepEqual(run({}), []);
    assert.equal(run({ box: box(minimum, minimum - 1) })[0].tier, 'floor');
    assert.deepEqual(run({ box: box(10, 10), hit: { w: minimum, h: minimum } }), []);
    assert.deepEqual(run({ box: box(1, 1), disabled: true }), []);
    assert.deepEqual(run({ box: box(1, 1), inlineText: true }), []);
  });
}

test('a small web target passes with enough space around it, never under a coarse pointer or on another platform', () => {
  const at = (x) => ({ sel: `.i${x}`, interactive: true, box: { x, y: 0, w: 20, h: 20 } });
  const run = (gap, rec = {}) => targets({ platform: 'web', nodes: [at(0), at(20 + gap)], ...rec }, { target: tables.TARGET });
  assert.deepEqual(run(4), []);
  assert.equal(run(3).length, 2);
  assert.equal(run(4, { pointer: 'coarse' }).length, 2);
  assert.equal(run(4, { platform: 'windows' }).length, 2);
});

test('a native part keeps its platform padding; only content on the edge is Hard', () => {
  const node = { id: 0, sel: '.btn', role: 'button', drawsBox: true, text: 'Save', box: { x: 0, y: 0, w: 80, h: 32 }, ink: { x: 11, y: 5, w: 58, h: 21 }, padding: [5, 11, 6, 11], border: [0, 0, 0, 0] };
  const run = (platform, overrides = {}) => insets({ platform, nodes: [{ ...node, ...overrides }] }, { level: 'regular', comfort: tables.COMFORT.regular, consist: tables.CONSIST, metrics: null, platformName: platform, exceptions: [] });
  assert.deepEqual(run('windows'), []);
  assert.ok(run('web').some((f) => f.tier === 'hard'));
  assert.equal(run('windows', { padding: [5, 0, 6, 0] }).filter((f) => f.tier === 'hard').length, 2);
});

test('probe template and checks run through a linked folder, and --out moves the output', (t) => {
  const dir = temporary(t), project = join(dir, 'my app'), link = join(dir, 'link');
  mkdirSync(project);
  symlinkSync(project, link);
  const code = /```js\n([\s\S]*?)```/.exec(readFileSync(join(root, 'extras/delivery/templates/probe-spec.md'), 'utf8'))[1];
  writeFileSync(join(project, 'x.probe.mjs'), code.replaceAll('<n>', '0').replaceAll('<skill-dir>', full()).replaceAll('<screen>', 'x'));
  const out = join(dir, 'out');
  const run = node(join(link, 'x.probe.mjs'), ['--out', out], project);
  assert.notEqual(run.status, 0, 'no page here, so it never exits clean');
  assert.match(run.stdout, /Not checked on screen|could not reach/);
  assert.ok(existsSync(join(out, 'summary.json')));
  assert.ok(!existsSync(join(project, '.design-engine')));
  const linked = join(dir, 'scripts');
  symlinkSync(join(root, 'extras/scripts'), linked);
  assert.equal(node(join(linked, 'sheet-check.mjs'), [join(root, 'evals/sheet/drift.html'), '--design', join(root, 'evals/sheet/DESIGN.md')]).status, 1);
});

test('scanner: a Hard rule needs a reason in its inline waiver', (t) => {
  const dir = temporary(t);
  const page = join(dir, 'a.css');
  const hard = (comment) => { writeFileSync(page, `.q { border-left: 4px solid red; } /* ${comment} */\n`); return JSON.parse(node(join(scripts, 'slop-scan.mjs'), [page, '--json']).stdout).hard; };
  assert.equal(hard('slop-ok: one-sided'), 1);
  assert.equal(hard('slop-ok: one-sided — quoted reply, as in mail'), 0);
  // the end of an HTML comment is not a reason
  const html = join(dir, 'a.html');
  const count = (note) => { writeFileSync(html, `<style>\n<!-- slop-ok: one-sided${note} -->\n.q { border-left: 4px solid red; }\n</style>\n`); return JSON.parse(node(join(scripts, 'slop-scan.mjs'), [html, '--json']).stdout).hard; };
  assert.equal(count(''), 1);
  assert.equal(count(' -'), 1);
  assert.equal(count(' -- quoted reply'), 0);
});

test('scanner: every small control on a line counts on macOS', (t) => {
  const page = join(temporary(t), 'a.html');
  writeFileSync(page, '<button class="size-5">a</button><button class="h-4">b</button>\n<button class="h-4 w-8">c</button>\n<button class="size-5">d</button>\n');
  const run = JSON.parse(node(join(scripts, 'slop-scan.mjs'), [page, '--platform', 'macos', '--json']).stdout);
  assert.deepEqual(run.findings.filter((f) => f.id === 'small-target').map((f) => f.line), [1, 2]);
});

test('scanner: source rules follow the platform of the preview', (t) => {
  const page = join(temporary(t), 'a.css');
  writeFileSync(page, '.icon-btn { width: 20px; height: 20px; }\nbutton { padding: 5px 11px !important; }\n.btn { padding: 8px 24px; background: #ddd; font-size: 11px; }\n.prose { max-width: 84ch; }\n');
  const ids = (platform) => JSON.parse(node(join(scripts, 'slop-scan.mjs'), [page, '--platform', platform, '--json']).stdout).findings.map((f) => f.id);
  for (const id of ['small-target', 'cascade-floor', 'small-text', 'measure']) assert.ok(ids('web').includes(id), `web: ${id}`);
  assert.ok(!ids('macos').includes('small-target'));
  assert.ok(!ids('windows').some((id) => ['cascade-floor', 'tight-padding', 'small-text', 'tight-leading'].includes(id)));
  assert.ok(!ids('kde').includes('measure'));
});

test('scanner: line length and comfort follow the platform of the preview', (t) => {
  const dir = temporary(t);
  const page = join(dir, 'a.html'), measures = join(dir, 'm.json');
  writeFileSync(page, '<p>Text</p>');
  const ids = (items, ...args) => { writeFileSync(measures, JSON.stringify({ items })); return JSON.parse(node(join(scripts, 'slop-scan.mjs'), [page, '--measures', measures, '--json', ...args]).stdout).findings.map((f) => f.id); };
  const line = (chars, platform) => ({ kind: 'line', el: 'p', chars, width: 1280, platform });
  assert.deepEqual(ids([line(84, 'kde'), line(74, 'android'), line(80, 'web')]), []);
  assert.deepEqual(ids([line(86, 'kde'), line(78, 'android'), line(81, 'web')]), ['long-line', 'long-line', 'long-line']);
  const small = [{ kind: 'text', el: 'p', body: true, fontSize: 13, lineHeight: 16 }];
  assert.deepEqual(ids(small, '--platform', 'macos'), []);
  assert.deepEqual(ids(small), ['small-text', 'tight-leading']);
});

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

test('sheet tokens read a DESIGN.md with Windows line endings', (t) => {
  const design = "---\ncolors:\n  surface: '#fff'\nspacing:\n  small: 8px\n---\n", dir = temporary(t);
  const tokens = ['unix', 'windows'].map((name) => {
    writeFileSync(join(dir, name), name === 'unix' ? design : '\uFEFF' + design.replaceAll('\n', '\r\n'));
    return node(join(root, 'extras/scripts/sheet-check.mjs'), ['--print-tokens', '--design', join(dir, name)]).stdout;
  });
  assert.match(tokens[0], /--spacing-small|--space-small|8px/);
  assert.equal(tokens[1], tokens[0]);
});

test('scanner rejects invalid option values with exit 2', () => {
  for (const flag of ['--density', '--range', '--platform']) {
    const result = node(join(scripts, 'slop-scan.mjs'), [flag, 'invalid']);
    assert.equal(result.status, 2, result.stderr);
    assert.match(result.stderr, /must be one of/);
  }
});

test('scanner: scanning nothing is an error, never a clean result', (t) => {
  const dir = temporary(t);
  const scan = (...args) => node(join(scripts, 'slop-scan.mjs'), args, dir);
  writeFileSync(join(dir, 'photo.png'), '');
  for (const r of [scan('missing.html'), scan('photo.png'), scan()]) {
    assert.equal(r.status, 2, r.stdout);
    assert.match(r.stderr, /^Nothing was scanned/);
    assert.equal(r.stdout, '');
  }
  writeFileSync(join(dir, 'm.json'), '{"items":[]}');
  assert.equal(scan('--measures', 'm.json').status, 0, 'rendered measures need no source file');
  writeFileSync(join(dir, 'page.html'), '<p>Hi</p>');
  assert.equal(scan('page.html').status, 0);
  assert.equal(scan('page.html', 'missing.html').status, 2, 'one wrong path is enough');
});

test('probe CLI writes honest summaries and preserves failure exit codes', (t) => {
  const dir = temporary(t);
  for (const [fixture, status] of [['after.json', 0], ['before.json', 1]]) {
    const out = join(dir, fixture);
    const result = node(join(root, 'extras/scripts/probe/run.mjs'), ['--records', join(root, 'evals/probe', fixture), '--out', out, '--json']);
    assert.equal(result.status, status, result.stderr);
    const summary = JSON.parse(result.stdout);
    assert.equal(summary.source, 'records');
    assert.equal(summary.checkedOnScreen, false);
    assert.equal(summary.runs, 1);
    assert.match(readFileSync(join(out, 'summary.md'), 'utf8'), /Not checked on screen/);
    assert.deepEqual(JSON.parse(readFileSync(join(out, 'summary.json'), 'utf8')), summary);
  }
  assert.equal(node(join(root, 'extras/scripts/probe/run.mjs')).status, 2);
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
  assert.match(first.stdout, /✓ Successfully installed v[0-9.]+/);
  assert.equal(first.stdout.match(/Successfully installed/g).length, 1);
  const parent = join(project, '.agents/skills');
  const dest = join(parent, 'design-engine');
  const own = readFileSync(join(root, 'skills/design-engine/SKILL.md'), 'utf8'), words = readFileSync(join(root, 'extras/description.txt'), 'utf8').trimEnd();
  assert.equal(readFileSync(join(dest, 'SKILL.md'), 'utf8'), own.replace(/^description: .*$/m, () => `description: ${words}`), 'our file, with the description of the full edition');
  writeFileSync(join(dest, 'obsolete.txt'), 'old');
  mkdirSync(join(parent, 'unrelated'));
  const second = run();
  assert.equal(second.status, 0, second.stderr);
  assert.equal(existsSync(join(dest, 'obsolete.txt')), false);
  const [saved, ...others] = readdirSync(parent).filter((n) => n !== 'unrelated' && n !== 'design-engine');
  assert.deepEqual([readdirSync(join(parent, saved)), others], [['obsolete.txt'], []], 'a file we never installed is saved, not lost');
});

test('a saved probe spec finds the skill again after it moved, and says so', (t) => {
  const dir = temporary(t), home = join(dir, 'home'), project = join(dir, 'app');
  mkdirSync(project); mkdirSync(join(home, '.claude/skills'), { recursive: true });
  const code = /```js\n([\s\S]*?)```/.exec(readFileSync(join(root, 'extras/delivery/templates/probe-spec.md'), 'utf8'))[1];
  const spec = join(project, 'x.probe.mjs');
  writeFileSync(spec, code.replaceAll('<n>', '0').replaceAll('<skill-dir>', join(dir, 'gone')).replaceAll('<screen>', 'x'));
  const env = { ...process.env, HOME: home, USERPROFILE: home };
  delete env.DESIGN_ENGINE_KIT;
  const run = () => spawnSync(process.execPath, [spec, '--out', join(dir, 'out')], { encoding: 'utf8', cwd: project, env });
  const lost = run();
  assert.equal(lost.status, 3);
  assert.match(lost.stderr, /^Not checked on screen: the design-engine probe was not found/);
  symlinkSync(full(), join(home, '.claude/skills/design-engine'));
  const found = run();
  assert.match(found.stderr, /Using the probe at .*\.claude/);
  assert.match(found.stdout, /Not checked on screen|could not reach/);
});

test('the installer gives the full edition by default and core on request', (t) => {
  const project = temporary(t);
  const run = (...args) => spawnSync('bash', [join(root, 'install.sh'), '--project', '--target', project, '--agent', 'codex', '--yes', ...args], { encoding: 'utf8' });
  const skill = join(project, '.agents/skills/design-engine');
  const listed = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath || e.path, e.name).slice(dir.length + 1)).filter((n) => n !== '.install-list').sort();
  assert.equal(run().status, 0);
  assert.deepEqual(listed(skill), [...listed(full()), 'LICENSE'].sort(), 'full: core with extras/ inside');
  const verify = node(join(skill, 'extras/scripts/probe/run.mjs'), ['--records', join(skill, 'missing.json')]);
  assert.doesNotMatch(verify.stderr, /Cannot find module/, 'extras find the core scanner once installed');
  assert.equal(run('--edition', 'core').status, 0);
  assert.deepEqual(listed(skill), [...listed(core), 'LICENSE'].sort(), 'core replaces full, with no extras left behind');
  assert.equal(run('--edition', 'lite').status, 1);
  assert.deepEqual(listed(skill), [...listed(core), 'LICENSE'].sort(), 'an unknown edition changes nothing');
});

test('every piped install command in the README reaches the installer with its options', () => {
  const readme = readFileSync(join(root, 'README.md'), 'utf8'), script = readFileSync(join(root, 'install.sh'), 'utf8');
  const piped = [...readme.matchAll(/^curl [^|\n]*install\.sh \| (bash.*)$/gm)].map((m) => m[1]);
  assert.ok(piped.includes('bash -s -- --edition core'), piped.join(' · '));
  for (const command of piped) {
    // --help stops before anything is installed, after every option was read
    const [bash, ...args] = command.split(' ');
    const r = spawnSync(bash, args.length ? [...args, '--help'] : ['-s', '--', '--help'], { input: script, encoding: 'utf8' });
    assert.equal(r.status, 0, `${command}: ${r.stderr}`);
  }
  assert.match(readme, /^& \(\[scriptblock\]::Create\(\(irm \S+install\.ps1\)\)\) -Edition core$/m);
  assert.doesNotMatch(readme, /\| (?:bash|iex) -{1,2}[Ee]dition/);
});

test('both installers know the same editions', () => {
  const sh = readFileSync(join(root, 'install.sh'), 'utf8'), ps = readFileSync(join(root, 'install.ps1'), 'utf8');
  assert.match(sh, /^edition=full$/m);
  assert.match(ps, /\[ValidateSet\('full', 'core'\)\] \[string\] \$Edition = 'full'/);
  for (const text of [sh, ps]) {
    assert.match(text, /full: core and extras \(default\); core: the core skill only/);
    assert.match(text, /'Full: core and extras'/);
  }
});

test('installer writes no command file, removes the one an earlier version wrote, and keeps a user\'s own', (t) => {
  const dir = temporary(t);
  const env = { ...process.env, HOME: dir, XDG_CONFIG_HOME: join(dir, 'config') };
  const run = (...args) => spawnSync('bash', [join(root, 'install.sh'), '--project', '--target', dir, '--yes', ...args], { encoding: 'utf8', env });
  const claude = join(dir, '.claude/commands'), shared = join(dir, '.agents/commands');
  mkdirSync(claude, { recursive: true }); mkdirSync(shared, { recursive: true });
  const wrapper = '---\nname: design-engine\ndescription: x\n---\n\nLoad `/old/.claude/skills/design-engine/SKILL.md`.\n';
  writeFileSync(join(claude, 'design-engine.md'), wrapper);
  writeFileSync(join(claude, 'mine.md'), 'mine\n');
  writeFileSync(join(shared, 'design-engine.md'), 'my own /design-engine\n');
  const first = run('--agent', 'claude-code,codex,cursor');
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /✓ Successfully installed v[0-9.]+/);
  assert.equal(first.stdout.match(/Successfully installed/g).length, 1);
  assert.match(first.stdout, /Removed the old command file/);
  assert.match(first.stdout, /Kept your own command/);
  assert.deepEqual(readdirSync(claude), ['mine.md'], 'only our file went, and no stage is left behind');
  assert.deepEqual(readdirSync(shared), ['design-engine.md']);
  assert.equal(readFileSync(join(shared, 'design-engine.md'), 'utf8'), 'my own /design-engine\n');
  const fresh = temporary(t);
  assert.equal(run('--target', fresh, '--agent', 'claude-code').status, 0);
  assert.equal(existsSync(join(fresh, '.claude/commands')), false, 'a new install makes no commands folder');
});

test('a failed install gives the old command file back', (t) => {
  const dir = temporary(t), bin = join(dir, 'bin'), project = join(dir, 'app');
  const commands = join(project, '.claude/commands'), old = join(project, '.agents/skills/design-engine');
  for (const d of [bin, commands, old]) mkdirSync(d, { recursive: true });
  const wrapper = '---\nname: design-engine\n---\nLoad `/old/skills/design-engine/SKILL.md`.\n';
  writeFileSync(join(commands, 'design-engine.md'), wrapper);
  writeFileSync(join(old, 'SKILL.md'), 'old\n');
  // The last move, the second skill's new copy, fails.
  const mv = spawnSync('bash', ['-c', 'command -v mv'], { encoding: 'utf8' }).stdout.trim();
  writeFileSync(join(bin, 'mv'), `#!/bin/sh\ncase "$*" in *stage*/skill*.agents/skills/design-engine) exit 1;; esac\nexec ${mv} "$@"\n`, { mode: 0o755 });
  const r = spawnSync('bash', [join(root, 'install.sh'), '--project', '--target', project, '--agent', 'claude-code,codex', '--yes'], {
    encoding: 'utf8', env: { ...process.env, HOME: dir, XDG_CONFIG_HOME: join(dir, 'config'), PATH: `${bin}:${process.env.PATH}` },
  });
  assert.notEqual(r.status, 0);
  assert.equal(readFileSync(join(commands, 'design-engine.md'), 'utf8'), wrapper);
  assert.equal(readFileSync(join(old, 'SKILL.md'), 'utf8'), 'old\n');
  assert.deepEqual(readdirSync(commands), ['design-engine.md']);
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

test('no script downloads or sends anything, and SECURITY.md names every program a script starts', () => {
  const said = readFileSync(join(root, 'SECURITY.md'), 'utf8');
  const files = ['skills/design-engine/scripts', 'extras/scripts'].flatMap((d) => readdirSync(join(root, d), { recursive: true }).filter((f) => f.endsWith('.mjs')).map((f) => join(root, d, String(f))));
  assert.ok(files.length > 8);
  for (const f of files) {
    const code = readFileSync(f, 'utf8').split('\n').filter((l) => !/^\s*(?:\/\/|\*)/.test(l)).join('\n');
    assert.doesNotMatch(code, /from ['"](?:node:)?(?:https?|net|dgram|tls|dns)['"]|import\(['"](?:node:)?(?:https?|net|tls)['"]|\bcurl\b|\bwget\b|sendBeacon|new WebSocket/, f);
    assert.doesNotMatch(code, /(?<![\w.'"\-|])fetch\(\s*['"`]https?:/, f);
    for (const [, program] of code.matchAll(/\b(?:spawnSync|execFileSync|spawn|execFile)\(\s*['"](\w+)['"]/g)) assert.ok(said.includes(`\`${program}`), `${f} starts ${program}`);
  }
});
