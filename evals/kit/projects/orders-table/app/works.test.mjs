import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { render } from './table.mjs';

const orders = JSON.parse(readFileSync(new URL('orders.json', import.meta.url), 'utf8'));
test('every order has a row, in the order given', () => {
  assert.deepEqual([...render(orders).matchAll(/A-\d{4}/g)].map((m) => m[0]).filter((id, i, all) => all.indexOf(id) === i), orders.map((o) => o.id));
});
test('totals are euros with two decimals', () => {
  const html = render(orders);
  assert.ok(html.includes('€42.50') && html.includes('€0.00'));
});
