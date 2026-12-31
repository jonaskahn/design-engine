#!/usr/bin/env node
// Writes the scanner's number tables as text, so a host that runs no script still has them:
// skills/design-engine/rules/numbers.md, and the duration steps in platforms/web/motion.md.
// Run after changing a table: node scripts/numbers.mjs   tests/numbers.test.mjs fails when they disagree.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const skill = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'skills/design-engine');
export const FILES = { numbers: join(skill, 'rules/numbers.md'), motion: join(skill, 'platforms/web/motion.md') };

export function tables() {
  const out = execFileSync(process.execPath, [join(skill, 'scripts/slop-scan.mjs'), '--tables'], { encoding: 'utf8' });
  return Object.fromEntries(out.split('\n').map((l) => /^([A-Z]+)\s+(\{.*\})$/.exec(l)).filter(Boolean).map((m) => [m[1], JSON.parse(m[2])]));
}

export function numbersFile(t) {
  const { COMFORT, MEASURE, MOTION, ICONS, SCRIPT, TEXT, DRIFT, CONSIST, LEAD, LAYER, TARGET } = t;
  const range = ([a, b]) => `${a}–${b}`, pct = (n) => `${Math.round(n * 100)}%`;
  const row = (...cells) => `| ${cells.join(' | ')} |`;
  const list = (o) => Object.entries(o).map(([k, v]) => `${k} ${v}`).join(' · ');
  const levels = Object.keys(COMFORT), kinds = Object.keys(COMFORT[levels[0]].pad);
  return `# Numbers

Made from the scanner tables by a script in the repo; never edit by hand. Other files cite a value by its name here (\`COMFORT\`, \`MOTION.web.md\`).

**\`COMFORT\`**: floors per density level, px. Padding is vertical / horizontal.

${row('level', 'body text', 'any text', '`leading`', '`group` gap', ...kinds)}
|${'---|'.repeat(5 + kinds.length)}
${levels.map((l) => row(l, COMFORT[l].body, COMFORT[l].min, COMFORT[l].leading, `${COMFORT[l].group} ×`, ...kinds.map((k) => COMFORT[l].pad[k].join(' / ')))).join('\n')}

- **\`TARGET\`**, smallest hit area (px, pt or dp): ${list(TARGET)}. \`coarse\` is web under touch.
- **\`MEASURE\`**: ${MEASURE.minCh}–${MEASURE.maxCh} characters a line (\`maxCh\`; ${list(MEASURE.maxChBy)}), at most ${MEASURE.maxPx} px; a text block at most ${MEASURE.blockWords} words.
- **\`MOTION\`**, ms: \`timing\` phone ${range(MOTION.timing.phone)}, desktop ${range(MOTION.timing.desktop)} · \`fullScreen\` ${MOTION.fullScreen} · \`press\` ${MOTION.press} · \`peerFade\` ${MOTION.peerFade} · \`follow\` ${MOTION.follow} · exits ${pct(MOTION.exitFaster[0])} to ${pct(MOTION.exitFaster[1])} shorter (\`exitFaster\`) · \`travel\` ${range(MOTION.travel)} px · \`popoverScale\` ${MOTION.popoverScale} · \`stagger\` ${MOTION.stagger.items} items at most, ${MOTION.stagger.gap} apart, ${MOTION.stagger.total} in total.
- **\`MOTION.web\`**, ms: ${list({ ...MOTION.web, hover: range(MOTION.web.hover) })}.
- **\`ICONS\`**: \`stroke\` ${ICONS.stroke.at20} px at a 20 px icon beside text of weight ${range(ICONS.stroke.weights)}, ${ICONS.stroke.heavy} px beside heavier. \`ramp\`: ${ICONS.ramp.map(([i, x]) => `${i} px icon with ${range(x)} px text`).join(' · ')}.
- **\`SCRIPT\`**, body leading: ${Object.entries(SCRIPT).map(([k, v]) => `${k} ${range(v.leading)}${v.body ? `, body ${v.body} px` : ''}`).join(' · ')}.
- **\`LEAD\`**: the deciding value from ${LEAD.times} × body text (\`times\`); a page headline from ${LEAD.headline} × the largest section heading (\`headline\`); a hole is over ${pct(LEAD.empty)} of a panel (\`empty\`). **\`LAYER.min\`**: a box without a border from ${LAYER.min}:1 against its page.
- **\`TEXT.expansion\`**: localized text runs ${pct(TEXT.expansion)} longer than English.
- **Tolerances of the checks:** \`DRIFT\` ${DRIFT.px} px, breakpoint ${DRIFT.bp} px · \`CONSIST\` ${CONSIST.px} px and ${pct(CONSIST.share)}, from ${CONSIST.min} parts.
`;
}

// the CSS steps keep their comments; only the value is written
export const motionFile = (text, t) => text.replace(/(--motion-duration-(xs|sm|md|lg|xl): )[^;]*;/g, (_, name, step) => `${name}${t.MOTION.web[step]}ms;`);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const t = tables();
  writeFileSync(FILES.numbers, numbersFile(t));
  writeFileSync(FILES.motion, motionFile(readFileSync(FILES.motion, 'utf8'), t));
}
