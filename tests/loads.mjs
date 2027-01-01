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
const NEW = ['pilot screen takes input', 'new screen takes input', 'At confirmation, or with no pilot'];
const KEEPS = "shows people's or live data, or keeps, records or sends something";
const DATA = [`built screen ${KEEPS}`, `new screen ${KEEPS}`, `a judged screen ${KEEPS}`];
const FIRST = "screen with a comparison, or a new app's main screen";
const SCREEN = ['new screen', 'new screen, finish, unify, versions', 'text added or edited', 'spacing or type changes', 'part moves, or a new screen', 'part places icons, or a new screen'];

// One heading of a kinds file, the longest there is: a kind is never read as a whole file.
const kinds = ['web', 'mobile', 'desktop'].flatMap((t) => read(`products/kinds/${t}.md`).split('\n## ').slice(1));
const KIND = Math.max(...kinds.map((k) => Buffer.byteLength(k)));

// One heading of the comparisons, the longest: the same way.
const PAIR = Math.max(...read('products/comparison.md').split('\n## ').slice(1).map((j) => Buffer.byteLength(j)));

// The same for the scopes of tune that share one file: the heading a job names, else the longest.
const SCOPES = 'modes/scopes.md', scopeText = read(SCOPES);
const scopeOf = (job) => Math.max(...scopeText.split('\n## ').slice(1).filter((s) => !job.scope || s.startsWith(job.scope)).map((s) => Buffer.byteLength(s)));
// One surface's heading of the example layouts, for a job that chooses its page structure.
export const layouts = Object.fromEntries(read('products/web/layouts.md').split('\n## ').slice(1).map((l) => [l.split('\n')[0].toLowerCase().replace(' ', '-'), Buffer.byteLength(l)]));
const layoutOf = (job) => (job.on.includes('web, page structure open') ? layouts[/([\w-]+)\.md$/.exec(job.surface[0])[1]] : 0);

