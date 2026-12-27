from eng import *
import cv2
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.basePen import decomposeQuadraticSegment
import shapely.geometry as sg,shapely.ops as so,shapely.affinity as sa,mapbox_earcut as me
from scipy.spatial import Voronoi
# ================================================================ environments painted like a photo studio
def dirs(w=1024,h=512):
    u=(np.arange(w)+.5)/w;v=(np.arange(h)+.5)/h;a=(u-.5)*2*np.pi;b=v*np.pi;A,B=np.meshgrid(a,b);return np.stack([np.cos(A)*np.sin(B),np.cos(B),np.sin(A)*np.sin(B)],-1).astype('f4')
DR=dirs()
def ss(a,b,x):x=np.clip((x-a)/(b-a),0,1);return x*x*(3-2*x)
def box(E,az,el,w,h,col,soft=.12,grad=0.,roll=0.):
    """rectangular softbox: azimuth from the camera side (0 = behind the camera, +z), elevation, half sizes in tangent units"""
    a,e=rad(az),rad(el);c=np.array([math.sin(a)*math.cos(e),math.sin(e),math.cos(a)*math.cos(e)]);r=norm(np.cross((0,1,0),c)) if abs(el)<89 else np.array([1.,0,0]);u=np.cross(c,r)
    if roll:cr,sr=math.cos(rad(roll)),math.sin(rad(roll));r,u=r*cr+u*sr,u*cr-r*sr
    z=DR@c.astype('f4');z_=np.maximum(z,1e-3);x=(DR@r.astype('f4'))/z_;y=(DR@u.astype('f4'))/z_
    m=(1-ss(w*(1-soft),w*(1+soft),np.abs(x)))*(1-ss(h*(1-soft),h*(1+soft),np.abs(y)))*(z>0);m=m*(1+grad*np.clip(y/h,-1,1));E+=m[...,None]*np.asarray(col,'f4')
