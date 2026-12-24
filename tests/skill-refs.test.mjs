// Every path a skill file cites must resolve from the skill root, every `path → Heading`
// anchor must name a real heading, and SKILL.md's load batches must name real files that
// agree with what each mode file uses.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skill = join(root, 'skills/design-engine');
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
      found.push({ path, anchor, exact, where: `${relative(root, file)}:${n}` });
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
  const bare = files.flatMap((f) => readFileSync(f, 'utf8').split('\n').map((line, i) => ({ line, where: `${relative(root, f)}:${i + 1}` })))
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
  assert.ok(description && description[1].length <= 1024, 'description at most 1024 characters');
  assert.match(front[1], /^license: \S+/m);
  assert.match(front[1], /^ {2}version: "\d+\.\d+\.\d+"$/m);
  assert.ok(skillText.split('\n').length < 500, 'SKILL.md under 500 lines');
  assert.ok(batches.length > 0, 'SKILL.md has a Load batches section');
});

// The wrapper follows Specwright's shape: it loads the skill from the plugin root, and the installers rewrite that root.
test('the command wrapper loads the skill and the plugin declares it', () => {
  const plugin = JSON.parse(readFileSync(join(root, '.claude-plugin/plugin.json'), 'utf8'));
  assert.deepEqual(plugin.commands, ['./commands/']);
  const wrapper = readFileSync(join(root, 'commands/design-engine.md'), 'utf8');
  const front = /^---\n([\s\S]+?)\n---\n/.exec(wrapper)[1];
  assert.match(front, /^name: design-engine$/m);
  const skillDescription = /^description: (.+)$/m.exec(skillText)[1];
  assert.equal(/^description: (.+)$/m.exec(front)[1], skillDescription, 'same description as the skill');
  assert.match(wrapper, /`\$\{CLAUDE_PLUGIN_ROOT\}\/skills\/design-engine\/SKILL\.md`/);
  assert.match(wrapper, /\$ARGUMENTS/);
});

// The shared part of Load batches: bullets and case table, which count for every mode.
const shared = batches.split('\n### ')[0];

// Placeholders (`platforms/<os>/look.md`, `extras/references/brands/<slug>.md`) match any one name.
const routedPatterns = prose(skillText).flatMap(({ line }) => [...line.matchAll(/`([^`]+)`/g)]).map((m) => m[1].split(ARROW)[0].trim())
  .filter((p) => /^[\w<>./-]+\.md$/.test(p))
  .map((p) => new RegExp(`^${p.replace(/[.]/g, '\\.').replace(/<[^>]+>/g, '[\\w-]+')}$`));

test('the router names every skill file, so none is unreachable', () => {
  const lost = files.map((f) => relative(skill, f))
    .filter((f) => f !== 'SKILL.md' && !f.startsWith('extras/checks/review/prompts/'))
    .filter((f) => !routedPatterns.some((p) => p.test(f)));
  assert.deepEqual(lost, []);
});

test('a case file named per OS exists for every OS its row takes', () => {
  const OS = { iOS: 'ios', Android: 'android', macOS: 'macos', Windows: 'windows', GNOME: 'gnome', KDE: 'kde' };
  const missing = [];
  for (const row of shared.split('\n').filter((l) => /^\|.*platforms\/<os>-/.test(l))) {
    const [, when, path] = row.split('|');
    const named = Object.keys(OS).filter((o) => when.includes(o));
    const none = /\(([^)]*): no file\)/.exec(when)?.[1] ?? '';
    const takes = (none || !named.length ? Object.keys(OS) : named).filter((o) => !none.includes(o));
    for (const o of takes) {
      const file = /`(platforms\/<os>-[^`]+)`/.exec(path)[1].replace('<os>', OS[o]);
      if (!existsSync(join(skill, file))) missing.push(file);
    }
  }
  assert.deepEqual(missing, []);
});

test('every file in the SKILL.md batch and profile tables exists', () => {
  const missing = [...new Set([...pathsIn(batches), ...pathsIn(profiles)])]
    .filter((p) => !existsSync(join(skill, p)));
  assert.deepEqual(missing, []);
});

// Each mode file may cite only files its batches load (C12). Profile, surface, variant, kind,
// the shared batch files and the case table come with every route, the "Never read" bullet with none;
// reshape and mirror also take the batches of the modes they hand off to.
test('each mode file cites only files its load batches name', () => {
  const routed = new Set(pathsIn(profiles).concat(pathsIn(section(skillText, 'Surface')),
    pathsIn(section(skillText, 'Variant')), pathsIn(shared.replace(/^- Never read:.*$/m, '')), ['SKILL.md']));
  const modeBatch = (mode) => pathsIn(section(batches.replace(/\n### /g, '\n## '), mode));
  const handoff = { reshape: ['sketch'], mirror: ['sketch', 'tune', 'reshape'] };
  const outside = [];
  for (const mode of ['sketch', 'tune', 'mirror', 'reshape', 'review']) {
    const allowed = new Set([...routed, ...modeBatch(mode), ...(handoff[mode] || []).flatMap(modeBatch)]);
    for (const r of refs(join(skill, `modes/${mode}.md`))) {
      if (r.path.startsWith('modes/') || /^(extras\/)?scripts\//.test(r.path)) continue;
      if (/\/kinds\.md$/.test(r.path)) continue;
      if (!allowed.has(r.path)) outside.push(`${r.where}  ${r.path}`);
    }
  }
  assert.deepEqual([...new Set(outside)], []);
});
