// What each kind of job loads and how much that is, read from the skill (tests/routes.mjs). tests/loads.json holds the
// sizes of the last release, so that a text that grows shows in the diff of every change, not only at the limit.
// After a wanted change: node tests/loads.mjs --write, and say why in the changelog when a job grew by more than 1 KB.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { root } from './edition.mjs';
import { read } from './rules.mjs';
import { always, items, size, stages } from './routes.mjs';

const WEB = ['platforms/web/basics.md', 'platforms/web/responsive.md'];
const PHONES = ['products/mobile-app.md', 'platforms/ios/look.md', 'platforms/android/look.md', 'platforms/multi-target.md'];
const FRAMES = ['platforms/ios/frame.md', 'platforms/android/frame.md', 'platforms/device-frames.md'];
// types with their own file: its → Loads says what stands in for the profile, the surface and the duties
const OWN = {
  hosted: { profile: ['products/hosted-app.md', 'platforms/web/basics.md'], duties: ['platforms/duties/all.md', 'platforms/duties/web.md'] },
  game: { profile: ['products/focus-app.md', 'products/game.md'], duties: ['platforms/duties/all.md'] },
  tv: { profile: ['products/focus-app.md', 'platforms/tv/look.md'], duties: ['platforms/duties/all.md'] },
  terminal: { profile: ['products/terminal-app.md'], duties: ['platforms/duties/all.md'] },
};
export const surface = (name) => [`products/web/${name}.md`];
const NEW = ['web, icon set open', 'new design or unsettled market', 'pilot screen takes input', 'new screen takes input', 'At confirmation, or with no pilot'];
const DATA = ["built screen shows people's or live data", "new screen shows people's or live data", "a judged screen shows people's or live data"];
const FIRST = 'screen with a comparison';
const SCREEN = ['new screen', 'text added or edited', 'spacing or type changes', 'part moves, or a new screen', 'part places icons, or a new screen'];

// One heading of a kinds file, the longest there is: a kind is never read as a whole file.
const kinds = ['web', 'mobile', 'desktop'].flatMap((t) => read(`products/kinds/${t}.md`).split('\n## ').slice(1));
const KIND = Math.max(...kinds.map((k) => Buffer.byteLength(k)));

// One heading of the comparisons, the longest: the same way.
const PAIR = Math.max(...read('products/comparison.md').split('\n## ').slice(1).map((j) => Buffer.byteLength(j)));

// One surface's heading of the example layouts, for a job that chooses its page structure.
export const layouts = Object.fromEntries(read('products/web/layouts.md').split('\n## ').slice(1).map((l) => [l.split('\n')[0].toLowerCase().replace(' ', '-'), Buffer.byteLength(l)]));
const layoutOf = (job) => (job.on.includes('web, page structure open') ? layouts[/([\w-]+)\.md$/.exec(job.surface[0])[1]] : 0);

