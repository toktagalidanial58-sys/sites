/* Бассейн: симуляция волн + каустика + трассировка лучей. Чистый WebGL2, без библиотек. */
const EX = 1.0, EZ = 2.1, DEP = 0.95;            // полуразмеры чаши и глубина
const SW = 144, SH = 302;                         // сетка волн
const CW = 384, CH = 806;                         // карта бликов

const QUAD = `#version 300 es
in vec2 a; out vec2 uv; void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;

const DROP = `#version 300 es
precision highp float; precision highp sampler2D; in vec2 uv; out vec4 o; uniform sampler2D t; uniform vec4 d; uniform vec2 ext;
void main(){vec4 s=texture(t,uv);vec2 p=(uv*2.-1.)*ext;float k=max(0.,1.-length(p-d.xy)/d.z);k=.5-cos(k*3.14159)*.5;s.r+=k*d.w;o=s;}`;

const STEP = `#version 300 es
precision highp float; precision highp sampler2D; in vec2 uv; out vec4 o; uniform sampler2D t; uniform vec2 px; uniform vec4 ring; uniform vec2 rv; uniform vec2 ext;
void main(){vec4 s=texture(t,uv);
 float av=(texture(t,uv-vec2(px.x,0.)).r+texture(t,uv+vec2(px.x,0.)).r+texture(t,uv-vec2(0.,px.y)).r+texture(t,uv+vec2(0.,px.y)).r)*.25;
 s.g+=(av-s.r)*1.9; s.g*=.991; s.r+=s.g; s.r*=.9985;
 vec2 p=(uv*2.-1.)*ext-ring.xy; float l=length(p);
 float rim=exp(-pow((l-ring.z)/(ring.w*1.1),2.));
 s.r+=rim*dot(p/max(l,.001),rv)*.012;
 o=s;}`;

const NORM = `#version 300 es
precision highp float; precision highp sampler2D; in vec2 uv; out vec4 o; uniform sampler2D t; uniform vec2 px; uniform vec2 ext; uniform float time;
float amb(vec2 p){return .0042*sin(p.x*5.1+p.y*2.3+time*.9)+.0036*sin(p.y*6.7-p.x*3.1-time*1.13)+.0024*sin(p.x*11.3+p.y*9.1+time*1.7)+.0016*sin(p.y*17.-p.x*13.+time*2.1)+.0011*sin(p.x*23.+p.y*19.-time*2.6);}
void main(){vec2 p=(uv*2.-1.)*ext;vec4 s=texture(t,uv);vec2 e=px*2.*ext;
 float h=s.r+amb(p);
 float hx=texture(t,uv+vec2(px.x,0.)).r-texture(t,uv-vec2(px.x,0.)).r+amb(p+vec2(e.x,0.))-amb(p-vec2(e.x,0.));
 float hz=texture(t,uv+vec2(0.,px.y)).r-texture(t,uv-vec2(0.,px.y)).r+amb(p+vec2(0.,e.y))-amb(p-vec2(0.,e.y));
 o=vec4(h,-hx/(2.*e.x),-hz/(2.*e.y),1.);}`;

const CAU_V = `#version 300 es
precision highp float; precision highp sampler2D; in vec2 a; out vec2 op,np; uniform sampler2D n; uniform vec2 ext; uniform float dep; uniform vec3 L;
void main(){vec4 s=texture(n,a*.5+.5);vec3 N=normalize(vec3(s.g,1.,s.b));
 vec3 r0=refract(-L,vec3(0.,1.,0.),.75),r1=refract(-L,N,.75);vec2 p=a*ext;
 op=p+r0.xz*(dep/-r0.y); np=p+r1.xz*((dep+s.r)/-r1.y);
 gl_Position=vec4((np+r0.xz/r0.y*dep)/ext*.86,0.,1.);}`;
const CAU_F = `#version 300 es
precision highp float; precision highp sampler2D; in vec2 op,np; out vec4 o; uniform vec4 ring; uniform vec3 L; uniform float dep;
void main(){float a=length(dFdx(op))*length(dFdy(op)),b=length(dFdx(np))*length(dFdy(np));
 float c=a/max(b,1e-7)*.22;
 vec3 r0=refract(-L,vec3(0.,1.,0.),.75);vec2 s=np+r0.xz/r0.y*dep;
 float d=abs(length(s-ring.xy)-ring.z)-ring.w; float sh=mix(.28,1.,smoothstep(-.03,.07,d));
 o=vec4(min(c,1.),sh,0.,1.);}`;

const MAIN = `#version 300 es
precision highp float; precision highp sampler2D; in vec2 uv; out vec4 o;
uniform sampler2D n,cau,txt; uniform vec2 ext; uniform float dep,time,aspect,fov,fade; uniform vec3 eye,look,L; uniform vec4 ring; uniform vec3 tilt; uniform float spin;
#define PI 3.14159265
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/* зал: панорамные окна в потолке */
vec3 env(vec3 d){
  if(d.y<.02) return vec3(.80,.90,.90);
  vec2 q=d.xz/d.y*2.2;
  vec2 g=abs(fract(q*vec2(.62,.40)+vec2(.5,.2))-.5);
  float w=smoothstep(.40,.375,g.x)*smoothstep(.43,.41,g.y);
  w=mix(w,.62,smoothstep(3.,9.,length(q)));float bar=1.-.35*smoothstep(.02,.0,abs(g.x-.0));
  float fall=exp(-dot(q,q)*.035);
  vec3 c=mix(vec3(.60,.74,.76),vec3(.80,.88,.88),fall);
  return mix(c,vec3(1.35,1.34,1.28)*bar,w*(.25+.75*fall));
}
float torus(vec3 p){p-=vec3(ring.x,tilt.z,ring.y);p.y-=p.x*tilt.x+p.z*tilt.y;return length(vec2(length(p.xz)-ring.z,p.y))-ring.w;}
bool hitRing(vec3 ro,vec3 rd,float tmax,out float t){
  vec3 c=ro-vec3(ring.x,tilt.z,ring.y);float R=ring.z+ring.w+.03;float b=dot(c,rd),q=dot(c,c)-R*R,D=b*b-q;
  t=0.; if(D<0.)return false; float s=sqrt(D); t=max(-b-s,0.); float te=min(-b+s,tmax);
  float iy=1./(abs(rd.y)<1e-4?1e-4:rd.y),h=ring.w+.05,ta=(-h-c.y)*iy,tb=(h-c.y)*iy; t=max(t,min(ta,tb)); te=min(te,max(ta,tb)); if(te<t)return false;
  for(int i=0;i<26;i++){float d=torus(ro+rd*t);if(d<.0016)return true;t+=d*.96;if(t>te)return false;}
  return false;}
