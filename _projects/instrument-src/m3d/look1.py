import sys,time; sys.path.insert(0,'/home/claude/inst/m3d'); from bl import *
t=time.time(); s=reset(); mats(); INNER={'gearcase','spindle','spring','cylinder','piston','oring','striker','anvil','crank','armshaft','armcore','armwind','commut','fan','stator','statwind','brushes','carbon'}
R,o=load('perf',scale=1.5,q=.5,skip=INNER); print('load',time.time()-t)
world('#cfd6dc',.35); K=1e4
area((200,-700,500),(0,0,-40),300,900*K/3); area((-500,-300,300),(-60,0,-40),120,300*K/3,sy=600); area((0,-200,-700),(0,0,-40),600,120*K/3); area((450,300,200),(0,0,0),100,500*K/3,sy=500)
cam((160,-1500,130),(50,0,-60),lens=95)
t=time.time(); render('/tmp/look1.png',1000,640,48,exp=0); print('render',time.time()-t)
