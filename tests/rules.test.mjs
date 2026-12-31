// A key rule cannot be deleted, turned around or given another number without a second, deliberate edit.
// These tests look at IDs, numbers and the words that turn a meaning, never at whole sentences (tests/rules.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, relative, sep } from 'node:path';
import { core, full } from './edition.mjs';
import { current, read, recorded, section, signature } from './rules.mjs';

const skill = full();
const files = readdirSync(skill, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && e.name.endsWith('.md'))
  .map((e) => relative(skill, join(e.parentPath || e.path, e.name)).split(sep).join('/'));
const scanner = (flag) => execFileSync(process.execPath, [join(core, 'scripts/slop-scan.mjs'), flag], { encoding: 'utf8' });

test('the key rules still say what tests/rules.json records', () => {
  const now = current(), then = recorded(), changed = [];
  for (const key of new Set([...Object.keys(then), ...Object.keys(now)])) {
    const a = [then[key] ?? []].flat(), b = [now[key] ?? []].flat();
    for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) { changed.push(`${key}, rule ${i + 1}: was "${a[i] ?? 'missing'}", is "${b[i] ?? 'missing'}"`); break; }
  }
  assert.deepEqual(changed, [], 'meant to change it? run: node tests/rules.mjs --write, and read the diff');
});

test('a signature sees numbers, IDs and turned meanings, not wording', () => {
  assert.equal(signature('- Text needs 4.5:1, never less (`UX-F1`).'), signature('- Copy: 4.5:1 and never under it, see `UX-F1`'));
  assert.notEqual(signature('silence is no'), signature('silence is yes'));
  assert.notEqual(signature('Any miss fails.'), signature('Any miss passes.'));
});

test('precedence keeps its order', () => {
  const names = section(read('rules/base.md'), 'Precedence').map((l) => /^\d+\. ([\w ]+?)(?:[:.,]| \()/.exec(l)?.[1]).filter(Boolean);
  assert.deepEqual(names, ['Floors', 'Hard rules', 'Explicit user instruction', 'Locked design', 'Platform profile', 'Market', 'Chosen reference', 'Catalog default']);
});

const defined = [...read('rules/usability.md').matchAll(/^\| (UX-[FHS]\d+) \|/gm)].map((m) => m[1]);
test('every UX rule is defined once, and every cited one exists', () => {
  assert.deepEqual(defined.filter((id, i) => defined.indexOf(id) !== i), [], 'defined twice');
  const lost = files.flatMap((f) => [...read(f).matchAll(/\bUX-[FHS]\d+\b/g)].filter((m) => !defined.includes(m[0])).map((m) => `${f}: ${m[0]}`));
  assert.deepEqual([...new Set(lost)], []);
  for (const m of scanner('--rules').matchAll(/\bUX-[FHS]\d+\b/g)) assert.ok(defined.includes(m[0]), `the scanner names ${m[0]}`);
});

test('scanner ids in the UX rules exist, with the tier the rule has', () => {
  const tier = Object.fromEntries(scanner('--rules').split('\n').map((l) => /^(\w+)\s+([\w-]+)\s/.exec(l)).filter(Boolean).map((m) => [m[2], m[1]]));
  const wrong = [];
  for (const line of read('rules/usability.md').split('\n')) {
    const id = /^\| (UX-([FHS])\d+) \|/.exec(line);
    if (!id) continue;
    for (const [, soft, name] of line.split('|').slice(3).join('|').matchAll(/(◐ )?`([a-z]+(?:-[a-z]+)+)`/g)) {
      const want = soft ? 'cal' : { F: 'floor', H: 'hard', S: 'soft' }[id[2]];
      if (tier[name] !== want) wrong.push(`${id[1]} ${name}: ${tier[name] ?? 'not in the scanner'}, expected ${want}`);
    }
  }
  assert.deepEqual(wrong, []);
});

// `element/forms.md` for `elements/forms.md` would send the agent to a file that is not there.
test('every path written in a skill file points to a real file', () => {
  const PROJECT = /^(?:docs|design|previews|screens|components|foundations|app|src|repo|\.design-engine|\.claude|~|\.\.?)\/|<[^>]*>/;
  const lost = [];
  for (const f of files) for (const m of read(f).matchAll(/`([\w.<>~-]+(?:\/[\w.<>-]+)+\.(?:md|mjs|json))\b[^`]*`/g)) {
    if (!PROJECT.test(m[1]) && !existsSync(join(skill, m[1]))) lost.push(`${f}: ${m[1]}`);
  }
  assert.deepEqual([...new Set(lost)], []);
});

test('target sizes agree in the UX rule, the duties, the tokens and the scanner', () => {
  const TARGET = JSON.parse(/^TARGET\s+(\{.*\})$/m.exec(scanner('--tables'))[1]);
  const rule = read('rules/usability.md').split('\n').find((l) => l.startsWith('| UX-F1 '));
  const row = (type) => read(`platforms/duties/${type}.md`).split('\n').find((l) => l.startsWith('| target ')).split('|').map((c) => c.trim());
  const [, , ios, android] = row('mobile'), [, , macos, windows, gnome, kde] = row('desktop');
  const token = (os) => JSON.parse(read(`extras/platforms/${os}/tokens.json`)).target.min.$value;
  const has = (text, n, where) => assert.match(text, new RegExp(`(?<![\\d.])${n} × ${n}(?!\\d)`), `${where}: ${n} × ${n}`);
  has(rule, TARGET.web, 'web in UX-F1'); has(rule, TARGET.coarse, 'coarse in UX-F1');
  has(/iOS, iPadOS touch:[^.]*/.exec(rule)[0], TARGET.ios, 'iOS in UX-F1'); has(/Android:[^.]*/.exec(rule)[0], TARGET.android, 'Android in UX-F1');
  has(ios, TARGET.ios, 'iOS duties'); has(android, TARGET.android, 'Android duties');
  has(macos.split('default,')[1], TARGET.macos, 'macOS duties');
  for (const [os, cell] of Object.entries({ windows, gnome, kde })) has(cell, TARGET[os], `${os} duties`);
  assert.equal(token('ios'), TARGET.ios); assert.equal(token('android'), TARGET.android);
});

test('a token file holds only what something reads: all of it for the probe, else one group for previews', () => {
  const group = { gnome: 'color', kde: 'color', macos: 'tracking', windows: 'color' };
  for (const [os, one] of Object.entries(group)) {
    const tokens = JSON.parse(read(`extras/platforms/${os}/tokens.json`));
    assert.deepEqual(Object.keys(tokens).filter((k) => !k.startsWith('$')), [one], os);
    assert.equal(tokens.$extensions['design-engine'].probe, false, os);
  }
  for (const os of ['ios', 'android']) assert.equal(JSON.parse(read(`extras/platforms/${os}/tokens.json`)).$extensions['design-engine'].probe, true, os);
});
