import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const V3 = THREE.Vector3, C = h => new THREE.Color(h);
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const sm = t => (t = cl(t), t * t * (3 - 2 * t)), st = (a, b, x) => sm((x - a) / (b - a));
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// четыре разные кабинки: размер, свет, отделка
export const MOODS = [
  { a: '#ff2a3d', b: '#ff9a3c', wall: '#7a0c1c', sofa: '#8a1024', w: 4.6, d: 5.6, spot: .55 },   // Бархат
  { a: '#7a5cff', b: '#22d6ff', wall: '#12121c', sofa: '#34364a', w: 5.6, d: 6.6, spot: 0 },     // Соты
  { a: '#ffb040', b: '#ffcf85', wall: '#5a2f14', sofa: '#0d5f52', w: 6.4, d: 7.2, spot: .10 },   // Шаңырақ
  { a: '#ff3f8e', b: '#ff8a3a', wall: '#1d1a20', sofa: '#5d1a35', w: 9.4, d: 10.6, spot: .8 },   // Сцена
];
const H = 3.1;
// в основном шрифте нет казахских букв, для них берём похожий
export const fam = t => /[әғқңөұүһ]/i.test(t || '') ? '"Kar Kz","Arial Narrow",sans-serif' : '"Sofia Sans Extra Condensed Variable","Kar Kz","Arial Narrow",sans-serif';

