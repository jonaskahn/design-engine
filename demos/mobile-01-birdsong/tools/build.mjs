// Builds the shipped HTML from tools/tpl/*.html: replaces <!--SPRITE--> with an inline <svg> sprite of the icons the file uses.
// Icons: Lucide (ISC) ids "l-<name>", Material Symbols Rounded (Apache-2.0) ids "m-<name>" (outline) and "mf-<name>" (filled).
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';import {dirname,join} from 'node:path';
const here=dirname(fileURLToPath(import.meta.url));const root=join(here,'..');
const ICONS=process.env.ICONS||'/private/tmp/claude-501/s/411917824089/scratchpad/npm-bird/x';
const L=join(ICONS,'lucide-static-1.91.0/package/icons'),M=join(ICONS,'material-symbols-svg-400-0.51.0/package/rounded');
function sym(id){
  const [k,...r]=id.split('-');const name=r.join('-');
  if(k==='l'){const s=readFileSync(join(L,name+'.svg'),'utf8');const inner=s.replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').trim();return `<symbol id="${id}" viewBox="0 0 24 24">${inner}</symbol>`}
  const file=join(M,(k==='mf'?name+'-fill':name)+'.svg');if(!existsSync(file))throw new Error('missing icon '+id);
  const s=readFileSync(file,'utf8');const inner=s.replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').trim();return `<symbol id="${id}" viewBox="0 -960 960 960">${inner}</symbol>`}
for(const f of readdirSync(join(here,'tpl')).filter(f=>f.endsWith('.html'))){
  let h=readFileSync(join(here,'tpl',f),'utf8');
  const ids=[...new Set([...h.matchAll(/href="#((?:l|mf|m)-[a-z0-9_-]+)"/g)].map(m=>m[1]))].sort();
  // local (non-sprite) symbols such as #arc are not matched by the prefix filter
  const sprite=`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${ids.map(sym).join('')}</svg>`;
  h=h.replace('<!--SPRITE-->',sprite);writeFileSync(join(root,f),h);console.log(f,ids.length,'icons');
}
