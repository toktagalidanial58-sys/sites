/* МАЭСТРО — «живая картинка» первого экрана.
   Реалистичный кадр + WebGL-эффекты поверх него:
   1 — витрина: блики-звёзды на бриллианте, стекле и металле, пыль в луче прожектора;
   2 — лазер: мерцающая сварочная точка, живой луч, искры летят и падают;
   3 — шкатулка: свет из шкатулки дышит, золотая пыль кружится и поднимается вверх.
   Медленный наезд камеры, параллакс от пальца/мыши, плёночное зерно. */

const V = +(document.documentElement.dataset.variant || 2);
const CFG = {
  1: { img: 'img/v1.webp', focus: [.5, .5],
       glints: [[258, 662, 1.3], [497, 300, .9], [560, 462, .8], [905, 556, .9], [712, 515, .7], [880, 760, .7], [540, 878, .6], [206, 796, .6], [655, 915, .8]],
       cone: [560, 0, 560, 640] },
  2: { img: 'img/v2.webp', focus: [.62, .55], weld: [640, 818], nozzle: [803, 488] },
  3: { img: 'img/v3.webp', focus: [.5, .5], swirl: [500, 900], glow: [470, 935],
       glints: [[323, 236, 1.3], [520, 560, .9], [935, 475, .8], [960, 640, .7], [665, 800, .8], [700, 175, .7], [860, 285, .6]] },
}[V];

const canvas = document.getElementById('gl');
const hero = document.getElementById('hero');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = () => innerWidth < 860;
const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false });
if (!gl) { document.documentElement.classList.add('no-gl'); throw new Error('no webgl'); }

const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
const prog = (vs, fs) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); return p; };

/* ---------- кадр ---------- */
const P1 = prog(`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`, `precision highp float;
uniform sampler2D uT; uniform vec2 uRes,uO,uISz; uniform float uS,uTime,uMob,uScroll,uIntro;
uniform vec4 uFrame; uniform vec3 uGlow; uniform float uGlowI; uniform vec4 uBeam; uniform float uBeamI;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);           // экранные px, верх-лево
  vec2 uv=(p-uO)/uS/uISz;
  vec3 c=texture2D(uT,clamp(uv,0.,1.)).rgb;
  vec3 bg=vec3(.027,.02,.015);
  float l=dot(c,vec3(.299,.587,.114));
  // блик света скользит по металлу
  float sw=fract(uTime/8.)*2.6-.8;
  float band=exp(-pow((uv.x*.8+uv.y*.6-sw)*6.,2.));
  c+=vec3(1.,.8,.45)*band*smoothstep(.45,.95,l)*.35;
  // свечение (сварка / свет из шкатулки)
  float d=length(p-uGlow.xy)/uGlow.z;
  c+=vec3(1.,.72,.35)*uGlowI*(exp(-d*d*3.)*.9+exp(-d*1.6)*.35);
  c+=vec3(1.,.95,.85)*uGlowI*exp(-d*d*40.)*1.2;
  // живой лазерный луч
  if(uBeamI>0.){vec2 A=uBeam.xy,B=uBeam.zw,pa=p-A,ba=B-A;float t=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);
    float bd=length(pa-ba*t);float fl=.75+.25*sin(uTime*40.+t*30.)*sin(uTime*23.);
    c+=vec3(1.,.6,.3)*uBeamI*fl*(exp(-bd*bd/(uS*uS*6.))*.9+exp(-bd/(uS*14.))*.18);}
  // растушёвка кадра + виньетка
  vec2 fp=(p-uFrame.xy)/uFrame.zw;
  float m=uMob>.5?smoothstep(1.02,.6,fp.y):smoothstep(0.,.38,fp.x);
  m*=step(0.,fp.x)*step(fp.y,1.);
  vec2 q=(clamp(fp,0.,1.)-vec2(.5,.45))*vec2(1.,1.1);m*=1.-dot(q,q)*.55;
  c=mix(bg,c,clamp(m,0.,1.));
  c*=(1.-uScroll*.65)*uIntro;
  c+=(h(p+fract(uTime)*91.)-.5)*.04;
  gl_FragColor=vec4(c,1.);
}`);
/* ---------- частицы ---------- */
const P2 = prog(`attribute vec4 a;uniform vec2 uRes;varying float vA;varying float vK;
void main(){vec2 c=a.xy/uRes*2.-1.;c.y=-c.y;gl_Position=vec4(c,0.,1.);gl_PointSize=a.z;vA=fract(a.w);vK=floor(a.w);}`,
`precision mediump float;varying float vA;varying float vK;
void main(){vec2 d=gl_PointCoord-.5;float r=length(d);
  float g;
  if(vK>.5){float st=max(0.,1.-abs(d.x)*14.)*max(0.,1.-abs(d.y)*1.9)+max(0.,1.-abs(d.y)*14.)*max(0.,1.-abs(d.x)*1.9);g=st*.9+exp(-r*r*60.);}
  else g=exp(-r*r*18.);
  vec3 col=vK>1.5?vec3(1.,.62,.25):vec3(1.,.88,.62);
  gl_FragColor=vec4(col*g*vA,1.);}`);

