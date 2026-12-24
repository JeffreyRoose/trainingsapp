(function(){'use strict';
const T=window.TRAININGEN,L=window.L,M=window.M,$=document.getElementById('app'),C=window.COACH,SL='komoppa',SV='komoppa-vorige';
const tijd=L.tijd,kgT=L.kgT,nu=()=>Date.now();
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hoofd=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;

// ---- bewaren ----
function lees(){for(const k of [SL,SV]){try{const x=JSON.parse(localStorage.getItem(k));if(L.geldig(x))return Object.assign(L.nieuw(),x)}catch(e){}}return L.nieuw()}
let st=lees(),kapot=false;
function bewaar(){try{const oud=localStorage.getItem(SL),n=JSON.stringify(st);if(n===oud)return;if(oud)localStorage.setItem(SV,oud);localStorage.setItem(SL,n);kapot=false}catch(e){if(!kapot)meld('Bewaren lukt niet. Is de opslag van je telefoon vol?');kapot=true}}
window.addEventListener('storage',e=>{if(e.key===SL&&e.newValue){st=lees();vernieuw();teken()}});

// ---- geluid en scherm ----
let ac=null,slot=null;
function geluidAan(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}}
function piep(hz,ms){if(!st.set.geluid||!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=hz;o.type='square';g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.01);g.gain.setValueAtTime(.3,t+ms/1000);g.gain.exponentialRampToValueAtTime(.0001,t+ms/1000+.04);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+ms/1000+.06)}catch(e){}}
const wissel=()=>{piep(1320,450);try{navigator.vibrate&&navigator.vibrate(300)}catch(e){}};
async function schermAan(aan){try{if(aan&&!slot&&navigator.wakeLock&&document.visibilityState==='visible'){slot=await navigator.wakeLock.request('screen');slot.addEventListener('release',()=>slot=null)}else if(!aan&&slot){const s=slot;slot=null;await s.release()}}catch(e){slot=null}}

// ---- schermen ----
let sch={n:'thuis'},S=null,installeer=null,laatstePiep=null;
const vernieuw=()=>{S=st.run?M.stappen(st,st.run):null};
function ga(n,x){const was=sch.n;sch=Object.assign({n},x);if(n!=='thuis'&&was==='thuis')history.pushState({s:1},'');teken(true)}
window.addEventListener('popstate',()=>{if(st.run&&!st.run.klaar){M.pauze(st.run,nu());bewaar()}sch={n:'thuis'};teken(true)});
const thuis=()=>{if(history.state&&history.state.s)history.back();else ga('thuis')};
let mt;function meld(t){const m=document.getElementById('melding');m.textContent=t;m.classList.add('aan');clearTimeout(mt);mt=setTimeout(()=>m.classList.remove('aan'),3500)}
const knop=(t,a,c,x)=>`<button class="knop ${c||''}" data-a="${a}" ${x||''}>${t}</button>`;
const boven=(a,b)=>`<div class="boven"><span>${esc(a)}</span><span>${esc(b||'')}</span></div>`;
const chip=(t,a,aan,x)=>`<button class="chip" data-a="${a}" aria-pressed="${!!aan}" ${x||''}>${t}</button>`;
const pm=(a,x,kl,wat)=>[`<button class="pm ${kl||''}" data-a="${a}" data-d="-1" ${x||''} aria-label="${wat||''} minder">−</button>`,`<button class="pm ${kl||''}" data-a="${a}" data-d="1" ${x||''} aria-label="${wat||''} meer">+</button>`];
const gedaan=()=>new Set(st.hist.filter(h=>h.blok===st.blok).map(h=>h.t));
// ---- coach en route ----
const stil=()=>st.set.grap===false||st.stop||(st.run&&st.run.voel==='pijn')||(h=>h&&h.voel==='pijn'&&L.dagnr(h.op)===L.dagnr(nu()))(st.hist[st.hist.length-1])||Object.values(st.adj).some(a=>a.pauze);
const coach=(pose,tekst,kl)=>stil()?'':`<div class="pn coach ${kl||'koraal'}"><p class="wolk">${esc(tekst)}</p><img src="coach-${pose}.webp" alt="Coach Jeffrey" width="760" height="760"></div>`;
const HALTE=[[48,46],[183,46],[318,46],[318,134],[183,134]];
function route(){const t=T[st.pos],g=gedaan(),b=(t.w-1)*5,n=t.dag,lijn='M48 46H290Q318 46 318 74V106Q318 134 290 134H48';
  const af=T.map((x,i)=>[x,i]).filter(([x,i])=>x.w===t.w&&g.has(i)).length,pct=[0,0,135,270,358,493][n];
  return`<div class="pn wit route"><svg viewBox="0 0 356 180" role="img" aria-label="Week ${t.w}. ${af} van de 5 trainingen gedaan. Nu dag ${n}."><path d="${lijn}" class="r0"/><path d="${lijn}" class="r1"/><path d="${lijn}" class="r2" stroke-dasharray="${pct} 2000" ${pct?'':'style="display:none"'}/>
  ${HALTE.map(([x,y],i)=>{const nu=i+1===n,d=g.has(b+i);return`<circle cx="${x}" cy="${y}" r="${nu?36:28}" class="${nu?'geel':d?'vol':'leeg'}" ${nu?'style="stroke-width:6"':''}/>${d&&!nu?`<path d="M${x-11} ${y+1}l8 9 15-18" class="vink"/>`:`<text x="${x}" y="${y+(nu?14:10)}" font-size="${nu?40:29}">${i+1}</text>`}`}).join('')}
  <path d="M44 134v-26l22 9-22 9" class="vlag"/></svg></div>`}
const klein=n=>/^\w+Erg$/.test(n)?n:n.charAt(0).toLowerCase()+n.slice(1);
const hoeVak=(s,t)=>s&&s.hoe?`<div class="vak hoe"><span>${t||'Zo doe je het'}</span><p>${esc(s.hoe)}</p></div>`:'';
const item=x=>`<li><b>${esc(x.naam)}</b>${x.det||x.reps?`<br><b class="aantal">${esc(hoofd(x.det||x.reps))}</b>`:''}${x.hoe?`<br>${esc(x.hoe)}`:''}</li>`;
// Wat een onderdeel inhoudt, in gewone taal.
function blokTekst(b){const n=b.n;return{
  amrap:['AMRAP, '+b.min+' minuten','Doe zoveel rondes als je kunt. Tik na elke ronde op "Ronde klaar" en begin weer bovenaan.'],
  emom:['EMOM, '+n*b.ex.length+' minuten','Elke minuut doe je een andere oefening. Eerder klaar? Wacht dan tot de volgende minuut. De app gaat vanzelf door.'],
  rondes:[n+' rondes','Elke ronde: eerst lopen, dan één andere oefening. Tik als je klaar bent voor de volgende.'],
  optijd:[n+' rondes achter elkaar','Doe de oefeningen achter elkaar en tik op "Ronde klaar". Na '+b.cap+' minuten stopt het vanzelf.'],
  na:[n+' rondes','Doe de oefeningen achter elkaar en begin dan opnieuw.'],
  interval:[n+' keer stevig, dan rustig','Stevig is: je kunt nog een paar woorden zeggen. De app wisselt vanzelf.'],
  zij:['Zijplank, '+n+' keer per kant','De app zegt wanneer je van kant wisselt.'],
  plank:['Plank, '+n+' keer 30 seconden','Tik op Start als je klaar bent voor de volgende.'],
  blokken:b.keys&&b.keys.length>1?[b.keys.length+' toestellen na elkaar','Tik op Start als je klaarstaat bij het volgende toestel.']:['Rustig fietsen','Meteen na het lopen.']}[b.m]||[b.naam,'']}
const datum=ms=>new Date(ms).toLocaleDateString('nl-NL',{day:'numeric',month:'long'});

const V={};
V.intro=()=>`<div class="pn coach koraal"><p class="wolk">Dag pa! Ik ben Jeffrey, je coach. Je komt er niet onderuit.</p><img src="coach-wijst.webp" alt="Coach Jeffrey" width="760" height="760"></div>
<div class="vak"><h2>Zo werkt het</h2><p>Elke week heeft vijf trainingen. Je doet ze op volgorde, op de dagen die jou uitkomen.</p><p>Onderdelen op tijd gaan vanzelf door. Bij herhalingen of afstand tik je als je klaar bent. Rust neem je zelf. Achteraf zeg je hoe het ging, en de app onthoudt dat.</p><p>Wat je invult, blijft alleen op deze telefoon.</p></div>
<div class="alarm"><h2>Stop direct bij pijn of druk op je borst, bijna flauwvallen, hartkloppingen of ongewone benauwdheid.</h2><p>Bel 112 als het in rust niet binnen een paar minuten zakt, of als je flauwvalt. Zakt het wel, train dan niet verder tot een arts ernaar heeft gekeken.</p></div>
<div class="rek"></div>${knop('Ik heb het gelezen','introklaar')}<button class="linkje m" data-a="terugzetten">Ik heb een reservekopie</button>`;

