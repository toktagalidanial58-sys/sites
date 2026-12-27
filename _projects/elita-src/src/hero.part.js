/* ---------- first screen: the club's emblem cast in gold, standing on still water under the mountains ---------- */
const HERO={p:0,spin:0,rel:1,tap:null};
function hero(v){const {sc,cam,r}=v,por=innerWidth<innerHeight;let need=4;const okk=()=>{need--};
  const T=(u,wrap)=>{const x=tex(u,okk);x.wrapS=wrap?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;x.anisotropy=wrap?1:4;return x};
  const sky=T('img/sky.webp?1'),env=T('img/env.webp?1',1),rel=T('img/relief.webp?1');sky.generateMipmaps=false;sky.minFilter=THREE.LinearFilter;
  const NR=128,DOM=3.4,CZ=.35;let a0=new Float32Array(NR*NR),a1=new Float32Array(NR*NR),calmN=0;const rd=new Uint16Array(NR*NR*4),rt=new THREE.DataTexture(rd,NR,NR,THREE.RGBAFormat,THREE.HalfFloatType);rt.magFilter=rt.minFilter=THREE.LinearFilter;rt.needsUpdate=true;const hf=THREE.DataUtils.toHalfFloat;
  const RT=new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,type:THREE.HalfFloatType});
  const U={sky:{value:sky},env:{value:env},rel:{value:rel},rip:{value:rt},mir:{value:RT.texture},t:{value:0},flip:{value:1},res:{value:new THREE.Vector2(1,1)},inv:{value:new THREE.Matrix4()},zoom:{value:por?.78:.78},sx:{value:0}};
  const LIB=`uniform sampler2D sky,env;uniform float t,zoom,sx;const vec3 SUN=normalize(vec3(-.93,.20,.30));
    float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
    vec3 dec(vec3 c){c=pow(c,vec3(2.2));return c*SKR;}
    vec3 back(vec3 d,float b){vec2 q=d.xy/max(-d.z,.05)*zoom;vec2 u=vec2(.5+(q.x+sx)*PX,(q.y-PY0)*PYS);u=clamp(u,vec2(.004,.006),vec2(.996));return dec(texture2D(sky,u).rgb);}
    vec3 envm(vec3 d,float l){float u=atan(d.x,-d.z)/6.28318+EOFF;float y=abs(d.y);vec3 c=dec(textureLod(env,vec2(u,clamp(asin(min(y,1.))/1.5708,.012+.02*l,.99)),l).rgb)*ENR;float f=pow(1.-y,3.);if(d.y<0.)c*=mix(vec3(.10,.15,.12),vec3(.80),f);return c;}
    vec3 film(vec3 x,vec2 s,float k){float l=dot(x,vec3(.3,.59,.11));float w=smoothstep(0.,.55,l);x*=mix(vec3(.80,.97,.93),vec3(1.10,1.,.86),w);x=max(mix(vec3(l),x,1.12),0.);
      x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);x=pow(x,vec3(1./2.2));vec2 q=(s-vec2(.5,.58))*vec2(.9,1.);x*=1.-.42*smoothstep(.25,.9,length(q));x+=(hs(s*913.+fract(t)*57.)-.5)*.022*k;return x;}`
    .replace(/SKR/g,'__SKR__').replace(/PX/g,'__PX__').replace(/PYS/g,'__PYS__').replace(/PY0/g,'__PY0__').replace(/ENR/g,'__ENR__').replace(/EOFF/g,'__EOFF__');
  /* sky, mountains, water */
  const bg=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,vertexShader:`varying vec2 s;varying vec3 d;uniform mat4 inv;void main(){s=uv;vec4 q=inv*vec4(position.xy,1.,1.);d=q.xyz/q.w-cameraPosition;gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`varying vec2 s;varying vec3 d;uniform sampler2D rip,mir;${LIB}
    void main(){vec3 v=normalize(d),c;float mist=0.;
      if(v.y>-.0006){c=back(v,0.);}
      else{float k=-cameraPosition.y/v.y;vec3 p=cameraPosition+v*k;vec2 q=p.xz;float far=smoothstep(2.,26.,k);
        vec2 g=vec2(0.);float a=1.;vec2 o=q*vec2(1.4,3.2);for(int i=0;i<3;i++){float e=.05;vec2 w=o+vec2(t*.07*a,t*.16);float n0=vn(w);g+=vec2(vn(w+vec2(e,0.))-n0,vn(w+vec2(0.,e))-n0)/e*a*.0042;a*=.62;o=mat2(1.6,1.1,-1.1,1.6)*o;}
        g*=mix(1.,.35,far);vec2 ru=(q-vec2(0.,${CZ.toFixed(2)}))/${DOM.toFixed(2)}+.5;vec2 rg=texture2D(rip,ru).rg;vec2 ed=smoothstep(vec2(0.),vec2(.12),ru)*smoothstep(vec2(0.),vec2(.12),1.-ru);g+=rg*ed.x*ed.y;
        vec3 N=normalize(vec3(-g.x,1.,-g.y));vec3 R=reflect(v,N);R.y=abs(R.y)+.002;
        float F=.02+.98*pow(1.-max(dot(-v,N),0.),5.);F=mix(F,1.,.30);
        vec3 b=back(normalize(R),1.)*vec3(.86,.92,.86);vec4 m=texture2D(mir,s+vec2(-g.x*.55,-g.y*.34)*min(1.,3.2/k));b=mix(b,m.rgb,m.a);
        c=b*F+vec3(.010,.022,.016)*(1.-F);
        vec3 H=normalize(SUN-v);c+=vec3(1.,.66,.34)*pow(max(dot(N,H),0.),900.)*3.;}
      float h=v.y/length(v.xz);float n=vn(vec2(v.x*9.+t*.030,h*60.+t*.02))*.6+vn(vec2(v.x*23.-t*.05,h*120.))*.4;
      mist=exp(-pow(h/.016,2.))*(.25+.75*n)*.55;c=mix(c,vec3(.62,.50,.36),mist);
      gl_FragColor=vec4(film(c,s,1.),1.);}`}));bg.frustumCulled=false;bg.renderOrder=0;sc.add(bg);
  /* gold */
  const GV=`varying vec3 n,p;varying vec2 q;varying vec4 cp;uniform float flip;attribute float sd;varying float sdv;void main(){q=uv;sdv=sd;n=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;w.y*=flip;cp=projectionMatrix*viewMatrix*w;gl_Position=cp;}`;
  const GF=horse=>`varying vec3 n,p;varying vec2 q;varying vec4 cp;varying float sdv;uniform sampler2D rel;uniform mat3 rot;uniform float flip;${LIB}
    void main(){float al=1.,ao=1.,ln=0.;vec3 N;
      ${horse?`vec2 a=q*.5;float m=texture2D(rel,a+vec2(.5,0.)).r;float w=max(fwidth(m),.02);al=clamp((m-.5)/w+.5,0.,1.);if(al<.02)discard;
      vec2 xy=vec2(texture2D(rel,a+vec2(0.,.5)).r,texture2D(rel,a+vec2(.5,.5)).r)*2.-1.;float z=sqrt(max(1.-dot(xy,xy),.05));N=normalize(rot*vec3(xy,z*sdv));
      ao=texture2D(rel,a).r;ao=smoothstep(.05,.92,ao);ao*=mix(.38,1.,smoothstep(.5,.98,m));`:`N=normalize(n);`}
      vec3 cam=cameraPosition;cam.y*=flip;vec3 V=normalize(cam-p);if(dot(N,V)<0.)N=normalize(N-V*dot(N,V)*1.02);
      ${horse?`float gr=vn(p.xy*420.)*.6+vn(p.xy*900.)*.4-.5;N=normalize(N+vec3(gr,-gr,0.)*.022);`:`float gr=vn(p.xy*vec2(60.,9.))-.5;N=normalize(N+vec3(gr*.10,(p.y-.09)*2.6,0.));`}
      float nv=max(dot(N,V),0.);vec3 R=reflect(-V,N);vec3 F0=vec3(1.,.655,.235),F=F0+(1.-F0)*pow(1.-max(nv,.30),5.)*.8;
      float hz=1.-smoothstep(.0,.16,abs(R.y));vec3 e=envm(R,mix(.9,3.2,hz))*.60+envm(R,4.2)*.40;vec3 o=pow(e,vec3(1.24))*F*1.30;
      float nl=dot(N,SUN);vec3 H=normalize(SUN+V);float nh=max(dot(N,H),0.),sh=smoothstep(-.05,.25,nl);
      o+=F0*vec3(1.,.70,.42)*(pow(nh,260.)*12.+pow(nh,40.)*2.2+pow(nh,7.)*.40)*sh*mix(.35,1.,ao);
      vec3 K=normalize(vec3(.55,.62,.55)),H2=normalize(K+V);o+=F0*vec3(.80,.86,.80)*pow(max(dot(N,H2),0.),46.)*.55;
      o+=F0*F0*.10*(1.-ao);o*=mix(.20,1.,ao);
      o*=mix(.72,1.,smoothstep(0.,.22,p.y));
      if(flip<0.){gl_FragColor=vec4(o,al);}else gl_FragColor=vec4(film(o*vec3(1.10,1.,.98),cp.xy/cp.w*.5+.5,.7),al);}`;
  const GU={...U,rot:{value:new THREE.Matrix3()}},mt=h=>{const m=new THREE.ShaderMaterial({uniforms:GU,side:THREE.DoubleSide,vertexShader:GV,fragmentShader:GF(h)});m.alphaToCoverage=h;return m};
  const L=new THREE.Group();sc.add(L);const MP=2088,BOT=2052;
  /* letters */
  {const u=q=>[(q[0]/.6)/MP-.5,(BOT-q[1]/.6)/MP],Sh=(o,...hs)=>{const s=new THREE.Shape(o.map(q=>new THREE.Vector2(...u(q))));for(const h of hs)s.holes.push(new THREE.Path(h.map(q=>new THREE.Vector2(...u(q)))));return s};const t=1022,b=1231;
    const g=new THREE.ExtrudeGeometry([Sh([[283,t],[398,t],[398,t+22],[307,t+22],[307,1112],[392,1112],[392,1134],[307,1134],[307,b-22],[398,b-22],[398,b],[283,b]]),Sh([[445,t],[469,t],[469,b-22],[561,b-22],[561,b],[445,b]]),Sh([[598,t],[622,t],[622,b],[598,b]]),Sh([[655,t],[809,t],[809,t+22],[744,t+22],[744,b],[720,b],[720,t+22],[655,t+22]]),Sh([[816,b],[894,t],[918,t],[996,b],[970,b],[945.5,1167],[866.5,1167],[842,b]],[[875,1146],[937,1146],[906,1056]])],{depth:.056,bevelEnabled:true,bevelThickness:.0075,bevelSize:.0072,bevelOffset:-.0048,bevelSegments:4});
    g.translate(0,0,-.028);g.setAttribute('sd',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count),1));const m=new THREE.Mesh(g,mt(false));m.renderOrder=1;m.frustumCulled=false;L.add(m)}
  /* the horse: a relief grid, front and back */
  fetch('img/relief.bin?2').then(x=>x.arrayBuffer()).then(x=>{const B=new Uint8Array(x),G=256,P=[],UV=[],S=[],I=[];for(const s of[1,-1]){const id=new Int32Array(G*G).fill(-1),at=k=>{if(id[k]<0){id[k]=S.length;const i=k%G,j=k/G|0;P.push(i/(G-1)-.5,(BOT-j/(G-1)*MP)/MP,s*(B[k]?(B[k]-1)/254*__HM__:0));UV.push(i/(G-1),1-j/(G-1));S.push(s)}return id[k]};
      for(let j=0;j<G-1;j++)for(let i=0;i<G-1;i++){const k=j*G+i;if(B[k]&&B[k+1]&&B[k+G]&&B[k+G+1])I.push(at(k),at(k+G),at(k+1),at(k+1),at(k+G),at(k+G+1))}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(new Float32Array(P.length),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setAttribute('sd',new THREE.Float32BufferAttribute(S,1));g.setIndex(I);const m=new THREE.Mesh(g,mt(true));m.renderOrder=2;m.frustumCulled=false;L.add(m);okk()});
  const drop=(x,z,a,rad=2.2)=>{const i=((x)/DOM+.5)*NR,j=((z-CZ)/DOM+.5)*NR;if(i<4||j<4||i>NR-5||j>NR-5)return;const R=Math.ceil(rad*2);for(let b=-R;b<=R;b++)for(let c=-R;c<=R;c++){const k=(Math.round(j)+b)*NR+Math.round(i)+c;if(k>=0&&k<NR*NR)a1[k]-=a*Math.exp(-(b*b+c*c)/(rad*rad))}calmN=0};
  let acc=0;const water=dt=>{if(calmN>400)return;acc=Math.min(acc+dt,.05);let did=0;while(acc>1/90){acc-=1/90;did=1;let e=0;for(let j=1;j<NR-1;j++)for(let i=1,k=j*NR+1;i<NR-1;i++,k++){const n=(a1[k]*2-a0[k]+(a1[k-1]+a1[k+1]+a1[k-NR]+a1[k+NR]-4*a1[k])*.23);a0[k]=n*.988;}const s=a0;a0=a1;a1=s;}
    if(!did)return;let e=0;for(let j=1;j<NR-1;j++)for(let i=1,k=j*NR+1;i<NR-1;i++,k++){const x=a1[k+1]-a1[k-1],y=a1[k+NR]-a1[k-NR];e+=x*x+y*y;rd[k*4]=hf(x*.75);rd[k*4+1]=hf(y*.75)}rt.needsUpdate=true;calmN=e<1e-4?calmN+1:0};
  cam.fov=30;const TN=Math.tan(15*Math.PI/180);let W=1,Hh=1,D=4,CH=.2,ox=0,x=0,ang=0,vel=0,nxt=1.2,inr=0,shown=0,seen=0;const ray=new THREE.Vector3();
  HERO.tap=(px,py,a=.055)=>{ray.set(px/W*2-1,1-py/Hh*2,.5).unproject(cam).sub(cam.position);if(ray.y>-.002)return;const k=-cam.position.y/ray.y;drop(cam.position.x+ray.x*k,cam.position.z+ray.z*k,a)};
  const tx=$('.h1w');new ResizeObserver(()=>v.size()).observe(tx);
  return{size(w,h){W=w;Hh=h;const a=w/h;let hi=.655;if(por){/* the emblem takes exactly the room between the menu and the headline */
        const top=w<700?82:96,bot=Math.min(h*.70,tx.offsetTop-24),px=Math.min(bot-top,w*.86,h*.52),base=Math.min(bot,top+(bot-top)*.52+px/2);D=h/(px*2*TN);hi=base/h-.082;CH=.082*2*TN*D;ox=0}
      else{D=Math.max(1/(.62*2*TN),1/(.50*2*TN*a));CH=.105*2*TN*D;ox=-.21*2*TN*a*D}
      cam.rotation.set(-Math.atan((1-2*hi)*TN),0,0);const k=Math.min(1,v.q)*.62;RT.setSize(Math.max(2,w*k|0),Math.max(2,h*k|0))},
    skip:()=>need>0,
    up(t,dt){if(need>0)return;if(!shown){shown=1;$('#top').classList.add('gl')}const calm=O.calm;U.t.value=calm?0:t;
      inr=Math.min(1,inr+dt*.55);const e=calm?1:1-Math.pow(1-inr,3);x+=(mx-x)*dt*2.5;
      /* a heavy thing on a bearing: the finger pushes it, inertia carries it, a spring brings it home */
      const tg=calm?0:Math.sin(t*.38)*.30;const dd=-HERO.spin*.0085;HERO.spin=0;if(HERO.rel){vel+=((tg-ang)*2.6-vel*1.15)*dt;ang+=vel*dt}else{ang+=dd;vel+=(dd/Math.max(dt,.008)-vel)*Math.min(1,dt*14)}vel=cl(vel,-6,6);if(Math.abs(ang)>.85){ang=cl(ang,-.85,.85);vel*=-.25}
      L.rotation.y=ang+(1-e)*-.38;L.position.y=-.004;L.visible=!HERO.bare;L.updateMatrixWorld();GU.rot.value.setFromMatrix4(L.matrixWorld);
      cam.position.set(ox+x*.10+(calm?0:Math.sin(t*.21)*.05),CH*(1+(1-e)*.5),D);cam.updateMatrixWorld();U.inv.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);
      if(!calm){if(Math.abs(vel)>.12&&Math.random()<dt*9){const s=Math.random()<.5?-1:1;drop(s*.29*Math.cos(ang),-s*.29*Math.sin(ang),.012*Math.min(2,Math.abs(vel)),1.6)}nxt-=dt;if(nxt<0){nxt=2.2+Math.random()*2.6;drop((Math.random()-.5)*1.0+ox*.3,.25+Math.random()*.8,.03,1.8)}water(dt)}
      U.flip.value=-1;bg.visible=false;r.setRenderTarget(RT);r.clear();r.render(sc,cam);r.setRenderTarget(null);bg.visible=true;U.flip.value=1}}}
