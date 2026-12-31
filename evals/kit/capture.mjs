#!/usr/bin/env node
// design-engine · test kit, 2 of 5: pictures. The same sizes, themes and states for every build, whoever made it.
// Usage: node evals/kit/capture.mjs <out folder of run.mjs> [--fake]
//   --fake   made-up grey pictures, to try the rest of the chain without a browser. Never vote on them for real.
// Needs Playwright with a browser (extras/scripts/browser.mjs finds it). Without one it says so and exits 3.
// The network is off: a page has to work with the files it brought. What it asked for outside is written down.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { crc32, deflateSync } from 'node:zlib';
import { launch } from '../../extras/scripts/browser.mjs';
import { NOT_CHECKED, isMain, json, options, stop } from './lib.mjs';

export const SIZES = { phone: [390, 844], tablet: [768, 1024], desktop: [1280, 800] };
export const THEMES = ['light', 'dark'];
// first: what people see first · whole: the full page · large: the full page with text twice as large
export const SHOTS = [
  ...Object.keys(SIZES).flatMap((size) => THEMES.flatMap((theme) => ['first', 'whole'].map((state) => ({ size, theme, state })))),
  ...['phone', 'desktop'].map((size) => ({ size, theme: 'light', state: 'large' })),
];
export const shotFile = ({ size, theme, state }) => `${size}-${theme}-${state}.png`;
export const builds = (out) => readdirSync(join(out, 'runs')).filter((d) => existsSync(join(out, 'runs', d, 'result.json'))).sort().map((name) => ({ name, dir: join(out, 'runs', name), ...json(join(out, 'runs', name, 'result.json')) }));

// A plain picture in one grey
export function greyPicture(width, height, grey) {
  const part = (type, data) => {
    const body = Buffer.concat([Buffer.from(type, 'latin1'), data]), size = Buffer.alloc(4), sum = Buffer.alloc(4);
    size.writeUInt32BE(data.length); sum.writeUInt32BE(crc32(body));
    return Buffer.concat([size, body, sum]);
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width); head.writeUInt32BE(height, 4); head[8] = 8;
  const rows = Buffer.alloc((width + 1) * height, grey);
  for (let y = 0; y < height; y++) rows[y * (width + 1)] = 0;
  return Buffer.concat([Buffer.from('\x89PNG\r\n\x1a\n', 'latin1'), part('IHDR', head), part('IDAT', deflateSync(rows)), part('IEND', Buffer.alloc(0))]);
}

async function shoot(browser, url, to) {
  const seen = { errors: [], outside: [], blank: false };
  let text = '';
  for (const size of Object.keys(SIZES)) for (const theme of THEMES) {
    const [width, height] = SIZES[size];
    const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme });
    await context.route(/^(https?|wss?):/, (route) => { seen.outside.push(route.request().url()); return route.abort(); });
    const page = await context.newPage();
    page.on('pageerror', (e) => seen.errors.push(String(e.message)));
    await page.goto(url, { timeout: 30_000 });
    // Once down and up, so that pictures and parts that load on scrolling are there, for everybody alike
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
    await page.waitForTimeout(500);
    if (!text) {
      text = await page.content();
      seen.blank = await page.evaluate(() => !document.body?.innerText.trim() && !document.querySelector('img, svg, canvas, video'));
    }
    for (const shot of SHOTS.filter((s) => s.size === size && s.theme === theme)) {
      if (shot.state === 'large') await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await page.screenshot({ path: join(to, shotFile(shot)), fullPage: shot.state !== 'first', animations: 'disabled' });
    }
    await context.close();
  }
  return { seen: { ...seen, errors: [...new Set(seen.errors)], outside: [...new Set(seen.outside)] }, text };
}

if (isMain(import.meta.url)) {
  const usage = 'Usage: node evals/kit/capture.mjs <out folder of run.mjs> [--fake]';
  const o = options(process.argv.slice(2), { switches: ['fake'], usage });
  if (o._.length !== 1 || !existsSync(join(o._[0], 'runs'))) stop(usage);
  const out = resolve(o._[0]), all = builds(out).filter((b) => b.page);
  const { browser, reason } = o.fake ? {} : await launch();
  if (!o.fake && !browser) stop(`Not checked on screen: ${reason}. No picture was made.`, NOT_CHECKED);
  for (const [i, b] of all.entries()) {
    const to = join(out, 'shots', b.name);
    mkdirSync(to, { recursive: true });
    if (o.fake) {
      for (const shot of SHOTS) writeFileSync(join(to, shotFile(shot)), greyPicture(SIZES[shot.size][0] / 10, 80, shot.theme === 'dark' ? 30 + i : 200 + i));
      writeFileSync(join(to, 'screen.json'), '{ "fake": true }\n');
      continue;
    }
    let screen;
    try {
      const { seen, text } = await shoot(browser, pathToFileURL(join(b.dir, 'work', b.page)).href, to);
      writeFileSync(join(to, 'page.html'), text);
      screen = seen;
    } catch (e) { screen = { failed: String(e.message).split('\n')[0] }; }
    writeFileSync(join(to, 'screen.json'), `${JSON.stringify(screen, null, 2)}\n`);
    console.log(`${b.name}: ${screen.failed ? `no pictures (${screen.failed})` : `${SHOTS.length} pictures${screen.blank ? ', but the page is blank' : ''}`}`);
  }
  await browser?.close();
  console.log(`${all.length} pages × ${SHOTS.length} pictures${o.fake ? ', made up: nothing was looked at' : ''}`);
}
