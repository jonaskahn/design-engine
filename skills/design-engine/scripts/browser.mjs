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
