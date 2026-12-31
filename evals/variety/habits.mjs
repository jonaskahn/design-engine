#!/usr/bin/env node
// What does this skill choose again and again? Reads finished designs and counts their accents by hue and their
// typefaces. A choice in a quarter of them is a habit, and belongs in direction/plan-check.md → Category test, 4.
//   node evals/variety/habits.mjs <folder with DESIGN.md files>     exit 2: fewer than eight designs, too few to say
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { hue } from './score.mjs';

const ENOUGH = 8, OFTEN = 0.25;
const find = (dir) => readdirSync(dir).flatMap((n) => { const p = join(dir, n); return n.startsWith('.') || n === 'node_modules' ? [] : statSync(p).isDirectory() ? find(p) : n === 'DESIGN.md' ? [p] : []; });

// the accent is the product's own color: `accent`, else `primary`; one face counts once for a design
export function choices(text) {
  const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? '', color = (n) => new RegExp(`^ +${n}: *["']?(#[0-9a-f]{6})\\b`, 'im').exec(front)?.[1];
  const faces = [...front.matchAll(/^ +fontFamily: *(.+)$/gim)].map((m) => m[1].replace(/["']/g, '').split(',')[0].trim()).filter((f) => f && !/^(?:system|platform|-apple-system|ui-|SF |San Francisco|Roboto|Segoe)/i.test(f));
  const accent = color('accent') ?? color('primary');
  return { accent: accent ? { hex: accent.toLowerCase(), hue: hue(accent) } : null, faces: [...new Set(faces)] };
}

export function habits(designs) {
  const count = (of) => {
    const by = new Map();
    for (const { name, ...d } of designs) for (const [key, shown] of of(d)) { const was = by.get(key) ?? { key, shown: [], in: [] }; by.set(key, { ...was, shown: [...new Set([...was.shown, shown])], in: [...was.in, name] }); }
    return [...by.values()].map((c) => ({ ...c, often: c.in.length / designs.length >= OFTEN })).sort((a, b) => b.in.length - a.in.length);
  };
  return { accents: count((d) => (d.accent ? [[d.accent.hue, d.accent.hex]] : [])), faces: count((d) => d.faces.map((f) => [f, f])) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = process.argv[2];
  const files = root ? find(root) : [];
  if (files.length < ENOUGH) { console.error(`${ENOUGH} DESIGN.md files are needed, ${files.length} found`); process.exit(2); }
  const said = habits(files.map((f) => ({ name: f.slice(root.length).split(sep).filter(Boolean).slice(-2)[0], ...choices(readFileSync(f, 'utf8')) })));
  for (const [title, list] of Object.entries(said)) {
    console.log(`${title}, ${files.length} designs`);
    for (const c of list.filter((x) => x.often || x.in.length > 1)) console.log(`  ${c.often ? 'habit' : '     '}  ${c.in.length} ×  ${c.key}${c.shown[0] === c.key ? '' : ` (${c.shown.join(', ')})`}`);
  }
}
