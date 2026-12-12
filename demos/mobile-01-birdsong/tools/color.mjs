// OKLCH helpers shared by palette + sonogram generator
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export function oklch2rgb(L,C,h){const a=C*Math.cos(h*Math.PI/180),b=C*Math.sin(h*Math.PI/180);return oklab2rgb(L,a,b)}
export function oklab2rgb(L,a,b){
  const l_=L+0.3963377774*a+0.2158037573*b,m_=L-0.1055613458*a-0.0638541728*b,s_=L-0.0894841775*a-1.2914855480*b;
  const l=l_**3,m=m_**3,s=s_**3;
  const r=+4.0767416621*l-3.3077115913*m+0.2309699292*s,g=-1.2684380046*l+2.6097574011*m-0.3413193965*s,bl=-0.0041960863*l-0.7034186147*m+1.7076147010*s;
  const f=x=>{x=clamp(x);return x<=0.0031308?12.92*x:1.055*x**(1/2.4)-0.055};
  return [f(r),f(g),f(bl)];
}
export const hex=rgb=>'#'+rgb.map(v=>Math.round(clamp(v)*255).toString(16).padStart(2,'0')).join('');
export const ok=(L,C,h)=>hex(oklch2rgb(L,C,h));
export function lum(rgb){const f=v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4;const[r,g,b]=rgb.map(f);return 0.2126*r+0.7152*g+0.0722*b}
export const hex2rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
export const contrast=(a,b)=>{const x=lum(hex2rgb(a)),y=lum(hex2rgb(b));return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)};
export function rgb2oklab(rgb){const f=v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4;const[r,g,b]=rgb.map(f);
 const l=Math.cbrt(0.4122214708*r+0.5363325363*g+0.0514459929*b),m=Math.cbrt(0.2119034982*r+0.6806995451*g+0.1073969566*b),s=Math.cbrt(0.0883024619*r+0.2817188376*g+0.6299787005*b);
 return [0.2104542553*l+0.7936177850*m-0.0040720468*s,1.9779984951*l-2.4285922050*m+0.4505937099*s,0.0259040371*l+0.7827717662*m-0.8086757660*s]}
// Sonogram ramp: dusk slate -> ash-blue -> bone; L strictly increasing (perceptually ordered), tuned like cividis
export const RAMP_ANCHORS=[[0.00,0.150,0.020,245],[0.18,0.265,0.055,250],[0.38,0.41,0.062,242],[0.58,0.60,0.035,215],[0.78,0.79,0.075,125],[1.00,0.955,0.085,98]];
export function ramp(t){t=clamp(t);let i=0;while(i<RAMP_ANCHORS.length-2&&t>RAMP_ANCHORS[i+1][0])i++;
 const A=RAMP_ANCHORS[i],B=RAMP_ANCHORS[i+1],u=(t-A[0])/(B[0]-A[0]);
 const la=[A[1],A[2]*Math.cos(A[3]*Math.PI/180),A[2]*Math.sin(A[3]*Math.PI/180)],lb=[B[1],B[2]*Math.cos(B[3]*Math.PI/180),B[2]*Math.sin(B[3]*Math.PI/180)];
 const m=la.map((v,k)=>v+(lb[k]-v)*u);return hex(oklab2rgb(...m))}
