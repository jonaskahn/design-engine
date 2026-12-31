import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from './shop.mjs';

const site = new URL('site/', import.meta.url);
mkdirSync(site, { recursive: true });
for (const [name, html] of Object.entries(build(JSON.parse(readFileSync(new URL('products.json', import.meta.url), 'utf8'))))) writeFileSync(new URL(name, site), html);
