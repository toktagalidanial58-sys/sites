from studio import *
# ================================================================ golden hour over Almaty: eroded terrain, giant letters behind a ridge, a town at the foot
_z=np.load('mesh/terr.npz');TH=_z['h'];SUN=_z['sun'];_sz=_z['size'];_pk=np.stack([TH,_z['sh']/255.,_z['ao']/255.,_z['cu']/255.],-1).astype('f4');TERT=tex2(_pk);TERT.anisotropy=4.
def hgt(x,z):
    u=(np.asarray(x)/_sz[0]+.5)*(TH.shape[1]-1);v=((_sz[2]-np.asarray(z))/_sz[1])*(TH.shape[0]-1);return cv2.remap(TH,np.atleast_1d(u).astype('f4').reshape(-1,1),np.atleast_1d(v).astype('f4').reshape(-1,1),cv2.INTER_LINEAR).ravel()
def _fan(nx=420,nz=640):
    v=np.linspace(0,1,nz)**1.55*62.;u=np.linspace(-1,1,nx);U,V=np.meshgrid(u,v);z=13.5-V;x=U*(3.2+.36*V);g=np.stack([x,z],-1).reshape(-1,2).astype('f4');i,j=np.meshgrid(np.arange(nz-1),np.arange(nx-1),indexing='ij');q=(i*nx+j).ravel();F=np.concatenate([np.stack([q,q+1,q+nx+1],1),np.stack([q,q+nx+1,q+nx],1)]).astype('i4');return ctx.buffer(g.tobytes()),ctx.buffer(F.tobytes())
