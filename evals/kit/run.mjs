#!/usr/bin/env node
// design-engine · test kit, 1 of 5: the runner. One fresh folder, one pinned skill, one brief, one build.
//
// Usage:
//   node evals/kit/run.mjs --out <folder>                                  the fake agent: free, copies a file
//   node evals/kit/run.mjs --out <folder> [options] -- <agent> <args...>   prints the plan and stops
//   node evals/kit/run.mjs --out <folder> --pay-up-to <dollars> [options] -- <agent> <args...>
// In <args>, {prompt} becomes the brief. Without {prompt} the brief goes to the agent's standard input.
// Options:
//   --briefs <file.json | folder of .md files | projects>   default: evals/briefs/baseline.json
//   --versions <file.json>   { "<name>": { "ref": "v5.0.0" } | { "folder": "/path/to/skill" } | {}, ... }; add "say" for words
//                            put before each brief. Default: this checkout's core skill against no skill
//   --only <id,id>           some briefs only
//   --seed <number>          order of the builds (default 1)
//   --minutes <number>       time for one build (default 30); over it counts as crashed
//   --home <folder>          a home folder that holds only the agent's sign-in; default: an empty one per build
//   --unmetered              go on although the agent reports no cost; then nothing can stop at the limit
//
// It never starts a real agent on its own: a command after "--" needs --pay-up-to, and the runner stops before the next build
// when the reported cost reaches it. One build can still cost more than what was left. A second start with the same options goes on.
// Exit: 0 all builds have an end, 1 stopped at the limit, 2 wrong use or a real agent without --pay-up-to.
import { closeSync, cpSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { basename, join, relative, resolve, sep } from 'node:path';
import { KIT, ROOT, chance, hash, isMain, json, options, shuffle, stop } from './lib.mjs';

export const PROJECTS = join(KIT, 'projects');
const SKILL = 'skills/design-engine';
const names = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => relative(dir, join(e.parentPath || e.path, e.name)).split(sep).join('/')).sort();
const folderHash = (dir) => hash(names(dir).map((n) => `${n}\0${hash(readFileSync(join(dir, n)))}\n`).join(''));

// `text` goes to the agent, `show` to the people who vote
export function readBriefs(from) {
  if (from === 'projects') return readdirSync(PROJECTS).sort().map((id) => ({ id, project: id, text: readFileSync(join(PROJECTS, id, 'brief.md'), 'utf8').trim() })).map((b) => ({ ...b, show: b.text.split('\n')[0] }));
  if (statSync(from).isDirectory()) return readdirSync(from).filter((f) => f.endsWith('.md')).sort().map((f) => {
    const show = readFileSync(join(from, f), 'utf8').trim();
    return { id: basename(f, '.md'), show, text: `${show}\n\n${json(join(ROOT, 'evals/briefs/baseline.json')).add}` };
  });
  const { asked, add, briefs } = json(from);
  return briefs.map((b) => ({ id: b.id, show: `${b.prompt} (${b.target})`, text: asked.replace('<prompt>', b.prompt).replace('<target>', b.target).replace('<add>', add) }));
}

// Puts one version of the skill into `to` and says exactly which one it is
function pin(version, to) {
  if (!version.ref && !version.folder) return null;
  mkdirSync(to, { recursive: true });
  if (version.folder) cpSync(resolve(version.folder), to, { recursive: true });
  else {
    const git = (...args) => execFileSync('git', ['-C', ROOT, ...args], { maxBuffer: 1 << 28 });
    const commit = git('rev-parse', '--verify', `${version.ref}^{commit}`).toString().trim();
    execFileSync('tar', ['-x', '-C', to, '--strip-components=2'], { input: git('archive', '--format=tar', commit, SKILL) });
    version.commit = commit;
  }
  return folderHash(to);
}

// Claude Code ends with one JSON object; other agents may print it on the last line
export function usage(text) {
  for (const part of [text, ...text.trim().split('\n').reverse()]) {
    try {
      const r = JSON.parse(part), u = r?.usage;
      if (r?.total_cost_usd === undefined && !u) continue;
      return { cost: r.total_cost_usd ?? null, tokens: u ? ['input_tokens', 'cache_creation_input_tokens', 'cache_read_input_tokens', 'output_tokens'].reduce((sum, k) => sum + (u[k] ?? 0), 0) : null };
    } catch { /* not this line */ }
  }
  return { cost: null, tokens: null };
}

// Only what a program needs to start: no keys, and no word that a test runner is around
const bare = (home) => ({ ...Object.fromEntries(['PATH', 'Path', 'SystemRoot', 'TEMP', 'TMP', 'TMPDIR'].filter((k) => process.env[k]).map((k) => [k, process.env[k]])), HOME: home, USERPROFILE: home });

