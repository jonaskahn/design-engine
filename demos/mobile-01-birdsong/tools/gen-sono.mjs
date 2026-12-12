// Generates the sonogram SVGs (traces only; axes, outlines and labels are HTML over them) + meta.json with phrase boxes.
// Deterministic (seeded). Heat ramp comes from color.mjs (OKLab, lightness strictly increasing).
import {writeFileSync,mkdirSync} from 'node:fs';
import {ramp} from './color.mjs';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
const here=dirname(fileURLToPath(import.meta.url));
const out=join(here,'..','assets','sono');mkdirSync(out,{recursive:true});

function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
const ease=u=>u*u*(3-2*u);
const FMAX=8;
// contour builders -> f(u) in kHz
const C={
  up:(a,b)=>u=>a+(b-a)*ease(u),
  down:(a,b)=>u=>a+(b-a)*ease(u),
  arch:(a,b,p)=>u=>{const m=Math.sin(Math.PI*u);return a+(b-a)*u+p*m},
  vee:(a,b,p)=>u=>a+(b-a)*u-p*Math.sin(Math.PI*u),
  flat:(a,vib=0,rate=7)=>u=>a+vib*Math.sin(u*rate*Math.PI*2),
  hook:(a,b)=>u=>a+(b-a)*Math.pow(u,2.2)
};
const note=(t0,t1,f,I,o={})=>({t0,t1,f,I,h2:o.h2??0.42,h3:o.h3??0.18,w:o.w??1,tag:o.tag});

function blackcap(r,s0,e0,{ending=true,crescendo=1}={}){
  const notes=[];let t=s0,fc=4.1,k=0;const endStart=ending?e0-1.15:e0;
  while(t<endStart){
    const d=0.06+r()*0.15;fc=Math.min(5.6,Math.max(2.7,fc+(r()-.5)*1.5));
    const span=0.5+r()*1.7,prog=(t-s0)/(e0-s0);
    const shape=['up','down','arch','vee','arch'][Math.floor(r()*5)];
    const a=fc-span/2,b=fc+span/2;
    const f=shape==='up'?C.up(a,b):shape==='down'?C.down(b,a):shape==='arch'?C.arch(a,b-0.3,0.45+r()*0.5):C.vee(b,a+0.2,0.4+r()*0.5);
    const I=(0.5+0.22*r())*(0.78+0.34*prog*crescendo);
    notes.push(note(t,t+d,f,Math.min(0.88,I),{h2:0.5,h3:0.2}));
    t+=d+0.012+r()*0.05;if(r()<0.09)t+=0.1;k++;
  }
  if(ending){ // loud fluting close: slow, clear whistled notes with a strong 2nd harmonic
    let tt=endStart+0.02;
    const seq=[[3.35,0.2,0.30],[3.9,0.17,0.40],[3.5,0.22,0.46],[4.25,0.2,0.34],[3.7,0.3,0.20]];
    for(const[fq,vib,dd]of seq){const d=Math.min(dd,e0-tt);if(d<=0.05)break;
      notes.push(note(tt,tt+d,C.flat(fq,vib*0.25,5),0.98,{h2:0.62,h3:0.3,w:1.35}));tt+=d+0.035}
  }
  return notes;
}
function robin(r,t0,n=5){const notes=[];let t=t0,f0=6.9;for(let i=0;i<n;i++){const d=0.1+r()*0.12;notes.push(note(t,t+d,C.down(f0,f0-1.1-r()*0.5),0.5+0.12*r(),{h2:0.22,h3:0.08,w:0.8}));f0-=0.35+r()*0.2;t+=d+0.03+r()*0.06}return notes}
function wren(t0,dur){const notes=[];for(let t=t0;t<t0+dur;t+=0.046){const p=(t-t0)/dur;notes.push(note(t,t+0.03,C.down(7.35-0.5*p,5.7-0.4*p),0.72+0.2*Math.sin(p*Math.PI),{h2:0.12,h3:0,w:0.85}))}return notes}
function chiff(t0,n){const notes=[];let t=t0;for(let i=0;i<n;i++){notes.push(note(t,t+0.075,C.arch(5.35,5.3,0.18),0.62,{h2:0.3,h3:0.1,w:0.9}));t+=0.17;notes.push(note(t,t+0.085,C.flat(4.35,0.05,2),0.62,{h2:0.3,h3:0.1,w:0.9}));t+=0.27}return notes}
function pigeon(t0,n=1){const notes=[];let t=t0;for(let k=0;k<n;k++){for(const[d,f,I]of[[0.28,0.56,0.46],[0.34,0.6,0.55],[0.22,0.54,0.4],[0.3,0.58,0.5]]){notes.push(note(t,t+d,C.arch(f,f-0.05,0.04),I,{h2:0.5,h3:0.28,w:1.7}));t+=d+0.09}t+=0.9}return notes}
function thrush(r,t0,n){const notes=[];let t=t0;for(let k=0;k<n;k++){const ph=[[0.12,2.4,4.9],[0.07,5.3,5.1],[0.07,5.3,5.1],[0.11,3.1,4.3]];for(const[d,a,b]of ph){notes.push(note(t,t+d,C.arch(a,b,0.2),0.74,{h2:0.4,h3:0.15}));t+=d+0.02}t+=0.3}return notes}
function skylark(r,t0,t1){const notes=[];let t=t0,fc=4.4;while(t<t1){const d=0.05+r()*0.09;fc=Math.min(6.3,Math.max(2.6,fc+(r()-.5)*1.6));notes.push(note(t,t+d,C.arch(fc-0.6,fc+0.6,0.4),0.66,{h2:0.3}));t+=d+0.008}return notes}
function greattit(t0,n){const notes=[];let t=t0;for(let i=0;i<n;i++){notes.push(note(t,t+0.17,C.down(5.3,4.6),0.82,{h2:0.35}));t+=0.2;notes.push(note(t,t+0.15,C.up(3.7,4.0),0.8,{h2:0.35}));t+=0.35}return notes}

