import { writeFileSync } from 'node:fs';
import { check, render } from './form.mjs';

const sent = { flat: 'second floor left', phone: '0170 555 0142', problem: '' };
writeFileSync(new URL('index.html', import.meta.url), render(sent, check(sent)));
