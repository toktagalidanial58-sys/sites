import * as esbuild from 'esbuild';import fs from 'fs';import path from 'path';
const OUT=process.argv[2]||'web';fs.mkdirSync(OUT+'/js',{recursive:true});
await esbuild.build({entryPoints:['src/tpl.js'],bundle:true,format:'esm',platform:'node',outfile:'/tmp/tpl.mjs',loader:{'.json':'json'}});
await esbuild.build({entryPoints:['src/data.js'],bundle:true,format:'esm',platform:'node',outfile:'/tmp/data.mjs'});
const P=await import('/tmp/tpl.mjs?'+Date.now()),{T,TOOLS,DOCS}=await import('/tmp/data.mjs?'+Date.now());const t=k=>T[k][0];
for(const f of fs.readdirSync(OUT+'/js'))fs.rmSync(OUT+'/js/'+f);
const r=await esbuild.build({entryPoints:{app:'src/main.js'},bundle:true,splitting:true,minify:true,format:'esm',target:['es2020','safari15'],outdir:OUT+'/js',chunkNames:'[name]-[hash]',metafile:true,legalComments:'none'});
fs.writeFileSync(OUT+'/style.css',(await esbuild.transform(fs.readFileSync('src/style.css','utf8'),{loader:'css',minify:true,target:['safari15','chrome100']})).code);
fs.writeFileSync(OUT+'/js/map.css',(await esbuild.transform(fs.readFileSync('node_modules/maplibre-gl/dist/maplibre-gl.css','utf8'),{loader:'css',minify:true})).code);
const s=(k,tag='span',c='')=>`<${tag}${c?` class="${c}"`:''} data-t="${k}">${t(k)}</${tag}>`;
const URL='https://toktagalidanial58-sys.github.io/sites/instrument/';
const ld={'@context':'https://schema.org','@type':'LocalBusiness',name:'Прокат инструмента',description:t('desc'),address:{'@type':'PostalAddress',addressLocality:'Алматы',addressCountry:'KZ'},openingHours:'Mo-Su 08:00-20:00',currenciesAccepted:'KZT',hasOfferCatalog:{'@type':'OfferCatalog',name:'Прокат строительного инструмента',itemListElement:TOOLS.map(a=>({'@type':'Offer',itemOffered:{'@type':'Product',name:a.n[0],image:URL+'i/'+a.id+'.webp'},priceSpecification:{'@type':'UnitPriceSpecification',price:a.p,priceCurrency:'KZT',unitCode:'DAY'}}))}};
const WA='<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.4.7 4.7 1.9 6.7L3 29l6.7-1.8a13 13 0 0 0 6.3 1.6c7.2 0 13-5.7 13-12.9S23.200 3 16 3zm0 23.500c-2 0-3.900-.5-5.500-1.500l-.4-.2-4 1 1.100-3.800-.3-.4a10.500 10.500 0 0 1-1.700-5.700C5.200 9.900 10 5.200 16 5.200s10.800 4.700 10.800 10.600S22 26.500 16 26.500zm5.900-7.900c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.2l-1 1.200c-.2.2-.4.3-.7.1-.3-.2-1.400-.5-2.600-1.600-1-.9-1.600-1.900-1.800-2.200-.2-.3 0-.5.1-.7l.5-.6.3-.5v-.6l-1-2.400c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.200 1.100-1.200 2.800s1.200 3.300 1.400 3.500c.2.2 2.400 3.700 5.900 5.100 2.900 1.200 3.500.9 4.100.9.6-.1 1.900-.8 2.200-1.500.3-.8.3-1.400.2-1.500-.1-.2-.3-.3-.6-.4z"/></svg>';
const X='<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M4 4l18 18M22 4L4 22" stroke="currentColor" stroke-width="2.600" fill="none"/></svg>';
const tick='<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M3 12l6 6L19.500 4"/></svg>';
const outs=r.metafile.outputs,sk=Object.keys(outs).find(k=>/\/stage-/.test(k)),pre=[sk,...outs[sk].imports.map(i=>i.path)].map(k=>`<link rel="modulepreload" href="js/${path.basename(k)}">`).join('');
const html=`<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'self';script-src 'self' 'wasm-unsafe-eval';style-src 'self' 'unsafe-inline';img-src 'self' data: blob: https://tiles.openfreemap.org;font-src 'self';connect-src 'self' https://tiles.openfreemap.org https://nominatim.openstreetmap.org;worker-src blob:;child-src blob:;object-src 'none';base-uri 'self';form-action 'none'"><meta name="referrer" content="strict-origin-when-cross-origin">
<title>${t('title')}</title><meta name="description" content="${t('desc')}"><meta name="robots" content="noindex"><meta name="theme-color" content="#c3c7c4">
<link rel="canonical" href="${URL}"><meta property="og:type" content="website"><meta property="og:locale" content="ru_KZ"><meta property="og:title" content="Прокат строительного инструмента в Алматы"><meta property="og:description" content="Нужен на день? Берите на день. Цена за сутки, расчёт на сайте, заявка в WhatsApp."><meta property="og:image" content="${URL}i/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:url" content="${URL}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="i/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="i/icon.png">
<link rel="preload" href="f/rf-cyrillic.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="f/rf-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css"><link rel="modulepreload" href="js/app.js">${pre}<link rel="preload" href="m/perf.glb" as="fetch" crossorigin>
<script type="application/ld+json">${JSON.stringify(ld)}</script></head><body>
<a class="sk" href="#cat" data-t="skip">${t('skip')}</a>
<header class="hd"><a class="nm" href="#top" data-br>Прокат инструмента</a><nav aria-label="Разделы"><a href="#cat" data-t="n1">${t('n1')}</a><a href="#calc" data-t="n2">${t('n2')}</a><a href="#faq" data-t="n3">${t('n3')}</a><a href="#where" data-t="n4">${t('n4')}</a></nav>
<div class="lg" role="group" aria-label="Язык"><button type="button" data-l="0" aria-pressed="true" lang="ru">Рус</button><button type="button" data-l="1" aria-pressed="false" lang="kk">Қаз</button></div>
<a class="ph1" data-ph1 href="#where" aria-label="Позвонить"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.500 1.800a12 12 0 0 0 5.700 5.700L16 13l5 2v4a2 2 0 0 1-2.200 2A17 17 0 0 1 3 5.200 2 2 0 0 1 5 3z"/></svg></a></header>
<main>
<section class="film" id="top" data-h="f"><div class="st"><div class="wb"></div>${P.wall()}<canvas id="cv" aria-hidden="true"></canvas><div class="vg"></div>
<div class="he"><h1><span data-t="h1">${t('h1')}</span><small data-t="h1s">${t('h1s')}</small></h1>
<div class="act"><a class="btn" href="#cat" data-t="b1">${t('b1')}</a><a class="btn b2" href="#calc" data-t="b2">${t('b2')}</a><p class="ct"><a data-ph>+7 700 000-00-00</a><span id="op">${t('hours')}</span></p></div></div>
<svg class="ln" aria-hidden="true"></svg>
<div class="cp">${s('i0h','h2')}${s('i0p','p')}</div>${[1,2,3,4,5].map(i=>`<div class="cp">${s(`i${i}h`,'h3')}${s(`i${i}p`,'p')}</div>`).join('')}<div class="cp">${s('i6h','h3')}${s('i6p','p')}<a class="btn" href="#cat" data-t="b1">${t('b1')}</a></div></div></section>

<section class="cat" id="cat" data-h="l"><div class="w">${s('cH','h2')}${s('cP','p','ld')}
<div class="sw" role="group"><button type="button" data-md="k" aria-pressed="true"><span data-t="byK">${t('byK')}</span></button><button type="button" data-md="j" aria-pressed="false"><span data-t="byJ">${t('byJ')}</span></button></div>
<div class="ch" id="cats" role="group">${P.cats()}</div><div class="ch" id="jobs" role="group" hidden>${P.jobs()}</div>
<div class="kit" id="kit" aria-live="polite"><div><div class="kb0"><p id="kp"></p><button type="button" class="btn" id="kb"></button></div></div></div></div>
<div class="ti" id="ti">${P.tiles(0)}</div><p class="nt w" data-t="cN">${t('cN')}</p></section>

<section class="pop dk" id="pop" data-h="d"><div class="w pg"><div>${s('pH','h2')}${s('pP','p','ld')}</div>
<div class="vw" id="vw"><img class="ps" id="vps" src="i/grinder_c.webp" width="640" height="800" alt="" loading="lazy"><p class="hn" data-t="spinT">${t('spinT')}</p></div>
<div class="vt" id="vt" role="group">${P.pops()}</div><div class="vi"><div id="vi"></div><p class="pr" id="vpr"></p><button type="button" class="btn" id="pbt">${t('rent')}</button></div></div></section>

<section class="calc kb" id="calc" data-h="d"><div class="w"><form class="cg" id="fm" novalidate><div>${s('kH','h2')}${s('kP','p','ld')}
<span class="lb" data-t="kT">${t('kT')}</span><div class="pk" id="pk" role="group">${P.picks()}</div>
<span class="lb" data-t="kD">${t('kD')}</span><div class="tp" id="tp" role="slider" tabindex="0" aria-label="Сколько дней" aria-valuemin="1" aria-valuemax="30" aria-valuenow="1"><canvas id="tpc"></canvas><img src="i/tape.webp" width="667" height="600" alt="" draggable="false"></div>
<div class="dn"><output id="dout">1 день</output><button type="button" id="mn" aria-label="Меньше">−</button><button type="button" id="ps" aria-label="Больше">+</button></div><p class="dr" id="dr"></p>
<span class="lb" data-t="kW">${t('kW')}</span><div class="sg" id="ws" role="group"></div><p class="bz" id="bz" role="status"></p><span class="lb" data-t="kG">${t('kG')}</span><div class="sg" id="gt" role="group"></div></div>
<div class="su"><ul id="sl"></ul><p class="to">${s('tot')}<b id="tot">0 ₸</b></p><div class="fd"><label><span data-t="nm">${t('nm')}</span><input id="nm" maxlength="40" autocomplete="name"></label></div><p class="er" id="er" role="status"></p><button class="btn" type="submit" data-t="send">${t('send')}</button><p class="nt" data-t="cons">${t('cons')}</p></div></form></div></section>

<section class="why" id="why" data-h="l"><div class="w">${s('wH','h2')}<p class="ld" id="wp" data-t="wP">${t('wP')}</p></div>
<div class="lv" id="lv"><div class="bx"><img src="i/level.webp" width="1896" height="216" alt="" loading="lazy"><span class="vl"><i></i></span></div></div>
<div class="gd"><div class="g fu">${s('w1','h3')}${s('w1p','p')}<div class="sc" id="line">${P.line()}</div></div>
<div class="g hf ok"><img class="okp" src="i/perf_b.webp" width="390" height="739" alt="" loading="lazy" decoding="async">${s('w2','h3')}${s('w2p','p')}<ul class="bk">${['i1h','i2h','i4h','i5h'].map(k=>`<li>${tick}${s(k)}</li>`).join('')}</ul></div>
<div class="g hf">${s('w3','h3')}${s('w3p','p')}<div class="sq" id="sq"></div><p class="sqt" id="sqt"></p><p class="nt" style="margin-top:8px" data-t="w3n">${t('w3n')}</p></div>
<div class="g">${s('w4','h3')}${s('w4p','p')}<svg class="ck" viewBox="0 0 200 200" aria-hidden="true"><circle class="d" cx="100" cy="100" r="96"/><circle class="p" cx="100" cy="100" r="23" transform="rotate(-90 100 100) scale(1)" style="r:46px;stroke-width:92"/>${Array.from({length:60},(_,i)=>`<path class="k" d="M100 ${i%5?10:8}v${i%5?6:13}" transform="rotate(${i*6} 100 100)"/>`).join('')}<path class="h" d="M100 112V26"/><circle cx="100" cy="100" r="6" fill="#14181b"/></svg></div>
<div class="g">${s('w5','h3')}${s('w5p','p')}<div class="cht">${s('m1','p')}${s('m2','p')}</div></div>
<div class="g fu2">${s('w6','h3')}${s('w6p','p')}<div class="qa" id="qas">${P.qa()}</div><div class="qr" id="qr" aria-live="polite"></div></div></div></section>

<section class="rd" id="rd" data-h="a"><div class="rs"><div class="w">${s('rH','h2')}</div><ol class="tr" id="tr">${P.steps()}</ol><div class="fl"><i></i></div>
<div class="vn" id="vn"><div class="bd"><img src="i/van.webp" width="1500" height="675" alt="" loading="lazy"><span class="bn" data-br>Прокат инструмента</span></div><span class="wl" style="left:16.500%"><img src="i/vanw.webp" width="260" height="260" alt="" loading="lazy"></span><span class="wl" style="left:73.850%"><img src="i/vanw.webp" width="260" height="260" alt="" loading="lazy"></span></div></div></section>

<section class="rv" id="rv0" data-h="l"><div class="w">${s('oH','h2')}<p class="rt" id="rt" hidden></p><p class="nt" style="margin-top:14px" data-t="oN">${t('oN')}</p></div><div class="wi"><ul class="tk" id="rvs">${P.revs()}</ul></div></section>

<section class="dc0 dk" id="docs" data-h="d"><div class="w">${s('dH','h2')}${s('dP','p','ld')}<div class="dg" id="dg">${P.docs()}</div></div></section>

<section class="fq" id="faq" data-h="l"><div class="w"><div>${s('qH','h2')}<p class="nt" data-t="qN">${t('qN')}</p></div><div class="fqs" id="fqs">${P.faq()}</div></div></section>

<section class="ad" id="where" data-h="a"><div class="mp"><div id="map"></div></div><div class="pl">${s('aH','h2')}<p class="adr" id="adr"><span>${t('aD')}</span></p><dl><dt data-t="aT">${t('aT')}</dt><dd><a data-ph>+7 700 000-00-00</a></dd><dt data-t="aG">${t('aG')}</dt><dd data-t="hours">${t('hours')}</dd></dl><div class="pb"><a class="btn" id="gis" href="https://2gis.kz/almaty" target="_blank" rel="noopener" data-t="route">${t('route')}</a><a class="btn b2" style="background:#dfe2df" data-wa href="#calc" data-t="wr">${t('wr')}</a></div></div></section>
</main>
<footer class="ft kb" data-h="d"><div class="w">${s('fH','h2')}<a class="btn b2" href="#cat" data-t="b1">${t('b1')}</a><a class="ph2" data-ph>+7 700 000-00-00</a><p class="nm2" data-br>Прокат инструмента</p><p class="nt" data-t="fN">${t('fN')}</p></div><div class="fs" id="fs" aria-hidden="true"></div></footer>
<a class="wa" data-wa href="#calc" aria-label="WhatsApp">${WA}</a>
<div class="ba" role="region" aria-label="Заявка"><div class="th" id="bth"></div><p id="btx"></p><a class="btn" href="#calc" data-t="go">${t('go')}</a></div>
<dialog class="sh" id="sh"><div class="in2"><button type="button" class="x" aria-label="Закрыть">${X}</button><div id="shi"></div></div></dialog>
<dialog class="zm" id="zm"><div id="zi"></div><button type="button" class="x" aria-label="Закрыть">${X}</button></dialog>
<script type="module" src="js/app.js"></script></body></html>`;
fs.writeFileSync(OUT+'/index.html',html.replace(/(\d\.\d)00\b/g,'$1'));
const sz=f=>(fs.statSync(f).size/1024|0)+' КБ';console.log('html',sz(OUT+'/index.html'),'css',sz(OUT+'/style.css'),fs.readdirSync(OUT+'/js').map(f=>f+' '+sz(OUT+'/js/'+f)).join(', '));
