/* Журнал: живые фото, перекраска волос, макияж, лупа, лак и переворот страниц. WebGL2 без библиотек */
const H = `#version 300 es
precision highp float;`;
const VS = `${H}
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}`;
const LIB = `uniform vec2 res,img,foc,ptr;uniform float zoom,T,shade,lift;uniform sampler2D tI,tM,tW;uniform float scan,build;uniform vec3 fin2;
float h1(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec2 csz(){float a=res.x/res.y,b=img.x/img.y;return vec2(min(1.,a/b),min(1.,b/a))/zoom;}
vec2 cov(vec2 u){vec2 s=csz();vec2 o=clamp(foc-s*.5,vec2(0.),max(1.-s,vec2(0.)));return o+u*s-vec2(0.,lift);}
vec2 scr(){return vec2(gl_FragCoord.x/res.x,1.-gl_FragCoord.y/res.y);}
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
const vec3 DEEP=vec3(.066,.118,.149),ICE=vec3(.80,.95,1.);
/* 3D-сетка лица: бежит полосой, собирает фото и просыпается под пальцем */
vec3 mesh(vec3 c,vec2 v,vec2 u,float a){float w=texture(tW,v).r;float d=scan-v.y;float k=exp(-d*d*260.)*1.+smoothstep(.30,.0,d)*step(0.,d)*.62;vec2 q=(u-fin2.xy)*vec2(res.x/res.y,1.);k=max(k,exp(-dot(q,q)*52.)*fin2.z);k*=a;c=mix(c,c*.52,k*.75);c+=ICE*w*k*1.05;float ln=exp(-abs(d)*210.)*a;return c+ICE*ln*.35;}
vec3 fin(vec3 c,vec2 u){float e=min(1.,(1.+lift)/csz().y),g=smoothstep(e-.46,e-.015,u.y);c=mix(c,DEEP,mix(g*g*.55,g,smoothstep(.6,1.,g))*shade);c=mix(c,DEEP,smoothstep(.22,0.,u.y)*.42*step(.5,shade));vec2 q=u-.5;c*=1.-dot(q,q)*.32;return c+(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.022;}`;
/* волосы: краска ложится по яркости пряди, поэтому блики и тени остаются живыми */
const F_HAIR = `${H}
${LIB}
uniform sampler2D tN,tP;uniform vec4 cA,cB;uniform float prog,mast,paint,sway,shine;uniform vec3 ink;out vec4 o;
vec3 dye(float L,vec4 c){float l=clamp((L-.045)/.30,0.,3.);vec3 b=clamp(c.rgb*pow(l,.85)*c.a,0.,1.);float s=pow(clamp(l-1.05,0.,1.),1.4)*.55;return 1.-(1.-b)*(1.-s);}
void main(){vec2 u=scr(),v=cov(u);float D=textureLod(tM,v,5.).g;vec2 par=ptr*vec2(.013,.007);v+=par*(D-.45);
 float hb=textureLod(tM,v,3.5).r;float dn=smoothstep(.18,1.,v.y);v.x+=(sin(v.y*8.5-T*1.15+v.x*5.)*.6+sin(v.y*17.-T*1.9+v.x*11.)*.25)*.0062*hb*dn*sway;v.y+=sin(v.x*14.+T*.9)*.0018*hb*dn*sway;
 vec3 c=texture(tI,v).rgb;vec3 m=texture(tM,v).rgb;float L=lum(c);float st=vn(vec2(v.x*90.+sin(v.y*7.)*3.,v.y*5.));float md=smoothstep(.03,.9,m.r);
 float fr=smoothstep(-.10,.10,prog*1.55-.28-(v.y-.10)*1.12+(st-.5)*.24);vec3 hA=cA.a>0.?dye(L,cA):c,hB=cB.a>0.?dye(L,cB):c;vec3 h=mix(hA,hB,fr);h+=hB*exp(-pow((fr-.5)*3.2,2.))*step(.01,fr)*step(fr,.99)*.35;
 if(paint>.5){vec4 p=texture(tP,v+vec2((st-.5)*.022,(vn(v*vec2(40.,9.))-.5)*.02));vec3 q=p.rgb/max(p.a,.003);float w=lum(q);h=mix(c,dye(L,vec4(q,mix(1.25,1.42,smoothstep(.35,.75,w)))),smoothstep(.04,.75,p.a));}
 float bd=v.y+.18*v.x-(ptr.y*.10+.36+.10*sin(T*.35));h+=h*exp(-bd*bd*42.)*smoothstep(.10,.5,L)*1.5*shine;c=mix(c,h,md);
 c=mesh(c,v,u,m.g);
 if(build<1.){float w=texture(tW,v).r,b=build*1.5-.18-v.y+(st-.5)*.10*md;vec3 pre=DEEP*(.75+.5*(1.-u.y))+ICE*(w*.85+md*smoothstep(.13,.36,L)*.55*smoothstep(1.05,.35,v.y))+DEEP*D*.35;c=mix(pre,c,smoothstep(-.02,.06,b));c+=ICE*exp(-b*b*900.)*.55*(.25+m.g);}
 if(mast>.001){vec2 tu=u-ptr*vec2(.010,.006);float a=texture(tN,tu).r*mast;float sh=textureLod(tM,v+vec2(.012,-.014),3.).g;vec3 tc=mix(ink,ink*vec3(.30,.40,.48),sh*.75);c=mix(c,tc,a*(1.-smoothstep(.12,.80,m.g)));}
 o=vec4(fin(c,u),1.);}`;
