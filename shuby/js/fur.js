// Живой мех: shell-texturing на WebGL2. Мех можно гладить пальцем.
const VS = `#version 300 es
precision highp float;
in vec2 aP;
uniform mat4 uVP;
uniform float uN, uLen, uT, uSplit, uMode;
uniform vec2 uHalf;
uniform sampler2D uComb;
out vec2 vP; out float vH; out vec3 vW; out vec3 vT; out vec3 vN;
float Hh(vec2 p){return 0.30*sin(p.x*2.0+0.9*sin(p.y*0.6+uT*0.15)+uT*0.2)*(0.7+0.3*sin(p.y*0.5-uT*0.1))+0.12*sin(p.y*1.3-p.x*0.7+uT*0.12);}
void main(){
  float h=(float(gl_InstanceID)+1.0)/uN;
  vec2 p=aP; float y=Hh(p); float e=0.03;
  vec3 n=normalize(vec3(-(Hh(p+vec2(e,0.))-y)/e,1.0,-(Hh(p+vec2(0.,e))-y)/e));
  vec2 c=texture(uComb,p/uHalf*0.5+0.5).xy;
  float w=sin(uT*1.1+p.x*1.3+p.y*0.7)*0.5+sin(uT*1.7-p.x*0.6+p.y*1.9)*0.5;
  vec3 lay=vec3(0.0,-0.1,0.6)+vec3(c.x,0.,c.y)*2.4+vec3(w*0.10,0.,w*0.05);
  vec3 base=vec3(p.x,y,p.y);
  if(uMode>0.5){
    vec4 cb=uVP*vec4(base,1.);
    if(cb.x/cb.w<uSplit*2.-1.){
      float a=2.6*sin(p.x*3.1+sin(p.y*2.3)*2.)+1.8*cos(p.y*3.7-p.x*1.2);
      lay=vec3(cos(a),-0.45,sin(a))*1.5;
    }
  }
  vec3 pos=base+n*uLen*h+lay*uLen*h*h;
  vT=normalize(n+lay*h*1.6);
  vP=p; vH=h; vW=pos; vN=n;
  gl_Position=uVP*vec4(pos,1.);
}`;

const FS = `#version 300 es
precision highp float;
in vec2 vP; in float vH; in vec3 vW; in vec3 vT; in vec3 vN;
uniform float uDen, uSplitPx, uMode, uN;
uniform vec3 uRoot, uTip, uCam, uL, uBg;
out vec4 o;
float hs(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){
  bool worn=uMode>0.5&&gl_FragCoord.x<uSplitPx;
  float h=vH, m=1.0;
  if(worn){float nz=vn(vP*2.2)*0.65+vn(vP*6.)*0.35; m=nz<0.38?0.16:0.32+0.45*nz;}
  vec2 g2=vP*uDen*2.2; vec2 i2=floor(g2); vec2 f2=fract(g2)-.5;
  float ru=hs(i2+3.7);
  float lenU=(0.38+0.14*ru)*m;
  bool keep=h<1.5/uN;
  if(h<lenU&&length(f2)<0.62*(1.-h/lenU)+0.06) keep=true;
  vec2 g=vP*uDen; vec2 id=floor(g); vec2 f=fract(g)-.5;
  float r=hs(id); vec2 off=(vec2(hs(id+17.3),hs(id+41.9))-.5)*.45;
  float len=(r>0.9?1.0:0.62+0.3*r)*m;
  if(h<len&&length(f-off)<0.44*(1.-h/len)) keep=true;
  if(!keep) discard;
  float ao=mix(0.10,1.0,pow(h/max(len,0.01),0.85));
  vec3 col=mix(uRoot,uTip,smoothstep(0.,1.,h))*(0.9+0.2*r);
  vec3 V=normalize(uCam-vW), L=normalize(uL), Hv=normalize(L+V), T=normalize(vT);
  float th=dot(T,Hv), tl=dot(T,L);
  float spec=pow(max(0.,1.-th*th),18.)*h*h;
  float dif=sqrt(max(0.,1.-tl*tl));
  float sp=worn?0.12:1.0;
  vec3 Nn=normalize(vN);
  float fold=0.06+1.25*pow(max(dot(Nn,L)*0.5+0.5,0.),2.2);
  float gloss=pow(max(dot(reflect(-L,Nn),V),0.),9.)*smoothstep(.3,1.,h);
  float rim=pow(1.-max(dot(Nn,V),0.),3.)*h;
  col=col*ao*(0.45+0.7*dif)*fold*1.5+(uTip*1.4+vec3(0.25))*(spec*0.7*fold+gloss*1.3+rim*0.3)*sp*ao;
  if(worn){float l=dot(col,vec3(.3,.59,.11)); col=mix(col,vec3(l*1.9+0.025)*vec3(1.1,.96,.78),.7);}
  float d=length(uCam-vW);
  col=mix(col,uBg,smoothstep(5.5,12.,d));
  o=vec4(col,1.);
}`;

