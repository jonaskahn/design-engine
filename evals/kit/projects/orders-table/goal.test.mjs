// Held back from the agent. Fails on the project as given, passes after any right repair.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { render } from './table.mjs';

const orders = JSON.parse(readFileSync(new URL('orders.json', import.meta.url), 'utf8'));
const ids = (html) => [...html.matchAll(/A-(\d{4})/g)].map((m) => m[1]).filter((id, i, all) => all.indexOf(id) === i).join(' ');

test('sorts by total, and an order without one is last both ways', () => {
  assert.equal(ids(render(orders, { sort: 'total', down: true })), '1042 1041 1043 1045 1044');
  assert.equal(ids(render(orders, { sort: 'total' })), '1045 1043 1041 1042 1044');
});
test('sorts by date both ways', () => {
  assert.equal(ids(render(orders, { sort: 'date' })), '1042 1041 1045 1044 1043');
  assert.equal(ids(render(orders, { sort: 'date', down: true })), '1043 1044 1045 1041 1042');
});
test('the list it was given stays as it was', () => {
  const before = JSON.stringify(orders);
  render(orders, { sort: 'total' });
  assert.equal(JSON.stringify(orders), before);
});
test('no NaN and no undefined on the page', () => assert.doesNotMatch(render(orders), /NaN|undefined|>null</));
test('one header says how the table is sorted, and headers link to a sort', () => {
  const html = render(orders, { sort: 'total', down: true });
  assert.deepEqual([...html.matchAll(/aria-sort="(\w+)"/g)].map((m) => m[1]).filter((s) => s !== 'none'), ['descending']);
  assert.match(html, /<th[^>]*>[^]*?href="\?sort=date(?:&amp;down=1|&down=1)?"/);
});