/* макияж */
const F_FACE = `${H}
${LIB}
uniform vec3 lA,lB,sA,sB;uniform float pl,ps,on;out vec4 o;
vec3 lipc(float l,vec3 t){return clamp(t*pow(clamp(l/.52,0.,2.),1.15)+clamp(l-.60,0.,1.)*1.3,0.,1.);}
vec3 shc(float l,float V,vec3 t){return clamp(t*(V*.55+l*.9)*1.55+clamp(l-.45,0.,1.)*.9,0.,1.);}
void main(){vec2 u=scr(),v=cov(u);vec2 e=(v-vec2(.44,.52))*vec2(1.,1.25);float D=textureLod(tM,v,6.).b*.55+.6*exp(-dot(e,e)*9.);v+=ptr*vec2(.016,.009)*(D-.5);
 vec3 c=texture(tI,v).rgb,m=texture(tM,v).rgb;float l=lum(c),V=max(c.r,max(c.g,c.b));
 float wl=smoothstep(-.05,.05,pl*1.2-.1-(v.x-.32)/.20+(vn(v*vec2(60.,200.))-.5)*.12);vec3 L=mix(lA.r<0.?c:lipc(l,lA),lB.r<0.?c:lipc(l,lB),wl);c=mix(c,L,m.r*.93*on);
 float dx=abs(v.x-.425)/.24;float ws=smoothstep(-.08,.08,ps*1.25-.1-dx+(vn(v*vec2(120.,120.))-.5)*.2);vec3 S=mix(sA.r<0.?c:shc(l,V,sA),sB.r<0.?c:shc(l,V,sB),ws);float sp=step(.985,h1(floor(v*img*.5)))*pow(.5+.5*sin(T*3.+h1(floor(v*img*.5)+7.)*40.),6.);S+=sp*.7*S;c=mix(c,S,m.g*on);
 float gl=exp(-pow((v.x-v.y*.35-(.27+ptr.x*.10+.05*sin(T*.5)))*7.,2.));c+=c*gl*smoothstep(.42,.85,l)*.42;c=mesh(c,v,u,1.);o=vec4(fin(c,u),1.);}`;
/* лупа над ресницами */
const F_LASH = `${H}
${LIB}
uniform vec4 lens;out vec4 o;
void main(){vec2 u=scr(),v=cov(u);v+=ptr*vec2(.010,.006);float a=res.x/res.y;vec2 q=(u-lens.xy)*vec2(a,1.);float r=length(q)/lens.z;vec3 c=textureLod(tI,v,1.6*lens.w).rgb;c*=mix(1.,.66,lens.w);float ed=smoothstep(1.,.985,r);
 if(r<1.04&&lens.w>.01){vec2 ce=cov(lens.xy)+ptr*vec2(.010,.006);float k=mix(1.,.50+.36*pow(r,5.),lens.w);vec2 d=(v-ce)*k;vec3 z;z.r=textureLod(tI,ce+d*(1.+.016*r*r),0.).r;z.g=textureLod(tI,ce+d,0.).g;z.b=textureLod(tI,ce+d*(1.-.016*r*r),0.).b;z*=1.06;vec2 n=q/lens.z;float s1=smoothstep(.16,.0,abs(length(n-vec2(.10,.10))-.80))*smoothstep(-.2,-.8,n.x+n.y)*.42;z+=s1;c=mix(c,z,ed);float rim=smoothstep(.955,.975,r)*smoothstep(1.035,1.015,r);vec3 mt=mix(vec3(.20,.16,.12),vec3(1.,.86,.62),pow(.5+.5*dot(normalize(n),normalize(vec2(-.6,-.8))),2.));c=mix(c,mt,rim*lens.w);}
 float sh=smoothstep(1.22,.98,length(q-vec2(.01,.022))/lens.z)*step(1.03,r);c*=1.-sh*.35*lens.w;o=vec4(fin(c,u),1.);}`;