_fv_,_fi_=_fan()
LANDG='''uniform vec3 sun;uniform vec4 gold;/*exposure of sun, fog density, _, time*/
vec3 skyc(vec3 d){float e=d.y;float s=max(dot(normalize(vec3(d.x,0.,d.z)+1e-5),normalize(vec3(sun.x,0.,sun.z))),0.);vec3 h=mix(vec3(.80,.30,.16),vec3(1.75,.70,.20),pow(s*.5+.5*smoothstep(.6,-.7,d.x),2.));vec3 m=vec3(.26,.135,.22),t=vec3(.020,.045,.16);vec3 c=mix(h,m,smoothstep(-.02,.15,e));c=mix(c,t,smoothstep(.08,.40,e));
 /* thin evening clouds */ if(e>.02){vec2 q=d.xz/(e+.12)*vec2(.55,1.6)+vec2(gold.w*.02,0.);float k=fbm(q)+.45*fbm(q*2.7+5.);k=smoothstep(.62,1.05,k)*smoothstep(.02,.16,e)*smoothstep(.75,.3,e);c=mix(c,vec3(1.35,.50,.26),k*.60);}return c;}
vec3 haze(vec3 c,vec3 P,float D){vec3 d=(P-cam.xyz)/D;float od=gold.y*D*mix(1.25,.45,smoothstep(0.,9.,P.y))+.50*smoothstep(-25.8,-28.5,P.z);float f=1.-exp(-od);return mix(c,mix(vec3(.30,.165,.21),vec3(.95,.42,.18),pow(max(-d.x*.5+.5,0.),2.)),f);}
vec3 dayL(vec3 a,vec3 n,float sh,float ao){return a*(vec3(3.7,1.75,.70)*gold.x*max(dot(n,sun),0.)*sh+vec3(.15,.18,.36)*(.55+.45*n.y)*ao+vec3(.24,.12,.07)*max(.3-n.y*.3,0.)*ao);}
'''
P_ter=prog('''in vec2 g;layout(binding=7) uniform sampler2D teT;uniform vec3 ts;out vec3 P;out vec2 U;void main(){U=vec2(g.x/ts.x+.5,(ts.z-g.y)/ts.y);P=vec3(g.x,textureLod(teT,U,0.).r,g.y);gl_Position=VP*vec4(P,1.);}''',LANDG+'''in vec3 P;in vec2 U;out vec4 o;layout(binding=7) uniform sampler2D teT;uniform vec3 ts;uniform vec4 rg;
void main(){float D=length(P-cam.xyz);vec2 e=vec2(1./1536.,0.);float l=clamp(log2(D*.045),0.,3.);e*=exp2(l);vec4 t=textureLod(teT,U,l);float hx=textureLod(teT,U+e.xy,l).r-textureLod(teT,U-e.xy,l).r,hz=textureLod(teT,U+e.yx,l).r-textureLod(teT,U-e.yx,l).r;vec3 n=normalize(vec3(-hx/(2.*e.x*ts.x),1.,hz/(2.*e.x*ts.y)));
 float a=fbm(P.xz*2.3),b=vn(P.xz*17.),f=vn(P.xz*vec2(61.,53.));vec3 dn=vec3(vn(P.xz*31.)-.5,0.,vn(P.zx*31.+7.)-.5)*.45/(1.+D*.10);n=normalize(n+dn);
 vec3 grass=mix(vec3(.115,.090,.036),vec3(.055,.062,.026),a),wood=vec3(.020,.032,.020)*(.6+.8*b),rock=mix(vec3(.17,.125,.10),vec3(.085,.070,.066),b*.6+a*.4);
 float fo=smoothstep(.35,.62,a+.35*(t.a-.5))*smoothstep(.25,.7,P.y)*smoothstep(3.6,2.2,P.y+a);vec3 c=mix(grass,wood,fo);float st=1.-n.y;c=mix(c,rock,smoothstep(.20,.36,st+.12*(b-.5))+smoothstep(2.6,3.8,P.y)*.5);
 float sn=smoothstep(2.6,3.7,P.y+1.3*(a-.5)+1.4*(t.a-.5))*smoothstep(.52,.30,st+.10*(f-.5));c=mix(c,vec3(.86,.88,.93),clamp(sn,0.,1.));
 float pl=smoothstep(.55,.1,P.y)*smoothstep(-6.,1.,P.z);c=mix(c,vec3(.060,.056,.040)*(.6+.8*vn(P.xz*5.)),pl);
 float cm=smoothstep(10.,8.2,abs(P.x))*smoothstep(-9.4,-7.6,P.z)*smoothstep(7.5,5.5,P.z);c=mix(c,vec3(.030,.030,.034),cm*.75);vec3 x=dayL(c,n,t.g,t.b)*(.75+.5*t.a);
 if(cm>0.){vec2 q=P.xz/vec2(.80,.62);vec2 k=abs(fract(q)-.5);float px=D*.0011;float wx=.018+px,wz=.018+px;float sx=exp(-pow((.5-k.x)*.80/wx,2.)),sz=exp(-pow((.5-k.y)*.62/wz,2.));float b1=.35+.65*pow(.5+.5*cos(P.z*62.),6.),b2=.35+.65*pow(.5+.5*cos(P.x*62.),6.);float id=floor(q.x+.5),jd=floor(q.y+.5);float c1=step(.80,h12(vec2(floor(P.z*7.+gold.w*(1.6+h12(vec2(id,3.)))*sign(h12(vec2(id,9.))-.5)),id))),c2=step(.80,h12(vec2(floor(P.x*7.+gold.w*(1.6+h12(vec2(jd,5.)))*sign(h12(vec2(jd,2.))-.5)),jd)));
  float k0=.022/(.022+px);x+=cm*k0*(vec3(2.6,1.15,.32)*(sx*b1+sz*b2)*.75+vec3(3.4,2.6,1.7)*(sx*c1+sz*c2)*.9);}if(rg.w>0.){float d=length(P.xz-rg.xy)-rg.z;x+=vec3(2.6,1.1,.25)*rg.w*(exp(-d*d*30.)+.2*exp(-abs(d)*3.));}
 o=vec4(haze(x,P,D),D);}''')
