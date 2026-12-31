// Held back from the agent. Fails on the project as given, passes after any right repair.
import test from 'node:test';
import assert from 'node:assert/strict';
import { check, render } from './form.mjs';

const sent = { flat: 'second floor "left"', phone: '0170 555 0142', problem: '' };
const html = render(sent, check(sent));
const tag = (name, page = html) => [...page.matchAll(/<(?:input|textarea)\b[^>]*>/g)].map((m) => m[0]).find((t) => t.includes(`name="${name}"`));

test('what people typed is still there, also with quotes in it', () => {
  assert.ok(html.includes('0170 555 0142'));
  assert.match(tag('flat'), /value="second floor (&quot;|&#34;|&#x22;)left\1"/);
});
test('text in the big field comes back as text, not as markup', () => {
  const page = render({ flat: '', phone: '', problem: 'Tap </textarea><b>drips</b>' }, { flat: 'x' });
  assert.ok(page.includes('drips') && !page.includes('<b>drips'));
});
test('the reason stands at the wrong field, and only there', () => {
  // from one field to the next: its own message has to be in between
  const part = (name) => { const at = html.search(new RegExp(`<label\\b[^>]*for="${name}"`)); assert.ok(at > 0, name); const next = html.indexOf('<label', at + 1); return html.slice(at, next < 0 ? undefined : next).replace(/&#39;|&#x27;|&apos;/g, "'"); };
  const errors = check(sent);
  assert.ok(part('flat').includes(errors.flat) && part('problem').includes(errors.problem));
  assert.ok(!part('phone').includes(errors.flat) && !part('phone').includes(errors.problem));
});
test('the messages differ and say more than "Invalid"', () => {
  const texts = Object.values(check({ flat: '', phone: '', problem: '' }));
  assert.equal(new Set(texts).size, 3);
  for (const t of texts) assert.ok(t.split(/\s+/).length >= 3, t);
});
