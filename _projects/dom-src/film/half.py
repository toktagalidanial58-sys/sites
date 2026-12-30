import sys;sys.argv=['x'];exec(open('/home/claude/dom/kino/film.py').read())
cy.samples=5;S.render.resolution_x=504;S.render.resolution_y=896;O='/home/claude/dom/kino/fh/';os.makedirs(O,exist_ok=True)
# сначала быстрые места, где рывок заметнее всего
L=[*range(182,223),*range(106,130),*range(142,170),*range(72,100),*range(0,60)];L+=[i for i in range(223) if i not in L]
for i in L:
    p=O+f'{i:03d}.png'
    if os.path.exists(p):continue
    t=time.time();setup(orig(i+.5));S.render.filepath=p;bpy.ops.render.render(write_still=True);print('F',i,round(time.time()-t,1),flush=True)
