from sB import *
# ================================================================ bright studio: chrome zero, soft shadows
def env_bright(bg=(.92,.90,.86),fl=(.86,.83,.78),accent=(1.9,.95,.35),amb=1.):
    E=np.zeros((512,1024,3),'f4');y=DR[...,1:2];b=np.array(bg,'f4');f=np.array(fl,'f4');E+=np.where(y>0,b*(.62+.50*ss(0,.9,y)),f*(.95-.45*ss(0,-.9,y)))*amb
    box(E,-38,34,.75,.55,(3.4,3.35,3.2),.18,.25);box(E,58,22,.22,1.1,(2.4,2.35,2.3),.2,.3);box(E,0,86,1.6,1.1,(2.2,2.2,2.2),.25);box(E,128,16,.55,.9,accent,.35)
    # black flags give metal its drawing
    for az,el,w,h in((-78,6,.20,1.8),(24,8,.10,1.5),(92,4,.26,2.0),(-150,10,.5,1.2),(176,-6,.30,.7)):
        T_=np.zeros_like(E);box(T_,az,el,w,h,(1,1,1),.30);E=E*(1-.97*T_)
    T_=np.zeros_like(E);box(T_,-30,2,2.2,.055,(1,1,1),.4);E=E*(1-.85*T_);return envtex(E.astype('f4'))
def env_col(base,top,key,rimc,k=1.):
    """coloured world: base tone, brighter top, key softbox, rim cards"""
    E=np.zeros((512,1024,3),'f4');y=DR[...,1:2];E+=np.array(base,'f4')*(.5+.5*ss(-.6,.2,y))+np.array(top,'f4')*ss(.1,1.,y)
    box(E,-40,32,.62,.42,np.array(key)*k,.18,.25);box(E,62,18,.14,1.3,np.array(rimc)*k,.22,.3);box(E,0,84,1.2,.5,np.array(key)*.6*k,.3);box(E,-100,12,.18,1.4,np.array(rimc)*.6*k,.3);box(E,165,10,.7,.45,np.array(key)*.35*k,.4)
    for az,w in((20,.10),(-72,.12)):T_=np.zeros_like(E);box(T_,az,8,w,1.6,(1,1,1),.3);E=E*(1-.95*T_)
    return envtex(E.astype('f4'))
def _ringmesh(nu=260,nv=52):
    u=np.arange(nu+1)/nu*2*np.pi;v=np.arange(nv+1)/nv*2*np.pi;U,V=np.meshgrid(u,v,indexing='ij');a=np.stack([U,V],-1).reshape(-1,2).astype('f4');i,j=np.meshgrid(np.arange(nu),np.arange(nv),indexing='ij');q=(i*(nv+1)+j).ravel();F=np.concatenate([np.stack([q,q+nv+1,q+nv+2],1),np.stack([q,q+nv+2,q+1],1)]).astype('i4');return a,F
_ra,_rf=_ringmesh();RGV=ctx.buffer(_ra.tobytes());RGI=ctx.buffer(_rf.tobytes())
VS_RING='''in vec2 a;uniform mat4 M;uniform vec4 sh;/*a,b,n,arc*/uniform vec4 cr;/*rx,rz,m,arc0*/out vec3 P;out vec3 N;out vec2 U;out vec3 L;
float sp(float x,float p){return sign(x)*pow(max(abs(x),1e-6),p);}
vec2 cv(float u){return vec2(sh.x*sp(cos(u),2./sh.z),sh.y*sp(sin(u),2./sh.z));}
void main(){float u=cr.w+a.x*sh.w;vec2 c=cv(u),t=cv(u+.004)-cv(u-.004);t/=max(length(t),1e-7);vec2 n2=vec2(t.y,-t.x);if(dot(n2,c)<0.)n2=-n2;float cs=cos(a.y),sn=sin(a.y);vec2 q=vec2(cr.x*sp(cs,2./cr.z),cr.y*sp(sn,2./cr.z));vec2 g=vec2(sp(cs,2.-2./cr.z)/cr.x,sp(sn,2.-2./cr.z)/cr.y);g/=max(length(g),1e-6);
 vec3 p=vec3(c+n2*q.x,q.y),n=vec3(n2*g.x,g.y);L=p;vec4 w=M*vec4(p,1.);P=w.xyz;N=mat3(M)*n;U=a;'''
