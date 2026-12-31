// The automatic check: off unless someone wires it, quiet unless a changed line has a serious finding, never in the way.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { core, root } from './edition.mjs';
import { GATE, score } from '../evals/accuracy/score.mjs';

const hook = join(core, 'scripts/hook.mjs');
const STRIPE = '.card { border-left: 4px solid red; }';
function project(t, files) {
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-hook-test-')), temp = mkdtempSync(join(tmpdir(), 'design-engine-hook-temp-'));
  t.after(() => { rmSync(dir, { recursive: true, force: true }); rmSync(temp, { recursive: true, force: true }); });
  const write = (name, text) => { mkdirSync(dirname(join(dir, name)), { recursive: true }); writeFileSync(join(dir, name), text); };
  for (const [name, text] of Object.entries(files)) write(name, text);
  const send = (event, env = {}) => {
    const r = spawnSync(process.execPath, [hook], { cwd: dir, encoding: 'utf8', input: typeof event === 'string' ? event : JSON.stringify({ hook_event_name: 'PostToolUse', session_id: 's1', cwd: dir, tool_name: 'Edit', ...event }), env: { ...process.env, TMPDIR: temp, TEMP: temp, TMP: temp, ...env } });
    assert.equal(r.status, 0, 'never blocks'); assert.equal(r.stderr, '');
    if (!r.stdout) return null;
    const out = JSON.parse(r.stdout);
    assert.deepEqual(Object.keys(out), ['hookSpecificOutput'], 'no decision, no stop');
    assert.equal(out.hookSpecificOutput.hookEventName, 'PostToolUse');
    return out.hookSpecificOutput.additionalContext;
  };
  return { dir, temp, write, send, edit: (file, old_string, new_string, more = {}) => ({ tool_input: { file_path: join(dir, file), old_string, new_string }, ...more }) };
}

test('nothing turns the hook on: no plugin hook, no installer step, and the newest accuracy round decides the wording', () => {
  assert.equal(existsSync(join(root, 'hooks')), false);
  assert.doesNotMatch(readFileSync(join(root, '.claude-plugin/plugin.json'), 'utf8'), /hook/i);
  for (const f of ['install.sh', 'install.ps1']) assert.doesNotMatch(readFileSync(join(root, f), 'utf8'), /hook\.mjs|PostToolUse/);
  const dir = join(root, 'evals/accuracy'), rounds = readdirSync(dir).filter((f) => /^round-\d+\.json$/.test(f)).sort((a, b) => parseInt(a.slice(6)) - parseInt(b.slice(6)));
  const last = score(JSON.parse(readFileSync(join(dir, rounds.at(-1)), 'utf8')).alerts);
  assert.ok(last.percent < GATE, 'the gate is met: rewrite the "not ready" notes in hook.mjs, docs/checks.md and README.md, then this test');
  for (const f of ['skills/design-engine/scripts/hook.mjs', 'docs/checks.md']) {
    const text = readFileSync(join(root, f), 'utf8');
    assert.match(text, /not ready to turn on/i, f);
    assert.ok(text.includes(`${last.right} of ${last.n}`), `${f} gives the newest number`);
  }
});

test('only changed lines count: an old stripe is quiet, a new one is named with its line', (t) => {
  const p = project(t, { 'a.css': `.old { border-left: 4px solid blue; }\n.b { color: red; }\n${STRIPE}\n` });
  assert.equal(p.send(p.edit('a.css', '.b { color: blue; }', '.b { color: red; }')), null);
  const said = p.send(p.edit('a.css', '.card { }', STRIPE));
  assert.match(said, /^3: one-sided-accent \(hard\)/m);
  assert.doesNotMatch(said, /^1: /m);
  assert.match(said, /false alarm/);
});

test('the patch in the tool answer is used when there is one', (t) => {
  const p = project(t, { 'a.css': `${STRIPE}\n.x { color: red; }\n.y { border-left: 4px solid green; }\n` });
  const said = p.send(p.edit('a.css', 'x', 'y', { tool_response: { structuredPatch: [{ oldStart: 2, newStart: 2, lines: [' .x { color: red; }', '-.y { }', '+.y { border-left: 4px solid green; }'] }] } }));
  assert.match(said, /^3: /m); assert.doesNotMatch(said, /^1: /m);
});

test('each finding is said once per session, and five lines are the most it says', (t) => {
  const many = Array.from({ length: 9 }, (_, i) => `.c${i} { border-left: ${i + 2}px solid red; }`).join('\n');
  const p = project(t, { 'a.css': many }), event = { tool_name: 'Write', tool_input: { file_path: join(p.dir, 'a.css'), content: many } };
  const said = p.send(event);
  assert.equal(said.split('\n').length, 5);
  assert.match(said, /and 6 more/);
  assert.equal(p.send(event), null);
  assert.ok(p.send({ ...event, session_id: 's2' }), 'a new session hears it again');
  for (const f of readdirSync(p.temp)) assert.match(readFileSync(join(p.temp, f), 'utf8'), /^\["[0-9a-f]{16}"(?:,"[0-9a-f]{16}")*\]$/, 'hashes only');
  assert.deepEqual(readdirSync(p.dir), ['a.css'], 'nothing is written in the project');
});

test('clean code, soft findings, waivers and the ledger are quiet', (t) => {
  const p = project(t, {
    'a.css': `/* slop-ok: one-sided-accent — brand rule */\n${STRIPE}\n`, 'b.tsx': 'export const B = () => <h1 className="bg-clip-text">Hi</h1>\n',
    'web/DESIGN.md': '---\nsettings:\n  look: custom\n---\n## Anti-slop ledger\n**Deliberate exceptions:**\n- `one-sided-accent` — brand bar · user · 2026-12-31\n', 'web/src/c.css': `${STRIPE}\n`, 'd.css': `${STRIPE}\n`,
  });
  const all = (f) => p.send({ tool_name: 'Write', tool_input: { file_path: join(p.dir, f), content: 'x' } });
  assert.equal(all('a.css'), null); assert.equal(all('b.tsx'), null);
  assert.equal(all('web/src/c.css'), null, 'the nearest DESIGN.md counts');
  assert.ok(all('d.css'));
});

test('tests, build output, large files, other tools and files outside the project are left alone', (t) => {
  const p = project(t, { 'tests/a.css': STRIPE, 'dist/a.css': STRIPE, 'a.test.tsx': '<p>🚀</p>', 'big.css': `${STRIPE}\n${'/* x */\n'.repeat(20000)}`, 'notes.md': STRIPE, 'a.css': STRIPE });
  const all = (f, more) => p.send({ tool_name: 'Write', tool_input: { file_path: join(p.dir, f), content: 'x' }, ...more });
  for (const f of ['tests/a.css', 'dist/a.css', 'a.test.tsx', 'big.css', 'notes.md', 'gone.css']) assert.equal(all(f), null, f);
  assert.equal(all('a.css', { tool_name: 'Read' }), null);
  assert.equal(all('a.css', { hook_event_name: 'PreToolUse' }), null);
  assert.equal(all('a.css', { cwd: p.temp }), null);
  assert.equal(p.send({ tool_name: 'Write', tool_input: { file_path: join(p.dir, 'a.css'), content: 'x' } }, { DESIGN_ENGINE_HOOK: 'off' }), null);
});

test('broken input is silent', (t) => {
  const p = project(t, {});
  for (const bad of ['', 'not json', 'null', '[]', '{}', '{"hook_event_name":"PostToolUse","tool_name":"Edit"}']) assert.equal(p.send(bad), null);
});
