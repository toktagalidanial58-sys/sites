import { initHero } from './main.js';
const h = initHero({ canvas: document.getElementById('c'), name: 'ALTYN ATELIER', onReady(){ document.body.dataset.ready=1; } });
window.H = h;