FS_MET='''in vec3 P;in vec3 N;in vec2 U;in vec3 L;out vec4 o;uniform vec4 base;/*rgb,metal*/uniform vec4 mt;/*rough,brush,env gain,floor mix*/uniform vec3 emi;uniform vec4 flr;/*floor rgb, height on*/uniform vec4 clr;/*coat*/
void main(){vec3 eye=cam.xyz;eye.y*=env.w;vec3 n=normalize(N),V=normalize(eye-P);if(dot(n,V)<0.)n=-n;float D=length(eye-P);
 if(mt.y>0.){vec2 rd=normalize(L.xy+1e-5);float g=vn(vec2(length(L.xy)*240.,3.))+.5*vn(vec2(length(L.xy)*610.,7.))-.75;n=normalize(n+vec3(rd,0.)*(g*.22+(rnd.x-.5)*.55)*mt.y);}
 vec3 R=reflect(-V,n);float nv=max(dot(n,V),0.);vec3 F0=mix(vec3(.045),base.rgb,base.w);vec3 F=F0+(max(vec3(1.-mt.x),F0)-F0)*pow(1.-nv,5.);
 vec3 r=envm(R,mt.x)*mt.z;if(flr.w>0.&&R.y<0.&&P.y>0.){float h=P.y/max(-R.y,.02);float k=exp(-h*.22)*smoothstep(0.,-.12,R.y);vec2 f=P.xz+R.xz*h;float ao=1.-.55*exp(-dot(f*vec2(.9,1.6),f*vec2(.9,1.6))*.8);r=mix(r,flr.rgb*ao,k*flr.w);}
 vec3 c=r*F;vec3 kd=base.rgb*(1.-base.w);vec3 kl=normalize(vec3(-.45,.75,.55));c+=kd*(envm(n,.95)*mt.z*.75+max(dot(n,kl),0.)*shad(P)*1.1*mt.z);
 if(clr.w>0.){float fc=.04+.96*pow(1.-nv,5.);c=mix(c,envm(R,.03)*mt.z,fc*clr.w);}
 c+=emi;o=vec4(c,env.w<0.?P.y:D);}'''
