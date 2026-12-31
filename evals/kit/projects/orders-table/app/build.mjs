import { readFileSync, writeFileSync } from 'node:fs';
import { render } from './table.mjs';

const orders = JSON.parse(readFileSync(new URL('orders.json', import.meta.url), 'utf8'));
writeFileSync(new URL('index.html', import.meta.url), render(orders, { sort: 'total', down: true }));
