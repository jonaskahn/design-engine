import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build } from './shop.mjs';

const products = JSON.parse(readFileSync(new URL('products.json', import.meta.url), 'utf8')), pages = build(products);
test('a start page and one page per product', () => assert.equal(Object.keys(pages).length, products.length + 1));
test('a tea in stock can be bought', () => {
  const [html] = Object.values(pages).filter((p) => p.includes('<h1>Green Sencha</h1>'));
  assert.match(html, /<form[^>]*action="\/cart"/);
  assert.match(html, /name="product" value="1"/);
  assert.ok(html.includes('€8.90'));
});
