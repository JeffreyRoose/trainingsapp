// Wat coach Jeffrey zegt. Hij zwijgt bij pijn of klachten en tijdens de oefeningen.
(function(root){
const START=['Je bent nog niet zo sterk als ik, pa. Ga trainen!','Daar ben je eindelijk. Ik was al klaar.','Ik haal je in, pa. Kijk maar niet achterom.','Rustig aan, pa. Of nou ja, nog rustiger kan bijna niet.','Ik had een grap over de halter, maar die was te zwaar.','Kom op, pa. Die bank thuis loopt niet weg.','Ik wilde een plank doen, maar ik had geen hout bij me.','Ik ben al bijna net zo sterk als jij denkt dat je bent.'];
// Alleen als de oefening ook echt in de training zit.
const BIJ={squat:['Squats? Daar moet je wel even voor door de knieën.'],deadlift:['Die stang tilt zichzelf niet op. Ik doe het in elk geval niet voor je.','Deadlift? Til er niet te zwaar aan, pa.'],push:['Push-ups? Ik druk me liever.'],loop:['Op de loopband loopt alles lekker, alleen kom je geen meter verder.'],ski:['SkiErg vandaag. Wel ski, geen après-ski.'],burpee:['Burpees? Daar val ik nou echt voor.'],air:['Airbike vandaag. Veel wind, weinig uitzicht.'],run:['Naar buiten, pa! Ik loop vast op je voor.']};
const RUST=['Rustdag? Geniet ervan. Ik haal je ondertussen in.','Lekker zitten, pa. Dat kun je goed.','Vandaag rust. Ik train wel even voor twee.'];
const KLAAR=['Goed gedaan! Bijna mijn warming-up.','Netjes, pa. Nu mag je zitten.','Klaar? Ik begon net een beetje bang voor je te worden.','Niet slecht, pa. Ik moet zowaar opschieten.'];
const ZWAAR=['Zwaar? Dan heb je er echt voor gewerkt, pa.','Dat was een pittige. Knap gedaan, pa.'];
const STAND=['Ik houd de stand bij, pa. Ik sta nog voor.','Mooie lijst, pa. De mijne is langer.','Die gewichten zijn echt. Die van mij ook, maar dan zwaarder.'];
const CLAW=['Hij pakt je als je niet gaat trainen, pa.','Ontsnappen kan niet. Trainen wel.','Hij heeft je al bijna te pakken, pa.'];
const kies=(a,n)=>a[((n%a.length)+a.length)%a.length];
// n is de teller van het aantal keer openen, zodat er steeds een andere grap komt.
function start(n,keys,dagen){
  if(dagen>=3&&dagen<=7&&n%2===0)return dagen+' dagen niet gezien. Was je de fitness kwijt?';
  if(n===0)return START[0];
  const p=keys.flatMap(k=>BIJ[k]||[]);
  return n%2&&p.length?kies(p,(n-1)/2):kies(START,Math.ceil(n/2));
}
const COACH={start,rust:n=>kies(RUST,n),klaar:(n,c)=>c>=9?kies(ZWAAR,n):kies(KLAAR,n),stand:n=>kies(STAND,n),claw:n=>kies(CLAW,n),
  clawNu:s=>s%3===1, // bij de tweede start, en daarna elke derde
  alles:[].concat(START,Object.values(BIJ).flat(),RUST,KLAAR,ZWAAR,STAND,CLAW)};
if(typeof module!=='undefined')module.exports=COACH;root.COACH=COACH;
})(typeof window!=='undefined'?window:globalThis);