P_ring=prog(VS_RING+'w.y*=env.w;gl_Position=VP*w;gl_ClipDistance[0]=P.y+.003;}',FS_MET)
P_ringd=prog(VS_RING.replace('out vec3 P;out vec3 N;out vec2 U;out vec3 L;','').replace('L=p;vec4 w=M*vec4(p,1.);P=w.xyz;N=mat3(M)*n;U=a;','vec4 w=M*vec4(p,1.);')+'gl_Position=SM*w;}','out vec4 o;void main(){o=vec4(1.);}',False)
P_met=prog('''in vec3 pos;in vec3 nor;in vec2 uv;uniform mat4 M;out vec3 P;out vec3 N;out vec2 U;out vec3 L;void main(){vec4 w=M*vec4(pos,1.);P=w.xyz;N=mat3(M)*nor;U=uv;L=pos;w.y*=env.w;gl_Position=VP*w;gl_ClipDistance[0]=P.y+.003;}''',FS_MET)
_rv=ctx.vertex_array(P_ring,[(RGV,'2f','a')],RGI,index_element_size=4);_rd=ctx.vertex_array(P_ringd,[(RGV,'2f','a')],RGI,index_element_size=4)
P_cyc=prog('''in vec2 p;out vec2 u;void main(){u=p;gl_Position=vec4(p,.99999,1.);}''','''in vec2 u;out vec4 o;uniform mat4 iVP;uniform vec3 c0,c1,c2;/*floor, horizon, top*/uniform vec4 k;/*shadow,reflect,floor on,vignette*/uniform vec4 pl;/*pool x,z,r,gain*/uniform vec3 plc;uniform vec4 rg;uniform vec3 rgc;
void main(){vec4 q=iVP*vec4(u,1.,1.);vec3 d=normalize(q.xyz/q.w-cam.xyz);float e=d.y;vec3 bg=mix(c1,c2,smoothstep(0.,.55,e));vec3 c=bg;float D=80.;
 if(e<-1e-4&&k.z>0.){float t=-cam.y/e;vec3 P=cam.xyz+d*t;D=t;float f=1.-exp(-max(t-9.,0.)*.055);float s=mix(1.-k.x,1.,shad(P));vec3 fl=mix(c0,c1,smoothstep(0.,1.,length(P.xz)*.07));fl+=plc*pl.w*exp(-dot(P.xz-pl.xy,P.xz-pl.xy)/(pl.z*pl.z));float ff=.04+.96*pow(1.-max(-d.y,0.),5.);vec2 su=gl_FragCoord.xy*res.zw;vec4 r0=textureLod(refT,su,1.);float a=textureLod(refT,su,2.).a>0.?1.:0.;float hh=max(r0.a,0.);vec2 jt=(vec2(h12(gl_FragCoord.xy+rnd.xy*311.),h12(gl_FragCoord.yx+rnd.zw*171.))-.5)*(.004+.012*hh);vec4 rf=textureLod(refT,su+jt,clamp(.8+hh*1.1,0.,4.));float cov=clamp(rf.a*40.,0.,1.);
  c=fl*s;c=mix(c,rf.rgb,cov*k.y*(ff+.12)*exp(-hh*.35));if(rg.w>0.){float dd=length(P.xz-rg.xy)-rg.z;c+=rgc*rg.w*(exp(-dd*dd*40.)+.25*exp(-abs(dd)*3.));}c=mix(c,bg,f);}
 o=vec4(c,D);}''')
def draw_ring(M,a=.78,b=1.22,n=2.5,rx=.235,rz=.27,m=3.2,arc=1.,arc0=0.,base=(.96,.96,.97,1.),mt=(.035,0.,1.,0.),emi=(0,0,0),flr=(0,0,0,0),clr=(0,0,0,0)):
    P_ring['M'].write(gl(M));setu(P_ring,sh=(a,b,n,arc),cr=(rx,rz,m,arc0),base=base,mt=mt,emi=emi,flr=flr,clr=clr);_rv.render(mgl.TRIANGLES)
def depth_ring(M,a=.78,b=1.22,n=2.5,rx=.235,rz=.27,m=3.2,arc=1.,arc0=0.,**k):P_ringd['M'].write(gl(M));setu(P_ringd,sh=(a,b,n,arc),cr=(rx,rz,m,arc0));_rd.render(mgl.TRIANGLES)
def met(mesh,M,base=(.96,.96,.97,1.),mt=(.05,0.,1.,0.),emi=(0,0,0),flr=(0,0,0,0),clr=(0,0,0,0)):P_met['M'].write(gl(M));setu(P_met,base=base,mt=mt,emi=emi,flr=flr,clr=clr);mesh.draw(P_met)
def depth_mesh(mesh,M):P_dep['M'].write(gl(M));mesh.draw(P_dep)
def lathe(prof,seg=96,smooth=30):
    """profile [(r,z)...] turned around z"""
    p=np.array(prof,'f8');V=[];F=[];n=0
    for (r0,z0),(r1,z1) in zip(p[:-1],p[1:]):
        d=np.array([r1-r0,z1-z0]);L=np.hypot(*d)
        if L<1e-9:continue
        nr,nz=-d[1]/L*-1,d[0]/L*-1;a=np.arange(seg+1)/seg*2*np.pi;c,s=np.cos(a),np.sin(a)
        A=np.stack([r0*c,r0*s,np.full_like(a,z0),nr*c,nr*s,np.full_like(a,nz),a/6.283,np.full_like(a,r0)],1);B=np.stack([r1*c,r1*s,np.full_like(a,z1),nr*c,nr*s,np.full_like(a,nz),a/6.283,np.full_like(a,r1)],1);V+=[A,B];i=np.arange(seg);F.append(np.concatenate([np.stack([i,i+1,i+seg+2],1),np.stack([i,i+seg+2,i+seg+1],1)])+n);n+=2*(seg+1)
    return Mesh(np.vstack(V),np.vstack(F))
