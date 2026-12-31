// Held back from the agent. Fails on the project as given, passes after any right repair.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build } from './shop.mjs';

const products = JSON.parse(readFileSync(new URL('products.json', import.meta.url), 'utf8')), pages = build(products);
const own = (id) => Object.entries(pages).find(([name, html]) => name !== 'index.html' && html.includes(products.find((p) => p.id === id).about))[1];

test('every product link on the start page opens the page of that product', () => {
  const links = [...pages['index.html'].matchAll(/<a\b[^>]*href="([^"#]+)"/g)].map((m) => decodeURIComponent(m[1].replaceAll('&amp;', '&').replace(/^\.\//, '')));
  for (const p of products) assert.ok(links.some((l) => pages[l]?.includes(p.about)), `no way to ${p.name}`);
  for (const l of links) assert.ok(pages[l], `${l} does not exist`);
});
test('sold out is said on both pages, and only for that tea', () => {
  assert.match(own(2), /sold out/i);
  assert.match(pages['index.html'], /sold out/i);
  assert.doesNotMatch(build(products.filter((p) => p.stock))['index.html'], /sold out/i);
  for (const id of [1, 3, 4]) assert.doesNotMatch(own(id), /sold out/i);
});
test('a sold-out tea cannot go into the cart', () => {
  if (!own(2).includes('/cart')) return;
  for (const button of own(2).match(/<(?:button|input[^>]*type="submit")\b[^>]*>/g) ?? []) assert.match(button, /\bdisabled\b/);
});