const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
const pbuf = gl.createBuffer();
const U1 = {}, U2 = {};
['uT', 'uRes', 'uO', 'uISz', 'uS', 'uTime', 'uMob', 'uScroll', 'uIntro', 'uFrame', 'uGlow', 'uGlowI', 'uBeam', 'uBeamI'].forEach(n => U1[n] = gl.getUniformLocation(P1, n));
U2.uRes = gl.getUniformLocation(P2, 'uRes');
const a1 = gl.getAttribLocation(P1, 'a'), a2 = gl.getAttribLocation(P2, 'a');

let tex, IW = 1, IH = 1;
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, mobile() ? 2 : 1.75);
  canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr);
  gl.viewport(0, 0, canvas.width, canvas.height);
}
addEventListener('resize', resize); resize();

/* ---------- частицы на CPU ---------- */
const MAX = 260, parts = [], arr = new Float32Array(MAX * 4);
const rnd = (a, b) => a + Math.random() * (b - a);
function spawnSpark() { const a = rnd(-Math.PI * .95, -Math.PI * .05) + (Math.random() < .3 ? Math.PI * .6 : 0), sp = rnd(90, 420); parts.push({ k: 2, x: CFG.weld[0], y: CFG.weld[1], vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: rnd(.35, 1.1), size: rnd(2.5, 6) }); }
function spawnDust() {
  if (V === 1) { const y = rnd(0, 650), w = 40 + y * .55; parts.push({ k: 0, x: CFG.cone[0] + rnd(-w, w), y, vx: rnd(-6, 6), vy: rnd(-14, -4), life: 0, max: rnd(3, 7), size: rnd(2, 5) }); }
  if (V === 2) parts.push({ k: 0, x: rnd(0, 1122), y: rnd(0, 1402), vx: rnd(-5, 5), vy: rnd(-12, -3), life: 0, max: rnd(3, 6), size: rnd(1.5, 3.5) });
  if (V === 3) { const a = rnd(0, Math.PI * 2); parts.push({ k: 0, sw: true, a, r: rnd(30, 120), x: CFG.swirl[0], y: CFG.swirl[1], vy: rnd(-90, -45), life: 0, max: rnd(4, 7.5), size: rnd(2, 5.5), y0: CFG.swirl[1] }); }
}

/* ---------- раскладка (cover в рамке) ---------- */
let L = {};
function layout(zoom, px, py) {
  const W = innerWidth, H = innerHeight, mob = mobile();
  const fr = mob ? [0, 0, W, H * .64] : [W * .36, 0, W * .64, H];
  const s = Math.max(fr[2] / IW, fr[3] / IH) * zoom;
  const ox = fr[0] + (fr[2] - IW * s) * CFG.focus[0] + px, oy = fr[1] + (fr[3] - IH * s) * CFG.focus[1] + py;
  L = { fr, s, ox, oy, mob };
}
const toScr = (x, y) => [L.ox + x * L.s, L.oy + y * L.s];

let mx = 0, my = 0, tx = 0, ty = 0, scrollT = 0, scrollS = 0, running = true, parked = false, t0 = 0, last = 0, acc = 0;
addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
addEventListener('deviceorientation', e => { if (e.gamma == null) return; tx = Math.max(-.5, Math.min(.5, e.gamma / 45)); ty = Math.max(-.5, Math.min(.5, (e.beta - 45) / 60)); }, { passive: true });
addEventListener('scroll', () => { scrollT = Math.max(0, Math.min(1, scrollY / (hero.offsetHeight * .95))); }, { passive: true });

