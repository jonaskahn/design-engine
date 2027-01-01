// The key rules as a list of what must not change by accident. For each rule: its numbers, its IDs and the words that
// turn its meaning (never, not, only, fails, …), in order. Wording may change freely; these may not.
// Changing one is a deliberate edit in two places: the rule, and tests/rules.json. `node tests/rules.mjs --write`
// makes the second one; read its diff before you commit it.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { root, core } from './edition.mjs';

const SNAPSHOT = join(root, 'tests/rules.json');
const TURNS = 'explicit|never|no|not|none|nobody|nothing|only|except|unless|without|cannot|can\'t|don\'t|isn\'t|must|always|fails?|passe?s?|yes|both|every|all|one|two|three|four|five|floor|hard|soft';
// a list number is not part of a rule: the order is, and the snapshot keeps it
export const signature = (text) => [...text.replace(/^\s*\d+\.\s/, '').matchAll(new RegExp(`\`?UX-[FHS]\\d+\`?|\\.env|\\bP[0-3]\\b|\\d+(?:[.,:]\\d+)*%?|\\b(?:${TURNS})\\b`, 'gi'))].map((m) => m[0].replaceAll('`', '').toLowerCase()).join(' ');

export function section(text, title) {
  const lines = text.split('\n'), at = lines.findIndex((l) => /^#{2,4} /.test(l) && l.replace(/^#+ /, '').trim() === title);
  if (at < 0) throw new Error(`no heading "${title}"`);
  const depth = /^#+/.exec(lines[at])[0].length;
  let end = lines.findIndex((l, i) => i > at && /^#+ /.test(l) && /^#+/.exec(l)[0].length <= depth);
  if (end < 0) end = lines.length;
  return lines.slice(at + 1, end);
}
const rules = (lines) => lines.filter((l) => l.trim() && !/^\|[\s:|-]+\|$/.test(l) && !/^(?:```|#)/.test(l.trim()));

// Every rule of these sections, one by one.
const RULES = {
  'rules/base.md': ['Floors', 'Precedence', 'Tiers', 'Privacy and accuracy', 'Missing facts', 'Unattended'],
  'rules/usability.md': ['Floor', 'Hard', 'Soft'],
  'rules/anti-slop.md': ['Hard tells', 'Empty places'],
  'rules/website-tells.md': ['First view of a page', 'Empty places on a page'],
  'rules/build.md': ['Screen is the truth'],
  'intake/request.md': ['Detect', 'Market signals', 'Lock', 'Turns'],
  'intake/questions.md': ['Skipped or "you choose"', 'A product to replace'],
  'intake/host.md': ['Called by another skill', 'Output'],
  'modes/sketch.md': ['How much'],
  'modes/tune.md': ['Harvest and lock', 'Fix the source first'],
  'modes/part.md': ['Where it ends', 'Load', 'Steps'],
  'modes/review.md': ['5. Learn', '6. Kept tests'],
  'direction/palette.md': ['Color jobs', 'Build'],
  'direction/first-view.md': ['Deciding value', 'First answer', 'Empty space', 'Drafts'],
  'direction/plan-check.md': ['Category test'],
  'direction/order.md': ['Two orders', 'Raise', 'Lower', 'Take out', 'Check'],
  'elements/charts.md': ['Honest axes', 'Counts before rates'],
  'elements/copy.md': ['Hard moments'],
  'direction/pick.md': ['Build bundles'],
  'direction/character.md': ['Named look', 'The tool in the hand'],
  'modes/scopes.md': ['Make', 'Steps', 'Answer'],
  'checks/stress.md': ['Every app', 'What people make, and what listens'],
  'products/flows.md': ['First run'],
  'elements/components.md': ['Every component', 'Per component', 'After the tap', 'Honest data'],
  'elements/motion.md': ['Eye comfort'],
  'checks/quick-check.md': ['Look check', 'Failure walk', 'Severity', 'Fix loop', 'Report'],
  'platforms/duties/all.md': ['Rule', 'Judging'],
  'platforms/web/responsive.md': ['Patterns', 'Checks'],
  'products/hosted-app.md': ['Shared rules', 'Hosts', 'Duties'],
  'products/focus-app.md': ['Rules'],
  'products/game.md': ['Text', 'Subtitles', 'Input', 'Duties'],
  'products/terminal-app.md': ['Shared rules', 'Plain command', 'Color', 'Duties'],
  'platforms/tv/look.md': ['Numbers', 'Where they differ', 'Duties'],
};
// Many small numbers: one short code for the section, so any change shows without a list of hundreds.
const NUMBERS = Object.fromEntries(['ios', 'android', 'macos', 'windows'].map((os) => [`platforms/${os}/look.md`, ['Default rules', 'Control metrics']]).concat([
  ['extras/platforms/gnome/look.md', ['Default rules', 'Control metrics']], ['extras/platforms/kde/look.md', ['Default rules', 'Control metrics']],
  ['platforms/web/look.md', ['Type', 'Controls and targets']], ['platforms/web/responsive.md', ['Device set']],
]));
const TOKENS = ['android', 'gnome', 'ios', 'kde', 'macos', 'windows'];

export const read = (path) => readFileSync(join(path.startsWith('extras/') ? root : core, path), 'utf8').replace(/\r\n/g, '\n');
const code = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);
export function current() {
  const out = {};
  for (const [file, titles] of Object.entries(RULES)) for (const t of titles) out[`${file} → ${t}`] = rules(section(read(file), t)).map(signature);
  for (const type of ['mobile', 'web', 'desktop']) out[`platforms/duties/${type}.md`] = rules(read(`platforms/duties/${type}.md`).split('\n')).filter((l) => l.startsWith('|')).map(signature);
  for (const [file, titles] of Object.entries(NUMBERS)) for (const t of titles) out[`${file} → ${t}`] = code(rules(section(read(file), t)).map(signature).join('\n'));
  for (const os of TOKENS) {
    const values = [];
    JSON.parse(read(`extras/platforms/${os}/tokens.json`), (k, v) => { if (k === '$value') values.push(v); return v; });
    out[`extras/platforms/${os}/tokens.json`] = code(JSON.stringify(values));
  }
  return out;
}
export const recorded = () => JSON.parse(readFileSync(SNAPSHOT, 'utf8'));

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv.includes('--write')) { console.error('usage: node tests/rules.mjs --write'); process.exit(2); }
  writeFileSync(SNAPSHOT, `${JSON.stringify(current(), null, 1)}\n`);
  console.log('Wrote tests/rules.json. Read its diff: every changed line is a rule that now means something else.');
}