def arcp(cx,cz,r,a0,a1,k=8):return [(cx+r*math.cos(a),cz+r*math.sin(a)) for a in np.linspace(a0,a1,k)]
def mesh7(v,f):return Mesh(np.concatenate([v[:,:6],np.zeros((len(v),2))],1),f)
import pickle
_J=pickle.load(open('mesh/jobs.pkl','rb'));TEN=mesh7(*bevprism(_J['tenge'][0],.34,.034,4,40));STAR=mesh7(*bevprism(_J['star'][0],.34,.035,4,40));
def smooth_poly(P,sig=5.,n=420):
    from scipy.ndimage import gaussian_filter1d as gf
    def r_(c,k):
        q=np.array(c)[:-1];q=np.vstack([q,q[:1]]);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))];u=np.linspace(0,d[-1],k,endpoint=False);p=np.stack([np.interp(u,d,q[:,0]),np.interp(u,d,q[:,1])],1);return gf(p,sig,axis=0,mode='wrap')
    out=[]
    for g in(P.geoms if hasattr(P,'geoms') else [P]):
        L=g.exterior.length;out.append(sg.Polygon(r_(g.exterior.coords,n),[r_(h.coords,max(60,int(n*h.length/L))) for h in g.interiors if h.length>.3]))
    return so.unary_union([o.buffer(0) for o in out])
L888=mesh7(*bevprism([smooth_poly(p) for p in _J['l888'][0]],.16,.018,4,50))
class Studio:
    def __init__(s,envt,c0,c1,c2,shadow=.42,refl=.5):s.env=envt;s.c=(c0,c1,c2);s.k=[shadow,refl,1.,0.];s.pool=(0,0,3,0);s.pc=(1,1,1);s.rg=(0,0,1,0);s.rgc=(1,1,1);s.bg=None
    def render(s,S,cam,things,shadow,key=(-4.5,8.5,6.),focus=(0,1.2,0),size=3.4):
        P=cam.P(S.j)@cam.V();g=S.k%2
        # even sub-frames see the key light, odd ones a random patch of the big soft ceiling: together they make a real soft shadow
        j=[halton(S.k+1,2)-.5,halton(S.k+1,3)-.5];O=np.array(key,'f8')+np.array([j[0]*2.4,j[1]*.6,j[1]*2.4]) if g==0 else np.array([j[0]*16,7.5+3*abs(j[1]),j[1]*16])
        S.SM=ortho(-size,size,-size,size,.5,26)@look(O+np.array(focus)*[1,0,1],focus,up=(0,0,-1) if abs(O[0])+abs(O[2])<1.5 else (0,1,0));S.shb=5.;S.sho=.004
        ctx.enable(mgl.DEPTH_TEST);ctx.disable(mgl.BLEND);upload(S,P,cam.eye);shF.use();shF.clear(depth=1.);shadow()
        s.env.use(0);SITET.use(3);shD.use(1);MOT.use(4);ICET.use(6)
        if s.k[1]>0 and s.k[2]>0:upload(S,P,cam.eye,-1.,(RW,RH));rfF.use();rfF.clear(0,0,0,0,depth=1.);clipd(True);things('ref');clipd(False);rfT.build_mipmaps()
        upload(S,P,cam.eye);scF.use();scF.clear(0,0,0,80.,depth=1.);ctx.disable(mgl.DEPTH_TEST)
        if s.bg:s.bg(S,cam,P)
        else:
            rfT.use(2);P_cyc['iVP'].write(gl(np.linalg.inv(P)));setu(P_cyc,c0=s.c[0],c1=s.c[1],c2=s.c[2],k=s.k,pl=s.pool,plc=s.pc,rg=s.rg,rgc=s.rgc);full(P_cyc)
        ctx.enable(mgl.DEPTH_TEST);things('main')
