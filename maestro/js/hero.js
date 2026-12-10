/* МАЭСТРО — кинематографичный первый экран.
   Настоящие фото мастера и шахмат «Сказочный Замок»: медленный наезд камеры,
   смена кадров через «плавящееся золото», блик света по металлу,
   золотая пыль в воздухе и плёночное зерно. Чистый WebGL, без библиотек. */

const SLIDES = [
  { src: 'img/master-hod.webp',     f: [.5, .28], cap: 'Мастер и его замок' },
  { src: 'img/zamok-3-4.webp',      f: [.5, .55], cap: '«Сказочный Замок» — орех и серебро 925' },
  { src: 'img/figury-zoloto.webp',  f: [.5, .5],  cap: 'Серебро и позолота' },
  { src: 'img/ruki-klyuch.webp',    f: [.45, .6], cap: 'Ворота открываются ключом стражника' },
  { src: 'img/master-kreslo.webp',  f: [.5, .5],  cap: '30 лет за верстаком' },
];
const HOLD = 6.2, TRANS = 1.9;

const canvas = document.getElementById('gl');
const hero = document.getElementById('hero');
const capEl = document.getElementById('heroCap');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = () => innerWidth < 860;

const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
if (!gl) { document.documentElement.classList.add('no-gl'); throw new Error('no webgl'); }

const VS = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FS = `precision highp float;
varying vec2 v;
uniform sampler2D uA,uB;
uniform vec2 uSA,uSB,uFA,uFB,uRes;
uniform float uPA,uPB,uMix,uT,uMob,uScroll,uIntro;
uniform vec4 uFrame;

float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vnoise(p);p=p*2.03+17.1;a*=.5;}return s;}

vec2 cover(vec2 p,vec2 fsz,vec2 img,vec2 foc,float z){
  float fa=fsz.x/fsz.y, ia=img.x/img.y;
  vec2 s = fa>ia ? vec2(1., ia/fa) : vec2(fa/ia, 1.);
  s/=z;
  vec2 f=vec2(foc.x,1.-foc.y);
  return clamp(f-s*.5,vec2(0.),vec2(1.)-s) + p*s;
}

void main(){
  vec3 bg=vec3(.027,.02,.015);
  vec2 fr=uFrame.zw-uFrame.xy;
  vec2 p=(v-uFrame.xy)/fr;
  vec2 pc=clamp(p,0.,1.);
  vec2 fsz=fr*uRes;
  vec2 asp=vec2(fsz.x/fsz.y,1.);

  /* граница перехода — «плавящееся золото» */
  float n=fbm(pc*asp*2.6+uT*.04);
  float e=uMix*1.35-.18;
  float d=n-e;
  float k=smoothstep(-.015,.015,d);
  float live=step(.0005,uMix)*step(uMix,.9995);
  float burn=exp(-abs(d)*30.)*live;
  vec2 warp=vec2(.0,-burn*.02);

  vec2 drift=vec2(sin(uT*.17),cos(uT*.13))*.004;
  float zA=1.04+.11*uPA+uScroll*.18, zB=1.04+.11*uPB+uScroll*.18;
  vec3 a=texture2D(uA,cover(pc,fsz,uSA,uFA,zA)+drift+warp).rgb;
  vec3 b=texture2D(uB,cover(pc,fsz,uSB,uFB,zB)+drift-warp).rgb;
  vec3 col=mix(b,a,k);

  /* киношная цветокоррекция: тёплые света, глубокие тени */
  col=pow(col,vec3(1.08))*vec3(1.06,.98,.88)*1.08;
  float lum=dot(col,vec3(.299,.587,.114));
  col=mix(vec3(lum),col,1.1);

  /* блик света скользит по металлу */
  float sw=fract(uT/7.5)*2.6-.8;
  float band=exp(-pow((pc.x*.8+(1.-pc.y)*.6-sw)*6.,2.));
  col+=vec3(1.,.78,.42)*band*smoothstep(.3,.85,lum)*.6;

  /* огонь на кромке перехода */
  col+=vec3(1.,.62,.2)*burn*1.3+vec3(1.,.93,.7)*pow(burn,5.)*1.4;

  /* растушёвка кадра в фон + виньетка */
  float m = uMob>.5 ? smoothstep(0.,.42,p.y)*smoothstep(1.06,.92,p.y)
                    : smoothstep(0.,.42,p.x)*smoothstep(1.06,.9,p.x);
  m*=step(0.,p.x)*step(0.,p.y);
  vec2 q=(pc-.5)*vec2(1.,1.15);
  m*=1.-dot(q,q)*.75;
  col=mix(bg,col,clamp(m,0.,1.));

  /* появление при загрузке — золото выжигает темноту */
  float ni=fbm(v*vec2(uRes.x/uRes.y,1.)*3.+7.);
  float di=ni-(uIntro*1.35-.18);
  float ki=smoothstep(.015,-.015,di);
  col=mix(bg,col,ki)+vec3(1.,.65,.25)*exp(-abs(di)*30.)*step(uIntro,.999)*1.2;

  /* золотая пыль в луче */
  float dust=0.;
  for(int i=0;i<3;i++){
    float fi=float(i);
    float sc=46.+fi*38.;
    vec2 g=v*uRes/sc;
    g.y-=uT*(.12+fi*.07);
    g.x+=sin(uT*.3+fi)*.3;
    vec2 id=floor(g), f=fract(g)-.5;
    float hh=h21(id+fi*31.);
    vec2 o=vec2(h21(id+3.1),h21(id+7.7))-.5;
    float r=length(f-o*.7);
    dust+=step(.86,hh)*smoothstep(.07+fi*.02,0.,r)*(.45+.55*sin(uT*1.6+hh*60.))*(1.-fi*.25);
  }
  col+=vec3(1.,.8,.48)*dust*.55*(.4+.6*m);

  col*=1.-uScroll*.65;
  col+=(h21(v*uRes+fract(uT)*91.)-.5)*.045;
  gl_FragColor=vec4(col,1.);
}`;

