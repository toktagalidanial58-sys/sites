# offline motion-design renderer: OpenGL 4.5 on the CPU, every frame is the average of N moving sub-frames
import os
os.environ.setdefault('LP_NUM_THREADS','2')
import moderngl as mgl,numpy as np,math,skia,uharfbuzz as hb,cv2
W,H,FPS=1080,1920,30
ctx=mgl.create_context(standalone=True,backend='egl')
rad=math.radians
# ---------------------------------------------------------------- maths
def norm(v):v=np.asarray(v,'f8');return v/(np.linalg.norm(v)+1e-12)
def persp(fovy,a,n,f):
    k=1/math.tan(fovy/2);M=np.zeros((4,4));M[0,0]=k/a;M[1,1]=k;M[2,2]=(f+n)/(n-f);M[2,3]=2*f*n/(n-f);M[3,2]=-1;return M
def look(e,t,roll=0.,up=(0,1,0)):
    e=np.asarray(e,'f8');z=norm(e-np.asarray(t,'f8'));x=norm(np.cross(up,z));y=np.cross(z,x)
    if roll:c,s=math.cos(roll),math.sin(roll);x,y=c*x+s*y,-s*x+c*y
    M=np.eye(4);M[0,:3]=x;M[1,:3]=y;M[2,:3]=z;M[:3,3]=-M[:3,:3]@e;return M
def ortho(l,r,b,t,n,f):
    M=np.eye(4);M[0,0]=2/(r-l);M[1,1]=2/(t-b);M[2,2]=-2/(f-n);M[0,3]=-(r+l)/(r-l);M[1,3]=-(t+b)/(t-b);M[2,3]=-(f+n)/(f-n);return M
def T(x,y,z):M=np.eye(4);M[:3,3]=(x,y,z);return M
def Sc(x,y=None,z=None):y=x if y is None else y;z=x if z is None else z;return np.diag([x,y,z,1.])
def Rx(a):c,s=math.cos(a),math.sin(a);M=np.eye(4);M[1:3,1:3]=[[c,-s],[s,c]];return M
def Ry(a):c,s=math.cos(a),math.sin(a);M=np.eye(4);M[0,0]=c;M[0,2]=s;M[2,0]=-s;M[2,2]=c;return M
def Rz(a):c,s=math.cos(a),math.sin(a);M=np.eye(4);M[:2,:2]=[[c,-s],[s,c]];return M
gl=lambda M:np.asarray(M,'f4').T.tobytes()
# ---------------------------------------------------------------- easing
cl=lambda x,a=0.,b=1.:max(a,min(b,x))
def seg(t,a,b):return cl((t-a)/(b-a)) if b>a else float(t>=a)
def sm(t,a=0.,b=1.):x=seg(t,a,b);return x*x*(3-2*x)
def sm5(t,a=0.,b=1.):x=seg(t,a,b);return x*x*x*(x*(x*6-15)+10)
def eo(x,p=3):x=cl(x);return 1-(1-x)**p
def ei(x,p=3):return cl(x)**p
def eio(x,p=3):x=cl(x);return .5*(2*x)**p if x<.5 else 1-.5*(2-2*x)**p
def expo(x):x=cl(x);return 1. if x>=1 else (1-2**(-10*x))/(1-2**-10)
def expi(x):x=cl(x);return 0. if x<=0 else (2**(10*(x-1))-2**-10)/(1-2**-10)
def expio(x):x=cl(x);return .5*expi(2*x) if x<.5 else .5+.5*expo(2*x-1)
def back(x,s=1.7):x=cl(x)-1;return x*x*((s+1)*x+s)+1
def spring(t,f=2.2,d=5.):return 0. if t<=0 else 1-math.exp(-d*t)*(math.cos(2*math.pi*f*t)+d/(2*math.pi*f)*math.sin(2*math.pi*f*t))
mix=lambda a,b,k:a+(b-a)*k
def mixv(a,b,k):return np.asarray(a,'f8')*(1-k)+np.asarray(b,'f8')*k
def vnoise(t,seed=0):
    def r(i):x=math.sin(i*127.1+seed*311.7)*43758.5453;return x-math.floor(x)
    i=math.floor(t);f=t-i;f=f*f*(3-2*f);return (r(i)*(1-f)+r(i+1)*f)*2-1
def halton(i,b):
    f,r=1.,0.
    while i>0:f/=b;r+=f*(i%b);i//=b
    return r
