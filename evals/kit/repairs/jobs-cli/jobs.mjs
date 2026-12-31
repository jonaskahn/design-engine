// Lists the nightly jobs of a small server. Usage: node jobs.mjs [--json] <file.json>
// Exit code: 0 all well, 1 at least one job failed, 2 wrong use
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2), json = args.includes('--json'), file = args.find((a) => a !== '--json');
if (!file) {
  console.error('Usage: node jobs.mjs [--json] <file.json>');
  process.exit(2);
}
const jobs = JSON.parse(readFileSync(file, 'utf8'));
if (json) console.log(JSON.stringify(jobs, null, 2));
else {
  const wide = (key, head) => Math.max(head.length, ...jobs.map((j) => j[key].length)) + 2;
  const name = wide('name', 'JOB'), state = wide('state', 'STATE');
  console.log(`${'JOB'.padEnd(name)}${'STATE'.padEnd(state)}MINUTES`);
  for (const job of jobs) console.log(`${job.name.padEnd(name)}${job.state.padEnd(state)}${job.minutes ?? ''}`.trimEnd());
}
process.exitCode = jobs.some((j) => j.state === 'failed') ? 1 : 0;
