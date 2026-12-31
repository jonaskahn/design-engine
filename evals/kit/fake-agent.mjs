// Stands in for a paid agent: copies a file, or what is in a folder, into the current folder and reports made-up usage.
// Usage: node fake-agent.mjs [file|folder]
import { cpSync, existsSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

const from = process.argv[2];
if (from && existsSync(from)) cpSync(from, statSync(from).isDirectory() ? '.' : join('.', basename(from)), { recursive: true });
console.log(JSON.stringify({ fake: true, total_cost_usd: 0, usage: { input_tokens: 1200, output_tokens: 300 } }));
