// Живой мех v2: гладкий блестящий ворс одним шейдером. Палец оставляет след, наклон телефона двигает блик.
const VS = `attribute vec2 aP; varying vec2 vUv; void main(){ vUv=aP*0.5+0.5; gl_Position=vec4(aP,0.,1.); }`;
const FS = `precision highp float;
varying vec2 vUv;
uniform vec2 uRes; uniform float uT, uMode, uSplit, uDolly;
uniform vec3 uBase, uSheen; uniform vec2 uLight; uniform sampler2D uComb;
float h21(vec2 p){p=fract(p*vec2(233.34,851.73));p+=dot(p,p+23.45);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float H(vec2 p){float t=uT;
  return 0.50*sin(p.x*2.0+sin(p.y*1.2+t*.22)*1.3+t*.16)
        +0.32*sin(p.y*1.6-p.x*0.8-t*.13)
        +0.15*sin((p.x+p.y)*3.1+t*.27)
        +0.10*vn(p*1.4+t*.05);}
void main(){
  float s=1.0/(1.0+uDolly*0.45);
  vec2 p=(gl_FragCoord.xy-0.5*uRes)/uRes.y*2.0*s;
  float e=0.004, h=H(p);
  vec2 g=vec2(H(p+vec2(e,0.))-h,H(p+vec2(0.,e))-h)/e;
  vec3 N=normalize(vec3(-g*0.38,1.0));
  vec2 cm=(texture2D(uComb,vUv).xy-0.5)*2.0;
  float a=-1.5708+0.28*sin(p.x*1.3+p.y*0.9)+0.35*(vn(p*1.7)-0.5);
  vec2 dir=vec2(cos(a),sin(a));
  bool worn=uMode>0.5&&gl_FragCoord.x<uSplit*uRes.x;
    dir=normalize(dir+cm*2.4);
  float ruff=clamp(length(cm)*1.5,0.,1.);
  vec2 per=vec2(-dir.y,dir.x);
  float al=dot(p,dir), ac=dot(p,per);
  float k=uRes.y/6.5;
  float f1=vn(vec2(al*30.,ac*k)), f2=vn(vec2(al*16.,ac*k*0.47)+7.3), f3=vn(vec2(al*6.,ac*k*0.15)+1.7);
  float fib=f1*0.5+f2*0.3+f3*0.2;
  if(worn) fib=0.45*vn(p*uRes.y/22.)+0.35*vn(p*uRes.y/60.+4.)+0.2*vn(p*5.);
  vec3 T=normalize(vec3(dir,0.)*0.92+N*0.38);
  vec3 L=normalize(vec3(uLight,0.8)), V=vec3(0.,0.,1.), Hv=normalize(L+V);
  float th=dot(T,Hv), sTH=sqrt(max(0.,1.-th*th));
  float spec=pow(sTH,110.)*1.15+pow(sTH,16.)*0.22;
  float tl=dot(T,L), dif=sqrt(max(0.,1.-tl*tl));
  float lam=clamp(dot(N,L)*0.8+0.35,0.05,1.2);
  float sm=worn?0.08:1.0;
  vec3 col=uBase*(0.30+0.95*lam)*(0.55+0.45*dif)*(0.62+0.7*fib);
  col+=uSheen*spec*(0.25+1.0*fib*fib)*lam*(1.0-0.55*ruff)*sm;
  col*=1.0-0.42*ruff*(1.0-fib*0.6);
  if(worn){
    col=(uBase*1.7+vec3(0.07,0.06,0.05))*(0.35+0.9*fib)*(0.45+0.65*lam);
    float pt=vn(p*2.2+9.);
    if(pt<0.33) col=mix(col,uBase*0.25+vec3(0.07,0.05,0.035),0.75*smoothstep(0.33,0.22,pt));
    float l=dot(col,vec3(.3,.59,.11)); col=mix(col,vec3(l*1.25+0.05)*vec3(1.08,.95,.78),.75);
  }
  vec2 q=vUv-0.5; col*=1.0-0.6*dot(q,q)*1.5;
  gl_FragColor=vec4(col,1.);
}`;

export const FURS = {
  brown:  { base: [0.13, 0.066, 0.038], sheen: [0.70, 0.47, 0.34] },
  black:  { base: [0.05, 0.04, 0.035], sheen: [0.62, 0.55, 0.52] },
  silver: { base: [0.27, 0.28, 0.31], sheen: [0.80, 0.82, 0.88] },
  sable:  { base: [0.22, 0.14, 0.08], sheen: [0.90, 0.72, 0.50] },
  white:  { base: [0.62, 0.60, 0.56], sheen: [0.75, 0.75, 0.73] },
};
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
let tilt = [0, 0];
export function setTilt(x, y) { tilt = [x, y]; }

