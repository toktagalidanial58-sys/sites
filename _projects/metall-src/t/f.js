import {foundry,desk} from '../src/foundry.js';
document.fonts.load('800 40px Commissioner').finally(()=>{});
window.F=n=>window.f=foundry(document.querySelector('canvas'),n);window.D=()=>window.d=desk(document.querySelector('canvas'));window.ok=1;
