// design-engine · probe · errors
// Script errors and files that did not load. They are listed, not counted: a missing font is worth knowing and says
// little about the design. One case counts: the page stays empty because of it (run.mjs → Hard `script`).

// Runs in the page, after it settled: pictures that arrived broken, fonts that failed, with every address each could come from.
export async function brokenFilesInPage() {
  const soon = (p, late) => Promise.race([p, new Promise((r) => setTimeout(() => r(late), 1000))]);
  const out = [];
  for (const img of document.images) {
    if (!img.currentSrc || !img.complete || img.naturalWidth) continue;
    // an SVG without a size has no natural width either: only decoding tells
    if (await soon(img.decode().then(() => false, () => true), false)) out.push({ kind: 'image', url: img.currentSrc });
  }
  if (!document.fonts) return out;
  await soon(document.fonts.ready.then(() => true), true);
  const from = {};
  for (const sheet of document.styleSheets) {
    try {
      for (const r of sheet.cssRules) {
        if (!(r instanceof CSSFontFaceRule)) continue;
        const name = r.style.getPropertyValue('font-family').replace(/["']/g, '').trim();
        for (const [, , url] of r.style.getPropertyValue('src').matchAll(/url\((["']?)(.*?)\1\)/g)) (from[name] ||= []).push(new URL(url, sheet.href || document.baseURI).href);
      }
    } catch { /* a cross-origin sheet can't be read */ }
  }
  for (const f of document.fonts) if (f.status === 'error') { const name = f.family.replace(/["']/g, '').trim(); out.push({ kind: 'font', name, urls: from[name] || [] }); }
  return out;
}

// what the browser reports while the page lives, in order; call it before the first goto.
// `net`: what the probe itself switched off or made fail (run.mjs → act), which is no fault of the page
export function listen(page, net = { offline: false, failed: new Set() }) {
  const heard = [];
  page.on('pageerror', (e) => heard.push({ kind: 'script error', text: String((e && e.message) || e), from: String((e && e.stack) || '') }));
  page.on('requestfailed', (r) => { if (!net.offline) heard.push({ kind: r.resourceType(), url: r.url(), why: (r.failure() && r.failure().errorText) || '' }); });
  page.on('response', (r) => { if (r.status() >= 400 && !(r.status() === 500 && net.failed.has(r.url()))) heard.push({ kind: r.request().resourceType(), url: r.url(), why: String(r.status()) }); });
  return heard;
}

// trackers, ads and browser extensions: not the app's own fault
const NOISE = /^(?:chrome|moz|safari-web)-extension:|^https?:\/\/(?:[\w-]+\.)*(?:google-analytics|googletagmanager|googlesyndication|googleadservices|doubleclick|google\.com\/ads|facebook\.(?:com|net)|hotjar|clarity\.ms|segment\.(?:io|com)|mixpanel|amplitude|fullstory|plausible\.io|matomo|posthog|heap(?:analytics)?|sentry(?:-cdn)?\.(?:io|com)|bugsnag|datadoghq|newrelic|nr-data|intercom(?:cdn)?|hs-(?:scripts|analytics)|adnxs|adsrvr|criteo|taboola|outbrain|tiktok|linkedin|licdn|bing)\b/i;
const NAME = { image: 'picture', font: 'font', script: 'script', stylesheet: 'stylesheet', document: 'page' };
const place = (url, page) => { try { const u = new URL(url), here = new URL(page); return (u.host === here.host ? '' : u.host) + u.pathname; } catch { return String(url).slice(0, 80); } };

// { kind, msg, count, stops }, each different message once; `stops`: it can leave a page empty
export function faults(heard, files = [], page = '') {
  const by = new Map();
  const add = (kind, msg, stops = false) => { const k = `${kind}|${msg}`; by.set(k, { kind, msg, count: (by.get(k)?.count || 0) + 1, stops }); };
  const seen = new Set();
  for (const h of heard) {
    if (h.kind === 'script error') {
      const at = (h.from.match(/[a-z-]+:\/\/[^\s)]+/i) || [''])[0];
      if (!NOISE.test(at)) add('script', h.text.split('\n')[0].slice(0, 160), true);
      continue;
    }
    // a request that a new page cut off is no fault, and nobody asked for a favicon
    if (NOISE.test(h.url) || h.kind === 'ping' || /ERR_ABORTED/.test(h.why) || /\/favicon\.ico$/.test(h.url.split(/[?#]/)[0])) continue;
    seen.add(h.url);
    add(NAME[h.kind] || 'file', `${place(h.url, page)} did not load (${h.why})`, h.kind === 'script');
  }
  // a sheet of another site doesn't say where its fonts come from: a font request that failed is then the same fault
  const noFont = heard.some((h) => h.kind === 'font');
  // the page's own view adds what no request shows: a file that came and can't be read
  for (const f of files) {
    if (f.kind === 'image' && !seen.has(f.url) && !NOISE.test(f.url)) add('picture', `${f.url.startsWith('data:') ? 'a data: picture' : place(f.url, page)} can't be shown`);
    if (f.kind === 'font' && !(f.urls.length ? f.urls.some((u) => seen.has(u)) : noFont)) add('font', `${f.name} can't be used`);
  }
  return [...by.values()];
}