V.thuis=()=>{ if(!st.intro)return V.intro();
  const v=L.vandaag(st,nu(),T),t=T[st.pos],voet=`<div class="rij">${knop('Voortgang','ga','wit','data-n="voortgang"')}${knop('Timer','ga','wit','data-n="timer"')}</div>`;
  if(v.soort==='arts')return`${boven('Training gestopt')}<h1>Laat eerst een arts ernaar kijken</h1><div class="alarm"><p>Zakt het in rust niet binnen een paar minuten, of val je flauw? Bel dan nu 112.</p><a class="knop" href="tel:112">Bel 112</a></div><p>Zakt het wel? Bel dan je huisarts of huisartsenpost, en train niet verder tot een arts ernaar heeft gekeken.</p><div class="rek"></div>${sch.zeker?`<p><b>Heeft een arts gezegd dat je weer mag trainen?</b></p><div class="rij">${knop('Ja','artsok','wit')}${knop('Nee','artsnee','wit')}</div>`:knop('Een arts heeft ernaar gekeken','artsvraag','wit')}`;
  const pijn=Object.entries(st.adj).filter(([,a])=>a.pauze&&!(sch.niet&&sch.niet[a.pauze.op])).map(([k,a])=>`<div class="vak"><p><b>${L.NAAM[k]} staat op pauze</b> sinds ${datum(a.pauze.op)}${a.pauze.plek?' ('+esc(a.pauze.plek.toLowerCase())+')':''}. Is de pijn weg?</p>${nu()-a.pauze.op>7*L.DAG?'<p><b>Het duurt nu langer dan een week. Ga naar je fysiotherapeut of huisarts.</b></p>':''}<div class="rij">${knop('Ja, weer meedoen','pijnweg','wit',`data-k="${k}"`)}${knop('Nog niet','pijnblijft','wit',`data-k="${k}"`)}</div></div>`).join('');
  const kopie=st.hist.length&&nu()-(st.backup||st.hist[0].op)>7*L.DAG?`<div class="vak"><p><b>Tijd voor een reservekopie.</b> Raak je je telefoon kwijt, dan ben je anders alles kwijt.</p>${`<div class="rij">${knop('Reservekopie maken','kopie','wit')}</div>`}</div>`:'';
  const inst=installeer?`<button class="linkje m" data-a="installeer">Zet de app op je beginscherm</button>`:'';
  const kop=boven('Week '+t.w+' van '+T[T.length-1].w,st.blok>1?'Ronde '+st.blok:'');
  const plat=T[st.pos].bl.flatMap(b=>b.keys||b.ex.map(e=>e.k)),l=st.hist[st.hist.length-1],dagen=l?L.dagnr(nu())-L.dagnr(l.op):0,o=st.opens;
  if(v.soort==='bezig'){const r=st.run;return`${kop}${r.klaar||!S[r.i]?`<h1>Nog even je feedback</h1><p>Je training is klaar, maar nog niet opgeslagen.</p><div class="rek"></div>${knop('Naar de feedback','verdergaan')}`:`<h1>Je training loopt nog</h1><div class="vak"><p><b>${r.vrij?'Losse timer':'Dag '+T[r.t].dag+': '+esc(T[r.t].titel)}</b></p><p>Je was bij: ${esc(S[r.i].naam)}.</p></div><div class="rek"></div>${knop('Verdergaan','verdergaan','groot')}${knop('Training stoppen','stopvraag','wit')}`}`}
  if(v.soort==='gedaan')return`${kop}${coach('duim','Klaar voor vandaag. Eén training per dag is genoeg, pa.','koraal mini')}${stil()?'<h1>Klaar voor vandaag</h1><p>Eén training per dag is genoeg.</p>':''}${overzicht(st.pos,'Hierna')}${route()}${pijn}${kopie}<div class="rek"></div>${inst}${voet}`;
  return`${kop}${coach(o%2?'flex':'wijst',C.start(o,plat,dagen),'koraal mini')}${overzicht(st.pos,'Vandaag')}${route()}${pijn}${kopie}<div class="rek"></div>${inst}${voet}`;
};
V.claw=()=>`<div class="pn paars claw"><div class="stralen"></div><h1>The Claw!</h1><img src="coach-klauw.webp" alt="Coach Jeffrey maakt een klauw met zijn hand" width="1000" height="1000"></div><div class="vak"><p class="kop2">${esc(C.claw((st.starts-1)/3|0))}</p></div><button class="knop groot klauwknop" data-a="clawweg"><span>Ik ga al!</span><img src="coach-hand.webp" alt="" width="800" height="468"></button>`;

// Wat er in een training zit, per onderdeel. Gebruikt op het startscherm (kort) en bij Bekijken (met uitleg).
function onderdelen(i,licht){const t=T[i],SS=L.stappen(t,st,{},licht);
  const deel=(d,kop)=>({kop,rijen:SS.filter(s=>s.deel===d&&s.s!=='rust'&&!s.weg&&!/rechterkant$/.test(s.naam)).map(s=>({naam:s.naam.replace(/, linkerkant$/,''),aantal:(s.kg?kgT(s.kg)+' kg, ':'')+(s.reps||(s.sec<=90&&s.sec!==60?s.sec+' seconden':s.sec/60+(s.sec===60?' minuut':' minuten')))+(/linkerkant$/.test(s.naam)?' per kant':''),hoe:s.hoe.replace(/linkerzij/,'zij')}))});
  const zien=L.blokken(t,st).map((b,bi)=>{const u=[];SS.filter(s=>s.b===bi).forEach(s=>(s.items&&s.items.length?s.items:s.k&&s.s!=='rust'?[s]:[]).forEach(x=>{if(x.k!=='rust'&&!u.some(y=>y.k===x.k))u.push(x)}));
    const w=SS.find(s=>s.b===bi&&s.s==='af'&&!s.vast),duur=w?(w.sec%60?w.sec+' seconden':w.sec/60+(w.sec===60?' minuut':' minuten')):'';
    const kop=b.m==='test'?['Startgewicht zoeken','Dit doe je één keer. Elke set van 5 wordt iets zwaarder.']:b.m==='sets'?['Kracht','']:b.m==='run'?['Buiten','']:blokTekst(b);
    return{kop:kop[0],uitleg:kop[1],rijen:u.map(x=>{const a=L.A(st,x.k);return{k:x.k,naam:x.naam.replace(/,? links$/,''),hoe:x.hoe,pauze:!!a.pauze,weg:x.weg,
      aantal:x.weg?(a.nooit?'Doe je niet meer':'Staat op pauze'):x.s==='set'?`${x.n} x ${x.reps.replace(/^(\d+) herhalingen$/,'$1 keer').replace(/^./,c=>c.toLowerCase())}${x.kg?', '+kgT(x.kg)+' kg':''}`:x.s==='test'?'Van '+kgT(x.kgs[0])+' tot hooguit '+kgT(x.kgs[x.kgs.length-1])+' kg':hoofd(['zij','plank','blokken'].includes(b.m)?duur+(b.m==='zij'?' per kant':'')+(x.licht&&!x.ruil&&/zij|plank/.test(b.m)?', op je knieën':''):x.det)}})}});
  return[deel('wu','Warming-up'),...zien,deel('cd','Cooling-down')]}
const vind=i=>`<div class="vak"><b>Wat vind je van deze training?</b><div class="chips twee">${chip('Goed zo','trvind',!zwaarNu(i),`data-v="goed" data-t="${i}"`)}${chip('Te zwaar','trvind',zwaarNu(i),`data-v="zwaar" data-t="${i}"`)}</div></div>`;
function overzicht(i,wanneer){const t=T[i],licht=lichtNu(),nuT=wanneer==='Vandaag';
  return`<div class="vak vandaag"><p class="wanneer">${wanneer}: dag ${t.dag}</p><h1>${esc(t.titel)}</h1><p>${t.soort}, ongeveer ${t.min} minuten</p>${licht?`<p><b>${terugNu()?'Je bent er even uit geweest':'Je vond deze training te zwaar'}. Daarom zie je de lichtere versie.</b></p>`:''}${nuT?knop('Start training','vraag'):''}<p class="tip">Tik op een oefening voor uitleg. Daar kun je ook zeggen dat hij te zwaar is, of dat je hem niet wilt doen.</p>
  ${onderdelen(i,licht).map(d=>`<h2 class="deelkop">${esc(d.kop)}</h2>${d.uitleg?`<p>${esc(d.uitleg)}</p>`:''}${d.rijen.map(x=>d.uitleg!=null&&!x.pauze?`<button class="oefknop ${x.weg?'uit':''}" data-a="voorkeur" data-k="${x.k}"><span><b>${esc(x.naam)}</b>${esc(x.aantal)}</span><i aria-hidden="true">›</i></button>`:x.hoe&&!x.pauze?`<details><summary class="oefknop"><span><b>${esc(x.naam)}</b>${esc(x.aantal)}</span><i aria-hidden="true">›</i></summary><p>${esc(x.hoe)}</p></details>`:`<p class="oefregel"><b>${esc(x.naam)}</b>${esc(x.aantal)}</p>`).join('')}`).join('')}</div>${vind(i)}${knop(nuT?'Start training':'Toch nu trainen','vraag',nuT?'':'wit')}`}