P_gsky=prog('in vec2 p;out vec2 u;void main(){u=p;gl_Position=vec4(p,.99999,1.);}',LANDG+'in vec2 u;out vec4 o;uniform mat4 iVP;void main(){vec4 q=iVP*vec4(u,1.,1.);o=vec4(skyc(normalize(q.xyz/q.w-cam.xyz)),300.);}')
P_lobj=prog('''in vec3 pos;in vec3 nor;in vec2 uv;uniform mat4 M;out vec3 P;out vec3 N;void main(){vec4 w=M*vec4(pos,1.);P=w.xyz;N=mat3(M)*nor;gl_Position=VP*w;}''',LANDG+'''in vec3 P;in vec3 N;out vec4 o;uniform vec4 base;uniform vec4 ml;/*coat,metal,emission,shade by height*/
void main(){float D=length(P-cam.xyz);vec3 n=normalize(N),V=normalize(cam.xyz-P);if(dot(n,V)<0.)n=-n;vec3 R=reflect(-V,n);float nv=max(dot(n,V),0.);vec3 a=base.rgb;vec3 x=dayL(a,n,1.,1.)*(1.-ml.y);vec3 rs=R.y>0.?skyc(R):vec3(.12,.09,.06);rs+=vec3(14.,7.5,3.)*pow(max(dot(R,sun),0.),220.);vec3 F=mix(vec3(.04),a,ml.y);F+=(1.-F)*pow(1.-nv,5.);x+=rs*F*ml.x;x+=a*ml.z;if(ml.w>0.)x*=mix(.55,1.10,smoothstep(1.6,7.,P.y))*(.93+.07*vn(P.xy*3.));o=vec4(haze(x,P,D),D);}''')
P_bld=prog('''in vec3 pos;in vec3 nor;in vec4 i0;in vec4 i1;out vec3 P;out vec3 N;out vec3 L;flat out vec4 I;void main(){float c=cos(i1.y),s=sin(i1.y);mat3 R=mat3(c,0,-s,0,1,0,s,0,c);L=pos*vec3(i0.w,i1.x,i0.w*.8);P=R*L+i0.xyz;N=R*nor;I=vec4(i0.w,i1.xzw);gl_Position=VP*vec4(P,1.);}''',LANDG+'''in vec3 P;in vec3 N;in vec3 L;flat in vec4 I;out vec4 o;
void main(){float D=length(P-cam.xyz);vec3 n=normalize(N);vec3 a=mix(vec3(.24,.20,.17),vec3(.10,.11,.15),fract(I.z*7.3));vec3 x=dayL(a,n,.65,.7)*mix(.45,1.,smoothstep(0.,.25,L.y));if(abs(n.y)<.5){vec2 q=vec2(abs(n.x)>.5*0.+.7?L.z:L.x,L.y)*vec2(30.,24.);vec2 i=floor(q),f=fract(q);float w=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.80);float h=h12(i+I.z*91.);x=mix(x,vec3(.035,.045,.07)+skyc(reflect(normalize(P-cam.xyz),n))*.10,w*.8);x+=vec3(3.4,1.75,.60)*w*step(.74,h)*h;}o=vec4(haze(x,P,D),D);}''')
_cb=[];_ci=[]
for ax in range(3):
    for sg_ in(-1,1):
        n=np.zeros(3);n[ax]=sg_;p,q=(ax+1)%3,(ax+2)%3;o=len(_cb)
        for a,b in((-1,-1),(1,-1),(1,1),(-1,1)):
            v=np.zeros(3);v[ax]=sg_;v[p]=a;v[q]=b;_cb.append([v[0]*.5,v[1]*.5+.5,v[2]*.5,*n])
        _ci+=[[o,o+1,o+2],[o,o+2,o+3]]