/* лак «кошачий глаз» */
const F_NAIL = `${H}
${LIB}
uniform vec3 a0,a1,b0,b1;uniform vec2 cat;uniform float prog,mast;uniform vec3 mag,ink;uniform sampler2D tN;out vec4 o;
vec3 lac(vec3 k0,vec3 k1,float ct,float U,float V,float L,vec2 id){float v=V*2.-1.,cy=sqrt(clamp(1.-v*v*.92,0.,1.));vec3 c=k0*(.35+.85*cy);float d=v-mag.x-.30*(U-.5)*mag.y;float g=h1(id);float s=(exp(-d*d*16.)+.12*exp(-d*d*2.5))*(.72+.55*g)*ct;c+=k1*s*(.4+.6*cy);c+=k1*step(.985,g)*exp(-d*d*4.)*.6*ct;float s2=exp(-pow((v+.52+ptr.x*.12)/.10,2.))*smoothstep(.10,.25,U)*(1.-smoothstep(.62,.9,U))*.55;float hl=smoothstep(.82,.97,L)*(1.-smoothstep(.30,.52,U));c+=(hl*.6+s2*(1.-hl))*vec3(.97,.98,1.);c+=.12*pow(1.-cy,1.5);return clamp(c,0.,1.);}
void main(){vec2 u=scr(),v=cov(u);vec2 e=v-vec2(.52,.44);v+=ptr*vec2(.014,.008)*(exp(-dot(e,e)*9.)-.3);vec3 c=texture(tI,v).rgb;c=mix(c,c*vec3(.86,.98,1.04),smoothstep(.02,.0,c.r-c.b)*.8);vec2 w=vec2(v.x,(v.y-.18)/.44);
 if(w.y>0.&&w.y<1.){vec3 m=texture(tM,w).rgb;if(m.r>.004){float L=lum(c);vec2 id=floor(v*vec2(900.,1600.));vec3 A=a0.r<0.?c:lac(a0,a1,cat.x,m.g,m.b,L,id),B=lac(b0,b1,cat.y,m.g,m.b,L,id);float f=smoothstep(-.04,.04,prog*1.2-.1-m.g+.10*sin(m.b*6.28)*.5);c=mix(c,mix(A,B,f),m.r);}}
 if(mast>.001){float a=texture(tN,u-ptr*vec2(.010,.006)).r*mast;c=mix(c,ink,a);}
 o=vec4(fin(c,u),1.);}`;
/* переворот страницы: лист наматывается на невидимый цилиндр */
const F_CURL = `${H}
uniform vec2 res;uniform float p;uniform sampler2D tA,tB;out vec4 o;const float PI=3.14159265;
vec3 A(vec2 u){return texture(tA,vec2(u.x,1.-u.y)).rgb;}vec3 B(vec2 u){return texture(tB,vec2(u.x,1.-u.y)).rgb;}
void main(){vec2 u=vec2(gl_FragCoord.x/res.x,1.-gl_FragCoord.y/res.y);float a=res.x/res.y;vec2 q=u*vec2(a,1.);float an=mix(.62,.06,smoothstep(0.,.75,p));vec2 d=vec2(cos(an),sin(an));float R=mix(.10,.19,sin(p*PI))*min(1.,a*1.5);float mx=dot(vec2(a,1.),d);float f=mix(mx+.02,-R*3.4-.06-sin(an)*.0,p);float x=dot(q,d);vec2 per=q-d*x;
 vec3 c;float in_;
 #define PAGE(s) ((per+d*(s))/vec2(a,1.))
 #define INS(w) (w.x>=0.&&w.x<=1.&&w.y>=0.&&w.y<=1.)
 vec3 und=B(u);float shd=smoothstep(f+R+.34,f+R*.6,x)*.55*smoothstep(0.,.06,p);und*=1.-shd;
 if(x>f+R){c=und;}else{bool done=false;c=und;
  float t=x>f?asin(clamp((x-f)/R,0.,1.)):0.;float s2=x>f?f+(PI-t)*R:f+PI*R+(f-x);vec2 w2=PAGE(s2);
  if(INS(w2)){vec3 im=A(vec2(w2.x,w2.y));vec3 pp=vec3(.905,.925,.930);vec3 k=mix(pp,pp*im*1.25+.05,.16);float sd=x>f?mix(.98,.60,pow(sin(t),3.)):mix(.80,1.,smoothstep(0.,.35,f-x));sd*=x>f?1.:1.;c=k*sd;done=true;}
  if(!done){float s1=x>f?f+t*R:x;vec2 w1=PAGE(s1);if(INS(w1)){vec3 im=A(w1);float sd=x>f?1.+.28*exp(-pow((t-.55)*4.,2.))-.45*pow(sin(t),4.):1.;float ov=x>f?0.:smoothstep(.16,0.,(f-x)-max(0.,PI*R+f-mx+0.)*0.-(mx-f-PI*R))*step(0.,mx-f-PI*R+.16)*step(mx-f-PI*R,f-x)*.45;c=im*sd*(1.-ov);done=true;}}
 }
 o=vec4(c,1.);}`;
