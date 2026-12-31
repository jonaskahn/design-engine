// What a job loads, read from the skill itself: stage 1 in SKILL.md → Load batches, later stages in each mode file → Load.
import { statSync } from 'node:fs';
import { join } from 'node:path';
import { core } from './edition.mjs';
import { read, section } from './rules.mjs';

export const MODES = ['part', 'sketch', 'tune', 'mirror', 'reshape', 'review'];
const FILE = /`((?:intake|modes|rules|direction|elements|products|platforms|checks|delivery)\/[\w./-]+\.md)`/g;
const WORDS = ['profile', 'surface', 'check', 'preview files'];

// stage → text, for one mode
export function stages(mode) {
  const first = section(read('SKILL.md'), 'Stage 1').find((l) => l.startsWith(`- **${mode}**`));
  const one = /\(steps (\d+)–(\d+)\)/.exec(first ?? '');
  const out = [{ stage: 1, steps: one ? [+one[1], +one[2]] : null, text: first?.replace(/^- \*\*\w+\*\*(?: \([^)]*\))?: /, '') ?? '' }];
  for (const l of section(read(`modes/${mode}.md`), 'Load')) {
    const m = /^- \*\*(\d)[^*]*\*\*(?: \(steps (\d+)–(\d+)\))?: (.*)$/.exec(l);
    if (m) out.push({ stage: +m[1], steps: m[2] ? [+m[2], +m[3]] : null, text: m[4] });
    const row = /^\| ([^|]+) \| ([^|]+) \|$/.exec(l);
    if (row && row[2].includes('`')) out.push({ stage: 2, steps: null, text: `${row[1]}: ${row[2]}`, row: true });
  }
  return out;
}

// [{ item, when }]: a file, or one of WORDS, with the condition in brackets or before a colon
export function items(text) {
  const out = [];
  for (const [i, sentence] of text.split(/\.\s+(?=[A-Z])/).entries()) {
    const lead = i > 0 || !/^[`\w ]*`/.test(sentence) ? /^([^`]*?): /.exec(sentence)?.[1] ?? null : null;
    for (const part of split(lead ? sentence.slice(lead.length + 2) : sentence)) {
      const when = /\(([^()]*(?:\([^()]*\))?[^()]*)\)\s*\.?$/.exec(part)?.[1] ?? null;
      const found = [...part.matchAll(FILE)].map((m) => m[1]);
      const plain = part.replace(/\([^)]*\)/g, '').trim().replace(/\.$/, '');
      for (const item of found.length ? found : WORDS.filter((w) => plain === w)) out.push({ item, when: [lead, when].filter(Boolean).join(' · ') || null });
    }
  }
  return out;
}
function split(text) {
  const out = ['']; let depth = 0;
  for (const c of text) {
    if (c === '(') depth++; else if (c === ')') depth--;
    if (/[,;]/.test(c) && !depth) out.push(''); else out[out.length - 1] += c;
  }
  return out;
}

const batches = () => section(read('SKILL.md'), 'Load batches');
const files = (text) => [...text.matchAll(FILE)].map((m) => m[1]);
export const always = () => files(/Stage 1 always adds ([^.]*(?:\.md[^.]*)*)\./.exec(batches().join('\n'))[1]);
export const cases = () => batches().filter((l) => l.startsWith('|')).flatMap((l) => files(l.split('|')[2]));

export const size = (list) => ['SKILL.md', ...list].reduce((n, f) => n + statSync(join(core, f)).size, 0);
