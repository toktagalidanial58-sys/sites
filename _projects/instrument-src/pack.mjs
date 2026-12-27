import {NodeIO} from '@gltf-transform/core'; import {ALL_EXTENSIONS} from '@gltf-transform/extensions'; import {meshopt,reorder,quantize} from '@gltf-transform/functions'; import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer'; import fs from 'fs';
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
for(const f of process.argv.slice(3)){const d=await io.read(f);await d.transform(meshopt({encoder:MeshoptEncoder,level:'high',quantizationVolume:'scene',quantizePosition:14,quantizeNormal:8,quantizeColor:8}));const o=process.argv[2]+'/'+f.split('/').pop();await io.write(o,d);console.log(o,(fs.statSync(o).size/1024|0)+' КБ');}
