import { writeFileSync } from 'node:fs';
import { load, render, save } from './settings.mjs';

const data = {}, store = { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } };
save(store, { language: 'de', sounds: false });
writeFileSync(new URL('index.html', import.meta.url), render(load(store)));
