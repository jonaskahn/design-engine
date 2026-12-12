// coarse ASCII view of a PNG (no vision available): node ascii.mjs <png> [cols] [x0 y0 x1 y1 in image px]
import {readFileSync} from 'node:fs';import {inflateSync} from 'node:zlib';
const [f,cols='110',...c]=process.argv.slice(2);const b=readFileSync(f);let p=8,W,H,ct,idat=[];
while(p<b.length){const l=b.readUInt32BE(p),t=b.toString('ascii',p+4,p+8);if(t==='IHDR'){W=b.readUInt32BE(p+8);H=b.readUInt32BE(p+12);ct=b[p+17]}if(t==='IDAT')idat.push(b.subarray(p+8,p+8+l));p+=12+l}
const bpp=ct===6?4:3;const raw=inflateSync(Buffer.concat(idat));const stride=W*bpp;const px=Buffer.alloc(W*H*bpp);
for(let y=0;y<H;y++){const ft=raw[y*(stride+1)];for(let x=0;x<stride;x++){const v=raw[y*(stride+1)+1+x];const a=x>=bpp?px[y*stride+x-bpp]:0,u=y?px[(y-1)*stride+x]:0,ul=(y&&x>=bpp)?px[(y-1)*stride+x-bpp]:0;
 let r=v;if(ft===1)r=v+a;else if(ft===2)r=v+u;else if(ft===3)r=v+((a+u)>>1);else if(ft===4){const pp=a+u-ul,pa=Math.abs(pp-a),pb=Math.abs(pp-u),pc=Math.abs(pp-ul);r=v+(pa<=pb&&pa<=pc?a:pb<=pc?u:ul)}px[y*stride+x]=r&255}}
let [x0,y0,x1,y1]=c.length?c.map(Number):[0,0,W,H];const C=+cols,cw=(x1-x0)/C,ch=cw*2;const R=Math.floor((y1-y0)/ch);const ramp=' .:-=+*#%@';
let out='';for(let r=0;r<R;r++){let line='';for(let k=0;k<C;k++){let sr=0,sg=0,sb=0,n=0;for(let y=Math.floor(y0+r*ch);y<Math.floor(y0+(r+1)*ch);y++)for(let x=Math.floor(x0+k*cw);x<Math.floor(x0+(k+1)*cw);x++){const i=(y*W+x)*bpp;sr+=px[i];sg+=px[i+1];sb+=px[i+2];n++}
 sr/=n;sg/=n;sb/=n;const L=(0.2126*sr+0.7152*sg+0.0722*sb)/255;let ch2=ramp[Math.min(9,Math.floor(Math.sqrt(L)*10))];
 if(sr>sb*1.5&&sr>120&&sg<sr*0.85)ch2='R';line+=ch2}out+=line+'\n'}console.log(out);
