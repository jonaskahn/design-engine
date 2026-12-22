import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const increment = process.argv[2] || 'patch';
if (!['patch', 'minor', 'major'].includes(increment)) throw new Error('Expected patch, minor or major');
const files = ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json'];
const manifests = files.map((file) => JSON.parse(readFileSync(file, 'utf8')));
const tags = execFileSync('git', ['tag', '--list'], { encoding: 'utf8' }).split('\n');
const versions = [...manifests.map((manifest) => manifest.version), ...tags.map((tag) => tag.replace(/^v/, ''))]
  .filter((version) => /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version))
  .map((version) => version.split('.').map(Number))
  .sort((a, b) => b[0] - a[0] || b[1] - a[1] || b[2] - a[2]);
if (!versions.length) throw new Error('No stable semantic version found');
let [major, minor, patch] = versions[0];
if (increment === 'major') { major++; minor = 0; patch = 0; }
else if (increment === 'minor') { minor++; patch = 0; }
else patch++;
const version = `${major}.${minor}.${patch}`;
const readme = readFileSync('README.md', 'utf8');
const skillFile = 'skills/design-engine/SKILL.md';
const skill = readFileSync(skillFile, 'utf8');
const skillVersion = /^( {2}version: )"[\d.]+"$/m;
if (!skillVersion.test(skill)) throw new Error('SKILL.md version not found');
if (!/badge\/version-[\d.]+-/.test(readme)) throw new Error('README version badge not found');
files.forEach((file, index) => writeFileSync(file, JSON.stringify({ ...manifests[index], version }, null, 2) + '\n'));
writeFileSync(skillFile, skill.replace(skillVersion, `$1"${version}"`));
writeFileSync('README.md', readme.replace(/badge\/version-[\d.]+-/, `badge/version-${version}-`));
console.log(version);