vec3 ringCol(vec3 p,vec3 rd,bool under){
  vec2 e=vec2(.0015,0.);
  vec3 N=normalize(vec3(torus(p+e.xyy)-torus(p-e.xyy),torus(p+e.yxy)-torus(p-e.yxy),torus(p+e.yyx)-torus(p-e.yyx)));
  vec3 q=p-vec3(ring.x,tilt.z,ring.y);q.y-=q.x*tilt.x+q.z*tilt.y;
  float u=atan(q.x,q.z)+spin, v=atan(q.y,length(q.xz)-ring.z);
  float k=fract(u/(2.*PI)*4.+.625);                             // четыре белые ленты
  float band=smoothstep(.0,.006,k)*smoothstep(.25,.244,k);
  vec3 coral=vec3(.96,.27,.17),white=vec3(.95,.97,.96);
  vec3 base=mix(coral,white,band);
  float seam=smoothstep(.0,.004,abs(k-.0))*smoothstep(.0,.004,abs(k-.25)); base*=mix(.82,1.,seam);
  /* название клуба по верху круга */
  float tv=(v-1.36)/1.05+.5; float tu=u/(2.*PI)*2.+.5;
  if(tv>0.&&tv<1.){float a=texture(txt,vec2(fract(tu),tv)).r;base=mix(base,white,a*(1.-band));}
  float dif=clamp(dot(N,L)*.6+.4,0.,1.);
  vec3 amb=mix(vec3(.30,.55,.58),vec3(.98),N.y*.5+.5);
  float fr=pow(1.-max(dot(N,-rd),0.),4.);
  vec3 c=base*(dif*.72+amb*.42);
  c+=env(reflect(rd,N))*(.035+.30*fr)*step(.0,p.y+.02);
  c+=pow(max(dot(reflect(rd,N),L),0.),60.)*.35;
  float below=smoothstep(.01,-.04,p.y);
  if(under||below>0.){vec2 s=(p.xz-refract(-L,vec3(0.,1.,0.),.75).xz/refract(-L,vec3(0.,1.,0.),.75).y*p.y)/ext*.43+.5;
    float cc=texture(cau,s).r*4.; vec3 b=base*vec3(2.0,1.02,1.0)*(.50+.45*cc*max(N.y,.18)+.42*max(-N.y,0.))+vec3(.05,.03,.03);c=mix(c,b,below);}
  return c;}