// kB (1,000 bytes) an agent reads, SKILL.md included. `on`: the bracketed conditions this job meets.
// Each limit is the size measured in 5.4.7 plus 1 to 3 KB, and none is higher than in 5.4.6: 5.4.7 made room before it
// added rules (the market file, the inventory form and the surface of a color change load only where they are used).
// It goes up only with a reason in the changelog.
export const JOBS = {
  'small fix': { limit: 27, mode: 'part', on: [] },
  'small fix, the part takes input': { limit: 37, mode: 'part', on: ['takes input', 'gets new words'] },
  'small fix, the part moves': { limit: 40, mode: 'part', on: ['moves, opens or closes, and that changes', 'moves, opens or closes, and that changes · web'] },
  'color change': { limit: 135, mode: 'tune', surface: [], on: ['color'], duties: false, profile: WEB.slice(0, 1), cases: ['intake/questions.md', 'intake/project.md', 'direction/palette-change.md'] },
  'larger change of one part, web': { limit: 141, mode: 'tune', surface: surface('application'), on: ['spacing or type changes'], cases: ['intake/project.md'] },
  'new screen in an existing web product': { limit: 190, mode: 'tune', scope: 'New screen', surface: surface('application'), kind: true, pair: true, on: [...SCREEN, DATA[1], 'part takes input'], cases: ['intake/project.md'] },
  'new web app': { limit: 223, mode: 'sketch', surface: surface('application'), kind: true, pair: true, on: [FIRST, ...NEW, DATA[0], 'web', 'web, page structure open'], cases: ['intake/questions.md'] },
  'new work tool': { limit: 231, mode: 'sketch', surface: surface('application'), kind: true, pair: true, on: [FIRST, ...NEW, DATA[0], 'web', 'web, page structure open'], cases: ['intake/questions.md', 'products/web/line-of-business.md', 'intake/market.md'] },
  'new dashboard with charts': { limit: 229, mode: 'sketch', surface: surface('application'), kind: true, pair: true, on: [FIRST, ...NEW, DATA[0], 'web', 'web, page structure open', 'screen has a chart', 'new screen has a chart'], cases: ['intake/questions.md'] },
  'too boring, too much or too busy, web': { limit: 145, mode: 'tune', surface: surface('application'), on: ['order', 'spacing or type changes'], cases: ['intake/project.md'] },
  'ready to ship, web': { limit: 150, mode: 'tune', scope: 'Finish', surface: surface('application'), on: ['new screen, finish, unify, versions', `finish: a screen ${KEEPS}`, 'spacing or type changes'], cases: ['intake/project.md'] },
  'new camera or editor, web': { limit: 226, mode: 'sketch', surface: surface('application'), kind: true, pair: true, on: [FIRST, ...NEW, DATA[0], 'web', 'web, page structure open'], cases: ['intake/questions.md', 'direction/character.md'] },
  'landing page': { limit: 215, mode: 'sketch', surface: surface('marketing'), kind: true, on: [...NEW, 'web', 'web, page structure open'], cases: ['intake/questions.md', 'rules/website-tells.md'] },
  'new app for two phones': { limit: 258, mode: 'sketch', type: 'mobile', surface: [], kind: true, pair: true, on: [FIRST, ...NEW, DATA[0], 'native'], cases: ['intake/questions.md', 'intake/look.md'] },
  'new app for phone, tablet and foldable': { limit: 264, mode: 'sketch', type: 'mobile', surface: [], kind: true, pair: true, on: [FIRST, ...NEW, DATA[0], 'native'], cases: ['intake/questions.md', 'intake/look.md', 'platforms/ios/large.md', 'platforms/android/large.md'] },
  'browser extension': { limit: 217, mode: 'sketch', type: 'hosted', surface: surface('application'), pair: true, on: [FIRST, ...NEW, DATA[0], 'web'], cases: ['intake/questions.md'] },
  'game menus': { limit: 199, mode: 'sketch', type: 'game', pair: true, on: [FIRST, ...NEW, DATA[0]], cases: ['intake/questions.md'] },
  'TV app': { limit: 202, mode: 'sketch', type: 'tv', pair: true, on: [FIRST, ...NEW, DATA[0]], cases: ['intake/questions.md', 'intake/look.md'] },
  'terminal app': { limit: 198, mode: 'sketch', type: 'terminal', pair: true, on: [FIRST, ...NEW, DATA[0]], cases: ['intake/questions.md'] },
  'review, web': { limit: 142, mode: 'review', surface: surface('application'), kind: true, pair: true, on: ['States only', DATA[2], 'a judged screen takes input'], cases: ['intake/project.md'] },
  'review of a dashboard': { limit: 143, mode: 'review', surface: surface('application'), kind: true, pair: true, on: ['States only', DATA[2], 'a judged screen has a chart'], cases: ['intake/project.md'] },
  'review, two phones': { limit: 174, mode: 'review', type: 'mobile', surface: [], kind: true, pair: true, on: ['States only', DATA[2], 'a judged screen takes input'], cases: ['intake/project.md'] },
};
// Every condition a route may use. A new one fails the test below until someone decides which jobs meet it.
export const OFF = ['native, sample pages asked', 'Resumed here without stage 2', 'part adds to the shell', 'density', 'motion', 'icons', 'icons, no set yet',
  'market, or a market-bound part whose market the user has not settled', 'design-only native preview', 'live URL', 'Motion Map', 'native app screenshot',
  'icon choice', 'unsettled market', 'its steps 4–13', 'Web structure reopened', 'gets another icon', 'cannot be scanned', 'is a chart', 'is a dialog, menu, tab, table or picker whose behavior changes'];

export function load({ mode, type = 'web', surface: own = [], on, duties = true, profile, cases: extra = [] }, last = 9) {
  const words = { profile: profile ?? OWN[type]?.profile ?? (type === 'web' ? WEB : PHONES), surface: own, check: ['checks/quick-check.md', ...(duties ? OWN[type]?.duties ?? ['platforms/duties/all.md', `platforms/duties/${type}.md`] : [])], 'preview files': FRAMES };
  const out = new Set(mode === 'part' ? [] : [...always(), ...extra]);
  for (const s of stages(mode)) if (s.stage <= last) for (const { item, when } of items(s.text)) if (!when || when === 'States only' || on.includes(when)) for (const f of words[item] ?? [item]) out.add(f);
  return [...out];
}

export function measure() {
  return Object.fromEntries(Object.entries(JOBS).map(([name, job]) => {
    const list = load(job);
    return [name, { files: list.length + 1, kb: Math.round((size(list) - (list.includes(SCOPES) ? Buffer.byteLength(scopeText) - scopeOf(job) : 0) + (job.kind ? KIND : 0) + (job.pair ? PAIR : 0) + layoutOf(job)) / 100) / 10 }];
  }));
}
const FILE = join(root, 'tests/loads.json');
export const recorded = () => JSON.parse(readFileSync(FILE, 'utf8'));
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv.includes('--write')) { console.error('usage: node tests/loads.mjs --write'); process.exit(2); }
  writeFileSync(FILE, `{\n${Object.entries(measure()).map(([n, v]) => ` ${JSON.stringify(n)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
  console.log('Wrote tests/loads.json. Read its diff: it says which jobs now cost more to load.');
}
