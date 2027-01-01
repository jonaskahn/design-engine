// Every kind of app has a way in: the map names every kind and flow, an unknown device has its card, and the plugin
// finds the extra platforms without the heavy checks.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { core, root } from './edition.mjs';
import { read, section } from './rules.mjs';

const map = () => read('products/index.md');
const headings = (file) => read(file).split('\n').filter((l) => l.startsWith('## ')).map((l) => l.slice(3));

test('the map names every kind there is, 42 in all, and each kind has its four lines', () => {
  const total = [];
  for (const type of ['web', 'mobile', 'desktop']) {
    const file = `products/kinds/${type}.md`, row = map().split('\n').find((l) => l.startsWith(`| \`${file}\``));
    const names = row.split('|')[2].trim().split(' · '), list = headings(file);
    assert.deepEqual(names, list, file);
    for (const name of list) {
      const text = section(read(file), name).join('\n');
      for (const part of ['Ask', 'Look up', 'Watch for', 'Borrow']) assert.match(text, new RegExp(`^- \\*\\*${part}:\\*\\* `, 'm'), `${name}: ${part}`);
    }
    total.push(...list);
  }
  assert.equal(total.length, 42);
});

test('the map names every flow, and each flow keeps its states', () => {
  const list = headings('products/flows.md');
  const rows = section(map(), 'Flow').filter((l) => l.startsWith('| ')).slice(1).map((l) => l.split('|')[1].trim());
  assert.deepEqual(rows, list);
  for (const name of list) assert.ok(section(read('products/flows.md'), name).some((l) => /^### (?:Required states|Empty states)$/.test(l)), name);
});

test('no kind of device is refused, and none gets an invented number', () => {
  assert.doesNotMatch(read('SKILL.md'), /not supported/i);
  const card = read('products/unknown-device.md');
  assert.match(card, /never guess a number/);
  assert.equal(card.split('\n').filter((l) => /^\d\. \*\*/.test(l)).length, 6);
  assert.match(card, /Every number has a source/);
  assert.deepEqual(card.match(/\b\d+(?:\.\d+)?\s?(?:px|pt|dp|mm|cm|sp|%|ms)\b/g), null, 'the card itself gives no sizes');
});

test('in the plugin, extras add platforms, email and references, never the heavy checks', () => {
  const at = resolve(core, '../../extras');
  assert.equal(at, join(root, 'extras'), 'the plugin keeps extras two folders above SKILL.md');
  assert.match(read('SKILL.md'), /Found two folders up instead, as the plugin has it: only its → Plugin section applies/);
  const text = section(read('extras/index.md'), 'Plugin').join('\n'), files = [...text.matchAll(/`(extras\/[^`]+)`/g)].map((m) => m[1]).filter((f) => f !== 'extras/');
  for (const f of ['extras/products/email.md', 'extras/platforms/<os>/look.md', 'extras/references/index.md']) assert.ok(files.includes(f), f);
  for (const f of files) {
    if (!f.includes('<')) assert.ok(existsSync(join(root, f)), f);
    assert.doesNotMatch(f, /^extras\/(?:checks\/(?!gate-limits)|scripts\/|delivery\/|intake\/|markets\/)/, `${f} is a heavy part`);
  }
  assert.match(text, /^Off in the plugin: the gate and its reviewers, the probe/m);
});

test('a stress test has rows for every app, web, phone and desktop, each with its rule', () => {
  for (const name of ['Every app', 'What people make, and what listens', 'Web', 'Phone', 'Desktop']) {
    const rows = section(read('checks/stress.md'), name).filter((l) => /^\| /.test(l)).slice(1);
    assert.ok(rows.length >= 6, `${name}: ${rows.length} rows`);
    for (const r of rows) assert.match(r.split('|')[4], /UX-|rules\/|platforms\/|TEXT\.|✓ /, r);
  }
});

test('what is not known says so, and says what may still rest on it', () => {
  const rows = section(read('elements/components.md'), 'Honest data').filter((l) => l.startsWith('| ')).slice(1).map((l) => l.split('|').map((c) => c.trim()));
  assert.deepEqual(rows.map((r) => r[1]), ['zero, counted', 'too small to show', 'nobody has it', 'it does not apply', 'not loaded yet', 'sent, not confirmed', 'known, maybe old', 'not measured']);
  for (const r of rows) assert.ok(r[2] && r[3], `${r[1]}: what it looks like, and what rests on it`);
  assert.match(rows[2][2], /never 0/);
  assert.match(rows[4][3], /the action waits/);
  assert.match(rows[5][3], /no second try/);
  assert.match(rows[6][3], /money, health and safety ask for a fresh value first/);
});