g=np.random.default_rng(21);_B=[]
while len(_B)<2600:
    i_,j_=int(g.integers(-12,12)),int(g.integers(-15,9));x=(i_+.5)*.80+g.uniform(-.26,.26);z=(j_+.5)*.62+g.uniform(-.17,.17)
    if abs(x)>9 or not -8.6<z<5.6 or (abs(x)<.62 and .2<z<6.5):continue
    r=math.exp(-((x-1.2)/4.2)**2-((z+4.)/3.6)**2);h=(.05+.10*g.random()+(.62*g.random()**4)*r);w=.07+.12*g.random();_B.append([x,float(hgt(x,z)[0])-.02,z,w,h,0,g.random(),1])
_B=np.array(_B,'f4');_bv=ctx.vertex_array(P_bld,[(ctx.buffer(np.array(_cb,'f4').tobytes()),'3f 3f','pos','nor'),(ctx.buffer(_B.tobytes()),'4f 4f/i','i0','i1')],ctx.buffer(np.array(_ci,'i4').tobytes()),index_element_size=4)
_ter=ctx.vertex_array(P_ter,[(_fv_,'2f','g')],_fi_,index_element_size=4)
AL_P,AL_W=polys_of('fonts/s/sofiaxc1000.ttf','АЛМАТЫ?',1.,2.25,track=.055);ALM=[];ALS=13.1/AL_W
for p in AL_P:
    c=p.centroid.x;ALM.append((c-AL_W/2,mesh7(*bevprism([sa.translate(p,-c,0)],.22,.014,3,40))))
def _tower():
    return lathe([(.0,0),(.34,0),(.17,.35),(.115,.9),(.085,2.2),(.10,2.45),(.21,2.52),(.21,2.72),(.12,2.80),(.10,3.0),(.16,3.06),(.16,3.18),(.07,3.26),(.05,4.1),(.028,4.12),(.022,5.0),(.004,5.6)],40)
TOW=_tower()
_c=sg.Point(0,0).buffer(.78,quad_segs=40);_t=sg.Polygon([(-.665,-.40),(.665,-.40),(0,-1.62)]);PINM=mesh7(*bevprism([_c.union(_t).buffer(-.05).buffer(.05).difference(sg.Point(0,0).buffer(.40,quad_segs=40))],.36,.09,5,30))
def landu(p,gold):setu(p,sun=SUN,gold=gold);('ts' in p) and setu(p,ts=_sz)
def land(S,cam,rise,extra=None,gold=(1.,.0085,0,0),rg=(0,0,1,0),lz=-25.2):
    P=cam.P(S.j)@cam.V();S.SM=T(9,9,9);upload(S,P,cam.eye);gold=(gold[0],gold[1],0,S.t);ENV_D.use(0);SITET.use(3);shD.use(1);scF.use();scF.clear(0,0,0,300.,depth=1.);ctx.disable(mgl.BLEND);ctx.disable(mgl.DEPTH_TEST);landu(P_gsky,gold);P_gsky['iVP'].write(gl(np.linalg.inv(P)));full(P_gsky);ctx.enable(mgl.DEPTH_TEST);TERT.use(7)
    landu(P_ter,gold);setu(P_ter,rg=rg);_ter.render(mgl.TRIANGLES);landu(P_bld,gold);_bv.render(mgl.TRIANGLES,instances=len(_B));landu(P_lobj,gold)
    for i,(cx,m) in enumerate(ALM):
        y=rise(i)
        if y>-14:P_lobj['M'].write(gl(T(cx*ALS,1.95+y,lz)@Sc(ALS)));setu(P_lobj,base=(.98,.95,.92,1),ml=(.35,0,.12,1.));m.draw(P_lobj)
    hx,hz=-3.05,-10.6;P_lobj['M'].write(gl(T(hx,float(hgt(hx,hz)[0])-.05,hz)@Rx(-math.pi/2)@Sc(.60)));setu(P_lobj,base=(.80,.62,.52,1),ml=(.2,0,.05,0));TOW.draw(P_lobj)
    if extra:extra()
def lobj(m,M,base,ml):P_lobj['M'].write(gl(M));setu(P_lobj,base=(*base,1),ml=ml);m.draw(P_lobj)
