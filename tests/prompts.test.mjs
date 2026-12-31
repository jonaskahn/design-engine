// The fixed questions of the paid tests (evals/README.md → 1i, 1j). Nothing here starts a model.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const text = (file) => readFileSync(join(root, file), 'utf8'), json = (file) => JSON.parse(text(file));
const plain = (s) => s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const readme = text('evals/README.md');

test('start test: 30 prompts that start the skill, 20 that do not, no double', () => {
  const { fixed, prompts } = json('evals/trigger/prompts.json');
  assert.equal(fixed, '2026-12-31');
  const yes = prompts.filter((p) => p.start === true), no = prompts.filter((p) => p.start === false);
  assert.deepEqual([yes.length, no.length, prompts.length], [30, 20, 50]);
  assert.equal(new Set(prompts.map((p) => p.id)).size, 50, 'an ID twice');
  assert.equal(new Set(prompts.map((p) => plain(p.prompt))).size, 50, 'a prompt twice');
  // the same question in new words is a double too
  const words = prompts.map((p) => new Set(plain(p.prompt).split(' ')));
  for (let a = 0; a < 50; a++) for (let b = a + 1; b < 50; b++) {
    const both = [...words[a]].filter((w) => words[b].has(w)).length;
    assert.ok(both / (words[a].size + words[b].size - both) < 0.5, `${prompts[a].id} and ${prompts[b].id} are nearly the same`);
  }
  for (const p of prompts) {
    assert.ok(p.prompt.length > 15 && p.why && /^[a-z]{2}$/.test(p.lang), p.id);
    assert.doesNotMatch(p.prompt, /design[- ]engine|\bskill\b/i, `${p.id} names the skill, so it would start for that reason`);
  }
  for (const [name, group] of [['start', yes], ['no start', no]]) assert.ok(new Set(group.map((p) => p.lang)).size >= 6, `${name}: several languages`);
  for (const near of ['backend', 'spec', 'slides']) assert.ok(no.some((p) => p.why.startsWith(near)), `no near miss for ${near}`);
});

test('baseline: ten prompts, word for word from the prompt set, and one rule for better, same and worse', () => {
  const { fixed, add, asked, briefs, verdict } = json('evals/briefs/baseline.json');
  assert.equal(fixed, '2026-12-31');
  assert.deepEqual(briefs.map((b) => b.case), [2, 3, 6, 9, 10, 11, 13, 16, 20, 32]);
  const set = readme.slice(readme.indexOf('## 2. Prompt set'));
  for (const b of briefs) {
    const row = set.split('\n').find((l) => l.startsWith(`| ${b.case} |`));
    assert.ok(row.includes(`"${b.prompt}"`), `case ${b.case} is not the text in evals/README.md`);
  }
  assert.ok(briefs.every((b) => b.target) && asked === '<prompt> Platform: <target>. <add>', 'the prompt alone does not say iPhone or Windows');
  assert.doesNotMatch(add, /design[- ]engine|\bskill\b/i, 'every version gets the same words');
  assert.deepEqual(verdict, { chance: 0.05, share: 0.6, decided: 0.5, votes: 3 });
  // The guide and the file say the same, and the guide says it with the date
  const rule = readme.slice(readme.indexOf('## 1j.'), readme.indexOf('## 2. Prompt set'));
  for (const part of ['Fixed on 2026-12-31', '**Better:**', '**Worse:**', '**Same:**', '60%', '5%', 'half of the briefs', 'three votes']) assert.ok(rule.includes(part), `1j does not say: ${part}`);
});

test('the promise for better-looking apps names known briefs, what must not get worse, and no proof yet', () => {
  const looks = json('evals/briefs/looks.json'), known = json('evals/briefs/baseline.json').briefs.map((b) => b.id);
  assert.deepEqual([...looks.briefs].sort(), [...known].sort());
  assert.match(looks.compare.old, /^v\d+\.\d+\.\d+$/);
  assert.ok(looks.not_worse.length >= 4 && looks.never_proof.length >= 2);
  if (looks.state.startsWith('not run')) for (const f of ['README.md', 'CHANGELOG.md']) assert.doesNotMatch(text(f), /proven better|proved better|looks? better than (?:before|5\.)/i, `${f} claims what nobody measured`);
});

test('the sealed briefs are only asked for, never here', () => {
  assert.deepEqual(readdirSync(join(root, 'evals/briefs')).sort(), ['baseline.json', 'looks.json', 'sealed.md']);
  assert.match(text('evals/briefs/sealed.md'), /Don't send us the briefs/);
});