// kB (1,000 bytes) an agent reads, SKILL.md included. `on`: the bracketed conditions this job meets.
// Each limit is the size measured in 5.1 plus 5 KB; the 12 jobs that grew in 5.4.3 have that size plus 1 to 2 KB.
// 5.4.6 added the select popup recipe (1.9 KB of web basics): the jobs it pushed over have that size plus 1 to 2 KB.
// It goes up only with a reason in the changelog.
export const JOBS = {
  'small fix': { limit: 28, mode: 'part', on: [] },
  'small fix, the part takes input': { limit: 37, mode: 'part', on: ['takes input', 'gets new words'] },
  'small fix, the part moves': { limit: 41, mode: 'part', on: ['moves, opens or closes, and that changes', 'moves, opens or closes, and that changes · web'] },
  'color change': { limit: 144, mode: 'tune', surface: surface('application'), on: ['color'], duties: false, cases: ['intake/questions.md', 'intake/project.md', 'direction/palette-change.md'] },
  'larger change of one part, web': { limit: 142, mode: 'tune', surface: surface('application'), on: ['spacing or type changes'], cases: ['intake/project.md'] },
  'new screen in an existing web product': { limit: 190, mode: 'tune', surface: surface('application'), kind: true, pair: true, on: [...SCREEN, DATA[1], 'part takes input'], cases: ['intake/project.md'] },
  'new web app': { limit: 224, mode: 'sketch', surface: surface('application'), kind: true, pair: true, on: [FIRST, ...NEW, DATA[0], 'web', 'web, page structure open'], cases: ['intake/questions.md'] },
  'new work tool': { limit: 231, mode: 'sketch', surface: surface('application'), kind: true, pair: true, on: [FIRST, ...NEW, DATA[0], 'web', 'web, page structure open'], cases: ['intake/questions.md', 'products/web/line-of-business.md'] },
  'new dashboard with charts': { limit: 230, mode: 'sketch', surface: surface('application'), kind: true, pair: true, on: [FIRST, ...NEW, DATA[0], 'web', 'web, page structure open', 'screen has a chart', 'new screen has a chart'], cases: ['intake/questions.md'] },
  'too boring, too much or too busy, web': { limit: 145, mode: 'tune', surface: surface('application'), on: ['order', 'spacing or type changes'], cases: ['intake/project.md'] },
  'ready to ship, web': { limit: 150, mode: 'tune', surface: surface('application'), on: ['finish', 'finish, with live data', 'spacing or type changes'], cases: ['intake/project.md'] },
  'landing page': { limit: 217, mode: 'sketch', surface: surface('marketing'), kind: true, on: [...NEW, 'web', 'web, page structure open'], cases: ['intake/questions.md', 'rules/website-tells.md'] },
  'new app for two phones': { limit: 258, mode: 'sketch', type: 'mobile', surface: [], kind: true, pair: true, on: [FIRST, ...NEW.slice(1), DATA[0], 'native'], cases: ['intake/questions.md', 'intake/look.md'] },
  'new app for phone, tablet and foldable': { limit: 264, mode: 'sketch', type: 'mobile', surface: [], kind: true, pair: true, on: [FIRST, ...NEW.slice(1), DATA[0], 'native'], cases: ['intake/questions.md', 'intake/look.md', 'platforms/ios/large.md', 'platforms/android/large.md'] },
  'browser extension': { limit: 217, mode: 'sketch', type: 'hosted', surface: surface('application'), pair: true, on: [FIRST, ...NEW.slice(1), DATA[0], 'web'], cases: ['intake/questions.md'] },
  'game menus': { limit: 199, mode: 'sketch', type: 'game', pair: true, on: [FIRST, ...NEW.slice(1), DATA[0]], cases: ['intake/questions.md'] },
  'TV app': { limit: 202, mode: 'sketch', type: 'tv', pair: true, on: [FIRST, ...NEW.slice(1), DATA[0]], cases: ['intake/questions.md', 'intake/look.md'] },
  'terminal app': { limit: 198, mode: 'sketch', type: 'terminal', pair: true, on: [FIRST, ...NEW.slice(1), DATA[0]], cases: ['intake/questions.md'] },
  'review, web': { limit: 142, mode: 'review', surface: surface('application'), kind: true, pair: true, on: ['States only', DATA[2], 'a judged screen takes input'], cases: ['intake/project.md'] },
  'review of a dashboard': { limit: 143, mode: 'review', surface: surface('application'), kind: true, pair: true, on: ['States only', DATA[2], 'a judged screen has a chart'], cases: ['intake/project.md'] },
  'review, two phones': { limit: 174, mode: 'review', type: 'mobile', surface: [], kind: true, pair: true, on: ['States only', DATA[2], 'a judged screen takes input'], cases: ['intake/project.md'] },
};
// Every condition a route may use. A new one fails the test below until someone decides which jobs meet it.
export const OFF = ['native, sample pages asked', 'Resumed here without stage 2', 'part adds to the shell', 'density', 'motion', 'icons',
  'market, or a market-bound part whose market the user has not settled', 'design-only native preview', 'live URL', 'Motion Map', 'native app screenshot',
  'icon choice', 'unsettled market', 'its steps 4–13', 'Web structure reopened', 'gets another icon', 'cannot be scanned', 'is a chart', 'unify', 'versions', 'is a dialog, menu, tab, table or picker whose behavior changes'];

export function load({ mode, type = 'web', surface: own = [], on, duties = true, cases: extra = [] }, last = 9) {
  const words = { profile: OWN[type]?.profile ?? (type === 'web' ? WEB : PHONES), surface: own, check: ['checks/quick-check.md', ...(duties ? OWN[type]?.duties ?? ['platforms/duties/all.md', `platforms/duties/${type}.md`] : [])], 'preview files': FRAMES };
  const out = new Set(mode === 'part' ? [] : [...always(), ...extra]);
  for (const s of stages(mode)) if (s.stage <= last) for (const { item, when } of items(s.text)) if (!when || when === 'States only' || on.includes(when)) for (const f of words[item] ?? [item]) out.add(f);
  return [...out];
}

export function measure() {
  return Object.fromEntries(Object.entries(JOBS).map(([name, job]) => {
    const list = load(job);
    return [name, { files: list.length + 1, kb: Math.round((size(list) + (job.kind ? KIND : 0) + (job.pair ? PAIR : 0) + layoutOf(job)) / 100) / 10 }];
  }));
}
const FILE = join(root, 'tests/loads.json');
export const recorded = () => JSON.parse(readFileSync(FILE, 'utf8'));
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv.includes('--write')) { console.error('usage: node tests/loads.mjs --write'); process.exit(2); }
  writeFileSync(FILE, `{\n${Object.entries(measure()).map(([n, v]) => ` ${JSON.stringify(n)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
  console.log('Wrote tests/loads.json. Read its diff: it says which jobs now cost more to load.');
}
