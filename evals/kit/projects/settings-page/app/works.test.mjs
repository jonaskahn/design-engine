import test from 'node:test';
import assert from 'node:assert/strict';
import { load, render } from './settings.mjs';

const empty = { getItem: () => null, setItem() {} };
test('a new user gets the standard settings', () => {
  const { language, sounds, backup, size } = load(empty);
  assert.deepEqual({ language, sounds, backup, size }, { language: 'en', sounds: true, backup: true, size: 'medium' });
});
test('the page has every setting and one save button', () => {
  const html = render(load(empty));
  for (const name of ['language', 'size', 'sounds', 'backup']) assert.match(html, new RegExp(`\\bname="${name}"`));
  assert.equal(html.match(/type="submit"/g).length, 1);
});
