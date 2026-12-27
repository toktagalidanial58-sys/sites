// Карта: OpenStreetMap через OpenFreeMap, цвета под сайт, дома в объёме
import maplibregl from 'maplibre-gl';
import SIL from './sil.json';
const C={bg:'#cfd3d0',land:'#cfd3d0',green:'#bcc5ba',water:'#a9b7c4',road:'#eef0ed',big:'#ffffff',line:'#a7aeaa',bld:'#b4bab6',txt:'#3b4347'};
async function geo(a){const r=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=kz&viewbox=76.6,43.45,77.2,43.05&q='+encodeURIComponent('Алматы, '+a.replace(/^(ул\.|улица)\s*/i,'')));const j=await r.json();if(!j[0])throw 0;return[+j[0].lat,+j[0].lon]}
export async function show(el,o){
  const css=document.createElement('link');css.rel='stylesheet';css.href='js/map.css';document.head.append(css);
  let p=o.pt;if(!p&&o.addr)try{p=await geo(o.addr)}catch(e){}const known=!!p;p=p||[43.2389,76.9155];
  const st=await fetch('https://tiles.openfreemap.org/styles/positron').then(r=>{if(!r.ok)throw 0;return r.json()});
  for(const l of st.layers){const id=l.id,q=l.paint=l.paint||{};if(l.type==='background')q['background-color']=C.bg;else if(l.type==='fill'){q['fill-color']=/water/.test(id)?C.water:/park|wood|grass|green|cover/.test(id)?C.green:/build/.test(id)?C.bld:C.land;delete q['fill-pattern']}else if(l.type==='line'){if(/water/.test(id))q['line-color']=C.water;else if(/casing|outline/.test(id))q['line-color']=C.line;else if(/highway|road|street|tunnel|bridge/.test(id))q['line-color']=/motor|trunk|primary|major/.test(id)?C.big:C.road}else if(l.type==='symbol'){if(q['text-color'])q['text-color']=C.txt;const y=l.layout;if(y&&/"name"/.test(JSON.stringify(y['text-field']||'')))y['text-field']=['coalesce',['get',o.kz?'name:kk':'name:ru'],['get','name']]}}
  const src=Object.keys(st.sources).find(k=>st.sources[k].type==='vector');st.layers=st.layers.filter(l=>!(l.type==='fill'&&/build/.test(l.id)));
  const sy=st.layers.findIndex(l=>l.type==='symbol');st.layers.splice(sy<0?st.layers.length:sy,0,{id:'b3',type:'fill-extrusion',source:src,'source-layer':'building',minzoom:14,paint:{'fill-extrusion-color':C.bld,'fill-extrusion-height':['coalesce',['get','render_height'],6],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-opacity':.94,'fill-extrusion-vertical-gradient':true}});
  const wide=innerWidth>=720,m=new maplibregl.Map({container:el,style:st,center:[p[1],p[0]],zoom:known?12.2:11.4,pitch:0,bearing:0,attributionControl:{compact:true},cooperativeGestures:true,locale:{'CooperativeGesturesHandler.WindowsHelpText':'Ctrl + колесо, чтобы приблизить','CooperativeGesturesHandler.MacHelpText':'⌘ + колесо, чтобы приблизить','CooperativeGesturesHandler.MobileHelpText':'Двигайте карту двумя пальцами'},padding:wide?{left:480}:{}});
  m.addControl(new maplibregl.NavigationControl({visualizePitch:true}),'top-right');
  if(known){const d=document.createElement('div');d.className='pin';d.innerHTML=`<svg viewBox="0 0 58 74" width="58" height="74"><path d="M4 0h50a4 4 0 0 1 4 4v50a4 4 0 0 1-4 4H37l-8 15-8-15H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" fill="#0f45b4"/><g transform="translate(6 17) scale(.0855)" fill="#fff" fill-rule="evenodd"><path d="${SIL.line.perf.d}"/></g></svg>`;new maplibregl.Marker({element:d,anchor:'bottom'}).setLngLat([p[1],p[0]]).addTo(m)}
  const fly=()=>m.flyTo({center:[p[1],p[0]],zoom:known?16.1:12.2,pitch:known?56:20,bearing:known?-24:0,duration:3200,curve:1.5,essential:false});
  await new Promise((k,e)=>{m.once('load',k);setTimeout(()=>e(new Error('t')),15000)});
  new IntersectionObserver((e,i)=>{if(e[0].isIntersecting){i.disconnect();fly()}},{threshold:.35}).observe(el)}
