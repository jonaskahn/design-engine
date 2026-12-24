// The two editions as a user gets them. core: skills/design-engine as it is. full: the same folder with extras/ inside.
import { cpSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const core = join(root, 'skills/design-engine');

let made = null;
export function full() {
  if (made) return made;
  const dir = mkdtempSync(join(tmpdir(), 'design-engine-full-'));
  process.on('exit', () => rmSync(dir, { recursive: true, force: true }));
  made = join(dir, 'design-engine');
  cpSync(core, made, { recursive: true });
  cpSync(join(root, 'extras'), join(made, 'extras'), { recursive: true });
  return made;
}
