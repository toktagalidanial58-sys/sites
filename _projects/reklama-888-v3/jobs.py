from world import *
import pickle,cv2
F='fonts/s/sofiaxc1000.ttf';J={}
SA,SAW=polys_of(F,'САЙТ',3.10,1.55,track=.010);SA=[sa.translate(p,-SAW/2,0) for p in SA];J['sait']=(SA,1.0,.075,4,38)
R=lambda x0,y0,x1,y1:sg.Polygon([(x0,y0),(x1,y0),(x1,y1),(x0,y1)])
TG=so.unary_union([R(-.33,.845,.33,1.),R(-.33,.60,.33,.755),R(-.108,0.,.108,.61)]).buffer(.012).buffer(-.012);J['tenge']=([TG],.30,.030,5,40)
AS,_=polys_of(F,'*',1.);b=AS[0].bounds;k=1/(b[3]-b[1]);AS=[sa.scale(sa.translate(AS[0],-(b[0]+b[2])/2,-(b[1]+b[3])/2),k,k,origin=(0,0))];J['star']=(AS,.34,.035,5,40)
# 888 straight from his logo
im=cv2.imread('/home/claude/sites/_projects/reklama-888/logo.png',0);cr=im[505:690,275:985];cr=cv2.resize(cr,None,fx=6,fy=6,interpolation=cv2.INTER_CUBIC);cr=cv2.GaussianBlur(cr,(0,0),4);m=(cr>62).astype('u1')*255
cs,h=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);P=None
from scipy.ndimage import gaussian_filter1d
for i,c in enumerate(cs):
    if len(c)<600:continue
    c=c[:,0].astype('f8');c=np.stack([gaussian_filter1d(c[:,0],9,mode='wrap'),gaussian_filter1d(c[:,1],9,mode='wrap')],1)[::6];q=sg.Polygon(c).buffer(0);P=q if P is None else P.symmetric_difference(q)
P=sorted([q for q in (P.geoms if P.geom_type=='MultiPolygon' else [P]) if q.area>4000],key=lambda q:q.bounds[0]);bs=[q.bounds for q in P];g=[q for q in P if len(q.interiors)==2][0];gb=g.bounds;P=[sa.translate(g,(b_[0]+b_[2])/2-(gb[0]+gb[2])/2,(b_[1]+b_[3])/2-(gb[1]+gb[3])/2) for b_ in bs];b=so.unary_union(P).bounds;k=1/(b[3]-b[1]);P=[sa.scale(sa.translate(q,-(b[0]+b[2])/2,-(b[1]+b[3])/2),k,-k,origin=(0,0)).simplify(.0012) for q in P];print('888 parts',len(P),[len(q.interiors) for q in P],so.unary_union(P).bounds)
J['l888']=(P,.16,.022,5,40);pickle.dump(J,open('mesh/jobs.pkl','wb'));pickle.dump((SA,SAW),open('mesh/sait.pkl','wb'))
