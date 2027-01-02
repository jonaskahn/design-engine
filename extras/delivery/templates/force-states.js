// Component page only, never the app. Shows hover, focus and pressed without a pointer: each rule of the app's own
// stylesheets with :hover, :focus-visible or :active gets a twin with [data-force~=hover], [data-force~=focus] or
// [data-force~=pressed], right behind it in the same layer and media query. A twin is made from the real rule, so it
// can't drift from it. Out of reach: sheets from another origin, styles inside a shadow root, the browser's own ring.
// not the escaped colon in a class name like .dark\:hover\:bg-teal
const STATES = [[/(?<!\\):hover\b/g, 'hover'], [/(?<!\\):focus-visible\b/g, 'focus'], [/(?<!\\):active\b/g, 'pressed']];

// every selector with one state forced, or null when the rule has none of them
export function twin(selector) {
  if (/data-force|:not\([^)]*:(?:hover|focus-visible|active)\b/.test(selector)) return null;
  const made = STATES.filter(([real]) => selector.search(real) >= 0).map(([real, name]) => selector.replace(real, `[data-force~=${name}]`));
  return made.length ? made.join(', ') : null;
}

function twins(holder) {
  for (let i = holder.cssRules.length - 1; i >= 0; i--) {
    const rule = holder.cssRules[i], forced = rule.selectorText && twin(rule.selectorText);
    if (rule.cssRules?.length && rule.insertRule) twins(rule);
    if (forced) holder.insertRule(forced + rule.cssText.slice(rule.cssText.indexOf('{') - 1), i + 1);
  }
}

const done = new WeakSet();
export function forceStates() {
  for (const sheet of [...document.styleSheets, ...document.adoptedStyleSheets]) {
    if (done.has(sheet)) continue;
    try { twins(sheet); done.add(sheet); } catch { /* another origin, or still loading: the next call tries again */ }
  }
}

// data-force-on="hover .row" on a wrapper: for a part that takes no attribute from outside. The first match gets it.
function reach() {
  for (const el of document.querySelectorAll('[data-force-on]')) {
    const [, state, inner] = /^(\w+)\s+(.+)$/.exec(el.dataset.forceOn) ?? [];
    if (inner) el.querySelector(inner)?.setAttribute('data-force', state);
  }
}

// Call once, after the page is mounted. Styles that load or change later get their twins too.
export function watchStates() {
  forceStates();
  requestAnimationFrame(reach);
  addEventListener('load', forceStates);
  new MutationObserver(forceStates).observe(document.head, { childList: true, subtree: true, characterData: true });
}
