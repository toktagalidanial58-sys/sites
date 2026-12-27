// имя и адрес в ссылке пишем латиницей: ?t=Halyk-Prokat вместо %D0%A5%D0%B0…, обратно читается без потерь
const R={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'j',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'c',ч:'ch',ш:'sh',щ:'shh',ъ:'x',ы:'y',ь:'_',э:'ex',ю:'yu',я:'ya',ә:'aw',ө:'ow',ұ:'uw',ү:'yw',ң:'nw',ғ:'gw',һ:'hw',і:'iw',қ:'q',' ':'-','-':'--'};
const B=Object.fromEntries(Object.entries(R).map(([a,b])=>[b,a]));
export const enc=s=>[...s].map(c=>{const l=c.toLowerCase(),r=R[l];return r===undefined?c:c!==l?r[0].toUpperCase()+r.slice(1):r}).join('');
export const dec=s=>{let o='';for(let i=0;i<s.length;){let k=3,g;for(;k;k--){const p=s.substr(i,k);g=p.length===k&&B[p.toLowerCase()];if(g)break}if(k){o+=s[i]!==s[i].toLowerCase()?g.toUpperCase():g;i+=k}else o+=s[i++]}return o};
// короткая запись, если она обратима; иначе обычная
export const par=(n,s)=>/[а-яёәөұүңғһіқ]/i.test(s)&&dec(enc(s))===s?`t${n==='n'?'':n}=`+encodeURIComponent(enc(s)).replace(/%2F/g,'/').replace(/%2C/g,','):`${n}=`+encodeURIComponent(s);