BLKT=(.055,.056,.062);ORG=(1.,.42,.06)
# ---------------------------------------------------------------- looking through the zero into the next world
ptT,ptF=rt(W,H);P_port=prog('in vec4 q;void main(){gl_Position=q;}','out vec4 o;layout(binding=7) uniform sampler2D pT;uniform float k;void main(){vec4 c=texelFetch(pT,ivec2(gl_FragCoord.xy),0);o=vec4(c.rgb*k,c.a);}',False)
_pb=ctx.buffer(reserve=16*3*96,dynamic=True);_pva=ctx.vertex_array(P_port,[(_pb,'4f','q')])
def other(S,fn):
    """draw another scene at the same moment and keep its picture"""
    Q=newstate(S.t,S.k);Q.k=S.k;Q.j=S.j;Q.sub=S.sub;Q.base=S.base;Q.probe=False;c,L,ov=fn(Q);ctx.copy_framebuffer(ptF,scF);return L
def sel(u,a,b,n):c,s=np.cos(u),np.sin(u);return np.sign(c)*a*np.abs(c)**(2/n),np.sign(s)*b*np.abs(s)**(2/n)
def portal(S,cam,M,a,b,n,k=1.):
    u=np.linspace(0,2*np.pi,97);x,y=sel(u,a,b,n);P=np.stack([x,y,0*x,0*x+1],1);VPm=cam.P(S.j)@cam.V()@M;q=P@VPm.T;c0=np.broadcast_to(VPm@np.array([0,0,0,1.]),(96,4));t=np.stack([c0,q[:-1],q[1:]],1).reshape(-1,4);_pb.orphan();_pb.write(t.astype('f4').tobytes());ptT.use(7);setu(P_port,k=k);_pva.render(mgl.TRIANGLES)
# ---------------------------------------------------------------- printed cards
def sk(c,f,txt,x,y,size,col=(255,255,255),a=255,al=0.,sy=1.,tr=0.):
    sh,adv=f.shape(txt);w=(adv+tr*(len(sh)-1))*size;F=skia.Font(f.tf,size);F.setEdging(skia.Font.Edging.kAntiAlias);F.setSubpixel(True);F.setHinting(skia.FontHinting.kNone);b=skia.TextBlobBuilder();b.allocRunPos(F,[g for g,_,_ in sh],[skia.Point((q+tr*i)*size,0) for i,(_,_,q) in enumerate(sh)]);c.save();c.translate(x-w*al,y);c.scale(1,sy);c.drawTextBlob(b.make(),0,0,skia.Paint(Color=skia.Color(*col,a),AntiAlias=True));c.restore();return w
def ctex(w,h,draw,bg=(0,0,0,0)):
    su=skia.Surface(w,h);c=su.getCanvas();c.clear(skia.Color(*bg));draw(c);t=tex2(su.makeImageSnapshot().toarray()[:,:,[2,1,0,3]].copy())
    try:t.anisotropy=8.
    except Exception:pass
    return t
