import * as THREE from 'three';
export const rnd=(s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(888);
// бесшовный шум
const P=new Float32Array(4096);for(let i=0;i<4096;i++)P[i]=rnd();
const h2=(x,y,p,s)=>P[(((x%p+p)%p)*57+((y%p+p)%p)*131+s*977)&4095];
export function noise(u,v,p,s=0){const x=u*p,y=v*p,i=Math.floor(x),j=Math.floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);
 return (h2(i,j,p,s)*(1-a)+h2(i+1,j,p,s)*a)*(1-b)+(h2(i,j+1,p,s)*(1-a)+h2(i+1,j+1,p,s)*a)*b}
export function fbm(u,v,p,o,s=0){let r=0,a=.5,n=0;for(let i=0;i<o;i++){r+=a*noise(u,v,p,s+i*7);n+=a;a*=.5;p*=2}return r/n}
// RG = нормаль, B и A = карты материала
export function pbr(size,fn,str,aniso){const H=new Float32Array(size*size),D=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const r=fn(x/size,y/size),i=y*size+x;H[i]=r[0];D[i*4+2]=Math.min(255,Math.max(0,r[1]*255));D[i*4+3]=Math.min(255,Math.max(0,r[2]*255))}
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=y*size+x,dx=(H[y*size+(x+1)%size]-H[y*size+(x+size-1)%size])*str,dy=(H[((y+1)%size)*size+x]-H[((y+size-1)%size)*size+x])*str,l=1/Math.hypot(dx,dy,1);
  D[i*4]=(-dx*l*.5+.5)*255;D[i*4+1]=(-dy*l*.5+.5)*255}
 const t=new THREE.DataTexture(D,size,size);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=aniso;t.needsUpdate=true;return t}
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const asphalt=a=>pbr(512,(u,v)=>{const g=noise(u,v,170,1)*.6+noise(u,v,256,2)*.4,c=Math.abs(noise(u,v,7,4)-.5),cr=sm(.012,0,c)*sm(.45,.7,noise(u,v,5,9));
  return[g*.5-cr*.8+fbm(u,v,8,3,5)*.5,.35+g*.5,sm(.40,.62,fbm(u,v,5,4,3))]},2.2,a);
export const snowT=a=>pbr(256,(u,v)=>{const f=fbm(u,v,6,5,11);return[f*2.2+noise(u,v,90,3)*.12,f,noise(u,v,128,4)]},3.2,a);
export const wall=a=>pbr(512,(u,v)=>{ // B: кирпич/шов, A: вариация
  const rows=16,cols=8,r=Math.floor(v*rows),uu=u*cols+(r%2)*.5,fx=uu-Math.floor(uu),fy=v*rows-r,m=Math.min(sm(0,.07,fx),sm(0,.07,1-fx),sm(0,.13,fy),sm(0,.13,1-fy)),id=h2(Math.floor(uu)%cols,r,64,3);
  return[m*.8+noise(u,v,128,5)*.35,m,id*.6+fbm(u,v,24,3,2)*.4]},1.6,a);
export const pave=a=>pbr(256,(u,v)=>{const n=8,x=u*n,y=v*n,fx=x-Math.floor(x),fy=y-Math.floor(y),m=Math.min(sm(0,.06,fx),sm(0,.06,1-fx),sm(0,.06,fy),sm(0,.06,1-fy));
  return[m*.7+noise(u,v,100,2)*.3,m,h2(Math.floor(x),Math.floor(y),64,6)]},1.8,a);
