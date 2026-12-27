import sys,time; sys.path.insert(0,'/home/claude/inst/m3d'); from bl import *
t0=time.time(); t=sys.argv[1]; az,el=float(sys.argv[2]),float(sys.argv[3]); sc=float(sys.argv[4]) if len(sys.argv)>4 else 1.6; W=int(sys.argv[5]) if len(sys.argv)>5 else 640; q=float(sys.argv[6]) if len(sys.argv)>6 else .35; spp=int(sys.argv[7]) if len(sys.argv)>7 else 24
s=reset(); mats()
R,o=load(t,scale=sc,q=q)
mnv=np.array([1e9]*3);mxv=-mnv
for ob in o.values():
    for c in ob.bound_box: mnv=np.minimum(mnv,c);mxv=np.maximum(mxv,c)
c=(mnv+mxv)/2; r=np.linalg.norm(mxv-mnv)/2; print('box',mnv.round(),mxv.round(),'tris',sum(len(x.data.polygons) for x in o.values()),'t',round(time.time()-t0,1))
a,e=math.radians(az),math.radians(el); d=Vector((math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e))); right=Vector((math.cos(a),math.sin(a),0)); C=Vector(c); K=r*r
world('#c9d3dc',.4)
area(C+(-right*1.6+d*1.2+Vector((0,0,2.2)))*r,C,r*.9,34*K,(1,.96,.9)); area(C+(right*2.6+d*.3+Vector((0,0,.6)))*r,C,r*.5,16*K,(.86,.92,1),sy=r*3); area(C+(-right*2.4-d*1.2+Vector((0,0,1)))*r,C,r*.6,16*K,sy=r*2.4); area(C+(d*3-Vector((0,0,1.5)))*r,C,r*2,3*K)
cam(C+d*r*7,C,lens=150); render(f'/tmp/p_{t}.png',W,W,spp,exp=.1); print('done',round(time.time()-t0,1))