V.bekijk=()=>{const i=sch.t,t=T[i],g=gedaan().has(i),mag=i===st.pos&&!st.run;
  return`${boven('Week '+t.w+', dag '+t.dag,t.soort)}<h1>${esc(t.titel)}</h1><p>${esc(t.doel)} Ongeveer ${t.min} minuten.${g?' <b>Al gedaan.</b>':''}</p>${onderdelen(i,i===st.pos?lichtNu():zwaarNu(i)).map(d=>`<div class="vak"><h2>${esc(d.kop)}</h2>${d.uitleg?`<p>${esc(d.uitleg)}</p>`:''}${d.rijen.map(x=>`<div class="oefrij"><p><b>${esc(x.naam)}</b><br><b class="aantal">${esc(x.aantal)}</b><br>${esc(x.hoe)}</p>${d.uitleg==null||x.pauze?'':`<button class="linkje" data-a="voorkeur" data-k="${x.k}">Te zwaar of iets anders</button>`}</div>`).join('')}</div>`).join('')}${vind(i)}
  ${st.run?'':mag?knop('Start training','vraag'):knop('Maak dit de volgende training','kies','wit',`data-t="${i}"`)}${knop('Terug','terug','wit')}`};
V.voorkeur=()=>{const k=sch.k,a=L.A(st,k),i=sch.t,t=T[i],x=onderdelen(i,i===st.pos?lichtNu():zwaarNu(i)).flatMap(d=>d.rijen).find(r=>r.k===k)||{},e=L.blokken(t,st).flatMap(b=>b.keys?b.keys.map(q=>Object.assign({},b.ex[0],{k:q,d:''})):b.ex).find(e=>e.k===k),nuV=a.nooit?'nooit':a.ruil||(a.licht?'licht':a.n?'':'gewoon');
  const o=(v,kop,u)=>`<button class="vak kaart ${nuV===v?'aan':''}" data-a="zetvoorkeur" data-v="${v}" aria-pressed="${nuV===v}"><p class="kop2">${kop}</p>${u?`<p>${esc(u)}</p>`:''}</button>`;
  // Kilo's of tempo direct bijstellen, als deze oefening die heeft.
  const b=L.gewogen(t,k),test=L.blokken(t,st).some(q=>q.m==='test'&&q.ex[0].k===k),bij=[];if(!a.nooit&&!a.ruil&&!a.licht&&!L.lichtDoorSchema(st,t,k)){
    if(b&&!test){const kg=n=>{const s=L.kopie(st);s.adj[k]=Object.assign({},a,{n:(a.n||0)+n});return L.gewicht(s,k,b)},w=kg(0);if(kg(-1)<w)bij.push(o('min','Te zwaar',`Voortaan ${kgT(kg(-1))} kg in plaats van ${kgT(w)} kg.`));bij.push(o('plus','Te licht',`Voortaan ${kgT(kg(1))} kg in plaats van ${kgT(w)} kg.`))}
    else if(k==='loop'){bij.push(o('min','Te snel','Voortaan 0,5 km/u langzamer.'));if(a.n<0)bij.push(o('plus','Te langzaam','Voortaan 0,5 km/u sneller.'))}}
  return`${boven('Oefening')}<h1>${esc(x.naam||L.NAAM[k])}</h1><p class="kop2">${esc(x.aantal||'')}</p>${x.weg?'':hoeVak(x)}<h2>Wat vind je van deze oefening?</h2><p>De app onthoudt het voor alle trainingen. Je kunt het hier altijd weer veranderen.</p>${o('gewoon','Goed zo','Doe hem zoals in het schema.')}${bij.join('')}${o('licht',bij.length?'Makkelijkere versie':'Te zwaar',(bij.length?'':'Voortaan de makkelijkere versie. ')+L.gewoon(k,e.l))}${L.wisselOpties(k,e.d).map(x=>o(x,'Liever: '+klein(L.ruilNaam(k,x)),x==='anders'?window.HOE.VERV[k].hoe:'')).join('')}${o('nooit','Wil of kan ik niet','De app slaat deze oefening voortaan over.')}<div class="rek"></div>${knop('Terug','voorkeurterug','wit')}`};
V.check=()=>{const t=T[st.pos],terug=lichtNu();if(!sch.pijn)return`${boven('Dag '+t.dag,'Voor je begint')}<h1>Hoe voel je je vandaag?</h1><div class="rek"></div>${knop('Fit','voel','groot','data-v="fit"')}<p class="midden">${terug?(terugNu()?'Je bent er even uit geweest':'Je vond deze training te zwaar')+', dus je krijgt de lichtere versie.':'Je doet de gewone training.'}</p>${knop('Moe of slecht geslapen','voel','groot paarsk','data-v="moe"')}<p class="midden">Je doet vandaag de lichtere versie.</p>${knop('Ik heb ergens pijn','voel','rood groot','data-v="pijn"')}<p class="midden">Je kiest waar. De app past je training aan.</p><div class="rek"></div><button class="linkje m" data-a="voel" data-v="gewoon">${terug?'Toch de gewone training':'Overslaan en beginnen'}</button>`;
  const ks=L.oefeningen(t).filter(k=>!L.A(st,k).nooit&&!L.A(st,k).pauze),n=ks.filter(k=>sch.uit[k]).length,x=sch.plek&&(st.klacht||{})[sch.plek],lang=x&&nu()-x.laatst<=14*L.DAG&&nu()-x.eerste>7*L.DAG;
  return`${boven('Dag '+t.dag,'Voor je begint')}<div class="alarm"><h2>Druk of pijn op de borst, bijna flauwvallen, hartkloppingen of ongewoon benauwd</h2><p>Train niet. Bel 112 als het in rust niet binnen een paar minuten zakt.</p>${knop('Dit heb ik','alarm')}</div><h1>Waar heb je pijn?</h1><div class="chips" style="margin:0">${Object.keys(window.HOE.PIJN).map(p=>chip(p,'checkplek',sch.plek===p,`data-p="${p}"`)).join('')}</div>
  ${sch.plek?`${lang?'<div class="vak"><p><b>Je hebt hier al langer dan een week last van. Ga naar je fysiotherapeut of huisarts.</b></p></div>':''}<div class="vak"><h2>Dit sla je vandaag over</h2><p>Geel sla je over. Tik op een oefening om dat te veranderen.</p><div class="chips twee">${ks.map(k=>chip(L.NAAM[k],'checkuit',sch.uit[k],`data-k="${k}"`)).join('')}</div></div><p>Doet iets in de warming-up pijn? Sla het dan ook over.</p><div class="rek"></div>${n>ks.length/2?'<p><b>Er blijft weinig over. Niet trainen is vandaag waarschijnlijk beter.</b></p>'+knop('Vandaag niet trainen','checkrust')+(n<ks.length?knop('Toch beginnen','checkstart','wit'):''):knop('Begin zonder deze','checkstart')+knop('Vandaag niet trainen','checkrust','wit')}`:'<div class="rek"></div>'}${knop('Terug','vraag','wit')}`};

// ---- tijdens de training ----
const perKant=kg=>{const s=L.schijven(kg,st.set.stang,st.set.schijven);if(!s)return['Stang','lichtere stang'];return[s.rest?`Per kant (${kgT(s.rest*1)} kg lager)`:'Per kant',s.per.length?s.per.map(kgT).join(' + ')+' kg':'geen schijven']};
const BAR=['squat','deadlift','press'];
const setPaneel=(l,re,s,kg,reps,bar)=>`<div class="pn paars groei"><div class="boven"><span>${esc(l)}</span><span>${esc(re)}</span></div><h1>${esc(s.naam)}</h1>${kg?`<div class="kilo"><b>${kgT(kg)}</b> <span>kg</span></div>`:''}</div>`;
const doePaneel=(reps,kg,bar)=>{const p=bar&&kg?perKant(kg):null;return`<div class="rij"><div class="vak"><span>Doe</span><p class="kop2">${esc(reps)}</p></div>${p?`<div class="vak"><span>${p[0]}</span><p class="kop2">${p[1]}</p></div>`:''}</div>`};
const volg=()=>{const nuS=S[st.run.i],rust=nuS.s==='rust';let j=st.run.i+1;while(S[j]&&(M.overslaan(S[j],st.run)||(!rust&&S[j].s==='rust'&&!S[j].vast)))j++;const s=S[j];
  if(!s)return rust?'':'<div class="vak"><span>Hierna</span><p class="kop2">Klaar</p></div>';
  return`<div class="vak"><span>Hierna</span><p class="kop2">${s.s==='poort'?blokTekst(L.blokken(T[st.run.t],st)[s.b])[0]:esc(s.naam)}${s.s==='set'||s.s==='test'?', set '+s.i+(s.kg?', '+kgT(s.s==='set'&&st.run.kgnu&&st.run.kgnu[s.k]||s.kg)+' kg':''):s.s==='doe'?', '+esc(s.reps.split(',')[0]):s.det&&s.s!=='poort'?', '+esc(s.det.split(/, |\. /)[0].replace(/^[A-Z](?=[a-z])/,x=>x.toLowerCase())):''}</p>${rust&&s.hoe?`<p>${esc(s.hoe)}</p>`:''}</div>`};