export function createFur(canvas, opt = {}) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const mobile = Math.min(innerWidth, innerHeight) < 700;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  const U = {}; ['uRes','uT','uMode','uSplit','uDolly','uBase','uSheen','uLight','uComb'].forEach(n => U[n] = gl.getUniformLocation(pr, n));
  const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'aP'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const CN = 64, comb = new Float32Array(CN * CN * 2), px = new Uint8Array(CN * CN * 4);
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const upload = () => {
    for (let i = 0, j = 0; i < comb.length; i += 2, j += 4) {
      px[j] = Math.max(0, Math.min(255, (comb[i] * 0.5 + 0.5) * 255)); px[j + 1] = Math.max(0, Math.min(255, (comb[i + 1] * 0.5 + 0.5) * 255)); px[j + 2] = 0; px[j + 3] = 255;
    }
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, CN, CN, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
  };
  upload(); gl.uniform1i(U.uComb, 0);

  const st = { base: FURS.brown.base, sheen: FURS.brown.sheen, tb: FURS.brown.base, ts: FURS.brown.sheen, split: 0.5, dolly: 0, running: false, t: 0, last: 0, w: 1, h: 1, lx: 0, ly: 0 };
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (w !== canvas.width || h !== canvas.height) { canvas.width = w; canvas.height = h; }
    st.w = w; st.h = h;
  }
  function stroke(a, b) {
    const r = canvas.getBoundingClientRect(), asp = r.width / r.height;
    let dx = (b[0] - a[0]) * asp, dy = b[1] - a[1]; const L = Math.hypot(dx, dy); if (L < 1e-5) return;
    const steps = Math.max(1, Math.ceil(L / 0.012)), rad = mobile ? 0.11 : 0.08;
    const g = Math.min(L, 0.06) / L * 5.5;
    for (let q = 0; q <= steps; q++) {
      const cx = a[0] + (b[0] - a[0]) * q / steps, cy = a[1] + (b[1] - a[1]) * q / steps;
      const ci = cx * (CN - 1), cj = cy * (CN - 1), ri = rad / asp * CN, rj = rad * CN;
      for (let j = Math.max(0, Math.floor(cj - rj)); j <= Math.min(CN - 1, Math.ceil(cj + rj)); j++)
        for (let i = Math.max(0, Math.floor(ci - ri)); i <= Math.min(CN - 1, Math.ceil(ci + ri)); i++) {
          const u = (i - ci) / ri, v = (j - cj) / rj, f = Math.exp(-(u * u + v * v) * 2.5); if (f < 0.03) continue;
          const o = (j * CN + i) * 2;
          comb[o] += dx * g * f / steps; comb[o + 1] += dy * g * f / steps;
          const m = Math.hypot(comb[o], comb[o + 1]); if (m > 0.5) { comb[o] *= 0.5 / m; comb[o + 1] *= 0.5 / m; }
        }
    }
  }
  const toUv = (x, y) => { const r = canvas.getBoundingClientRect(); return [(x - r.left) / r.width, 1 - (y - r.top) / r.height]; };
  let prev = null, touched = 0;
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointermove', e => { const p = toUv(e.clientX, e.clientY); if (prev) stroke(prev, p); prev = p; touched = performance.now(); });
  ['pointerleave', 'pointercancel'].forEach(n => canvas.addEventListener(n, () => prev = null));
  canvas.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') prev = null; });

  let gS = -1, gP = null;
  function ghost(now) {
    if (opt.ghost === false || now - touched < 5000) { gS = -1; return; }
    if (gS < 0 || now - gS > 6500) { gS = now; gP = null; }
    const t = (now - gS) / 2000; if (t > 1) { gP = null; return; }
    const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const p = [0.1 + 0.8 * e, 0.62 + 0.08 * Math.sin(e * 3.4)];
    if (gP) stroke(gP, p); gP = p;
  }
  function frame(now) {
    if (!st.running) return;
    requestAnimationFrame(frame);
    const dt = st.last ? Math.min(0.05, (now - st.last) / 1000) : 0.016; st.last = now; st.t += dt;
    size(); ghost(now);
    const dec = Math.pow(0.3, dt / 5); for (let q = 0; q < comb.length; q++) comb[q] *= dec;
    upload();
    const kk = 1 - Math.pow(0.03, dt);
    st.base = lerp(st.base, st.tb, kk); st.sheen = lerp(st.sheen, st.ts, kk);
    const tx = 0.55 * Math.cos(st.t * 0.23) + tilt[0], ty = 0.55 + 0.3 * Math.sin(st.t * 0.19) + tilt[1];
    st.lx += (tx - st.lx) * Math.min(1, dt * 3); st.ly += (ty - st.ly) * Math.min(1, dt * 3);
    gl.viewport(0, 0, st.w, st.h);
    gl.uniform2f(U.uRes, st.w, st.h); gl.uniform1f(U.uT, st.t); gl.uniform1f(U.uMode, opt.mode || 0);
    gl.uniform1f(U.uSplit, st.split); gl.uniform1f(U.uDolly, st.dolly);
    gl.uniform3fv(U.uBase, st.base); gl.uniform3fv(U.uSheen, st.sheen); gl.uniform2f(U.uLight, st.lx, st.ly);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  return {
    start() { if (!st.running) { st.running = true; st.last = 0; requestAnimationFrame(frame); } },
    stop() { st.running = false; },
    setFur(k, instant) { const f = FURS[k]; if (!f) return; st.tb = f.base; st.ts = f.sheen; if (instant) { st.base = f.base; st.sheen = f.sheen; } },
    setSplit(v) { st.split = Math.min(1, Math.max(0, v)); },
    setDolly(v) { st.dolly = v; },
  };
}