vec3 tile(vec2 q,float w,float seed){
  vec2 g=q/.082;vec2 id=floor(g),f=fract(g);float a=w/.082;
  vec2 e=smoothstep(vec2(.0),vec2(.05+a),f)*smoothstep(vec2(.0),vec2(.05+a),1.-f);
  float m=mix(1.,e.x*e.y,clamp(1.15-a*1.3,0.,1.));
  float r=h21(id+seed);
  vec3 c=mix(vec3(.74,.90,.89),vec3(.90,.97,.95),r);
  c=mix(c,vec3(.45,.78,.80),step(.86,h21(id*1.7+seed+3.)));
  return mix(vec3(.55,.76,.77),c,m);}
vec3 absorb(vec3 c,float t){vec3 k=exp(-t*vec3(.86,.19,.16));return c*k+vec3(.012,.36,.40)*(1.-exp(-t*.62));}
/* всё, что под водой */
vec3 inside(vec3 ro,vec3 rd,out float T){
  vec3 inv=1./rd;vec3 b=vec3(ext.x,dep,ext.y);
  vec3 t0=(-b-ro)*inv,t1=(b-ro)*inv;vec3 tm=max(t0,t1);
  float ty=rd.y<0.?(-dep-ro.y)*inv.y:1e5; float t=min(min(tm.x,tm.z),ty);
  float tr;if(hitRing(ro,rd,t,tr)){T=tr;return ringCol(ro+rd*tr,rd,true);}
  vec3 p=ro+rd*t;T=t;float w=.0016+t*.0022;vec3 c;vec3 r0=refract(-L,vec3(0.,1.,0.),.75);float ao;
  if(t==ty){c=tile(p.xz,w,0.);vec2 e=ext-abs(p.xz);ao=1.-.35*exp(-min(e.x,e.y)*7.);
    /* дорожка на дне */
    float ln=smoothstep(.092,.080,abs(p.x))*step(abs(p.z),ext.y-.22);c=mix(c,vec3(.05,.36,.46)*(.8+.4*c),ln*.85);}
  else if(t==tm.x){c=tile(p.zy,w,7.);ao=1.-.35*exp(-(p.y+dep)*7.);c=mix(c,vec3(.05,.36,.46)*(.7+.5*c),step(-.085,p.y));}
  else{c=tile(p.xy,w,11.);ao=1.-.35*exp(-(p.y+dep)*7.);c=mix(c,vec3(.05,.36,.46)*(.7+.5*c),step(-.085,p.y));}
  vec2 s=(p.xz-r0.xz/r0.y*p.y)/ext*.43+.5; vec2 k=texture(cau,s).rg;vec2 sq=abs(s-.5)/.43;float ed=smoothstep(1.02,.86,max(sq.x,sq.y));k.r=mix(.10,k.r,ed);k.g=mix(1.,k.g,ed);
  float wall=t==ty?1.:.55;
  return c*ao*(.36+k.r*k.g*2.75*wall);}
vec3 deck(vec3 p,vec3 rd,float t){
  vec2 q=p.xz;float a=h21(floor(q*70.)),b=h21(floor(q*38.+9.));
  vec3 c=vec3(.90,.92,.90);float far=clamp(1.4-t*.3,0.,1.);c=mix(c,vec3(.72,.80,.79),step(.93,a)*.6*far);c=mix(c,vec3(.95,.60,.50),step(.985,b)*.55*far);
  vec2 e=abs(q)-ext;float d=max(e.x,e.y);
  c=mix(vec3(.97,.985,.98),c,smoothstep(.115,.121,d));c*=mix(.80,1.,smoothstep(.0,.012,d))*mix(.9,1.,smoothstep(.0,.008,abs(d-.118)));
  float fr=pow(1.-max(-rd.y,0.),5.);return mix(c*.96,env(reflect(rd,vec3(0.,1.,0.))),.05+.4*fr);}
