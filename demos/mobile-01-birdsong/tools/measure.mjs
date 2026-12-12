// Rendered comfort measures over CDP (Playwright-free port of skills/design-engine/scripts/measure.mjs, plus extras).
// usage: node measure.mjs <html> --w N --h N [--out measures.json] [--json]
// Prints: smallest text, text under 12px, leading (single-line vs wrapped), content clearance per box (distance from the box edge
// to its text/icon content on each side), interactive target sizes, vertical gaps within and between groups.
// Writes the items array in the schema `slop-scan.mjs --measures` reads.
import {spawn} from 'node:child_process';import {mkdtempSync,readFileSync,existsSync,writeFileSync} from 'node:fs';import {tmpdir} from 'node:os';import {join,resolve} from 'node:path';import {pathToFileURL} from 'node:url';
const a=process.argv.slice(2);const inp=a[0];const opt=(k,d)=>{const i=a.indexOf('--'+k);return i<0?d:a[i+1]};
const W=+opt('w',520),H=+opt('h',1000),OUT=opt('out',null);
const CHROME=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir=mkdtempSync(join(tmpdir(),'meas-'));
const ch=spawn(CHROME,['--headless=new','--remote-debugging-port=0',`--user-data-dir=${dir}`,'--no-first-run','--hide-scrollbars','--force-color-profile=srgb','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let port;for(let i=0;i<100&&!port;i++){await sleep(100);const f=join(dir,'DevToolsActivePort');if(existsSync(f))port=readFileSync(f,'utf8').split('\n')[0]}
const t=await (await fetch(`http://127.0.0.1:${port}/json`)).json();const ws=new WebSocket(t.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r));
let id=0;const pend=new Map();const ev=[];ws.addEventListener('message',m=>{const d=JSON.parse(m.data);if(d.id&&pend.has(d.id)){pend.get(d.id)(d);pend.delete(d.id)}else ev.push(d)});
const send=(method,params={})=>new Promise((res,rej)=>{const i=++id;pend.set(i,d=>d.error?rej(new Error(d.error.message)):res(d.result));ws.send(JSON.stringify({id:i,method,params}))});
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:false});
await send('Page.navigate',{url:pathToFileURL(resolve(inp)).href});for(let i=0;i<100&&!ev.some(e=>e.method==='Page.loadEventFired');i++)await sleep(100);
await send('Runtime.evaluate',{expression:'document.fonts.ready.then(()=>1)',awaitPromise:true});await sleep(300);
const fn=`()=>{
const px=v=>parseFloat(v)||0;const R=el=>el.getBoundingClientRect();
const lab=el=>el.tagName.toLowerCase()+(typeof el.className==='string'&&el.className.trim()?'.'+el.className.trim().split(/\\s+/).slice(0,2).join('.'):'');
const screen=document.querySelector('.screen');const sr=R(screen);
const SKIP='.sono-plot,.sono,.meter,.tape-thumb,.plum,.phrase,.now,.wave,.island,.batt,.homebar,.gesture,.cam,.asb,.sb,svg,.bigbtn,.device,.screen';
const out={fonts:[],small:[],lead:{single:[],wrap:[]},clear:[],targets:[],gaps:[],items:[]};
// text nodes
const w=document.createTreeWalker(screen,NodeFilter.SHOW_TEXT);let n;const seen=new Set();
while(n=w.nextNode()){const s=n.textContent.trim();if(!s)continue;const el=n.parentElement;if(el.closest('svg,style,script'))continue;
 const cs=getComputedStyle(el);const fs=px(cs.fontSize);const lh=cs.lineHeight==='normal'?fs*1.2:px(cs.lineHeight);
 const rg=document.createRange();rg.selectNodeContents(n);const rects=[...rg.getClientRects()].filter(q=>q.width>0);
 const lines=new Set(rects.map(q=>Math.round(q.top))).size;
 const rec={t:s.slice(0,28),fs,lh:+(lh/fs).toFixed(2),cls:lab(el)};
 out.fonts.push(fs);if(fs<12)out.small.push(rec);
 if(el.closest('.asb,.sb,.island'))continue;
 if(lines>1)out.lead.wrap.push(rec);else out.lead.single.push(rec);
 const key=el;if(!seen.has(key)){seen.add(key)}
}
// boxes: elements with background or border that hold text/icons -> content clearance
const boxes=[...screen.querySelectorAll('*')].filter(el=>{if(el.matches(SKIP)||el.closest(SKIP.replace('.sono-plot,.sono,','').replace('.bigbtn,','')) && !el.matches('button,a,section,figure,div,p,span,header,nav,li'))return false;
 if(el.closest('.sono,.island,.homebar,.gesture,.cam,.asb,.sb,.batt'))return false;
 if(el.matches('.meter,.tape-thumb,.plum,.plum i,.wave,.wave i,.bigbtn,svg,use,path'))return false;
 const cs=getComputedStyle(el);const r=R(el);if(r.width<1||r.height<1)return false;
 const bg=cs.backgroundColor!=='rgba(0, 0, 0, 0)';const bd=['Top','Right','Bottom','Left'].some(s=>px(cs['border'+s+'Width'])>0&&cs['border'+s+'Style']!=='none');
 return (bg||bd)&&(el.textContent.trim().length>0||el.querySelector('svg'))&&!el.matches('.screen,.device')});
for(const el of boxes){const r=R(el);let L=1e9,T=1e9,Rr=-1e9,B=-1e9;
 const add=q=>{if(q.width<=0&&q.height<=0)return;L=Math.min(L,q.left);T=Math.min(T,q.top);Rr=Math.max(Rr,q.right);B=Math.max(B,q.bottom)};
 const ww=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let m;while(m=ww.nextNode()){if(!m.textContent.trim())continue;const rg=document.createRange();rg.selectNodeContents(m);for(const q of rg.getClientRects())add(q)}
 for(const s of el.querySelectorAll('svg,img,.meter,.tape-thumb,.phrase')){if(s.closest('defs,symbol'))continue;add(R(s))}
 if(L>1e8)continue;
 const cs=getComputedStyle(el);const bw=['Top','Right','Bottom','Left'].map(s=>px(cs['border'+s+'Width']));
 const c=[T-r.top-bw[0],r.right-Rr-bw[1],r.bottom-B-bw[2],L-r.left-bw[3]].map(v=>+v.toFixed(1));
 const cls=typeof el.className==='string'?el.className:'';const kind=/chip|badge|tag|pill|status/i.test(cls)?'chip':el.matches('button,a')?'control':'card';
 out.clear.push({el:lab(el),kind,c,pad:['Top','Right','Bottom','Left'].map(s=>px(cs['padding'+s])),h:Math.round(r.height),w:Math.round(r.width)});
 if(!(kind==='control'&&!el.textContent.trim()))out.items.push({kind,el:lab(el),where:location.pathname.split('/').pop(),padding:['Top','Right','Bottom','Left'].map(s=>px(cs['padding'+s])),fixedHeight:kind==='control'});
}
// targets
for(const el of screen.querySelectorAll('button,a')){const r=R(el);if(r.width<1)continue;out.targets.push({el:lab(el),w:Math.round(r.width),h:Math.round(r.height),t:el.textContent.trim().slice(0,18)||el.getAttribute('aria-label')||''})}
// gaps: within a container, vertical gaps between consecutive visible children; group = container whose children are boxes
const vis=e=>{const r=R(e);return r.width>0&&r.height>0&&getComputedStyle(e).position!=='absolute'};
const gapsOf=els=>els.slice(1).map((e,i)=>Math.round(R(e).top-R(els[i]).bottom));
for(const c of screen.querySelectorAll('main,section,figure,div,nav,header')){
 const kids=[...c.children].filter(vis);if(kids.length<2)continue;
 const cs=getComputedStyle(c);if(cs.display==='flex'&&cs.flexDirection==='row')continue;if(cs.display==='grid'&&cs.gridTemplateColumns.split(' ').length>1)continue;
 out.gaps.push({el:lab(c),n:kids.length,gaps:gapsOf(kids)});
}
const med=a=>{const s=[...a].sort((x,y)=>x-y);return s.length?s[Math.floor(s.length/2)]:0};
for(const c of screen.querySelectorAll('main,section,nav')){const groups=[...c.children].filter(g=>vis(g)&&g.children.length>=2);if(groups.length<2)continue;
 const within=med(groups.flatMap(g=>gapsOf([...g.children].filter(vis))).filter(v=>v>=0));const between=med(gapsOf(groups));
 if(within>0)out.items.push({kind:'group',el:lab(c),where:location.pathname.split('/').pop(),within,between})}
for(const e of screen.querySelectorAll('p,li,span')){const cs=getComputedStyle(e);if(e.children.length||e.textContent.trim().length<2)continue;const fs=px(cs.fontSize),lh=cs.lineHeight==='normal'?fs*1.2:px(cs.lineHeight);
 const r=R(e);if(r.height>lh*1.5)out.items.push({kind:'text',el:lab(e),where:location.pathname.split('/').pop(),fontSize:fs,lineHeight:lh,body:true})}
return out}`;
const r=await send('Runtime.evaluate',{expression:`(${fn})()`,returnByValue:true});
if(r.exceptionDetails){console.log(JSON.stringify(r.exceptionDetails,null,1));process.exit(1)}
const o=r.result.value;
const mn=a=>a.length?Math.min(...a):null;
console.log('FILE',inp,W+'x'+H);
console.log('min font',mn(o.fonts),'| text <12px:',o.small.length,o.small.slice(0,12).map(s=>`${s.t}(${s.fs})`).join(' · '));
const sl=o.lead.single.filter(x=>x.fs>=12),wl=o.lead.wrap;
console.log('leading single-line min',mn(sl.map(x=>x.lh)),'| wrapped paragraphs:',wl.map(x=>`${x.t}(${x.fs}px ${x.lh})`).join(' · ')||'none');
const bad=o.clear.filter(x=>{const [t,r,b,l]=x.c;const floor=x.kind==='chip'?3:x.kind==='control'?6:12;return Math.min(t,r,b,l)<floor||(Math.max(t,b)>Math.min(t,b)*1.8+3&&Math.min(t,b)<10)||(Math.max(l,r)>Math.min(l,r)*1.8+3&&Math.min(l,r)<10)});
console.log('boxes',o.clear.length,'| content clearance below floor or lopsided:',bad.length);
for(const x of bad)console.log('  ',x.kind,x.el,'clear[t r b l]=',x.c.join(','),'pad=',x.pad.join(','),x.w+'x'+x.h);
const small=o.targets.filter(x=>x.w<(opt('min',44)*1)||x.h<(opt('min',44)*1));
console.log('targets',o.targets.length,'| under min:',small.map(x=>`${x.el}[${x.t}] ${x.w}x${x.h}`).join(' · ')||'none');
console.log('gaps (container: gaps between children)');for(const g of o.gaps)console.log('  ',g.el,g.gaps.join(','));
if(OUT)writeFileSync(OUT,JSON.stringify({page:inp,items:o.items},null,1));
if(a.includes('--json'))console.log(JSON.stringify(o));
ch.kill();process.exit(0);