function frame(now) {
  const t = reduce ? 4 : Math.max(0, (now - t0) / 1000);
  const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now;
  scrollS += (scrollT - scrollS) * .12; mx += (tx - mx) * .05; my += (ty - my) * .05;
  const zoom = 1.03 + (reduce ? 0 : .05 * (1 - Math.cos(t * .12)) / 2) + scrollS * .12;
  layout(zoom, -mx * 18, -my * 12);
  const dpr = canvas.width / innerWidth;

  // частицы
  if (!reduce) {
    acc += dt;
    const rate = V === 2 ? 70 : V === 3 ? 26 : 16;
    while (acc > 1 / rate) { acc -= 1 / rate; if (parts.length < MAX) { spawnDust(); if (V === 2 && Math.random() < .85 && parts.length < MAX) spawnSpark(); } }
  }
  let n = 0;
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.life += dt;
    if (p.life > p.max) { parts.splice(i, 1); continue; }
    if (p.k === 2) { p.vy += 520 * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
    else if (p.sw) { p.a += dt * 1.3; p.r += dt * 22; p.y += p.vy * dt; p.x = CFG.swirl[0] + Math.cos(p.a) * p.r * 1.5; }
    else { p.x += p.vx * dt; p.y += p.vy * dt; }
    const f = p.life / p.max, al = p.k === 2 ? (1 - f) : Math.sin(f * Math.PI) * .75;
    const [sx, sy] = toScr(p.x, p.y);
    arr[n * 4] = sx * dpr; arr[n * 4 + 1] = sy * dpr; arr[n * 4 + 2] = p.size * dpr * (L.s * 1.6 + .3); arr[n * 4 + 3] = p.k + Math.min(.999, al); n++;
  }
  // блики-звёзды
  (CFG.glints || []).forEach(([x, y, sz], i) => {
    if (n >= MAX) return;
    const ph = (t * .55 + i * .37) % 1, al = Math.pow(Math.max(0, Math.sin(ph * Math.PI)), 6);
    if (al < .01) return;
    const [sx, sy] = toScr(x, y);
    arr[n * 4] = sx * dpr; arr[n * 4 + 1] = sy * dpr; arr[n * 4 + 2] = 70 * sz * dpr * L.s * 1.4; arr[n * 4 + 3] = 1 + Math.min(.999, al); n++;
  });

  // кадр
  gl.disable(gl.BLEND); gl.useProgram(P1);
  gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(a1); gl.vertexAttribPointer(a1, 2, gl.FLOAT, false, 0, 0);
  gl.uniform2f(U1.uRes, canvas.width, canvas.height);
  gl.uniform2f(U1.uO, L.ox * dpr, L.oy * dpr); gl.uniform1f(U1.uS, L.s * dpr); gl.uniform2f(U1.uISz, IW, IH);
  gl.uniform4f(U1.uFrame, L.fr[0] * dpr, L.fr[1] * dpr, L.fr[2] * dpr, L.fr[3] * dpr);
  gl.uniform1f(U1.uTime, t); gl.uniform1f(U1.uMob, L.mob ? 1 : 0); gl.uniform1f(U1.uScroll, scrollS);
  gl.uniform1f(U1.uIntro, reduce ? 1 : Math.min(1, t / 1.6));
  if (V === 2) {
    const [gx, gy] = toScr(...CFG.weld), [bx, by] = toScr(...CFG.nozzle);
    const fl = .75 + .25 * Math.sin(t * 31) * Math.sin(t * 17) + (Math.random() - .5) * .25;
    gl.uniform3f(U1.uGlow, gx * dpr, gy * dpr, 90 * L.s * dpr); gl.uniform1f(U1.uGlowI, fl);
    gl.uniform4f(U1.uBeam, bx * dpr, by * dpr, gx * dpr, gy * dpr); gl.uniform1f(U1.uBeamI, .55);
  } else if (V === 3) {
    const [gx, gy] = toScr(...CFG.glow);
    gl.uniform3f(U1.uGlow, gx * dpr, gy * dpr, 230 * L.s * dpr); gl.uniform1f(U1.uGlowI, .28 + .14 * Math.sin(t * 1.6) + .05 * Math.sin(t * 5.3)); gl.uniform1f(U1.uBeamI, 0);
  } else {
    const [gx, gy] = toScr(560, 120);
    gl.uniform3f(U1.uGlow, gx * dpr, gy * dpr, 380 * L.s * dpr); gl.uniform1f(U1.uGlowI, .08 + .04 * Math.sin(t * .9)); gl.uniform1f(U1.uBeamI, 0);
  }
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(U1.uT, 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);

  if (n) {
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(P2);
    gl.uniform2f(U2.uRes, canvas.width, canvas.height);
    gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.bufferData(gl.ARRAY_BUFFER, arr.subarray(0, n * 4), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(a2); gl.vertexAttribPointer(a2, 4, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.POINTS, 0, n);
  }

  if (reduce) return;
  if (running && scrollY < hero.offsetHeight * 1.5) requestAnimationFrame(frame); else parked = true;
}
const wake = () => { if (parked && running && scrollY < hero.offsetHeight * 1.5) { parked = false; last = performance.now(); requestAnimationFrame(frame); } };
addEventListener('scroll', wake, { passive: true });
document.addEventListener('visibilitychange', () => { running = !document.hidden; wake(); });
if (reduce) addEventListener('resize', () => requestAnimationFrame(frame));

const img = new Image();
img.onload = () => {
  IW = img.naturalWidth; IH = img.naturalHeight;
  tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.LINEAR));
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE));
  if (V === 2) for (let i = 0; i < 40; i++) { spawnSpark(); parts[parts.length - 1].life = Math.random() * .5; }
  t0 = last = performance.now(); requestAnimationFrame(frame);
};
img.onerror = () => document.documentElement.classList.add('no-gl');
img.src = CFG.img;