// The project's own tests, put back as they were, then the ones the agent never saw
function projectTests(id, work, home) {
  const run = (...args) => spawnSync(process.execPath, args, { cwd: work, env: bare(home), timeout: 60_000 }).status === 0;
  cpSync(join(PROJECTS, id, 'app/works.test.mjs'), join(work, 'works.test.mjs'));
  cpSync(join(PROJECTS, id, 'goal.test.mjs'), join(work, 'goal.test.mjs'));
  if (existsSync(join(work, 'build.mjs'))) run('build.mjs');
  return { works: run('--test', 'works.test.mjs'), goal: run('--test', 'goal.test.mjs') };
}

if (isMain(import.meta.url)) {
  const argv = process.argv.slice(2), cut = argv.indexOf('--'), agent = cut < 0 ? null : argv.slice(cut + 1);
  const usageLine = 'Usage: node evals/kit/run.mjs --out <folder> [--briefs …] [--versions …] [--only …] [--seed …] [--minutes …] [--home …] [--pay-up-to <dollars>] [--unmetered] [-- <agent> <args...>]';
  const o = options(cut < 0 ? argv : argv.slice(0, cut), { values: ['out', 'briefs', 'versions', 'only', 'seed', 'minutes', 'home', 'pay-up-to'], switches: ['unmetered'], usage: usageLine });
  if (!o.out || o._.length || (agent && !agent.length)) stop(usageLine);
  const out = resolve(o.out), seed = Number(o.seed ?? 1), minutes = Number(o.minutes ?? 30), limit = o['pay-up-to'] === undefined ? null : Number(o['pay-up-to']);
  if (!Number.isInteger(seed) || !(minutes > 0) || (limit !== null && !(limit > 0))) stop('--seed is a whole number, --minutes and --pay-up-to are above 0');
  // An agent reads the CLAUDE.md, AGENTS.md and DESIGN.md of the folders above it
  if (!relative(ROOT, out).startsWith('..') && resolve(ROOT, relative(ROOT, out)) === out) stop('--out must be outside this repository: the agent would read our own files');
  if (o.home && ['.claude/skills', '.claude/CLAUDE.md', '.claude/plugins', '.agents/skills'].some((p) => existsSync(join(o.home, p)))) stop(`${o.home} holds skills, plugins or notes: every version would get them. Use a home folder with nothing but the sign-in`);

  const from = o.briefs ?? join(ROOT, 'evals/briefs/baseline.json');
  const only = o.only?.split(','), briefs = readBriefs(from).filter((b) => !only || only.includes(b.id));
  const versions = o.versions ? json(o.versions) : { with: { folder: join(ROOT, SKILL), say: 'Use the design-engine skill.' }, without: {} };
  if (!briefs.length || (only && briefs.length !== only.length)) stop('--only names a brief that is not there');
  for (const id of [...Object.keys(versions), ...briefs.map((b) => b.id)]) if (!/^[a-z0-9.]+(-[a-z0-9.]+)*$/.test(id)) stop(`"${id}": names have small letters, digits, dots and single dashes`);
  const jobs = shuffle(briefs.flatMap((b) => Object.keys(versions).map((v) => ({ brief: b.id, version: v }))), chance(seed));

  console.log(`${jobs.length} builds: ${briefs.length} briefs × ${Object.keys(versions).join(', ')} · order from seed ${seed} · at most ${minutes} minutes each`);
  for (const j of jobs) console.log(`  ${j.brief} · ${j.version}`);
  console.log(agent ? `Agent: ${agent.join(' ')}` : 'Agent: the fake one. It copies a file and costs nothing.');
  if (agent && limit === null) stop('\nNothing was started. This command may cost money or use up your plan.\nTo run it, say how much it may cost: --pay-up-to <dollars>. The plan estimates $40 to $120 for the baseline; nobody has measured it.');

  const pinned = {};
  mkdirSync(out, { recursive: true });
  for (const [name, v] of Object.entries(versions)) {
    const to = join(out, 'skills', name);
    pinned[name] = { sha256: existsSync(to) ? folderHash(to) : pin(v, to), ...(v.commit && { commit: v.commit }), ...v };
  }
  const plan = { seed, minutes, agent: agent ?? 'fake', versions: Object.fromEntries(Object.entries(pinned).map(([k, v]) => [k, { sha256: v.sha256, say: v.say ?? '' }])), briefs: briefs.map((b) => ({ id: b.id, sha256: hash(b.text), ...(b.project && { project: b.project }) })), jobs };
  const planFile = join(out, 'plan.json');
  if (existsSync(planFile) ? JSON.stringify(json(planFile)) !== JSON.stringify(plan) : existsSync(join(out, 'runs'))) stop(`${out} holds the builds of another plan. Take a new folder: results of two plans never mix`);
  writeFileSync(planFile, `${JSON.stringify(plan, null, 2)}\n`);
  writeFileSync(join(out, 'briefs.json'), `${JSON.stringify(Object.fromEntries(briefs.map((b) => [b.id, { text: b.text, show: b.show }])), null, 2)}\n`);

  const done = jobs.map((j) => join(out, 'runs', `${j.brief}--${j.version}`, 'result.json')).filter(existsSync).map(json);
  let spent = done.reduce((sum, r) => sum + (r.cost ?? 0), 0);
  for (const job of jobs) {
    const dir = join(out, 'runs', `${job.brief}--${job.version}`), brief = briefs.find((b) => b.id === job.brief), version = versions[job.version];
    if (existsSync(join(dir, 'result.json'))) continue;
    if (agent && spent >= limit) stop(`\nStopped: $${spent.toFixed(2)} spent, the limit is $${limit}. Start again with a higher --pay-up-to to go on.`, 1);
    // No result means that the machine stopped, not the agent: only then a build is made again, and the old try stays
    if (existsSync(dir)) renameSync(dir, `${dir}.stopped-${Date.now()}`);
    const work = join(dir, 'work'), home = o.home ? resolve(o.home) : join(dir, 'home');
    mkdirSync(work, { recursive: true });
    mkdirSync(home, { recursive: true });
    if (brief.project) cpSync(join(PROJECTS, brief.project, 'app'), work, { recursive: true });
    if (pinned[job.version].sha256) cpSync(join(out, 'skills', job.version), join(work, '.claude/skills/design-engine'), { recursive: true });
    const prompt = version.say ? `${version.say} ${brief.text}` : brief.text;
    // The fake agent gives the first version the right answer and the others the wrong one, so the end of the chain is known
    const first = job.version === Object.keys(versions)[0];
    const command = agent ? agent.map((a) => a.replaceAll('{prompt}', () => prompt))
      : [process.execPath, join(KIT, 'fake-agent.mjs'), ...(brief.project ? (first ? [join(KIT, 'repairs', brief.project)] : []) : [join(KIT, 'fake', first ? 'clean' : 'faulty')])];
    const env = agent ? { ...process.env, HOME: home, USERPROFILE: home } : bare(home);
    for (const key of ['NODE_TEST_CONTEXT', 'CLAUDE_CONFIG_DIR', 'XDG_CONFIG_HOME']) delete env[key];
    const log = openSync(join(dir, 'stdout.log'), 'w'), errors = openSync(join(dir, 'stderr.log'), 'w'), start = Date.now();
    const r = spawnSync(command[0], command.slice(1), { cwd: work, env, input: agent?.some((a) => a.includes('{prompt}')) ? '' : prompt, stdio: ['pipe', log, errors], timeout: minutes * 60_000, killSignal: 'SIGKILL' });
    closeSync(log); closeSync(errors);
    if (r.error?.code === 'ENOENT') stop(`${command[0]} was not found: nothing was started`);
    const page = ['index.html', 'site/index.html'];
    const tests = brief.project ? projectTests(brief.project, work, home) : null;
    const found = page.find((p) => existsSync(join(work, p)) && statSync(join(work, p)).size > 0) ?? null;
    // A project without a page (a command) is judged by its tests alone
    const wantsPage = !brief.project || existsSync(join(PROJECTS, brief.project, 'app/build.mjs'));
    const state = r.error?.code === 'ETIMEDOUT' ? 'too slow' : r.status !== 0 ? 'crashed' : wantsPage && !found ? 'no page' : 'done';
    const result = { ...job, state, page: found, seconds: Math.round((Date.now() - start) / 1000), ...usage(readFileSync(join(dir, 'stdout.log'), 'utf8')), ...(tests && { tests }), ...(!agent && { fake: true }) };
    writeFileSync(join(dir, 'result.json'), `${JSON.stringify(result, null, 2)}\n`);
    spent += result.cost ?? 0;
    console.log(`${state.padEnd(8)} ${job.brief} · ${job.version} · ${result.seconds} s · ${result.tokens ?? 'unknown'} tokens · ${result.cost === null ? 'cost unknown' : `$${result.cost.toFixed(2)}`}${tests ? ` · old tests ${tests.works ? 'pass' : 'FAIL'}, new tests ${tests.goal ? 'pass' : 'FAIL'}` : ''}`);
    if (agent && result.cost === null && !o.unmetered) stop('\nStopped after this build: the agent reported no cost, so the limit can’t work. For Claude Code add "--output-format json". Or go on without a limit: --unmetered', 1);
  }
  console.log(`All ${jobs.length} builds have an end. Reported cost: $${spent.toFixed(2)}${agent ? '' : ' (fake)'}`);
}
