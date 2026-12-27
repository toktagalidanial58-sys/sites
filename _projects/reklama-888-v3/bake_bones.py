import bpy,numpy as np
for o in list(bpy.data.objects):bpy.data.objects.remove(o)
bpy.ops.import_scene.gltf(filepath='assets/xbot.glb')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0];S=bpy.context.scene;S.render.fps=30
C=np.array([[1,0,0,0],[0,0,1,0],[0,-1,0,0],[0,0,0,1.]]);W=C@np.array(arm.matrix_world)
names=[b.name for b in arm.data.bones];rest=np.array([W@np.array(b.matrix_local) for b in arm.data.bones]);head=np.array([(W@np.append(np.array(b.head_local),1))[:3] for b in arm.data.bones]);tail=np.array([(W@np.append(np.array(b.tail_local),1))[:3] for b in arm.data.bones])
out=dict(names=np.array(names),rest=rest,head=head,tail=tail,parent=np.array([names.index(b.parent.name) if b.parent else -1 for b in arm.data.bones]))
for act,K in(('walk',40),('idle',40),('headShake',48),('agree',40),('sad_pose',1),('run',24)):
    a=[x for x in bpy.data.actions if x.name==act][0];ad=arm.animation_data or arm.animation_data_create()
    for t in list(ad.nla_tracks):ad.nla_tracks.remove(t)
    ad.action=a
    if a.slots:ad.action_slot=a.slots[0]
    f0,f1=a.frame_range;M=[]
    for k in range(K):
        f=f0+(f1-f0)*k/K;S.frame_set(int(f),subframe=f-int(f));bpy.context.view_layer.update();M.append([W@np.array(arm.pose.bones[n].matrix) for n in names])
    out['a_'+act]=np.array(M);out['l_'+act]=(f1-f0)/30
np.savez('mesh/bones.npz',**out)
for n,h in zip(names,head):
    if not any(k in n for k in('Index','Middle','Ring','Pinky','Thumb','Toe_')):print(n,np.round(h,3))
