import sys;sys.argv=['x'];sys.path.insert(0,'/tmp/fb')
import city as c,json,bpy
from arena import *
c.reset();o=[];s=bpy.context.scene;s.render.resolution_x=720;s.render.resolution_y=960
for i in range(72):
    _,p,a,e,t=c.pose(i/71);cam(e,t,33,0,0,.085,t);bpy.context.view_layer.update();v=c.wcv(s,s.camera,Vector((c.AC[0]-.1,c.AC[1]+.5,1.9)));o.append([round(v.x,4),round(1-v.y,4)])
json.dump(o,open('/home/claude/sites/pole/img/city.json','w'))