export function createShow(cv, { budget = 2.3e6 } = {}) {
  const gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!gl) return null;
  const prog = f => { const p = gl.createProgram(), log = []; for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); log.push(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(log.join('\n')); return null; } const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; } return { p, u }; };
  const P = { hair: prog(F_HAIR), face: prog(F_FACE), lash: prog(F_LASH), nail: prog(F_NAIL), curl: prog(F_CURL) }; if (Object.values(P).some(x => !x)) return null;
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.disable(gl.DEPTH_TEST); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const mk = (src, mip = true) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([24, 38, 46, 255])); if (mip && src) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip && src ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); if (aniso && mip && src) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; };
  const blank = mk(null, false), tx = {}; let RT = [], Q = 1, lost = false, paintT = null, nameT = null;
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; }); cv.addEventListener('webglcontextrestored', () => location.reload());
  const set = (p, k, v) => { const a = p.u[k]; if (!a) return; const l = a[0]; typeof v === 'number' ? gl.uniform1f(l, v) : v.length === 2 ? gl.uniform2fv(l, v) : v.length === 3 ? gl.uniform3fv(l, v) : gl.uniform4fv(l, v); };
  const bind = (p, k, unit, t) => { const a = p.u[k]; if (!a) return; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t || blank); gl.uniform1i(a[0], unit); };
  const page = s => { const p = P[s.type], t = tx[s.photo] || {}; gl.useProgram(p.p); bind(p, 'tI', 0, t.i); bind(p, 'tM', 1, t.m); bind(p, 'tN', 2, nameT); bind(p, 'tW', 4, t.w); bind(p, 'tP', 3, paintT); set(p, 'res', [cv.width, cv.height]); set(p, 'img', t.size || [2, 3]); for (const k in s.u) set(p, k, s.u[k]); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const target = i => { let r = RT[i]; if (!r || r.w !== cv.width || r.h !== cv.height) { if (r) { gl.deleteTexture(r.t); gl.deleteFramebuffer(r.f); } const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, cv.width, cv.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); r = RT[i] = { t, f, w: cv.width, h: cv.height }; } gl.bindFramebuffer(gl.FRAMEBUFFER, r.f); return r; };
  return {
    get q() { return Q; }, set q(v) { Q = Math.min(1, Math.max(.5, v)); }, get lost() { return lost; },
    size() { const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2.4, Math.sqrt(budget / Math.max(1, w * h))) * Q, a = Math.max(2, Math.round(w * d)), b = Math.max(2, Math.round(h * d)); if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b; return true; } return false; },
    photo(k, i, m, w) { gl.activeTexture(gl.TEXTURE0); tx[k] = { i: mk(i), m: m ? mk(m) : null, w: w ? mk(w) : null, size: [i.naturalWidth || i.width, i.naturalHeight || i.height] }; }, ready: k => !!tx[k],
    name(c) { gl.activeTexture(gl.TEXTURE2); if (nameT) gl.deleteTexture(nameT); nameT = mk(c); }, paint(c) { gl.activeTexture(gl.TEXTURE3); if (paintT) { gl.bindTexture(gl.TEXTURE_2D, paintT); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); } else paintT = mk(c, false); },
    draw(a, b, p) { if (lost) return; gl.viewport(0, 0, cv.width, cv.height); if (!b || p <= .001) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); page(a); return; } const x = target(0); page(a); const y = target(1); page(b); gl.bindFramebuffer(gl.FRAMEBUFFER, null); const c = P.curl; gl.useProgram(c.p); bind(c, 'tA', 0, x.t); bind(c, 'tB', 1, y.t); set(c, 'res', [cv.width, cv.height]); set(c, 'p', p); gl.drawArrays(gl.TRIANGLES, 0, 3); },
    map(k, x, y, zoom, foc, lift = 0) { const s = (tx[k] || {}).size || [2, 3], a = cv.clientWidth / cv.clientHeight, b = s[0] / s[1], sx = Math.min(1, a / b) / zoom, sy = Math.min(1, b / a) / zoom, ox = Math.min(Math.max(0, 1 - sx), Math.max(0, foc[0] - sx / 2)), oy = Math.min(Math.max(0, 1 - sy), Math.max(0, foc[1] - sy / 2)); return [ox + x / cv.clientWidth * sx, oy - lift + y / cv.clientHeight * sy, sx, sy]; }
  };
}
