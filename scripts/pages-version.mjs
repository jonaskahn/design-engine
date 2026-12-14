import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const [directory, tag] = process.argv.slice(2);
if (!directory || !/^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(tag || '')) {
  throw new Error('Usage: node scripts/pages-version.mjs SITE_DIRECTORY [v]MAJOR.MINOR.PATCH');
}
const version = tag.replace(/^v/, '');
const files = ['index.html', ...readdirSync(join(directory, 'docs'))
  .filter((file) => file.endsWith('.html')).map((file) => join('docs', file))];
const updates = files.map((file) => {
  const path = join(directory, file);
  const original = readFileSync(path, 'utf8');
  const content = original
    .replace(/(Agent Skill · |Design Engine )\d+\.\d+\.\d+/g, `$1${version}`);
  if (!content.includes(`Design Engine ${version} ·`)) {
    throw new Error(`Missing version footer in ${file}`);
  }
  return { path, content };
});
for (const { path, content } of updates) writeFileSync(path, content);
console.log(`Site version: ${version}`);
