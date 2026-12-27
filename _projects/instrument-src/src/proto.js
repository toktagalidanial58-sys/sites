import * as T from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';import {patchShadows,studio,concrete,grain,mats,hex} from './look.js';
patchShadows(14,22);
const W=innerWidth,H=innerHeight,r=new T.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(devicePixelRatio);r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=T.BasicShadowMap;r.toneMapping=T.AgXToneMapping;r.toneMappingExposure=1.25;
const S=new T.Scene();const env=studio(r),con=concrete(r,1024),gr=grain(r,512);S.environment=env;S.environmentIntensity=.62;
const U={ex:{value:0},sc:{value:1}},M=mats(env,gr,U);
const cam=new T.PerspectiveCamera(20,W/H,100,9000);const dist=2300;
const key=new T.DirectionalLight('#fff0dc',5.2);key.position.set(-620,700,820);key.castShadow=true;const sc=key.shadow.camera;sc.left=-700;sc.right=700;sc.top=700;sc.bottom=-700;sc.near=100;sc.far=2400;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=1.2;key.shadow.radius=2300/1400*.16;S.add(key,key.target);
const rimL=new T.DirectionalLight('#cfe0ff',.9);rimL.position.set(900,100,300);S.add(rimL);
// стена
const wm=new T.MeshStandardMaterial({color:'#ffffff',roughness:.86,metalness:0});wm.onBeforeCompile=s=>{s.uniforms.con={value:con};s.uniforms.sdf={value:window.SDF};s.uniforms.sb={value:new T.Vector4(...window.SB)};s.uniforms.pc={value:hex('#1b3dc6')};
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position.xy;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vW;uniform sampler2D con,sdf;uniform vec4 sb;uniform vec3 pc;vec4 cA,cB;float kP;vec3 kN;')
 .replace('#include <map_fragment>',`cA=texture2D(con,vW/640.);cB=texture2D(con,vW.yx/1730.+.37);float al=.27*(1.+(cA.b-.5)*.42+(cB.b-.5)*.62);al*=mix(1.,.55,1.-cA.a);
  float d=(texture2D(sdf,(vW-sb.xy)/sb.zw).r-.5)*80.;float e=(cA.b-.5)*3.2+(cA.r-.5)*3.;kP=smoothstep(-.9,.9,d+e);vec3 col=vec3(al)*vec3(1.,1.005,.985);vec3 pt=pc*(1.+(cA.b-.5)*.30+(cB.b-.5)*.35);float pore=smoothstep(.25,.7,cA.a);col=mix(col,pt,kP*mix(.35,1.,pore));
  float jx=abs(vW.x-430.),jy=abs(vW.y+520.);float j=exp(-pow(min(jx,jy)/1.3,2.));col*=1.-.5*j;diffuseColor.rgb=col;`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.88,.62,kP);')
 .replace('#include <normal_fragment_maps>','{vec2 n=(cA.rg-.5)*2.4+(cB.rg-.5)*1.6;n*=mix(1.,.72,kP);normal=normalize(normal+vec3(n,0.));}')};
const loadImg=u=>new Promise(k=>new T.TextureLoader().load(u,t=>{t.colorSpace=T.NoColorSpace;t.minFilter=T.LinearFilter;t.generateMipmaps=false;k(t)}));
const L=new GLTFLoader();L.setMeshoptDecoder(MeshoptDecoder);
const INNER=new Set(['gearcase','spindle','spring','cylinder','piston','oring','striker','anvil','crank','armshaft','armcore','armwind','commut','fan','stator','statwind','brushes','carbon']);
(async()=>{window.SDF=await loadImg('sdf.png');window.SB=await (await fetch('sdf.json')).json();
 const w=new T.Mesh(new T.PlaneGeometry(6000,6000),wm);w.position.z=-62;w.receiveShadow=true;S.add(w);
 const g=await L.loadAsync('perf.glb');const R=new T.Group();g.scene.traverse(o=>{if(o.isMesh){o.material=M(o.material.name);o.castShadow=o.receiveShadow=true;if(INNER.has(o.name))o.visible=false}});R.add(g.scene);
 // модель: x к буру, z вверх, зритель -y → экран: бур вниз
 g.scene.rotation.set(-Math.PI/2,0,0);R.rotation.z=-Math.PI/2;S.add(R);
 const p=new URLSearchParams(location.search);cam.position.set(+p.get('cx')||0,+p.get('cy')||-60,dist);cam.lookAt(+p.get('tx')||0,-60,0);
 r.render(S,cam);window.DONE=1;console.log(JSON.stringify(r.info.render))})();
