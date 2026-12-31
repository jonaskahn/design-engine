// Which facts are old? Lists files whose "Verified as of" date is more than 120 days back, oldest first, with their links.
// Usage: node scripts/fresh.mjs [--today <YYYY-MM-DD>] [--all]
//   --today  the day to count from (default: today, UTC)
//   --all    every link of a file, not only the first four, and the files that were never checked
// It only warns: old facts end with code 0, so a release is never blocked. Code 2: a wrong option.
import { existsSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DAYS = 120;
const LINKS = 4, DATE = /\d{4}-\d{2}-\d{2}/g;
// The date stands right after the mark, up to the end of its sentence: "2026-12-11; Flutter rows 2026-12-30." counts as its
// oldest part. Brand notes write "Verified:", two source lists "Read". A rule that only talks about the mark has no date there.
const MARK = /\b(?:Verified as of:?|Verified:|Read(?: on)?) (?=\d{4}-\d{2}-\d{2}|never\b)([^\n]*?)(?=\. |\.?$| · )/gm;
const day = (date) => Date.parse(`${date}T00:00:00Z`) / 864e5;
const links = (text) => [...new Set((text.match(/https?:\/\/[^\s)>`|,;]+/g) ?? []).map((l) => l.replace(/[.:]+$/, '')))];

export function check(root, today) {
  const files = ['skills', 'extras', 'docs/sources'].flatMap((folder) => {
    const dir = join(root, folder);
    return existsSync(dir) ? readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && e.name.endsWith('.md')).map((e) => join(e.parentPath || e.path, e.name)) : [];
  }).map((path) => ({ file: relative(root, path).split(sep).join('/'), text: readFileSync(path, 'utf8') }));
  const notes = files.filter((f) => f.file.startsWith('docs/sources/'));
  const dated = [], never = [];
  for (const { file, text } of files) {
    const marks = [...text.matchAll(MARK)].map((m) => m[1]);
    if (marks.some((m) => m.startsWith('never'))) never.push(file);
    const oldest = marks.flatMap((m) => (m.startsWith('never') ? [] : m.match(DATE))).sort()[0];
    if (!oldest) continue;
    // No link of its own? The maintainer notes that name this file hold them.
    const short = file.replace('skills/design-engine/', ''), note = notes.find((n) => n.file !== file && n.text.split('\n').slice(0, 4).some((l) => l.includes(`${short}\``)));
    const own = links(text);
    dated.push({ file, date: oldest, days: day(today) - day(oldest), links: own.length ? own : links(note?.text ?? ''), note: note?.file });
  }
  dated.sort((a, b) => a.date.localeCompare(b.date) || a.file.localeCompare(b.file));
  return { dated, old: dated.filter((f) => f.days > DAYS), never };
}

if (process.argv[1] && realpathSync(resolve(process.argv[1])) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  let today = new Date().toISOString().slice(0, 10), all = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--today' && /^\d{4}-\d{2}-\d{2}$/.test(args[i + 1]) && day(args[i + 1])) today = args[++i];
    else if (args[i] === '--all') all = true;
    else { console.error('Usage: node scripts/fresh.mjs [--today <YYYY-MM-DD>] [--all]'); process.exit(2); }
  }
  const { dated, old, never } = check(resolve(dirname(fileURLToPath(import.meta.url)), '..'), today);
  console.log(old.length ? `Warning: ${old.length} of ${dated.length} dated files were checked more than ${DAYS} days before ${today}. Read their sources again, oldest first.` : `Fresh: none of ${dated.length} dated files is older than ${DAYS} days on ${today}.`);
  for (const f of old) {
    const shown = all ? f.links : f.links.slice(0, LINKS), left = f.links.length - shown.length;
    console.log(`\n${f.date}  ${f.file} (${f.days} days)`);
    for (const link of shown) console.log(`  ${link}`);
    if (left) console.log(`  and ${left} more: --all`);
    if (f.note) console.log(`  notes: ${f.note}`);
    else if (!f.links.length) console.log('  no link in the file: look in docs/SOURCES.md');
  }
  if (never.length) console.log(`\nNever checked: ${never.length} files say so themselves${all ? `:\n  ${never.join('\n  ')}` : ' (--all names them)'}`);
}
