// DOM audit (no vision needed): text clipping, overlaps, off-screen elements, contrast, target sizes, fonts.
// usage: node audit.mjs <html> --w N --h N [--min 44]
import {spawn} from 'node:child_process';import {mkdtempSync,readFileSync,existsSync} from 'node:fs';import {tmpdir} from 'node:os';import {join,resolve} from 'node:path';import {pathToFileURL} from 'node:url';
const a=process.argv.slice(2);const inp=a[0];const opt=(k,d)=>{const i=a.indexOf('--'+k);return i<0?d:a[i+1]};
const W=+opt('w',520),H=+opt('h',1000),MIN=+opt('min',44);
const CHROME=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir=mkdtempSync(join(tmpdir(),'aud-'));
const ch=spawn(CHROME,['--headless=new','--remote-debugging-port=0',`--user-data-dir=${dir}`,'--no-first-run','--hide-scrollbars','--force-color-profile=srgb','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let port;for(let i=0;i<100&&!port;i++){await sleep(100);const f=join(dir,'DevToolsActivePort');if(existsSync(f))port=readFileSync(f,'utf8').split('\n')[0]}
const t=await (await fetch(`http://127.0.0.1:${port}/json`)).json();const ws=new WebSocket(t.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r));
let id=0;const pend=new Map();const ev=[];ws.addEventListener('message',m=>{const d=JSON.parse(m.data);if(d.id&&pend.has(d.id)){pend.get(d.id)(d);pend.delete(d.id)}else ev.push(d)});
const send=(method,params={})=>new Promise((res,rej)=>{const i=++id;pend.set(i,d=>d.error?rej(new Error(d.error.message)):res(d.result));ws.send(JSON.stringify({id:i,method,params}))});
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:false});
await send('Page.navigate',{url:pathToFileURL(resolve(inp)).href});for(let i=0;i<100&&!ev.some(e=>e.method==='Page.loadEventFired');i++)await sleep(100);
await send('Runtime.evaluate',{expression:'document.fonts.ready.then(()=>1)',awaitPromise:true});await sleep(300);
const fn=`(MIN)=>{
const out=[];const scr=document.querySelector('.screen').getBoundingClientRect();
const rgba=s=>{const m=s.match(/rgba?\\(([^)]+)\\)/);if(!m)return[0,0,0,0];const p=m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number);return[p[0],p[1],p[2],p.length>3?p[3]:1]};
const comp=(top,bot)=>{const a=top[3];return[top[0]*a+bot[0]*(1-a),top[1]*a+bot[1]*(1-a),top[2]*a+bot[2]*(1-a),1]};
const lum=c=>{const f=v=>{v/=255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4};return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2])};
const cr=(x,y)=>{const a=lum(x),b=lum(y);return(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)};
const bgOf=el=>{let layers=[];let e=el;let img=false;while(e&&e!==document.documentElement){const cs=getComputedStyle(e);const c=rgba(cs.backgroundColor);if(c[3]>0)layers.push(c);if(c[3]>=1)break;e=e.parentElement}let base=[5,8,10,1];for(let i=layers.length-1;i>=0;i--)base=comp(layers[i],base);return base};
const texts=[];const w=document.createTreeWalker(document.querySelector('.screen'),NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){const s=n.textContent.trim();if(!s)continue;const el=n.parentElement;if(el.closest('svg,style,script'))continue;const r=document.createRange();r.selectNodeContents(n);const rects=[...r.getClientRects()].filter(q=>q.width>0);if(!rects.length)continue;
 const bb=r.getBoundingClientRect();const cs=getComputedStyle(el);texts.push({s,el,bb,fs:parseFloat(cs.fontSize),fw:+cs.fontWeight,col:rgba(cs.color),font:cs.fontFamily.split(',')[0]})}
const inScroll=el=>!!el.closest('[data-scroll]');
for(const t of texts){const e=t.el;
 if(!inScroll(e)&&(t.bb.right>scr.right+0.5||t.bb.left<scr.left-0.5||t.bb.bottom>scr.bottom+0.5||t.bb.top<scr.top-0.5))out.push('OFFSCREEN "'+t.s.slice(0,40)+'" '+[t.bb.left,t.bb.top,t.bb.right,t.bb.bottom].map(Math.round));
 // clipped by an overflow:hidden ancestor
 let p=e;while(p&&!p.classList?.contains('screen')){const cs=getComputedStyle(p);if(cs.overflow!=='visible'){const pr=p.getBoundingClientRect();if(!inScroll(e)&&(t.bb.right>pr.right+0.5||t.bb.left<pr.left-0.5||t.bb.bottom>pr.bottom+0.5||t.bb.top<pr.top-0.5))out.push('CLIPPED "'+t.s.slice(0,40)+'" by <'+p.tagName.toLowerCase()+'.'+p.className+'>');}p=p.parentElement}
 const bg=bgOf(e);const fg=comp(t.col,bg);const ratio=cr(fg,bg);const large=t.fs>=24||(t.fs>=18.66&&t.fw>=700);const need=large?3:4.5;
 const onimg=!!e.closest('.sono-plot')&&!e.closest('.tag');
 if(ratio<need)out.push('CONTRAST '+ratio.toFixed(2)+' (<'+need+') "'+t.s.slice(0,40)+'" '+t.fs+'px fg='+fg.map(Math.round)+' bg='+bg.map(Math.round));
 if(t.fs<11)out.push('TINY '+t.fs+'px "'+t.s.slice(0,30)+'"');
 // text taller than its box line count
 if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'&&getComputedStyle(e).overflow!=='visible')out.push('SCROLLW "'+t.s.slice(0,30)+'"');
}
// overlaps between text boxes from different non-nested elements
for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){const A=texts[i],B=texts[j];if(A.el===B.el||A.el.contains(B.el)||B.el.contains(A.el))continue;
 const x=Math.min(A.bb.right,B.bb.right)-Math.max(A.bb.left,B.bb.left),y=Math.min(A.bb.bottom,B.bb.bottom)-Math.max(A.bb.top,B.bb.top);
 if(x>1&&y>2)out.push('OVERLAP "'+A.s.slice(0,25)+'" x "'+B.s.slice(0,25)+'" ('+Math.round(x)+'x'+Math.round(y)+')')}
// tags vs other tags and vs phrase boxes / now line
const tags=[...document.querySelectorAll('.tag')].map(e=>({e,r:e.getBoundingClientRect(),t:e.textContent.trim()}));
for(let i=0;i<tags.length;i++)for(let j=i+1;j<tags.length;j++){const A=tags[i].r,B=tags[j].r;const x=Math.min(A.right,B.right)-Math.max(A.left,B.left),y=Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top);if(x>0&&y>0)out.push('TAG-OVERLAP '+tags[i].t+' x '+tags[j].t)}
const plot=document.querySelector('.sono-plot');
if(plot){const pr=plot.getBoundingClientRect();for(const t of tags){if(t.r.right>pr.right+1||t.r.left<pr.left-1||t.r.top<pr.top-1||t.r.bottom>pr.bottom+1)out.push('TAG outside plot: '+t.t+' '+[t.r.left-pr.left,t.r.top-pr.top,t.r.right-pr.right,t.r.bottom-pr.bottom].map(Math.round))}
 const boxes=[...document.querySelectorAll('.phrase')].map(e=>({e,r:e.getBoundingClientRect(),cls:e.className}));
 for(const t of tags){for(const b of boxes){if(b.e.contains(t.e))continue;const A=t.r,B=b.r;const x=Math.min(A.right,B.right)-Math.max(A.left,B.left),y=Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top);if(x>1&&y>1)out.push('TAG '+t.t+' covers box of '+(b.e.querySelector('.tag')||{}).textContent)}}}
// targets
for(const e of document.querySelectorAll('button,a,[role=button]')){const r=e.getBoundingClientRect();if(!e.closest('.screen'))continue;if(r.width<MIN-0.5||r.height<MIN-0.5)out.push('TARGET '+Math.round(r.width)+'x'+Math.round(r.height)+' <'+e.tagName.toLowerCase()+'.'+e.className+'> "'+e.textContent.trim().slice(0,25)+'"')}
// fonts
const fams=new Set(texts.map(t=>t.font));out.push('FONTS '+[...fams].join(' | '));
out.push('FONTS-LOADED '+[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.style).join(', '));
// layout summary: key blocks
for(const sel of ['.status','.sonocard','.listen','.top','.rows','.tabbar','.body','main','.card']){const e=document.querySelector(sel);if(e){const r=e.getBoundingClientRect();out.push('BOX '+sel+' '+[r.left-scr.left,r.top-scr.top,r.right-scr.left,r.bottom-scr.top].map(Math.round))}}
return out.join('\\n')}`;
const r=await send('Runtime.evaluate',{expression:`(${fn})(${MIN})`,returnByValue:true});
console.log(r.result.value||JSON.stringify(r));ws.close();ch.kill();
