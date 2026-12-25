# простой софт-рендер для взгляда на сетку
import numpy as np,pickle,sys
def render(V,F,eye,at,fov,W,H,col=None,edges=False):
    import cv2
    eye=np.array(eye,float);at=np.array(at,float);z=eye-at;z/=np.linalg.norm(z);x=np.cross([0,1,0],z);x/=np.linalg.norm(x);y=np.cross(z,x)
    P=(V-eye)@np.stack([x,y,-z],1);f=H/2/np.tan(fov/2);S=np.stack([W/2+P[:,0]/P[:,2]*f,H/2-P[:,1]/P[:,2]*f],1)
    img=np.full((H,W,3),225,np.uint8);T=[]
    for i,q in enumerate(F):
        n=np.cross(V[q[1]]-V[q[0]],V[q[2]]-V[q[0]]);l=np.linalg.norm(n)
        if l==0 or P[q][:,2].min()<.05:continue
        n/=l
        if n@(eye-V[q].mean(0))<0:continue
        T.append((P[q][:,2].mean(),i,n))
    T.sort(key=lambda a:-a[0])
    L=np.array([-.4,.5,.75]);L/=np.linalg.norm(L)
    for d,i,n in T:
        s=.25+.75*max(0,n@L);c=(np.array([200,205,195]) if col is None or col[i] is None else np.array(col[i]))*s
        p=np.round(S[F[i]]*8).astype(np.int32);cv2.fillConvexPoly(img,p,c.tolist(),cv2.LINE_AA,3)
        if edges:cv2.polylines(img,[p],True,(90,90,90),1,cv2.LINE_AA,3)
    return img
if __name__=='__main__':
    import cv2
    m=pickle.load(open('/tmp/mh/out/m.pkl','rb'));V=m['V'];h=m['head']
    a=render(V,h,[-2.6,7.3,7.5],[0,6.9,.4],.42,700,800);b=render(V,h,[0,7.1,8],[0,7.1,.4],.24,700,800,edges=True)
    hand=[f for f in m['body'] if V[f][:,0].min()>3.75 and V[f][:,1].max()<3.2]
    c=render(V,hand,[6.4,4.6,4.2],[4.5,1.9,2.3],.5,700,800,edges=True)
    cv2.imwrite('/tmp/mh/out/v.jpg',np.hstack([a,b,c]))