# ---------------------------------------------------------------- shared glsl
COMMON='''#version 450
#define PI 3.14159265359
layout(std140,binding=0) uniform G{mat4 VP;mat4 SM;vec4 cam;vec4 rnd;vec4 env;vec4 spO;vec4 spD;vec4 spC;vec4 amb;vec4 Lp[10];vec4 Ln[10];vec4 Lc[10];vec4 res;vec4 misc;};
'''
LIB='''
layout(binding=0) uniform sampler2D envT;layout(binding=1) uniform sampler2DShadow shT;layout(binding=2) uniform sampler2D refT;layout(binding=3) uniform sampler2DArray siT;
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}
vec3 envm(vec3 d,float r){float u=atan(d.z,d.x)/(2.*PI)+.5+env.y;float v=acos(clamp(d.y,-1.,1.))/PI;return textureLod(envT,vec2(u,v),r*6.).rgb*env.x;}
vec3 lin(vec3 c){return c*c*(c*.305306011+.682171111)+c*.012522878;}
vec3 site(vec3 u,float lod){return lin(textureLod(siT,u,lod).rgb);}
/* light that the glowing screens throw on things */
vec3 litD(vec3 P,vec3 N,float wrap){vec3 s=vec3(0);int n=int(amb.w);for(int i=0;i<n;i++){vec3 q=Lp[i].xyz,m=Ln[i].xyz,rt=normalize(vec3(m.z,0.,-m.x)+1e-5);q+=rt*Lp[i].w*(rnd.x*1.8-.9)+vec3(0,1,0)*Ln[i].w*(rnd.y*1.8-.9);vec3 l=q-P;float d2=dot(l,l);l*=inversesqrt(d2);
  s+=Lc[i].rgb*max((dot(N,l)+wrap)/(1.+wrap),0.)*max(dot(-l,m),0.)*(4.*Lp[i].w*Ln[i].w)/(PI*d2+2.);}return s;}
/* the same screens mirrored in polished things, with the real picture */
vec3 litS(vec3 P,vec3 R,float rg){vec3 s=vec3(0);int n=min(int(amb.w),int(misc.z));for(int i=0;i<n;i++){vec3 m=Ln[i].xyz;float dn=dot(R,m);if(dn>-.02)continue;float t=dot(Lp[i].xyz-P,m)/dn;if(t<.05)continue;vec3 q=P+R*t-Lp[i].xyz,rt=normalize(vec3(m.z,0.,-m.x)+1e-5);vec2 u=vec2(dot(q,rt)/Lp[i].w,q.y/Ln[i].w);float e=.02+rg*t*.6;
  vec2 k=smoothstep(vec2(1.)+e/vec2(Lp[i].w,Ln[i].w),vec2(1.)-e/vec2(Lp[i].w,Ln[i].w),abs(u));float a=k.x*k.y;if(a<=0.)continue;vec3 c=Lc[i].w>=0.?site(vec3(u.x*.5+.5,.5-u.y*.5,Lc[i].w),clamp(log2(1.+rg*t*60.),1.,8.))*length(Lc[i].rgb)*1.6:Lc[i].rgb;s+=c*a;}return s;}
float spR(vec3 P){vec3 v=P-spO.xyz;float z=dot(v,spD.xyz);return length(v-spD.xyz*z)/max(z*spO.w,1e-3);}
float shad(vec3 P){vec4 q=SM*vec4(P,1.);q.xyz=q.xyz/q.w*.5+.5;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.||q.z>1.)return 1.;vec2 e=vec2(misc.x)/1024.;float s=0.;vec2 j=(rnd.zw-.5)*2.;
  s+=texture(shT,vec3(q.xy+e*(vec2(-.5,-.5)+j),q.z-misc.y));s+=texture(shT,vec3(q.xy+e*(vec2(.5,-.5)+j),q.z-misc.y));s+=texture(shT,vec3(q.xy+e*(vec2(-.5,.5)+j),q.z-misc.y));s+=texture(shT,vec3(q.xy+e*(vec2(.5,.5)+j),q.z-misc.y));return s*.25;}
vec3 spotL(vec3 P){if(spD.w<=0.)return vec3(0);float r=spR(P);float m=1.-smoothstep(.94,1.,r);if(m<=0.)return vec3(0);return spC.rgb*spD.w*(m*(.62+.38*r*r)+exp(-pow((r-.925)/.028,2.))*spC.w);}
'''
_pc={}
def prog(vs,fs,lib=True):
    k=(vs,fs)
    if k not in _pc:
        head=COMMON+(LIB if lib else '')
        _pc[k]=ctx.program(vertex_shader=COMMON+vs,fragment_shader=head+fs)
    return _pc[k]
def setu(p,**k):
    for n,v in k.items():
        if n in p:
            if isinstance(v,bytes):p[n].write(v)
            else:p[n].value=tuple(float(x) for x in v) if isinstance(v,(tuple,list,np.ndarray)) else v
# ---------------------------------------------------------------- textures
def tex2(a,mip=True,wrap=False,flt=None):
    a=np.ascontiguousarray(a);h,w=a.shape[:2];c=1 if a.ndim==2 else a.shape[2];dt={'uint8':'f1','float32':'f4','float16':'f2'}[a.dtype.name]
    t=ctx.texture((w,h),c,a.tobytes(),dtype=dt,alignment=1)
    if mip:t.build_mipmaps();t.filter=(mgl.LINEAR_MIPMAP_LINEAR,mgl.LINEAR)
    else:t.filter=(mgl.LINEAR,mgl.LINEAR)
    t.repeat_x=t.repeat_y=wrap;return t
def rt(w,h,c=4,dt='f2',depth=False,mip=False):
    t=ctx.texture((w,h),c,dtype=dt);t.repeat_x=t.repeat_y=False;t.filter=(mgl.LINEAR,mgl.LINEAR)
    f=ctx.framebuffer([t],ctx.depth_renderbuffer((w,h)) if depth else None);return t,f
