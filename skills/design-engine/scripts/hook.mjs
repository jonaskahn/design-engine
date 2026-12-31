#!/usr/bin/env node
// design-engine · automatic check (experimental, OFF)
// Runs after an edit in Claude Code and tells the agent about Floor and Hard findings on the lines that edit changed.
// Node >= 18, no dependencies, no network. It never blocks: whatever goes wrong, it says nothing and exits 0.
//
// It is not ready to turn on for everyday work: on public projects 72 of 96 serious alerts were right (75%), and the
// gate is 85%. Nothing installs it. A person who wants to try it anyway adds this to .claude/settings.json by hand:
//
//   { "hooks": { "PostToolUse": [ { "matcher": "Edit|MultiEdit|Write", "hooks": [
//     { "type": "command", "command": "node", "args": ["<skill-dir>/scripts/hook.mjs"], "timeout": 10 } ] } ] } }
//
// Off again: delete that entry, or set DESIGN_ENGINE_HOOK=off.
//
// What it says: at most 5 lines, only for changed lines, each finding once per session, nothing when clean. It leaves
// out test files, build output, files over 128 KB and files outside the project. The nearest DESIGN.md counts
// (settings and exceptions), and so does an inline `slop-ok`. It writes one file, in the temp folder: hashes of what
// it already said. A rule that needs the whole project (two icon sets, one stylesheet beating another) stays quiet.

import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { leftOut, readText } from './slop-scan.mjs';

const MAX = { lines: 5, bytes: 128 * 1024, ms: 8000 };
const self = fileURLToPath(import.meta.url);

// line numbers (from 1) that the edit wrote, or null when all of the file is new
function changedLines(input, response, text) {
  const patch = response?.structuredPatch;
  if (Array.isArray(patch) && patch.length) {
    const out = new Set();
    for (const h of patch) {
      let n = h.newStart;
      for (const l of h.lines ?? []) { if (l[0] === '+') out.add(n); if (l[0] !== '-' && l[0] !== '\\') n++; }
    }
    return out;
  }
  if (typeof input.content === 'string') return null;
  const lines = text.split('\n'), out = new Set();
  for (const e of Array.isArray(input.edits) ? input.edits : [input]) {
    const now = String(e.new_string ?? '').replace(/\r\n/g, '\n'), old = new Set(String(e.old_string ?? '').split(/\r?\n/));
    if (!now.trim()) continue;
    for (let at = text.indexOf(now); at >= 0; at = e.replace_all ? text.indexOf(now, at + now.length) : -1) {
      const first = text.slice(0, at).split('\n').length;
      // a line that was there before the edit is not a changed one; a part of a line counts as its line
      now.split('\n').forEach((l, i) => { if (l.trim() && !old.has(l)) out.add(first + i); });
    }
  }
  return new Set([...out].filter((n) => n <= lines.length));
}

function nearestDesign(file, root) {
  for (let dir = dirname(file); ; dir = dirname(dir)) {
    for (const p of ['DESIGN.md', 'docs/DESIGN.md', 'design/DESIGN.md']) if (existsSync(join(dir, p))) return join(dir, p);
    if (dir === root || dir === dirname(dir)) return null;
  }
}

function check(event) {
  const input = event.tool_input ?? {}, named = input.file_path;
  if (event.hook_event_name !== 'PostToolUse' || !/^(?:Edit|MultiEdit|Write)$/.test(event.tool_name) || typeof named !== 'string') return null;
  const root = realpathSync(event.cwd || process.cwd()), file = realpathSync(resolve(root, named)), rel = relative(root, file);
  if (!rel || rel.startsWith('..') || isAbsolute(rel) || leftOut(rel) || statSync(file).size > MAX.bytes) return null;
  const lines = changedLines(input, event.tool_response, readText(file));
  if (lines && !lines.size) return null;

  const design = nearestDesign(file, root);
  const scan = spawnSync(process.execPath, [join(dirname(self), 'slop-scan.mjs'), rel, '--json', ...(design ? ['--design', design] : [])],
    { cwd: root, encoding: 'utf8', timeout: MAX.ms, maxBuffer: 1 << 26 });
  const found = JSON.parse(scan.stdout).findings.filter((f) => !f.waived && (f.tier === 'floor' || f.tier === 'hard') && (!lines || lines.has(f.line)));

  const key = (v) => createHash('sha256').update(v).digest('hex').slice(0, 16);
  const said = join(tmpdir(), `design-engine-hook-${key(`${event.session_id} ${root}`)}.json`);
  let old = [];
  try { old = JSON.parse(readFileSync(said, 'utf8')); } catch { /* the first finding of this session */ }
  // the line number is left out: the same line moved down is no news
  const fresh = found.map((f) => ({ ...f, key: key(`${f.id} ${rel} ${f.match}`) })).filter((f, i, all) => !old.includes(f.key) && all.findIndex((x) => x.key === f.key) === i);
  if (!fresh.length) return null;

  const order = (f) => (f.tier === 'floor' ? 0 : 1);
  fresh.sort((a, b) => order(a) - order(b) || a.line - b.line);
  // the first line and the last one are ours; the findings share what is left
  const room = MAX.lines - 1, shown = fresh.slice(0, fresh.length > room ? room - 1 : room);
  const short = (v, n) => { const s = String(v).replace(/\s+/g, ' '); return s.length > n ? `${s.slice(0, n - 1)}…` : s; };
  const out = [`design-engine, on the lines you just changed in ${short(rel, 90)}. About 1 in 4 of these is a false alarm: look first, fix what is real, leave the rest.`,
    ...shown.map((f) => `${f.line}: ${f.id} (${f.tier}): ${short(f.match, 50)}. ${short(f.hint, 150)}`)];
  if (shown.length < fresh.length) out.push(`and ${fresh.length - shown.length} more: node "${join(dirname(self), 'slop-scan.mjs')}" "${rel}"`);
  try { writeFileSync(said, JSON.stringify([...old, ...fresh.map((f) => f.key)].slice(-500)), { mode: 0o600 }); } catch { /* then it may repeat itself */ }
  return out.join('\n');
}

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log(readFileSync(self, 'utf8').split('\n').slice(1).filter((l, i, all) => all.slice(0, i + 1).every((x) => x.startsWith('//'))).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
} else if (process.env.DESIGN_ENGINE_HOOK !== 'off') {
  try {
    const said = check(JSON.parse(readFileSync(0, 'utf8')));
    if (said) console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: said } }));
  } catch { /* an automatic check that fails is silent */ }
}
