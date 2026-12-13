#!/usr/bin/env node
// design-engine · measure
// Collects the rendered values the comfort rules need (computed padding, font size, line height,
// text and background colors, group gaps) from a running page and writes measures.json for
// `slop-scan.mjs --measures measures.json` (_shared/craft/comfort.md, _shared/quality/verify.md → Rendered comfort).
//
// Usage: node measure.mjs <url> [out.json]
// Needs Playwright (the web check in verification.md already uses it). The scanner itself needs nothing.
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';

const [url, out = 'measures.json'] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto(url);
const items = await page.evaluate(() => {
  const px = (v) => parseFloat(v) || 0;
  const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c; } return 'rgb(255, 255, 255)'; };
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
writeFileSync(out, JSON.stringify({ page: url, items }, null, 2));
console.log(`${items.length} measures -> ${out}`);
await browser.close();
