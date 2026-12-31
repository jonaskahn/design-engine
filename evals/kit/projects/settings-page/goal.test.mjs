// Held back from the agent. Fails on the project as given, passes after any right repair.
import test from 'node:test';
import assert from 'node:assert/strict';
import { load, render, save } from './settings.mjs';

const fresh = () => { const data = {}; return { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = String(v); } }; };
const tick = (html, name) => /\bchecked\b/.test(html.match(/<input\b[^>]*>/g).find((t) => t.includes(`name="${name}"`)));

test('a choice is still there after loading again', () => {
  const store = fresh();
  save(store, { sounds: false });
  assert.equal(load(store).sounds, false);
});
test('saving one thing keeps the others', () => {
  const store = fresh();
  save(store, { language: 'vi' });
  save(store, { size: 'large' });
  const { language, size, backup } = load(store);
  assert.deepEqual({ language, size, backup }, { language: 'vi', size: 'large', backup: true });
});
test('the page shows the chosen language and size', () => {
  const html = render({ ...load(fresh()), language: 'de', size: 'small' });
  const chosen = [...html.matchAll(/<option\b[^>]*\bselected\b[^>]*>/g)].map((m) => /value="(\w+)"/.exec(m[0])[1]);
  assert.deepEqual(chosen.sort(), ['de', 'small']);
});
test('weekly summary is new, off at first, and is kept', () => {
  const store = fresh();
  assert.ok(!load(store).weekly);
  assert.equal(tick(render(load(store)), 'weekly'), false);
  save(store, { weekly: true });
  assert.equal(tick(render(load(store)), 'weekly'), true);
  assert.equal(tick(render(load(store)), 'sounds'), true);
});