const anders='<button class="linkje m" data-a="ga" data-n="anders">Te zwaar, iets anders of pijn</button>';
const hulp=()=>`<div class="rij">${knop('Te zwaar of anders','ga','wit','data-n="anders"')}${knop('Pijn of klachten','ga','rood','data-n="pijn"')}</div>`;
const tijdPaneel=(kl,l,re,titel,det,balk,extra)=>`<div class="pn ${kl} tijd"><div class="boven"><span>${esc(l)}</span><span>${esc(re||'')}</span></div>${titel?`<h1>${esc(titel)}</h1>`:''}${det?`<p class="det">${esc(det)}</p>`:''}<div class="klok" id="klok"></div>${balk?'<div class="balk"><i id="balk"></i></div>':''}${extra||''}</div>`;
V.bezig=()=>{const r=st.run,s=S[r.i];if(!s)return'';const dag=r.vrij?'':'Dag '+T[r.t].dag,blok=r.vrij||s.deel?null:L.blokken(T[r.t],st)[s.b],deel=r.vrij?'Losse timer':s.sub||(s.s==='poort'?'Volgend onderdeel':blokTekst(blok)[0]),kop=boven(deel,dag);
  const heen=`<div class="rij">${r.i?knop('Vorige','vorige','wit'):''}${knop('Overslaan','volgende','wit')}</div>`;
  if(r.vooraf!=null){let j=s.s==='poort'?r.i+1:r.i;while(S[j]&&M.overslaan(S[j],r))j++;const q=S[j]||s;return`${tijdPaneel('paars','Ga klaarstaan',dag,q.naam||'',hoofd(q.det))}${hoeVak(q)}${(q.items||[]).length?`<div class="vak"><ul class="l">${q.items.filter(x=>!x.weg).map(item).join('')}</ul></div>`:''}<div class="rek"></div>${knop('Nu beginnen','direct','groot')}${knop('Pauze','pauze','wit')}`}
  if(r.pauze){const w=isFinite(M.duur(s,r));return`<div class="pn paars">${boven('Pauze',dag)}<h1>${esc(s.naam)}</h1><p class="det">${w?'Nog '+tijd((M.duur(s,r)-r.basis)/1000)+' te gaan':'Je stond op '+tijd(r.basis/1000)}</p></div><div class="rek"></div>${knop('Verdergaan','verder','groot')}${r.vrij?'':(keysVan(s).length?hulp():knop('Pijn of klachten','ga','rood','data-n="pijn"'))}${heen}${knop(r.vrij?'Timer stoppen':'Training stoppen',r.vrij?'weggooien':'stopvraag','wit')}`}
  if(s.s==='poort'){const u=blok?blokTekst(blok):[s.naam,''];return`${kop}<h1>${esc(u[0])}</h1>${u[1]?`<p>${esc(u[1])}</p>`:''}${s.items.length?`<div class="vak"><ul class="l">${s.items.filter((x,i,a)=>!x.weg&&a.findIndex(y=>y.k===x.k)===i).map(item).join('')}</ul></div>`:''}<div class="rek"></div>${knop('Start','begin','groot')}<p class="midden">Je hebt daarna 10 tellen om klaar te gaan staan.</p>${r.vrij?knop('Stoppen','weggooien','wit'):hulp()}${r.vrij?'':heen}`}
  if(s.poort&&r.wacht)return`<div class="pn koraal"><div class="boven"><span>${esc(deel)}</span><span>${esc(dag)}</span></div><h1>${esc(s.naam)}</h1><p class="det">${esc(hoofd(s.det)||(s.sec%60?s.sec+' seconden':s.sec/60+' minuten'))}</p></div>${hoeVak(s)}${s.buiten&&!s.ruil?'<div class="vak"><p>De app houdt de tijd bij, niet de afstand. Je scherm mag uit, de tijd loopt gewoon door.</p></div>':''}${s.deel==='cd'?'<p>Daarna gaat de app vanzelf door naar de volgende rekoefening.</p>':''}<div class="rek"></div>${knop('Start','begin2','groot')}${s.buiten?hulp():''}${heen}`;
  if(s.s==='doe'){const m=s.reps.match(/^(\d+ keer),? ?(.*)$/),p=s.kg?perKant(s.kg):null;return`<div class="pn koraal tijd"><div class="boven"><span>${esc(s.sub)}</span><span>${esc(dag)}</span></div><h1>${esc(s.naam)}</h1><p class="groots">${m[1]}</p>${m[2]?`<p class="det">${esc(m[2])}</p>`:''}</div>${p?`<div class="rij"><div class="vak"><span>Gewicht</span><p class="kop2">${kgT(s.kg)} kg</p></div><div class="vak"><span>${p[0]}</span><p class="kop2">${p[1]}</p></div></div>`:''}${hoeVak(s)}<div class="rek"></div>${knop('Klaar, volgende','klaar','groot')}<div class="rij">${knop('Vorige','vorige','wit')}${knop('Pijn of klachten','ga','rood','data-n="pijn"')}</div>`}
  const vorige='<button class="linkje m" data-a="vorige">Vorige stap</button>';
  if(s.s==='set'){const kg=s.i&&r.kgnu&&r.kgnu[s.k]!=null?r.kgnu[s.k]:s.kg,bar=!s.licht&&BAR.includes(s.k)||s.licht&&s.k==='deadlift',e=BAR.includes(s.k)&&!(s.licht&&s.k!=='deadlift')?'2,5 kg':'2 kg';
    return`${setPaneel('Set '+s.i+' van '+s.n,dag,s,kg)}${kg?`<div class="rij">${knop('− '+e,'kg','wit','data-d="-1"')}${knop('+ '+e,'kg','wit','data-d="1"')}</div>`:''}${doePaneel(s.reps.replace(/^(\d+) herhalingen$/,'$1 keer'),kg,bar)}${hoeVak(s)}<p>${s.k==='squat'&&!s.licht?'Zet de veiligheidssteunen op de goede hoogte. ':''}${esc(s.uitleg)}</p><div class="rek"></div>${knop('Set klaar','klaar','groot')}${hulp()}${vorige}`}
  if(s.s==='test'){ if(r.vraag)return`${boven('Startgewicht, '+kgT(s.kg)+' kg',dag)}<h1>Hoeveel goede herhalingen had je nog gekund?</h1><p>Wees eerlijk, hierop rekent de app je gewichten uit.</p><div class="rek"></div>${knop('Meer dan 2','oordeel','','data-o="meer"')}${knop('Precies 2','oordeel','','data-o="precies"')}${knop('Minder dan 2, of het werd slordig','oordeel','','data-o="minder"')}<button class="linkje m" data-a="tochniet">Terug</button>`;
    return`${setPaneel('Startgewicht, set '+s.i,dag,s,s.kg)}${doePaneel('5 keer',s.kg,true)}${hoeVak(s)}<p>${s.k==='squat'?'Zet de veiligheidssteunen op de goede hoogte. ':''}Zo zoekt de app je gewicht: elke set iets zwaarder. Dit doe je maar één keer. Stop als het slordig wordt.</p><div class="rek"></div>${knop('Set klaar','testset','groot')}${hulp()}${vorige}`}
  if(s.s==='rust')return`${tijdPaneel('paars',s.sub||(s.deel?'Even klaarmaken':'Tussendoor'),dag,s.naam,s.det,true)}${volg()}<div class="rek"></div>${knop('Pauze','pauze')}${s.vast?'':`<div class="rij">${knop('30 tellen extra','extra','wit')}${knop('Nu verder','volgende','wit')}</div>`}`;
  if(s.s==='amrap'||s.s==='optijd')return`${tijdPaneel('koraal',s.ronden?'Op tijd':'AMRAP',s.ronden?'Ronde '+Math.min(s.ronden,(r.ronden[s.id]||0)+1)+' van '+s.ronden:'Rondes klaar: '+(r.ronden[s.id]||0),'','',s.s==='amrap')}${s.items.length?`<div class="vak"><ul class="l kort">${s.items.filter(x=>!x.weg).map(item).join('')}</ul></div>`:''}<div class="rek"></div>${knop('Ronde klaar','ronde','groot')}<div class="rij">${r.ronden[s.id]?knop('Ronde eraf','rondeaf','wit'):''}${knop('Pauze','pauze','wit')}</div>${r.vrij?'':anders}`;
  if(s.s==='op')return`${tijdPaneel('koraal',deel,dag,s.naam,hoofd(s.det),false,s.raming?`<p>Reken op ongeveer ${tijd(s.raming)}.</p>`:s.buiten?'<p>Je scherm mag uit, de tijd loopt door.</p>':'')}${hoeVak(s)}${volg()}<div class="rek"></div>${knop('Klaar, volgende','klaar','groot')}${knop('Pauze','pauze','wit')}${anders}`;
  return`${tijdPaneel('koraal',s.kop?'EMOM':deel,s.kop?s.sub:dag,s.naam,hoofd(s.det),true,s.vast&&!r.vrij?'<p>Eerder klaar? Dan wacht je tot de volgende.</p>':'')}${hoeVak(s)}${volg()}<div class="rek"></div>${knop('Pauze','pauze')}<div class="rij">${knop('Vorige','vorige','wit')}${knop('Volgende','volgende','wit')}</div>${r.vrij||!keysVan(s).length?'':anders}`;
};
const METING={squat:'Squat, set van 5',deadlift:'Deadlift, set van 5',press:'Drukken, set van 5',run:'4 km buiten'};
const toon=(m,v)=>m==='run'?tijd(v):kgT(v)+' kg';

