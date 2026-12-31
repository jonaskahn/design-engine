// design-engine · probe · axe
// axe-core, the well-known accessibility checker, when the project already has it: run in every state of the probe, so also
// with the menu and the dialog open. Nothing is ever downloaded. Its results are data: the probe's own levels decide what counts.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';

export const MISSING = 'not installed';
export const BLIND = "axe can't see the order of focus or whether focus is visible: walk the screen by keyboard";

// { source, version } from the first folder whose own packages hold axe-core, or null. Not from this skill, not global.
export function findAxe(dirs) {
  for (const dir of dirs.filter(Boolean)) {
    try {
      const find = createRequire(join(resolve(dir), 'x.js')), file = find.resolve('axe-core/axe.min.js');
      return { source: readFileSync(file, 'utf8'), version: JSON.parse(readFileSync(find.resolve('axe-core/package.json'), 'utf8')).version };
    } catch { /* the next folder */ }
  }
  return null;
}

// Runs in the page, after axe itself was put there. [{ id, impact, help, els: [{ sel, target }] }], `sel` as in our own findings
export async function runAxeInPage(scope) {
  const { path = null } = globalThis[Symbol.for('design-engine.probe')] || {};
  const run = globalThis.axe.run((scope && document.querySelector(scope)) || document, { resultTypes: ['violations'] });
  let late;
  const { violations } = await Promise.race([run, new Promise((_, no) => { late = setTimeout(() => no(new Error('no answer after 20 s')), 20000); })]).finally(() => clearTimeout(late));
  return violations.map((v) => ({
    id: v.id, impact: v.impact, help: v.help,
    els: v.nodes.map((n) => {
      const sel = n.target.flat().join(' ');
      let el = null;
      // a target inside a frame or a shadow root is a list; only a plain one can be looked up here
      if (n.target.length === 1 && typeof n.target[0] === 'string') try { el = document.querySelector(n.target[0]); } catch { /* not a selector */ }
      return { sel: (el && path && path(el)) || sel, target: sel };
    }),
  }));
}

// what one state gave: [{ id, impact, help, el, where }], or { failed }
export async function askAxe(page, axe, scope, where) {
  try {
    await page.evaluate(axe.source);
    return (await page.evaluate(runAxeInPage, scope)).flatMap((v) => v.els.map((e) => ({ id: v.id, impact: v.impact, help: v.help, el: e.sel, target: e.target, where })));
  } catch (e) { return { failed: String(e.message).split('\n')[0].slice(0, 100), where }; }
}

// axe rules that ask what one of our checks asks: a fault both find is ours, at our level
const OURS = { 'color-contrast': 'contrast', 'target-size': 'target' };
// each fault once, with every state it shows in
export function mergeAxe(axe, seen, findings) {
  if (!axe) return { state: MISSING };
  const taken = new Set(findings.flatMap((f) => [].concat(f.where || []).map((w) => `${f.check}|${f.el}|${w}`)));
  const by = new Map(), failed = [];
  for (const s of seen) {
    if (s.failed) { failed.push(s); continue; }
    if (OURS[s.id] && taken.has(`${OURS[s.id]}|${s.el}|${s.where}`)) continue;
    const k = `${s.id}|${s.target}`, was = by.get(k);
    if (!was) by.set(k, { id: s.id, impact: s.impact, help: s.help, el: s.el, where: [s.where] });
    else if (!was.where.includes(s.where)) was.where.push(s.where);
  }
  return { state: 'ran', version: axe.version, findings: [...by.values()], failed };
}

// the lines of summary.md
export function axeLines(a) {
  if (!a) return [];
  if (a.state === MISSING) return ['', `axe: ${MISSING} in the project. The probe never downloads it.`];
  const out = ['', `axe ${a.version}: ${a.failed.length ? `did not finish in ${a.failed.length} state(s), ` : ''}${a.findings.length ? `${a.findings.length} found (data, not counted; judge each by our own rules)` : a.failed.length ? 'nothing to show from the rest' : 'nothing found in what was open'}. ${BLIND}.`];
  for (const f of a.findings) out.push(`- axe ${f.id}${f.impact ? ` (${f.impact})` : ''} · ${f.el}: ${f.help} (${f.where.join('; ')})`);
  for (const f of a.failed) out.push(`- axe did not finish: ${f.failed} (${f.where})`);
  return out;
}