void main(){
  vec3 f=normalize(look-eye),r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f);
  vec2 s=(uv*2.-1.)*vec2(aspect,1.)*fov;vec3 rd=normalize(f+s.x*r+s.y*u),ro=eye;vec3 col;float T;
  float eh=texture(n,eye.xz/ext*.5+.5).r;
  if(ro.y>eh){
    float tp=rd.y<-.001?(-ro.y)/rd.y:1e5,tr;
    if(hitRing(ro,rd,tp+.35,tr)&&(ro+rd*tr).y>-.004){col=ringCol(ro+rd*tr,rd,false);}
    else if(tp>60.){col=env(rd);}
    else{vec3 p=ro+rd*tp;
      if(abs(p.x)<ext.x&&abs(p.z)<ext.y){
        vec4 h=texture(n,p.xz/ext*.5+.5);p+=rd*(h.r/ -rd.y)*-1.;h=texture(n,p.xz/ext*.5+.5);
        vec3 N=normalize(vec3(h.g,1.,h.b));vec3 R=reflect(rd,N),F=refract(rd,N,.75);
        vec3 a=inside(vec3(p.x,-.001,p.z),F,T);a=absorb(a,T);
        vec3 b=env(vec3(R.x,abs(R.y),R.z));float t2;
        if(length(p.xz-ring.xy)<ring.z+ring.w+.5&&hitRing(p+vec3(0.,.004,0.),R,.9,t2))b=ringCol(p+R*t2,R,false);
        float fr=mix(.045,1.,pow(1.-max(dot(N,-rd),0.),4.2));
        float d=abs(length(p.xz-ring.xy)-ring.z)-ring.w;a*=mix(.62,1.,smoothstep(-.02,.09,d));
        col=mix(a,b,min(fr,.72));col+=pow(max(dot(R,L),0.),700.)*1.6;
      }else col=deck(p,rd,tp);}
  }else{
    float tp=rd.y>.001?(-ro.y)/rd.y:1e5;col=inside(ro,rd,T);
    if(tp<T){vec3 p=ro+rd*tp;vec4 h=texture(n,clamp(p.xz/ext*.5+.5,0.,1.));vec3 N=-normalize(vec3(h.g*1.5,1.,h.b*1.5));
      vec3 F=refract(rd,N,1.333),R=reflect(rd,N);float t3;vec3 b=absorb(inside(vec3(p.x,-.002,p.z),vec3(R.x,-abs(R.y),R.z),t3),t3);
      float fr=1.;if(dot(F,F)>0.){fr=mix(.06,1.,pow(1.-max(dot(N,-rd),0.),3.));vec3 e=env(vec3(F.x,abs(F.y),F.z));float t4;if(hitRing(p,F,2.,t4))e=ringCol(p+F*t4,F,false);b=mix(e*vec3(.86,1.,1.),b,clamp(fr,0.,1.));}
      col=b;T=tp;}
    col=absorb(col,T*.95);
    /* лучи света в толще */
    float a=0.;vec3 r0=refract(-L,vec3(0.,1.,0.),.75);for(int i=1;i<4;i++){vec3 p=ro+rd*min(T,2.6)*(float(i)/4.);vec2 q=(p.xz-r0.xz/r0.y*p.y)/ext*.43+.5;a+=texture(cau,q).r;}
    col+=vec3(.55,.95,.92)*pow(a/3.*3.2,2.)*.10;
  }
  col=col*(1.+col*.12)/(1.+col*.22);col=pow(max(col,0.),vec3(.96));
  col=mix(col,vec3(.945,.98,.978),fade);
  col+=(h21(uv*913.+time)-.5)*.012;o=vec4(col,1.);}`;

export function createWater(canvas, name) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const okF = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  if (!okF) return null;
  gl.getExtension('OES_texture_float_linear');

  const prog = (v, f, attr = 'a') => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h);
      if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
      gl.attachShader(p, h);
    }
    gl.bindAttribLocation(p, 0, attr); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
    return { p, u };
  };
  let P;
  gl.hint && gl.disable(gl.DITHER);
  try { P = { drop: prog(QUAD, DROP), step: prog(QUAD, STEP), norm: prog(QUAD, NORM), cau: prog(CAU_V, CAU_F), main: prog(QUAD, MAIN) }; }
  catch (e) { console.warn('water shader', e.message); return null; }

  const tex = (w, h, inf, fmt, type, filt) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, inf, w, h, 0, fmt, type, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, filt], [gl.TEXTURE_MAG_FILTER, filt], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    return { t, fb, w, h, ok };
  };
  const hf = () => tex(SW, SH, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, gl.LINEAR);
  let A = hf(), B = hf(); const NT = hf(); const CT = tex(CW, CH, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR);
  if (!A.ok || !NT.ok) return null;

  const qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const gx = 96, gz = 202, gv = [], gi = [];
  for (let j = 0; j <= gz; j++) for (let i = 0; i <= gx; i++) gv.push(i / gx * 2 - 1, j / gz * 2 - 1);
  for (let j = 0; j < gz; j++) for (let i = 0; i < gx; i++) { const k = j * (gx + 1) + i; gi.push(k, k + 1, k + gx + 1, k + 1, k + gx + 2, k + gx + 1); }
  const gb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, gb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(gv), gl.STATIC_DRAW);
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(gi), gl.STATIC_DRAW);

  /* название на круге */
  const tt = gl.createTexture();
  const setName = (nm) => {
    const c = document.createElement('canvas'); c.width = 2048; c.height = 256; const x = c.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, 2048, 256); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const T = nm.toUpperCase(); let s = 170; const F = () => { x.font = '700 ' + s + 'px Geologica, sans-serif'; };
    F(); while (x.measureText(T).width > 690 && s > 60) { s -= 4; F(); }
    /* между белыми лентами: на текстуре 2 повтора надписи на круг -> по одной дуге */
    x.fillText(T, 1024 * 1, 132);
    gl.bindTexture(gl.TEXTURE_2D, tt); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  };
  setName(name);

  const bind = (u, t, k) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u, k); };
  const quad = () => { gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  const to = (T) => { gl.bindFramebuffer(gl.FRAMEBUFFER, T ? T.fb : null); gl.viewport(0, 0, T ? T.w : canvas.width, T ? T.h : canvas.height); };
  const Lv = (() => { const v = [0.34, 1, -0.30], l = Math.hypot(...v); return v.map(a => a / l); })();

  const ring = { x: 0.06, z: 0.34, vx: 0, vz: 0, hx: 0.06, hz: 0.34, R: 0.43, r: 0.125, spin: 0.0, vs: 0 };
  const drops = []; const cam = { eye: [0, 2, 2.6], look: [0, 0, 0], fov: 0.5, fade: 0 };
  let time = 0, scale = 1;

  const drop = (x, z, r = 0.07, s = 0.02) => drops.push([x, z, r, s]);
  const push = (x, z, k) => { const dx = ring.x - x, dz = ring.z - z, d = Math.hypot(dx, dz) || 1; if (d < 0.95) { const f = k * (1 - d / 0.95); ring.vx += dx / d * f; ring.vz += dz / d * f; ring.vs += (dx * 0.6 - dz * 0.3) * f; } };

  function resize(q) {
    if (q) scale = q; const px = canvas.clientWidth * canvas.clientHeight, cap = canvas.clientWidth < 700 ? 620000 : 1500000; const d = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(cap / Math.max(1, px))) * scale;
    const w = Math.max(2, Math.round(canvas.clientWidth * d)), h = Math.max(2, Math.round(canvas.clientHeight * d));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }
  function step(dt) {
    time += dt;
    ring.vx += (ring.hx - ring.x) * 0.5 * dt; ring.vz += (ring.hz - ring.z) * 0.5 * dt;
    ring.vx *= Math.exp(-dt * 0.9); ring.vz *= Math.exp(-dt * 0.9); ring.vs *= Math.exp(-dt * 0.8);
    ring.x += (ring.vx + Math.sin(time * 0.31) * 0.02) * dt; ring.z += (ring.vz + Math.cos(time * 0.27) * 0.02) * dt;
    const m = ring.R + ring.r + 0.02; ring.x = Math.max(-EX + m, Math.min(EX - m, ring.x)); ring.z = Math.max(-EZ + m, Math.min(EZ - m, ring.z));
    ring.spin += (ring.vs + Math.sin(time * 0.17) * 0.035) * dt;
    gl.disable(gl.BLEND);
    while (drops.length) { const d = drops.shift(); gl.useProgram(P.drop.p); to(B); bind(P.drop.u.t, A.t, 0); gl.uniform4f(P.drop.u.d, ...d); gl.uniform2f(P.drop.u.ext, EX, EZ); quad(); [A, B] = [B, A]; }
    gl.useProgram(P.step.p); gl.uniform2f(P.step.u.px, 1 / SW, 1 / SH); gl.uniform2f(P.step.u.ext, EX, EZ);
    gl.uniform4f(P.step.u.ring, ring.x, ring.z, ring.R, ring.r); gl.uniform2f(P.step.u.rv, ring.vx * 0.5, ring.vz * 0.5 + Math.cos(time * 1.3) * 0.004);
    const it = Math.max(1, Math.min(3, Math.round(dt * 90)));
    for (let i = 0; i < it; i++) { to(B); bind(P.step.u.t, A.t, 0); quad(); [A, B] = [B, A]; }
  }
  function render() {
    gl.useProgram(P.norm.p); to(NT); bind(P.norm.u.t, A.t, 0); gl.uniform2f(P.norm.u.px, 1 / SW, 1 / SH); gl.uniform2f(P.norm.u.ext, EX, EZ); gl.uniform1f(P.norm.u.time, time); quad();
    gl.useProgram(P.cau.p); to(CT); gl.clear(gl.COLOR_BUFFER_BIT); bind(P.cau.u.n, NT.t, 0); gl.uniform2f(P.cau.u.ext, EX, EZ); gl.uniform1f(P.cau.u.dep, DEP); gl.uniform3f(P.cau.u.L, ...Lv); gl.uniform4f(P.cau.u.ring, ring.x, ring.z, ring.R, ring.r);
    gl.bindBuffer(gl.ARRAY_BUFFER, gb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawElements(gl.TRIANGLES, gi.length, gl.UNSIGNED_INT, 0);
    const M = P.main; gl.useProgram(M.p); to(null); bind(M.u.n, NT.t, 0); bind(M.u.cau, CT.t, 1); bind(M.u.txt, tt, 2);
    gl.uniform2f(M.u.ext, EX, EZ); gl.uniform1f(M.u.dep, DEP); gl.uniform1f(M.u.time, time % 60); gl.uniform1f(M.u.aspect, canvas.width / canvas.height); gl.uniform1f(M.u.fov, cam.fov); gl.uniform1f(M.u.fade, cam.fade);
    gl.uniform3f(M.u.eye, ...cam.eye); gl.uniform3f(M.u.look, ...cam.look); gl.uniform3f(M.u.L, ...Lv);
    gl.uniform4f(M.u.ring, ring.x, ring.z, ring.R, ring.r); gl.uniform1f(M.u.spin, ring.spin);
    gl.uniform3f(M.u.tilt, Math.sin(time * 1.1) * 0.03 + ring.vx * 0.05, Math.cos(time * 0.9) * 0.03 + ring.vz * 0.05, 0.028 + Math.sin(time * 1.3) * 0.008);
    quad();
  }
  /* луч из экрана на поверхность */
  function pick(nx, ny) {
    const e = cam.eye, l = cam.look; let f = [l[0] - e[0], l[1] - e[1], l[2] - e[2]]; let q = Math.hypot(...f); f = f.map(v => v / q);
    let r = [-f[2], 0, f[0]]; q = Math.hypot(...r); r = r.map(v => v / q); const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
    const a = canvas.width / canvas.height, sx = nx * a * cam.fov, sy = ny * cam.fov; const d = [0, 1, 2].map(i => f[i] + r[i] * sx + u[i] * sy);
    const t = -e[1] / d[1]; if (!(t > 0)) return null; const x = e[0] + d[0] * t, z = e[2] + d[2] * t; return Math.abs(x) < EX && Math.abs(z) < EZ ? [x, z] : null;
  }
  return { step, render, resize, drop, push, pick, cam, ring, setName, gl, get scale() { return scale; } };
}
