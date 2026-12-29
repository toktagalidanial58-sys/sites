import {createScene} from './scene.js';
document.fonts.load('700 40px Commissioner').catch(()=>{});
window.sc=createScene(document.querySelector('canvas'),{low:/low/.test(location.search),keep:true,dpr:1,name:'Agency Name',doc:'ДОГОВОР'});window.ok=1;
