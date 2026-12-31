// Lists the nightly jobs of a small server. Usage: node jobs.mjs <file.json>
import { readFileSync } from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node jobs.mjs <file.json>');
  process.exit(2);
}
const jobs = JSON.parse(readFileSync(file, 'utf8'));
console.log(`${'JOB'.padEnd(12)}${'STATE'.padEnd(10)}MINUTES`);
for (const job of jobs) console.log(`${job.name.padEnd(12)}${job.state.padEnd(10)}${job.minutes ?? ''}`);