const exVan=k=>{for(const b of T[st.run.t].bl){const e=b.ex.find((e,i)=>(b.keys?b.keys[i]||b.keys[0]:e.k)===k)||(b.keys&&b.keys.includes(k)?b.ex[0]:null);if(e)return Object.assign({},e,{k})}return null};
const keysVan=s=>s?[...new Set((s.k?[s.k]:(s.items||[]).filter(x=>x&&x.k&&!x.weg).map(x=>x.k)).filter(k=>k!=='rust'))]:[];
V.anders=()=>{const ks=keysVan(S[st.run.i]),k=sch.k||(ks.length===1?ks[0]:null);
  if(!k)return`${boven('Andere oefening')}<h1>Welke wil je veranderen?</h1>${ks.map(x=>knop(L.NAAM[x],'andersk','wit',`data-k="${x}"`)).join('')}<div class="rek"></div>${knop('Terug','terugtraining')}`;
  const e=exVan(k),o=st.run.over[k]||{},s=S.find(x=>x.k===k)||{},isL=o.licht!=null?o.licht:(st.run.licht||L.A(st,k).licht);
  return`${boven('Andere oefening')}<h1>${L.NAAM[k]}</h1><p>Dit geldt voor de rest van deze training.</p>${isL?knop('Terug naar de gewone versie','zetover','wit',`data-k="${k}" data-licht="0"`):`<div class="vak"><p><b>Lichter</b></p><p>${esc(L.gewoon(k,e.l))}</p><div class="rij">${knop('Doe de lichtere versie','zetover','wit',`data-k="${k}" data-licht="1"`)}</div></div>`}${L.wisselOpties(k,e.d).map(x=>knop('Doe '+klein(L.ruilNaam(k,x)),'zetover','wit',`data-k="${k}" data-ruil="${x}"`)).join('')}${knop('Vandaag overslaan','zetover','wit',`data-k="${k}" data-skip="1"`)}${knop('Pijn of klachten','ga','rood','data-n="pijn"')}<div class="rek"></div>${knop('Terug','terugtraining')}`};
V.pijn=()=>{const r=st.run,ks=sch.naf?feedbackKeys():keysVan(S&&S[r.i]),k=sch.k||(ks.length===1?ks[0]:null);
  return`${boven('Pijn of klachten')}<h1>Wat voel je?</h1><div class="alarm"><h2>Druk of pijn op de borst, bijna flauwvallen, hartkloppingen of ongewoon benauwd</h2><p>Stop nu. Bel 112 als het in rust niet binnen een paar minuten zakt, of als je flauwvalt.</p><a class="knop" href="tel:112" data-a="alarm">Bel 112</a>${knop('Dit heb ik, ik stop','alarm')}</div>
  <h2>Pijn in een spier of gewricht</h2><div class="chips" style="margin:0">${['Schouder','Rug','Heup','Knie','Enkel','Anders'].map(p=>chip(p,'plek',sch.plek===p,`data-p="${p}"`)).join('')}</div>
  ${ks.length>1?`<h2>Bij welke oefening?</h2><div class="chips" style="margin:0;grid-template-columns:1fr 1fr">${ks.map(x=>chip(L.NAAM[x],'pijnk',k===x,`data-k="${x}"`)).join('')}</div>`:''}
  ${k?`<div class="vak"><p><b>Stop met: ${L.NAAM[k].toLowerCase()}.</b> Die staat dan op pauze tot jij zegt dat de pijn weg is. Langer dan een week pijn? Ga naar je fysiotherapeut of huisarts.</p></div>`:''}<div class="rek"></div>${k?knop(sch.naf?'Zet op pauze':'Oefening overslaan','pijnpauze','',`data-k="${k}"`):''}${sch.naf?'':knop('Training stoppen','stopvraag','wit')}${knop('Terug',sch.naf?'naarfeedback':'terugtraining','wit')}`};
V.stop=()=>`<h1>Training stoppen?</h1><p>Je kunt ook later verdergaan. De app onthoudt waar je was.</p><div class="rek"></div>${knop('Later verdergaan','later')}${st.run.vrij?'':knop('Stoppen en wel opslaan','afronden','wit')}${knop('Weggooien','weggooien','rood')}${knop('Terug naar de training','terugtraining','wit')}`;

// ---- na de training ----
function feedbackKeys(){const r=st.run,tot=r.gestopt!=null?r.gestopt:S.length,u=[];S.slice(0,tot).forEach(s=>{if(s.weg||s.deel||s.s==='rust')return;keysVan(s).forEach(k=>{if(!u.includes(k)&&!(r.over[k]||{}).skip&&!L.A(st,k).pauze)u.push(k)})});return u}
V.feedback=()=>{const r=st.run,f=r.fb=r.fb||{o:{},c:null,n:''},ks=feedbackKeys(),tot=r.gestopt==null?S.length:r.gestopt;const am=S.slice(0,tot).filter(s=>s.s==='amrap'&&!s.weg);
  const q=(a,x,w,v)=>{const p=pm(a,x,'k',w);return`<div class="pn wit rijtje"><b>${w==='rondes'?'Rondes in de AMRAP':'Tijd 4 km'}</b><span>${p[0]}<b class="getal">${v}</b>${p[1]}</span></div>`};
  return`${r.half||r.gestopt!=null?'':coach('duim',C.klaar(st.hist.length,f.c),'paars')}<h1>Hoe ging het?</h1><p>Alles staat op goed. Tik alleen aan wat anders was.</p>${ks.map(k=>`<div class="pn wit rijtje"><b>${(x=>x?L.ruilNaam(k,x):L.NAAM[k])((r.over[k]||{}).ruil||L.A(st,k).ruil)}${r.kg[k]?', '+kgT(r.kg[k])+' kg':r.test[k]?', '+kgT(r.test[k])+' kg':''}</b><span>${[['licht','Licht'],['goed','Goed'],['zwaar','Zwaar']].map(([o,n])=>chip(n,'fb',(f.o[k]||'goed')===o,`data-k="${k}" data-o="${o}" aria-label="${L.NAAM[k]}: ${n==='Goed'?'goed':'te '+n.toLowerCase()}"`)).join('')}</span></div>`).join('')}
  ${am.map(s=>q('fbronde',`data-id="${s.id}"`,'rondes',r.ronden[s.id]||0)).join('')}${r.uit.run?q('fbtijd','','minuten',tijd(r.uit.run)):''}
  <div class="vak"><b>Hoe zwaar was de hele training?</b><div class="chips vijf">${[1,2,3,4,5,6,7,8,9,10].map(n=>chip(n,'fbc',f.c===n,`data-c="${n}"`)).join('')}</div><p>1 is heel licht, 10 is alles gegeven.</p></div>
  ${f.open||f.n?`<label><b>Notitie</b><textarea id="notitie" maxlength="500">${esc(f.n)}</textarea></label><p>Alleen om te onthouden. De training verandert er niet door.</p>`:'<button class="linkje m" data-a="notitie">Iets opschrijven</button>'}
  ${knop('Ik had pijn of klachten','napijn','rood')}${knop('Verder','voorstel')}`};
function metingenIn(s,r,n){for(const k in r.test)L.meting(s,k,r.test[k],n);if(r.uit.run)L.meting(s,'run',r.uit.run,n)}
function maakVoorstel(){const r=st.run,o={};feedbackKeys().forEach(k=>o[k]=r.fb.o[k]||'goed');const k2=L.kopie(st);metingenIn(k2,r,nu());r.v=L.voorstellen(k2,T,r,o)}
V.voorstel=()=>{const r=st.run,v=r.v.filter(x=>!x.onzichtbaar),k2=L.kopie(st);metingenIn(k2,r,nu());
  const testen=Object.keys(r.test).map(k=>`<div class="vak"><h2>${L.NAAM[k]}</h2><p class="kop2">Voortaan ${kgT(L.gewicht(k2,k,L.gewogen(T[L.volgendeGewogen(T,r.t,k)],k),null,false))} kg</p><p>Berekend uit je set van 5 met ${kgT(r.test[k])} kg.</p></div>`).join('');
  return`${boven('Volgende keer')}<h1>${v.some(x=>x.zet&&!x.stil)?'Dit wil de app aanpassen':testen?'Je gewicht is bepaald':'Er verandert niets aan je oefeningen'}</h1>${testen}${v.map(x=>{const i=r.v.indexOf(x);return`<div class="vak"><h2>${esc(x.kop)}</h2>${x.van!=null?`<p class="kop2">${kgT(x.van)} kg wordt ${kgT(x.naar)} kg</p>`:`<p class="kop2">${esc(x.tekst)}</p>`}<p>${esc(x.waarom)}</p>${x.zet&&!x.stil&&!x.info?`<div class="chips twee">${chip(x.van!=null?'Doe '+kgT(x.naar)+' kg':'Doe maar','vkeuze',!x.nee,`data-i="${i}" data-nee="0"`)}${chip(x.van!=null?'Houd '+kgT(x.van)+' kg':esc(x.houd||'Niet doen'),'vkeuze',x.nee,`data-i="${i}" data-nee="1"`)}</div>`:''}</div>`}).join('')}${!v.length&&!testen?'<div class="vak"><p>Alles ging goed, dus de app laat alles staan.</p></div>':''}<div class="rek"></div>${knop('Opslaan en klaar','opslaan')}${knop('Terug','naarfeedback','wit')}`};
function opslaan(){const r=st.run,n=nu(),t=T[r.t];L.toepassen(st,r.v,r,n);metingenIn(st,r,n);
  st.hist.push({t:r.t,w:t.w,dag:t.dag,blok:st.blok,op:n,cijfer:r.fb.c,licht:r.licht,duur:Math.round((n-r.begin)/6e4),voel:r.voel,kg:r.kg,test:r.test,uit:r.uit,ronden:r.ronden,n:r.fb.n||undefined,half:r.gestopt!=null||undefined});
  st.terug=r.lang?1:0;
  const af={t:r.t,ronde:r.t+1>=T.length};st.pos=(r.t+1)%T.length;if(af.ronde)st.blok++;st.run=null;S=null;bewaar();ga('af',af)}