function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
const prog = gl.createProgram();
gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
gl.linkProgram(prog); gl.useProgram(prog);
const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
const U = {}; ['uA','uB','uSA','uSB','uFA','uFB','uRes','uPA','uPB','uMix','uT','uMob','uScroll','uIntro','uFrame'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
gl.uniform1i(U.uA, 0); gl.uniform1i(U.uB, 1);

const tex = [];
function load(i) {
  return new Promise(res => {
    const img = new Image(); img.decoding = 'async';
    img.onload = () => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      tex[i] = { t, w: img.naturalWidth, h: img.naturalHeight }; res();
    };
    img.onerror = () => res();
    img.src = SLIDES[i].src;
  });
}

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, mobile() ? 1.6 : 1.75);
  canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr);
  gl.viewport(0, 0, canvas.width, canvas.height);
}
addEventListener('resize', resize); resize();

/* подпись и полоски прогресса */
const bars = capEl ? [...capEl.querySelectorAll('.hc-bars i')] : [];
const capTxt = capEl ? capEl.querySelector('.hc-t') : null;
const capNum = capEl ? capEl.querySelector('.hc-n') : null;
let shownCap = -1;
function setCap(i) {
  if (!capEl || i === shownCap) return; shownCap = i;
  capEl.classList.add('swap');
  setTimeout(() => { capTxt.textContent = SLIDES[i].cap; capNum.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(SLIDES.length).padStart(2, '0'); capEl.classList.remove('swap'); }, 350);
}

let t0 = 0, introT0 = 0, scrollS = 0, scrollT = 0, running = true;
const cycle = HOLD + TRANS;
addEventListener('scroll', () => { scrollT = Math.max(0, Math.min(1, scrollY / (hero.offsetHeight * .95))); }, { passive: true });

function frame(now) {
  const t = Math.max(0, (now - t0) / 1000);
  const n = SLIDES.length;
  const avail = tex.filter(Boolean).length === n;
  const tt = reduce ? 1 : t;
  let idx = Math.floor(tt / cycle), ph = tt - idx * cycle;
  if (!avail && idx >= 1) { idx = 0; ph = Math.min(ph, HOLD); } // ждём остальные кадры
  const cur = idx % n, nxt = (idx + 1) % n;
  const mix = ph > HOLD ? (ph - HOLD) / TRANS : 0;
  const ease = mix * mix * (3 - 2 * mix);
  const A = tex[cur], B = tex[nxt] || A;

  scrollS += (scrollT - scrollS) * .12;
  const mob = mobile();
  gl.uniform4f(U.uFrame, mob ? 0 : .36, mob ? .4 : 0, 1, 1);
  gl.uniform2f(U.uRes, canvas.width, canvas.height);
  gl.uniform1f(U.uMob, mob ? 1 : 0);
  gl.uniform1f(U.uT, reduce ? 0 : t);
  gl.uniform1f(U.uMix, ease);
  gl.uniform1f(U.uPA, reduce ? 0 : ph / cycle);
  gl.uniform1f(U.uPB, 0);
  gl.uniform1f(U.uScroll, scrollS);
  gl.uniform1f(U.uIntro, reduce ? 1 : Math.max(0, Math.min(1, (now - introT0) / 2200)));
  gl.uniform2f(U.uSA, A.w, A.h); gl.uniform2f(U.uSB, B.w, B.h);
  gl.uniform2fv(U.uFA, SLIDES[cur].f); gl.uniform2fv(U.uFB, SLIDES[nxt].f);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.t);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.t);
  gl.drawArrays(gl.TRIANGLES, 0, 3);

  setCap(mix > .5 ? nxt : cur);
  bars.forEach((b, i) => b.style.transform = `scaleX(${i === cur ? Math.min(1, ph / HOLD) : 0})`);

  const offscreen = scrollY > hero.offsetHeight * 1.4;
  if (running && !offscreen && !reduce) requestAnimationFrame(frame);
  else if (!reduce) parked = true;
}
let parked = false;
const wake = () => { if (parked && running && scrollY <= hero.offsetHeight * 1.4) { parked = false; requestAnimationFrame(frame); } };
addEventListener('scroll', wake, { passive: true });
document.addEventListener('visibilitychange', () => { running = !document.hidden; wake(); });
addEventListener('resize', () => { if (reduce) requestAnimationFrame(frame); });

/* первый кадр сразу, остальные — следом в фоне */
load(0).then(() => {
  if (!tex[0]) { document.documentElement.classList.add('no-gl'); return; }
  t0 = introT0 = performance.now();
  requestAnimationFrame(frame);
  (async () => { for (let i = 1; i < SLIDES.length; i++) await load(i); if (reduce) requestAnimationFrame(frame); })();
});