function render({W,H,T,notes,seed=3,s=1,grid=true,bg=true,label}){
  const X=t=>t/T*W,Y=f=>H-f/FMAX*H;
  const parts=[];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="none">`);
  const bg0=ramp(0.0),bg1=ramp(0.045),n0=ramp(0.2);
  parts.push(`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg0}"/><stop offset=".62" stop-color="${ramp(0.015)}"/><stop offset="1" stop-color="${ramp(0.085)}"/></linearGradient>
<filter id="nz" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${(0.5/s).toFixed(3)} ${(0.16/s).toFixed(3)}" numOctaves="2" seed="${seed}"/><feColorMatrix type="matrix" values="0 0 0 0 ${parseInt(n0.slice(1,3),16)/255} 0 0 0 0 ${parseInt(n0.slice(3,5),16)/255} 0 0 0 0 ${parseInt(n0.slice(5,7),16)/255} 0 0 0 1.9 -0.78"/></filter>
<filter id="b" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${(0.9*s).toFixed(2)}"/></filter>
<filter id="b2" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${(0.35*s).toFixed(2)}"/></filter></defs>`);
  parts.push(`<rect width="${W}" height="${H}" fill="url(#g)"/>`);
  if(bg){parts.push(`<rect width="${W}" height="${H}" filter="url(#nz)" opacity=".55"/>`);
    parts.push(`<rect y="${Y(0.9)}" width="${W}" height="${H-Y(0.9)}" fill="${ramp(0.2)}" opacity=".28"/>`);}
  if(grid){for(const f of[2,4,6]){parts.push(`<line x1="0" x2="${W}" y1="${Y(f)}" y2="${Y(f)}" stroke="${ramp(0.34)}" stroke-width="${0.8*s}" stroke-dasharray="${2*s} ${5*s}" opacity=".5"/>`)}}
  // draw faint first
  const items=[];
  for(const n of notes){
    for(const[mul,amp,wmul]of[[1,1,1],[2,n.h2,0.72],[3,n.h3,0.5]]){
      if(amp<=0.02)continue;
      const I=n.I*amp;const N=Math.max(6,Math.round((n.t1-n.t0)*90));
      const segs=[];let cur=[];
      for(let i=0;i<=N;i++){const u=i/N;const f=n.f(u)*mul;if(f>FMAX-0.02||f<0.15){if(cur.length>1)segs.push(cur);cur=[];continue}
        cur.push([X(n.t0+(n.t1-n.t0)*u),Y(f)])}
      if(cur.length>1)segs.push(cur);
      for(const seg of segs){const d='M'+seg.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');items.push({d,I,w:n.w*wmul})}
    }
  }
  items.sort((a,b)=>a.I-b.I);
  const lay=(sel,fn)=>items.map(fn).join('');
  parts.push(`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g filter="url(#b)">`+
    lay(0,it=>`<path d="${it.d}" stroke="${ramp(Math.min(1,it.I*0.52))}" stroke-width="${(5.2*s*it.w).toFixed(2)}" opacity=".78"/>`)+`</g><g filter="url(#b2)">`+
    lay(0,it=>`<path d="${it.d}" stroke="${ramp(Math.min(1,it.I*0.8))}" stroke-width="${(2.7*s*it.w).toFixed(2)}"/>`)+`</g><g>`+
    lay(0,it=>`<path d="${it.d}" stroke="${ramp(Math.min(1,it.I*1.12))}" stroke-width="${(1.25*s*Math.min(1.2,it.w)).toFixed(2)}"/>`)+`</g></g></svg>`);
  return parts.join('');
}
const box=(notes,T,pad=0.12)=>{let t0=1e9,t1=-1e9,f0=1e9,f1=-1e9;for(const n of notes){t0=Math.min(t0,n.t0);t1=Math.max(t1,n.t1);for(let i=0;i<=20;i++){const f=n.f(i/20);f0=Math.min(f0,f);f1=Math.max(f1,f*(n.h2>0.4?1:1))}}
  const F0=Math.max(0.2,f0-0.35),F1=Math.min(FMAX-0.15,f1+0.6),a=Math.max(0,t0-pad),b=Math.min(T,t1+pad);
  return {l:(a/T*100).toFixed(2),w:((b-a)/T*100).toFixed(2),t:((1-F1/FMAX)*100).toFixed(2),h:((F1-F0)/FMAX*100).toFixed(2),r:(((T-b)/T)*100).toFixed(2),cx:((a+b)/2/T*100).toFixed(2)}};

