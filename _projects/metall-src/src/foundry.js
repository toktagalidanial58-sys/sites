import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mats,build,scale,env,me,J,mv,lathe,cv,tx} from './models.js';
import {base} from './engine.js';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=x=>x*x*x*(x*(x*6-15)+10),rg=(p,a,b)=>cl((p-a)/(b-a));
const NOISE=`float h3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
/* сцена 3: медь под прессом, в тигле и в слитке */
export function foundry(canvas,name){
 const {r,s,k,c}=base(canvas),m=mats();r.toneMappingExposure=1;s.environmentIntensity=.42;
 const BG=new T.Color('#0d1716');s.background=BG;s.fog=new T.Fog(BG,9,19);
 s.children.filter(o=>o.material&&o.material.type==='ShadowMaterial').forEach(o=>s.remove(o));
 let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const fl=me(new T.PlaneGeometry(40,30),new T.MeshStandardMaterial({color:'#3b4644',roughness:.62,metalness:.25,roughnessMap:m.rust.roughnessMap.clone()}));fl.material.roughnessMap.repeat.set(16,12);fl.rotation.x=-Math.PI/2;fl.castShadow=false;s.add(fl);
 k.color.set('#ffeeda');k.intensity=2.6;
 // пресс
 const prs=new T.Group();s.add(prs);
 const st=new T.MeshStandardMaterial({color:'#57635f',metalness:.85,roughness:.5,roughnessMap:m.zinc.roughnessMap}),yl=m.frame,ch=new T.MeshStandardMaterial({color:'#dfe4e4',metalness:1,roughness:.16});
 const add=(g,mt,x,y,z,p=s)=>{const o=me(g,mt);o.position.set(x,y,z);p.add(o);return o};
 add(new RoundedBoxGeometry(2.1,.34,1.5,3,.03),yl,0,.17,0,prs);add(new RoundedBoxGeometry(1.3,.08,1.16,3,.012),m.zinc,0,.38,0,prs);
 add(new RoundedBoxGeometry(2.1,.42,1.5,3,.04),yl,0,2.95,0,prs);
 for(const x of[-.9,.9])for(const z of[-.6,.6]){add(new T.CylinderGeometry(.062,.062,2.5,28),ch,x,1.6,z,prs);for(const y of[.37,2.7])add(new T.CylinderGeometry(.11,.11,.09,6),m.dark,x,y,z,prs)}
 add(new T.CylinderGeometry(.27,.27,.75,40),st,0,3.45,0,prs);add(new T.CylinderGeometry(.33,.33,.08,40),m.dark,0,3.18,0,prs);
 const ram=new T.Group();prs.add(ram);add(new RoundedBoxGeometry(1.24,.16,1.1,3,.014),m.zinc,0,.08,0,ram);add(new RoundedBoxGeometry(2.02,.13,1.42,3,.02),st,0,.225,0,ram);add(new T.CylinderGeometry(.15,.15,2,36),ch,0,1.28,0,ram);
 for(const x of[-.9,.9])for(const z of[-.6,.6])add(new T.CylinderGeometry(.115,.115,.2,28),m.dark,x,.225,z,ram);
 // куча меди: сплющивается в шейдере
 const geo=[],H0=1.02,at=(g,x,y,z,a=0,b=0,d=0)=>geo.push(mv(g,x,y,z,a,b,d));
 for(let i=0;i<9;i++){const pt=[],n=5+(R()*4|0),S=n*30,rad=.24+R()*.17;for(let j=0;j<=S;j++){const a=j/30*6.2832,w=Math.sin(j/S*40+i)*.022;pt.push(new T.Vector3(Math.cos(a)*(rad+w+R()*.004),(j/S-.5)*(.07+R()*.012)*1.4+Math.sin(a*2+i)*.03,Math.sin(a)*(rad*.92-w)))}
  const g=new T.TubeGeometry(new T.CatmullRomCurve3(pt),S*1.6|0,.0135+R()*.006,7,false);at(g,(R()-.5)*.22,.1+i*.098,(R()-.5)*.16,(R()-.5)*.5,R()*6,(R()-.5)*.5)}
 for(let i=0;i<26;i++){const l=.5+R()*.5,q=.018+R()*.016,g=lathe([[q*.8,-l/2],[q,-l/2],[q,l/2],[q*.8,l/2],[q*.8,-l/2]],16);const seg=g;at(seg,(R()-.5)*.35,.06+R()*.86,(R()-.5)*.62,1.57+(R()-.5)*.5,0,1.57+(R()-.5)*1.1)}
 for(let i=0;i<19;i++){const tp=i>10,g=new T.PlaneGeometry(.4+R()*.4,.3+R()*.3,14,12),p=g.attributes.position;for(let j=0;j<p.count;j++)p.setZ(j,Math.sin(p.getX(j)*9+i)*.05+Math.cos(p.getY(j)*11+i*2)*.045);g.computeVertexNormals();at(g,(R()-.5)*.6,tp?.93+R()*.07:.08+i*.083,(R()-.5)*.5,-1.57+(R()-.5)*(tp?.2:.8),(R()-.5)*(tp?.2:.6),R()*3)}
 const G0=J(geo.map(g=>{g=g.index?g.toNonIndexed():g;for(const a in g.attributes)if(!['position','normal','uv'].includes(a))g.deleteAttribute(a);return g}));
 {const p=G0.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,Math.max(.004,Math.min(H0,p.getY(i))))}
 const U={uK:{value:1},uH:{value:0},uT:{value:0}};
 const SQ=`float kk=1.-uK;float yy=position.y*uK;vec3 q0=vec3(position.x,position.y*2.,position.z);float a1=n3(q0*7.)-.5,a2=n3(q0*7.+9.)-.5,a3=n3(q0*13.+3.)-.5;transformed=vec3(position.x*(1.+kk*1.05)+a1*.13*kk,yy+a3*.05*kk,position.z*(1.+kk*.85)+a2*.13*kk);
 vec2 bx=vec2(.56,.49);vec2 ov=abs(transformed.xz)-bx;float lim=smoothstep(.15,.75,kk);if(ov.x>0.)transformed.x-=sign(transformed.x)*ov.x*lim*(.94+.06*a3);if(ov.y>0.)transformed.z-=sign(transformed.z)*ov.y*lim*(.94+.06*a1);transformed.y=clamp(transformed.y,.002,${H0}*uK+.012);`;
 const patch=(mt,col)=>{mt.onBeforeCompile=h=>{Object.assign(h.uniforms,U);h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nuniform float uK;varying vec3 vL;'+NOISE).replace('#include <begin_vertex>','vec3 transformed=vec3(position);'+SQ+'vL=position;');
  if(col){h.vertexShader=h.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n{float kk=1.-uK;vec3 q=position*9.;objectNormal=normalize(vec3(objectNormal.x+(n3(q)-.5)*1.5*kk,objectNormal.y/max(uK,.35),objectNormal.z+(n3(q+7.)-.5)*1.5*kk));}');
   h.fragmentShader=h.fragmentShader.replace('#include <common>','#include <common>\nuniform float uH,uT;varying vec3 vL;'+NOISE).replace('#include <color_fragment>','#include <color_fragment>\nfloat od=n3(vL*5.);diffuseColor.rgb*=mix(vec3(.5,.42,.4),vec3(1.12),smoothstep(.25,.7,od));').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat ht=clamp(uH*1.5-.5*n3(vL*4.),0.,1.);totalEmissiveRadiance+=mix(vec3(.9,.03,.0),vec3(3.6,1.05,.16),ht)*ht*ht*1.5;')}};return mt};
 const cm=m.copper.clone();cm.side=T.DoubleSide;cm.color.set('#d47c4a');cm.roughness=.62;patch(cm,1);
 const bale=new T.Group(),bm=new T.Mesh(G0,cm);bm.castShadow=bm.receiveShadow=true;bm.frustumCulled=false;const dm=patch(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide}));bm.customDepthMaterial=dm;bale.add(bm);
 const core=new T.Mesh(new T.BoxGeometry(.98,.86,.84),new T.MeshStandardMaterial({color:'#7d4227',metalness:.9,roughness:.8,roughnessMap:m.rust.roughnessMap,bumpMap:m.rust.roughnessMap,bumpScale:3,emissive:'#ff5a10',emissiveIntensity:0}));bale.add(core);s.add(bale);
 // расплав
 const lava=(o={})=>{const u={t:U.uT,a:{value:0},b:{value:1},f:{value:1},...o.u};return new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,vertexShader:`varying vec3 w;varying vec2 vu;void main(){vu=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader:`uniform float t,a,b,f;varying vec3 w;varying vec2 vu;${NOISE}void main(){${o.s?`if(vu.x<a||vu.x>b)discard;vec3 q=vec3(vu.x*7.-t*3.4,vu.y*5.,t*.4);float n=n3(q)*.6+n3(q*2.3)*.4;n=.55+n*.5;`:`vec3 q=vec3(w.x*3.2,w.z*3.2,t*.22);q.x+=n3(q+t*.1)*1.6;float n=n3(q)*.55+n3(q*2.4+4.)*.3+n3(q*5.)*.15;n=smoothstep(.2,.72,n);`}
  vec3 col=mix(vec3(.75,.05,.0),vec3(3.2,.82,.07),smoothstep(0.,.5,n));col=mix(col,vec3(5.4,3.1,.95),smoothstep(.5,1.,n));gl_FragColor=vec4(col*f,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})};
 // тигель: ось наклона у носика
 const CX=4.35,CY=2.2,TL=1.1,rig=new T.Group(),pot=new T.Group();s.add(rig);pot.position.set(CX,CY-.22,0);rig.add(pot);
 const pg=lathe([[0,-1.0],[.34,-1.0],[.43,-.95],[.55,-.4],[.6,-.02],[.62,.0],[.6,.03],[.535,.03],[.515,-.0],[.47,-.4],[.36,-.86],[0,-.9]],72);{const p=pg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),w=Math.exp(-a*a*14)*cl((y+.3)/.3);p.setX(i,x+w*.1);p.setY(i,y-w*.05)}pg.computeVertexNormals()}
 const gm=new T.MeshStandardMaterial({color:'#4b4a48',metalness:.35,roughness:.85,roughnessMap:m.rust.roughnessMap,bumpMap:m.rust.roughnessMap,bumpScale:1.2,side:T.DoubleSide,emissive:'#ff3c08',emissiveIntensity:0});
 const P=(g,mt,x,y,z)=>add(g,mt,x,y+.22,z,pot);P(pg,gm,0,0,0);
 for(const y of[-.22,-.62]){const rr=y>-.4?.588:.525;const g=new T.CylinderGeometry(rr+.02,rr-.002,.075,64,1,true);const o=P(g,m.rust,0,y,0);o.material=m.rust}
 for(const z of[-1,1]){const o=P(new T.CylinderGeometry(.07,.07,.34,28),st,0,-.22,z*.74);o.rotation.x=Math.PI/2;}
 // стойка тигля
 for(const z of[-1,1]){const g=add(new RoundedBoxGeometry(.2,2.08,.14,3,.02),yl,CX,1.04,z*.98,rig);add(new RoundedBoxGeometry(.9,.12,.3,3,.02),yl,CX,.06,z*.98,rig);const j=add(new T.CylinderGeometry(.15,.15,.2,36),m.dark,CX,1.98,z*.98,rig);j.rotation.x=Math.PI/2;g.userData=1}
 const pool=new T.Mesh(new T.CircleGeometry(1,64),lava());pool.rotation.x=-Math.PI/2;s.add(pool);
 // форма и слиток
 const MX=5.62,mould=new T.Group();mould.position.set(MX,.0,0);s.add(mould);
 const taper=(g,t)=>{g.computeBoundingBox();const h=g.boundingBox.max.y,p=g.attributes.position;for(let i=0;i<p.count;i++){const f=1+t*p.getY(i)/h;p.setX(i,p.getX(i)*f);p.setZ(i,p.getZ(i)*f)}g.computeVertexNormals();return g};
 const w=1.16,d=.62,h=.42,iron=new T.MeshStandardMaterial({color:'#3d4342',metalness:.7,roughness:.7,roughnessMap:m.rust.roughnessMap,emissive:'#ff3406',emissiveIntensity:0});
 [[w/2+.05,0,.1,d+.2],[-w/2-.05,0,.1,d+.2],[0,d/2+.05,w,.1],[0,-d/2-.05,w,.1]].forEach(([x,z,a,b])=>add(new RoundedBoxGeometry(a,h,b,3,.012),iron,x,h/2,z,mould));add(new T.BoxGeometry(w,.06,d),iron,0,.03,0,mould);
 const melt=new T.Mesh(new T.PlaneGeometry(w-.002,d-.002),lava());melt.rotation.x=-Math.PI/2;s.add(melt);
 const im=m.copper.clone();im.roughness=.36;im.roughnessMap=m.zinc.roughnessMap;im.color.set('#e0875a');im.emissive=new T.Color('#ff4a0c');im.emissiveIntensity=0;const ing=new T.Group();ing.add(me(taper(new RoundedBoxGeometry(1.06,.27,.5,6,.035),.07),im));
 const tc=cv(1024,460,(g,W,H)=>{const t=name?name.toUpperCase():'Cu';let f=210;do{g.font=`800 ${f}px Commissioner,Arial`;f-=6}while(g.measureText(t).width>W*.86&&f>40);g.textAlign='center';g.textBaseline='middle';const y=H*.52;g.fillStyle='rgba(255,214,180,.75)';g.fillText(t,W/2+3,y+5);g.fillStyle='rgba(52,18,6,.92)';g.fillText(t,W/2,y);g.strokeStyle='rgba(52,18,6,.7)';g.lineWidth=6;g.strokeRect(46,40,W-92,H-80);g.strokeStyle='rgba(255,214,180,.55)';g.lineWidth=3;g.strokeRect(50,45,W-92,H-80)});
 const lab=new T.Mesh(new T.PlaneGeometry(.92,.413),new T.MeshStandardMaterial({map:tx(tc,1),transparent:true,metalness:.4,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2}));lab.material.map.wrapS=lab.material.map.wrapT=T.ClampToEdgeWrapping;lab.rotation.x=Math.PI/2;lab.rotation.z=0;lab.position.y=-.1365;ing.add(lab);s.add(ing);
 // струя
 const A=new T.Vector3(CX+.72*Math.cos(TL)+.2*Math.sin(TL)-.05,CY-.22-.72*Math.sin(TL)+.2*Math.cos(TL)+.015,0),BB=new T.Vector3(MX-.05,.12,0),cu=new T.CatmullRomCurve3([...Array(14)].map((_,i)=>{const t=i/13;return new T.Vector3(mix(A.x,BB.x,1-Math.pow(1-t,1.5)),mix(A.y+.02,BB.y,t*t*.86+t*.14),0)}));
 const sg=new T.TubeGeometry(cu,60,1,18,false);{const p=sg.attributes.position,u=sg.attributes.uv,q=new T.Vector3();for(let i=0;i<p.count;i++){const t=u.getX(i);cu.getPointAt(t,q);const rr=mix(.068,.034,Math.sqrt(t))*(1+.07*Math.sin(t*34))*Math.sqrt(cl(t/.05,.02));p.setXYZ(i,q.x+(p.getX(i)-q.x)*rr,q.y+(p.getY(i)-q.y)*rr,(p.getZ(i))*rr*1.35)}sg.computeVertexNormals()}
 const jet=new T.Mesh(sg,lava({s:1}));s.add(jet);
 // свечение и искры
 const gt=tx(cv(128,128,(g)=>{const a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'rgba(255,190,110,.9)');a.addColorStop(.25,'rgba(255,120,40,.38)');a.addColorStop(.6,'rgba(255,70,10,.09)');a.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=a;g.fillRect(0,0,128,128)}),1);
 const gl=()=>{const o=new T.Sprite(new T.SpriteMaterial({map:gt,blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));s.add(o);return o},g1=gl(),g2=gl();
 const l1=new T.PointLight('#ff7a2a',0,9,1.7),l2=new T.PointLight('#ff7a2a',0,8,1.7);s.add(l1,l2);
 const N=220,sp=new T.BufferGeometry(),sa=new Float32Array(N*4),sb=new Float32Array(N*3);for(let i=0;i<N;i++){const a=R()*6.283,e=.4+R()*1.15,v=.7+R()*1.7;sa.set([Math.cos(a)*v*Math.cos(e),Math.sin(e)*v*1.7,Math.sin(a)*v*Math.cos(e)*.8,R()],i*4);sb.set([.5+R()*.8,.5+R(),0],i*3)}sp.setAttribute('position',new T.BufferAttribute(sb,3));sp.setAttribute('v',new T.BufferAttribute(sa,4));
 const su={t:U.uT,o:{value:new T.Vector3()},f:{value:0},z:{value:1}},spk=new T.Points(sp,new T.ShaderMaterial({uniforms:su,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`uniform float t,f,z;uniform vec3 o;attribute vec4 v;varying float a;void main(){float l=position.x,k=fract(t/l+v.w),q=k*l;vec3 p=o+v.xyz*q+vec3(0.,-4.6*q*q,0.);p.y=max(p.y,.02);a=(1.-k)*step(v.w,f);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=z*position.y*(1.-k*.6)/-m.z;}`,fragmentShader:`varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5||a<=0.)discard;gl_FragColor=vec4(vec3(1.,.62+.3*a,.22+.5*a*a)*(1.6-d*2.),a);}`}));spk.frustumCulled=false;s.add(spk);
 let W=1,H=1,p=0,on=false,raf=0,last=0,dirty=true,port=true,calm=false;const heatOf=p=>p<.43?20:p<.83?mix(20,1085,rg(p,.43,.58)):mix(1085,20,rg(p,.83,.985));const v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),e=new T.Euler();
 const KEY=()=>port?[[0,[-2.0,2.2,8.6],[0,1.72,0]],[.3,[-1.7,1.65,6.6],[0,1.35,0]],[.38,[-1.3,1.75,6.6],[.1,1.4,0]],[.46,[.7,2.5,7.2],[1.95,2.1,0]],[.54,[CX-.9,3.6,6.6],[CX+.05,1.65,0]],[.64,[CX-.1,3.1,7.8],[CX+.45,1.45,0]],[.8,[CX+.5,2.7,8.2],[CX+.72,1.25,0]],[.84,[CX+.9,2.6,7],[CX+1.1,1.0,0]],[.94,[MX-.25,1.7,4.6],[MX,.92,0]],[1,[MX-.2,1.65,4.5],[MX,.92,0]]]
  :[[0,[-3.4,2.1,7.2],[-1.15,1.7,0]],[.3,[-2.6,1.5,4.8],[-.75,1.05,0]],[.38,[-2.1,1.7,5],[-.5,1.15,0]],[.46,[.6,2.3,5.6],[1.6,1.8,0]],[.54,[CX-1.9,3.4,5.2],[CX-.8,1.6,0]],[.64,[CX-.8,2.7,5.8],[CX-.1,1.35,0]],[.82,[CX-.2,2.3,5.6],[CX+.1,1.05,0]],[.94,[MX-.5,1.5,4],[MX-.62,.78,0]],[1,[MX-.45,1.45,3.9],[MX-.62,.78,0]]];
 let K=KEY();const cam=()=>{let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const u=ss(rg(p,K[i][0],K[i+1][0]));a.fromArray(K[i][1]).lerp(v.fromArray(K[i+1][1]),u);b.fromArray(K[i][2]).lerp(v.fromArray(K[i+1][2]),u);const f=port?cl(.462/(W/H),.75,1.12):cl(1.6/(W/H),.92,1.35);a.sub(b).multiplyScalar(f).add(b);c.position.copy(a);c.lookAt(b);
  k.target.position.set(b.x,0,0);k.position.set(b.x-3.4,6.4,4.2)};
 const draw=()=>{cam();const down=ss(rg(p,.02,.09)),cr=rg(p,.09,.27),kk=mix(1,.4,Math.pow(cr,.8)),up=ss(rg(p,.29,.37)),top=.42;
  U.uK.value=kk;core.position.y=.47*kk;core.scale.set(1,kk,1);core.visible=kk<.62;
  ram.position.y=mix(mix(2.02,top+H0*kk+.012,cr>0?1:down),2.05,up);
  const fy=rg(p,.4,.53),u=ss(fy),sink=ss(rg(p,.52,.6));bale.position.set(mix(0,CX,u),mix(top,CY+.06,u)+Math.sin(u*Math.PI)*1.15-sink*.95,0);bale.rotation.set(Math.sin(u*Math.PI)*.35,u*1.3,Math.sin(u*Math.PI)*.4);bale.scale.setScalar(mix(1,.62,u));bale.visible=sink<1;
  const heat=rg(p,.43,.58);U.uH.value=heat;core.material.emissiveIntensity=heat*heat*2.4;
  const tl=ss(rg(p,.63,.7))*TL,bk=ss(rg(p,.815,.87)),tilt=tl*(1-bk);pot.rotation.z=-tilt;gm.emissiveIntensity=.035*heat;
  const lev=mix(-.42,-.1,ss(rg(p,.53,.61))),slide=ss(rg(p,.86,.94));rig.position.x=-slide*3.2;prs.visible=p<.62;
  // поверхность расплава остаётся ровной при наклоне
  const tq=ss(cl(tilt/.85)),rr=mix(.505,.085,tq);pool.position.set(CX+mix(0,.42,tq),CY+mix(lev,-.735,tq),0);pool.scale.set(rr,rr*mix(1,.9,tq),1);pool.visible=p<.815&&p>.36;pool.material.uniforms.f.value=.75+.25*heat;
  const hd=rg(p,.685,.72),tlr=rg(p,.79,.825);jet.visible=hd>0&&tlr<1;jet.material.uniforms.a.value=tlr;jet.material.uniforms.b.value=hd;
  const fill=rg(p,.715,.82),cool=rg(p,.83,.91);melt.visible=fill>0&&cool<.5;melt.position.set(MX,.065+fill*.27,0);melt.material.uniforms.f.value=1-cool*1.7;
  const out=ss(rg(p,.865,.915)),turn=ss(rg(p,.9,.97));ing.visible=cool>.12;ing.position.set(MX,mix(.2,1.02,out),mix(0,.18,turn));ing.rotation.set(-turn*(Math.PI/2+.4),Math.sin(U.uT.value*.7)*.07*turn,0);const ih=Math.pow(1-rg(p,.85,.965),1.6);im.emissiveIntensity=ih*3.2;lab.material.opacity=rg(p,.9,.96);iron.emissiveIntensity=.05*fill*(1-cool);
  const hot1=(.35+.65*heat)*rg(p,.36,.46)*(1-rg(p,.82,.88)),hot2=(jet.visible||fill>0?1:0)*rg(p,.71,.735)*(1-rg(p,.84,.95)),fk=.93+.07*Math.sin(U.uT.value*9)+.03*Math.sin(U.uT.value*23);
  l1.position.set(CX+.1,CY+.45,.5);l1.intensity=26*hot1*fk;l2.position.set(MX,.75,.35);l2.intensity=22*hot2*fk;g1.position.set(CX+tilt*.28,CY+.1-tilt*.42,.1);g1.scale.setScalar(mix(3.2,2.4,tilt));g1.material.opacity=hot1*mix(.62,.3,tilt);g2.position.set(MX,.42,.1);g2.scale.setScalar(2.7);g2.material.opacity=hot2*.72;
  const s1=rg(p,.53,.55)*(1-rg(p,.59,.63)),s2=rg(p,.715,.73)*(1-rg(p,.81,.83));su.f.value=Math.max(s1*.8,s2);su.o.value.set(s2>0?BB.x:CX,s2>0?mix(.12,.36,fill):CY-.05,0);spk.visible=su.f.value>0;
  k.intensity=mix(2.9,1.15,rg(p,.42,.52))+rg(p,.88,.96)*2.6;s.environmentIntensity=mix(.8,.24,rg(p,.42,.52))+rg(p,.88,.96)*.95;
  r.render(s,c)};
 const loop=t=>{raf=0;const dt=Math.max(.001,Math.min(.05,(t-last)/1000||0));last=t;const live=!calm&&p>.36;if(live)U.uT.value+=dt;if(live||dirty){dirty=false;draw()}if(on&&live)raf=requestAnimationFrame(loop)};
 const kick=()=>{dirty=true;if(on&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}};
 const size=()=>{W=canvas.clientWidth;H=canvas.clientHeight;if(!W)return;port=W/H<.95;K=KEY();const pr=Math.min(devicePixelRatio||1,port?1.8:1.5);r.setPixelRatio(pr);su.z.value=H*pr*.05;r.setSize(W,H,false);c.aspect=W/H;c.fov=port?34:30;port?c.setViewOffset(W,H,0,H*.075,W,H):c.clearViewOffset();c.updateProjectionMatrix();Object.assign(k.shadow.camera,{left:-3,right:3,top:3.4,bottom:-2.4,near:.5,far:16});k.shadow.camera.updateProjectionMatrix();kick()};
 size();return{size,run(x){on=x;if(x)kick();else if(raf){cancelAnimationFrame(raf);raf=0}},progress(x){if(Math.abs(x-p)>.0003){p=x;kick()}return heatOf(p)},calm(x){calm=x},still(x,t=2){p=x;U.uT.value=t;draw();return heatOf(p)}};
}
/* сцена 4: предметы падают на весы в расчёте */
export function desk(canvas){
 const {r,s,k,c}=base(canvas),m=mats(),sc=scale(m);s.add(sc.g);const X=Math.PI/2,Y=.2;
 const T0=[['radiator',5,i=>[[-.64,Y+.045+i*.088,-.34],[-X,0,i%2*.05-.02]]],['battery',4,i=>[[-.72+(i%2)*.3*(1),Y+.1+(i>>1)*.196,.45],[0,.06*(i%3-1),0]]],['wheel',3,i=>[[-.07,Y+.1+i*.197,-.36],[0,i*.5,0]]],['disc',6,i=>[[.62+(i%2)*.0,Y+.012+i*.052,.52],[0,i*.7,0]]],['beam',4,i=>[[.38,Y+.077+(i>>1)*.152,.06+(i%2)*.135],[0,(i%3-1)*.015,0]]],['bars',3,i=>[[.02,Y+.018+i*.058,.36+i*.006],[0,(i%2)*.03,0]]],['cans',3,i=>[[-.08+i*.2,Y,.58],[0,i*1.3,0]]],['coil',5,i=>[[.57,Y+.045+i*.078,-.36],[0,i*1.7,0]]]];
 T0[1][2]=i=>[[-.76+(i%2)*.31,Y+.1+(i>>1)*.197,.36],[0,.05*(i%3-1),0]];T0[5][2]=i=>[[.36,Y+.018+i*.056,.33],[0,(i%2)*.03-.01,0]];
 const mk=t=>{if(t==='bars'){const g=new T.Group();for(let i=0;i<6;i++){const o=build.rebar(m);o.position.set((i%3-1)*.02,i>3?.026:0,(i%4-1.5)*.034+(i>3?.017:0));g.add(o)}return g}if(t==='cans'){const g=new T.Group();[[-.05,.06,0,0],[.045,.06,.03,0],[0,.037,-.075,1.57]].forEach((q,i)=>{const o=build.can(m);o.position.set(q[0],q[1],q[2]);o.rotation.set(q[3],i,q[3]?.8:0);g.add(o)});return g}return build[t](m)};
 const pool=T0.map(([t,n,f])=>[...Array(n)].map((_,i)=>{const[p,e]=f(i);return{t,p:new T.Vector3(...p),e:new T.Euler(...e),q:new T.Quaternion().setFromEuler(new T.Euler(...e)),o:null,h:0,v:0,on:0,u:0,tw:(i%2?1:-1)*(.25+i*.05)}}));
 let W=1,H=1,on=false,raf=0,last=0,goal=0,shown=0,dip=0,dv=0;const q=new T.Quaternion(),ax=new T.Vector3(.7,.2,.5).normalize();
 const step=dt=>{let mvg=false;for(const l of pool)for(const a of l){if(!a.o)continue;if(a.on){if(a.h>0||a.v!==0){mvg=true;a.v-=7.5*dt;a.h+=a.v*dt;if(a.h<=0){a.h=0;const hit=-a.v;if(!a.hit){a.hit=1;dv-=Math.min(.42,hit*.09)}a.v=hit>.7?hit*.24:0}}}else if(a.u<1){mvg=true;a.u=Math.min(1,a.u+dt*3.2);a.h=a.u*a.u*1.1;if(a.u>=1)a.o.visible=false}
   if(a.o.visible){a.o.position.copy(a.p);a.o.position.y+=a.h+dip;q.setFromAxisAngle(ax,a.tw*Math.min(1,a.h*1.2));a.o.quaternion.copy(a.q).premultiply(q);a.o.scale.setScalar(a.on?1:1-a.u*a.u*.98)}}
  dv+=(-dip*420-dv*17)*dt;dip+=dv*dt;if(Math.abs(dip)+Math.abs(dv)>.0006)mvg=true;else dip=dv=0;sc.g.position.y=dip*.6;
  const d=goal-shown;if(Math.abs(d)>.04){shown+=d*Math.min(1,dt*6);mvg=true}else shown=goal;sc.show(shown);return mvg};
 const loop=t=>{raf=0;const dt=Math.max(.001,Math.min(.033,(t-last)/1000||0));last=t;const g=step(dt);r.render(s,c);if(on&&g)raf=requestAnimationFrame(loop)};
 const kick=()=>{if(on&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}};
 const size=()=>{W=canvas.clientWidth;H=canvas.clientHeight;if(!W)return;r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(W,H,false);c.aspect=W/H;c.fov=26;const d=Math.max(5.35,6.7/c.aspect);c.position.set(-d*.3,d*.44+.6,d*.86);c.lookAt(.06,.7,-.1);c.updateProjectionMatrix();k.position.set(-3,6,3.4);Object.assign(k.shadow.camera,{left:-1.9,right:1.9,top:1.9,bottom:-1.7,near:1,far:13});k.shadow.camera.updateProjectionMatrix();kick()};
 const setQ=(qs,kg)=>{goal=kg;qs.forEach((n,i)=>pool[i].forEach((a,j)=>{const w=j<n?1:0;if(w===a.on)return;a.on=w;if(w){if(!a.o){a.o=mk(a.t);s.add(a.o)}a.o.visible=true;a.h=1.15;a.v=-.2;a.hit=0;a.u=0}else a.u=0}));kick()};
 size();return{size,run(x){on=x;if(x)kick();else if(raf){cancelAnimationFrame(raf);raf=0}},set:setQ,sim(n){for(let i=0;i<n;i++)step(1/60);r.render(s,c)}};
}
