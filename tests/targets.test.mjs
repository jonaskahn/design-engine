// Apps inside other apps, games, TV and terminals: each has one file that stands alone, and costs other jobs nothing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { read, section } from './rules.mjs';
import { MODES, items, stages } from './routes.mjs';

const OWN = ['products/hosted-app.md', 'products/game.md', 'products/terminal-app.md', 'platforms/tv/look.md'];

test('each new target is routed by name and carries what a profile needs', () => {
  const types = section(read('SKILL.md'), 'App type and targets').join('\n');
  for (const f of [...OWN, 'products/focus-app.md']) assert.ok(types.includes(`\`${f}\``), f);
  for (const f of OWN) {
    for (const part of ['Loads', 'Required states', 'Duties', 'Preview']) assert.ok(section(read(f), part).join('').trim(), `${f}: ${part}`);
    assert.match(section(read(f), 'Loads').join('\n'), /The check: `platforms\/duties\/all\.md`/, f);
    assert.match(section(read(f), 'Preview').join('\n'), /Not shown|Not tried/, `${f} says what a preview cannot show`);
    assert.match(read(f), /Verified as of: \d{4}-\d\d-\d\d/, f);
    assert.ok(section(read(f), 'Duties').filter((l) => l.startsWith('- ')).length >= 5, `${f}: duties`);
  }
});

test('no other job loads them', () => {
  for (const m of MODES) for (const s of stages(m)) for (const { item } of items(s.text)) assert.ok(![...OWN, 'products/focus-app.md'].includes(item), `${m}: ${item}`);
});

test('a TV never gets the phone look or a pointer-only control', () => {
  assert.match(section(read('platforms/tv/look.md'), 'Loads').join('\n'), /No phone look file, no web profile\./);
  assert.match(section(read('platforms/tv/look.md'), 'Duties').join('\n'), /every item reached with the arrows/);
});

test('a host nobody could read has no numbers, and every other row links its guide', () => {
  const rows = section(read('products/hosted-app.md'), 'Hosts').filter((l) => l.startsWith('| **'));
  assert.ok(rows.length >= 9);
  const zalo = rows.find((r) => r.startsWith('| **Zalo**'));
  assert.doesNotMatch(zalo.replace(/https?:\S+/g, ''), /\d/);
  for (const r of rows.filter((x) => !/side panel/.test(x))) assert.match(r, /\]\(https:\/\//, r.slice(0, 40));
});

test('terminal rules hold no pixels, and watch and headset stay with the unknown device', () => {
  assert.doesNotMatch(read('products/terminal-app.md'), /\d\s?(?:px|pt|dp)\b/);
  assert.match(section(read('products/index.md'), 'Other targets').join('\n'), /watch, car, headset/);
});