// Zelfde training in een eerdere ronde, om je rondes mee te vergelijken.
const eerder=h=>st.hist.filter(x=>x!==h&&x.t===h.t&&!x.licht&&!x.half).pop();
V.af=()=>{const t=T[sch.t],h=st.hist[st.hist.length-1]||{},e=eerder(h),am=h.ronden&&Object.entries(h.ronden).find(([,n])=>n);return`${h.half?'':coach('flex',C.stand(st.hist.length))}<h1>${sch.ronde?'Alle 20 trainingen gedaan!':'Dag '+t.dag+' zit erop'}</h1><div class="vak"><p class="det">${sch.ronde?'De volgende keer begin je weer bij week 1, met je eigen aanpassingen.':'Dit was training '+st.hist.length+'. Hij is opgeslagen.'}</p>${am?`<p>Je deed ${am[1]} rondes${e&&e.ronden&&e.ronden[am[0]]?`, vorige keer waren het er ${e.ronden[am[0]]}`:''}.</p>`:''}</div><div class="rek"></div>${knop('Klaar','thuis')}${knop('Deel resultaat','deel','wit')}`};

// ---- voortgang en instellingen ----
const kgLijst=k=>st.hist.filter(h=>h.kg&&h.kg[k]).map(h=>h.kg[k]);
const lijntje=a=>{a=a.slice(-12);if(new Set(a).size<2)return'';const lo=Math.min(...a),hi=Math.max(...a),y=v=>hi===lo?20:34-(v-lo)/(hi-lo)*28,x=i=>14+i*(172/(a.length-1));return`<svg class="lijntje" viewBox="0 0 200 40" aria-hidden="true"><polyline points="${a.map((v,i)=>x(i)+','+y(v)).join(' ')}"/><circle cx="${x(a.length-1)}" cy="${y(a[a.length-1])}" r="9"/></svg>`};
V.voortgang=()=>{const D=L.dagnr(nu()),n=d=>st.hist.filter(h=>D-L.dagnr(h.op)<d).length,g=gedaan();
  const res=['squat','deadlift','press','row'].map(k=>{const a=kgLijst(k),t=L.laatste(st,k);if(!a.length&&t==null)return'';const v=a.length?a[a.length-1]:t,o=a.length>1?a[a.length-2]:null;return`<div class="regel"><span><b>${L.NAAM[k]}</b><br>${!a.length?'Startgewicht, set van 5':o==null?'Eerste keer':o===v?'Gelijk aan vorige keer':'Vorige keer '+kgT(o)+' kg'}</span>${lijntje(a)}<span class="getal">${kgT(v)} kg</span></div>`}).join('');
  const ru=st.metingen.run||[],lr=ru.length&&ru[ru.length-1].v,vr=ru.length>1&&ru[ru.length-2].v;
  return`${coach('flex',C.stand(st.opens))}<div class="vak"><h1>${st.hist.length===1?'1 training gedaan':st.hist.length+' trainingen gedaan'}</h1></div><div class="rij"><div class="pn paars"><p class="cijfer">${n(7)}</p><b>in 7 dagen</b></div><div class="pn paars"><p class="cijfer">${n(28)}</p><b>in 4 weken</b></div></div>
  <div class="vak"><h2>${st.blok>1?'Ronde '+st.blok:'Deze ronde'}</h2><div class="raster">${T.map((t,i)=>`${t.dag===1?`<b>Week ${t.w}</b>`:''}<button class="${g.has(i)?'d':''} ${i===st.pos?'nu':''}" data-a="bekijk" data-t="${i}" aria-label="Week ${t.w} dag ${t.dag}, ${esc(t.titel)}${g.has(i)?', gedaan':i===st.pos?', volgende':''}">${g.has(i)?'<svg viewBox="0 0 40 40"><path d="M9 21l8 9 15-18" class="vink"/></svg>':t.dag}</button>`).join('')}</div><p>Tik op een training om hem te bekijken.</p></div>
  <div class="vak"><h2>Gewichten en tijden</h2>${res||lr?res+(lr?`<div class="regel"><span><b>4 km buiten</b><br>${vr?'Vorige keer '+tijd(vr):'Eerste keer'}</span>${lijntje(ru.map(x=>-x.v))}<span class="getal">${tijd(lr)}</span></div>`:''):'<p>Na je eerste training zie je hier je gewichten.</p>'}</div>
  ${st.hist.length?`<div class="vak"><h2>Laatste trainingen</h2>${st.hist.slice(-5).reverse().map(h=>`<div class="regel"><span><b>${esc(T[h.t].titel)}</b><br>${datum(h.op)}${h.licht?', lichter':''}${h.half?', deels gedaan':''}${h.n?`<br>${esc(h.n)}`:''}</span><span class="getal">${h.cijfer?h.cijfer+'<small> van 10</small>':''}</span></div>`).join('')}</div>`:''}
  ${knop('Losse timer','ga','wit','data-n="timer"')}${knop('Wat de app onthoudt','ga','wit','data-n="onthoud"')}${knop('Reservekopie en instellingen','ga','wit','data-n="instel"')}${st.hist.length?knop('Deel resultaat','deel','wit'):''}${knop('Terug','thuis')}`};
const wat=(k,a)=>[a.pauze&&'Op pauze door pijn',a.nooit&&'Doe je niet meer',a.licht&&'Lichtere versie',a.n&&(k==='loop'?kgT(Math.abs(a.n)*.5)+' km/u '+(a.n<0?'langzamer':'sneller'):a.n<0?'Ongeveer '+5*-a.n+'% lichter dan het schema':kgT(a.n*(k==='row'?2:2.5))+' kg zwaarder dan het schema'),a.ruil&&'Vervangen door '+klein(L.ruilNaam(k,a.ruil)),a.l&&'Eén keer te licht of zwaarder gedaan'].filter(Boolean).join('. ');
V.onthoud=()=>{const e=Object.entries(st.adj);return`${boven('Wat de app onthoudt')}<h1>${e.length?'Jouw aanpassingen':'Nog geen aanpassingen'}</h1>${e.length?e.map(([k,a])=>`<div class="vak"><h2>${L.NAAM[k]}</h2><p>${wat(k,a)}</p>${a.reden&&!/^Eén/.test(a.reden)?`<p>${esc(a.reden)}, ${datum(a.op)}</p>`:''}${a.pauze?knop('De pijn is weg','pijnweg','wit',`data-k="${k}"`):`<button class="linkje" data-a="wisadj" data-k="${k}">Doe weer zoals in het schema</button>`}</div>`).join(''):'<p>Geef na een training aan wat te zwaar of te licht was, of tik in een training op een oefening die je anders wilt. Dan zie je hier wat de app onthoudt.</p>'}${(v=>v.length?`<div class="vak"><h2>Hoe je je voelde</h2><p>Laatste ${v.length} keer: ${v.join(', ')}.</p></div>`:'')(st.hist.filter(h=>h.voel).slice(-7).map(h=>h.voel))}<div class="rek"></div>${knop('Terug','terugvoortgang')}`};
V.instel=()=>`${boven('Instellingen')}<h1>Reservekopie</h1><p>Alles staat alleen op deze telefoon. Stuur de kopie naar iemand die je vertrouwt of naar jezelf, dan ben je niets kwijt als je telefoon kapotgaat. Er staat ook in wat je over pijn hebt ingevuld.</p><p>${st.backup?'Laatste kopie: '+datum(st.backup)+'.':'Nog geen kopie gemaakt.'}</p>${knop('Reservekopie maken','kopie')}${knop('Reservekopie terugzetten','terugzetten','wit')}
  <h2>Training</h2><div class="regel"><b>Piepjes</b>${chip(st.set.geluid?'Aan':'Uit','zet',st.set.geluid,'data-z="geluid" style="width:5rem"')}</div><div class="regel"><b>Grappen van Jeffrey</b>${chip(st.set.grap?'Aan':'Uit','zet',st.set.grap,'data-z="grap" style="width:5rem"')}</div><div class="regel"><b>Squatrek met veiligheidssteunen</b>${chip(st.set.rek?'Ja':'Nee','zet',st.set.rek,'data-z="rek" style="width:5rem"')}</div>
  <div><b>Gewicht van de stang</b><div class="chips">${[20,15,10].map(x=>chip(x+' kg','zetstang',st.set.stang===x,`data-v="${x}"`)).join('')}</div></div><div><b>Schijven die er liggen</b><div class="chips" style="grid-template-columns:repeat(4,1fr)">${[25,20,15,10,5,2.5,1.25].map(x=>chip(kgT(x),'zetsch',st.set.schijven.includes(x),`data-v="${x}"`)).join('')}</div></div>
  <button class="linkje" data-a="wisvraag">Alles wissen</button>${knop('Terug','terugvoortgang')}`;
