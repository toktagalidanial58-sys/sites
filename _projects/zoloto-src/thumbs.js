// Рендер фото для каталога (только для сборки, на сайт не идёт)
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import * as J from './jewel.js';

const q = new URLSearchParams(location.search);
const kind = q.get('k') || 'solitaire';
const W = 900, H = 1100;
const canvas = document.getElementById('c');
const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
r.setPixelRatio(1); r.setSize(W, H, false);
r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x070605);
J.studio(r, scene);
const cam = new THREE.PerspectiveCamera(28, W / H, 0.1, 100);

const P = {
  solitaire: () => { const o = J.solitaire({ R: 0.34, text: 'навсегда' }); o.root.rotation.set(-0.22, 0.6, 0); return [o.root, [0, 0.95, 7.2], [0, 0.6, 0], o.sp]; },
  eternity: () => { const o = J.eternity({ metal: 'white' }); o.root.rotation.set(0.75, 0.25, 0); return [o.root, [0, 0.2, 6.2], [0, 0.15, 0]]; },
  signet: () => { const o = J.signet({ letter: 'Д' }); o.root.rotation.set(0.55, -0.5, 0); return [o.root, [0, 1.2, 6.8], [0, 0.25, 0]]; },
  studs: () => { const o = J.studs({ metal: 'rose' }); return [o.root, [0, 0.9, 7.6], [0, -0.05, 0]]; },
  pendant: () => { const o = J.pendant({ stone: 'emerald' }); o.root.rotation.set(0.05, 0.25, 0); return [o.root, [0, 0.6, 7.4], [0, 0.85, 0]]; },
  wedding: () => { const o = J.weddingPair({}); o.root.rotation.set(-0.25, 0, 0); return [o.root, [0, 0.7, 7.4], [0, 0, 0]]; },
};
const [obj, cp, lk, sp] = P[kind]();
scene.add(obj); cam.position.set(...cp); cam.lookAt(...lk);
if (sp) sp.userData.tick(1.7, 1.4);
obj.traverse(o => o.userData.tick && o.userData.tick(2.3, 1.3));
// мягкий ореол
const glow = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: 'varying vec2 v; void main(){ float d=length(v-.5)*2.; float a=smoothstep(1.,0.,d); gl_FragColor=vec4(vec3(.42,.28,.12), a*a*.16); }',
}));
glow.position.z = -4; scene.add(glow);
const c = new EffectComposer(r);
c.addPass(new RenderPass(scene, cam));
c.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.4, 0.5, 0.82));
c.addPass(new OutputPass());
document.fonts.ready.then(() => {
  obj.traverse(o => o.userData.set && o.userData.set('навсегда'));
  for (let i = 0; i < 3; i++) c.render();
  document.body.dataset.done = '1';
});
