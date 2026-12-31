#!/usr/bin/env node
// design-engine · test kit, 4 of 5: the voting page. One HTML file with all pictures inside, for people who don't know the versions.
// Usage: node evals/kit/vote.mjs <out folder of run.mjs> --new <version> --old <version> [--seed <number>] [--repeat <pairs>]
//   --seed     which side and which order, by chance (default 1); the same seed gives the same page
//   --repeat   pairs shown a second time with the sides swapped, to see if a voter is steady (default 2)
// Writes vote/vote.html (send this) and key.json (says which side was which: keep it until all votes are in).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { KIT, chance, hash, isMain, json, options, shuffle, stop } from './lib.mjs';
import { builds, shotFile } from './capture.mjs';

export const VIEWS = [
  { id: 'phone-light', name: 'Phone', shot: { size: 'phone', theme: 'light', state: 'whole' } },
  { id: 'phone-dark', name: 'Phone, dark', shot: { size: 'phone', theme: 'dark', state: 'whole' } },
  { id: 'phone-large', name: 'Phone, large text', shot: { size: 'phone', theme: 'light', state: 'large' } },
  { id: 'computer-light', name: 'Computer', shot: { size: 'desktop', theme: 'light', state: 'whole' } },
  { id: 'computer-dark', name: 'Computer, dark', shot: { size: 'desktop', theme: 'dark', state: 'whole' } },
];

// `picture(brief, version, view)` gives the bytes of one PNG
export function makePage({ briefs, older, newer, seed, repeat, trial, picture }) {
  const next = chance(seed), order = shuffle(briefs, next).map((b) => ({ ...b, newLeft: next() < 0.5 }));
  const again = shuffle(order, next).slice(0, repeat).map((b) => ({ ...b, newLeft: !b.newLeft, again: true }));
  const codes = {}, pictures = {}, pairs = [], key = [];
  // Picture names come from the bytes, so they say nothing about the version
  const put = (brief, version, view) => {
    const png = picture(brief, version, view), code = hash(png).slice(0, 12);
    pictures[code] ??= `data:image/png;base64,${png.toString('base64')}`;
    return code;
  };
  for (const [i, b] of [...order, ...again].entries()) {
    const id = `p${String(i + 1).padStart(2, '0')}`, [left, right] = b.newLeft ? [newer, older] : [older, newer];
    codes[b.id] ??= id;
    const side = (version) => Object.fromEntries(VIEWS.map((v) => [v.id, put(b.id, version, v)]));
    pairs.push({ id, job: b.show, left: side(left), right: side(right) });
    key.push({ pair: id, brief: b.id, left, right, ...(b.again && { again: codes[b.id] }) });
  }
  const sorted = Object.fromEntries(Object.entries(pictures).sort(([a], [b]) => (a < b ? -1 : 1)));
  const data = { trial, pairs, views: VIEWS.map(({ id, name }) => ({ id, name })), pictures: sorted }, page = hash(JSON.stringify(data)).slice(0, 12);
  const html = readFileSync(join(KIT, 'vote.html'), 'utf8').replace('/*DATA*/', () => JSON.stringify({ page, ...data }).replaceAll('<', '\\u003c'));
  return { html, key: { page, seed, new: newer, old: older, pairs: key, ...(trial && { fake: true }) } };
}

if (isMain(import.meta.url)) {
  const usage = 'Usage: node evals/kit/vote.mjs <out folder of run.mjs> --new <version> --old <version> [--seed <number>] [--repeat <pairs>]';
  const o = options(process.argv.slice(2), { values: ['new', 'old', 'seed', 'repeat'], usage }), out = resolve(o._[0] ?? ''), seed = Number(o.seed ?? 1), repeat = Number(o.repeat ?? 2);
  if (o._.length !== 1 || !o.new || !o.old || o.new === o.old || !existsSync(join(out, 'runs')) || !Number.isInteger(seed) || !(repeat >= 0)) stop(usage);
  const all = builds(out), texts = json(join(out, 'briefs.json')), shot = (brief, version, view) => join(out, 'shots', `${brief}--${version}`, shotFile(view.shot));
  // Only pairs with pictures of both: a build without a page has lost its brief already
  const ready = (id, version) => all.some((b) => b.brief === id && b.version === version && b.state === 'done') && VIEWS.every((v) => existsSync(shot(id, version, v)));
  const briefs = Object.keys(texts).filter((id) => ready(id, o.new) && ready(id, o.old)).map((id) => ({ id, show: texts[id].show }));
  if (!briefs.length) stop('No pair has pictures of both versions. Run capture.mjs first, and look at the names of the versions');
  const trial = briefs.some((b) => [o.new, o.old].some((v) => json(join(out, 'shots', `${b.id}--${v}`, 'screen.json')).fake));
  const { html, key } = makePage({ briefs, older: o.old, newer: o.new, seed, repeat, trial, picture: (b, v, view) => readFileSync(shot(b, v, view)) });
  mkdirSync(join(out, 'vote'), { recursive: true });
  writeFileSync(join(out, 'vote/vote.html'), html);
  writeFileSync(join(out, 'key.json'), `${JSON.stringify(key, null, 2)}\n`);
  console.log(`${key.pairs.length} pairs from ${briefs.length} briefs (${Object.keys(texts).length - briefs.length} left out), ${Math.round(html.length / 1024)} KB${trial ? ', TRIAL with made-up pictures' : ''}`);
  console.log(`Send only ${join(out, 'vote/vote.html')}\nKeep ${join(out, 'key.json')} to yourself: it names the versions`);
}