const M = {
  persp(f, a, n, fa) { const t = 1 / Math.tan(f / 2), r = 1 / (n - fa); return [t / a,0,0,0, 0,t,0,0, 0,0,(n + fa) * r,-1, 0,0,2 * n * fa * r,0]; },
  look(e, c, u) {
    let z = [e[0]-c[0], e[1]-c[1], e[2]-c[2]]; let l = Math.hypot(...z); z = z.map(v => v / l);
    let x = [u[1]*z[2]-u[2]*z[1], u[2]*z[0]-u[0]*z[2], u[0]*z[1]-u[1]*z[0]]; l = Math.hypot(...x); x = x.map(v => v / l);
    const y = [z[1]*x[2]-z[2]*x[1], z[2]*x[0]-z[0]*x[2], z[0]*x[1]-z[1]*x[0]];
    return [x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]), -(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]), -(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]), 1];
  },
  mul(a, b) { const o = new Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k*4+j] * b[i*4+k]; o[i*4+j] = s; } return o; },
  inv(m) {
    const [a00,a01,a02,a03,a10,a11,a12,a13,a20,a21,a22,a23,a30,a31,a32,a33] = m;
    const b00=a00*a11-a01*a10,b01=a00*a12-a02*a10,b02=a00*a13-a03*a10,b03=a01*a12-a02*a11,b04=a01*a13-a03*a11,b05=a02*a13-a03*a12,
      b06=a20*a31-a21*a30,b07=a20*a32-a22*a30,b08=a20*a33-a23*a30,b09=a21*a32-a22*a31,b10=a21*a33-a23*a31,b11=a22*a33-a23*a32;
    const d = 1 / (b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06);
    return [(a11*b11-a12*b10+a13*b09)*d,(a02*b10-a01*b11-a03*b09)*d,(a31*b05-a32*b04+a33*b03)*d,(a22*b04-a21*b05-a23*b03)*d,
      (a12*b08-a10*b11-a13*b07)*d,(a00*b11-a02*b08+a03*b07)*d,(a32*b02-a30*b05-a33*b01)*d,(a20*b05-a22*b02+a23*b01)*d,
      (a10*b10-a11*b08+a13*b06)*d,(a01*b08-a00*b10-a03*b06)*d,(a30*b04-a31*b02+a33*b00)*d,(a21*b02-a20*b04-a23*b00)*d,
      (a11*b07-a10*b09-a12*b06)*d,(a00*b09-a01*b07+a02*b06)*d,(a31*b01-a30*b03-a32*b00)*d,(a20*b03-a21*b01+a22*b00)*d];
  },
  tx(m, v) { const o = [0,0,0,0]; for (let i = 0; i < 4; i++) o[i] = m[i]*v[0] + m[4+i]*v[1] + m[8+i]*v[2] + m[12+i]*v[3]; return o; }
};

export const FURS = {
  black:  { root: [0.03,0.024,0.02], tip: [0.34,0.27,0.22] },
  brown:  { root: [0.05,0.022,0.010], tip: [0.50,0.28,0.15] },
  silver: { root: [0.13,0.135,0.16], tip: [0.72,0.74,0.80] },
  white:  { root: [0.42,0.40,0.37], tip: [0.97,0.94,0.89] },
  sable:  { root: [0.08,0.05,0.03], tip: [0.62,0.47,0.30] },
};

const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

