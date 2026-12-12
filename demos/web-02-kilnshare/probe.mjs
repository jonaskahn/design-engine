// prints natural heights of regions (rows set to auto) over CDP
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const [W,H,expr]=[+process.argv[2]||1440,+process.argv[3]||900,process.argv[4]];
const dir = mkdtempSync(join(tmpdir(), 'pr-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new','--remote-debugging-port=0',`--user-data-dir=${dir}`,'--no-first-run','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let port; for(let i=0;i<100&&!port;i++){await sleep(100);const f=join(dir,'DevToolsActivePort');if(existsSync(f))port=readFileSync(f,'utf8').split('\n')[0];}
const t=await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws=new WebSocket(t.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r));
let id=0;const pend=new Map();const ev=[];ws.addEventListener('message',m=>{const d=JSON.parse(m.data);if(d.id&&pend.has(d.id)){pend.get(d.id)(d);pend.delete(d.id)}else ev.push(d)});
const send=(method,params={})=>new Promise(res=>{const i=++id;pend.set(i,d=>res(d.result||d));ws.send(JSON.stringify({id:i,method,params}))});
await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:false});
await send('Page.navigate',{url:pathToFileURL(resolve(here,'index.html')).href});
for(let i=0;i<100&&!ev.some(e=>e.method==='Page.loadEventFired');i++)await sleep(100);
await sleep(400);
const r=await send('Runtime.evaluate',{expression:expr,returnByValue:true});
console.log(JSON.stringify(r.result?.value ?? r,null,1));ws.close();chrome.kill();