export function createWorld(canvas, opt) {
  const phone = opt.phone, r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
  r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.setClearColor(0x050204, 1);
  let dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.6 : 1.75);
  const cam = new THREE.PerspectiveCamera(45, 1, .02, 400);
  const U = {
    uT: { value: 0 }, uBeat: { value: 0 }, uA: { value: C(MOODS[0].a) }, uB: { value: C(MOODS[0].b) }, uWall: { value: C(MOODS[0].wall) }, uSofa: { value: C(MOODS[0].sofa) },
    uSt: { value: 0 }, uOrn: { value: null }, uDim: { value: new V3(MOODS[0].w, H, MOODS[0].d) }, uBall: { value: new V3(0, 2.35, 0) }, uRot: { value: 0 }, uSpot: { value: 1 }, uGain: { value: 1 },
  };

  /* ===== окружение для отражений ===== */
  const env = (() => {
    const s = new THREE.Scene(), pm = new THREE.PMREMGenerator(r);
    s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.MeshBasicMaterial({ color: 0x0b0507, side: THREE.BackSide })));
    const p = (w, h, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: C(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    p(2.2, 14, -9, 1, 5, '#ff2f42', 8); p(2, 15, -5, 2, 9, '#fff6ea', 15); p(2.4, 14, 10, 0, 3, '#2f52ff', 10); p(.7, 14, 7, 2, 8, '#bcd0ff', 14); p(12, 2, 0, 11, 2, '#ffd9a8', 9); p(8, 3, 0, -9, 4, '#ff7a3c', 2); p(5, 8, 0, 2, -11, '#ff3a55', 1.5);
    const t = pm.fromScene(s, .02).texture; pm.dispose(); return t;
  })();

  { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 512, 256); x.strokeStyle = '#fff'; x.lineCap = 'round'; x.lineWidth = 17;
    const horn = (sx, sy, X, Y) => { x.save(); x.translate(X, Y); x.scale(sx, sy); x.beginPath(); x.moveTo(0, 92); x.bezierCurveTo(0, 30, 14, -8, 52, -26); x.bezierCurveTo(98, -46, 122, -8, 104, 20); x.bezierCurveTo(90, 42, 56, 36, 58, 12); x.stroke(); x.restore(); };
    [[256, 1], [0, -1], [512, -1]].forEach(([X, v]) => { [-1, 1].forEach(k => horn(k, v, X, 128 + (v > 0 ? 8 : -8))); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(X, 128 + v * -72); x.lineTo(X + 17, 128 + v * -46); x.lineTo(X, 128 + v * -20); x.lineTo(X - 17, 128 + v * -46); x.fill(); }); x.fillRect(0, 0, 512, 9); x.fillRect(0, 247, 512, 9);
    const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; t.generateMipmaps = true; U.uOrn.value = t; }

  /* ===== свет кабинки прямо в материале: ленты, зеркальный шар, велюр ===== */
  const GL = `
    varying vec3 vWp; uniform vec3 uA,uB,uDim,uBall,uWall,uSofa; uniform float uT,uRot,uSpot,uBeat,uGain,uSt;uniform sampler2D uOrn;
    vec4 hexg(vec2 p){vec2 r=vec2(1.,1.7320508),h=r*.5;vec2 a=mod(p,r)-h,b=mod(p-h,r)-h;vec2 g=dot(a,a)<dot(b,b)?a:b;vec2 q=abs(g);float e=.5-max(dot(q,normalize(r)),q.x);return vec4(e,p-g,0.);}
    float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    vec3 strips(vec3 p){float dw=min(uDim.x*.5-abs(p.x),uDim.z*.5-abs(p.z));dw=max(dw,0.);float t=uDim.y-p.y,b=p.y;
      float a=1./(1.+13.*(t*t+dw*dw*.7)),c=1./(1.+20.*(b*b+dw*dw*.8));vec3 o=uA*a*2.3*(1.+uBeat*.35)+uB*c*1.35+uA*.030+uB*.016;
      if(uSt<.5||(uSt>1.5&&uSt<2.5)){for(int i=0;i<4;i++){vec3 q=vec3((i<2?-1.:1.)*(uDim.x*.5-.16),1.86,(i==0||i==2?-.12:.20)*uDim.z);vec3 e=p-q;float l=dot(e,e);o+=vec3(1.,.56,.24)*.95/(1.+l*5.5);}}
      return o;}
    vec3 disco(vec3 p,vec3 n){vec3 q=p-uBall;float L=length(q);vec3 d=q/L;float s=sin(uRot),c=cos(uRot);d.xz=mat2(c,-s,s,c)*d.xz;
      float la=acos(clamp(d.y,-1.,1.))/3.14159*19.;float li=floor(la);float m=max(4.,floor(34.*sin((li+.5)/19.*3.14159)));float lo=(atan(d.z,d.x)/6.28318+.5)*m;
      vec2 f=vec2(fract(lo),fract(la))-.5;float k=h21(vec2(floor(lo),li));f+=(k-.5)*.35;float o=smoothstep(.21,.12,length(f*vec2(.8,1.)))*step(.52,k);
      float ndl=max(0.,dot(n,-q/L));vec3 col=k>.8?vec3(1.):k>.61?uB:uA;return col*o*ndl*uSpot*4.2/(1.+L*L*.10);}
  `;
  function lit(m, kind) {
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 w_=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          w_=instanceMatrix*w_;
        #endif
        vWp=(modelMatrix*w_).xyz; }`);
      let f = s.fragmentShader.replace('#include <common>', '#include <common>\n' + GL);
      f = f.replace('#include <color_fragment>', `#include <color_fragment>
        vec3 gN=cross(dFdx(vWp),dFdy(vWp));gN/=max(1e-12,length(gN)); ${kind === 'wall' ? `
        bool side_=abs(gN.x)>.5; float s_=(side_?vWp.z:vWp.x)*4.6; float fl_=fract(s_)*2.-1.; float ar_=sqrt(max(0.,1.-fl_*fl_));
        diffuseColor.rgb=uWall*mix(.05,1.,ar_*ar_)*(.84+.32*h21(floor(vec2(s_*46.,vWp.y*220.)))); float tr_=smoothstep(.02,.012,abs(vWp.y-1.02)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.62,.28),tr_);
        vec3 ad_=vec3(0.); float wx_=side_?vWp.z:vWp.x;
        if(uSt>.5&&uSt<1.5){ vec4 hx=hexg(vec2(wx_,vWp.y-.1)*1.75); float k_=h21(floor(hx.yz*7.)); float ln_=smoothstep(.050,.020,hx.x),gw_=exp(-hx.x*13.); vec3 lc_=mix(uB,uA,smoothstep(.5,2.6,vWp.y+sin(wx_*.8+uT*.5)*.6));
          diffuseColor.rgb=mix(uWall*(.55+.9*k_),vec3(.02),ln_)*(.9+.2*h21(floor(vWp.xy*160.+vWp.z*90.))); float on_=step(.80,k_)*(.5+.5*sin(uT*.8+k_*50.)); ad_=lc_*(ln_*1.35+gw_*.12+on_*.28*smoothstep(.0,.35,hx.x)); ar_=1.; fl_=0.; tr_=1.; }
        else if(uSt>1.5&&uSt<2.5){ float s2_=wx_*7.; float f2_=fract(s2_); float gp_=smoothstep(.0,.10,f2_)*smoothstep(1.,.82,f2_); float gr_=h21(vec2(floor(s2_),floor(vWp.y*3.+h21(vec2(floor(s2_),3.))*9.))); float fb_=.5+.5*sin(vWp.y*42.+sin(vWp.y*7.+floor(s2_)*3.)*4.+f2_*7.); diffuseColor.rgb=uWall*(.55+.55*gr_+.22*fb_)*mix(.08,1.,gp_);
          float bd_=(vWp.y-1.98)/.52; if(bd_>0.&&bd_<1.){ float o_=texture2D(uOrn,vec2(wx_/1.04,bd_)).r; diffuseColor.rgb=mix(vec3(.055,.028,.016),vec3(1.,.66,.26),o_); ad_=vec3(1.,.58,.20)*o_*.34; gp_=1.; } fl_=0.; ar_=mix(.4,1.,gp_); tr_=1.; }
        else if(uSt>2.5){ vec2 bk_=vec2(wx_*2.1,vWp.y*4.2); float rw_=floor(bk_.y); bk_.x+=mod(rw_,2.)*.5; vec2 fb2_=fract(bk_); float mr_=smoothstep(.0,.05,min(fb2_.x,1.-fb2_.x)*2.)*smoothstep(.0,.09,min(fb2_.y,1.-fb2_.y)); diffuseColor.rgb=uWall*mix(.35,1.,mr_)*(.7+.6*h21(vec2(floor(bk_.x),rw_)));
          float bx_=abs(fract(wx_/1.9+.5)-.5)*1.9; float yv_=smoothstep(.12,.2,vWp.y)*smoothstep(2.95,2.86,vWp.y); vec3 tc_=mix(uB,uA,smoothstep(.3,2.8,vWp.y)); ad_=tc_*(smoothstep(.022,.014,bx_)*3.2+exp(-bx_*5.5)*.20)*yv_*(1.+uBeat*.7); fl_=0.; ar_=1.; tr_=1.; }` : kind === 'sofa' ? 'float ns_=h21(floor(vWp.xz*260.)+floor(vWp.y*260.));diffuseColor.rgb=uSofa*(.80+.4*ns_)*mix(.30,1.,smoothstep(.16,.62,vWp.y));' : ''}`);
      f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        ${kind === 'wall' ? 'vec3 tv_=(viewMatrix*vec4(side_?vec3(0.,0.,1.):vec3(1.,0.,0.),0.)).xyz; if(tr_<.5) normal=normalize(normal*max(ar_,.12)+tv_*fl_*.9);' : ''}${kind === 'sofa' ? 'vec3 wv_=vec3(sin(vWp.x*17.+vWp.z*9.)+sin(vWp.z*23.-vWp.y*11.),0.,sin(vWp.z*19.+vWp.x*7.)+sin(vWp.x*29.+vWp.y*13.))*.045; normal=normalize(normal+(viewMatrix*vec4(wv_,0.)).xyz);' : ''}`);
      f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { vec3 wn=inverseTransformDirection(normal,viewMatrix); vec3 al=diffuseColor.rgb; float up_=.55+.45*wn.y;
          vec3 E=strips(vWp); ${kind === 'wall' ? 'E*=mix(.35,1.,ar_)*(.75+.25*fl_*sin(uT*.0+1.));' : 'E*=up_*1.2;'}
          totalEmissiveRadiance+=al*E*3.1*uGain;${kind === 'wall' ? 'totalEmissiveRadiance+=ad_*uGain;' : ''}${kind === 'ceil' ? 'if(uSt>.5&&uSt<1.5){vec4 hc=hexg(vWp.xz*1.05);float q=smoothstep(.052,.034,hc.x)*step(.0,1.);vec2 ed=abs(vWp.xz)/(uDim.xz*.5);float inb=smoothstep(.93,.86,max(ed.x,ed.y));totalEmissiveRadiance+=mix(vec3(.75,.85,1.),mix(uA,uB,.5+.5*sin(vWp.x+uT)),.35)*(q*2.6+exp(-hc.x*10.)*.10)*inb*uGain;}' : ''}
          totalEmissiveRadiance+=(al*1.6+.045)*disco(vWp,${kind === 'wall' ? 'gN*sign(dot(gN,cameraPosition-vWp))' : 'wn'})*uGain;
          ${kind === 'wall' || kind === 'sofa' ? 'float fr_=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.4); totalEmissiveRadiance+=al*(E+.15*uA)*fr_*3.4*uGain;' : ''} }`);
      s.fragmentShader = f;
    };
    m.customProgramCacheKey = () => 'lit' + kind; return m;
  }
  const std = (c, ro, me, kind = 'obj') => lit(new THREE.MeshStandardMaterial({ color: c, roughness: ro, metalness: me, envMap: env, envMapIntensity: kind === 'wall' ? 0 : kind === 'sofa' ? .12 : .8 }), kind);
  const glow = (c, k) => { const m = new THREE.MeshBasicMaterial({ color: C(c).multiplyScalar(k) }); m.userData.k = k; return m; };

  /* ===== микрофон ===== */
  function wires(N, seg, rad, wr) {
    const G = [], TH = 1.86;
    const tip = (u, v) => { const q = Math.hypot(u, v), th = q * TH, s = q < 1e-5 ? TH : Math.sin(th) / q; return new V3(u * s, Math.cos(th), v * s); };
    for (let k = 0; k < 2; k++) for (let i = 0; i <= N; i++) {
      const u = (i / N) * 2 - 1, m = Math.sqrt(Math.max(0, 1 - u * u)); if (m < .12) continue;
      const P = []; for (let j = 0; j <= seg; j++) { const v = lerp(-m, m, j / seg), p = k ? tip(u, v) : tip(v, u); const w = Math.sin((v + 1) * N / 2 * Math.PI + (i + k) * Math.PI) * wr * .75; P.push(p.multiplyScalar(1 + w)); }
      G.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), seg, wr, rad, false));
    }
    const y0 = Math.cos(TH), r0 = Math.sin(TH), y1 = -1.12, r1 = .56, M = Math.round(N * 1.5);
    const cone = (a, h) => { const t = h, rr = lerp(r0, r1, t) + Math.sin(t * Math.PI) * .05; return new V3(Math.cos(a) * rr, lerp(y0 - .1, y1, t), Math.sin(a) * rr); };
    for (let i = 0; i < M; i++) { const a = i / M * Math.PI * 2, P = []; for (let j = 0; j <= 8; j++) P.push(cone(a, j / 8)); G.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 10, wr, rad, false)); }
    for (let i = 1; i < 9; i++) { const P = []; for (let j = 0; j < 40; j++) P.push(cone(j / 40 * Math.PI * 2, i / 9)); G.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, true), 60, wr, rad, true)); }
    return mergeGeometries(G);
  }
  const mChrome = new THREE.MeshStandardMaterial({ color: 0xd9dce4, roughness: .2, metalness: 1, envMap: env, envMapIntensity: 1.35 });
  const mBody = new THREE.MeshPhysicalMaterial({ color: 0x15131a, roughness: .42, metalness: .7, clearcoat: 1, clearcoatRoughness: .14, envMap: env, envMapIntensity: 1.2 });
  const mGold = new THREE.MeshStandardMaterial({ color: 0xffb765, roughness: .18, metalness: 1, envMap: env, envMapIntensity: 1.5 });
  const lathe = (pts, n = 64) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n);
  function micBody() {
    const g = new THREE.Group(), y0 = Math.cos(1.86), r0 = Math.sin(1.86);
    g.add(new THREE.Mesh(lathe([[r0 - .02, y0 + .1], [r0 + .035, y0 + .085], [r0 + .05, y0 + .02], [r0 + .05, y0 - .06], [r0 + .03, y0 - .12], [r0 - .04, y0 - .13]]), mChrome));
    g.add(new THREE.Mesh(lathe([[.52, -1.06], [.62, -1.1], [.64, -1.2], [.6, -1.27], [.55, -1.28]]), mGold));
    g.add(new THREE.Mesh(lathe([[.55, -1.27], [.6, -1.36], [.58, -1.6], [.53, -2.4], [.46, -3.6], [.41, -4.7], [.4, -5.15], [.37, -5.24], [0, -5.26]]), mBody));
    g.add(new THREE.Mesh(lathe([[.4, -4.72], [.435, -4.74], [.435, -4.82], [.4, -4.84]]), mGold));
    const sw = new THREE.Mesh(new RoundedBoxGeometry(.16, .46, .1, 3, .04), mChrome); sw.position.set(0, -2.1, .55); g.add(sw);
    return g;
  }

  const S1 = new THREE.Scene(); S1.environment = null;
  const mic = new THREE.Group(); S1.add(mic);
  mic.add(new THREE.Mesh(wires(phone ? 30 : 34, phone ? 70 : 100, phone ? 5 : 6, .0195), mChrome), micBody());
  const uCore = { uT: U.uT, uK: { value: .3 }, uC: { value: C('#ff4a2a') }, uD: { value: C('#ffd9a0') } };
  const core = new THREE.Mesh(new THREE.SphereGeometry(.9, 48, 32), new THREE.ShaderMaterial({
    uniforms: uCore, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-normalize(p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying vec3 n,v;uniform float uK;uniform vec3 uC,uD;void main(){float f=max(0.,dot(normalize(n),normalize(v)));gl_FragColor=vec4(mix(vec3(.012,.004,.006),mix(uC,uD,pow(f,5.))*(.25+pow(f,3.)*2.2),clamp(uK,0.,1.))*(1.+max(0.,uK-1.)*3.),1.);}' }));
  core.scale.set(1, 1, 1); mic.add(core);
  // эквалайзер вокруг микрофона
  const NB = 120, bars = new THREE.InstancedMesh(new RoundedBoxGeometry(.075, 1, .075, 2, .035), new THREE.MeshBasicMaterial({ color: 0xffffff }), NB); bars.frustumCulled = false;
  const barC = [C('#ff2f42').multiplyScalar(2.6), C('#3355ff').multiplyScalar(3.0), C('#ffb45e').multiplyScalar(2.4)]; S1.add(bars);
  for (let i = 0; i < NB; i++) { const t = i / NB, c = new THREE.Color(); const w = .5 + .5 * Math.sin(t * 6.283 + .8); c.copy(barC[0]).lerp(barC[1], sm(w)); if (i % 15 === 0) c.copy(barC[2]); bars.setColorAt(i, c); }
  const dust = (n, sx, sy, sz, size, col) => {
    const g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), b = new Float32Array(n); for (let i = 0; i < n; i++) { a[i * 3] = (rnd() - .5) * sx; a[i * 3 + 1] = (rnd() - .5) * sy; a[i * 3 + 2] = (rnd() - .5) * sz; b[i] = rnd(); }
    g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('k', new THREE.BufferAttribute(b, 1));
    const m = new THREE.ShaderMaterial({ uniforms: { uT: U.uT, uS: { value: size }, uC: { value: C(col) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute float k;uniform float uT,uS;varying float a;void main(){vec3 p=position;p.x+=sin(uT*.2+k*40.)*.3;p.y+=sin(uT*.16+k*70.)*.3;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(26.,uS*(.4+k)/max(.2,-q.z));a=(.25+.75*k)*smoothstep(.2,1.2,-q.z);}',
      fragmentShader: 'uniform vec3 uC;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(uC*a*smoothstep(.5,.0,d)*.5,1.);}' });
    const p = new THREE.Points(g, m); p.frustumCulled = false; return p;
  };
  S1.add(dust(phone ? 160 : 320, 16, 12, 10, 60, '#ffb98a'));

  /* ===== кабинка ===== */
  const S2 = new THREE.Scene(), room = new THREE.Group(); S2.add(room);
  const plane = new THREE.PlaneGeometry(1, 1), mWall = std(0xffffff, .85, 0, 'wall');
  const wl = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(plane, mWall); room.add(m); return m; });
  const ceil = new THREE.Mesh(plane, std(0x1a1016, .5, .2, 'ceil')); ceil.rotation.x = Math.PI / 2; room.add(ceil);
  // зеркальный пол
  const refl = new Reflector(plane, { textureWidth: phone ? 384 : 768, textureHeight: phone ? 512 : 768, clipBias: .002, multisample: 0, shader: {
    name: 'fl', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
    vertexShader: 'uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vWp;void main(){vUv=textureMatrix*vec4(position,1.);vWp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform sampler2D tDiffuse;varying vec4 vUv;` + GL + `
      void main(){vec2 u=vUv.xy/vUv.w;vec3 V=normalize(cameraPosition-vWp);float f=.10+.75*pow(clamp(1.-V.y,0.,1.),2.6);vec3 c=vec3(0.);float w=0.;
      for(int i=-3;i<=3;i++){float g=exp(-float(i*i)*.18);c+=texture2D(tDiffuse,u+vec2(float(i)*.0012,float(i)*.0042)).rgb*g;w+=g;}c/=w;if(!(c.r>=0.&&c.g>=0.&&c.b>=0.))c=vec3(0.);
      vec2 t=vWp.xz/.8;vec2 e=abs(fract(t)-.5);float ln=smoothstep(.488,.497,max(e.x,e.y));float mv=h21(floor(t));
      vec3 b=vec3(.045,.03,.04)*(.7+.6*mv);vec3 o=b*strips(vWp)*3.*uGain+(b*2.+.03)*disco(vWp,vec3(0.,1.,0.))*uGain+min(c,vec3(3.))*f*(1.-ln*.6);gl_FragColor=vec4(o,1.);}` } });
  Object.assign(refl.material.uniforms, U); refl.rotation.x = -Math.PI / 2; room.add(refl);
  const flat = new THREE.Mesh(plane, std(0x140b10, .25, .4)); flat.rotation.x = -Math.PI / 2; flat.visible = false; room.add(flat);
  // ленты
  const mA = glow(MOODS[0].a, 3.2), mB = glow(MOODS[0].b, 2.2), box = new THREE.BoxGeometry(1, 1, 1);
  const led = [...Array(8)].map((_, i) => { const m = new THREE.Mesh(box, i < 4 ? mA : mB); room.add(m); return m; });
  const rr = (w, h, q, rad) => { const P = [], a = (cx, cy, s) => { for (let i = 0; i <= 8; i++) { const t = s + i / 8 * Math.PI / 2; P.push(new V3(cx + Math.cos(t) * q, 0, cy + Math.sin(t) * q)); } }; a(w / 2 - q, h / 2 - q, 0); a(-w / 2 + q, h / 2 - q, Math.PI / 2); a(-w / 2 + q, -h / 2 + q, Math.PI); a(w / 2 - q, -h / 2 + q, Math.PI * 1.5); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, true, 'centripetal'), 160, rad, 6, true); };
  const halo = [1, .7, .4].map((k, i) => { const m = new THREE.Mesh(rr(3 * k, 3.6 * k, .5 * k, .022), i === 1 ? mB.clone() : mA.clone()); m.userData.b = i === 1; m.position.y = H - .16 - i * .11; room.add(m); return m; });
  let pilM;
  const kit = [0, 1, 2, 3].map(() => { const g = new THREE.Group(); room.add(g); return g; });
  const sconce = () => { const g = new THREE.Group(), gl = new THREE.Mesh(new THREE.SphereGeometry(.085, 24, 16), new THREE.MeshBasicMaterial({ color: C('#ffc98a').multiplyScalar(2.1) })); g.add(gl, new THREE.Mesh(lathe([[0, -.13], [.03, -.13], [.045, -.10], [.075, -.075], [.08, -.06]], 24), mGold)); const arm = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new V3(0, -.12, 0), new V3(0, -.19, .03), new V3(0, -.17, .13), new V3(0, -.10, .155)]), 14, .009, 8), mGold), pl = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .014, 24), mGold); pl.rotation.x = Math.PI / 2; pl.position.set(0, -.10, .155); g.add(arm, pl); return g; };
  const scn = [0, 2].map(k => [0, 1, 2, 3].map(i => { const m = sconce(); m.userData.i = i; kit[k].add(m); return m; })).flat();
  const shan = new THREE.Group(); kit[2].add(shan); { const wood = std(0x9a5a26, .5, .05), rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, .075, 14, 80), wood); rim.rotation.x = Math.PI / 2; const glw = new THREE.Mesh(new THREE.TorusGeometry(1.17, .018, 8, 90), glow('#ffc070', 2.6)); glw.rotation.x = Math.PI / 2; const lit_ = new THREE.Mesh(new THREE.CircleGeometry(1.03, 48), new THREE.MeshBasicMaterial({ color: C('#ffd9a0').multiplyScalar(.55) })); lit_.rotation.x = Math.PI / 2; lit_.position.y = .13; shan.add(rim, glw, lit_);
    [0, Math.PI / 2].forEach(a => [-.2, 0, .2].forEach(o => { const P = []; for (let i = 0; i <= 16; i++) { const t = i / 16 * 2 - 1, L = Math.sqrt(1.05 * 1.05 - o * o) * t; P.push(new V3(L, -.17 * (1 - t * t), o)); } const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 24, .03, 8), wood); m.rotation.y = a; shan.add(m); }));
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, m = new THREE.Mesh(new THREE.CylinderGeometry(.018, .022, 1, 6).translate(0, .5, 0), wood); m.position.set(Math.cos(a) * 1.1, 0, Math.sin(a) * 1.1); m.lookAt(Math.cos(a) * 3, -.22, Math.sin(a) * 3); m.rotateX(Math.PI / 2); m.scale.y = 1.35; shan.add(m); } }
  const stageG = new THREE.Group(); kit[3].add(stageG); { const top_ = new THREE.Mesh(new RoundedBoxGeometry(5.6, .26, 2.3, 3, .03), std(0x1a1014, .16, .4)); top_.position.y = .13; const e = new THREE.Mesh(rr(5.62, 2.32, .05, .014), mB); e.position.y = .24; const e2 = new THREE.Mesh(rr(5.62, 2.32, .05, .010), mA); e2.position.y = .05; stageG.add(top_, e, e2); }
  const truss = []; { const tm = std(0x8a8a92, .35, .9), bar = (a, b, q) => { const v = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(q, q, v.length(), 8), tm); m.position.copy(a).addScaledVector(v, .5); m.quaternion.setFromUnitVectors(new V3(0, 1, 0), v.normalize()); return m; }; [-1, 1].forEach(k => { const g = new THREE.Group(), L = 7.6, h = .13; [[-h, -h], [h, -h], [-h, h], [h, h]].forEach(([y, z]) => g.add(bar(new V3(-L / 2, y, z), new V3(L / 2, y, z), .018))); for (let i = 0; i < 20; i++) { const x = -L / 2 + i * L / 20, f = i % 2 ? 1 : -1; g.add(bar(new V3(x, -h * f, h), new V3(x + L / 20, h * f, h), .009), bar(new V3(x, -h, -h * f), new V3(x + L / 20, -h, h * f), .009)); } for (let i = 0; i < 4; i++) { const hd = new THREE.Group(), b = new THREE.Mesh(new RoundedBoxGeometry(.17, .22, .17, 3, .04), std(0x0c0c10, .3, .5)), ln = new THREE.Mesh(new THREE.CircleGeometry(.062, 24), i % 2 ? mB : mA); ln.rotation.x = Math.PI / 2; ln.position.y = -.113; hd.add(b, ln); hd.position.set((i - 1.5) * 1.9, -.32, 0); hd.userData.i = i; g.add(hd); truss.push(hd); } g.userData.k = k; stageG.userData['t' + k] = g; kit[3].add(g); }); }
  // подушка: пухлая середина, острые уголки
  const cushion = () => { const g = new THREE.SphereGeometry(1, 40, 28), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), m = Math.max(Math.abs(x), Math.abs(y), 1e-4), r = Math.hypot(x, y), k = r / m; const pinch = 1 - .045 * Math.pow(1 - Math.min(Math.abs(x), Math.abs(y)) / m, 1.5) * r; q.setXYZ(i, x * k * .225 * pinch, y * k * .215 * pinch, z * .115 * (1 + .05 * Math.sin(x * 9) * Math.sin(y * 7))); } g.computeVertexNormals(); return g; };
  // диван
  const mSofa = std(0xffffff, .8, 0, 'sofa'), MAX = 34;
  const seat = new THREE.InstancedMesh(new RoundedBoxGeometry(1, .3, .82, 4, .1), mSofa, MAX), base = new THREE.InstancedMesh(new THREE.BoxGeometry(1, .16, .7), std(0x120a0e, .4, .5), MAX), roll = new THREE.InstancedMesh(new RoundedBoxGeometry(.33, .62, .24, 4, .11), mSofa, MAX * 3);
  [seat, base, roll].forEach(m => { m.frustumCulled = false; room.add(m); });
  const pil = new THREE.InstancedMesh(cushion(), pilM = std(0xb87432, .8, 0), 6); pil.frustumCulled = false; room.add(pil);
  // стол и мелочи
  const table = new THREE.Group(); room.add(table);
  const top = new THREE.Mesh(new RoundedBoxGeometry(1, .07, 1, 3, .03), std(0x0c090c, .08, .6)), rim = new THREE.Mesh(rr(1, 1, .02, .009), mB), leg = new THREE.Mesh(new RoundedBoxGeometry(1, .5, 1, 2, .04), std(0x24161c, .25, .8)); table.add(top, rim, leg);
  const glassM = lit(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .04, metalness: .1, transparent: true, opacity: .22, envMap: env, envMapIntensity: .45, side: THREE.DoubleSide, depthWrite: false }), 'obj');
  const gGlass = lathe([[0, 0], [.036, 0], [.038, .008], [.045, .17], [.043, .17], [.036, .014], [0, .014]], 20), props = new THREE.Group(); table.add(props);
  const drinks = ['#ff5a2a', '#ffc02e', '#ff2f6a', '#38d1b0', '#ff5a2a', '#ffc02e'];
  const glasses = drinks.map((c, i) => { const g = new THREE.Group(); const l = new THREE.Mesh(new THREE.CylinderGeometry(.04, .036, .12, 18), new THREE.ShaderMaterial({ uniforms: { c: { value: C(c) } }, vertexShader: 'varying float y;varying vec3 n,v;void main(){y=position.y/.12+.5;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-normalize(p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying float y;varying vec3 n,v;uniform vec3 c;void main(){float f=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*mix(.10,.52,y)*(.45+.65*f)+vec3(1.,.9,.75)*pow(f,18.)*.12+c*smoothstep(.96,1.,y)*.25,1.);}' })); l.position.y = .075; const s = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, .24, 6), new THREE.MeshBasicMaterial({ color: 0xffe9d0 })); s.position.set(.012, .15, 0); s.rotation.z = -.2; g.add(l, s, new THREE.Mesh(gGlass, glassM)); g.scale.setScalar(1.15); props.add(g); return g; });
  const shT = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 6, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.92)'); g.addColorStop(.6, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  const shadow = (w, d, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: shT, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = y; return m; };
  const tsh = shadow(1, 1, .006); table.add(tsh); glasses.forEach(g => { const m = shadow(.16, .16, .002); m.renderOrder = 1; g.add(m); });
  const pad = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 360; const x = c.getContext('2d'); x.fillStyle = '#12060c'; x.fillRect(0, 0, 256, 360); x.fillStyle = '#ffd23e'; x.fillRect(18, 20, 150, 22); for (let i = 0; i < 8; i++) { x.fillStyle = i === 2 ? '#ff2f42' : 'rgba(255,240,225,.16)'; x.fillRect(14, 62 + i * 36, 228, 28); x.fillStyle = 'rgba(255,240,225,.85)'; x.fillRect(26, 72 + i * 36, 70 + (i * 37) % 90, 8); } const g = new THREE.Group(), a = new THREE.Mesh(new RoundedBoxGeometry(.27, .016, .37, 3, .007), std(0x0a0a0c, .25, .7)), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const b = new THREE.Mesh(new THREE.PlaneGeometry(.25, .345), new THREE.MeshBasicMaterial({ map: t })); b.rotation.x = -Math.PI / 2; b.position.y = .0092; g.add(a, b); g.rotation.y = .35; props.add(g); return g; })();
  const plate = (() => { const g = new THREE.Group(), d = new THREE.Mesh(lathe([[0, 0], [.12, 0], [.19, .022], [.2, .03], [.12, .012], [0, .012]], 40), std(0xe9e2d8, .2, .05)); g.add(d); const F_ = [['#e8641b', .042, 5], ['#7a1b3d', .021, 22], ['#8fae2c', .021, 14], ['#d6263a', .026, 9]]; let q = 11; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647; F_.forEach(([c, r_, n], k) => { const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r_, 14, 10), std(C(c), .32, 0), n), o = new THREE.Object3D(); for (let i = 0; i < n; i++) { const a = k * Math.PI / 2 + (rn() - .5) * 1.3, w = .035 + rn() * .10; o.position.set(Math.cos(a) * w, .014 + r_ + (i > n * .55 ? r_ * 1.35 : 0), Math.sin(a) * w); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } g.add(m); }); props.add(g); return g; })();
  const smallMic = (() => { const g = new THREE.Group(); g.add(new THREE.Mesh(wires(16, 26, 4, .034), mChrome), micBody(), new THREE.Mesh(new THREE.SphereGeometry(.93, 24, 16), new THREE.MeshStandardMaterial({ color: 0x0c0c10, roughness: .9 }))); g.scale.setScalar(.036); return g; })();
  const mics = [0, 1].map(i => { const m = smallMic.clone(); m.rotation.set(Math.PI / 2, 0, i ? .9 : -.5); props.add(m); return m; });
  // экран
  const scr = new THREE.Group(); room.add(scr);
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 576; const cx = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const scrM = new THREE.MeshBasicMaterial({ map: tex }); scrM.color.setScalar(.92);
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(2.72, 1.53), scrM), bez = new THREE.Mesh(new RoundedBoxGeometry(2.84, 1.65, .07, 3, .03), std(0x060507, .2, .7)); bez.position.z = -.045; scr.add(bez, disp);
  const haloM = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform vec3 uA;uniform float uBeat,uGain;void main(){vec2 q=max(abs(u)-vec2(.70,.56),0.);float d=length(q*vec2(1.7,1.));gl_FragColor=vec4(uA*exp(-d*7.)*smoothstep(1.,.72,max(abs(u.x),abs(u.y)))*(.55+uBeat*.35)*uGain,1.);}' });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 3.0), haloM); back.position.z = -.07; scr.add(back);
  const cones = [], spk = [-1, 1].map(s => {
    const g = new THREE.Group(); g.add(new THREE.Mesh(new RoundedBoxGeometry(.42, 1.35, .36, 3, .03), std(0x0a080b, .3, .4))); g.userData.s = s;
    [[-.36, .165], [.06, .165], [.46, .085]].forEach(([y, q]) => { const c = new THREE.Mesh(lathe([[0, .02], [q * .32, .05], [q * .36, 0], [q * .86, .07], [q * .95, .09], [q, .07], [q * 1.06, .06]], 32), std(0x2a2127, .45, .5)); c.rotation.x = Math.PI / 2; c.position.set(0, y, .125); const o = new THREE.Mesh(new THREE.TorusGeometry(q * 1.1, .008, 8, 48), mB); o.position.set(0, y, .185); g.add(c, o); cones.push(c); });
    room.add(g); return g; });
  // шар
  const ball = new THREE.Group(); room.add(ball);
  { const R = .27, G = []; for (let i = 0; i < 22; i++) { const la = (i + .5) / 22 * Math.PI, n = Math.max(4, Math.round(44 * Math.sin(la))); for (let j = 0; j < n; j++) G.push([la, j / n * Math.PI * 2]); }
    const t = new THREE.InstancedMesh(new THREE.BoxGeometry(.036, .036, .012), new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: .05, envMap: env, envMapIntensity: .55, flatShading: true }), G.length), o = new THREE.Object3D();
    G.forEach(([a, b], i) => { o.position.set(Math.sin(a) * Math.cos(b) * R, Math.cos(a) * R, Math.sin(a) * Math.sin(b) * R); o.lookAt(0, 0, 0); o.rotateX((rnd() - .5) * .1); o.updateMatrix(); t.setMatrixAt(i, o.matrix); });
    ball.add(t, new THREE.Mesh(new THREE.SphereGeometry(R - .008, 24, 16), mBody)); const rod = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, 1, 6), mGold); rod.position.y = .7; ball.add(rod); }
  // лучи
  const beamM = c => new THREE.ShaderMaterial({ uniforms: { uC: { value: C(c) }, uK: { value: .2 }, uT: U.uT }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 n,v;varying float y;void main(){y=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-normalize(p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying vec3 n,v;varying float y;uniform vec3 uC;uniform float uK;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(uC*f*uK*pow(clamp(y,0.,1.),1.7),1.);}' });
  const bg = new THREE.CylinderGeometry(.03, .52, 3.4, 28, 1, true); bg.translate(0, -1.7, 0);
  const beams = [0, 1, 2, 3].map(i => { const m = new THREE.Mesh(bg, beamM(i % 2 ? MOODS[0].b : MOODS[0].a)); m.userData.i = i; room.add(m); return m; });
  // неоновое имя на задней стене
  const nc = document.createElement('canvas'); nc.width = 1024; nc.height = 256; const nx = nc.getContext('2d'), nt = new THREE.CanvasTexture(nc);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.8, .7), new THREE.MeshBasicMaterial({ map: nt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sign.rotation.y = Math.PI; room.add(sign);
  room.add(dust(phone ? 90 : 180, 6, 3, 6, 9, '#ffcfa6')); room.children.at(-1).position.y = 1.5;

  const oo = new THREE.Object3D(); let lastW = 0, lastD = 0;
  function layout(W, D) {
    if (Math.abs(W - lastW) < .002 && Math.abs(D - lastD) < .002) return; lastW = W; lastD = D; U.uDim.value.set(W, H, D);
    const y = H / 2; [[0, -D / 2, 0, W], [0, D / 2, Math.PI, W], [-W / 2, 0, Math.PI / 2, D], [W / 2, 0, -Math.PI / 2, D]].forEach((a, i) => { wl[i].position.set(a[0], y, a[1]); wl[i].rotation.y = a[2]; wl[i].scale.set(a[3], H, 1); });
    ceil.position.y = H; ceil.scale.set(W, D, 1); refl.scale.set(W, D, 1); flat.scale.set(W, D, 1);
    [H - .05, .03].forEach((yy, k) => { const e = .05, q = [[0, -D / 2 + e, W, .025], [0, D / 2 - e, W, .025], [-W / 2 + e, 0, .025, D], [W / 2 - e, 0, .025, D]]; q.forEach((a, i) => { const m = led[k * 4 + i]; m.position.set(a[0], yy, a[1]); m.scale.set(a[2], .025, a[3]); }); });
    halo.forEach(m => m.scale.set(W / 4.6, 1, D / 5.4));
    let n = 0; const add = (len, f, ry) => { const c = Math.max(1, Math.round(len / .95)), s = len / c; for (let i = 0; i < c && n < MAX; i++, n++) { const p = (i + .5) * s - len / 2; const [x, z] = f(p); oo.rotation.set(0, ry, 0); oo.position.set(x, .33, z); oo.scale.set(s * .985, 1, 1); oo.updateMatrix(); seat.setMatrixAt(n, oo.matrix); oo.position.y = .1; oo.scale.set(s, 1, 1); oo.updateMatrix(); base.setMatrixAt(n, oo.matrix);
      for (let j = 0; j < 3; j++) { const dx = (j - 1) * s / 3, sn = Math.sin(ry), cs = Math.cos(ry), bk = -.34; oo.position.set(x + dx * cs + bk * sn, .72, z - dx * sn + bk * cs); oo.rotation.set(0, ry, 0); oo.rotateX(-.14); oo.scale.set(s / 3 / .33 * .985, 1, 1); oo.updateMatrix(); roll.setMatrixAt(n * 3 + j, oo.matrix); } } };
    const g = .5; add(W - .12, p => [p, D / 2 - g], Math.PI); const L = D - 3.2, zc = D / 2 - .94 - L / 2; add(L, p => [-W / 2 + g, zc + p], Math.PI / 2); add(L, p => [W / 2 - g, zc + p], -Math.PI / 2);
    seat.count = base.count = n; roll.count = n * 3; [seat, base, roll].forEach(m => m.instanceMatrix.needsUpdate = true);
    [[-W * .3, D / 2 - .62, Math.PI + .2], [W * .12, D / 2 - .62, Math.PI - .25], [-W / 2 + .62, zc - .3, Math.PI / 2 + .2], [W / 2 - .62, zc + .3, -Math.PI / 2 - .25], [W * .34, D / 2 - .62, Math.PI + .3], [-W / 2 + .62, zc + .9, Math.PI / 2 - .3]].forEach((a, i) => { oo.position.set(a[0], .655, a[1]); oo.rotation.set(-.30, a[2], .12, 'YXZ'); oo.scale.setScalar(1); oo.updateMatrix(); pil.setMatrixAt(i, oo.matrix); }); oo.rotation.order = 'XYZ'; pil.instanceMatrix.needsUpdate = true;
    const tw = Math.min(1.9, W * .23), td = Math.min(3.0, Math.max(1.2, D - 4.1)); table.position.set(0, 0, D / 2 - 1.6 - td / 2); top.scale.set(tw, 1, td); rim.scale.set(tw * 1.0, 1, td * 1.0); leg.scale.set(tw * .5, 1, td * .7); top.position.y = .58; rim.position.y = .535; leg.position.y = .27;
    glasses.forEach((q, i) => q.position.set((i % 2 ? .3 : -.3) * tw + (i % 3) * .05, .615, (i / 5 - .5) * td * .78 + (i % 2) * .09)); tsh.scale.set(tw * 1.5, td * 1.25, 1); pad.position.set(-.06 * tw, .625, td * .02); plate.position.set(.02 * tw, .616, td * .36); mics[0].position.set(.05 * tw, .65, -td * .2); mics[1].position.set(-.02, .65, td * .24);
    const big = W > 8; scr.position.set(0, big ? 1.80 : 1.62, -D / 2 + .13); scr.scale.set(big ? 1.95 : lerp(1, 1.16, cl((W - 4.6) / 2)), big ? 1.34 : lerp(1, 1.16, cl((W - 4.6) / 2)), 1); scn.forEach(m => { const i = m.userData.i; m.position.set((i < 2 ? -1 : 1) * (W / 2 - .16), 1.86, (i === 0 || i === 2 ? -.12 : .20) * D); m.rotation.y = i < 2 ? -Math.PI / 2 : Math.PI / 2; }); shan.position.set(0, H - .26, D * .02); stageG.position.set(0, 0, -D / 2 + 1.2); [-1, 1].forEach(q => stageG.userData['t' + q].position.set(0, H - .24, q < 0 ? -D * .27 : D * .10)); const sx = 1.42 * scr.scale.x + .36; spk.forEach(q => q.position.set(q.userData.s * Math.min(sx, W / 2 - .28), big ? .95 : .69, -D / 2 + .3));
    U.uBall.value.set(0, 2.38, -D * .06); ball.position.copy(U.uBall.value); sign.position.set(0, 1.78, D / 2 - .03); sign.scale.setScalar(lerp(1, 1.5, cl((W - 4.6) / 5)));
    beams.forEach((m, i) => m.position.set((i < 2 ? -1 : 1) * W * .33, H - .12, (i % 2 ? .26 : -.26) * D));
  }
  layout(MOODS[0].w, MOODS[0].d);

  /* ===== вход с улицы ночью ===== */
  const S3 = new THREE.Scene();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){float h=max(0.,normalize(p).y);gl_FragColor=vec4(mix(vec3(.050,.026,.052),vec3(.008,.009,.030),smoothstep(0.,.5,h)),1.);}' })); S3.add(sky);
  { const g = new THREE.PlaneGeometry(420, 90, 200, 40); g.rotateX(-Math.PI / 2); const p = g.attributes.position, n2 = (x, y) => { let v = 0, a = 1, f = .021; for (let i = 0; i < 6; i++) { v += a * (1 - Math.abs(Math.sin(x * f + i * 1.7 + Math.sin(y * f * 1.3 + i) * 1.4))); a *= .5; f *= 2.03; } return v; };
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, sm((45 - z) / 62) * (n2(x, z) * 30 + 8)); } g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: 'varying vec3 n,p;void main(){n=normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 n,p;void main(){vec3 N=normalize(n);float l=max(0.,dot(N,normalize(vec3(-.6,.55,.5))));float s=smoothstep(26.,44.,p.y+N.y*10.);vec3 c=mix(vec3(.018,.020,.045),vec3(.17,.21,.36),s)*(.14+l*1.05);gl_FragColor=vec4(mix(vec3(.045,.024,.05),c,smoothstep(4.,34.,p.y)),1.);}' })); m.position.set(0, -4, -150); S3.add(m); }
  // свет вывесок на стене и асфальте считаем аналитически
  const LT = `uniform float uT;varying vec3 w;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
    vec3 pt(vec3 p,vec3 n,vec3 q,vec3 c,float r){vec3 d=q-p;float l=dot(d,d);return c*(max(0.,dot(n,d/sqrt(l)))*.85+.15)/(1.+l*r);}
    vec3 seg(vec3 p,vec3 n,vec3 a,vec3 b,vec3 c,float r){vec3 k=b-a;return pt(p,n,a+k*clamp(dot(p-a,k)/dot(k,k),0.,1.),c,r);}
    vec3 street(vec3 p,vec3 n){return seg(p,n,vec3(-3.1,4.3,1.5),vec3(3.1,4.3,1.5),vec3(3.6,2.1,.9),.42)+seg(p,n,vec3(-2.6,3.32,1.0),vec3(2.6,3.32,1.0),vec3(3.2,1.9,.85),.75)+pt(p,n,vec3(0.,1.4,.9),vec3(2.6,.22,.16),.5)+seg(p,n,vec3(5.2,3.,1.1),vec3(5.2,7.,1.1),vec3(3.2,.35,.45),.5)+pt(p,n,vec3(-4.35,3.25,.55),vec3(1.9,1.7,1.35),1.3)+pt(p,n,vec3(-11.,6.,6.),vec3(1.5,1.05,.6),.045)+vec3(.010,.011,.022);}`;
  const VW = 'varying vec3 w,nn;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;nn=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}';
  const surf = body => new THREE.ShaderMaterial({ uniforms: { uT: U.uT }, vertexShader: VW, fragmentShader: LT + 'varying vec3 nn;void main(){vec3 n=normalize(nn),V=normalize(cameraPosition-w),a=vec3(.2);float g=0.;' + body + 'vec3 c=a*street(w,n)*1.1;vec3 r=reflect(-V,n);c+=g*(vec3(3.,1.8,.8)*pow(max(0.,dot(r,normalize(vec3(0.,4.,1.6)-w))),18.)+vec3(2.4,.3,.3)*pow(max(0.,dot(r,normalize(vec3(5.2,5.,1.2)-w))),18.));gl_FragColor=vec4(c,1.);}' });
  const brick = surf(`vec2 u=vec2(w.x,w.y)*vec2(3.7,12.);float rw=floor(u.y);u.x+=mod(rw,2.)*.5;vec2 f=fract(u),i=floor(u);float e=min(min(f.x,1.-f.x)*3.2,min(f.y,1.-f.y));float m=smoothstep(.03,.13,e);float k=h2(i);a=mix(vec3(.060,.054,.052),mix(vec3(.17,.062,.043),vec3(.27,.105,.07),k)*(.75+.5*n2(w.xy*34.)),m);n=normalize(n+vec3((k-.5)*.10+(f.x<.5?-1.:1.)*(1.-smoothstep(.0,.16,min(f.x,1.-f.x)))*.5,(f.y<.5?-1.:1.)*(1.-smoothstep(.05,.24,min(f.y,1.-f.y)))*.7,0.));a*=mix(.55,1.,smoothstep(0.,1.2,w.y));`);
  const stone = surf('a=vec3(.115,.105,.10)*(.8+.4*n2(w.xy*7.+w.z*5.));g=.12;'), metal = surf('a=vec3(.035,.03,.032);g=.5;'), brassS = surf('a=vec3(.62,.36,.14);g=1.3;'), velvet = surf('a=vec3(.50,.02,.045)*(.7+.5*pow(1.-abs(dot(n,V)),2.));');
  const add3 = (g, m, x, y, z, p = S3) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; }, bx = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  { // стена с проёмом двери и окнами второго этажа
    const sh = new THREE.Shape([[-15, 0], [15, 0], [15, 11], [-15, 11]].map(q => new THREE.Vector2(...q))), hole = (x, y, w, h) => { const p = new THREE.Path([[x - w / 2, y], [x - w / 2, y + h], [x + w / 2, y + h], [x + w / 2, y]].map(q => new THREE.Vector2(...q))); sh.holes.push(p); };
    hole(0, .16, 2.7, 2.75); [-10.5, -7.2, -3.6, 0, 3.0, 8.2, 11.4].forEach(x => hole(x, 6.7, 1.5, 2.3)); [-11, -8].forEach(x => hole(x, 1.1, 2.1, 2.2)); [9, 12].forEach(x => hole(x, 1.1, 2.1, 2.2));
    const w = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .35, bevelEnabled: false }), brick); w.position.z = -.35; S3.add(w);
    const win = on => new THREE.ShaderMaterial({ uniforms: { uT: U.uT }, vertexShader: 'varying vec2 u;varying vec3 w;void main(){u=uv;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 u;varying vec3 w;uniform float uT;void main(){float c=pow(.5+.5*sin(u.x*70.),.7);vec3 k=${on ? 'mix(vec3(.55,.24,.08),vec3(.9,.5,.2),u.y)*(.22+.35*c)*smoothstep(.0,.25,abs(u.x-.5))' : 'vec3(.012,.012,.02)+vec3(.05,.03,.04)*u.y'};gl_FragColor=vec4(k,1.);}` });
    const wa = win(1), wb = win(0); [-10.5, -7.2, -3.6, 0, 3.0, 8.2, 11.4].forEach((x, i) => { add3(new THREE.PlaneGeometry(1.5, 2.3), i % 3 === 1 ? wa : wb, x, 7.85, -.24); add3(bx(1.8, .14, .5), stone, x, 6.62, .08); add3(bx(1.8, .2, .3), stone, x, 9.12, .05); add3(bx(.05, 2.3, .06), metal, x, 7.85, -.2); add3(bx(1.5, .05, .06), metal, x, 8.2, -.2); }); [-11, -8, 9, 12].forEach((x, i) => { add3(new THREE.PlaneGeometry(2.1, 2.2), i % 2 ? wa : wb, x, 2.2, -.24); add3(bx(2.4, .14, .5), stone, x, 1.03, .08); add3(bx(.05, 2.2, .06), metal, x, 2.2, -.2); });
    add3(bx(30, .3, .5), stone, 0, 5.75, .06); add3(bx(30, .5, .8), stone, 0, 11.1, .1); add3(bx(30, .7, .22), stone, 0, .35, .06).visible = false; add3(bx(10, .16, 3.4), stone, 0, .08, 1.35); }
  // дверь: за стеклом красный бархат
  const doorM = new THREE.ShaderMaterial({ uniforms: { uT: U.uT }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float uT;void main(){float o=smoothstep(.10,.34,abs(u.x-.5)-.05*pow(1.-u.y,2.));float c=pow(.5+.5*sin(u.x*62.+sin(u.y*5.)*.6),1.4);vec3 v=vec3(.95,.045,.07)*(.10+.9*c)*(.35+.9*u.y);vec3 i=mix(vec3(2.6,1.15,.42),vec3(1.3,.25,.12),abs(u.x-.5)*5.)*(.55+.6*u.y+.12*sin(uT*2.1));gl_FragColor=vec4(mix(i,v,o),1.);}' });
  add3(new THREE.PlaneGeometry(2.7, 2.75), doorM, 0, 1.535, -.33); [-1.35, 0, 1.35].forEach(x => add3(bx(x ? .12 : .07, 2.8, .14), brassS, x, 1.56, -.1)); add3(bx(2.8, .12, .16), brassS, 0, 2.95, -.1); [-.13, .13].forEach(x => add3(new THREE.CylinderGeometry(.022, .022, .9, 12), brassS, x, 1.35, .04));
  // дорожка, стойки и канаты
  add3(bx(2.3, .02, 7.2), velvet, 0, .175, 3.2).visible = false; const carpet = add3(new THREE.PlaneGeometry(2.2, 7.5), velvet, 0, .172, 3.0); carpet.rotation.x = -Math.PI / 2;
  [-1, 1].forEach(s => { const Z = [1.0, 2.7]; Z.forEach(z => { add3(lathe([[.17, 0], [.17, .03], [.06, .06], [.027, .09], [.027, .86], [.045, .87], [.045, .91], [.06, .95], [.045, 1.0], [0, 1.02]], 28), brassS, s * 1.45, .16, z); }); const P = []; for (let i = 0; i <= 20; i++) { const k = i / 20; P.push(new V3(s * 1.45, .16 + .86 - Math.sin(k * Math.PI) * .30, lerp(Z[0], Z[1], k))); } S3.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 30, .032, 10), velvet)); });
  // козырёк с лампами и имя
  add3(bx(6.5, 1.75, 1.5), metal, 0, 4.35, .74); [3.42, 5.28].forEach(y => add3(bx(6.7, .12, 1.62), brassS, 0, y, .76));
  const mc = document.createElement('canvas'); mc.width = 2048; mc.height = 540; const mx = mc.getContext('2d'), mt = new THREE.CanvasTexture(mc); mt.anisotropy = 8; const board = add3(new THREE.PlaneGeometry(6.2, 1.63), new THREE.MeshBasicMaterial({ map: mt }), 0, 4.35, 1.515);
  const blade = add3(bx(.34, 4.3, 1.25), metal, 5.2, 5.0, .85), bc = document.createElement('canvas'); bc.width = 256; bc.height = 900; const bxg = bc.getContext('2d'), btx = new THREE.CanvasTexture(bc); btx.anisotropy = 4; const bm = new THREE.MeshBasicMaterial({ map: btx }); [-1, 1].forEach(s => { const q = add3(new THREE.PlaneGeometry(1.15, 4.1), bm, 5.2 + s * .176, 5.0, .85); q.rotation.y = s * Math.PI / 2; }); const bf = add3(new THREE.PlaneGeometry(.95, 3.4), bm, 5.2, 5.0, 1.49); bf.scale.set(.32, 1.2, 1); bf.visible = false; blade.rotation.y = 0;
  const BP = []; for (let i = 0; i < 40; i++) [3.42, 5.28].forEach(y => BP.push([lerp(-3.2, 3.2, i / 39), y, 1.6])); for (let i = 1; i < 9; i++) [-3.2, 3.2].forEach(x => BP.push([x, lerp(3.42, 5.28, i / 9), 1.56])); for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) BP.push([lerp(-2.9, 2.9, i / 11), 3.35, lerp(.25, 1.35, j / 3)]);
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(.043, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), BP.length), bulbC = new THREE.Color(); BP.forEach((q, i) => { const o = new THREE.Object3D(); o.position.set(...q); o.updateMatrix(); bulbs.setMatrixAt(i, o.matrix); bulbs.setColorAt(i, bulbC.set(1, .7, .3)); }); bulbs.frustumCulled = false; S3.add(bulbs);
  // табличка с адресом
  const pc = document.createElement('canvas'); pc.width = 1024; pc.height = 512; const px = pc.getContext('2d'), pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace; pt.anisotropy = 8;
  add3(new RoundedBoxGeometry(2.46, 1.26, .07, 3, .03), brassS, -4.35, 2.35, .05); add3(new THREE.PlaneGeometry(2.38, 1.19), new THREE.MeshBasicMaterial({ map: pt, color: C('#ffffff').multiplyScalar(.50) }), -4.35, 2.35, .092);
  { const l = add3(new THREE.CylinderGeometry(.07, .15, .2, 24, 1, true), brassS, -4.35, 3.42, .5); l.rotation.x = -.5; add3(new THREE.SphereGeometry(.055, 12, 8), new THREE.MeshBasicMaterial({ color: C('#ffedc8').multiplyScalar(4) }), -4.35, 3.36, .5); const c = new THREE.CatmullRomCurve3([new V3(-4.35, 3.25, 0), new V3(-4.35, 3.62, .12), new V3(-4.35, 3.62, .42), new V3(-4.35, 3.50, .5)]); S3.add(new THREE.Mesh(new THREE.TubeGeometry(c, 20, .018, 8), brassS)); }
  // мокрый асфальт
  const road = new Reflector(new THREE.PlaneGeometry(60, 34), { textureWidth: phone ? 420 : 900, textureHeight: phone ? 640 : 700, clipBias: .002, multisample: 0, shader: { name: 'rd', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uT: { value: 0 } },
    vertexShader: 'uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 w;void main(){vUv=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D tDiffuse;varying vec4 vUv;' + LT + `void main(){vec2 u=vUv.xy/vUv.w;vec3 V=normalize(cameraPosition-w);float gr=n2(w.xz*46.),pd=smoothstep(.42,.66,n2(w.xz*.42+3.)*.65+n2(w.xz*1.3)*.35);vec2 rp=(vec2(n2(w.xz*18.),n2(w.xz*18.+9.))-.5)*mix(.030,.006,pd);vec3 c=vec3(0.);float W=0.;for(int i=-3;i<=3;i++){float g=exp(-float(i*i)*.16);c+=texture2D(tDiffuse,u+rp+vec2(0.,float(i)*mix(.017,.003,pd))).rgb*g;W+=g;}c/=W;if(!(c.r>=0.&&c.g>=0.&&c.b>=0.))c=vec3(0.);float f=mix(.10,.22,pd)+.7*pow(clamp(1.-V.y,0.,1.),3.);vec3 a=vec3(.050,.048,.052)*(.55+.9*gr)*mix(1.,.45,pd);gl_FragColor=vec4(a*street(w,vec3(0.,1.,0.))*1.3+min(c,vec3(3.))*f*mix(.62,1.,pd),1.);}` } });
  road.material.uniforms.uT = U.uT; road.rotation.x = -Math.PI / 2; road.position.set(0, 0, 14); S3.add(road);
  // фонарь и соседние дома
  add3(new THREE.CylinderGeometry(.05, .08, 6.4, 12), metal, -11, 3.2, 6); add3(new THREE.SphereGeometry(.2, 16, 12), new THREE.MeshBasicMaterial({ color: C('#ffcf8a').multiplyScalar(3.4) }), -11, 6.45, 6);
  [[-21, 8, 11], [21.5, 9.5, 12.5]].forEach(q => add3(bx(11, q[1] * 1.6, 10), metal, q[0], q[1] * .8, -5));
  const snow = dust(phone ? 420 : 800, 26, 12, 22, 34, '#ffe9d6'); snow.position.set(0, 6, 7); snow.material.vertexShader = snow.material.vertexShader.replace('vec3 p=position;', 'vec3 p=position;p.y=mod(p.y+6.-uT*(.5+k*.7),12.)-6.;p.x+=sin(uT*.5+k*30.)*.4;'); S3.add(snow);
  function drawStreet(name, street, num, word) {
    const W_ = 2048, H_ = 540; let g = mx.createLinearGradient(0, 0, 0, H_); g.addColorStop(0, '#1a0306'); g.addColorStop(1, '#070102'); mx.fillStyle = g; mx.fillRect(0, 0, W_, H_); let f = 430; const F = () => mx.font = `italic 900 ${f}px ${fam(name)}`; F(); while (mx.measureText(name).width > W_ - 260 && f > 80) { f -= 10; F(); } mx.textAlign = 'center'; mx.textBaseline = 'middle'; mx.lineJoin = 'round'; const y = H_ / 2 + f * .03;
    mx.shadowColor = '#ff3a1e'; mx.shadowBlur = 90; mx.fillStyle = 'rgba(255,70,30,.35)'; mx.fillText(name, W_ / 2, y); mx.fillText(name, W_ / 2, y); mx.shadowBlur = 26; mx.lineWidth = f * .055; mx.strokeStyle = '#ff5a26'; mx.strokeText(name, W_ / 2, y); mx.shadowBlur = 0; mx.fillStyle = '#fff1d2'; mx.fillText(name, W_ / 2, y); mt.colorSpace = THREE.SRGBColorSpace; mt.needsUpdate = true; board.material.color.setScalar(.86);
    bxg.fillStyle = '#12020a'; bxg.fillRect(0, 0, 256, 900); bxg.textAlign = 'center'; bxg.textBaseline = 'middle'; bxg.font = `italic 900 140px ${fam(word)}`; [...word].forEach((c, i) => { const yy = 64 + (i + .5) * (772 / word.length); bxg.shadowColor = '#ff1f4a'; bxg.shadowBlur = 40; bxg.fillStyle = '#ff5b78'; bxg.fillText(c, 122, yy); bxg.fillText(c, 122, yy); bxg.shadowBlur = 0; bxg.fillStyle = '#ffe6ea'; bxg.fillText(c, 122, yy); }); btx.colorSpace = THREE.SRGBColorSpace; btx.needsUpdate = true; bm.color.setScalar(.95);
    g = px.createLinearGradient(0, 0, 1024, 512); g.addColorStop(0, '#1b4fae'); g.addColorStop(.5, '#164392'); g.addColorStop(1, '#0e2f6e'); px.fillStyle = g; px.fillRect(0, 0, 1024, 512); px.strokeStyle = '#fff'; px.lineWidth = 9; px.beginPath(); px.roundRect(24, 24, 976, 464, 34); px.stroke(); px.fillStyle = '#fff'; px.textAlign = 'center'; px.textBaseline = 'middle'; const T_ = (t, y, m, w) => { let q = m; const G = () => px.font = `${w} ${q}px "Golos",Arial,sans-serif`; G(); while (px.measureText(t).width > 880 && q > 34) { q -= 3; G(); } px.fillText(t, 512, y); }; if (num) { T_(street, 138, 108, 600); T_(num, 332, 250, 800); } else T_(street, 262, 120, 700); pt.needsUpdate = true;
  }

  /* ===== сцена с микрофонами гостей ===== */
  const S4 = new THREE.Scene(), stU = { uT: U.uT, uX: { value: 0 }, uC: U.uA };
  const curtain = new THREE.Mesh(new THREE.PlaneGeometry(26, 12), new THREE.ShaderMaterial({ uniforms: stU, vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: 'varying vec3 w;uniform float uT,uX;uniform vec3 uC;void main(){float x=w.x*2.5+sin(w.x*.9)*1.3+sin(w.y*.5+w.x)*.16+sin(uT*.3+w.x)*.05;float a=sin(x*2.6),f=.5+.5*a;float d=cos(x*2.6);vec3 b=mix(vec3(.030,.003,.006),vec3(.46,.022,.04),pow(f,1.5));float l=exp(-pow((w.x-uX)*.62,2.))*exp(-pow((w.y-1.5)*.36,2.));vec3 c=b*(.05+l*1.9)+vec3(1.,.28,.2)*pow(max(0.,d*.8+.2),6.)*f*(.012+l*.20);c*=smoothstep(-.2,1.2,w.y);gl_FragColor=vec4(c,1.);}' })); curtain.position.set(0, 5, -2.6); S4.add(curtain);
  const stage = new Reflector(new THREE.PlaneGeometry(26, 14), { textureWidth: phone ? 420 : 900, textureHeight: phone ? 560 : 600, clipBias: .002, multisample: 0, shader: { name: 'sg', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uX: { value: 0 } }, vertexShader: 'uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 w;void main(){vUv=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D tDiffuse;varying vec4 vUv;varying vec3 w;uniform float uX;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}void main(){vec2 u=vUv.xy/vUv.w;float pl=w.x*4.2,id=floor(pl),e=min(fract(pl),1.-fract(pl));float gr=n2(vec2(w.x*60.+id*9.,w.z*3.+id*5.));vec3 a=mix(vec3(.10,.042,.018),vec3(.23,.105,.045),gr*.7+h2(vec2(id,3.))*.3)*smoothstep(0.,.03,e);vec3 c=vec3(0.);float W=0.;for(int i=-3;i<=3;i++){float g=exp(-float(i*i)*.18);c+=texture2D(tDiffuse,u+vec2((gr-.5)*.006,float(i)*.0065)).rgb*g;W+=g;}c/=W;if(!(c.r>=0.&&c.g>=0.&&c.b>=0.))c=vec3(0.);float d=length((w.xz-vec2(uX,0.))*vec2(1.,1.15));float s=smoothstep(.98,.80,d);gl_FragColor=vec4(a*(.035+s*2.6+exp(-d*1.1)*.35)+min(c,vec3(2.))*(.26+.1*gr),1.);}' } });
  stage.rotation.x = -Math.PI / 2; stage.position.set(0, 0, 3); S4.add(stage);
  const SX = [-1.75, 0, 1.75], stands = SX.map((x, i) => { const g = new THREE.Group(); g.position.x = x; const mt_ = [mChrome, mBody, mGold].map(m => { const q = m.clone(); q.envMapRotation = m.envMapRotation; return q; }); const base = new THREE.Mesh(lathe([[.24, 0], [.25, .015], [.24, .035], [.05, .05], [.02, .08], [.014, 1.42], [.024, 1.43], [.024, 1.5], [0, 1.5]], 40), mt_[1]); const col = new THREE.Mesh(new THREE.CylinderGeometry(.021, .021, .1, 16), mt_[2]); col.position.y = .82; const m = smallMic.clone(); m.traverse(o => { if (o.isMesh) o.material = o.material === mChrome ? mt_[0] : o.material === mBody ? mt_[1] : o.material === mGold ? mt_[2] : o.material; }); m.scale.setScalar(.062); m.position.set(0, 1.76, .10); m.rotation.x = .55; const sh = shadow(.8, .8, .004); g.add(base, col, m, sh); g.userData = { m, mt: mt_, on: i === 0 ? 1 : 0 }; S4.add(g); return g; });
  const spot = new THREE.Mesh(new THREE.CylinderGeometry(.10, .92, 7, 40, 1, true).translate(0, -3.5, 0), beamM('#ffe2b8')); spot.position.set(0, 7, 0); S4.add(spot);
  S4.add(dust(phone ? 90 : 160, 8, 5, 4, 8, '#ffdcb0')); S4.children.at(-1).position.y = 2.4;

  /* ===== постобработка ===== */
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: phone ? 2 : 4 }), comp = new EffectComposer(r, rt), rp = new RenderPass(S1, cam), bl = new UnrealBloomPass(new THREE.Vector2(256, 256), .62, .72, .92);
  const fin = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uFlash: { value: 0 }, uFade: { value: 1 }, uAsp: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform float uT,uFlash,uFade,uAsp;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 d=u-.5;float r2=dot(d,d);vec2 o=d*r2*.010;vec3 c=vec3(texture2D(tDiffuse,u-o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u+o).b);
      c*=1.-smoothstep(.12,.75,r2*1.3)*.55;c=aces(c*.80);float l_=dot(c,vec3(.3,.59,.11));c=mix(vec3(l_),c,.95);c=mix(c,vec3(1.,.80,.56),uFlash);c=pow(c,vec3(1./2.2));c=c*c*(3.-2.*c)*.38+c*.62;
      c+=(fract(sin(dot(gl_FragCoord.xy+fract(uT)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;gl_FragColor=vec4(c*uFade,1.);}` });
  comp.addPass(rp); comp.addPass(bl); comp.addPass(fin);

  let vw = 1, vh = 1, port = false;
  function size() { vw = canvas.clientWidth || innerWidth; vh = canvas.clientHeight || innerHeight; port = vw / vh < .85; r.setPixelRatio(dpr); r.setSize(vw, vh, false); comp.setPixelRatio(dpr); comp.setSize(vw, vh); bl.setSize(vw * dpr * .5, vh * dpr * .5); cam.aspect = vw / vh; }
  size();

  /* ===== состояние ===== */
  const S = { p: 0, view: 'story', mood: 0, size: 0, yaw: 0, lvl: 0, beat: 0, mx: 0, my: 0, sing: 0, name: '', line: null, lineP: 0, big: '' };
  let W = MOODS[0].w, D = MOODS[0].d, tw = null; const cur = { a: C(MOODS[0].a), b: C(MOODS[0].b) }, pos = new V3(0, 0, 9), look = new V3(), tp = new V3(), tl = new V3(); let shown = 0, dark = 1, spX = SX[0], chL = -1, vk = 'story', blend = 1, scene = S1; const fp = new V3(), fl = new V3(); let ffov = 45;

  function drawSign(name) { nx.clearRect(0, 0, 1024, 256); let f = 170; const F = () => nx.font = `italic 900 ${f}px ${fam(name)}`; F(); while (nx.measureText(name).width > 900 && f > 40) { f -= 6; F(); } nx.textAlign = 'center'; nx.textBaseline = 'middle'; nx.lineJoin = 'round';
    nx.shadowColor = '#ff8a4a'; nx.shadowBlur = 38; nx.strokeStyle = 'rgba(255,120,60,.55)'; nx.lineWidth = 9; nx.strokeText(name, 512, 132); nx.shadowBlur = 14; nx.strokeStyle = '#ffe9c8'; nx.lineWidth = 4.5; nx.strokeText(name, 512, 132); nx.shadowBlur = 0; nt.needsUpdate = true; }
  let lastS = -1;
  function drawScreen(t) {
    if (t - lastS < .06) return; lastS = t; const w = 1024, h = 576, g = cx.createLinearGradient(0, 0, w, h), A = '#' + cur.a.getHexString(), B = '#' + cur.b.getHexString();
    g.addColorStop(0, '#0a0410'); g.addColorStop(1, '#1d0712'); cx.globalCompositeOperation = 'source-over'; cx.fillStyle = g; cx.fillRect(0, 0, w, h);
    cx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 5; k++) { cx.beginPath(); cx.moveTo(0, h); for (let x = 0; x <= w; x += 32) cx.lineTo(x, h * .60 + k * 26 + Math.sin(x * .006 * (1 + k * .3) + t * (.7 + k * .22) + k) * (34 + S.lvl * 70 + S.beat * 16)); cx.lineTo(w, h); cx.globalAlpha = .13; cx.fillStyle = k % 2 ? A : B; cx.fill(); }
    cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; const F1 = fam(S.line || S.name), F2 = fam(S.name);
    if (S.line) { let f = 128; cx.font = `italic 900 ${f}px ${F1}`; while (cx.measureText(S.line).width > w - 110) { f -= 4; cx.font = `italic 900 ${f}px ${F1}`; } const tw = cx.measureText(S.line).width, x0 = w / 2 - tw / 2; cx.lineWidth = 12; cx.lineJoin = 'round'; cx.strokeStyle = 'rgba(0,0,0,.7)'; cx.strokeText(S.line, w / 2, h * .45); cx.fillStyle = '#fff'; cx.fillText(S.line, w / 2, h * .45); cx.save(); cx.beginPath(); cx.rect(x0 - 6, 0, (tw + 12) * S.lineP, h); cx.clip(); cx.fillStyle = '#ffd23e'; cx.fillText(S.line, w / 2, h * .45); cx.restore(); cx.font = `800 54px ${F2}`; cx.fillStyle = 'rgba(255,255,255,.62)'; cx.fillText(S.name, w / 2, h * .16); }
    else { let f = 210; cx.font = `italic 900 ${f}px ${F1}`; while (cx.measureText(S.name).width > w - 120 && f > 40) { f -= 6; cx.font = `italic 900 ${f}px ${F1}`; } cx.fillStyle = '#fff'; cx.fillText(S.name, w / 2, h * .44); cx.font = `800 58px ${F1}`; cx.fillStyle = '#ffd23e'; cx.fillText(S.sub || '', w / 2, h * .70); }
    tex.needsUpdate = true;
  }

  // положение камеры для каждого раздела
  function pose(v, p, t) {
    const sx = Math.sin(t * .22) * .12, sy = Math.sin(t * .31) * .05; let sc = S2, fov = port ? 66 : 50, fl_ = 0, gain = 1;
    if (v === 'story') {
      if (p < .52) { sc = S1; const k = Math.pow(st(.06, .52, p), 1.6), z0 = port ? 10.6 : 9; tp.set(lerp(port ? .1 : .4, 0, k) + S.mx * .4 * (1 - k), lerp(.1, 0, k) + S.my * .25 * (1 - k), lerp(z0, .93, k)); tl.set(lerp(port ? 0 : -1.4, 0, st(0, .38, p)), lerp(port ? -.7 : 0, 0, st(0, .38, p)), 0); if (k > .8) tl.z = -2; fov = lerp(port ? 46 : 42, 70, st(.32, .52, p)); fl_ = st(.47, .518, p); }
      else { const q = cl((p - .52) / .48); fl_ = 1 - st(0, .13, q); gain = 1; const a = st(.05, .95, q), b = 0;
        const e = [new V3(.2, 1.25, D * .10), new V3(-W * .33, 1.75, -D * .34), new V3(0, 1.55, D * .24)], l = [new V3(0, 1.45, -D * .5), new V3(W * .16, .85, D * .5), new V3(0, 1.62, -D * .5)];
        tp.copy(e[0]).lerp(e[1], a).lerp(e[2], b); tl.copy(l[0]); const y0 = 0, ang = lerp(0, Math.PI * .86, a) * (1 - b); tl.set(tp.x + Math.sin(ang) * 3, lerp(1.45, .95, a * (1 - b)), tp.z - Math.cos(ang) * 3); if (b > 0) tl.lerp(l[2], b); fov = lerp(port ? 78 : 62, port ? 72 : 52, st(0, .5, q)); if (port) fov = lerp(fov, 80, b); }
    } else if (v === 'free') { const c = S.cam; sc = { mic: S1, room: S2, street: S3, stage: S4 }[c.sc || 'room']; tp.set(...c.p); tl.set(...c.l); fov = c.f; }
    else if (v === 'rooms' && shown === 3) { const yaw = S.yaw + Math.sin(t * .12) * .07; tp.set(W * .30, 1.95, D * .27); const ang = -.42 + yaw; tl.set(tp.x + Math.sin(ang) * 3, port ? 1.35 : 1.62, tp.z - Math.cos(ang) * 3); fov = port ? 82 : 66; }
    else if (v === 'rooms') { const yaw = S.yaw + Math.sin(t * .12) * .10; tp.set(-W * .30, 1.72, -D * .36); const ang = Math.PI * (port ? .855 : .80) + yaw; tl.set(tp.x + Math.sin(ang) * 3, port ? .72 : 1.12, tp.z - Math.cos(ang) * 3); fov = port ? 80 : 62; }
    else if (v === 'sing') { tp.set(sx * 2, 1.5 + sy, D * .30); tl.set(0, port ? .62 : 1.35, -D * .5); fov = port ? 80 : 56; }
    else if (v === 'says') { sc = S4; const x = SX[S.rev || 0]; tp.set(lerp(0, x, port ? .92 : .55) + sx * 1.5 + S.mx * .3, 1.55 + sy, port ? 3.7 : 4.1); tl.set(lerp(0, x, port ? .92 : .8) + (port ? 0 : -1.15), port ? .92 : 1.42, 0); fov = port ? 60 : 44; }
    else if (v === 'where') { sc = S3; const k = st(.30, .72, p); tp.set(lerp(port ? .6 : 2.2, port ? -2.9 : -1.0, k) + S.mx * .4 + sx, lerp(1.9, 2.05, k) + sy, lerp(port ? 16.5 : 13.6, port ? 9.0 : 9.4, k)); tl.set(lerp(port ? 0 : .2, port ? -3.35 : -1.2, k), lerp(port ? 1.9 : 3.6, port ? .75 : 2.35, k), 0); fov = port ? 58 : 46; }
    return { sc, fov, fl: fl_, gain };
  }

  const fo = new THREE.Object3D(), cz = new THREE.Color();
  function frame(t, dt) {
    U.uT.value = t; if (S.mood !== shown) { dark -= dt * 4.5; if (dark <= 0 || S.snap) { dark = 0; shown = S.mood; const m = MOODS[shown]; W = m.w; D = m.d; cur.a.set(m.a); cur.b.set(m.b); U.uWall.value.set(m.wall); U.uSofa.value.set(m.sofa); U.uSt.value = shown; pilM.color.set(['#b87432', '#5a48c8', '#c98a2c', '#c23a5e'][shown]); } } else dark = Math.min(1, dark + dt * 3.2); if (S.snap) dark = 1; const M = MOODS[shown], k = 1 - Math.exp(-dt * 4); kit.forEach((g, i) => g.visible = i === shown); halo.forEach(m => m.visible = shown === 0); ball.visible = shown === 0 || shown === 3; sign.visible = shown !== 1 || true; S.beat *= Math.exp(-dt * 6);
    cur.a.lerp(cz.set(M.a), k); cur.b.lerp(cz.set(M.b), k); U.uA.value.copy(cur.a); U.uB.value.copy(cur.b); U.uWall.value.lerp(cz.set(M.wall), k); U.uSofa.value.lerp(cz.set(M.sofa), k); mA.color.copy(cur.a).multiplyScalar(3.0 + S.beat * 1.6); mB.color.copy(cur.b).multiplyScalar(1.9 + S.lvl * 2);
    halo.forEach((m, i) => m.material.color.copy(m.userData.b ? cur.b : cur.a).multiplyScalar(2.2 + 1.2 * Math.sin(t * 1.6 - i * 1.1) + S.beat * 2 + S.lvl * 3));
    
    U.uBeat.value = S.beat + S.lvl * .8; U.uRot.value += dt * (.16 + S.lvl * 1.3); ball.rotation.y = -U.uRot.value; U.uSpot.value = lerp(U.uSpot.value, M.spot * (S.view === 'sing' ? 1.2 + S.lvl * 1.2 : 1), k);
    if (S.view !== vk) { const was = vk; fp.copy(pos); fl.copy(look); ffov = cam.fov; vk = S.view; blend = S.cut ? 1 : 0; S.cut = 0; }
    const q = pose(S.view, S.p, t); if (scene !== q.sc) blend = 1; scene = q.sc; if (blend < 1 && scene === S1) blend = 1; if (blend < 1) { blend = Math.min(1, blend + dt / 1.15); const e = sm(blend); pos.lerpVectors(fp, tp, e); look.lerpVectors(fl, tl, e); cam.fov = lerp(ffov, q.fov, e); } else { pos.copy(tp); look.copy(tl); cam.fov = q.fov; }
    U.uGain.value = lerp(U.uGain.value, q.gain, k); cam.position.copy(pos); cam.lookAt(look); cam.updateProjectionMatrix();
    if (scene === S1) {
      const g = st(.05, .38, S.p); mic.rotation.set(lerp(.62, Math.PI / 2, g), Math.sin(t * .28) * .7 + .35, 0, 'ZXY'); mic.rotation.z = lerp(port ? -.42 : -.5, 0, g); mic.position.set(lerp(port ? .35 : 1.25, 0, g), lerp(port ? 1.35 : .55, 0, g), 0).addScaledVector(new V3(0, Math.sin(t * .8) * .06, 0), 1 - g); mic.scale.setScalar(lerp(port ? 1.02 : 1.2, 1, g));
      uCore.uK.value = .015 + .012 * Math.sin(t * 2) + S.beat * .2 + st(.12, .44, S.p) * .42 + st(.42, .52, S.p) * 1.6;
      mChrome.envMapRotation.set(0, t * .22, 0); mBody.envMapRotation.set(0, t * .22, 0); mGold.envMapRotation.set(0, t * .22, 0);
      const R = port ? 2.55 : 3.5; for (let i = 0; i < NB; i++) { const a = i / NB * Math.PI * 2, h = .10 + Math.pow(.5 + .5 * Math.sin(i * .55 + t * 3.1) * Math.sin(i * .21 - t * 2.3) , 2.2) * 1.25 * (.7 + .5 * Math.sin(t * 1.7 + i * .05)); const q = R + h * .5; fo.position.set(mic.position.x + Math.cos(a) * q, mic.position.y * .8 + Math.sin(a) * q, -2.2); fo.rotation.z = a - Math.PI / 2; fo.scale.set(1, h, 1); fo.updateMatrix(); bars.setMatrixAt(i, fo.matrix); } bars.instanceMatrix.needsUpdate = true;
    } else if (scene === S2) {
      layout(W, D); drawScreen(t); cones.forEach(c => c.scale.set(1, 1 + S.beat * .35 + S.lvl * .3, 1));
      truss.forEach((m, i) => { m.rotation.set(Math.sin(t * .7 + i) * .5, 0, Math.cos(t * .5 + i * 2) * .5); }); beams.forEach((m, i) => { m.visible = shown === 0 || shown === 3; m.rotation.set(Math.sin(t * .7 + i * 1.7) * .42, 0, Math.cos(t * .53 + i * 2.1) * .5 * (i < 2 ? -1 : 1)); m.material.uniforms.uC.value.copy(i % 2 ? cur.b : cur.a); m.material.uniforms.uK.value = (S.view === 'sing' ? .20 : .11) * U.uGain.value + S.beat * .10 + S.lvl * .55; });
    } else if (scene === S4) {
      const X = SX[S.rev || 0]; spX = lerp(spX, X, 1 - Math.exp(-dt * 5)); stU.uX.value = spX; stage.material.uniforms.uX.value = spX; spot.position.x = spX; spot.material.uniforms.uK.value = .20 + S.beat * .03; const er = Math.sin(t * .3) * .3;
      stands.forEach((g, i) => { const o = g.userData, w = cl(1 - Math.abs(spX - SX[i]) / 1.1); o.on = lerp(o.on, w, .5); o.mt.forEach((m, j) => m.envMapIntensity = (.10 + o.on * [1.15, 1.1, 1.4][j])); o.m.rotation.z = Math.sin(t * .8 + i) * .03 * o.on; o.m.rotation.y = er * o.on; });
    } else {
      const ch = Math.floor(t * 7); if (ch !== chL) { chL = ch; for (let i = 0; i < BP.length; i++) { const on = i < 96 ? ((i >> (i < 80 ? 1 : 1)) + ch) % 4 !== 0 : true; const k = i < 96 ? (on ? 2.0 : .35) : 1.15; bulbs.setColorAt(i, bulbC.setRGB(k, k * .62, k * .25)); } bulbs.instanceColor.needsUpdate = true; }
    }
    rp.scene = scene; fin.uniforms.uT.value = t; fin.uniforms.uFlash.value = q.fl; fin.uniforms.uFade.value = scene === S2 ? sm(dark) : 1; bl.strength = scene === S3 ? .34 : scene === S1 ? .30 : .30; comp.render(dt);
  }
  return { S, frame, size, drawSign, drawStreet, lower() { if (dpr > 1.01) { dpr = Math.max(1, dpr - .25); size(); return true; } if (refl.visible) { refl.visible = false; flat.visible = true; return true; } return false; }, info: () => r.info.render };
}
