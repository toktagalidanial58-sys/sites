from back import *
CLAY=(.56,.62,.60)
def clay(name='clay',lips=True):
    m=N(name);b=m.n('BsdfPrincipled');i=b.inputs;m.l(b.outputs[0],m.out.inputs[0]);tc=m.n('TexCoord')
    i['Roughness'].default_value=.42;i['Subsurface Weight'].default_value=.55;b.subsurface_method='BURLEY';i['Subsurface Radius'].default_value=(1,.9,.8);i['Subsurface Scale'].default_value=.02;i['Specular IOR Level'].default_value=.5;i['Coat Weight'].default_value=.12;i['Coat Roughness'].default_value=.25
    if lips:
        ms=m.n('MapRange',_interpolation_type='SMOOTHSTEP');ms.inputs[1].default_value=.44;ms.inputs[2].default_value=.60;m.l(m.attr('lipm','Fac'),ms.inputs[0]);L=ms.outputs[0]
        mx=m.n('Mix',_data_type='RGBA');m.l(L,mx.inputs['Factor']);mx.inputs[6].default_value=(*CLAY,1);mx.inputs[7].default_value=(.50,.42,.40,1);m.l(mx.outputs[2],i['Base Color']);rx=m.n('Mix');m.l(L,rx.inputs['Factor']);rx.inputs[2].default_value=.42;rx.inputs[3].default_value=.24;m.l(rx.outputs[0],i['Roughness'])
        mp=m.n('Mapping');mp.inputs['Scale'].default_value=(46,3,5);m.l(tc.outputs['Object'],mp.inputs['Vector']);wn=m.n('TexNoise');wn.inputs['Scale'].default_value=1;m.l(mp.outputs[0],wn.inputs['Vector']);bm=m.n('Bump');bm.inputs['Strength'].default_value=.45;m.l(m.math('MULTIPLY',m.math('MULTIPLY',wn.outputs[0],.02),L),bm.inputs['Height']);m.l(bm.outputs[0],i['Normal'])
    else:i['Base Color'].default_value=(*CLAY,1)
    return m.m
def bust(lv=3):
    o=mesh('head',D['V'],D['Q']);P,A=subdiv(o,dict(lip=D['lip']),lv);val(o,'lipm',A['lip']);o.data.materials.clear();o.data.materials.append(clay());return o,P
def alight(k=1.):
    area((-3.6,3.2,3.6),(0,-.1,.3),2.0,210*k,(1,.97,.94));area((-3.2,.2,-3.4),(0,-.4,0),1.2,170*k,(.72,.88,1.),sy=3.2);area((1.0,3.4,-3.6),(0,.3,0),1.6,190*k,(1,.93,.86));area((3.6,.6,3.6),(0,-.3,.4),1.6,70*k,(.70,.86,1.));area((-1.2,-3.2,2.6),(0,-.6,.3),2.4,26*k,(1,.80,.74))
    w=bpy.context.scene.world;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.42,.58,.66,1);w.node_tree.nodes['Background'].inputs[1].default_value=.16
def wires(P0,Q,off=.004,rad=.0026):
    """рёбра исходной сетки как тонкие трубки поверх формы"""
    nrm=np.zeros_like(P0);T=P0[Q];n=np.cross(T[:,2]-T[:,0],T[:,3]-T[:,1])
    for k in range(4):np.add.at(nrm,Q[:,k],n)
    nrm=nz(nrm);E={tuple(sorted((int(q[i]),int(q[(i+1)%4])))) for q in Q for i in range(4)};return np.array(sorted(E)),nrm
if __name__=='__main__':
    reset();o,P=bust(2);lashes(110,.085,.085);brows(420,(.10,.07,.055))
    G,lay=guides(L=3.0,vol=.20);strands(style(G,lay,wave=.10,cut=-1.75),30000,(.060,.024,.012),tiplen=.12,rough=.22,rad=.0019)
    alight();az=float(sys.argv[2]);d=9.;cam((math.sin(az)*d,.10,math.cos(az)*d),(0,-.42,.05),.40)
    render(f'/tmp/bl/{sys.argv[1]}.png',360,480,24)
