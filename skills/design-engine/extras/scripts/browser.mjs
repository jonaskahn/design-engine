// design-engine · browser
// Finds Playwright and starts a browser for measure.mjs and probe/run.mjs. Node's `import` sees neither the user's
// project nor global packages from here, so look in order: this skill, the project (current folder), `npm root -g`.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

function globalRoot() {
  // npm is a .cmd file on Windows, which only a shell can start
  try { return execFileSync('npm', ['root', '-g'], { encoding: 'utf8', shell: process.platform === 'win32', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return null; }
}

async function findChromium() {
  const from = (dir) => import(pathToFileURL(createRequire(join(dir, 'x.js')).resolve('playwright')).href);
  for (const load of [() => import('playwright'), () => from(process.cwd()), () => from(globalRoot())]) {
    try { const kit = await load(); return kit.chromium || kit.default.chromium; } catch { /* the next place */ }
  }
  return null;
}

// { browser, reason }: `reason` says in plain words why there is no browser
export async function launch() {
  const chromium = await findChromium();
  if (!chromium) return { browser: null, reason: 'Playwright is not installed in the skill, the project or the global packages' };
  try { return { browser: await chromium.launch(), reason: '' }; } catch (e) { return { browser: null, reason: `Playwright is installed but no browser could start (${String(e.message).split('\n')[0]})` }; }
}

// Runs in the page: placeholders like {{title}} still shown or still in an attribute. Code samples don't count.
export function placeholdersInPage() {
  const hole = /\{\{[^{}]+\}\}/, found = new Set();
  for (const el of document.querySelectorAll('body, body *')) {
    if (el.closest('code, pre, kbd, samp, textarea, script, style, template')) continue;
    for (const n of el.childNodes) if (n.nodeType === 3 && hole.test(n.nodeValue)) found.add(hole.exec(n.nodeValue)[0]);
    for (const a of ['class', 'style', 'src', 'href']) { const v = el.getAttribute(a); if (v && hole.test(v)) found.add(hole.exec(v)[0]); }
  }
  return [...found].slice(0, 3);
}

// null when the page is filled in; else why nobody should judge it yet
export async function notFilledIn(page) {
  const holes = await page.evaluate(placeholdersInPage);
  return holes.length ? `The page is a template that was not filled in (${holes.join(', ')}). Render it with real values, then check that copy` : null;
}
