import {Tree,TreePreset} from '@dgreenheck/ez-tree';
window.presets=Object.keys(TreePreset);
window.mk=(p,seed,ov)=>{const t=new Tree();t.loadPreset(p);t.options.seed=seed;ov&&ov(t.options);t.generate();const g=m=>{const a=m.geometry.attributes;return{p:[...a.position.array].map(x=>+x.toFixed(3)),u:[...a.uv.array].map(x=>+x.toFixed(3)),i:[...m.geometry.index.array]}};
 const tx=async m=>{const o={};for(const k of['map','normalMap','roughnessMap']){const im=m.material[k]&&m.material[k].image;if(!im)continue;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);o[k]=c.toDataURL('image/png');}return o;};
 return{b:g(t.branchesMesh),l:g(t.leavesMesh),bt:()=>tx(t.branchesMesh),lt:()=>tx(t.leavesMesh),o:{leaf:t.options.leaves,bark:t.options.bark}};};
window.ok=1;
