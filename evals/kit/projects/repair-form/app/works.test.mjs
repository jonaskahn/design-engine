import test from 'node:test';
import assert from 'node:assert/strict';
import { FIELDS, check, render } from './form.mjs';

test('a complete report has no errors', () => {
  assert.deepEqual(check({ flat: '12B', phone: '0170 555 0142', problem: 'The tap drips.' }), {});
});
test('a wrong report names the wrong fields', () => {
  assert.deepEqual(Object.keys(check({ flat: '', phone: '12', problem: ' ' })), ['flat', 'phone', 'problem']);
});
test('the form still sends every field to the same place', () => {
  const html = render();
  assert.match(html, /<form[^>]*method="post"[^>]*action="\/repairs"/);
  for (const { name, label } of FIELDS) {
    assert.match(html, new RegExp(`\\bname="${name}"`));
    assert.ok(html.includes(label));
  }
});