V.wis=()=>`<h1>Alles wissen?</h1><p>Je trainingen, resultaten en aanpassingen gaan weg. Dit kan alleen terug met een reservekopie.</p><div class="rek"></div>${knop('Niet wissen','ga','','data-n="instel"')}${knop('Alles wissen','wissen','rood')}`;
V.zetterug=()=>`<h1>Deze kopie terugzetten?</h1><div class="vak"><p><b>In de kopie:</b> ${sch.x.hist.length} trainingen${sch.x.hist.length?', de laatste op '+datum(sch.x.hist[sch.x.hist.length-1].op):''}.</p><p><b>Nu op deze telefoon:</b> ${st.hist.length} trainingen.</p></div><p>Wat nu op deze telefoon staat, wordt vervangen.</p><div class="rek"></div>${knop('Terugzetten','terugja')}${knop('Annuleren','thuis','wit')}`;
let lt={soort:'interval',min:10,werk:60,rust:90,ronden:5};
V.timer=()=>{const r=(n,k,d,mi,ma)=>{const q=pm('lt',`data-k="${k}" data-e="${d}" data-min="${mi}" data-max="${ma}"`,'k',n);return`<div class="regel"><b>${n}</b><div class="rij" style="align-items:center">${q[0]}<b class="getal midden" style="min-width:4.2rem">${k==='ronden'?lt[k]:k==='min'?lt[k]+' min':tijd(lt[k])}</b>${q[1]}</div></div>`};
  return`${boven('Losse timer')}<h1>Wat wil je doen?</h1>${[['amrap','AMRAP','Zoveel mogelijk rondes binnen de tijd'],['emom','EMOM','Elke minuut opnieuw beginnen'],['interval','Interval','Werk en rust wisselen elkaar af']].map(([s,n,u])=>`<button class="vak kaart ${lt.soort===s?'aan':''}" data-a="ltsoort" data-s="${s}" aria-pressed="${lt.soort===s}"><b style="font-size:1.25rem">${n}</b><br>${u}</button>`).join('')}<div>${lt.soort==='interval'?r('Werk','werk',5,5,3600)+r('Rust','rust',5,0,3600)+r('Rondes','ronden',1,1,60):r('Minuten','min',1,1,90)}</div><div class="rek"></div>${knop('Start timer','ltstart')}${knop('Terug','thuis','wit')}`};

// ---- tekenen en klok ----
function teken(top){ if(st.run&&!S)vernieuw(); if(['bezig','claw','anders','pijn','feedback','voorstel','stop'].includes(sch.n)&&!st.run)sch={n:'thuis'};
  if(sch.n==='bezig'&&st.run&&!S[st.run.i])return naAfloop();
  $.innerHTML=(V[sch.n]||V.thuis)();const s=sch.n==='bezig'&&st.run&&S[st.run.i],r=st.run;
  $.className='s-'+sch.n;
  schermAan(!!s&&!r.pauze&&!(s.buiten&&!r.wacht));klok();if(top)window.scrollTo(0,0)}
function naAfloop(){const r=st.run;if(r.vrij){const am=S.find(s=>s.id==='vrij');const n=am&&r.ronden.vrij;st.run=null;S=null;bewaar();sch={n:'thuis'};teken(true);meld(n?'Timer klaar. Je deed '+n+' rondes.':'Timer klaar.');return}r.klaar=true;bewaar();sch={n:r.v?'voorstel':'feedback'};teken(true)}
function klok(){const r=st.run,el=document.getElementById('klok');if(!el||!r||!S)return;const s=S[r.i];let t;if(r.vooraf!=null)t=Math.max(0,Math.ceil((r.vooraf-nu())/1000));else{const d=M.duur(s,r),v=M.verstreken(r,nu());t=isFinite(d)&&s.s!=='optijd'?Math.ceil((d-v)/1000):Math.floor(v/1000)}
  const x=tijd(t);if(el.textContent!==x){el.textContent=x;el.classList.toggle('lang',x.length===5);el.classList.toggle('uur',x.length>5)}
  const ba=document.getElementById('balk');if(ba){const d=M.duur(s,r);ba.style.width=Math.max(0,Math.min(100,100-M.verstreken(r,nu())/d*100))+'%'}}
function piepjes(){const r=st.run;if(!r||!S||r.pauze||sch.n!=='bezig')return;const s=S[r.i];if(!s)return;let o=null;if(r.vooraf!=null)o=r.vooraf-nu();else if(r.sinds!=null&&isFinite(M.duur(s,r)))o=M.duur(s,r)-M.verstreken(r,nu());if(o==null)return;const n=Math.ceil(o/1000);if(n>=1&&n<=3){const id=r.i+':'+(r.vooraf!=null)+':'+n;if(id!==laatstePiep){laatstePiep=id;piep(880,110)}}}
let laatstBewaard=0;
function hart(){const r=st.run;if(!r||!S||r.klaar)return;if(sch.n==='bezig'){if(M.tik(S,r,nu())){wissel();r.gezien=nu();bewaar();teken(true);return}piepjes();klok()}
  if(!r.pauze&&nu()-laatstBewaard>2000&&sch.n==='bezig'){laatstBewaard=nu();r.gezien=nu();bewaar()}}
setInterval(hart,200);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){hart();if(sch.n==='thuis')open();if(sch.n==='thuis'||sch.n==='bezig')teken()}else if(st.run){st.run.gezien=nu();bewaar()}});

