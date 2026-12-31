#!/usr/bin/env node
// design-engine · measure
// Collects the rendered values the comfort rules need (computed padding, font size, line height,
// text and background colors, group gaps) from a running page and writes measures.json for
// `slop-scan.mjs --measures measures.json` (rules/comfort.md, extras/checks/verify.md → Rendered comfort).
//
// Usage: node measure.mjs <url|file.html> [out.json] [--width 1280] [--viewports [320,360,...]] [--regions] [--widths 320,768,1280] [--scope <css selector>] [--first-view [--lead <selector>] [--idea <selector>]]
//   --width    the viewport width for the comfort, target and overflow measures (a preview of a native screen:
//              its device width, e.g. 402). Default 1280.
// Also records, for slop-scan's ◐ rendered-target and content-overflow:
//   target    each control's drawn size and hit area (a positioned ::before/::after larger than the box counts),
//             with the platform from the nearest [data-platform] ancestor (ios, android, web), if any;
//   overflow  text wider than its box with no ellipsis, and children that stick out of a control.
//   --viewports  also loads the page at each width of the web device set (platforms/web/responsive.md → Device set),
//              or at the widths given (`--viewports 320,360,768`), and records for slop-scan:
//     page     the page's scroll width at that viewport (◐ page-overflow: sideways scroll);
//     line     characters per line of running text (◐ long-line on large screens);
//     overflow text wider than its box, as above, tagged with the width.
//   --regions  also records the boxes of the page regions (header, nav, main, aside, footer, landmark roles,
//              [data-region]) at each width, for `slop-scan.mjs --baseline` (extras/checks/verify.md → Layout drift),
//              and counts the rows, numbers and actions that are whole in the first view (◐ first-view-loss).
//   --first-view prints and records eight facts, most about what shows before scrolling, laptop 1280 × 720 and phone 390 × 844:
//              the page headline against its largest section heading, the filled buttons with their words, the length in screens,
//              the size of the deciding value (--lead <selector>), whether the special idea is in view (--idea <selector>),
//              the biggest empty piece in a panel, and the strong colors with their share. Facts, no grade (first-view.mjs).
//   --scope    the part being changed: regions inside it are marked `inside`, regions holding it `contains`.
// Needs Playwright and a browser: its own, or the installed Chrome or Edge (browser.mjs). Without one it says so and exits 3. The scanner itself needs nothing.
import { launch, notFilledIn } from './browser.mjs';
import { facts, inPage, say, strongColors } from './first-view.mjs';
import { decodePng } from './probe/png.mjs';
import { writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const argv = process.argv.slice(2);
const flag = (name) => { const i = argv.indexOf(name); return i < 0 ? null : argv.splice(i, 2)[1]; };
const regionsOn = argv.includes('--regions') && argv.splice(argv.indexOf('--regions'), 1);
const widths = (flag('--widths') || '320,768,1280').split(',').map(Number).filter(Boolean);
const scope = flag('--scope');
const firstView = argv.includes('--first-view') && argv.splice(argv.indexOf('--first-view'), 1);
const lead = flag('--lead'), idea = flag('--idea');
const width0 = Number(flag('--width')) || 1280;
// the web device set (platforms/web/responsive.md → Device set): reflow floor, phone, tablet portrait and landscape,
// desktop small, medium and large, and a wide check
const DEVICE_SET = [[320, 568], [360, 800], [768, 1024], [1024, 768], [1280, 720], [1536, 864], [1920, 1080], [2560, 1600]];
const vpArg = argv.includes('--viewports') ? (argv[argv.indexOf('--viewports') + 1] || '') : null;
let viewports = null;
if (vpArg !== null) {
  const given = /^\d+(,\d+)*$/.test(vpArg) ? vpArg.split(',').map(Number) : null;
  argv.splice(argv.indexOf('--viewports'), given ? 2 : 1);
  viewports = given ? given.map((w) => [w, (DEVICE_SET.find(([x]) => x === w) || [w, 900])[1]]) : DEVICE_SET;
}
const [target, out = 'measures.json'] = argv;
const url = /^[a-z]+:/i.test(target) || !existsSync(target) ? target : pathToFileURL(resolve(target)).href;
const { browser, name, reason } = await launch();
if (!browser) { console.error(`Not checked on screen: ${reason}. Nothing was measured.`); process.exit(3); }
const page = await browser.newPage({ viewport: { width: width0, height: 800 } });
await page.goto(url);
const holes = await notFilledIn(page);
if (holes) { console.error(`Not checked on screen: ${holes}. Nothing was measured.`); await browser.close(); process.exit(3); }
const items = await page.evaluate(() => {
  const px = (v) => parseFloat(v) || 0;
  // null over a picture or a gradient: there is no one color to compare with
  const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const { backgroundColor: c, backgroundImage: i } = getComputedStyle(e); if (i && i !== 'none') return null; if (c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c; } return 'rgb(255, 255, 255)'; };
  const label = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : '');
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const box = (cs) => cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || ['Top', 'Right', 'Bottom', 'Left'].some((s) => px(cs[`border${s}Width`]) > 0);
  const out = [];
  const pad = (cs) => ['Top', 'Right', 'Bottom', 'Left'].map((s) => px(cs[`padding${s}`]));
  for (const el of document.querySelectorAll('button, input:not([type=hidden]), select, textarea, td, th, [class*=card], [class*=panel], dialog, [class*=chip], [class*=badge], [class*=tag], [class*=pill]')) {
    if (!visible(el)) continue;
    const cs = getComputedStyle(el), cls = String(el.className || '');
    const kind = /chip|badge|tag|pill/i.test(cls) ? 'chip' : /^(button|input|select|textarea)$/i.test(el.tagName) ? 'control' : /^(td|th)$/i.test(el.tagName) ? 'cell' : 'card';
    if ((kind === 'card' || kind === 'chip') && !box(cs)) continue;
    out.push({ kind, el: label(el), where: location.pathname, padding: pad(cs), fixedHeight: kind === 'control' && cs.height !== 'auto' });
  }
  for (const el of document.querySelectorAll('p, li, td, dd, blockquote, label')) {
    if (!visible(el) || (el.textContent || '').trim().length < 20) continue;
    const cs = getComputedStyle(el);
    const fs = px(cs.fontSize), lh = cs.lineHeight === 'normal' ? fs * 1.2 : px(cs.lineHeight);
    out.push({ kind: 'text', el: label(el), where: location.pathname, fontSize: fs, lineHeight: lh, body: el.tagName !== 'LABEL', color: cs.color, background: bgOf(el) });
  }
  const platformOf = (el) => el.closest('[data-platform]')?.dataset.platform?.toLowerCase() || null;
  const inText = (el) => el.tagName === 'A' && el.parentElement && /^(P|LI|TD|DD|BLOCKQUOTE|SPAN)$/.test(el.parentElement.tagName) && (el.parentElement.textContent || '').trim().length > (el.textContent || '').trim().length + 20;
  for (const el of document.querySelectorAll('button, a[href], [role=button], [role=tab], [role=switch], [role=checkbox], [role=radio], [role=menuitem], input:not([type=hidden]):not([type=range]), select, summary')) {
    if (!visible(el) || inText(el) || el.closest('[aria-hidden=true], [inert]')) continue;
    const r = el.getBoundingClientRect();
    let hw = r.width, hh = r.height;
    for (const pseudo of ['::before', '::after']) {
      const cs = getComputedStyle(el, pseudo);
      if (cs.content === 'none' || cs.position !== 'absolute') continue;
      const side = (v) => (v === 'auto' ? 0 : px(v));
      hw = Math.max(hw, r.width + Math.max(0, -side(cs.left)) + Math.max(0, -side(cs.right)), px(cs.width));
      hh = Math.max(hh, r.height + Math.max(0, -side(cs.top)) + Math.max(0, -side(cs.bottom)), px(cs.height));
    }
    out.push({ kind: 'target', el: label(el), where: location.pathname, size: [r.width, r.height].map(Math.round), hit: [hw, hh].map(Math.round), platform: platformOf(el) });
  }
  for (const el of document.querySelectorAll('button, a, label, li, td, th, h1, h2, h3, h4, h5, h6, p, span, [role=button], [role=tab], [class*=btn], [class*=chip], [class*=tag], [class*=pill], [class*=badge], [class*=title]')) {
    if (!visible(el) || !el.clientWidth || !(el.textContent || '').trim()) continue;
    const cs = getComputedStyle(el);
    if (/auto|scroll/.test(cs.overflowX) || cs.textOverflow === 'ellipsis') continue;
    const by = el.scrollWidth - el.clientWidth;
    if (by > 1) { out.push({ kind: 'overflow', el: label(el), where: location.pathname, by, clipped: /hidden|clip/.test(cs.overflowX), text: el.textContent.trim().slice(0, 40), platform: platformOf(el) }); continue; }
    if (!/^(BUTTON)$/.test(el.tagName) && !/btn|chip|tag|pill|badge/i.test(String(el.className || ''))) continue;
    const r = el.getBoundingClientRect();
    for (const c of el.children) {
      const cr = c.getBoundingClientRect();
      if (cr.width <= 0) continue;
      const stick = Math.max(r.left - cr.left, cr.right - r.right, r.top - cr.top, cr.bottom - r.bottom);
      if (stick > 1) { out.push({ kind: 'overflow', el: label(el), where: location.pathname, by: Math.round(stick), clipped: /hidden|clip/.test(cs.overflowX), text: `child ${label(c)} sticks out`, platform: platformOf(el) }); break; }
    }
  }
  const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  const gaps = (els) => els.slice(1).map((e, i) => Math.max(0, e.getBoundingClientRect().top - els[i].getBoundingClientRect().bottom));
  for (const c of document.querySelectorAll('form, fieldset, section, main, [role=group]')) {
    const groups = [...c.children].filter((g) => visible(g) && g.children.length >= 2);
    if (groups.length < 2) continue;
    const within = median(groups.flatMap((g) => gaps([...g.children].filter(visible))));
    const between = median(gaps(groups));
    if (within > 0) out.push({ kind: 'group', el: label(c), where: location.pathname, within, between });
  }
  return out;
});
if (viewports) {
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(250);
    items.push(...await page.evaluate((width) => {
      const px = (v) => parseFloat(v) || 0;
      const label = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : '');
      const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const out = [];
      const doc = document.scrollingElement || document.documentElement;
      let widest = null, far = innerWidth;
      for (const el of document.body.querySelectorAll('*')) { const r = el.getBoundingClientRect(); if (r.right > far + 1 && visible(el)) { far = r.right; widest = label(el); } }
      out.push({ kind: 'page', where: location.pathname, width, scrollWidth: doc.scrollWidth, widest });
      for (const el of document.querySelectorAll('p, li, dd, blockquote')) {
        if (!visible(el) || (el.textContent || '').trim().length < 160) continue;
        const cs = getComputedStyle(el);
        // about 0.5em per character for Latin text: a readable estimate, not a count
        const chars = Math.round(el.clientWidth / (px(cs.fontSize) * 0.5));
        out.push({ kind: 'line', el: label(el), where: location.pathname, width, chars, platform: el.closest('[data-platform]')?.dataset.platform?.toLowerCase() || null });
      }
      for (const el of document.querySelectorAll('button, a, label, th, h1, h2, h3, [role=button], [role=tab], [class*=btn], [class*=chip], [class*=tag], [class*=pill], [class*=badge], [class*=title]')) {
        if (!visible(el) || !el.clientWidth || !(el.textContent || '').trim()) continue;
        const cs = getComputedStyle(el);
        if (/auto|scroll/.test(cs.overflowX) || cs.textOverflow === 'ellipsis') continue;
        const by = el.scrollWidth - el.clientWidth;
        if (by > 1) out.push({ kind: 'overflow', el: label(el), where: location.pathname, width, by, clipped: /hidden|clip/.test(cs.overflowX), text: el.textContent.trim().slice(0, 40) });
      }
      return out;
    }, width));
  }
}
if (regionsOn) {
  for (const width of widths) {
    await page.setViewportSize({ width, height: 800 });
    await page.waitForTimeout(250);
    items.push(...await page.evaluate(({ width, scope }) => {
      const scoped = scope ? [...document.querySelectorAll(scope)] : [];
      const seen = new Map();
      const out = [];
      for (const el of document.querySelectorAll('header, nav, main, aside, footer, [role=banner], [role=navigation], [role=main], [role=complementary], [role=contentinfo], [data-region]')) {
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        const name = el.dataset.region || el.getAttribute('role') || el.tagName.toLowerCase() + (el.id ? `#${el.id}` : typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '');
        const n = (seen.get(name) || 0) + 1; seen.set(name, n);
        const s = scoped.some((x) => x === el || x.contains(el)) ? 'inside' : scoped.some((x) => el.contains(x)) ? 'contains' : null;
        const pos = getComputedStyle(el).position;
        out.push({ kind: 'region', key: n > 1 ? `${name}[${n}]` : name, where: location.pathname, width, box: [r.left + scrollX, r.top + scrollY, r.width, r.height].map(Math.round), sticky: pos === 'sticky' || pos === 'fixed', scope: s });
      }
      // whole in the first view, so nobody has to scroll for it
      const inView = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top + scrollY >= 0 && r.bottom + scrollY <= innerHeight && r.left < innerWidth && getComputedStyle(el).visibility !== 'hidden'; };
      const count = (selector, keep = () => true) => [...document.querySelectorAll(selector)].filter((el) => inView(el) && keep(el)).length;
      out.push({
        kind: 'view', where: location.pathname, width, height: innerHeight,
        rows: count('tbody tr, table > tr, [role=row], [role=listitem], [role=option], ul > li, ol > li', (el) => !el.closest('nav, header, footer') && !el.querySelector('th[scope=col], [role=columnheader], li, tr')),
        numbers: count('body *', (el) => !el.children.length && /^[\s€$£¥₫+−–-]*\d[\d.,:/\s]*(?:%|[^\d\s]{1,4})?\s*$/.test(el.textContent || '')),
        actions: count('button, a[href], [role=button], [role=tab], [role=switch], input:not([type=hidden]), select, textarea, summary'),
      });
      return out;
    }, { width, scope }));
  }
}
if (firstView) {
  for (const [width, height] of [[1280, 720], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(250);
    const f = facts(await page.evaluate(inPage, { lead, idea })), img = decodePng(await page.screenshot()), colors = img && strongColors(img);
    items.push({ kind: 'first-view', width, height, ...f, colors });
    console.log(say(width, f, colors));
  }
}
writeFileSync(out, JSON.stringify({ page: url, items }, null, 2));
console.log(`${items.length} measures -> ${out} (${name})`);
await browser.close();
