// Rekenwerk zonder scherm, zodat het los te testen is.
(function(root){
const DAG=864e5;
const rond=x=>Math.floor(x/2.5+0.5)*2.5, omlaag=x=>Math.floor(x/2.5+1e-9)*2.5;
const kgT=x=>String(x).replace('.',',');
const tijd=s=>{s=Math.max(0,Math.round(s));const u=Math.floor(s/3600),m=Math.floor(s%3600/60),r=String(s%60).padStart(2,'0');return u?u+':'+String(m).padStart(2,'0')+':'+r:m+':'+r};
const HOE=root.HOE||require('./hoe.js');
const NAAM={squat:'Squat',row:'Row met dumbbell',rowzwaar:'Zware row met dumbbell',bike:'BikeErg',push:'Push-ups',sit:'Sit-ups',ski:'SkiErg',wall:'Wall balls',roei:'Roeien',farmers:'Lopen met gewichten',loop:'Loopband',deadlift:'Deadlift',air:'Airbike',zijplank:'Zijplank',press:'Drukken boven het hoofd',pull:'Pull-ups',run:'Hardlopen',swing:'Swing',plank:'Plank',steil:'Steil wandelen',burpee:'Burpees',clean:'Dumbbells naar schouder',lunge:'Uitvalspassen',floor:'Drukken op de grond'};
const TOESTEL=['bike','roei','ski','air'];
const LICHT={squat:{naam:'Goblet squat',reps:'8 herhalingen'},deadlift:{naam:'Deadlift, stang verhoogd'},press:{naam:'Zittend drukken met dumbbells'},row:{naam:'Row met dumbbell'},pull:{naam:'Pull-ups met elastiek, of rows met dumbbells'}};
const nieuw=()=>({v:1,pos:0,blok:1,hist:[],adj:{},metingen:{},run:null,set:{geluid:true,rek:true,grap:true,stang:20,schijven:[25,20,15,10,5,2.5,1.25]},intro:null,klacht:{},starts:0,opens:0,laatstOpen:0,backup:null,begonnen:null,tr:{},terug:0,stop:false});
const A=(st,k)=>st.adj[k]||{};
const laatste=(st,m)=>{const a=st.metingen[m];return a&&a.length?a[a.length-1].v:null};
// De laatste meting stuurt de gewichten, ook in een volgende ronde.
const nu=laatste;
const rekenmax=(st,l)=>{const t=nu(st,l);return t?omlaag(t*1.15):(l==='squat'?120:150)};
function niveau(basis,n,stap){ // n<0: 5% per stap lichter, n>0: een kleine stap zwaarder
  if(!n)return basis;
  if(n>0)return basis+n*stap;
  const min=basis+n*stap; const p=stap===2.5?rond(basis*(1+0.05*n)):Math.round(basis*(1+0.05*n));
  return Math.max(stap===2.5?20:2,Math.min(min,p));
}
function gewicht(st,k,b,p,licht){
  const n=A(st,k).n||0;
  if(b.lift==='squat'||b.lift==='deadlift'){
    const kg=niveau(rond(rekenmax(st,b.lift)*(p||b.p)/100),n,2.5);
    if(licht)return b.lift==='squat'?20:rond(kg*.8);
    return kg;
  }
  if(b.lift==='press'){ if(licht)return 8; const t=nu(st,'press'); return niveau(t?Math.max(20,rond(t*b.p/100)):25,n,2.5); }
  if(b.kg){const kg=niveau(b.kg,n,2);return licht?Math.max(4,kg-6):kg}
  return null;
}
// Te zwaar: 0,5 km/u langzamer. Sneller dan het schema gaat de app nooit.
const loopSnelheid=(st,v)=>Math.round((v+0.5*Math.min(0,A(st,'loop').n||0))*10)/10;
const loopTekst=(st,t)=>t.replace(/(\d+),(\d) km\/u \(\d:\d\d per km\)/,(_,a,b)=>{const v=loopSnelheid(st,+(a+'.'+b));return kgT(v.toFixed(1))+' km/u ('+tijd(Math.round(3600/v/5)*5)+' per km)'});
// Het startgewicht bepaalt hij één keer. Daarna komen er gewone sets voor in de plaats.
const blokken=(t,st)=>t.bl.map(b=>b.m==='test'&&(st.blok>1||laatste(st,b.lift)!=null)?b.her:b);
const lichtDoorSchema=(st,t,k)=>k==='squat'&&st.set.rek===false;
function wissel(k,naar,d){ // afstand omrekenen: 1000 m op de BikeErg is ongeveer 500 m op roeier of SkiErg
  const m=d.match(/^(\d+) m\b/); if(!m)return d;
  let x=+m[1]; if(k==='bike')x/=2; if(naar==='bike')x*=2; return d.replace(/^\d+ m\b/,x+' m');
}
// 'anders' is de vaste vervanger uit hoe.js
const VV='anders',ruilNaam=(k,r)=>r===VV?HOE.VERV[k].naam:NAAM[r];
// De korte taal uit het schema omzetten naar wat hij op zijn scherm nodig heeft.
const gewoon=(k,x)=>(/^(loop|wall|run)$/.test(k)?x.replace(/, of .*$/,''):x).replace(/, \d+ (sec|seconden|minuut|minuten) rust\b/,'').replace(/ \(\d:\d\d per km\)/,'').replace('richthoogte 3 meter','gooi tot 3 meter hoog').replace(/heel rustig, stevig tempo$/,'heel rustig').replace(' per toestel','').replace('loopband op 12 tot 15%','helling 12 tot 15%').replace('klaar binnen 45 seconden','probeer klaar te zijn na 45 seconden').replace(/instappen in plaats van springen(, zonder sprong vooruit)?/,'stap in plaats van te springen').replace(/6:30 tot 7:00 per km\. .*$/,'ongeveer 7 minuten per km').replace(/\. Extra conditie .*$/,'');
const wisselOpties=(k,d)=>HOE.VERV[k]?[VV]:TOESTEL.includes(k)?TOESTEL.filter(x=>x!==k&&!(x==='air'&&/^\d+ m\b/.test(d))):[];

// Zet een training om in stappen. Het aantal stappen is altijd gelijk, ook met lichtere of vervangen oefeningen.
function stappen(t,st,over,licht){
  over=over||{}; const S=[]; const o=k=>over[k]||{};
  const isL=k=>lichtDoorSchema(st,t,k)||(o(k).licht!=null?o(k).licht:!!(licht||A(st,k).licht));
  const weg=k=>k!=='rust'&&!!(o(k).skip||((A(st,k).pauze||A(st,k).nooit)&&!o(k).toch));
  const ruil=(k,d)=>{const s=o(k).ruil||A(st,k).ruil;return s&&s!==k&&wisselOpties(k,d).includes(s)?s:null};
  const oef=(e,x)=>{ const L=isL(e.k),r=ruil(e.k,e.d);
    let naam=e.n.replace(/ \((vervangt|farmers|hang).*\)/,''),g=e.g,d=e.d.replace(/ per ronde$/,'').replace(/ vóór elke oefening.*$/,'');
    if(e.k==='loop')g=loopTekst(st,g); if(e.k==='row'&&/^\d+ kg$/.test(g))g=niveau(parseInt(g),A(st,'row').n||0,2)+' kg';
    const V=r===VV?HOE.VERV[e.k]:null; if(V)naam=V.naam;else if(r){naam=NAAM[r];d=wissel(e.k,r,d)}
    const klein=x=>x.charAt(0).toLowerCase()+x.slice(1);
    // Bij de lichtere versie altijd ook het aantal noemen. Het schema noemt daar soms alleen de aanpassing.
    const li=(r&&!V?wissel(e.k,r,e.l):e.l).replace(/\.$/,'').replace(/^(Zonder gewicht|\d+ keer|Bal van 6 kg|\d+ k?m), of .*$/,(_,x)=>e.k==='loop'?x+', '+klein(g):e.k==='wall'&&/keer/.test(x)?x+', '+klein(g):e.k==='run'?x+', rustig tempo':x),gd=g.replace('Ongeveer 7 van de 10 zwaar','Stevig tempo').replace('Ongeveer 6 van de 10 zwaar','Rustig, je kunt nog praten');
    const G=x=>gewoon(e.k,x);
    const kracht=/^(squat|deadlift|press)$/.test(e.k); // het gewicht staat er al groot bij
    const det=V?V.d(d):kracht?'':L?(/^\d+ (keer|cal|k?m\b|passen)|^Plank|^\d+ (minuten|seconden)/.test(li)?li:d+', '+klein(li)):(d+(/^Eigen gewicht$/.test(g)?'':', '+klein(gd)));
    return Object.assign({k:e.k,naam,det:e.k==='rust'?e.g:G(det),d0:e.d,hoe:(V?V.hoe:HOE.hoe(r||e.k,L,L&&/^\d/.test(li)?li:d)).replace(/( en spring)\.$/,/sprong vooruit/.test(e.n)?'$1 een klein stukje vooruit.':'$1.'),ruil:r||undefined,licht:L,weg:weg(e.k)},x) };
  // Rust tussen sets en rondes regelt hij zelf: die stap is er nog wel (voor een lopende training), maar slaat de app over.
  // Wat daarna op tijd gaat, begint pas als hij op Start tikt. Rust die bij het ritme hoort (EMOM, interval, wisselen van kant) blijft.
  const P=(s,x)=>{const y=Object.assign({},s,x),v=S[S.length-1];if(y.s==='rust'&&y.naam==='Rust'&&!y.vast)y.weg=y.eigen=true;if(y.s==='af'&&v&&v.eigen)y.poort=1;S.push(y)};
  // o is het stapnummer uit de eerste versie van de app, om een lopende training over te zetten.
  let n0=t.wu[1];
  const deel=([a],titel,d,van)=>{const tel=a.filter(x=>x.s!=='rust').length;let nr=0;a.forEach(x=>{if(x.s!=='rust')nr++;P(x,{deel:d,o:van+x.o,sub:titel+' '+nr+' van '+tel,det:'',weg:!!(x.lift&&(weg(x.lift)||(x.lift!=='deadlift'&&isL(x.lift))))})})};
  deel(t.wu,'Warming-up','wu',0);
  blokken(t,st).forEach((b,bi)=>{
    const E=b.ex, titel=b.naam.split(/[:,]/)[0]; const start=S.length;
    const poort=(x)=>P(Object.assign({s:'poort',naam:titel,uitleg:b.naam,items:E.map(e=>oef(e)),weg:E.every(e=>weg(e.k))},x));
    if(b.m==='test'){ const e=E[0],L=isL(e.k);
      b.kg.forEach((kg,i)=>{ const f=oef(e);
        if(L)P(f,{s:'set',naam:LICHT[e.k].naam,i:i+1,n:3,reps:LICHT[e.k].reps||'5 herhalingen',kg:gewicht(st,e.k,Object.assign({p:75},b),null,true),uitleg:e.l,weg:f.weg||i>2});
        else P(f,{s:'test',i:i+1,n:b.kg.length,kg,kgs:b.kg,reps:'5 herhalingen',uitleg:'Geen maximale poging. Stop als de techniek slordig wordt.'});
        if(i<b.kg.length-1)P({s:'rust',sec:b.rust,naam:'Rust',k:e.k,natest:!L,weg:f.weg||(L&&i>1)});
      });
    } else if(b.m==='sets'){ const e=E[0],L=isL(e.k),f=oef(e),kg=gewicht(st,e.k,b,null,L);
      const uitleg=L?e.l:(b.lift?'Houd 2 herhalingen over. Stop als de techniek slordig wordt.':(b.kg?'Adviesgewicht in het schema: '+e.g+'.':e.g));
      if(b.opbouw){P(f,{s:'set',i:0,n:b.n,reps:b.reps,kg:gewicht(st,e.k,b,b.opbouw,L),naam:L?LICHT[e.k].naam:f.naam,uitleg:'Eerst één lichtere set om op te bouwen.',weg:f.weg||L});P({s:'rust',sec:b.rust,naam:'Rust',k:e.k,weg:f.weg||L})}
      for(let i=1;i<=b.n;i++){P(f,{s:'set',i,n:b.n,reps:f.ruil===VV?HOE.VERV[e.k].reps:L&&LICHT[e.k].reps||b.reps,kg,perarm:b.kg?1:0,naam:L&&!f.ruil?LICHT[e.k].naam:f.naam,uitleg:b.lift&&!L?uitleg:b.kg&&!L?'In het schema: '+e.g+'.':''});if(i<b.n)P({s:'rust',sec:b.rust,naam:'Rust',k:e.k,weg:f.weg})}
    } else if(b.m==='amrap'){ poort(); P({s:'amrap',sec:b.min*60,naam:'AMRAP',items:E.map(e=>oef(e)),weg:E.every(e=>weg(e.k)),id:'b'+bi});
    } else if(b.m==='optijd'){ poort(); P({s:'optijd',cap:b.cap?b.cap*60:0,ronden:b.n,naam:b.cap?'Op tijd':'Rondes',items:E.map(e=>oef(e)),weg:E.every(e=>weg(e.k)),id:'b'+bi});
    } else if(b.m==='emom'){ poort(); for(let r=1;r<=b.n;r++)E.forEach((e,i)=>{const f=oef(e);P(f,f.weg?{s:'rust',vast:1,sec:60,naam:'Rust',det:'Je slaat '+NAAM[e.k].toLowerCase()+' over',weg:false}:{s:e.k==='rust'?'rust':'af',vast:1,sec:60,ronde:r,n:b.n,kop:'EMOM',sub:'Minuut '+((r-1)*E.length+i+1)+' van '+b.n*E.length})});
    } else if(b.m==='interval'){ poort(); const L=isL(E[0].k);for(let r=1;r<=b.n;r++){P(oef(E[0]),{s:'af',sec:L?b.lwerk:b.werk,det:'Stevig tempo',sub:'Ronde '+r+' van '+b.n});if(r<b.n)P({s:'rust',sec:L?b.lrust:b.rust,naam:'Heel rustig',det:'Blijf bewegen',k:E[0].k,weg:weg(E[0].k)})}
    } else if(b.m==='zij'){ poort(); for(let r=1;r<=b.n;r++)['Links','Rechts'].forEach((z,i)=>{P(oef(E[0]),{s:'af',sec:b.sec,naam:(ruil(E[0].k,E[0].d)?'Bruggetje, ':'Zijplank ')+z.toLowerCase(),det:isL(E[0].k)&&!ruil(E[0].k,E[0].d)?'Met je knieën op de grond':'',sub:'Ronde '+r+' van '+b.n});if(!(r===b.n&&i))P({s:'rust',sec:i?15:5,naam:i?'Rust':'Wissel van kant',k:E[0].k,weg:weg(E[0].k)})})
    } else if(b.m==='blokken'){ poort({items:b.keys.map((k,i)=>oef(Object.assign({},E[0],{k,n:b.namen[i]})))}); b.namen.forEach((n,i)=>{const e=Object.assign({},E[0],{k:b.keys[i],n,d:''});const L=isL(e.k)||isL(E[0].k),f=oef(e);P(f,{s:'af',sec:L?b.lwerk:b.werk,det:'Rustig, je kunt nog praten',sub:b.namen.length>1?'Blok '+(i+1)+' van '+b.namen.length:''});if(i<b.namen.length-1)P({s:'rust',sec:b.rust,naam:'Rust',k:e.k,weg:f.weg})})
    } else if(b.m==='rondes'){ poort(); for(let r=1;r<=b.n;r++){[E[0],E[r]].forEach(e=>P(oef(e),Object.assign({s:'op',sub:'Ronde '+r+' van '+b.n},loopDuur(st,e,isL(e.k),ruil(e.k,e.d)),opTijd(e,isL(e.k)&&!ruil(e.k,e.d)))));if(r<b.n)P({s:'rust',sec:b.rust,naam:'Rust'})}
    } else if(b.m==='plank'){ poort(); for(let r=1;r<=b.n;r++){P(oef(E[0]),{s:'af',sec:b.sec,det:isL(E[0].k)&&!ruil(E[0].k,E[0].d)?'Met je knieën op de grond':'',sub:'Ronde '+r+' van '+b.n});if(r<b.n)P({s:'rust',sec:b.rust,naam:'Rust',k:E[0].k,weg:weg(E[0].k)})}
    } else if(b.m==='run'){ const f=oef(E[0]);P(f,{s:'op',buiten:1,poort:1,meet:b.meet,sub:'Buiten'});
    } else if(b.m==='na'){ poort(); for(let r=1;r<=b.n;r++){E.forEach(e=>P(oef(e),{s:'op',sub:'Ronde '+r+' van '+b.n}));if(r<b.n)P({s:'rust',sec:b.rust,naam:'Rust'})}
    } else throw Error('blok '+b.m);
    for(let i=start;i<S.length;i++)S[i].b=bi;
    if(E.every(e=>weg(e.k)&&b.m!=='blokken')||(b.m==='blokken'&&b.keys.every(weg)))for(let i=start;i<S.length;i++)S[i].weg=true;
  });
  {const eerder=t.wu[1]+S.filter(s=>s.deel!=='wu').length;S.forEach(s=>{if(!s.deel)s.o=n0++});deel(t.cd,'Cooling-down','cd',eerder)}
  return S;
}
// Een training die in de eerste versie begonnen is, gaat verder bij dezelfde oefening.
const vanOud=(S,i)=>{const n=S.findIndex(s=>s.o>=i);return n<0?S.length:n};
const opTijd=(e,L)=>{const m=e.d.match(/^(\d+) minuten$/);return m?Object.assign({s:'af',sec:m[1]*60},L?{det:'8% helling, 4,5 tot 5 km/u'}:{}):{}};
function loopDuur(st,e,L,r){ if(e.k!=='loop'||L||r)return{}; const m=parseInt(e.d),v=e.g.match(/(\d+),(\d) km/);return{raming:Math.round(m/(loopSnelheid(st,+(v[1]+'.'+v[2]))/3.6)/5)*5}}
const testGewicht=(kgs,i,oordeel)=>oordeel==='minder'?(i?kgs[i-1]:omlaag(kgs[0]*.9)):kgs[i];

function schijven(kg,stang,lijst){ let r=(kg-stang)/2; if(r<0)return null; const u=[]; for(const s of [...lijst].sort((a,b)=>b-a))while(r>=s-1e-9){u.push(s);r-=s} return{per:u,rest:Math.round(r*200)/100} }
const dagnr=ms=>{const d=new Date(ms);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAG)};

// Wat staat er vandaag op het programma?
function vandaag(st,nuMs,T){
  const D=dagnr(nuMs),h=st.hist,l=h[h.length-1];
  if(st.stop)return{soort:'arts'};
  if(st.run)return{soort:'bezig'};
  if(!l)return{soort:'training'};
  const sinds=D-dagnr(l.op);
  if(sinds<=0)return{soort:'gedaan'};
  return{soort:'training',lang:sinds>7};
}
const gewogen=(t,k)=>{for(const x of t.bl){const b=x.her||x;if(b.m==='sets'&&b.ex[0].k===k&&(b.lift||b.kg))return b}return null};
// Na de laatste training begint het schema opnieuw, dus zoeken loopt ook rond.
const volgendeGewogen=(T,pos,k)=>{for(let j=1;j<=T.length;j++){const i=(pos+j)%T.length;if(gewogen(T[i],k))return i}return-1};
const volgende=(T,pos,k)=>{for(let j=1;j<=T.length;j++){const i=(pos+j)%T.length;for(const b of T[i].bl)if((b.keys||b.ex.map(e=>e.k)).includes(k))return i}return-1};

// Van feedback naar voorstellen. Verandert zelf niets.
function voorstellen(st,T,run,oordeel){
  const t=T[run.t],uit=[],bl=blokken(t,st);
  for(const k of Object.keys(oordeel)){
    const a=A(st,k),o=oordeel[k],gw=volgendeGewogen(T,run.t,k),na=gw>=0?gw:volgende(T,run.t,k),b=na>=0?gewogen(T[na],k):null;
    const wt=b?'week '+T[na].w+', dag '+T[na].dag:''; const kop=NAAM[k]+(b&&!lichtDoorSchema(st,T[na],k)&&!a.licht?', '+wt:'');
    const rr=(run.over[k]||{}).ruil||a.ruil;
    if(rr===VV){if(rr!==a.ruil)uit.push({k,kop:NAAM[k],tekst:'Voortaan '+ruilNaam(k,rr).replace(/^./,c=>c.toLowerCase()),houd:'Alleen vandaag',zet:{ruil:rr},reden:'Zelf gekozen',waarom:'Omdat je dat vandaag deed.'});continue}
    const plan=run.plan&&run.plan[k],echt=run.kg&&run.kg[k];
    const isTest=!!(run.test&&run.test[k])||bl.some(x=>x.m==='test'&&x.ex[0].k===k)&&!(run.over[k]||{}).licht&&!run.licht;
    const minder=plan&&echt&&echt<plan&&!isTest,meer=plan&&echt&&echt>plan&&!isTest;
    const deedLicht=run.licht||(run.over[k]||{}).licht;
    if(isTest&&run.test&&run.test[k])continue;
    // Wat hij in een lichtere training te licht vindt, zegt niets over de gewone training.
    if((o==='licht'||meer)&&deedLicht&&!a.licht)continue;
    if(o==='zwaar'||(o==='goed'&&minder)){
      if(b&&!deedLicht&&!a.licht){ const nn=(a.n||0)-1,s2=kopie(st);const van=gewicht(st,k,b);s2.adj[k]=Object.assign({},a,{n:nn});const naar=gewicht(s2,k,b);
        if(naar<van)uit.push({k,kop,van,naar,zet:{n:nn,l:0},reden:o==='zwaar'?'Te zwaar':'Lichter gewicht gepakt',waarom:o==='zwaar'?'Omdat je '+NAAM[k].toLowerCase()+' te zwaar vond.':'Omdat je een lichter gewicht pakte.'});
        else uit.push({k,kop,tekst:'Blijft '+kgT(van)+' kg',waarom:'Lichter kan hier niet. Wordt het weer te zwaar, kies dan de lichtere oefening.',info:1});
      } else if(k==='loop'&&!deedLicht&&!a.licht){ uit.push({k,kop:'Loopband',tekst:'0,5 km/u langzamer',houd:'Houd het tempo',zet:{n:(a.n||0)-1,l:0},reden:'Te zwaar',waarom:'Omdat je het lopen te zwaar vond.'});
      } else if(!a.licht&&!deedLicht&&na>=0) uit.push({k,kop,tekst:'Volgende keer de lichtere versie',houd:'Houd het gewoon',zet:{licht:true,l:0},reden:'Te zwaar',waarom:'Omdat je het te zwaar vond.'});
      else uit.push({k,kop:NAAM[k],tekst:'Je deed al de lichtere versie',waarom:'Nog lichter staat niet in het schema. Sla de oefening gerust over als het niet gaat.',info:1});
    } else if(o==='licht'||(o==='goed'&&meer)){
      const l=(a.l||0)+1;
      if(l<2){uit.push({k,kop:NAAM[k],tekst:'Blijft nog gelijk',waarom:o==='licht'?'Je vond het te licht. Zeg je dat volgende keer weer, dan stelt de app een kleine stap voor.':'Je pakte een zwaarder gewicht. Doe je dat volgende keer weer, dan kun je het zo houden.',zet:{l},reden:'Eén keer te licht',stil:1});continue}
      if(a.licht)uit.push({k,kop:NAAM[k],tekst:'Terug naar de gewone oefening',houd:'Houd het licht',zet:{licht:false,l:0},reden:'Twee keer te licht',waarom:'Omdat je het twee keer te licht vond.'});
      else if(k==='loop'&&!(a.n<0))uit.push({k,kop:'Loopband',tekst:'Blijft gelijk',waarom:'Sneller is niet nodig. Het gaat om fit blijven.',info:1,zet:{l:0}});
      else if(b||k==='loop'){const nn=(a.n||0)+1;const v=b?gewicht(st,k,b):0,s2=kopie(st);s2.adj[k]=Object.assign({},a,{n:nn});
        uit.push(b?{k,kop,van:v,naar:gewicht(s2,k,b),zet:{n:nn,l:0},reden:'Twee keer te licht',nee:true,waarom:'Dit was twee keer te licht. Zwaarder mag, maar het hoeft niet.'}:{k,kop:'Loopband',tekst:'0,5 km/u sneller',houd:'Houd het tempo',zet:{n:nn,l:0},reden:'Twee keer te licht',waarom:'Omdat je het twee keer te licht vond.'});
      } else uit.push({k,kop:NAAM[k],tekst:'Blijft gelijk',waarom:'Voor deze oefening staat geen zwaardere versie in het schema.',info:1,zet:{l:0}});
    } else if(a.l)uit.push({k,zet:{l:0},onzichtbaar:1});
    const r=(run.over[k]||{}).ruil; if(r&&r!==a.ruil)uit.push({k,kop:NAAM[k],tekst:'Voortaan '+NAAM[r],houd:'Alleen vandaag',zet:{ruil:r},reden:'Ander toestel gekozen',waarom:'Omdat je vandaag '+NAAM[r]+' deed.'});
  }
  return uit;
}
const oefeningen=t=>[...new Set(t.bl.flatMap(b=>b.keys||b.ex.map(e=>e.k)))].filter(k=>k!=='rust');
// Meldt hij langer dan een week pijn op dezelfde plek, dan is het tijd voor de fysiotherapeut of huisarts.
function klacht(st,plek,nuMs){const m=st.klacht=st.klacht||{},x=m[plek];m[plek]=x&&nuMs-x.laatst<=14*DAG?{eerste:x.eerste,laatst:nuMs}:{eerste:nuMs,laatst:nuMs};return nuMs-m[plek].eerste>7*DAG}
const kopie=x=>JSON.parse(JSON.stringify(x));
function toepassen(st,lijst,run,nuMs){ for(const v of lijst){ if(!v.zet)continue; const z=v.nee?{l:0}:v.zet; const a=st.adj[v.k]=Object.assign({},A(st,v.k),z); if(!v.nee&&v.reden){a.reden=v.reden;a.op=nuMs;a.bij=run.bij} } schoon(st) }
function schoon(st){for(const k in st.adj){const a=st.adj[k];if(!a.n&&!a.licht&&!a.pauze&&!a.nooit&&!a.ruil&&!a.l)delete st.adj[k]}}
const meting=(st,m,v,nuMs)=>{(st.metingen[m]=st.metingen[m]||[]).push({v,op:nuMs,blok:st.blok})};
function geldig(x){return!!x&&x.v===1&&Number.isInteger(x.pos)&&x.pos>=0&&x.pos<20&&Array.isArray(x.hist)&&x.adj&&typeof x.adj==='object'&&x.metingen&&typeof x.metingen==='object'&&x.set&&Array.isArray(x.set.schijven)&&Object.values(x.metingen).every(a=>Array.isArray(a)&&a.every(m=>typeof m.v==='number'))}
const L={nieuw,A,rekenmax,gewicht,niveau,stappen,schijven,vandaag,voorstellen,toepassen,schoon,meting,geldig,tijd,kgT,NAAM,testGewicht,wisselOpties,loopTekst,loopSnelheid,laatste,blokken,volgendeGewogen,gewogen,dagnr,kopie,lichtDoorSchema,wissel,ruilNaam,gewoon,oefeningen,klacht,vanOud,DAG};
if(typeof module!=='undefined')module.exports=L;root.L=L;
})(typeof window!=='undefined'?window:globalThis);
