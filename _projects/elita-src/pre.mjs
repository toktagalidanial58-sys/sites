import {T} from './src/i18n.js';import fs from 'fs';let h=fs.readFileSync('html.tpl','utf8');
h=h.replace(/(<[a-z0-9]+[^>]*?data-(?:i|ln)="(\w+)"[^>]*>)(<\/)/g,(m,a,k,c)=>{if(!T[k])throw k;return a+T[k][0]+c});fs.writeFileSync('out/index.html',h)
for(const k in T)if(T[k].length!=3||T[k].some(x=>!x))console.log('BAD',k)
