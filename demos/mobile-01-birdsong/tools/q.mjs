// quick DOM query: node q.mjs <html> <w> <h> "<js expr returning string>"
import {spawn} from 'node:child_process';import {mkdtempSync,readFileSync,existsSync} from 'node:fs';import {tmpdir} from 'node:os';import {join,resolve} from 'node:path';import {pathToFileURL} from 'node:url';
const [inp,W,H,expr]=process.argv.slice(2);
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';const dir=mkdtempSync(join(tmpdir(),'q-'));
const ch=spawn(CHROME,['--headless=new','--remote-debugging-port=0',`--user-data-dir=${dir}`,'--no-first-run','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let port;for(let i=0;i<100&&!port;i++){await sleep(100);const f=join(dir,'DevToolsActivePort');if(existsSync(f))port=readFileSync(f,'utf8').split('\n')[0]}
const t=await (await fetch(`http://127.0.0.1:${port}/json`)).json();const ws=new WebSocket(t.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r));
let id=0;const pend=new Map();const ev=[];ws.addEventListener('message',m=>{const d=JSON.parse(m.data);if(d.id&&pend.has(d.id)){pend.get(d.id)(d);pend.delete(d.id)}else ev.push(d)});
const send=(method,params={})=>new Promise((res,rej)=>{const i=++id;pend.set(i,d=>d.error?rej(new Error(d.error.message)):res(d.result));ws.send(JSON.stringify({id:i,method,params}))});
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:+W,height:+H,deviceScaleFactor:1,mobile:false});
await send('Page.navigate',{url:pathToFileURL(resolve(inp)).href});for(let i=0;i<100&&!ev.some(e=>e.method==='Page.loadEventFired');i++)await sleep(100);
await send('Runtime.evaluate',{expression:'document.fonts.ready.then(()=>1)',awaitPromise:true});await sleep(300);
const r=await send('Runtime.evaluate',{expression:expr,returnByValue:true});console.log(r.result.value??JSON.stringify(r.exceptionDetails||r));ws.close();ch.kill();
