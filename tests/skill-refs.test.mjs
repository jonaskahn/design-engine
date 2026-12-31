// Every path a skill file cites must resolve from the skill root, every `path → Heading`
// anchor must name a real heading, and the load batches (SKILL.md for stage 1, each mode file for the rest)
// must name real files that agree with what each mode file uses.
import test from 'node:test';
import { core, full, root } from './edition.mjs';
import { MODES, stages } from './routes.mjs';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const skill = full();
const FOLDERS = ['intake', 'modes', 'rules', 'direction', 'elements', 'products', 'platforms', 'checks', 'delivery', 'scripts', 'extras'];
const PATH = new RegExp(`^(SKILL\\.md|(?:${FOLDERS.join('|')})/[\\w./-]+\\.(?:md|mjs|json))$`);
const ARROW = ' → ';

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (name.endsWith('.md')) out.push(full);
  }
  return out;
}

// Lines outside fenced code blocks, with their 1-based numbers.
function prose(text) {
  const lines = [];
  let fence = false;
  text.split('\n').forEach((line, i) => {
    if (/^\s*(`{3,}|~{3,})[^`]*$/.test(line)) { fence = !fence; return; }
    if (!fence) lines.push({ line, n: i + 1 });
  });
  return lines;
}

const clean = (s) => s.replace(/[*`_]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const headingCache = new Map();
function headings(file) {
  if (!headingCache.has(file)) {
    const list = [];
    for (const { line } of prose(readFileSync(file, 'utf8'))) {
      const m = /^#{1,6}\s+(.+?)\s*#*\s*$/.exec(line);
      if (m) {
        const h = clean(m[1]);
        list.push(h, h.replace(/^\d+[.)]\s*/, ''));
      }
    }
    headingCache.set(file, list);
  }
  return headingCache.get(file);
}

// Exact anchor (written inside the backticks) or anchor text running on after the backticks:
// then a heading must be a prefix of the text, ending at a non-word character.
function anchorOk(file, anchor, exact) {
  const a = clean(anchor);
  return headings(file).some((h) => h && (exact
    ? a === h
    : a === h || (a.startsWith(h) && /^[^\p{L}\p{N}]/u.test(a.slice(h.length)))));
}

// All backtick spans with the text that follows each one on the same line.
function refs(file) {
  const found = [];
  for (const { line, n } of prose(readFileSync(file, 'utf8'))) {
    for (const m of line.matchAll(/`([^`]+)`/g)) {
      const parts = m[1].split(ARROW).map((p) => p.trim());
      const path = parts[0];
      if (!PATH.test(path)) continue;
      let anchor = parts[1] ?? null;
      let exact = anchor !== null;
      if (!exact) {
        const after = line.slice(m.index + m[0].length);
        const tail = /^\s*→\s*(?!`)([^→|]+)/.exec(after);
        if (tail) anchor = tail[1].split(/\s→\s/)[0];
      }
      found.push({ path, anchor, exact, where: `${relative(skill, file)}:${n}` });
    }
  }
  return found;
}

const files = walk(skill);
const all = files.flatMap(refs);

test('every skill path cited in a skill file resolves from the skill root', () => {
  const missing = all.filter((r) => !existsSync(join(skill, r.path)))
    .map((r) => `${r.where}  ${r.path}`);
  assert.deepEqual([...new Set(missing)], []);
});

test('every path → Heading anchor names a real heading in that file', () => {
  const bad = all
    .filter((r) => r.anchor && r.path.endsWith('.md') && existsSync(join(skill, r.path)))
    .filter((r) => !anchorOk(join(skill, r.path), r.anchor, r.exact))
    .map((r) => `${r.where}  ${r.path} → ${r.anchor.trim().slice(0, 40)}`);
  assert.deepEqual([...new Set(bad)], []);
});

test('every command names the skill folder, so it runs from the user\'s project', () => {
  const bare = files.flatMap((f) => readFileSync(f, 'utf8').split('\n').map((line, i) => ({ line, where: `${relative(skill, f)}:${i + 1}` })))
    .filter(({ line }) => /(^|[^/])node scripts\//.test(line)).map((x) => x.where);
  assert.deepEqual(bare, []);
});

// SKILL.md sections by their ## heading.
const skillText = readFileSync(join(skill, 'SKILL.md'), 'utf8');
function section(text, title) {
  const start = text.indexOf(`\n## ${title}\n`);
  if (start < 0) return '';
  const next = text.indexOf('\n## ', start + 1);
  return text.slice(start, next < 0 ? undefined : next);
}
const pathsIn = (text) => [...text.matchAll(/`([^`]+)`/g)]
  .map((m) => m[1].split(ARROW)[0].trim()).filter((p) => PATH.test(p));
const batches = section(skillText, 'Load batches');
const profiles = section(skillText, 'App type and targets');

test('SKILL.md keeps its frontmatter and size limits', () => {
  const front = /^---\n([\s\S]+?)\n---\n/.exec(skillText);
  assert.ok(front, 'frontmatter');
  assert.match(front[1], /^name: design-engine$/m);
  const description = /^description: (.+)$/m.exec(front[1]);
  assert.ok(description && description[1].length <= 640, 'description of core at most 640 characters');
  // some hosts cut it after about 60 characters: what starts the skill comes first
  for (const word of ['design', 'redesign', 'fix', 'review', 'UI', 'screen', 'page', 'app']) assert.match(description[1].slice(0, 60), new RegExp(`\\b${word}\\b`, 'i'));
  assert.doesNotMatch(description[1], /: |\s#/, 'the description stays plain YAML: no ": " or " #", or installers skip the skill');
  assert.match(front[1], /^license: \S+/m);
  assert.match(front[1], /^ {2}version: "\d+\.\d+\.\d+"$/m);
  assert.ok(skillText.split('\n').length < 500, 'SKILL.md under 500 lines');
  assert.ok(batches.length > 0, 'SKILL.md has a Load batches section');
});

// A skill is its own slash command: a command file with its name would leave two parts answering to one name.
test('core and full each describe what they hold', () => {
  const said = /^description: (.+)$/m.exec(skillText)[1], file = readFileSync(join(root, 'extras/description.txt'), 'utf8'), more = file.trimEnd();
  assert.equal(file, `${more}\n`);
  assert.match(more, /^[\x20-\x7e]{641,800}$/, 'one line of plain letters, 800 at most (hosts allow 1,024)');
  assert.doesNotMatch(more, /: |\s#/, 'plain YAML too');
  assert.equal(more.slice(0, 60), said.slice(0, 60), 'both start with the same words');
  assert.doesNotMatch(said, /e-?mail|GNOME|KDE|\bQt\b|brand|edition|plugin|extras/i, 'core promises nothing that only the full edition has');
  // word in the text of full, and the file that keeps the promise
  for (const [word, path] of [['email', 'products/email.md'], ['GNOME', 'platforms/gnome/look.md'], ['KDE', 'platforms/kde/look.md'], ['Qt', 'platforms/qt/look.md'], ['Live Activities', 'platforms/ios/surfaces.md'], ['widgets', 'platforms/android/surfaces.md'], ['known brand', 'references/index.md'], ['real browser', 'scripts/probe/run.mjs'], ['file for each component', 'delivery/library.md']]) {
    assert.ok(more.includes(word), word);
    assert.ok(existsSync(join(root, 'extras', path)), path);
  }
  for (const [word, path] of [['TV', 'platforms/tv/look.md'], ['games', 'products/game.md'], ['terminals', 'products/terminal-app.md'], ['browser extensions', 'products/hosted-app.md'], ['next screen', 'modes/tune.md'], ['compare versions', 'direction/versions.md'], ['screenshot', 'modes/mirror.md'], ['new look', 'modes/reshape.md'], ['critique', 'modes/review.md'], ['stress-test', 'checks/stress.md'], ['ready to ship', 'checks/finish.md']]) {
    for (const text of [said, more]) assert.ok(text.includes(word), word);
    assert.ok(existsSync(join(core, path)), path);
  }
});

test('the plugin declares the skill alone, with no unknown field and no second /design-engine', () => {
  const plugin = JSON.parse(readFileSync(join(root, '.claude-plugin/plugin.json'), 'utf8'));
  assert.deepEqual(Object.keys(plugin).sort(), ['author', 'description', 'displayName', 'name', 'skills', 'version']);
  assert.deepEqual(plugin.skills, ['./skills/design-engine']);
  assert.ok(existsSync(join(root, '.claude-plugin/icon.png')), 'the icon is found by its place');
  assert.equal(existsSync(join(root, 'commands')), false);
  assert.match(skillText, /^No request: ask in one line /m);
});

// The shared part of Load batches: bullets and case table, which count for every mode.
const shared = batches.split('\n### ')[0];
// one mode's batches: its stage 1 line and the Load section of its own file
const modeBatch = (mode) => pathsIn(stages(mode).map((s) => s.text).join('\n'));

// Placeholders (`platforms/<os>/look.md`, `extras/references/brands/<slug>.md`) match any one name.
const extrasIndex = readFileSync(join(skill, 'extras/index.md'), 'utf8');
const routedPatterns = [...prose(skillText), ...prose(extrasIndex), ...MODES.flatMap((m) => stages(m).map((s) => ({ line: s.text })))].flatMap(({ line }) => [...line.matchAll(/`([^`]+)`/g)]).map((m) => m[1].split(ARROW)[0].trim())
  .filter((p) => /^[\w<>./-]+\.md$/.test(p))
  .map((p) => new RegExp(`^${p.replace(/[.]/g, '\\.').replace(/<[^>]+>/g, '[\\w-]+')}$`));

test('SKILL.md, a mode\'s Load list or the extras index names every skill file, so none is unreachable', () => {
  const lost = files.map((f) => relative(skill, f))
    .filter((f) => f !== 'SKILL.md' && f !== 'extras/index.md' && !f.startsWith('extras/checks/review/prompts/'))
    .filter((f) => !routedPatterns.some((p) => p.test(f)));
  assert.deepEqual(lost, []);
});

test('a case file named per OS exists for every OS its row takes', () => {
  const OS = { iOS: 'ios', Android: 'android', macOS: 'macos', Windows: 'windows', GNOME: 'gnome', KDE: 'kde' };
  const missing = [], rows = extrasIndex.split('\n').filter((l) => /^\|.*platforms\/<os>\//.test(l));
  assert.ok(rows.length >= 3, 'rows with a file per OS');
  for (const row of rows) {
    const [, when, path] = row.split('|');
    const named = Object.keys(OS).filter((o) => when.includes(o));
    const none = /\(([^)]*): no file\)/.exec(when)?.[1] ?? '';
    const takes = (none || !named.length ? Object.keys(OS) : named).filter((o) => !none.includes(o));
    for (const o of takes) {
      const file = /`(extras\/platforms\/<os>\/[^`]+)`/.exec(path)[1].replace('<os>', OS[o]);
      if (!existsSync(join(skill, file))) missing.push(file);
    }
  }
  assert.deepEqual(missing, []);
});

test('every file in the batches and the profile tables exists', () => {
  const missing = [...new Set([...pathsIn(batches), ...MODES.flatMap(modeBatch), ...pathsIn(profiles)])]
    .filter((p) => !existsSync(join(skill, p)));
  assert.deepEqual(missing, []);
});

// Each mode file may cite only files its batches load (C12). Profile, surface,
// the shared batch files and the case table come with every route;
// reshape and mirror also take the batches of the modes they hand off to.
test('each mode file cites only files its load batches name', () => {
  const routed = new Set(pathsIn(profiles).concat(pathsIn(section(skillText, 'Surface')),
    pathsIn(shared), ['SKILL.md']));
  const handoff = { part: ['tune'], reshape: ['sketch'], mirror: ['sketch', 'tune', 'reshape'] };
  const outside = [];
  for (const mode of MODES) {
    const allowed = new Set([...routed, ...modeBatch(mode), ...(handoff[mode] || []).flatMap(modeBatch)]);
    for (const r of refs(join(skill, `modes/${mode}.md`))) {
      if (r.path.startsWith('modes/') || /^(extras\/)?scripts\//.test(r.path)) continue;
      if (!allowed.has(r.path)) outside.push(`${r.where}  ${r.path}`);
    }
  }
  assert.deepEqual([...new Set(outside)], []);
});

test('core works alone: it cites only core files and names extras in one place', () => {
  const coreFiles = walk(core);
  const missing = coreFiles.flatMap(refs).filter((r) => !existsSync(join(core, r.path))).map((r) => `${r.where}  ${r.path}`);
  assert.deepEqual(missing.filter((m) => !m.endsWith('extras/index.md')), []);
  const named = coreFiles.flatMap((f) => readFileSync(f, 'utf8').split('\n').map((l, i) => ({ l, where: `${relative(core, f)}:${i + 1}` })))
    .filter(({ l }) => l.includes('extras/')).map((x) => x.where);
  assert.equal(named.length, 1, named.join('\n'));
  assert.match(named[0], /^SKILL\.md:/);
  assert.ok(!readFileSync(join(core, 'scripts/slop-scan.mjs'), 'utf8').includes('extras/'), 'the scanner names no extras file');
});

test('core fits the upload limits', () => {
  const all = readdirSync(core, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath || e.path, e.name));
  assert.ok(all.length <= 90, `${all.length} files, limit 90`);
  const big = walk(core).filter((f) => statSync(f).size > 28 * 1024).map((f) => relative(core, f));
  assert.deepEqual(big, [], 'no text file over 28 KB');
  const words = skillText.split('---\n').slice(2).join('---\n').split(/\s+/).filter(Boolean).length;
  assert.ok(words <= 1300, `SKILL.md body has ${words} words, limit 1300`);
});

test('platform facts corrected in 4.1.1 stay corrected', () => {
  const read = (p) => readFileSync(join(root, p), 'utf8');
  const target = read('skills/design-engine/rules/usability.md').split('\n').find((l) => l.startsWith('| UX-F1'));
  assert.match(target, /visionOS: 60 × 60 pt[^.]*28 × 28 pt/);
  assert.match(target, /iOS, iPadOS touch: 44 × 44 pt/);
  assert.match(read('skills/design-engine/platforms/ios/look.md'), /\*\*Signifiers:\*\*[^\n]*iPad[^\n]*pointer/);
  for (const p of ['extras/platforms/frameworks.md', 'extras/platforms/android/build.md']) {
    assert.match(read(p), /material_ui/); assert.match(read(p), /Expo UI/); assert.doesNotMatch(read(p), /not official|not available/i);
  }
});
