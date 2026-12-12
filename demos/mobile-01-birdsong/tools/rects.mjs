// dump key element rects relative to .screen: node rects.mjs <html> W H sel1 sel2 ...
import {spawn} from 'node:child_process';import {mkdtempSync,readFileSync,existsSync} from 'node:fs';import {tmpdir} from 'node:os';import {join,resolve} from 'node:path';import {pathToFileURL} from 'node:url';
const [inp,W,H,...sels]=process.argv.slice(2);
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';const dir=mkdtempSync(join(tmpdir(),'rc-'));
const ch=spawn(CHROME,['--headless=new','--remote-debugging-port=0',`--user-data-dir=${dir}`,'--no-first-run','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let port;for(let i=0;i<100&&!port;i++){await sleep(100);const f=join(dir,'DevToolsActivePort');if(existsSync(f))port=readFileSync(f,'utf8').split('\n')[0]}
const t=await (await fetch(`http://127.0.0.1:${port}/json`)).json();const ws=new WebSocket(t.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r));
let id=0;const pend=new Map();const ev=[];ws.addEventListener('message',m=>{const d=JSON.parse(m.data);if(d.id&&pend.has(d.id)){pend.get(d.id)(d);pend.delete(d.id)}else ev.push(d)});
const send=(method,params={})=>new Promise((res,rej)=>{const i=++id;pend.set(i,d=>d.error?rej(new Error(d.error.message)):res(d.result));ws.send(JSON.stringify({id:i,method,params}))});
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:+W,height:+H,deviceScaleFactor:1,mobile:false});
await send('Page.navigate',{url:pathToFileURL(resolve(inp)).href});for(let i=0;i<100&&!ev.some(e=>e.method==='Page.loadEventFired');i++)await sleep(100);
await send('Runtime.evaluate',{expression:'document.fonts.ready.then(()=>1)',awaitPromise:true});await sleep(300);
const r=await send('Runtime.evaluate',{returnByValue:true,expression:`(()=>{const s=document.querySelector('.screen').getBoundingClientRect();const o=[];for(const q of ${JSON.stringify(sels)}){document.querySelectorAll(q).forEach((e,i)=>{const r=e.getBoundingClientRect();o.push(q+'#'+i+' x'+Math.round(r.left-s.left)+' y'+Math.round(r.top-s.top)+' w'+Math.round(r.width)+' h'+Math.round(r.height)+' b'+Math.round(r.bottom-s.top)+' r'+Math.round(r.right-s.left))})}return o.join('\\n')})()`});
console.log(r.result.value);ch.kill();process.exit(0);