const meta={};
function variant(name,{W,H,T,seed,s,build}){
  const r=rng(seed);const {notes,groups}=build(r,T);
  writeFileSync(join(out,name+'.svg'),render({W,H,T,notes,seed,s}));
  meta[name]={W,H,T,ratio:(W/H).toFixed(4)};for(const[k,v]of Object.entries(groups))meta[name][k]=box(v,T);
}
// iPhone: finished phrase 3.2-9.7 s, now = 12 s
variant('ios',{W:300,H:138,T:12,seed:11,s:1,build:(r,T)=>{
  const bc=blackcap(r,3.3,9.7);const ro1=robin(r,0.5,4),ro2=robin(r,10.35,3),wr=wren(1.55,0.95),pg=pigeon(0.3,1),pg2=pigeon(6.2,0).concat([]),ch=chiff(5.0,0);
  return {notes:[...bc,...ro1,...ro2,...wr,...pg],groups:{bc,ro:ro2,wr}}}});
// Android phone: phrase still running, reaches the right edge (now)
variant('android',{W:308,H:160,T:12,seed:23,s:1,build:(r,T)=>{
  const bc=blackcap(r,4.6,11.95,{ending:false,crescendo:0.7});const ro=robin(r,0.9,4),wr=wren(2.0,1.05),pg=pigeon(0.2,1),ch=chiff(2.8,2);
  return {notes:[...bc,...ro,...wr,...pg,...ch],groups:{bc,ro,wr}}}});
// iPad: 20 s window, finished phrase
variant('ipad',{W:488,H:290,T:20,seed:31,s:1.3,build:(r,T)=>{
  const bc=blackcap(r,8.4,16.9);const ro1=robin(r,0.6,5),ro2=robin(r,17.5,4),wr=wren(3.0,1.4),ch=chiff(5.8,4),pg=pigeon(0.2,1).concat(pigeon(10.5,0));
  return {notes:[...bc,...ro1,...ro2,...wr,...ch,...pg],groups:{bc,ro:ro2,wr,ch}}}});
// Android tablet: saved clip, 16 s
variant('android-tablet',{W:654,H:280,T:16,seed:47,s:1.5,build:(r,T)=>{
  const bc=blackcap(r,4.9,12.6);const ro=robin(r,0.8,5),wr=wren(13.3,1.3),ch=chiff(2.4,3),pg=pigeon(0.4,1);
  return {notes:[...bc,...ro,...wr,...ch,...pg],groups:{bc,ro,wr,ch}}}});
// species thumbnails (tape labels), 3 s windows
const thumbs={
  'blackcap':r=>blackcap(r,0.1,2.9),
  'robin':r=>[...robin(r,0.2,5),...robin(r,1.9,4)],
  'wren':r=>wren(0.4,2.2),
  'chiffchaff':r=>chiff(0.2,6),
  'woodpigeon':r=>pigeon(0.05,1),
  'songthrush':r=>thrush(r,0.1,3),
  'greattit':r=>greattit(0.1,4),
  'skylark':r=>skylark(r,0.05,2.95)
};
let k=100;for(const[n,fn]of Object.entries(thumbs)){const r=rng(k++);const notes=fn(r);writeFileSync(join(out,'t-'+n+'.svg'),render({W:96,H:56,T:3,notes,seed:k,s:0.5,grid:false}))}
writeFileSync(join(here,'meta.json'),JSON.stringify(meta,null,1));
console.log(JSON.stringify(meta,null,1));