def envtex(E):
    h,w=E.shape[:2];r4=lambda a:np.ascontiguousarray(np.concatenate([a,np.ones_like(a[...,:1])],-1).astype('f4')).tobytes();t=ctx.texture((w,h),4,r4(E),dtype='f4');t.build_mipmaps();cur=E.astype('f4')
    for l in range(1,int(math.log2(w))+1):
        wl,hl=max(1,w>>l),max(1,h>>l);p=np.concatenate([cur[:,-w//4:],cur,cur[:,:w//4]],1);s=1.05*2**l*.8;b=cv2.GaussianBlur(p,(0,0),max(s,.1),borderType=cv2.BORDER_REPLICATE)[:,w//4:w//4+w] if l<7 else np.broadcast_to(cur.mean((0,1),keepdims=True),cur.shape).copy()
        t.write(r4(cv2.resize(b,(wl,hl),interpolation=cv2.INTER_AREA).reshape(hl,wl,3)),level=l)
    t.filter=(mgl.LINEAR_MIPMAP_LINEAR,mgl.LINEAR);t.repeat_x=True;t.repeat_y=False;return t
def env_dark():
    E=np.zeros((512,1024,3),'f4');y=DR[...,1:2];E+=np.array([.010,.014,.022])*(0.6+.8*np.clip(y+.2,0,1));box(E,-62,18,.28,1.5,(2.6,3.2,4.2),.25,.3);box(E,70,24,.16,1.2,(5.2,3.5,1.9),.25,.2);box(E,0,78,1.4,.22,(2.2,2.3,2.5),.3);box(E,176,8,1.2,.5,(1.6,1.15,.7),.6);box(E,22,34,.05,.9,(3.,3.,3.2),.4,0,18);return envtex(E)
# ================================================================ meshes
class Mesh:
    def __init__(s,v,f,fmt='3f 3f 2f',names=('pos','nor','uv'),dyn=False):
        s.v=ctx.buffer(np.ascontiguousarray(v,'f4').tobytes(),dynamic=dyn);s.i=ctx.buffer(np.ascontiguousarray(f,'i4').tobytes());s.fmt=fmt;s.names=names;s.c={}
    def vao(s,p):
        if p not in s.c:
            fm=[];nm=[]
            for f,n in zip(s.fmt.split(),s.names):
                if n in p:fm.append(f);nm.append(n)
                else:fm.append(f'{int(f[:-1])*4}x')
            s.c[p]=ctx.vertex_array(p,[(s.v,' '.join(fm),*nm)],s.i,index_element_size=4)
        return s.c[p]
    def draw(s,p):s.vao(p).render(mgl.TRIANGLES)
def quadmesh(x0,z0,x1,z1,y=0.):
    v=np.array([[x0,y,z0,0,1,0,0,0],[x1,y,z0,0,1,0,1,0],[x1,y,z1,0,1,0,1,1],[x0,y,z1,0,1,0,0,1]],'f4');return Mesh(v,[[0,2,1],[0,3,2]])
def rbox(k=4):
    lst=[(-1,math.pi/4*(1-i/(k-1))) for i in range(k)]+[(1,math.pi/4*i/(k-1)) for i in range(k)];S=[];N=[];F=[]
    for ax in range(3):
        for sg_ in(-1,1):
            o=len(S);n=len(lst)
            for (sa_,a) in lst:
                for (sb,b) in lst:
                    s=np.zeros(3);d=np.zeros(3);s[ax]=sg_;d[ax]=sg_;p,q=(ax+1)%3,(ax+2)%3;s[p]=sa_;s[q]=sb;d[p]=sa_*math.tan(a);d[q]=sb*math.tan(b);S.append(s);N.append(norm(d))
            for i in range(n-1):
                for j in range(n-1):
                    a,b,c,d=o+i*n+j,o+i*n+j+1,o+(i+1)*n+j+1,o+(i+1)*n+j;F+= [[a,d,c],[a,c,b]] if sg_>0 else [[a,c,d],[a,b,c]]
    return np.concatenate([np.array(S,'f4'),np.array(N,'f4')],1),np.array(F,'i4')
_rb=rbox();RBV=ctx.buffer(_rb[0].tobytes());RBI=ctx.buffer(_rb[1].tobytes())
def polys_of(path,text,height=1.,sy=1.,lang='ru',track=0.):
    """font outlines -> list of shapely polygons, one per letter, cap height = height, origin at left baseline"""
    f=TTFont(path);gs=f.getGlyphSet();go=f.getGlyphOrder();hf=hb.Font(hb.Face(hb.Blob.from_file_path(path)));b=hb.Buffer();b.add_str(text);b.direction='ltr';b.script='Cyrl';b.language=lang;hb.shape(hf,b,{});x=0;out=[];cap=f['OS/2'].sCapHeight;k=height/cap
    for i,p in zip(b.glyph_infos,b.glyph_positions):
        pen=DecomposingRecordingPen(gs);gs[go[i.codepoint]].draw(pen);cs=[];cur=[]
        for op,a in pen.value:
            if op=='moveTo':cur=[a[0]]
            elif op=='lineTo':cur.append(a[0])
            elif op=='qCurveTo':
                p0=cur[-1]
                for c,e in decomposeQuadraticSegment(a):
                    for t in np.linspace(0,1,9)[1:]:cur.append(((1-t)**2*p0[0]+2*t*(1-t)*c[0]+t*t*e[0],(1-t)**2*p0[1]+2*t*(1-t)*c[1]+t*t*e[1]))
                    p0=e
            elif op=='curveTo':
                p0,c1,c2,e=cur[-1],*a
                for t in np.linspace(0,1,13)[1:]:cur.append(tuple((1-t)**3*p0[j]+3*t*(1-t)**2*c1[j]+3*t*t*(1-t)*c2[j]+t**3*e[j] for j in(0,1)))
            elif op in('closePath','endPath'):
                if len(cur)>2:cs.append(cur)
        P=None
        if cs:
            ar=[.5*sum(a[0]*b_[1]-b_[0]*a[1] for a,b_ in zip(c,c[1:]+c[:1])) for c in cs];sg0=np.sign(ar[int(np.argmax(np.abs(ar)))]);P=so.unary_union([sg.Polygon(c).buffer(0) for c,a in zip(cs,ar) if a*sg0>0]);H=[sg.Polygon(c).buffer(0) for c,a in zip(cs,ar) if a*sg0<0]
            if H:P=P.difference(so.unary_union(H))
        if P is not None and not P.is_empty:out.append(sa.affine_transform(P,[k,0,0,k*sy,(x+p.x_offset)*k,0]))
        x+=p.x_advance+track*cap
    return out,x*k
def tri2d(P):
    rs=[np.array(P.exterior.coords)[:-1]]+[np.array(r.coords)[:-1] for r in P.interiors];v=np.vstack(rs);e=np.cumsum([len(r) for r in rs]).astype('u4');return v,me.triangulate_float64(v,e).reshape(-1,3)
def prism(P,z0,z1,smooth=35):
    """flat extrusion: pos3 nor3 kind1; kind 0 = faces, 1 = cut sides"""
    V=[];F=[];n=0
    if P.area<1e-9:return np.zeros((0,7)),np.zeros((0,3),'i4')
    P=sg.polygon.orient(P);v,f=tri2d(P);m=len(v);A=np.zeros((m,7));A[:,:2]=v;A[:,2]=z1;A[:,5]=1;B=A.copy();B[:,2]=z0;B[:,5]=-1
    a,b,c=v[f[0,0]],v[f[0,1]],v[f[0,2]];cw=((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))<0
    if cw:f=f[:,::-1]
    V+=[A,B];F+=[f,f[:,::-1]+m];n=2*m
    for r in [P.exterior]+list(P.interiors):
        q=np.array(r.coords)[:-1];k=len(q);d=np.roll(q,-1,0)-q;L=np.linalg.norm(d,axis=1)+1e-12;nn=np.stack([d[:,1]/L,-d[:,0]/L],1);pr=np.roll(nn,1,0);co=(nn*pr).sum(1)>math.cos(rad(smooth));av=nn+pr;av/=np.linalg.norm(av,axis=1,keepdims=True)+1e-12;ns=np.where(co[:,None],av,nn);ne=np.where(np.roll(co,-1)[:,None],np.roll(av,-1,0),nn);j=np.roll(np.arange(k),-1);S=np.zeros((4*k,7));S[:,6]=1
        S[0::4,:2]=q;S[1::4,:2]=q[j];S[2::4,:2]=q[j];S[3::4,:2]=q;S[0::4,2]=z0;S[1::4,2]=z0;S[2::4,2]=z1;S[3::4,2]=z1;S[0::4,3:5]=ns;S[3::4,3:5]=ns;S[1::4,3:5]=ne;S[2::4,3:5]=ne
        i=np.arange(k)*4+n;F.append(np.concatenate([np.stack([i,i+1,i+2],1),np.stack([i,i+2,i+3],1)]));V.append(S);n+=4*k
    return np.vstack(V),np.vstack(F).astype('i4')
# ================================================================ programs
P_slab=prog('''in vec3 s;in vec3 n;in vec4 i0;in vec4 i1;in vec4 i2;in vec4 i3;out vec3 P;out vec3 N;out vec3 lp;out vec3 ln;flat out vec4 a1;flat out vec4 a2;flat out vec4 a3;
void main(){vec3 h=i1.xyz;float r=min(i1.w,min(h.x,min(h.y,h.z)));lp=s*(h-r)+n*r;ln=n;float c=cos(i0.w),k=sin(i0.w);mat3 R=mat3(c,0,-k,0,1,0,k,0,c);P=R*lp+i0.xyz;N=R*n;a1=i1;a2=i2;a3=i3;vec3 q=P;q.y*=env.w;gl_Position=VP*vec4(q,1.);gl_ClipDistance[0]=P.y+.001;}''',
'''in vec3 P;in vec3 N;in vec3 lp;in vec3 ln;flat in vec4 a1;flat in vec4 a2;flat in vec4 a3;out vec4 o;layout(binding=5) uniform sampler2D laT;uniform vec4 lab;uniform vec4 labE;
void main(){vec3 n=normalize(N),eye=cam.xyz;eye.y*=env.w;vec3 V=normalize(eye-P);float D=dot(eye-P,eye-P);D=sqrt(D);vec2 q=lp.xy/a1.xy;vec2 e=a1.xy-abs(lp.xy);float bz=min(e.x,e.y);float fr=smoothstep(.985,.995,ln.z);
 vec3 R=reflect(-V,n);float nv=max(dot(n,V),0.);float F=.045+.955*pow(1.-nv,5.);float rg=.06;vec3 c=vec3(0.);
 vec3 sp=spotL(P)*max(dot(n,-spD.xyz),0.)*shad(P);
 float scr=fr*smoothstep(.085,.10,bz);float on=a2.y;
 vec3 base=vec3(.010,.011,.013);base+=.018*vn(lp.xy*vec2(1.3,.7)+a2.w*7.)*vec3(.7,.8,1.);
 if(a2.z>0.&&fr>.5){vec2 u=vec2(lp.x/a1.x,lp.y/a1.x)*lab.xy+vec2(.5,.5+lab.z);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float m=texture(laT,vec2(u.x,1.-u.y)).r;base+=vec3(.16,.165,.18)*m*lab.w;c+=labE.rgb*m*labE.w;}}
 c+=base*(sp*2.2+amb.rgb*(.6+.4*n.y)+vec3(.004,.005,.008));
 vec3 rf=envm(R,rg);c+=rf*(1.-fr)*(1.-abs(ln.z))*.22;rf*=(R.y<0.?.25:1.)*mix(.30,.05,step(.01,on));if(D<60.&&misc.z>0.)rf+=litS(P,R,rg);c+=rf*F;
 if(scr>0.&&on>0.&&a2.x>=0.){vec2 u=vec2(lp.x,-lp.y)/(a1.xy-.09)*.5+.5;float fw=log2(max(length(fwidth(u)*vec2(720.,1296.)),1.));vec3 t=site(vec3(u,a2.x),clamp(fw-.6,0.,8.));float sc=1.+.06*sin(u.y*900.);c+=t*on*scr*a3.w*mix(1.,.82,pow(1.-nv,2.));}
 if(on<0.&&scr>0.)c+=a3.rgb*(-on)*scr;
 o=vec4(c,env.w<0.?P.y:D);}''')
P_floor=prog('''in vec3 pos;in vec3 nor;in vec2 uv;out vec3 P;uniform vec3 off;void main(){P=pos+off;gl_Position=VP*vec4(P,1.);}''',
'''in vec3 P;out vec4 o;uniform vec4 fl;/*reflect,rough,albedo,wet*/uniform vec3 flc;uniform vec4 rg;/*light ring x,z,r,intensity*/uniform vec3 rgc;
void main(){vec3 V=normalize(cam.xyz-P);float D=length(cam.xyz-P);vec2 w=P.xz;float a=fbm(w*.11);float b=fbm(w*.9+9.);float fine=vn(w*7.);float wet=smoothstep(.30,.62,a+.25*(b-.5))*fl.w;
 float rough=mix(fl.y,.035,wet)+.10*fine*(1.-wet);
 vec2 e=vec2(.05,0.);float dm=1./(1.+D*.05);vec2 g=vec2(vn(w*2.3+cam.w*.05)-vn((w+e.xy)*2.3+cam.w*.05),vn(w*2.3+cam.w*.05)-vn((w+e.yx)*2.3+cam.w*.05))*mix(.10,.035,wet)*dm;vec3 N=normalize(vec3(g.x,1.,g.y));
 float nv=max(dot(N,V),0.);float F=.035+.965*pow(1.-nv,5.);F=mix(F,1.,.10)*mix(.55,1.,wet);
 vec2 su=gl_FragCoord.xy*res.zw;vec2 dis=g*vec2(.9,2.6)*(.35+.65*dm);vec4 r0=textureLod(refT,su+dis,1.);float hh=clamp(r0.a,0.,30.);float bl=rough*(1.6+hh*2.2)/(.25+D*.045);
 float lod=clamp(log2(1.+bl*26.),0.,6.);vec2 jt=(vec2(h12(gl_FragCoord.xy+rnd.xy*311.),h12(gl_FragCoord.yx+rnd.zw*171.))-.5)*bl*vec2(.010,.030);vec3 rf=textureLod(refT,su+dis+jt,lod).rgb;
 vec3 alb=flc*fl.z*(.55+.9*b)*mix(1.,.45,wet);vec3 sp=spotL(P)*shad(P);
 vec3 c=alb*(litD(P,vec3(0,1,0),0.)*2.4+sp+amb.rgb);c+=rf*F*fl.x;c+=sp*wet*.02;
 if(rg.w>0.){float d=length(w-rg.xy)-rg.z;c+=rgc*rg.w*(exp(-d*d*140.)*3.+exp(-abs(d)*3.2)*.10);}
 o=vec4(c,D);}''')
P_sky=prog('''in vec2 p;out vec2 u;void main(){u=p;gl_Position=vec4(p,.99999,1.);}''',
'''in vec2 u;out vec4 o;uniform mat4 iVP;uniform vec3 s0,s1,mt;uniform vec4 mk;/*elev scale, az offset, gain, stars*/layout(binding=4) uniform sampler2D moT;
void main(){vec4 q=iVP*vec4(u,1.,1.);vec3 d=normalize(q.xyz/q.w-cam.xyz);float el=d.y*env.w/max(length(d.xz),1e-3);float az=atan(d.x,-d.z)+mk.y;float e=max(el,0.);vec3 c=mix(s0,s1,1.-exp(-e*5.5));
 if(mk.w>0.){vec2 g=vec2(az*90.,el*90.);vec2 i=floor(g);float h=h12(i);vec2 f=fract(g)-.5-(vec2(h12(i+3.1),h12(i+7.7))-.5)*.7;c+=mk.w*step(.965,h)*exp(-dot(f,f)*160.)*(h-.96)*40.*smoothstep(.12,.5,el);}
 vec2 m=vec2(az/.7679+.5,1.-el*mk.x/.299);m.x=abs(fract(m.x*.5)*2.-1.);if(m.y<.999&&m.y>0.){vec4 t=textureLod(moT,m,.6);c=mix(c,t.rgb*mt*mk.z+s0*.55*smoothstep(.3,1.,m.y),t.a);}
 if(el<0.)c=s0;o=vec4(c,300.);}''')
P_std=prog('''in vec3 pos;in vec3 nor;in vec2 uv;uniform mat4 M;out vec3 P;out vec3 N;out vec2 U;out vec3 L;void main(){vec4 q=M*vec4(pos,1.);P=q.xyz;N=mat3(M)*nor;U=uv;L=pos;q.y*=env.w;gl_Position=VP*q;gl_ClipDistance[0]=P.y+.002;}''',
'''in vec3 P;in vec3 N;in vec2 U;in vec3 L;out vec4 o;uniform vec4 base;/*rgb,metal*/uniform vec4 mat_;/*rough,rim,brush,alpha*/uniform vec3 emi;uniform float occ;
void main(){vec3 eye=cam.xyz;eye.y*=env.w;vec3 n=normalize(N),V=normalize(eye-P);if(dot(n,V)<0.)n=-n;float D=length(eye-P);
 if(mat_.z>0.){float a=atan(L.y,L.x)*0.+length(L.xy)*90.;float g=vn(vec2(a,L.z*3.)+rnd.xy*0.)-.5;float g2=h12(floor(vec2(length(L.xy)*420.,1.)))-.5;vec3 rd=normalize(vec3(normalize(L.xy+1e-5),0.));n=normalize(n+(mat3(1.)*rd)*(g*.10+g2*.10+(rnd.x-.5)*.22)*mat_.z);}
 vec3 R=reflect(-V,n);float nv=max(dot(n,V),0.);vec3 F0=mix(vec3(.04),base.rgb,base.w);vec3 F=F0+(max(vec3(1.-mat_.x),F0)-F0)*pow(1.-nv,5.);
 float fo=R.y<0.?mix(1.,.35,smoothstep(0.,-.35,R.y)):1.;vec3 c=(envm(R,mat_.x)*fo*mix(1.,occ,.6)+litS(P,R,mat_.x))*F;
 vec3 sp=spotL(P)*shad(P);c+=base.rgb*(1.-base.w)*(litD(P,n,.1)*2.4+envm(n,.95)*.8*occ+amb.rgb+sp*max(dot(n,-spD.xyz),0.));
 c+=sp*F*pow(max(dot(R,-spD.xyz),0.),60./(1.+mat_.x*20.))*3.;
 if(mat_.y>0.){int k=int(amb.w);for(int i=0;i<k;i++){vec3 l=Lp[i].xyz-P;float d2=dot(l,l);l*=inversesqrt(d2);c+=Lc[i].rgb*mat_.y*pow(1.-nv,3.)*max(dot(-V,l)*.7+.3,0.)*(4.*Lp[i].w*Ln[i].w)/(d2+8.);}}
 c+=emi;o=vec4(c,env.w<0.?P.y:D);}''')
P_glass=prog('''in vec3 pos;in vec3 nor;in vec3 rest;uniform mat4 M;out vec3 P;out vec3 N;out vec3 Q;void main(){vec4 q=M*vec4(pos,1.);P=q.xyz;N=mat3(M)*nor;Q=rest;q.y*=env.w;gl_Position=VP*q;gl_ClipDistance[0]=P.y+.002;}''',
'''in vec3 P;in vec3 N;in vec3 Q;out vec4 o;uniform vec4 bl;/*backlight xyz, size*/uniform vec4 blc;/*rgb, intensity*/uniform vec4 tn;/*tint, screen on*/uniform vec4 uvm;uniform float lay;uniform float dark;layout(binding=6) uniform sampler2D icT;
void main(){vec3 eye=cam.xyz;eye.y*=env.w;vec3 n=normalize(N),V=normalize(eye-P);if(dot(n,V)<0.)n=-n;float D=length(eye-P);vec3 R=reflect(-V,n);float nv=max(dot(n,V),0.);float F=.05+.95*pow(1.-nv,5.);
 vec2 off=P.xy+n.xy*1.6-V.xy*.8;float d=length((off-bl.xy)*vec2(1.,.8));float g=exp(-d*d/(bl.w*bl.w));float ns=texture(icT,Q.xy*.115+n.xy*.05).r;
 vec3 li=blc.rgb*blc.w;vec3 body=tn.rgb*li*(.012+g*(.03+.62*ns*ns))*(.22+.85*pow(abs(n.z),1.8));vec3 cut=li*(.07+.42*g)*(.55+.9*ns)+vec3(.006,.010,.017);
 vec3 c=mix(body,cut,Q.z);float ev=.25+.75*min(blc.w,1.);c+=envm(R,.015)*F*.8*mix(vec3(1.),blc.rgb,.6);c+=envm(refract(-V,n,.75),.10)*blc.rgb*.045*ev*(1.-Q.z);
 if(tn.w>0.){vec2 u=Q.xy*uvm.xy+uvm.zw;if(u.x>.008&&u.x<.992&&u.y>.005&&u.y<.995&&abs(N.z)>.5&&Q.z<.5)c=mix(c,site(vec3(u.x,1.-u.y,lay),clamp(log2(max(length(fwidth(u)*vec2(720.,1296.)),1.))-.6,0.,8.))*1.55+envm(R,.03)*F*.08,tn.w);}
 c*=1.-dark;o=vec4(c,env.w<0.?P.y:D);}''')
P_man=prog('''in vec3 pos;in vec3 nor;out vec3 P;out vec3 N;void main(){P=pos;N=nor;vec3 q=P;q.y*=env.w;gl_Position=VP*vec4(q,1.);gl_ClipDistance[0]=P.y+.01;}''',
'''in vec3 P;in vec3 N;out vec4 o;uniform vec4 col;/*rgb emissive tint, amount*/
void main(){vec3 eye=cam.xyz;eye.y*=env.w;vec3 n=normalize(N),V=normalize(eye-P);if(dot(n,V)<0.)n=-n;float D=length(eye-P),nv=max(dot(n,V),0.);vec3 c=vec3(.020,.021,.024)*(litD(P,n,.15)*3.+amb.rgb);
 int k=int(amb.w);for(int i=0;i<k;i++){vec3 l=Lp[i].xyz-P;float d2=dot(l,l);l*=inversesqrt(d2);float fc=max(dot(-l,Ln[i].xyz),0.);c+=Lc[i].rgb*(pow(1.-nv,3.)*max(dot(n,l)*.6+.4,0.)*.9+.10*max(dot(n,l),0.))*fc*(4.*Lp[i].w*Ln[i].w)/(PI*d2+14.);}
 vec3 sp=spotL(P);c+=sp*(max(dot(n,-spD.xyz),0.)*.10+pow(1.-nv,2.5)*.20)*shad(P);
 c+=envm(reflect(-V,n),.5)*pow(1.-nv,4.)*.5;c=mix(c,col.rgb*(.30+1.3*pow(1.-nv,2.)+.25*max(dot(n,V),0.)),col.w);o=vec4(c,env.w<0.?P.y:D);}''')
P_dep=prog('in vec3 pos;uniform mat4 M;void main(){gl_Position=SM*M*vec4(pos,1.);}','out vec4 o;void main(){o=vec4(1.);}',False)
P_depi=prog('''in vec3 s;in vec3 n;in vec4 i0;in vec4 i1;void main(){vec3 h=i1.xyz;float r=min(i1.w,min(h.x,min(h.y,h.z)));vec3 lp=s*(h-r)+n*r;float c=cos(i0.w),k=sin(i0.w);gl_Position=SM*vec4(mat3(c,0,-k,0,1,0,k,0,c)*lp+i0.xyz,1.);}''','out vec4 o;void main(){o=vec4(1.);}',False)
P_spr=prog('''in vec4 a;in vec4 c;in vec2 k;out vec2 u;out vec4 cc;flat out float md;void main(){int v=gl_VertexID;vec2 q=vec2(v==1||v==2||v==4?1.:-1.,v==2||v==4||v==5?1.:-1.);if(v==3)q=vec2(-1.);u=q;cc=c;md=k.y;vec4 p=VP*vec4(a.x,a.y*env.w,a.z,1.);p.xy+=q*a.w*vec2(1.,res.x/res.y)*k.x;gl_Position=p;}''',
'''in vec2 u;in vec4 cc;flat in float md;out vec4 o;void main(){float r=length(u);float a=md<.5?exp(-r*r*5.):(1.-smoothstep(.86,1.,r))*(.75+.25*smoothstep(.55,.95,r));if(md>1.5)a=exp(-r*r*14.)+.35*exp(-abs(u.y)*26.)*exp(-u.x*u.x*3.);o=vec4(cc.rgb*cc.a*a,0.);}''')
# ================================================================ assets
SITES='raihotel_0 talyat_0 ayala_0 tri-a_0 mabdulkz_0 maestro_0 zoloto_0 zoloto_1 karaoke_0 otel_0 spa_0 parfum_0 tur_0 prokat_0 instrument_0 teplo_0 teplo_1 chasy_0 viza_0 sapfir_0 dverium_0 spina_0 shuby_0 magazin_0 karaoke_1 maestro_1 parfum_1 sapfir_1'.split()
LAY={n:i for i,n in enumerate(SITES)}
def load_sites():
    a=[];avg=[]
    for n in SITES:
        im=cv2.imread(f'shots/{n}.jpg')[:,:,::-1];h,w=im.shape[:2];im=cv2.resize(im,(720,1296),interpolation=cv2.INTER_AREA);a.append(im);avg.append(((im/255.)**2.2).mean((0,1)))
    t=ctx.texture_array((720,1296,len(a)),3,np.ascontiguousarray(np.stack(a)).tobytes(),alignment=1);t.build_mipmaps();t.filter=(mgl.LINEAR_MIPMAP_LINEAR,mgl.LINEAR);t.repeat_x=t.repeat_y=False;return t,np.array(avg)
SITET,SAVG=load_sites()
def load_mountains():
    c='cache_mount.npz'
    if not os.path.exists(c):
        import bpy
        def rd(f):i=bpy.data.images.load(f);w,h=i.size;a=np.empty(w*h*4,'f4');i.pixels.foreach_get(a);return a.reshape(h,w,4)[::-1,:,:3].copy()
        P=rd('/home/claude/w/mt/plate.exr');Q=rd('/home/claude/w/mt/pos.exr');land=np.hypot(Q[...,0],Q[...,1])>5;P=P[:962];land=land[:962].astype('f4');dist=np.hypot(Q[...,0],Q[...,1])[:962]
        np.savez_compressed(c,P=P.astype('f2'),land=land.astype('f2'),dist=dist.astype('f2'),z=Q[:962,:,2].astype('f2'))
    z=np.load(c);return z['P'].astype('f4'),z['land'].astype('f4'),z['dist'].astype('f4'),z['z'].astype('f4')
MP,ML,MD,MZ=load_mountains()
_l=MP.mean(2,keepdims=True);_n=np.concatenate([_l*np.array([.55,.75,1.15],'f4')*.35+MP*.10,ML[...,None]],2);MOT=tex2(cv2.resize(_n.astype('f4'),(2048,758),interpolation=cv2.INTER_AREA).astype('f4'));MOT.repeat_x=False;MOT.repeat_y=False
ENV_D=env_dark()
FLOOR=quadmesh(-220,-260,220,60)
MAN=np.load('mesh/man.npz')
HF=TTFont;HEAD=Font('fonts/s/sofiaxc1000.ttf',620);SUB=Font('fonts/s/onest600.ttf',220);SUBB=Font('fonts/s/onest900.ttf',260) if os.path.exists('fonts/s/onest900.ttf') else SUB
def label_tex(txt,sy=1.25):
    l=Line(HEAD,txt,size=620,sy=sy);a=np.zeros((1024,1024),'u1');su=skia.Surface(1024,1024);c=su.getCanvas();c.clear(0);f=skia.Font(HEAD.tf,620);f.setEdging(skia.Font.Edging.kAntiAlias);w=l.w;k=min(1.,960/w);c.translate(512-w*k/2,512+l.cap*k/2);c.scale(k,k*sy);sh,_=HEAD.shape(txt);b=skia.TextBlobBuilder();b.allocRunPos(f,[g for g,_,_ in sh],[skia.Point(x*620,0) for _,_,x in sh]);c.drawTextBlob(b.make(),0,0,skia.Paint(Color=0xffffffff,AntiAlias=True));return tex2(su.makeImageSnapshot().toarray()[:,:,3].copy())
LAB_VY=label_tex('ВЫ')
def _ice():
    g=np.random.default_rng(12);N=1024;S=np.zeros((N,N),'f4')
    def nz(k,seed):
        r=np.random.default_rng(seed).random((k,k)).astype('f4');return cv2.resize(np.tile(r,(3,3)),(3*N,3*N),interpolation=cv2.INTER_CUBIC)[N:2*N,N:2*N]
    c=sum(nz(k,i+3)*a for i,(k,a) in enumerate([(3,.5),(6,.28),(12,.15),(24,.08)]));y,x=np.mgrid[:N,:N].astype('f4');wx,wy=nz(5,31)*150,nz(5,32)*150;rm=lambda a:cv2.remap(np.tile(a,(2,2)),(x+wx)%N,(y+wy)%N,cv2.INTER_LINEAR)
    v=sum(np.exp(-np.abs(rm(nz(k,s_))-.5)*w)*a for k,s_,w,a in((6,51,38,.6),(11,52,34,.35),(19,53,30,.22)));c=(c-c.min())/(c.max()-c.min());o=np.clip(.10+.62*c**1.6+.55*v*(.3+.7*c),0,1);return tex2((o*255).astype('u1'),True,True)
ICET=_ice()
# ---------------------------------------------------------------- people
class People:
    def __init__(s,lod='lo',cap=140):
        s.lod=lod;s.nv=MAN[f'walk_{lod}_p'].shape[1];s.f=MAN[f'{lod}_f'];s.cap=cap;idx=np.concatenate([s.f+i*s.nv for i in range(cap)]).astype('i4');s.v=ctx.buffer(reserve=s.nv*cap*24,dynamic=True);s.i=ctx.buffer(idx.tobytes());s.va=ctx.vertex_array(P_man,[(s.v,'3f 3f','pos','nor')],s.i,index_element_size=4);s.vd=None;s.n=0
    def pose(s,clip,ph):
        P=MAN[f'{clip}_{s.lod}_p'];N=MAN[f'{clip}_{s.lod}_n'];K=len(P);x=(ph%1)*K;i=int(x)%K;f=x-int(x);j=(i+1)%K;return P[i]*(1-f)+P[j]*f,N[i]*(1-f)+N[j]*f
    def set(s,L):
        """L: list of (x,z,yaw,phase,scale,clip)"""
        A=np.empty((len(L)*s.nv,6),'f4')
        for q,(x,z,yaw,ph,sc,clip) in enumerate(L[:s.cap]):
            p,n=s.pose(clip,ph);c,k=math.cos(yaw),math.sin(yaw);R=np.array([[c,0,-k],[0,1,0],[k,0,c]],'f4');a=A[q*s.nv:(q+1)*s.nv];a[:,:3]=(p*sc)@R;a[:,0]+=x;a[:,2]+=z;a[:,3:]=n@R
        s.n=min(len(L),s.cap);s.v.orphan();s.v.write(A[:s.n*s.nv].tobytes())
    def draw(s,col=(0,0,0,0)):
        if s.n:setu(P_man,col=col);s.va.render(mgl.TRIANGLES,vertices=s.n*len(s.f)*3)
    def depth(s):
        if not s.n:return
        if s.vd is None:s.vd=ctx.vertex_array(P_dep,[(s.v,'3f 12x','pos')],s.i,index_element_size=4)
        P_dep['M'].write(gl(np.eye(4)));s.vd.render(mgl.TRIANGLES,vertices=s.n*len(s.f)*3)
# ---------------------------------------------------------------- the night world
class Slabs:
    def __init__(s,cap=160):s.b=ctx.buffer(reserve=cap*64,dynamic=True);s.va=ctx.vertex_array(P_slab,[(RBV,'3f 3f','s','n'),(s.b,'4f 4f 4f 4f/i','i0','i1','i2','i3')],RBI,index_element_size=4);s.vd=ctx.vertex_array(P_depi,[(RBV,'3f 3f','s','n'),(s.b,'4f 4f 32x/i','i0','i1')],RBI,index_element_size=4)
    def set(s,A,eye=None):
        s.A=np.asarray(A,'f4').reshape(-1,16)
        if eye is not None:s.A=s.A[np.argsort(np.linalg.norm(s.A[:,[0,2]]-np.array([eye[0],eye[2]]),axis=1))]
        s.n=len(s.A);s.b.orphan();s.b.write(s.A.tobytes())
    lab=(.42,.42,0.,1.);labE=(1,1,1,0.)
    def draw(s):
        LAB_VY.use(5);setu(P_slab,lab=s.lab,labE=s.labE);s.va.render(mgl.TRIANGLES,instances=s.n)
    def depth(s):s.vd.render(mgl.TRIANGLES,instances=s.n)
def slab(x,z,w,h,yaw=0.,lay=-1,on=0.,d=.7,r=.10,label=0.,seed=0.,tint=(1,1,1),gain=1.5,y=None):
    """a monolith standing on the floor; w,h full size"""
    return [x,(h/2 if y is None else y),z,yaw,w/2,h/2,d/2,r,lay,on,label,seed,*tint,gain]
SL=Slabs()
def lights_from(A,focus,extra=(),n=10,gain=1.):
    L=[]
    for a in A:
        lay,on=int(a[8]),a[9]
        if on<=.01:continue
        c,s=math.cos(a[3]),math.sin(a[3]);nn=np.array([s,0,c]);p=np.array(a[:3])+nn*(a[6]+.02);col=SAVG[lay]*on*a[15]*gain*3.2 if lay>=0 else np.array(a[12:15])*(-on if on<0 else on)*gain
        d=np.linalg.norm(p-np.asarray(focus));L.append((float(col.sum()*a[4]*a[5]/(d*d+30)),(p,nn,float(a[4]),float(a[5]),col,lay)))
    L.sort(key=lambda q:-q[0]);return list(extra)+[q for _,q in L[:n-len(extra)]]
def clipd(on):
    (ctx.enable_direct if on else ctx.disable_direct)(0x3000)
class Night:
    last=None
    """draws floor, reflections, sky and whatever `things(pass)` puts on the floor"""
    def __init__(s,fl=(.92,.30,.09,.85),flc=(.8,.88,1.),s0=(.0045,.0065,.011),s1=(.0006,.0009,.002),mt=(1.,1.,1.),mk=(1.,0.,.16,.8)):s.fl=fl;s.flc=flc;s.s0=s0;s.s1=s1;s.mt=mt;s.mk=mk;s.ring=(0,0,1,0);s.rc=(1,1,1);s.floor=True;s.env=ENV_D
    def render(s,S,cam,things,shadow=None):
        P=cam.P(S.j)@cam.V()
        if shadow and S.spi>0:
            ctx.enable(mgl.DEPTH_TEST);ctx.disable(mgl.BLEND);upload(S,P,cam.eye);shF.use();shF.clear(depth=1.);shadow()
        s.env.use(0);SITET.use(3);shD.use(1);MOT.use(4);ICET.use(6)
        def bg(mir):
            ctx.disable(mgl.DEPTH_TEST);setu(P_sky,s0=s.s0,s1=s.s1,mt=s.mt,mk=s.mk);P_sky['iVP'].write(gl(np.linalg.inv(P)));full(P_sky);ctx.enable(mgl.DEPTH_TEST)
        ctx.disable(mgl.BLEND)
        # the mirror image is refreshed on every second sub-frame: it is blurred anyway
        key=(id(s),getattr(S,'base',S.t),S.k//2);fresh=Night.last!=key;Night.last=key
        if s.floor and s.fl[0]>0 and fresh:
            upload(S,P,cam.eye,-1.,(RW,RH));rfF.use();rfF.clear(0,0,0,0,depth=1.)
            e=np.array(cam.eye);ctx.disable(mgl.DEPTH_TEST);setu(P_skr,s0=s.s0,s1=s.s1,mt=s.mt,mk=s.mk);P_skr['iVP'].write(gl(np.linalg.inv(P)));full(P_skr);ctx.enable(mgl.DEPTH_TEST);clipd(True);things('ref');clipd(False);rfT.build_mipmaps()
        upload(S,P,cam.eye);scF.use();scF.clear(0,0,0,300.,depth=1.);bg(1.)
        if s.floor:rfT.use(2);setu(P_floor,fl=s.fl,flc=s.flc,rg=s.ring,rgc=s.rc,off=(cam.eye[0]*.0,0,0));FLOOR.draw(P_floor)
        things('main')
P_skr=prog('''in vec2 p;out vec2 u;void main(){u=p;gl_Position=vec4(p,.99999,1.);}''','''in vec2 u;out vec4 o;uniform mat4 iVP;uniform vec3 s0,s1,mt;uniform vec4 mk;layout(binding=4) uniform sampler2D moT;
void main(){vec4 q=iVP*vec4(u,1.,1.);vec3 d=normalize(q.xyz/q.w-cam.xyz);float el=-d.y/max(length(d.xz),1e-3);float az=atan(d.x,-d.z)+mk.y;float e=max(el,0.);vec3 c=mix(s0,s1,1.-exp(-e*5.5));vec2 m=vec2(az/.7679+.5,1.-el*mk.x/.299);m.x=abs(fract(m.x*.5)*2.-1.);if(m.y<.999&&m.y>0.){vec4 t=textureLod(moT,m,1.5);c=mix(c,t.rgb*mt*mk.z+s0*.55*smoothstep(.3,1.,m.y),t.a);}o=vec4(c,14.);}''')
class Sprites:
    def __init__(s,cap=6000):s.b=ctx.buffer(reserve=cap*40,dynamic=True);s.va=ctx.vertex_array(P_spr,[(s.b,'4f 4f 2f/i','a','c','k')])
    def draw(s,A):
        A=np.asarray(A,'f4').reshape(-1,10)
        if not len(A):return
        s.b.orphan();s.b.write(A.tobytes());fb=ctx.fbo;fb.depth_mask=False;ctx.enable(mgl.BLEND);ctx.blend_func=mgl.ONE,mgl.ONE;s.va.render(mgl.TRIANGLES,vertices=6,instances=len(A));fb.depth_mask=True;ctx.disable(mgl.BLEND)
SPR=Sprites()
def bevprism(polys,depth,b,m=4,ang=38):
    """bevelled extrusion with the same outline: pos3 nor3 kind1 (kind: 0 face, .5 bevel, 1 side)"""
    V=[];F=[];n=0;zt=depth/2
    for P0 in polys:
        for P in(P0.geoms if hasattr(P0,'geoms') else [P0]):
            P=sg.polygon.orient(P.simplify(1e-4));ins=[]
            for r in [P.exterior]+list(P.interiors):
                q=np.array(r.coords)[:-1];k=len(q);d=np.roll(q,-1,0)-q;L=np.linalg.norm(d,axis=1)+1e-12;nn=np.stack([d[:,1]/L,-d[:,0]/L],1);pr=np.roll(nn,1,0);bs=nn+pr;bl=np.linalg.norm(bs,axis=1,keepdims=True);bs=np.where(bl>1e-6,bs/np.maximum(bl,1e-6),nn);cs_=np.maximum((bs*nn).sum(1),.35);off=-bs/cs_[:,None]
                co=(nn*pr).sum(1)>math.cos(rad(ang));ns=np.where(co[:,None],bs,nn);ne=np.where(np.roll(co,-1)[:,None],np.roll(bs,-1,0),nn);j=np.roll(np.arange(k),-1);ins.append(q+off*b)
                lv=[(0.,-zt+b,0.,1.)] if False else []
                for a in np.linspace(-np.pi/2,0,m+1):lv.append((b*(1-math.cos(a)),-zt+b+b*math.sin(a),math.sin(a),math.cos(a)))
                for a in np.linspace(0,np.pi/2,m+1):lv.append((b*(1-math.cos(a)),zt-b+b*math.sin(a),math.sin(a),math.cos(a)))
                R=[]
                for (i_,z,nz,nr) in lv:
                    p=q+off*i_;A=np.zeros((2*k,7));A[0::2,:2]=p;A[1::2,:2]=p[j];A[:,2]=z;A[0::2,3:5]=ns*nr;A[1::2,3:5]=ne*nr;A[:,5]=nz;A[:,6]=1-abs(nz)*.5 if abs(nz)<.999 else .5;R.append(A)
                g=len(R)
                for A in R:V.append(A)
                e=np.arange(k)*2
                for h in range(g-1):
                    a0=n+h*2*k+e;b0=n+(h+1)*2*k+e;F.append(np.concatenate([np.stack([a0,a0+1,b0+1],1),np.stack([a0,b0+1,b0],1)]))
                n+=g*2*k
            Qs=P.buffer(-b*.985,join_style=2,mitre_limit=2.)
            for Q in(Qs.geoms if hasattr(Qs,'geoms') else [Qs]):
                if Q.is_empty or Q.area<1e-7:continue
                v,f=tri2d(Q);a_,b_,c_=v[f[0,0]],v[f[0,1]],v[f[0,2]]
                if ((b_[0]-a_[0])*(c_[1]-a_[1])-(b_[1]-a_[1])*(c_[0]-a_[0]))<0:f=f[:,::-1]
                A=np.zeros((len(v),7));A[:,:2]=v;A[:,2]=zt;A[:,5]=1;B=A.copy();B[:,2]=-zt;B[:,5]=-1;V+=[A,B];F+=[f+n,f[:,::-1]+n+len(v)];n+=2*len(v)
    return np.vstack(V),np.vstack(F).astype('i4')