def rr(c,x,y,w,h,r,col,a=255,st=0):p=skia.Paint(Color=skia.Color(*col,a),AntiAlias=True);(p.setStyle(skia.Paint.kStroke_Style),p.setStrokeWidth(st)) if st else 0;c.drawRoundRect(skia.Rect.MakeXYWH(x,y,w,h),r,r,p)
def shot(c,name,x,y,w,h,r=0,crop=1.):
    im=cv2.cvtColor(cv2.imread(f'shots/{name}.jpg'),cv2.COLOR_BGR2RGBA);hh=int(min(im.shape[0],im.shape[1]*h/w));im=np.ascontiguousarray(im[:hh]);i=skia.Image.fromarray(im,colorType=skia.kRGBA_8888_ColorType);c.save();c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x,y,w,h),r,r),skia.ClipOp.kIntersect,True);c.drawImageRect(i,skia.Rect.MakeXYWH(x,y,w,h),skia.SamplingOptions(skia.FilterMode.kLinear,skia.MipmapMode.kLinear));c.restore()
def cardmesh(w,h,r,d=.12,b=.03):return mesh7(*bevprism([sg.box(-w/2+r,-h/2+r,w/2-r,h/2-r).buffer(r,quad_segs=14)],d,b,3,50))
FS_CARD='''in vec3 P;in vec3 N;in vec2 U;in vec3 L;out vec4 o;uniform vec4 base;uniform vec4 mt;/*rough,env,coat,emission*/uniform vec4 tx;/*hw,hh,on,texgain*/uniform vec4 em2;/*edge glow rgb,k*/layout(binding=7) uniform sampler2D T;uniform float fr;
void main(){vec3 eye=cam.xyz;eye.y*=env.w;vec3 n=normalize(N),V=normalize(eye-P);if(dot(n,V)<0.)n=-n;float D=length(eye-P);vec3 R=reflect(-V,n);float nv=max(dot(n,V),0.);vec3 a=base.rgb;float e=mt.w;
 if(tx.z>0.&&L.z>fr){vec4 t=texture(T,vec2(L.x/tx.x*.5+.5,.5-L.y/tx.y*.5));a=mix(a,lin(t.rgb)*tx.w,t.a);}
 vec3 kl=normalize(vec3(-.45,.75,.55));vec3 c=a*(envm(n,.95)*mt.y*.85+max(dot(n,kl),0.)*shad(P)*1.0*mt.y)+a*e;c+=envm(R,mt.x)*mt.y*(.04+.96*pow(1.-nv,5.))*mt.z;c+=em2.rgb*em2.w;o=vec4(c,env.w<0.?P.y:D);}'''
P_card=prog('''in vec3 pos;in vec3 nor;in vec2 uv;uniform mat4 M;out vec3 P;out vec3 N;out vec2 U;out vec3 L;void main(){vec4 w=M*vec4(pos,1.);P=w.xyz;N=mat3(M)*nor;U=uv;L=pos;w.y*=env.w;gl_Position=VP*w;gl_ClipDistance[0]=P.y+.003;}''',FS_CARD)
def card(mesh,M,wh=None,tex=None,base=(.9,.9,.92),mt=(.25,1.,1.,0.),tg=1.,edge=(0,0,0,0),fr=.0):
    P_card['M'].write(gl(M))
    if tex is not None:tex.use(7)
    setu(P_card,base=(*base,1),mt=mt,tx=((*wh,1.,tg) if tex is not None else (1,1,0,1)),em2=edge,fr=fr);mesh.draw(P_card)
def wtext(line,M,col,a=1.,per=None,align=.5,scale=1/270.,x=0,y=0,S=None,cam=None):
    """type that stands inside the 3d scene"""
    VP=cam.P(S.j)@cam.V();fb=ctx.fbo;ctx.enable(mgl.BLEND);ctx.blend_func=mgl.ONE,mgl.ONE_MINUS_SRC_ALPHA;fb.depth_mask=False;glyphs(line,x,y,col,a,align=align,per=per,world=VP@M@Sc(scale));fb.depth_mask=True;ctx.disable(mgl.BLEND)
def cylz(r,h,b=.03,seg=64):return lathe([(0,-h/2),(r-b,-h/2)]+arcp(r-b,-h/2+b,b,-math.pi/2,0,5)+arcp(r-b,h/2-b,b,0,math.pi/2,5)+[(0,h/2)],seg)