# ---------------------------------------------------------------- frame buffers
scT,_=rt(W,H);_dep=ctx.depth_renderbuffer((W,H));scF=ctx.framebuffer([scT],_dep);acT,acF=rt(W,H,dt='f4');RW,RH=W//2,H//2
rfT,rfF=rt(RW,RH,depth=True);rfT.build_mipmaps();rfT.filter=(mgl.LINEAR_MIPMAP_LINEAR,mgl.LINEAR)
ovT,_=rt(W,H);ovF=ctx.framebuffer([ovT],_dep);ovX=ctx.framebuffer([ovT]);oaT,oaF=rt(W,H,dt='f4')
shD=ctx.depth_texture((1024,1024));shD.compare_func='<=';shD.repeat_x=shD.repeat_y=False;shF=ctx.framebuffer(depth_attachment=shD)
atT,atF=rt(W//2,H//2);hzT,hzF=rt(W,H);dfT,dfF=rt(W//2,H//2);dcT,dcF=rt(W,H);ouT,ouF=rt(W,H,3,'f1')
BL=[rt(max(2,W>>(i+1)),max(2,H>>(i+1))) for i in range(7)];BU=[rt(max(2,W>>(i+1)),max(2,H>>(i+1))) for i in range(6)]
gbuf=ctx.buffer(reserve=16*(4+4+7+30+2));gbuf.bind_to_uniform_block(0)
tri=ctx.buffer(np.array([-1,-1,3,-1,-1,3],'f4').tobytes());_fv={}
FSV='in vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}'
def full(p):
    if p not in _fv:_fv[p]=ctx.vertex_array(p,[(tri,'2f','p')])
    _fv[p].render(mgl.TRIANGLES)
class Cam:
    def __init__(s,eye,tgt,fov=35,roll=0.,near=.1,far=400.,shift=(0,0)):s.eye=np.asarray(eye,'f8');s.tgt=np.asarray(tgt,'f8');s.fov=fov;s.roll=roll;s.n,s.f=near,far;s.shift=shift
    def P(s,j=(0,0)):
        M=persp(rad(s.fov),W/H,s.n,s.f);M[0,2]+=-(2*j[0]/W)-s.shift[0];M[1,2]+=-(2*j[1]/H)-s.shift[1];return M
    def V(s):return look(s.eye,s.tgt,s.roll)
    def px(s,p):
        q=s.P()@s.V()@np.append(np.asarray(p,'f8'),1.);q=q[:3]/q[3];return ((q[0]*.5+.5)*W,(.5-q[1]*.5)*H)
class St:  # state of one sub-frame
    pass
def upload(S,VP,eye,mirror=1.,res=(W,H)):
    a=[np.asarray(VP,'f4').T.ravel(),np.asarray(S.SM,'f4').T.ravel(),[*eye,S.t],S.rnd,[S.envg,S.envr,6.,mirror],[*S.spO,S.spa],[*S.spD,S.spi],[*S.spc,S.sprim],[*S.amb,len(S.L)]]
    Lp=np.zeros((10,4));Ln=np.zeros((10,4));Lc=np.zeros((10,4))
    for i,l in enumerate(S.L[:10]):Lp[i]=(*l[0],l[2]);Ln[i]=(*l[1],l[3]);Lc[i]=(*l[4],l[5])
    a+=[Lp.ravel(),Ln.ravel(),Lc.ravel(),[res[0],res[1],1/res[0],1/res[1]],[S.shb,S.sho,S.nS,0]]
    gbuf.write(np.concatenate([np.asarray(x,'f4').ravel() for x in a]).astype('f4').tobytes())
# ---------------------------------------------------------------- post
P_add=prog(FSV,'in vec2 u;out vec4 o;layout(binding=0) uniform sampler2D a;uniform float k;void main(){vec4 c=texture(a,u);if(any(isnan(c))||any(isinf(c)))c=vec4(0.,0.,0.,50.);o=vec4(clamp(c.rgb,0.,400.),c.a)*k;}',False)
P_atm=prog(FSV,'''in vec2 u;out vec4 o;layout(binding=0) uniform sampler2D a;uniform mat4 iVP;uniform vec4 fog;uniform vec3 fogc;uniform float gl;uniform float hz;uniform vec4 bm[6];uniform int nb;
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec4 q=iVP*vec4(u*2.-1.,1.,1.);vec3 ro=cam.xyz,rd=normalize(q.xyz/q.w-ro);float D=texture(a,u).a;vec4 c=iVP*vec4(0.,0.,1.,1.);float ca=dot(rd,normalize(c.xyz/c.w-ro));float tm=D/max(ca,.2);
 float Tr=exp(-max(tm-fog.y,0.)*fog.x);vec3 s=fogc*(1.-Tr);
 /* ground mist */
 if(fog.z>0.){float ya=ro.y,yb=ro.y+rd.y*tm;float dy=rd.y;float k=fog.w;float od=abs(dy)<1e-3?tm*exp(-ya/k):k*(exp(-ya/k)-exp(-yb/k))/dy;float m=1.-exp(-fog.z*max(od,0.));vec3 hp=ro+rd*min(tm,30.);m*=.6+.8*n3(vec3(hp.xz*.12,cam.w*.12));s+=fogc*m*1.4;}
 int n=int(amb.w);for(int i=0;i<n;i++){vec3 lp=Lp[i].xyz+Ln[i].xyz*.6;float b=dot(rd,lp-ro);vec3 qv=ro+rd*b-lp;float h=sqrt(dot(qv,qv)+Lp[i].w*Ln[i].w*.5);vec3 np=ro+rd*clamp(b,0.,tm)-lp;float f=smoothstep(-.5,.7,dot(normalize(np+1e-4),Ln[i].xyz));s+=Lc[i].rgb*(Lp[i].w*Ln[i].w)*(atan((tm-b)/h)+atan(b/h))/h*f*gl;}
 for(int i=0;i<nb;i++){vec3 O=bm[i*2].xyz,A=normalize(bm[i*2+1].xyz-O);float tn=bm[i*2].w,I=bm[i*2+1].w;if(I<=0.)continue;float len=length(bm[i*2+1].xyz-O);
  /* march only near the axis */
  vec3 w=ro-O;float a1=dot(rd,A),b1=dot(w,rd),c1=dot(w,A);float den=1.-a1*a1;float tc=den<1e-4?0.:(a1*c1-b1)/den;float R=len*tn*1.2;float hl=R/max(sqrt(den),.12)*1.5;float t0=max(tc-hl,0.),t1=min(tc+hl,tm);if(t1<=t0)continue;const int K=14;float dt=(t1-t0)/float(K),j=h12(gl_FragCoord.xy+rnd.xy*91.);float g=0.;
  for(int k=0;k<K;k++){vec3 p=ro+rd*(t0+dt*(float(k)+j));vec3 v=p-O;float z=dot(v,A);if(z<=0.||p.y<0.)continue;float r=length(v-A*z)/(z*tn+.05);float d=smoothstep(1.,.80,r)*(.55+.45*r*r);if(d<=0.)continue;float ns=.45+1.1*n3(p*vec3(.35,.22,.35)+vec3(0.,cam.w*.25,cam.w*.1));g+=d*ns/(1.+z*z*.0012);}
  s+=spC.rgb*g*dt*I;}
 o=vec4(s,Tr);}''',False)
P_hz=prog(FSV,'in vec2 u;out vec4 o;layout(binding=0) uniform sampler2D a;layout(binding=1) uniform sampler2D b;void main(){vec4 c=texture(a,u),f=texture(b,u);o=vec4(c.rgb*f.a+f.rgb,c.a);}',False)
P_dof=prog(FSV,'''in vec2 u;out vec4 o;layout(binding=0) uniform sampler2D a;uniform vec3 d;uniform vec2 px;
float coc(float z){return clamp((1./d.x-1./max(z,.05))*d.y,-d.z,d.z);}
void main(){vec4 c=texture(a,u);float cz=c.a,cs=abs(coc(cz));vec3 col=min(c.rgb,vec3(24.));float tot=1.,ra=1.1;
 for(float an=0.;ra<d.z;an+=2.39996323){vec2 t=u+vec2(cos(an),sin(an))*px*ra;vec4 s=texture(a,t);float ss=abs(coc(s.a));if(s.a>cz)ss=min(ss,cs*2.);float m=smoothstep(ra-.6,ra+.6,ss);col+=mix(col/tot,min(s.rgb,vec3(24.)),m);tot+=1.;ra+=1.15/ra;}
 o=vec4(col/tot,cs);}''',False)
P_dmix=prog(FSV,'in vec2 u;out vec4 o;layout(binding=0) uniform sampler2D a;layout(binding=1) uniform sampler2D b;void main(){vec4 c=texture(a,u),f=texture(b,u);o=vec4(mix(c.rgb,f.rgb,smoothstep(.35,1.3,f.a)),c.a);}',False)
P_dn=prog(FSV,'''in vec2 u;out vec4 o;layout(binding=0) uniform sampler2D a;uniform vec2 px;uniform float th;void main(){vec3 s=texture(a,u).rgb*.125;
 s+=(texture(a,u+px*vec2(-1,-1)).rgb+texture(a,u+px*vec2(1,-1)).rgb+texture(a,u+px*vec2(-1,1)).rgb+texture(a,u+px*vec2(1,1)).rgb)*.125;
 s+=(texture(a,u+px*vec2(-2,0)).rgb+texture(a,u+px*vec2(2,0)).rgb+texture(a,u+px*vec2(0,2)).rgb+texture(a,u+px*vec2(0,-2)).rgb)*.0625;
 s+=(texture(a,u+px*vec2(-2,-2)).rgb+texture(a,u+px*vec2(2,-2)).rgb+texture(a,u+px*vec2(-2,2)).rgb+texture(a,u+px*vec2(2,2)).rgb)*.03125;
 if(th>0.){s=min(s,vec3(30.));float l=max(s.r,max(s.g,s.b));s*=smoothstep(th*.4,th*1.8,l);}o=vec4(s,1.);}''',False)
P_up=prog(FSV,'''in vec2 u;out vec4 o;layout(binding=0) uniform sampler2D a;layout(binding=1) uniform sampler2D b;uniform vec2 px;uniform float k;void main(){vec3 s=texture(b,u).rgb*4.;
 s+=2.*(texture(b,u+px*vec2(-1,0)).rgb+texture(b,u+px*vec2(1,0)).rgb+texture(b,u+px*vec2(0,1)).rgb+texture(b,u+px*vec2(0,-1)).rgb);
 s+=texture(b,u+px*vec2(-1,-1)).rgb+texture(b,u+px*vec2(1,-1)).rgb+texture(b,u+px*vec2(-1,1)).rgb+texture(b,u+px*vec2(1,1)).rgb;o=vec4(texture(a,u).rgb+s/16.*k,1.);}''',False)
P_out=prog(FSV,'''in vec2 u;out vec4 o;layout(binding=0) uniform sampler2D a;layout(binding=1) uniform sampler2D b;layout(binding=2) uniform sampler2D v;layout(binding=3) uniform sampler2D ob;
uniform vec4 g0;/*exposure,contrast,saturation,bloom*/uniform vec3 lift,gain;uniform vec4 g1;/*vignette,grain,ca,seed*/uniform vec4 fl;/*flash rgb,a*/uniform vec4 g2;/*halation,ovbloom,white,_*/
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 curve(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 c=u-.5;float r2=dot(c*vec2(.62,1.),c*vec2(.62,1.));vec2 d=c*r2*g1.z;vec3 x=vec3(texture(a,u+d).r,texture(a,u).g,texture(a,u-d).b);vec3 bl=texture(b,u).rgb;
 x+=bl*g0.w;x+=vec3(1.,.28,.08)*dot(bl,vec3(.333))*g2.x;
 x*=g0.x;float l=dot(x,vec3(.2126,.7152,.0722));x=max(mix(vec3(l),x,g0.z),0.);x=x*gain+lift*(1.-smoothstep(0.,.5,l));x=max(x,0.);x=pow(x/.18,vec3(g0.y))*.18;
 x=curve(x);x*=1.-g1.x*smoothstep(.10,.95,r2*3.1);x=pow(x,vec3(1./2.2));
 x=mix(x,fl.rgb,fl.a);
 vec4 t=texture(v,u);x+=texture(ob,u).rgb*g2.y;x=x*(1.-t.a)+t.rgb;
 float lg=dot(x,vec3(.3,.6,.1));float n=h12(gl_FragCoord.xy+g1.w*vec2(17.3,41.7))+h12(gl_FragCoord.yx*1.13+g1.w*vec2(71.1,3.7))-1.;x+=n*g1.y*(.35+.65*(1.-abs(lg*2.-1.)));o=vec4(x,1.);}''',False)
class Look:
    def __init__(s,**k):
        s.exp=1.;s.con=1.04;s.sat=1.05;s.bloom=.10;s.th=0.;s.lift=(0,0,0);s.gain=(1,1,1);s.vig=.42;s.grain=.035;s.ca=.010;s.flash=(1,1,1,0.);s.hal=.02;s.ovb=.10
        s.fog=(0.,0.,0.,1.);s.fogc=(0,0,0);s.glow=0.;s.beams=[];s.dof=None;s.N=8;s.shutter=.5;s.spread=1.
        s.__dict__.update(k)
def post(L,cam,S,seed,ovl=True):
    ctx.disable(mgl.DEPTH_TEST|mgl.BLEND);src=acT
    if L.glow>0 or L.fog[0]>0 or L.fog[2]>0 or L.beams:
        VP=cam.P()@cam.V();upload(S,VP,cam.eye);atF.use();p=P_atm;p['iVP'].write(gl(np.linalg.inv(VP)));setu(p,fog=L.fog,fogc=L.fogc,gl=L.glow,nb=len(L.beams))
        b=np.zeros((6,4),'f4')
        for i,(O,Q,tn,I) in enumerate(L.beams[:3]):b[i*2]=(*O,tn);b[i*2+1]=(*Q,I)
        if 'bm' in p:p['bm'].write(b.tobytes())
        src.use(0);full(p);hzF.use();src.use(0);atT.use(1);full(P_hz);src=hzT
    if L.dof:
        f,k,m=L.dof;dfF.use();src.use(0);setu(P_dof,d=(f,k,m),px=(2/W,2/H));full(P_dof);dcF.use();src.use(0);dfT.use(1);full(P_dmix);src=dcT
    s=src;w,h=W,H
    for i,(t,f) in enumerate(BL):f.use();s.use(0);setu(P_dn,px=(1/w,1/h),th=L.th if i==0 else 0.);full(P_dn);s=t;w,h=t.size
    up=BL[-1][0]
    for i in range(5,-1,-1):t,f=BU[i];f.use();BL[i][0].use(0);up.use(1);setu(P_up,px=(L.spread/up.size[0],L.spread/up.size[1]),k=1.);full(P_up);up=t
    sc=1/6.
    # text glow
    obt=None
    if ovl and L.ovb>0:
        s=oaT;w,h=W,H
        for i in range(4):t,f=OB[i];f.use();s.use(0);setu(P_dn,px=(1/w,1/h),th=0.);full(P_dn);s=t;w,h=t.size
        up2=OB[3][0]
        for i in range(2,-1,-1):t,f=OU[i];f.use();OB[i][0].use(0);up2.use(1);setu(P_up,px=(1/up2.size[0],1/up2.size[1]),k=1.);full(P_up);up2=t
        obt=up2
    ouF.use();src.use(0);up.use(1);oaT.use(2);(obt or BLK).use(3)
    if not ovl:BLK.use(2)
    setu(P_out,g0=(L.exp,L.con,L.sat,L.bloom*sc),lift=L.lift,gain=L.gain,g1=(L.vig,L.grain*.55,L.ca,float(seed%977)),fl=L.flash,g2=(L.hal*sc,L.ovb*.25,0,0));full(P_out)
    d=ouF.read(components=3,alignment=1);return np.frombuffer(d,'u1').reshape(H,W,3)[::-1]
OB=[rt(W>>(i+1),H>>(i+1)) for i in range(4)];OU=[rt(W>>(i+1),H>>(i+1)) for i in range(3)];BLK=tex2(np.zeros((2,2,4),'u1'),False)
def newstate(t,k=0,N=8):
    S=St();S.t=t;S.rnd=[halton(k*1+1,2),halton(k+1,3),halton(k+1,5),halton(k+1,7)];S.SM=np.eye(4);S.envg=1.;S.envr=0.;S.spO=(0,50,0);S.spa=.1;S.spD=(0,-1,0);S.spi=0.;S.spc=(1,1,1);S.sprim=.5;S.amb=(0,0,0);S.L=[];S.shb=2.;S.sho=.002;S.nS=3;return S
def frame(t,fn,seed=None,N=None):
    """fn(S) draws the sub-frame into scF and returns (cam, look, overlay function)"""
    seed=int(round(t*FPS)) if seed is None else seed;acF.clear(0,0,0,0);oaF.clear(0,0,0,0);L=None;n=N or 8;k=0;first=True
    while k<n:
        S=newstate(t,k,n);jx,jy=halton(k+1,2)-.5,halton(k+1,3)-.5;S.j=(jx*1.25,jy*1.25);S.k=k
        S.sub=(k+.5)/n;S.probe=first;S.base=t
        if first:
            # learn the shot settings before time jitter is known
            sh=getattr(fn,'shutter',.5)
        S.t=t+sh*(S.sub-.5)/FPS
        cam,L,ov=fn(S)
        if first and N is None:
            n=L.N;first=False;S=newstate(t,k,n);S.j=(jx*1.25,jy*1.25);S.k=k;S.sub=(k+.5)/n;S.base=t;sh=L.shutter;S.t=t+sh*(S.sub-.5)/FPS;cam,L,ov=fn(S)
        first=False
        ctx.disable(mgl.DEPTH_TEST);ctx.enable(mgl.BLEND);ctx.blend_func=mgl.ONE,mgl.ONE;ctx.blend_equation=mgl.FUNC_ADD
        acF.use();scT.use(0);setu(P_add,k=1./n);full(P_add)
        if ov:
            ovX.use();ovX.clear(0,0,0,0);ovF.use();ovF.depth_mask=False;ctx.blend_func=mgl.ONE,mgl.ONE_MINUS_SRC_ALPHA;ov(S);ctx.blend_func=mgl.ONE,mgl.ONE;oaF.use();ovT.use(0);setu(P_add,k=1./n);full(P_add)
        ctx.disable(mgl.BLEND);k+=1
    return post(L,cam,S,seed)
# ---------------------------------------------------------------- type
class Font:
    def __init__(s,path,em=560,chars=None,lang='ru'):
        s.tf=skia.Typeface.MakeFromFile(path);s.hf=hb.Font(hb.Face(hb.Blob.from_file_path(path)));s.upem=s.hf.face.upem;s.em=em;s.lang=lang;s.g={};s.pg=[];s.x=s.y=4;s.rowh=0;s.AW=4096;s.AH=4096;s.img=np.zeros((s.AH,s.AW),'u1');s.t=None;f=skia.Font(s.tf,em);f.setEdging(skia.Font.Edging.kAntiAlias);f.setHinting(skia.FontHinting.kNone);f.setSubpixel(True);s.f=f
        m=f.getMetrics();s.cap=(m.fCapHeight or em*.7)/em
    def shape(s,t):
        b=hb.Buffer();b.add_str(t);b.direction='ltr';b.script='Cyrl';b.language=s.lang;hb.shape(s.hf,b,{});o=[];x=0
        for i,p in zip(b.glyph_infos,b.glyph_positions):o.append((i.codepoint,i.cluster,(x+p.x_offset)/s.upem));x+=p.x_advance
        return o,x/s.upem
    def glyph(s,g):
        if g in s.g:return s.g[g]
        r=s.f.getBounds([g])[0];pad=6;w=int(math.ceil(r.width()))+2*pad;h=int(math.ceil(r.height()))+2*pad
        if r.width()<=0:s.g[g]=None;return None
        if s.x+w+4>s.AW:s.x=4;s.y+=s.rowh+8;s.rowh=0
        assert s.y+h<s.AH,'atlas full'
        su=skia.Surface(w,h);c=su.getCanvas();c.clear(0);b=skia.TextBlobBuilder();b.allocRunPos(s.f,[g],[skia.Point(pad-r.left(),pad-r.top())]);c.drawTextBlob(b.make(),0,0,skia.Paint(Color=0xffffffff,AntiAlias=True))
        s.img[s.y:s.y+h,s.x:s.x+w]=su.makeImageSnapshot().toarray()[:,:,3];s.g[g]=(s.x,s.y,w,h,(r.left()-pad)/s.em,(r.top()-pad)/s.em);s.x+=w+8;s.rowh=max(s.rowh,h);s.t=None;return s.g[g]
    def tex(s):
        if s.t is None:s.t=tex2(s.img,True)
        return s.t
class Line:
    """one line of type; glyph boxes in pixels around its own origin (left baseline)"""
    def __init__(s,f,text,size=None,width=None,sx=1.,sy=1.,track=0.):
        s.f=f;s.text=text;sh,adv=f.shape(text);n=len(sh)
        tw=adv*sx+track*(n-1)
        if width:size=width/tw
        s.size=size;s.sx,s.sy=sx,sy;s.w=tw*size;s.cap=f.cap*size*sy;B=[];C=[];X=[]
        for i,(g,c,x) in enumerate(sh):
            q=f.glyph(g)
            if not q:continue
            ax,ay,w,h,l,t=q;x0=(x*sx+track*i)*size+l*size*sx;y0=t*size*sy;B.append((x0,y0,x0+w/f.em*size*sx,y0+h/f.em*size*sy,ax/f.AW,ay/f.AH,(ax+w)/f.AW,(ay+h)/f.AH));C.append(c)
        s.b=np.array(B,'f8').reshape(-1,8);s.c=C;s.n=len(B)
VS_T='''in vec4 p;in vec2 uv;in vec4 c;in vec4 e;out vec2 u;out vec4 cc;out vec4 ee;out vec2 sp;void main(){u=uv;cc=c;ee=e;gl_Position=p;sp=(p.xy/p.w)*vec2(540.,-960.)+vec2(540.,960.);}'''
P_txt=prog(VS_T,'''in vec2 u;in vec4 cc;in vec4 ee;in vec2 sp;out vec4 o;layout(binding=0) uniform sampler2D a;uniform vec4 sw;/*sweep pos,width,gain,angle*/uniform vec3 swc;
void main(){float m=ee.z>.02?textureLod(a,u,ee.z).r:texture(a,u,-.35).r;m*=smoothstep(ee.x-.7,ee.x+.7,sp.y)*(1.-smoothstep(ee.y-.7,ee.y+.7,sp.y));vec3 c=cc.rgb;if(sw.z>0.){float x=(sp.x+sp.y*sw.w-sw.x)/sw.y;c+=swc*sw.z*exp(-x*x);}float al=m*cc.a;o=vec4(c*al,al*(1.-ee.w));}''',False)
P_txtw=prog(VS_T,'''in vec2 u;in vec4 cc;in vec4 ee;in vec2 sp;out vec4 o;layout(binding=0) uniform sampler2D a;void main(){float m=ee.z>.02?textureLod(a,u,ee.z).r:texture(a,u,-.35).r;m*=smoothstep(ee.x-.7,ee.x+.7,sp.y)*(1.-smoothstep(ee.y-.7,ee.y+.7,sp.y));float al=m*cc.a;if(al<.004)discard;o=vec4(cc.rgb*al,al);}''',False)
_tb=ctx.buffer(reserve=6*14*4*400,dynamic=True);_tv={}
def glyphs(line,x,y,col=(1,1,1),a=1.,s=1.,rot=0.,per=None,clip=None,align=0.,mat=None,lod=0.,add=0.,sweep=None,world=None,z=None,pivot=None,t=0.):
    """draw a line at x,y (baseline). per(i,n)->dict(dx,dy,s,sx,sy,rot,a,lod,ry,rx,col) animates single letters. world=4x4 places pixels*world in 3d"""
    if line.n==0 or a<=0:return
    b=line.b;n=line.n;ox=-line.w*align;V=np.empty((n*6,14),'f4');oi=[(0,0),(1,0),(1,1),(0,0),(1,1),(0,1)];px,py=pivot if pivot else (ox+line.w/2,-line.cap/2)
    cr,sr=math.cos(rot),math.sin(rot);y0c,y1c=clip if clip else (-1e4,1e4);v=0
    for i in range(n):
        q=per(i,n) if per else {}
        if q is None:continue
        ga=a*q.get('a',1.)
        if ga<=0:continue
        x0,y0,x1,y1=b[i,:4];x0+=ox;x1+=ox;cx,cy=(x0+x1)/2,-line.cap/2;gs=q.get('s',1.);sx,sy=gs*q.get('sx',1.),gs*q.get('sy',1.);gr=q.get('rot',0.);cc,ss=math.cos(gr),math.sin(gr);ry,rx=q.get('ry',0.),q.get('rx',0.);c=q.get('col',col);gl_=q.get('lod',lod);py0=q.get('py');cy=cy if py0 is None else py0
        for k,(ix,iy) in enumerate(oi):
            X=(x1 if ix else x0)-cx;Y=(y1 if iy else y0)-cy;X*=sx;Y*=sy;Z=0.
            if ry:X,Z=X*math.cos(ry),X*math.sin(ry)
            if rx:Y,Z=Y*math.cos(rx),Z+Y*math.sin(rx)
            if ry or rx:pw=1/(1+Z/1500.);X*=pw;Y*=pw
            X,Y=X*cc-Y*ss+cx+q.get('dx',0.),X*ss+Y*cc+cy+q.get('dy',0.)
            X,Y=(X-px)*s,(Y-py)*s;X,Y=X*cr-Y*sr+px+x,X*sr+Y*cr+py+y
            if world is not None:P=world@np.array([X,-Y,0.,1.])
            else:P=(X/W*2-1,1-Y/H*2,0. if z is None else z,1.)
            V[v]=(*P,b[i,6] if ix else b[i,4],b[i,7] if iy else b[i,5],*c,ga,y0c,y1c,gl_,add);v+=1
    if not v:return
    p=P_txtw if world is not None else P_txt;_tb.orphan();_tb.write(V[:v].tobytes())
    if p not in _tv:_tv[p]=ctx.vertex_array(p,[(_tb,'4f 2f 4f 4f','p','uv','c','e')])
    if sweep:setu(p,sw=sweep[0],swc=sweep[1])
    elif 'sw' in p:p['sw'].value=(0,1,0,0)
    line.f.tex().use(0)
    if z is not None:ctx.enable(mgl.DEPTH_TEST);ctx.depth_func='<'
    _tv[p].render(mgl.TRIANGLES,vertices=v)
    if z is not None:ctx.disable(mgl.DEPTH_TEST)
P_scr=prog(FSV,'in vec2 u;out vec4 o;uniform vec4 r;uniform vec4 c;uniform float sf;void main(){vec2 p=vec2(u.x*1080.,(1.-u.y)*1920.);vec2 d=max(max(r.xy-p,p-r.zw),0.);float a=exp(-dot(d,d)/(sf*sf));o=vec4(c.rgb*c.a*a,c.a*a);}',False)
def scrim(x0,y0,x1,y1,a=.6,soft=160.,col=(0,0,0)):
    if a>0:setu(P_scr,r=(x0,y0,x1,y1),c=(*col,a),sf=soft);full(P_scr)
P_pan=prog("""in vec2 p;uniform mat4 M;out vec2 q;uniform vec2 ex;void main(){q=p*ex;gl_Position=M*vec4(q,0.,1.);}""","""in vec2 q;out vec4 o;uniform vec4 b;/*hw,hh,r,shadow*/uniform vec4 f0;uniform vec4 f1;uniform vec4 bd;/*border rgb,a*/uniform float bw;uniform float tx;uniform vec4 tr;layout(binding=0) uniform sampler2D T;uniform float al;uniform vec4 glw;
float sd(vec2 p,vec2 h,float r){vec2 d=abs(p)-h+r;return min(max(d.x,d.y),0.)+length(max(d,0.))-r;}
void main(){float d=sd(q,b.xy,b.z);float w=max(fwidth(d),.6);float a=1.-smoothstep(-w*.5,w*.5,d);vec4 c=mix(f0,f1,clamp(q.y/b.y*.5+.5,0.,1.));vec3 col=c.rgb;float ca=c.a;
 if(tx>0.){vec2 u=(q-tr.xy)/tr.zw*.5+.5;vec4 t=texture(T,u,-.5);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){col=mix(col,t.rgb,t.a*tx);ca=mix(ca,1.,t.a*tx);}}
 float e=1.-smoothstep(bw-w*.5,bw+w*.5,-d);col=mix(col,bd.rgb,e*bd.a);ca=mix(ca,1.,e*bd.a);
 float hl=exp(-pow((q.y+b.y-3.)/10.,2.))*step(d,0.)*.10*c.a;col+=hl;
 float sa=b.w>0.?exp(-max(sd(q-vec2(0.,b.w*.35),b.xy,b.z),0.)/(b.w*.5))*.55*(1.-a):0.;float A=ca*a;vec3 g=glw.rgb*glw.a*exp(-max(d,0.)/26.)*(1.-a);o=vec4(col*A,A+sa*(1.-A))*al+vec4(g*al,0.);}""",False)
_q4=ctx.buffer(np.array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1],'f4').tobytes());_pv=ctx.vertex_array(P_pan,[(_q4,'2f','p')])
def panel(x,y,w,h,r=24,fill=(.08,.09,.11,.8),fill2=None,border=(1,1,1,.18),bw=1.6,shadow=40.,a=1.,s=1.,rot=0.,tex=None,trect=None,world=None,glow=(1,1,1,0.),ry=0.,z=None):
    """rounded card centred at x,y (pixels); world = 4x4 that maps pixel units to clip space"""
    if a<=0:return
    m=70.
    if world is None:
        A=np.eye(4);cr,sr=math.cos(rot)*s,math.sin(rot)*s;A[:2,:2]=[[cr,-sr],[sr,cr]];A[0,3]=x;A[1,3]=y
        if ry:
            c_,s_=math.cos(ry),math.sin(ry);Pp=np.eye(4);Pp[3,2]=1/1700.;Rm=np.eye(4);Rm[0,0]=c_;Rm[2,0]=s_;B=np.array([[2/W,0,0,-1.],[0,-2/H,0,1.],[0,0,0,0.],[0,0,0,1.]]);Tc=np.eye(4);Tc[0,3]=x;Tc[1,3]=y;L=np.eye(4);L[:2,:2]=A[:2,:2];M=B@Tc@Pp@Rm@L
        else:M=np.array([[2/W,0,0,-1.],[0,-2/H,0,1.],[0,0,0,0.],[0,0,0,1.]])@A
        if z is not None:M[2,:]=M[3,:]*z
    else:M=world
    P_pan['M'].write(gl(M));setu(P_pan,ex=(w/2+m,h/2+m),b=(w/2,h/2,min(r,h/2,w/2),shadow),f0=fill,f1=fill2 or fill,bd=border,bw=bw,tx=0. if tex is None else 1.,al=a,glw=glow)
    if tex is not None:tex.use(0);t=trect or (0,0,w/2,h/2);setu(P_pan,tr=t)
    if z is not None:ctx.enable(mgl.DEPTH_TEST);ctx.depth_func='<'
    _pv.render(mgl.TRIANGLES)
    if z is not None:ctx.disable(mgl.DEPTH_TEST)
def save(im,path,q=90):cv2.imwrite(path,im[:,:,::-1],[1,q])
