// De loop van een training: welke stap, hoeveel tijd, wanneer door. De klok komt altijd van buiten.
(function(root){
const L=root.L||require('./logic.js');
const VOORAF=10000; // 10 tellen om klaar te gaan staan
const vrij=(soort,o)=>{ const S=[{s:'poort',naam:{amrap:'AMRAP',emom:'EMOM',interval:'Interval'}[soort],items:[],uitleg:''}];
  if(soort==='amrap')S.push({s:'amrap',sec:o.min*60,naam:'AMRAP',items:[],id:'vrij'});
  if(soort==='emom')for(let i=1;i<=o.min;i++)S.push({s:'af',vast:1,sec:60,naam:'Minuut '+i,sub:'Minuut '+i+' van '+o.min,det:''});
  if(soort==='interval')for(let i=1;i<=o.ronden;i++){S.push({s:'af',sec:o.werk,naam:'Werk',sub:'Ronde '+i+' van '+o.ronden,det:''});if(i<o.ronden&&o.rust)S.push({s:'rust',sec:o.rust,naam:'Rust',sub:'Ronde '+i+' van '+o.ronden})}
  return S };
const start=(st,t,licht,nu)=>({t,vs:2,bij:'week '+T(st,t).w+', dag '+T(st,t).dag,i:0,licht:!!licht,over:{},kg:{},plan:{},test:{},ronden:{},uit:{},basis:0,sinds:null,vooraf:null,begin:nu,pauze:false,extra:0});
const T=(st,t)=>root.TRAININGEN[t];
const startVrij=(soort,o,nu)=>({vrij:{soort,o},i:0,over:{},kg:{},plan:{},test:{},ronden:{},uit:{},basis:0,sinds:null,vooraf:null,begin:nu,pauze:false,extra:0});
const stappen=(st,run)=>run.vrij?vrij(run.vrij.soort,run.vrij.o):L.stappen(root.TRAININGEN[run.t],st,run.over,run.licht);
const looptijd=s=>['af','rust','amrap','op','optijd'].includes(s.s);
const duur=(s,run)=>['af','rust','amrap'].includes(s.s)?(s.sec+(run.extra||0))*1000:(s.s==='optijd'&&s.cap?s.cap*1000:Infinity);
const verstreken=(run,nu)=>run.basis+(run.sinds==null?0:Math.max(0,nu-run.sinds));
const overslaan=(s,run)=>!!(s.weg||(s.s==='rust'&&s.natest&&run.test[s.k])||(s.s==='test'&&run.test[s.k]));
function naar(S,run,i,op){ // ga naar stap i of de eerstvolgende die telt
  while(i<S.length&&overslaan(S[i],run))i++;
  run.i=i;run.basis=0;run.extra=0;run.vooraf=null;run.pauze=false;run.vraag=null;
  const s=S[i]; run.sinds=s&&looptijd(s)&&!s.poort?op:null; run.wacht=!!(s&&s.poort);
  return run;
}
function klaar(S,run,nu,opts){ // de huidige stap is af
  const s=S[run.i]; opts=opts||{}; if(!s)return run;
  const v=Math.round(Math.min(verstreken(run,nu),duur(s,run))/1000);
  if(!opts.over){
    if(s.s==='op'){ if(s.meet&&!s.licht&&!s.ruil)run.uit[s.meet]=v }
    if(s.s==='optijd')run.uit.optijd=v;
    if(s.s==='set'&&s.kg&&s.i>0&&!s.licht){run.plan[s.k]=s.kg;run.kg[s.k]=run.kgnu&&run.kgnu[s.k]!=null?run.kgnu[s.k]:s.kg}
  }
  return naar(S,run,run.i+1,opts.op!=null?opts.op:nu);
}
function testOordeel(S,run,oordeel,nu){ const s=S[run.i];
  const laatste=s.i===s.kgs.length; if(oordeel!=='meer'||laatste)run.test[s.k]=L.testGewicht(s.kgs,s.i-1,oordeel); return naar(S,run,run.i+1,nu) }
function tik(S,run,nu){ // laat onderdelen op tijd vanzelf doorgaan, ook als het scherm even weg was
  let n=0; if(run.vooraf!=null&&!run.pauze&&nu>=run.vooraf){const op=run.vooraf,s=S[run.i];
    if(s.s==='poort')naar(S,run,run.i+1,op); else{run.vooraf=null;run.wacht=false;run.sinds=op} n++}
  while(S[run.i]&&!run.pauze&&run.sinds!=null&&!run.wacht){const s=S[run.i],d=duur(s,run);if(d===Infinity||verstreken(run,nu)<d)break;
    klaar(S,run,nu,{op:run.sinds+(d-run.basis)});n++}
  return n }
const begin=(run,nu,snel)=>{run.vooraf=nu+(snel?0:VOORAF);return run};
function pauze(run,nu){if(run.pauze)return;if(run.vooraf!=null){run.vooraf=null;run.wacht=true;return}run.basis=verstreken(run,nu);run.sinds=null;run.pauze=true}
function verder(run,nu){if(!run.pauze)return;run.pauze=false;run.sinds=nu}
function terug(S,run,nu){let i=run.i-1;while(i>0&&(overslaan(S[i],run)||S[i].s==='rust'))i--; if(i<0)i=0;
  const s=S[i]; if(s.s==='test'){delete run.test[s.k]} return naar(S,run,i,nu)}
function sluitSprong(S,run){while(S[run.i]&&overslaan(S[run.i],run))run.i++}
// Na het heropenen: aftellen staat op pauze op het laatst bekende punt, oplopende tijd loopt door.
function heropen(S,run,gezien,nu){ const s=S[run.i]; if(!s)return run; if(run.vooraf!=null){run.vooraf=null;run.wacht=true;return run}
  if(run.sinds==null||run.pauze)return run; const op=s.s==='op'; if(op&&nu-gezien<4*36e5)return run;
  run.basis=verstreken(run,Math.max(run.sinds,Math.min(nu,gezien||nu)));run.sinds=null;run.pauze=true;return run }
const M={start,startVrij,stappen,duur,verstreken,klaar,testOordeel,tik,begin,pauze,verder,terug,heropen,naar,looptijd,overslaan,VOORAF};
if(typeof module!=='undefined')module.exports=M;root.M=M;
})(typeof window!=='undefined'?window:globalThis);