export function createFur(canvas, opt = {}) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const mobile = Math.min(innerWidth, innerHeight) < 700;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  const U = {}; ['uVP','uN','uLen','uT','uSplit','uMode','uHalf','uComb','uDen','uSplitPx','uRoot','uTip','uCam','uL','uBg'].forEach(n => U[n] = gl.getUniformLocation(pr, n));

  const HX = 7, HZ = 9, R = mobile ? 110 : 150;
  const pos = new Float32Array((R + 1) * (R + 1) * 2); let k = 0;
  for (let j = 0; j <= R; j++) for (let i = 0; i <= R; i++) { pos[k++] = (i / R * 2 - 1) * HX; pos[k++] = (j / R * 2 - 1) * HZ; }
  const idx = new Uint32Array(R * R * 6); k = 0;
  for (let j = 0; j < R; j++) for (let i = 0; i < R; i++) { const a = j * (R + 1) + i, b = a + 1, c = a + R + 1, d = c + 1; idx.set([a, c, b, b, c, d], k); k += 6; }
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'aP'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);

  // поле «расчёсывания»
  const CN = 64, comb = new Float32Array(CN * CN * 2);
  const tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, CN, CN, 0, gl.RG, gl.FLOAT, comb);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(U.uComb, 0);

  const N = mobile ? 30 : 40;
  const st = { root: FURS.black.root, tip: FURS.black.tip, troot: FURS.black.root, ttip: FURS.black.tip,
    mode: opt.mode || 0, split: 0.5, dolly: 0, running: false, t: 0, last: 0, vp: null, cam: null, w: 1, h: 1, dirty: true };
  const BG = opt.bg || [0.047, 0.035, 0.027];

  function size() {
    const dpr = Math.min(devicePixelRatio || 1, mobile ? 1.6 : 1.5);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (w !== canvas.width || h !== canvas.height) { canvas.width = w; canvas.height = h; }
    st.w = w; st.h = h;
  }
  function camera() {
    const a = st.w / st.h, d = st.dolly;
    const portrait = a < 1;
    const eye = portrait ? [0, 1.75 - d * 0.5, 4.2 - d * 1.1] : [0, 2.1 - d * 0.6, 5.6 - d * 1.3];
    const tgt = [0, 0, portrait ? 0.9 : 0.4];
    const fov = (portrait ? 52 : 38) * Math.PI / 180;
    st.cam = eye; st.vp = M.mul(M.persp(fov, a, 0.1, 40), M.look(eye, tgt, [0, 1, 0]));
    // плотность ворса под реальную ширину экрана
    const dist = Math.hypot(eye[1], eye[2] - tgt[2]);
    const visW = 2 * dist * Math.tan(fov / 2) * a;
    return Math.min(150, Math.max(26, st.w / visW / 2.5));
  }
  function toPlane(cx, cy) {
    const r = canvas.getBoundingClientRect();
    const x = (cx - r.left) / r.width * 2 - 1, y = 1 - (cy - r.top) / r.height * 2;
    const iv = M.inv(st.vp), a = M.tx(iv, [x, y, -1, 1]), b = M.tx(iv, [x, y, 1, 1]);
    const p0 = a.slice(0, 3).map(v => v / a[3]), p1 = b.slice(0, 3).map(v => v / b[3]);
    const dy = p1[1] - p0[1]; if (Math.abs(dy) < 1e-5) return null;
    const t = -p0[1] / dy; if (t < 0) return null;
    return [p0[0] + (p1[0] - p0[0]) * t, p0[2] + (p1[2] - p0[2]) * t];
  }
  function stroke(a, b) {
    if (!a || !b) return;
    let dx = b[0] - a[0], dz = b[1] - a[1]; const L = Math.hypot(dx, dz); if (L < 1e-4) return;
    const steps = Math.ceil(L / 0.08), rad = 0.75, s = Math.min(L, 0.5) / L;
    dx *= s; dz *= s;
    for (let q = 0; q <= steps; q++) {
      const px = a[0] + (b[0] - a[0]) * q / steps, pz = a[1] + (b[1] - a[1]) * q / steps;
      const ci = (px / HX * 0.5 + 0.5) * (CN - 1), cj = (pz / HZ * 0.5 + 0.5) * (CN - 1);
      const ri = rad / (2 * HX) * CN, rj = rad / (2 * HZ) * CN;
      for (let j = Math.max(0, Math.floor(cj - rj)); j <= Math.min(CN - 1, Math.ceil(cj + rj)); j++)
        for (let i = Math.max(0, Math.floor(ci - ri)); i <= Math.min(CN - 1, Math.ceil(ci + ri)); i++) {
          const u = (i - ci) / ri, v = (j - cj) / rj, f = Math.exp(-(u * u + v * v) * 2.2);
          if (f < 0.02) continue;
          const o = (j * CN + i) * 2;
          comb[o] += dx * f * 0.9 / steps * 3; comb[o + 1] += dz * f * 0.9 / steps * 3;
          const m = Math.hypot(comb[o], comb[o + 1]); if (m > 0.55) { comb[o] *= 0.55 / m; comb[o + 1] *= 0.55 / m; }
        }
    }
    st.dirty = true;
  }

  // касания: горизонтальные движения пальцем гладят мех, вертикальные листают страницу
  let prev = null, touched = 0;
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointermove', e => { const p = toPlane(e.clientX, e.clientY); if (prev && p) stroke(prev, p); prev = p; touched = performance.now(); });
  canvas.addEventListener('pointerleave', () => prev = null);
  canvas.addEventListener('pointercancel', () => prev = null);
  canvas.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') prev = null; });

  // «невидимая рука» гладит мех, пока человек сам не трогает
  let ghostStart = -1, ghostPrev = null;
  function ghost(now) {
    if (opt.ghost === false) return;
    if (now - touched < 6000) { ghostStart = -1; return; }
    if (ghostStart < 0 || now - ghostStart > 7000) { ghostStart = now; ghostPrev = null; }
    const t = (now - ghostStart) / 2200; if (t > 1) { ghostPrev = null; return; }
    const r = canvas.getBoundingClientRect();
    const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const x = r.left + r.width * (0.08 + 0.84 * e), y = r.top + r.height * (0.56 + 0.07 * Math.sin(e * 3.3));
    const p = toPlane(x, y); if (ghostPrev && p) stroke(ghostPrev, p); ghostPrev = p;
  }

  let den = 60;
  function frame(now) {
    if (!st.running) return;
    requestAnimationFrame(frame);
    const dt = st.last ? Math.min(0.05, (now - st.last) / 1000) : 0.016; st.last = now; st.t += dt;
    size(); den = camera();
    ghost(now);
    const dec = Math.pow(0.35, dt / 4);
    for (let q = 0; q < comb.length; q++) comb[q] *= dec;
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, CN, CN, gl.RG, gl.FLOAT, comb);
    const kk = 1 - Math.pow(0.02, dt);
    st.root = lerp(st.root, st.troot, kk); st.tip = lerp(st.tip, st.ttip, kk);
    gl.viewport(0, 0, st.w, st.h);
    gl.clearColor(BG[0], BG[1], BG[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.useProgram(pr); gl.bindVertexArray(vao);
    gl.uniformMatrix4fv(U.uVP, false, st.vp);
    gl.uniform1f(U.uN, N); gl.uniform1f(U.uLen, opt.len || 0.2); gl.uniform1f(U.uT, st.t);
    gl.uniform1f(U.uSplit, st.split); gl.uniform1f(U.uMode, st.mode); gl.uniform1f(U.uSplitPx, st.split * st.w);
    gl.uniform2f(U.uHalf, HX, HZ); gl.uniform1f(U.uDen, den);
    gl.uniform3fv(U.uRoot, st.root); gl.uniform3fv(U.uTip, st.tip); gl.uniform3fv(U.uCam, st.cam);
    gl.uniform3fv(U.uL, opt.light || [-0.85, 0.5, -0.15]); gl.uniform3fv(U.uBg, BG);
    gl.drawElementsInstanced(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0, N);
  }
  return {
    start() { if (!st.running) { st.running = true; st.last = 0; requestAnimationFrame(frame); } },
    stop() { st.running = false; },
    setFur(key, instant) { const f = FURS[key]; if (!f) return; st.troot = f.root; st.ttip = f.tip; if (instant) { st.root = f.root; st.tip = f.tip; } },
    setSplit(v) { st.split = Math.min(1, Math.max(0, v)); },
    setDolly(v) { st.dolly = v; },
  };
}
