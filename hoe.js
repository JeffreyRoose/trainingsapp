// Zo doe je het: korte uitleg per oefening, in gewone taal. De aantallen komen uit het schema.
(function(root){
const TOESTEL={
  bike:'Zet de teller van de fiets op nul en trap',
  roei:'Zet de teller op nul. Duw eerst met je benen en trek dan met je armen',
  ski:'Zet de teller op nul. Trek beide handgrepen van boven naar je heupen en buig een beetje mee',
  air:'Zet de teller op nul. Trap en duw tegelijk met je armen'};
const NAAR={bike:'Ga door',roei:'Ga door',ski:'Ga door',air:'Ga door'};
const HOE={
  squat:'Leg de stang op je bovenrug. Zak door je knieën tot je bovenbenen ongeveer vlak zijn en duw jezelf omhoog. Houd je rug recht.',
  deadlift:'Zet je schenen tegen de stang. Rug recht, armen gestrekt. Duw je voeten in de grond, kom rechtop staan en zet de stang rustig terug.',
  press:'Houd de stang voor je schouders. Span je buik aan en druk de stang recht boven je hoofd, tot je armen gestrekt zijn.',
  row:'Steun met één hand op een bank, rug recht. Trek de dumbbell met je andere arm naar je heup en laat hem rustig zakken. Wissel daarna van arm.',
  push:'Handen iets breder dan je schouders. Zak tot je borst bijna de grond raakt en duw jezelf omhoog. Houd je lichaam recht.',
  sit:'Lig op je rug met gebogen knieën. Kom omhoog tot je rechtop zit en rol rustig terug.',
  wall:'Houd de bal voor je borst. Zak door je knieën, kom omhoog en gooi de bal hoog tegen de muur. Vang hem en zak meteen weer.',
  farmers:'Pak in elke hand een gewicht. Loop rechtop met kleine passen en houd je schouders laag.',
  loop:'Zet eerst de snelheid en de helling goed. Loop de afstand en tik daarna op klaar.',
  zijplank:'Lig op je zij en steun op je onderarm. Til je heupen op, zodat je lichaam één rechte lijn is. Blijf doorademen.',
  plank:'Steun op je onderarmen en je tenen. Houd je lichaam zo recht als een plank en blijf doorademen.',
  pull:'Hang met gestrekte armen aan de stang. Trek je op tot je kin boven de stang is en zak rustig terug. Stop als je er nog 2 had gekund.',
  run:'Loop zo rustig dat je nog hele zinnen kunt zeggen. Doe de eerste kilometer extra rustig.',
  swing:'Pak het gewicht met twee handen. Zwaai het tussen je benen door naar achteren en duw dan je heupen naar voren, tot het gewicht op borsthoogte komt. Houd je rug recht.',
  steil:'Zet de loopband op 12 tot 15% helling en 4,5 tot 5 km/u. Wandel door zonder je vast te houden.',
  burpee:'Zet je handen op de grond, spring met je voeten naar achteren en ga met je borst naar de grond. Kom weer omhoog en spring.',
  clean:'Houd de dumbbells naast je heupen. Buig een beetje door, kom snel omhoog en vang ze op je schouders.',
  lunge:'Neem in elke hand een dumbbell. Zet een grote stap en zak tot je achterste knie bijna de grond raakt. Stap door met je andere been.',
  floor:'Lig op je rug met in elke hand een dumbbell. Druk ze recht omhoog en zak tot je ellebogen de grond raken.',
  rust:'Loop rustig rond en adem door.'};
HOE.rowzwaar=HOE.row;
const LICHT={
  squat:'Houd één dumbbell of kettlebell tegen je borst. Zak door je knieën en duw jezelf omhoog. Houd je rug recht.',
  deadlift:'Leg de stang verhoogd op schijven of blokken. Rug recht, armen gestrekt. Kom rechtop staan en zet de stang rustig terug.',
  press:'Ga zitten met in elke hand een dumbbell op schouderhoogte. Druk ze recht omhoog en laat ze rustig zakken.',
  push:'Zet je handen op een bank of verhoging. Zak met je borst naar de bank en duw jezelf omhoog. Houd je lichaam recht.',
  sit:'In plaats van sit-ups: steun op je onderarmen en je tenen en houd je lichaam 20 seconden zo recht als een plank.',
  plank:'Steun op je onderarmen en je knieën. Houd je lichaam recht en blijf doorademen.',
  zijplank:'Lig op je zij en steun op je onderarm en je knieën. Til je heupen op en blijf doorademen.',
  pull:'Doe een elastiek om de stang en zet je voet of knie erin. Trek je op tot je kin boven de stang is. Geen elastiek? Doe rows met een dumbbell, 10 per arm.',
  steil:'Zet de loopband op 8% helling en 4,5 tot 5 km/u. Wandel door zonder je vast te houden.',
  burpee:'Zet je handen op de grond, stap met je voeten naar achteren en ga met je borst naar de grond. Stap weer naar voren en kom rechtop.',
  lunge:'Zet een grote stap en zak tot je achterste knie bijna de grond raakt. Stap door met je andere been. Je hebt geen gewichten nodig.'};
// Vervangers voor wie een oefening niet wil of kan. Bij de toestellen kiest hij zelf een ander toestel.
const maal=(d,f)=>d.replace(/^\d+/,x=>Math.round(x*f));
const VERV={
  loop:{naam:'Fietsen op de BikeErg',d:d=>maal(d,2.5)+', stevig tempo',hoe:'Zet de teller op nul en trap tot het scherm deze afstand aangeeft.'},
  run:{naam:'Fietsen op de BikeErg',d:()=>'25 minuten, rustig',hoe:'Trap 25 minuten zo rustig dat je nog hele zinnen kunt zeggen. Tik daarna op klaar.'},
  steil:{naam:'Fietsen op de airbike',d:()=>'Stevig tempo',hoe:'Trap en duw tegelijk met je armen, tot de tijd om is.'},
  burpee:{naam:'Push-ups',d:d=>d,hoe:HOE.push},
  wall:{naam:'Squat zonder gewicht',d:d=>d,hoe:'Zet je voeten op schouderbreedte. Zak door je knieën alsof je gaat zitten en kom weer omhoog.'},
  push:{naam:'Drukken op de grond',d:d=>d+', 2 lichte dumbbells',hoe:HOE.floor},
  floor:{naam:'Push-ups',d:d=>d,hoe:HOE.push},
  sit:{naam:'Plank',d:()=>'30 seconden',hoe:HOE.plank},
  pull:{naam:'Row met dumbbell',d:()=>'',reps:'10 per arm',hoe:HOE.row},
  clean:{naam:'Swing',d:d=>d+', 12 tot 16 kg',hoe:HOE.swing},
  swing:{naam:'Bruggetje',d:d=>d,hoe:'Lig op je rug met je voeten plat op de grond. Duw je heupen omhoog, knijp je billen samen en zak rustig terug.'},
  lunge:{naam:'Squat zonder gewicht',d:()=>'10 keer',hoe:'Zet je voeten op schouderbreedte. Zak door je knieën alsof je gaat zitten en kom weer omhoog.'},
  farmers:{naam:'Plank',d:()=>'30 seconden',hoe:HOE.plank},
  plank:{naam:'Bruggetje vasthouden',d:()=>'',hoe:'Lig op je rug met je voeten plat op de grond. Duw je heupen omhoog en houd ze daar.'},
  zijplank:{naam:'Bruggetje vasthouden',d:()=>'',hoe:'Lig op je rug met je voeten plat op de grond. Duw je heupen omhoog en houd ze daar.'}};
// Oefeningen die een plek flink belasten. Die stelt de app voor om over te slaan bij pijn.
const PIJN={Schouder:['press','push','pull','floor','wall','ski','clean','swing','burpee','row','rowzwaar'],Rug:['deadlift','squat','swing','clean','row','rowzwaar','roei','ski','sit','farmers','press'],Heup:['squat','deadlift','lunge','loop','run','steil','burpee','swing','wall'],Knie:['squat','lunge','wall','loop','run','steil','burpee'],Enkel:['loop','run','steil','lunge','burpee','wall'],Anders:[]};
// d is het aantal uit het schema, zoals "10 calorieën", "500 m" of "15 minuten"
function hoe(k,licht,d){
  if(TOESTEL[k]){const m=(d||'').match(/^(\d+) (calorieën|m)\b/);return TOESTEL[k]+(k==='bike'&&m?'':'. '+NAAR[k])+(m?` tot het scherm ${m[1]} ${m[2]==='m'?'meter':m[2]} aangeeft.`:' tot de tijd om is.')}
  return(licht&&LICHT[k])||HOE[k]||'';
}
const H={hoe,HOE,LICHT,VERV,PIJN};
if(typeof module!=='undefined')module.exports=H;root.HOE=H;
})(typeof window!=='undefined'?window:globalThis);
