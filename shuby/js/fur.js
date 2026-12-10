// Мех v3: тысячи чётких ворсинок (WebGL2). Гнутся от пальца, ловят блик, в режиме реставрации оживают под пальцем.
const VS = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uT, uAsp, uCols, uRows, uLen, uW, uMode, uDolly;
uniform vec3 uP[8]; uniform vec2 uL; uniform sampler2D uMask;
out float vT; out float vA; out float vSh; out float vWorn; out float vR; out float vF;
float h(float n){return fract(sin(n*12.9898+78.233)*43758.5453);}
const int SEG=8;
void main(){
  float fid=float(gl_InstanceID);
  float cl=mod(fid,uCols), rw=floor(fid/uCols);
  float r1=h(fid*1.13), r2=h(fid*2.71), r3=h(fid*3.37), r4=h(fid*4.19), r5=h(fid*5.53), r6=h(fid*6.07);
  vec2 root=vec2(((cl+r1)/uCols*2.-1.)*uAsp*1.08, ((rw+r2)/uRows*2.-1.)*1.12+0.1);
  float s=1./(1.+uDolly*.35);
  float len=uLen*(0.65+0.7*r3);
  float a=-1.5708+0.30+0.22*sin(root.x*1.6+root.y*1.2)+(r4-.5)*0.28;
  float curl=(r5-.5)*0.7;
  float m=1.;
  if(uMode>0.5){
    vec2 uv=vec2(root.x/uAsp*0.5+0.5, root.y*0.5+0.5);
    m=smoothstep(0.2,0.8,texture(uMask,uv).r+(r6-.5)*0.35);
    a=mix(a+(r6-.5)*3.4,a,m); len*=mix(0.6,1.,m); curl=mix(curl*4.,curl,m);
  }
  a+=0.10*sin(uT*1.1+root.x*2.+root.y*1.4)+0.05*sin(uT*1.9-root.y*3.1+root.x);
  vec2 tip0=root+vec2(cos(a),sin(a))*len*0.6;
  vec2 push=vec2(0.);
  for(int i=0;i<8;i++){vec2 d=tip0-uP[i].xy; float f=uP[i].z*exp(-dot(d,d)/0.018); push+=d/(length(d)+0.02)*f;}
  int vid=gl_VertexID; float seg=float(vid/2); float side=float(vid%2)*2.-1.;
  float t=seg/float(SEG);
  vec2 p=root;
  for(int k=0;k<SEG;k++){ if(float(k)>=seg) break; float tk=(float(k)+.5)/float(SEG);
    vec2 dk=vec2(cos(a+curl*tk),sin(a+curl*tk))+push*tk*1.8; p+=normalize(dk)*len/float(SEG); }
  vec2 dir=normalize(vec2(cos(a+curl*t),sin(a+curl*t))+push*t*1.8);
  vec2 ndc=vec2(p.x/uAsp,p.y)*s;
  vec2 dpx=normalize(vec2(dir.x/uAsp*uRes.x,dir.y*uRes.y)); vec2 npx=vec2(-dpx.y,dpx.x);
  float w=uW*(1.0-0.65*t);
  ndc+=npx*side*w*2.0/uRes;
  vF=0.55+0.6*(0.5+0.5*sin(root.x*1.4+root.y*0.8+uT*0.25))*(0.75+0.25*sin(root.y*2.3-root.x*0.7-uT*0.18));
  vT=t; vA=side; vR=r3; vWorn=1.-m;
  vSh=pow(abs(dot(dir,normalize(uL))),9.);
  gl_Position=vec4(ndc,0.,1.);
}`;
const FS = `#version 300 es
precision highp float;
in float vT; in float vA; in float vSh; in float vWorn; in float vR; in float vF;
uniform vec3 uRoot, uTip, uSheen; out vec4 o;
void main(){
  float aa=1.-smoothstep(0.25,1.,abs(vA));
  vec3 c=mix(uRoot,uTip,pow(vT,0.75))*(0.7+0.6*vR);
  c*=mix(vF,1.,vWorn); c+=uSheen*vSh*pow(vT,1.2)*(1.-vWorn)*vF;
  if(vWorn>0.01){float l=dot(c,vec3(.3,.59,.11)); c=mix(c,vec3(l*0.85+0.05)*vec3(1.06,.95,.8),vWorn*0.9);}
  float al=aa*mix(0.5,1.,vT);
  o=vec4(c*al,al);
}`;

export const FURS = {
  brown:  { root: [0.06, 0.026, 0.014], tip: [0.58, 0.31, 0.17], sheen: [0.95, 0.70, 0.52] },
  black:  { root: [0.018, 0.015, 0.013], tip: [0.24, 0.20, 0.18], sheen: [0.75, 0.70, 0.68] },
  silver: { root: [0.10, 0.10, 0.12], tip: [0.55, 0.57, 0.62], sheen: [0.95, 0.97, 1.0] },
  sable:  { root: [0.06, 0.035, 0.02], tip: [0.50, 0.34, 0.20], sheen: [1.0, 0.85, 0.62] },
  white:  { root: [0.32, 0.30, 0.28], tip: [0.88, 0.86, 0.82], sheen: [1.0, 1.0, 1.0] },
};
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
let tilt = [0, 0];
export function setTilt(x, y) { tilt = [x, y]; }

export function createFur(canvas, opt = {}) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, premultipliedAlpha: false });
  if (!gl) return null;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  const U = {}; ['uRes','uT','uAsp','uCols','uRows','uLen','uW','uMode','uDolly','uP','uL','uMask','uRoot','uTip','uSheen'].forEach(n => U[n] = gl.getUniformLocation(pr, n));
  gl.bindVertexArray(gl.createVertexArray());
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  // маска реставрации
  const mc = document.createElement('canvas'); mc.width = mc.height = 128;
  const mx = mc.getContext('2d'); mx.fillStyle = '#000'; mx.fillRect(0, 0, 128, 128);
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  let maskDirty = true;
  const upMask = () => { gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mc); maskDirty = false; };
  gl.uniform1i(U.uMask, 0);
  function paint(u, v, r) {
    const g = mx.createRadialGradient(u * 128, v * 128, 0, u * 128, v * 128, r * 128);
    g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    mx.fillStyle = g; mx.beginPath(); mx.arc(u * 128, v * 128, r * 128, 0, 7); mx.fill(); maskDirty = true;
  }

  const f0 = FURS[opt.fur || 'brown'];
  const st = { c: [f0.root, f0.tip, f0.sheen], tc: [f0.root, f0.tip, f0.sheen], dolly: 0, running: false, t: 0, last: 0, w: 1, h: 1, dpr: 1, lx: .6, ly: .8 };
  const P = new Float32Array(24); let pi = 0;
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2.5);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (w !== canvas.width || h !== canvas.height) { canvas.width = w; canvas.height = h; }
    st.w = w; st.h = h; st.dpr = dpr;
  }
  const toA = (x, y) => { const r = canvas.getBoundingClientRect(), s = 1 + st.dolly * .35, asp = r.width / r.height;
    return [((x - r.left) / r.width * 2 - 1) * asp * s, (1 - (y - r.top) / r.height * 2) * s, (x - r.left) / r.width, (y - r.top) / r.height]; };
  function poke(x, y, k = 1) {
    const a = toA(x, y); pi = (pi + 1) % 8; P[pi * 3] = a[0]; P[pi * 3 + 1] = a[1]; P[pi * 3 + 2] = 0.09 * k;
    if (opt.mode === 1) { paint(a[2], a[3], 0.16); opt.onPaint && opt.onPaint(); }
  }
  let touched = 0, down = false;
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', e => { down = true; poke(e.clientX, e.clientY); touched = performance.now(); });
  addEventListener('pointerup', () => down = false); canvas.addEventListener('pointercancel', () => down = false);
  canvas.addEventListener('pointermove', e => { if (opt.mode === 1 && e.pointerType !== 'mouse' && !down) return; poke(e.clientX, e.clientY); touched = performance.now(); });

  let gS = -1;
  function ghost(now) {
    if (opt.ghost === false || now - touched < 5000) { gS = -1; return; }
    if (gS < 0 || now - gS > (opt.mode === 1 ? 999999 : 6000)) gS = now;
    const t = (now - gS) / 2200; if (t > 1) return;
    const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, r = canvas.getBoundingClientRect();
    poke(r.left + r.width * (0.08 + 0.84 * e), r.top + r.height * (opt.mode === 1 ? 0.5 + 0.12 * Math.sin(e * 6) : 0.42 + 0.06 * Math.sin(e * 3.4)), 0.8);
  }
  function frame(now) {
    if (!st.running) return;
    requestAnimationFrame(frame);
    const dt = st.last ? Math.min(0.05, (now - st.last) / 1000) : 0.016; st.last = now; st.t += dt;
    size(); ghost(now);
    for (let i = 0; i < 8; i++) P[i * 3 + 2] *= Math.pow(0.12, dt);
    if (maskDirty && opt.mode === 1) upMask();
    const k = 1 - Math.pow(0.03, dt); st.c = st.c.map((c, i) => lerp(c, st.tc[i], k));
    const tx = 0.7 * Math.cos(st.t * 0.3) + tilt[0] * 1.2, ty = 0.8 + 0.4 * Math.sin(st.t * 0.23) + tilt[1];
    st.lx += (tx - st.lx) * Math.min(1, dt * 3); st.ly += (ty - st.ly) * Math.min(1, dt * 3);
    const asp = st.w / st.h, cssH = st.h / st.dpr;
    const rows = Math.round(Math.min(170, cssH / 5.2)), cols = Math.round(Math.min(360, rows * asp * 0.55));
    gl.viewport(0, 0, st.w, st.h);
    gl.clearColor(st.c[0][0] * 1.4, st.c[0][1] * 1.4, st.c[0][2] * 1.4, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(U.uRes, st.w, st.h); gl.uniform1f(U.uT, st.t); gl.uniform1f(U.uAsp, asp);
    gl.uniform1f(U.uCols, cols); gl.uniform1f(U.uRows, rows); gl.uniform1f(U.uLen, opt.len || 0.16);
    gl.uniform1f(U.uW, 0.9 * st.dpr); gl.uniform1f(U.uMode, opt.mode || 0); gl.uniform1f(U.uDolly, st.dolly);
    gl.uniform3fv(U.uP, P); gl.uniform2f(U.uL, st.lx, st.ly);
    gl.uniform3fv(U.uRoot, st.c[0]); gl.uniform3fv(U.uTip, st.c[1]); gl.uniform3fv(U.uSheen, st.c[2]);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 18, cols * rows);
  }
  return {
    start() { if (!st.running) { st.running = true; st.last = 0; requestAnimationFrame(frame); } },
    stop() { st.running = false; },
    setFur(key, instant) { const f = FURS[key]; if (!f) return; st.tc = [f.root, f.tip, f.sheen]; if (instant) st.c = st.tc; },
    setDolly(v) { st.dolly = v; },
    restored() { const d = mx.getImageData(0, 0, 128, 128).data; let s = 0; for (let i = 0; i < d.length; i += 16) s += Math.min(1, d[i] / 200); return s / (d.length / 16); },
    reset() { mx.fillStyle = '#000'; mx.fillRect(0, 0, 128, 128); maskDirty = true; },
  };
}