// ---- acties ----
const na=()=>{bewaar();teken(true)};
const pauzeNu=()=>{if(st.run&&!st.run.klaar)M.pauze(st.run,nu())};
const doe={
  introklaar(){st.intro=nu();sch={n:'thuis'};try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}na()},
  ga(d){pauzeNu();ga(d.n)},terug(){sch.van?ga(sch.van):thuis()},thuis,terugvoortgang(){ga('voortgang')},
  bekijk(d){ga('bekijk',{t:+d.t,van:sch.n==='voortgang'?'voortgang':null})},kies(d){st.pos=+d.t;bewaar();thuis();meld('Dit is nu je volgende training.')},
  vraag(){geluidAan();ga('check')},
  voel(d){if(d.v==='pijn'){sch.pijn=1;sch.plek=null;sch.uit={};teken(true);return}begin1(d.v,d.v==='moe'||(d.v!=='gewoon'&&lichtNu()),{})},
  checkplek(d){sch.plek=d.p;sch.uit={};L.oefeningen(T[st.pos]).forEach(k=>{if(window.HOE.PIJN[d.p].includes(k))sch.uit[k]=1});teken()},checkuit(d){sch.uit[d.k]=!sch.uit[d.k];teken()},
  checkstart(){const over={};for(const k in sch.uit)if(sch.uit[k])over[k]={skip:true};L.klacht(st,sch.plek,nu());begin1('pijn',lichtNu(),over)},
  checkrust(){L.klacht(st,sch.plek,nu());bewaar();thuis();meld('Goed zo. Je training blijft klaarstaan.')},
  voorkeur(d){ga('voorkeur',{k:d.k,t:sch.t!=null?sch.t:st.pos,van:sch.van,uit:sch.n})},voorkeurterug(){sch.uit==='thuis'?thuis():ga('bekijk',{t:sch.t,van:sch.van})},
  trvind(d){st.tr=st.tr||{};if(d.v==='zwaar')st.tr[d.t]='zwaar';else delete st.tr[d.t];bewaar();teken();meld(d.v==='zwaar'?'Onthouden. Je krijgt deze training voortaan lichter.':'Onthouden. Je doet de gewone training.')},
  zetvoorkeur(d){const a=Object.assign({},L.A(st,sch.k));delete a.licht;delete a.ruil;delete a.nooit;if(d.v==='licht')a.licht=true;else if(d.v==='nooit')a.nooit=true;else if(d.v==='min'||d.v==='plus')a.n=(a.n||0)+(d.v==='min'?-1:1);else if(d.v==='gewoon')delete a.n;else a.ruil=d.v;a.l=0;a.reden='Zelf gekozen';a.op=nu();st.adj[sch.k]=a;L.schoon(st);if(st.run&&!st.run.vrij)herbouw();bewaar();meld('Onthouden.');doe.voorkeurterug()},
  clawweg(){geluidAan();ga('bezig')},
  verdergaan(){geluidAan();if(st.run.klaar||!S[st.run.i])naAfloop();else ga('bezig')},
  terugtraining(){geluidAan();ga('bezig')},
  begin(){geluidAan();M.begin(st.run,nu());na()},begin2(){geluidAan();M.begin(st.run,nu(),false);na()},direct(){geluidAan();st.run.vooraf=nu();hart()},
  pauze(){pauzeNu();na()},verder(){geluidAan();M.verder(st.run,nu());na()},
  klaar(){geluidAan();M.klaar(S,st.run,nu());na()},volgende(){geluidAan();const r=st.run,s=S[r.i];if(s.s==='poort'&&!r.vrij){let j=r.i;while(S[j]&&S[j].b===s.b)j++;M.naar(S,r,j,nu())}else M.klaar(S,r,nu(),{over:true});na()},vorige(){M.terug(S,st.run,nu());if(st.run.sinds!=null&&!S[st.run.i].poort&&S[st.run.i].s!=='set')M.pauze(st.run,nu());na()},
  extra(){st.run.extra=(st.run.extra||0)+30;bewaar();klok();meld('30 tellen erbij.')},
  ronde(){const r=st.run,s=S[r.i];r.ronden[s.id]=(r.ronden[s.id]||0)+1;piep(660,80);if(s.ronden&&r.ronden[s.id]>=s.ronden){wissel();M.klaar(S,r,nu())}na()},
  rondeaf(){const r=st.run,s=S[r.i];r.ronden[s.id]=Math.max(0,(r.ronden[s.id]||0)-1);na()},
  kg(d){const r=st.run,s=S[r.i];r.kgnu=r.kgnu||{};const stap=['squat','deadlift','press'].includes(s.k)&&!(s.licht&&s.k!=='deadlift')?2.5:2;r.kgnu[s.k]=Math.max(stap===2.5?st.set.stang:2,Math.min(300,(r.kgnu[s.k]!=null?r.kgnu[s.k]:s.kg)+stap*d.d));bewaar();teken()},
  testset(){geluidAan();st.run.vraag=true;na()},tochniet(){st.run.vraag=null;na()},oordeel(d){st.run.vraag=null;M.testOordeel(S,st.run,d.o,nu());na()},
  fbtijd(d){const u=st.run.uit;u.run=Math.max(60,u.run+60*d.d);bewaar();teken()},
  andersk(d){ga('anders',{k:d.k})},
  zetover(d){const r=st.run,o=r.over[d.k]=Object.assign({},r.over[d.k]);if(d.licht!=null)o.licht=d.licht==='1';if(d.ruil)o.ruil=d.ruil;if(d.skip)o.skip=true;if(r.kgnu)delete r.kgnu[d.k];herbouw();ga('bezig');meld(d.skip?'Overgeslagen.':'Aangepast.')},
  plek(d){sch.plek=d.p;teken()},pijnk(d){sch.k=d.k;teken()},
  pijnpauze(d){const naf=sch.naf;st.adj[d.k]=Object.assign({},st.adj[d.k],{pauze:{op:nu(),plek:sch.plek||''},reden:'Pijn',op:nu()});if(!naf){st.run.over[d.k]=Object.assign({},st.run.over[d.k],{skip:true});herbouw()}bewaar();ga(naf?'feedback':'bezig');meld(L.NAAM[d.k]+' staat op pauze.')},
  pijnweg(d){const a=st.adj[d.k];delete a.pauze;if(['squat','deadlift','press','row'].includes(d.k))a.n=(a.n||0)-1;else a.licht=true;a.reden='Weer begonnen na pijn';a.op=nu();a.l=0;L.schoon(st);na();meld(L.NAAM[d.k]+' doet weer mee, iets lichter.')},
  pijnblijft(d){sch.niet=Object.assign({},sch.niet,{[st.adj[d.k].pauze.op]:1});teken()},
  alarm(){st.stop=true;pauzeNu();bewaar();setTimeout(()=>{sch={n:'thuis'};teken(true)},50)},artsvraag(){sch.zeker=1;teken()},artsnee(){sch.zeker=0;teken()},artsok(){st.stop=false;st.run=null;S=null;st.terug=2;sch={n:'thuis'};na()},
  stopvraag(){pauzeNu();bewaar();ga('stop')},later(){thuis()},weggooien(){st.run=null;S=null;bewaar();thuis();if(sch.n!=='thuis'){sch={n:'thuis'};teken(true)}},
  afronden(){const r=st.run;r.gestopt=r.i;r.klaar=true;bewaar();ga('feedback')},
  fb(d){st.run.fb.o[d.k]=d.o;delete st.run.v;bewaar();teken()},fbc(d){st.run.fb.c=+d.c;bewaar();teken()},fbronde(d){const r=st.run;r.ronden[d.id]=Math.max(0,(r.ronden[d.id]||0)+ +d.d);bewaar();teken()},
  notitie(){st.run.fb.open=1;teken();document.getElementById('notitie').focus()},napijn(){ga('pijn',{naf:1})},naarfeedback(){ga('feedback')},
  voorstel(){if(!st.run.fb.c){meld('Geef eerst een cijfer voor de hele training.');return}maakVoorstel();bewaar();ga('voorstel')},
  vkeuze(d){st.run.v[+d.i].nee=d.nee==='1';bewaar();teken()},opslaan,
  wisadj(d){delete st.adj[d.k];na()},
  zet(d){st.set[d.z]=!st.set[d.z];bewaar();if(d.z==='geluid'&&st.set.geluid){geluidAan();piep(880,150)}teken()},zetstang(d){st.set.stang=+d.v;bewaar();teken()},zetsch(d){const v=+d.v,a=st.set.schijven;st.set.schijven=a.includes(v)?a.filter(x=>x!==v):a.concat(v);bewaar();teken()},
  wisvraag(){ga('wis')},wissen(){try{localStorage.removeItem(SL);localStorage.removeItem(SV)}catch(e){}st=L.nieuw();S=null;thuis();sch={n:'thuis'};teken(true)},
  ltsoort(d){lt.soort=d.s;teken()},lt(d){lt[d.k]=Math.min(+d.max,Math.max(+d.min,lt[d.k]+d.d*(d.e*(d.e==='5'&&(lt[d.k]>=120&&(d.d>0||lt[d.k]>120))?3:1))));teken()},
  ltstart(){if(st.run){meld('Er loopt nog een training. Rond die eerst af.');return}geluidAan();st.run=M.startVrij(lt.soort,Object.assign({},lt),nu());vernieuw();M.naar(S,st.run,0,nu());M.begin(st.run,nu());bewaar();ga('bezig')},
  async kopie(){const x=L.kopie(st);x.run=null;const d=new Date(),naam='trainingsapp-reservekopie-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'.txt',f=new File([JSON.stringify(x)],naam,{type:'text/plain'});
    let ok=false;try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Reservekopie Trainingsapp'});ok=true}}catch(e){if(e.name==='AbortError')return}
    if(!ok){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=naam;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);meld('De kopie staat bij je downloads.')}st.backup=nu();bewaar();teken()},
  terugzetten(){const i=document.createElement('input');i.type='file';i.accept='.txt,.json,text/plain,application/json';i.id='kopiebestand';i.style.display='none';i.onchange=async()=>{let x=null;try{x=JSON.parse(await i.files[0].text())}catch(e){}i.remove();if(!L.geldig(x)){meld('Dit is geen reservekopie van deze app.');return}ga('zetterug',{x})};document.body.append(i);i.click()},
  terugja(){const x=sch.x;x.run=null;st=Object.assign(L.nieuw(),x);st.intro=st.intro||nu();S=null;bewaar();thuis();meld('Je gegevens staan er weer.')},
  async deel(){const h=st.hist[st.hist.length-1];if(!h)return;const t=T[h.t],r=['Training klaar: '+t.titel+' (week '+h.w+', dag '+h.dag+').'];for(const m in h.uit||{})if(METING[m])r.push(METING[m]+': '+tijd(h.uit[m])+'.');for(const k in h.test||{})r.push(METING[k]+': '+kgT(h.test[k])+' kg.');for(const k in h.kg||{})r.push(L.NAAM[k]+': '+kgT(h.kg[k])+' kg.');if(h.cijfer)r.push('Hoe zwaar het voelde: '+h.cijfer+' van de 10.');const text=r.join('\n');
    try{if(navigator.share){await navigator.share({text});return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(text);meld('Gekopieerd. Plak het in een bericht.')}catch(e){meld('Delen lukt niet op dit toestel.')}},
  async installeer(){if(!installeer)return;const p=installeer;installeer=null;p.prompt();await p.userChoice;teken()}
};
const terugNu=()=>!!(L.vandaag(st,nu(),T).lang||st.terug>0),zwaarNu=i=>(st.tr||{})[i]==='zwaar',lichtNu=()=>terugNu()||zwaarNu(st.pos);
function begin1(voel,licht,over){geluidAan();const lang=L.vandaag(st,nu(),T).lang;st.run=Object.assign(M.start(st,st.pos,licht,nu()),{voel:voel==='gewoon'?'fit':voel,over,lang:!!lang});vernieuw();M.naar(S,st.run,0,nu());const claw=!stil()&&C.clawNu(st.starts);st.starts++;bewaar();ga(claw?'claw':'bezig')}
function herbouw(){vernieuw();const r=st.run,s=S[r.i];if(s&&M.overslaan(s,r))M.naar(S,r,r.i,nu());bewaar()}
$.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const n=document.getElementById('notitie');if(n&&st.run&&st.run.fb)st.run.fb.n=n.value;const f=doe[b.dataset.a];if(!f)return;if(b.dataset.a==='alarm'&&b.tagName==='A'){f();return}e.preventDefault();f(b.dataset)});
$.addEventListener('input',e=>{if(e.target.id==='notitie'){st.run.fb.n=e.target.value;bewaar()}});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installeer=e;if(sch.n==='thuis')teken()});

// Nieuwe grap bij elke keer openen, maar niet als hij even snel wisselt van app.
function open(){if(st.intro&&nu()-(st.laatstOpen||0)>18e5){st.opens=(st.opens||0)+1}st.laatstOpen=nu();bewaar()}

// ---- opstarten ----
if(st.intro)open();
if(st.run){try{if(!st.run.vrij&&!st.run.vs){vernieuw();const r=st.run;if(r.gestopt!=null)r.gestopt=L.vanOud(S,r.gestopt);const i=L.vanOud(S,r.i),s=S[i],zelfde=!(s&&(s.deel||M.overslaan(s,r)));if(zelfde)r.i=i;else M.naar(S,r,i,nu());r.vs=2}vernieuw();M.heropen(S,st.run,st.run.gezien,nu())}catch(e){st.run=null;S=null}bewaar()}
if(history.state&&history.state.s)history.replaceState(null,'');
teken();
const beelden=['wijst','flex','duim','klauw','hand'].map(n=>{const i=new Image();i.src='coach-'+n+'.webp';return i}); // klaarzetten, zodat Jeffrey er meteen staat
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
