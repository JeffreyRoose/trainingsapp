// Gemaakt door bouw.py uit schema-bron.py. Niet met de hand wijzigen.
var TRAININGEN=[
 {
  "w": 1,
  "dag": 1,
  "soort": "CrossFit",
  "titel": "Squat en AMRAP",
  "min": 65,
  "doel": "Beenkracht en conditie op peil houden.",
  "wu": [
   "5 minuten rustig fietsen op de BikeErg",
   "10 squats zonder gewicht, 10 uitvalspassen, 10 keer je heupen openen per kant",
   "Opbouwen met de stang: 20 kg x 8, daarna 60 kg x 5"
  ],
  "cd": [
   "4 minuten rustig fietsen",
   "Rekken: heup, bovenbeen en bil, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Startgewicht bepalen, 3 minuten rust tussen de sets",
    "ex": [
     {
      "k": "squat",
      "n": "Squat",
      "d": "sets van 5",
      "g": "80, 95 en 105 kg. Stop bij de set waarna je nog precies 2 goede herhalingen had gekund. Was 105 kg makkelijk? Dan 110 en maximaal 115 kg.",
      "l": "Goblet squat (gewicht voor de borst), 8 keer met 20 tot 24 kg."
     }
    ],
    "m": "test",
    "lift": "squat",
    "kg": [
     80,
     95,
     105,
     110,
     115
    ],
    "rust": 180,
    "her": {
     "naam": "Kracht, 2,5 minuut rust",
     "ex": [
      {
       "k": "squat",
       "n": "Squat",
       "d": "4 x 5",
       "g": "75% van je rekenmax, dus 90 kg bij een rekenmax van 120 kg. Pas aan met de tabel op pagina 5.",
       "l": "Goblet squat (gewicht voor de borst), 8 keer met 20 tot 24 kg."
      }
     ],
     "m": "sets",
     "n": 4,
     "reps": "5 herhalingen",
     "rust": 150,
     "lift": "squat",
     "p": 75
    }
   },
   {
    "naam": "Kracht",
    "ex": [
     {
      "k": "row",
      "n": "Row met dumbbell",
      "d": "3 x 10 per arm, 75 sec rust",
      "g": "20 tot 24 kg",
      "l": "Zelfde oefening met 5 tot 10 kg minder."
     }
    ],
    "m": "sets",
    "n": 3,
    "reps": "10 per arm",
    "rust": 75,
    "kg": 20
   },
   {
    "naam": "AMRAP 12 minuten",
    "ex": [
     {
      "k": "bike",
      "n": "BikeErg",
      "d": "10 calorieën",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "7 calorieën."
     },
     {
      "k": "push",
      "n": "Push-ups",
      "d": "8 keer",
      "g": "Eigen gewicht",
      "l": "Handen op een bank of verhoging."
     },
     {
      "k": "sit",
      "n": "Sit-ups",
      "d": "10 keer",
      "g": "Eigen gewicht",
      "l": "Plank, 20 seconden."
     }
    ],
    "m": "amrap",
    "min": 12
   }
  ]
 },
 {
  "w": 1,
  "dag": 2,
  "soort": "Hyrox",
  "titel": "Loopband en oefeningen",
  "min": 55,
  "doel": "Lopen afwisselen met Hyrox-oefeningen.",
  "wu": [
   "6 minuten rustig op de BikeErg, daarna 2 minuten op de loopband op 8,5 km/u",
   "10 squats, 10 uitvalspassen, 20 kuitheffingen",
   "2 keer 20 seconden op 10,5 km/u, met een minuut wandelen ertussen"
  ],
  "cd": [
   "6 minuten wandelen op de loopband, 5 km/u",
   "Rekken: kuit en heup, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "4 rondes: eerst lopen, dan de oefening van die ronde, dan 90 seconden rust",
    "ex": [
     {
      "k": "loop",
      "n": "Loopband",
      "d": "400 m per ronde",
      "g": "10,3 km/u (5:50 per km), helling 1%",
      "l": "300 m, of 9,5 km/u."
     },
     {
      "k": "ski",
      "n": "SkiErg",
      "d": "500 m",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "300 m."
     },
     {
      "k": "wall",
      "n": "Wall balls",
      "d": "20 keer",
      "g": "6 kg, richthoogte 3 meter",
      "l": "12 keer, of een bal van 4 kg."
     },
     {
      "k": "roei",
      "n": "Roeien",
      "d": "500 m",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "300 m."
     },
     {
      "k": "farmers",
      "n": "Lopen met gewichten (farmers carry)",
      "d": "100 m",
      "g": "2 x 24 kg",
      "l": "2 x 16 kg."
     }
    ],
    "m": "rondes",
    "n": 4,
    "rust": 90
   },
   {
    "naam": "Romp: 3 rondes",
    "ex": [
     {
      "k": "plank",
      "n": "Plank",
      "d": "30 seconden, 30 seconden rust",
      "g": "Eigen gewicht",
      "l": "Met de knieën op de grond."
     }
    ],
    "m": "plank",
    "n": 3,
    "sec": 30,
    "rust": 30
   }
  ]
 },
 {
  "w": 1,
  "dag": 3,
  "soort": "CrossFit",
  "titel": "Deadlift en airbike",
  "min": 65,
  "doel": "Rug en heupen sterk houden.",
  "wu": [
   "5 minuten rustig roeien",
   "10 keer vooroverbuigen met rechte rug, 10 bruggetjes, 20 seconden plank per kant",
   "Opbouwen met de stang: 60 kg x 5, daarna 80 kg x 5"
  ],
  "cd": [
   "4 minuten rustig wandelen",
   "Rekken: hamstrings en bil, 45 seconden per kant; 1 minuut rustig ademen op je rug"
  ],
  "bl": [
   {
    "naam": "Startgewicht bepalen, 3 minuten rust tussen de sets",
    "ex": [
     {
      "k": "deadlift",
      "n": "Deadlift",
      "d": "sets van 5",
      "g": "100, 120 en 130 kg. Stop bij de set waarna je nog precies 2 goede herhalingen had gekund, of zodra je rug bol wordt. Was 130 kg makkelijk? Dan 140 en maximaal 145 kg.",
      "l": "Deadlift met de stang verhoogd op schijven of blokken, met 20% minder gewicht."
     }
    ],
    "m": "test",
    "lift": "deadlift",
    "kg": [
     100,
     120,
     130,
     140,
     145
    ],
    "rust": 180,
    "her": {
     "naam": "Kracht, 2,5 minuut rust",
     "ex": [
      {
       "k": "deadlift",
       "n": "Deadlift",
       "d": "4 x 4",
       "g": "75% van je rekenmax, dus 112,5 kg bij een rekenmax van 150 kg. Pas aan met de tabel op pagina 5.",
       "l": "Deadlift met de stang verhoogd op schijven of blokken, met 20% minder gewicht."
      }
     ],
     "m": "sets",
     "n": 4,
     "reps": "4 herhalingen",
     "rust": 150,
     "lift": "deadlift",
     "p": 75
    }
   },
   {
    "naam": "Intervallen: 5 rondes",
    "ex": [
     {
      "k": "air",
      "n": "Airbike",
      "d": "1 minuut stevig, 90 seconden heel rustig",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "30 seconden stevig, 2 minuten rustig."
     }
    ],
    "m": "interval",
    "n": 5,
    "werk": 60,
    "rust": 90,
    "lwerk": 30,
    "lrust": 120
   },
   {
    "naam": "Romp: 3 rondes",
    "ex": [
     {
      "k": "zijplank",
      "n": "Zijplank",
      "d": "30 seconden per kant",
      "g": "Eigen gewicht",
      "l": "Met de knieën op de grond."
     }
    ],
    "m": "zij",
    "n": 3,
    "sec": 30
   }
  ]
 },
 {
  "w": 1,
  "dag": 4,
  "soort": "CrossFit",
  "titel": "Bovenlichaam en conditie",
  "min": 65,
  "doel": "Bovenlichaam trainen en de benen sparen voor dag 5.",
  "wu": [
   "5 minuten rustig op de SkiErg",
   "10 schoudercirkels, 10 keer scapula push-up (alleen de schouderbladen bewegen), 10 lichte rows",
   "Opbouwen: lege stang x 10"
  ],
  "cd": [
   "4 minuten rustig fietsen",
   "Rekken: borst, schouders en rug (lats), 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Startgewicht bepalen, 3 minuten rust tussen de sets",
    "ex": [
     {
      "k": "press",
      "n": "Staand drukken boven het hoofd",
      "d": "sets van 5",
      "g": "Begin met 25 kg en doe er 5 kg per set bij. Stop bij de set waarna je nog 2 herhalingen had gekund. Dit is je druk-gewicht.",
      "l": "Zittend drukken met twee dumbbells van 8 tot 10 kg."
     }
    ],
    "m": "test",
    "lift": "press",
    "kg": [
     25,
     30,
     35,
     40,
     45,
     50,
     55,
     60
    ],
    "rust": 180,
    "her": {
     "naam": "Kracht, 2,5 minuut rust",
     "ex": [
      {
       "k": "press",
       "n": "Staand drukken boven het hoofd",
       "d": "4 x 5",
       "g": "Je druk-gewicht min 10%",
       "l": "Zittend drukken met twee dumbbells van 8 tot 10 kg."
      }
     ],
     "m": "sets",
     "n": 4,
     "reps": "5 herhalingen",
     "rust": 150,
     "lift": "press",
     "p": 90
    }
   },
   {
    "naam": "Kracht, 2 minuten rust",
    "ex": [
     {
      "k": "pull",
      "n": "Pull-ups, strak",
      "d": "3 sets, stop met 2 over",
      "g": "Eigen gewicht. Geen stang? Doe rows met dumbbells, 10 per arm",
      "l": "Pull-ups met elastiek, of rows met dumbbells."
     }
    ],
    "m": "sets",
    "n": 3,
    "reps": "Zoveel als netjes gaat, stop met 2 over",
    "rust": 120
   },
   {
    "naam": "Conditie: 3 blokken, 1 minuut rust ertussen",
    "ex": [
     {
      "k": "drie",
      "n": "Fietsen, roeien, SkiErg",
      "d": "5 minuten per toestel",
      "g": "Ongeveer 6 van de 10 zwaar",
      "l": "3 minuten per toestel."
     }
    ],
    "m": "blokken",
    "namen": [
     "Fietsen",
     "Roeien",
     "SkiErg"
    ],
    "keys": [
     "bike",
     "roei",
     "ski"
    ],
    "werk": 300,
    "lwerk": 180,
    "rust": 60
   }
  ]
 },
 {
  "w": 1,
  "dag": 5,
  "soort": "Hyrox",
  "titel": "Duurloop buiten",
  "min": 65,
  "doel": "Uithoudingsvermogen op peil houden. Dit moet echt rustig.",
  "wu": [
   "5 minuten stevig wandelen",
   "10 beenzwaaien per kant, 10 uitvalspassen, 20 kuitheffingen",
   "De eerste kilometer hoort extra rustig te zijn"
  ],
  "cd": [
   "5 minuten wandelen",
   "Rekken: kuit, bovenbeen en heup, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Buiten",
    "ex": [
     {
      "k": "run",
      "n": "Hardlopen",
      "d": "4 km",
      "g": "6:30 tot 7:00 per km. Kun je geen hele zin zeggen, dan ga je te hard.",
      "l": "3 km, of elke 9 minuten 1 minuut wandelen."
     }
    ],
    "m": "run",
    "meet": "run"
   },
   {
    "naam": "Meteen daarna in de fitness",
    "ex": [
     {
      "k": "bike",
      "n": "BikeErg",
      "d": "15 minuten",
      "g": "Rustig, je kunt nog praten. Extra conditie zonder de klappen van het lopen",
      "l": "8 minuten."
     }
    ],
    "m": "blokken",
    "namen": [
     "BikeErg"
    ],
    "keys": [
     "bike"
    ],
    "werk": 900,
    "lwerk": 480,
    "rust": 0
   },
   {
    "naam": "Tot slot: 3 rondes, 1 minuut rust",
    "ex": [
     {
      "k": "lunge",
      "n": "Uitvalspassen lopend",
      "d": "20 passen",
      "g": "2 dumbbells van 8 tot 10 kg",
      "l": "Zonder gewicht, of 10 passen."
     },
     {
      "k": "farmers",
      "n": "Lopen met gewichten (farmers carry)",
      "d": "50 m",
      "g": "2 x 24 kg",
      "l": "2 x 16 kg."
     }
    ],
    "m": "na",
    "n": 3,
    "rust": 60
   }
  ]
 },
 {
  "w": 2,
  "dag": 1,
  "soort": "CrossFit",
  "titel": "Squat en AMRAP",
  "min": 65,
  "doel": "Beenkracht en conditie op peil houden.",
  "wu": [
   "5 minuten rustig fietsen op de BikeErg",
   "10 squats zonder gewicht, 10 uitvalspassen, 10 keer je heupen openen per kant",
   "Opbouwen met de stang: 20 kg x 8, daarna 60 kg x 5"
  ],
  "cd": [
   "4 minuten rustig fietsen",
   "Rekken: heup, bovenbeen en bil, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Kracht, 2,5 minuut rust",
    "ex": [
     {
      "k": "squat",
      "n": "Squat",
      "d": "4 x 5",
      "g": "75% van je rekenmax, dus 90 kg bij een rekenmax van 120 kg. Pas aan met de tabel op pagina 5.",
      "l": "Goblet squat (gewicht voor de borst), 8 keer met 20 tot 24 kg."
     }
    ],
    "m": "sets",
    "n": 4,
    "reps": "5 herhalingen",
    "rust": 150,
    "lift": "squat",
    "p": 75
   },
   {
    "naam": "Kracht",
    "ex": [
     {
      "k": "row",
      "n": "Row met dumbbell",
      "d": "3 x 10 per arm, 75 sec rust",
      "g": "20 tot 24 kg",
      "l": "Zelfde oefening met 5 tot 10 kg minder."
     }
    ],
    "m": "sets",
    "n": 3,
    "reps": "10 per arm",
    "rust": 75,
    "kg": 20
   },
   {
    "naam": "AMRAP 12 minuten",
    "ex": [
     {
      "k": "wall",
      "n": "Wall balls",
      "d": "10 keer",
      "g": "9 kg",
      "l": "Bal van 6 kg, of squat zonder gewicht."
     },
     {
      "k": "roei",
      "n": "Roeien",
      "d": "12 calorieën",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "8 calorieën."
     },
     {
      "k": "push",
      "n": "Push-ups",
      "d": "8 keer",
      "g": "Eigen gewicht",
      "l": "Handen op een bank of verhoging."
     }
    ],
    "m": "amrap",
    "min": 12
   }
  ]
 },
 {
  "w": 2,
  "dag": 2,
  "soort": "Hyrox",
  "titel": "Loopband en oefeningen",
  "min": 55,
  "doel": "Lopen afwisselen met Hyrox-oefeningen.",
  "wu": [
   "6 minuten rustig op de BikeErg, daarna 2 minuten op de loopband op 8,5 km/u",
   "10 squats, 10 uitvalspassen, 20 kuitheffingen",
   "2 keer 20 seconden op 10,5 km/u, met een minuut wandelen ertussen"
  ],
  "cd": [
   "6 minuten wandelen op de loopband, 5 km/u",
   "Rekken: kuit en heup, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "4 rondes: eerst lopen, dan de oefening van die ronde, dan 90 seconden rust",
    "ex": [
     {
      "k": "loop",
      "n": "Loopband",
      "d": "400 m per ronde",
      "g": "10,3 km/u (5:50 per km), helling 1%",
      "l": "300 m, of 9,5 km/u."
     },
     {
      "k": "steil",
      "n": "Steil wandelen (vervangt de slee duwen)",
      "d": "3 minuten",
      "g": "Loopband op 12 tot 15%, 4,5 tot 5 km/u, niet vasthouden",
      "l": "8% helling."
     },
     {
      "k": "rowzwaar",
      "n": "Row met dumbbell (vervangt de slee trekken)",
      "d": "15 per arm",
      "g": "30 kg",
      "l": "20 kg."
     },
     {
      "k": "roei",
      "n": "Roeien",
      "d": "500 m",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "300 m."
     },
     {
      "k": "wall",
      "n": "Wall balls",
      "d": "25 keer",
      "g": "6 kg, richthoogte 3 meter",
      "l": "15 keer, of een bal van 4 kg."
     }
    ],
    "m": "rondes",
    "n": 4,
    "rust": 90
   },
   {
    "naam": "Romp: 3 rondes",
    "ex": [
     {
      "k": "plank",
      "n": "Plank",
      "d": "30 seconden, 30 seconden rust",
      "g": "Eigen gewicht",
      "l": "Met de knieën op de grond."
     }
    ],
    "m": "plank",
    "n": 3,
    "sec": 30,
    "rust": 30
   }
  ]
 },
 {
  "w": 2,
  "dag": 3,
  "soort": "CrossFit",
  "titel": "Deadlift en EMOM",
  "min": 65,
  "doel": "Rug en heupen sterk houden.",
  "wu": [
   "5 minuten rustig roeien",
   "10 keer vooroverbuigen met rechte rug, 10 bruggetjes, 20 seconden plank per kant",
   "Opbouwen met de stang: 60 kg x 5, daarna 80 kg x 5"
  ],
  "cd": [
   "4 minuten rustig wandelen",
   "Rekken: hamstrings en bil, 45 seconden per kant; 1 minuut rustig ademen op je rug"
  ],
  "bl": [
   {
    "naam": "Kracht, 2,5 minuut rust",
    "ex": [
     {
      "k": "deadlift",
      "n": "Deadlift",
      "d": "4 x 4",
      "g": "75% van je rekenmax, dus 112,5 kg bij een rekenmax van 150 kg. Pas aan met de tabel op pagina 5.",
      "l": "Deadlift met de stang verhoogd op schijven of blokken, met 20% minder gewicht."
     }
    ],
    "m": "sets",
    "n": 4,
    "reps": "4 herhalingen",
    "rust": 150,
    "lift": "deadlift",
    "p": 75
   },
   {
    "naam": "EMOM 12 minuten: elke minuut de volgende oefening, 4 rondes",
    "ex": [
     {
      "k": "swing",
      "n": "Swing met kettlebell of dumbbell",
      "d": "12 keer",
      "g": "20 tot 24 kg",
      "l": "12 tot 16 kg."
     },
     {
      "k": "ski",
      "n": "SkiErg",
      "d": "10 calorieën",
      "g": "Klaar binnen 45 seconden",
      "l": "7 calorieën."
     },
     {
      "k": "plank",
      "n": "Plank",
      "d": "30 seconden",
      "g": "Eigen gewicht",
      "l": "Met de knieën op de grond."
     }
    ],
    "m": "emom",
    "n": 4
   },
   {
    "naam": "Romp: 3 rondes",
    "ex": [
     {
      "k": "zijplank",
      "n": "Zijplank",
      "d": "30 seconden per kant",
      "g": "Eigen gewicht",
      "l": "Met de knieën op de grond."
     }
    ],
    "m": "zij",
    "n": 3,
    "sec": 30
   }
  ]
 },
 {
  "w": 2,
  "dag": 4,
  "soort": "CrossFit",
  "titel": "Bovenlichaam en EMOM",
  "min": 65,
  "doel": "Bovenlichaam trainen en de benen sparen voor dag 5.",
  "wu": [
   "5 minuten rustig op de SkiErg",
   "10 schoudercirkels, 10 keer scapula push-up (alleen de schouderbladen bewegen), 10 lichte rows",
   "Opbouwen: lege stang x 10"
  ],
  "cd": [
   "4 minuten rustig fietsen",
   "Rekken: borst, schouders en rug (lats), 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Kracht, 2,5 minuut rust",
    "ex": [
     {
      "k": "press",
      "n": "Staand drukken boven het hoofd",
      "d": "4 x 5",
      "g": "Je druk-gewicht min 10%",
      "l": "Zittend drukken met twee dumbbells van 8 tot 10 kg."
     }
    ],
    "m": "sets",
    "n": 4,
    "reps": "5 herhalingen",
    "rust": 150,
    "lift": "press",
    "p": 90
   },
   {
    "naam": "Kracht, 2 minuten rust",
    "ex": [
     {
      "k": "pull",
      "n": "Pull-ups, strak",
      "d": "3 sets, stop met 2 over",
      "g": "Eigen gewicht. Geen stang? Doe rows met dumbbells, 10 per arm",
      "l": "Pull-ups met elastiek, of rows met dumbbells."
     }
    ],
    "m": "sets",
    "n": 3,
    "reps": "Zoveel als netjes gaat, stop met 2 over",
    "rust": 120
   },
   {
    "naam": "EMOM 16 minuten: elke minuut de volgende oefening, 4 rondes",
    "ex": [
     {
      "k": "ski",
      "n": "SkiErg",
      "d": "10 calorieën",
      "g": "Klaar binnen 45 seconden",
      "l": "7 calorieën."
     },
     {
      "k": "floor",
      "n": "Drukken met dumbbells, liggend op de grond",
      "d": "10 keer",
      "g": "2 x 16 tot 20 kg",
      "l": "2 x 10 tot 12 kg."
     },
     {
      "k": "bike",
      "n": "BikeErg",
      "d": "10 calorieën",
      "g": "Klaar binnen 45 seconden",
      "l": "7 calorieën."
     },
     {
      "k": "rust",
      "n": "Rust",
      "d": "minuut 4",
      "g": "Adem rustig door",
      "l": "Niet nodig, dit is al rust."
     }
    ],
    "m": "emom",
    "n": 4
   }
  ]
 },
 {
  "w": 2,
  "dag": 5,
  "soort": "Hyrox",
  "titel": "Duurloop buiten",
  "min": 65,
  "doel": "Uithoudingsvermogen op peil houden. Dit moet echt rustig.",
  "wu": [
   "5 minuten stevig wandelen",
   "10 beenzwaaien per kant, 10 uitvalspassen, 20 kuitheffingen",
   "De eerste kilometer hoort extra rustig te zijn"
  ],
  "cd": [
   "5 minuten wandelen",
   "Rekken: kuit, bovenbeen en heup, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Buiten",
    "ex": [
     {
      "k": "run",
      "n": "Hardlopen",
      "d": "4 km",
      "g": "6:30 tot 7:00 per km. Kun je geen hele zin zeggen, dan ga je te hard.",
      "l": "3 km, of elke 9 minuten 1 minuut wandelen."
     }
    ],
    "m": "run",
    "meet": "run"
   },
   {
    "naam": "Meteen daarna in de fitness",
    "ex": [
     {
      "k": "bike",
      "n": "BikeErg",
      "d": "15 minuten",
      "g": "Rustig, je kunt nog praten. Extra conditie zonder de klappen van het lopen",
      "l": "8 minuten."
     }
    ],
    "m": "blokken",
    "namen": [
     "BikeErg"
    ],
    "keys": [
     "bike"
    ],
    "werk": 900,
    "lwerk": 480,
    "rust": 0
   },
   {
    "naam": "Tot slot: 3 rondes, 1 minuut rust",
    "ex": [
     {
      "k": "lunge",
      "n": "Uitvalspassen lopend",
      "d": "20 passen",
      "g": "2 dumbbells van 8 tot 10 kg",
      "l": "Zonder gewicht, of 10 passen."
     },
     {
      "k": "row",
      "n": "Row met dumbbell",
      "d": "10 per arm",
      "g": "24 kg",
      "l": "16 kg."
     }
    ],
    "m": "na",
    "n": 3,
    "rust": 60
   }
  ]
 },
 {
  "w": 3,
  "dag": 1,
  "soort": "CrossFit",
  "titel": "Squat en EMOM",
  "min": 65,
  "doel": "Beenkracht en conditie op peil houden.",
  "wu": [
   "5 minuten rustig fietsen op de BikeErg",
   "10 squats zonder gewicht, 10 uitvalspassen, 10 keer je heupen openen per kant",
   "Opbouwen met de stang: 20 kg x 8, daarna 60 kg x 5"
  ],
  "cd": [
   "4 minuten rustig fietsen",
   "Rekken: heup, bovenbeen en bil, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Kracht, 2,5 minuut rust",
    "ex": [
     {
      "k": "squat",
      "n": "Squat",
      "d": "4 x 5",
      "g": "75% van je rekenmax, dus 90 kg bij een rekenmax van 120 kg. Pas aan met de tabel op pagina 5.",
      "l": "Goblet squat (gewicht voor de borst), 8 keer met 20 tot 24 kg."
     }
    ],
    "m": "sets",
    "n": 4,
    "reps": "5 herhalingen",
    "rust": 150,
    "lift": "squat",
    "p": 75
   },
   {
    "naam": "Kracht",
    "ex": [
     {
      "k": "row",
      "n": "Row met dumbbell",
      "d": "3 x 10 per arm, 75 sec rust",
      "g": "20 tot 24 kg",
      "l": "Zelfde oefening met 5 tot 10 kg minder."
     }
    ],
    "m": "sets",
    "n": 3,
    "reps": "10 per arm",
    "rust": 75,
    "kg": 20
   },
   {
    "naam": "EMOM 12 minuten: elke minuut de volgende oefening, 4 rondes",
    "ex": [
     {
      "k": "roei",
      "n": "Roeien",
      "d": "12 calorieën",
      "g": "Klaar binnen 45 seconden",
      "l": "8 calorieën."
     },
     {
      "k": "wall",
      "n": "Wall balls",
      "d": "12 keer",
      "g": "9 kg",
      "l": "Bal van 6 kg, of squat zonder gewicht."
     },
     {
      "k": "push",
      "n": "Push-ups",
      "d": "10 keer",
      "g": "Eigen gewicht",
      "l": "Handen op een bank of verhoging."
     }
    ],
    "m": "emom",
    "n": 4
   }
  ]
 },
 {
  "w": 3,
  "dag": 2,
  "soort": "Hyrox",
  "titel": "Loopband en oefeningen",
  "min": 55,
  "doel": "Lopen afwisselen met Hyrox-oefeningen.",
  "wu": [
   "6 minuten rustig op de BikeErg, daarna 2 minuten op de loopband op 8,5 km/u",
   "10 squats, 10 uitvalspassen, 20 kuitheffingen",
   "2 keer 20 seconden op 10,5 km/u, met een minuut wandelen ertussen"
  ],
  "cd": [
   "6 minuten wandelen op de loopband, 5 km/u",
   "Rekken: kuit en heup, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "5 rondes: eerst lopen, dan de oefening van die ronde, dan 90 seconden rust",
    "ex": [
     {
      "k": "loop",
      "n": "Loopband",
      "d": "300 m per ronde",
      "g": "10,3 km/u (5:50 per km), helling 1%",
      "l": "200 m, of 9,5 km/u."
     },
     {
      "k": "ski",
      "n": "SkiErg",
      "d": "500 m",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "300 m."
     },
     {
      "k": "burpee",
      "n": "Burpee met kleine sprong vooruit",
      "d": "10 keer",
      "g": "Eigen gewicht",
      "l": "Instappen in plaats van springen, zonder sprong vooruit."
     },
     {
      "k": "roei",
      "n": "Roeien",
      "d": "500 m",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "300 m."
     },
     {
      "k": "farmers",
      "n": "Lopen met gewichten (farmers carry)",
      "d": "100 m",
      "g": "2 x 24 kg",
      "l": "2 x 16 kg."
     },
     {
      "k": "wall",
      "n": "Wall balls",
      "d": "20 keer",
      "g": "6 kg, richthoogte 3 meter",
      "l": "12 keer, of een bal van 4 kg."
     }
    ],
    "m": "rondes",
    "n": 5,
    "rust": 90
   }
  ]
 },
 {
  "w": 3,
  "dag": 3,
  "soort": "CrossFit",
  "titel": "Deadlift en rondes",
  "min": 65,
  "doel": "Rug en heupen sterk houden.",
  "wu": [
   "5 minuten rustig roeien",
   "10 keer vooroverbuigen met rechte rug, 10 bruggetjes, 20 seconden plank per kant",
   "Opbouwen met de stang: 60 kg x 5, daarna 80 kg x 5"
  ],
  "cd": [
   "4 minuten rustig wandelen",
   "Rekken: hamstrings en bil, 45 seconden per kant; 1 minuut rustig ademen op je rug"
  ],
  "bl": [
   {
    "naam": "Kracht, 2,5 minuut rust",
    "ex": [
     {
      "k": "deadlift",
      "n": "Deadlift",
      "d": "4 x 4",
      "g": "75% van je rekenmax, dus 112,5 kg bij een rekenmax van 150 kg. Pas aan met de tabel op pagina 5.",
      "l": "Deadlift met de stang verhoogd op schijven of blokken, met 20% minder gewicht."
     }
    ],
    "m": "sets",
    "n": 4,
    "reps": "4 herhalingen",
    "rust": 150,
    "lift": "deadlift",
    "p": 75
   },
   {
    "naam": "4 rondes, stop na 12 minuten",
    "ex": [
     {
      "k": "ski",
      "n": "SkiErg",
      "d": "10 calorieën",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "7 calorieën."
     },
     {
      "k": "clean",
      "n": "Dumbbells van heup naar schouder (hang power clean)",
      "d": "8 keer",
      "g": "2 x 15 kg",
      "l": "2 x 10 kg."
     },
     {
      "k": "burpee",
      "n": "Burpees",
      "d": "6 keer",
      "g": "Eigen gewicht",
      "l": "Instappen in plaats van springen."
     }
    ],
    "m": "optijd",
    "n": 4,
    "cap": 12
   },
   {
    "naam": "Romp: 3 rondes",
    "ex": [
     {
      "k": "zijplank",
      "n": "Zijplank",
      "d": "30 seconden per kant",
      "g": "Eigen gewicht",
      "l": "Met de knieën op de grond."
     }
    ],
    "m": "zij",
    "n": 3,
    "sec": 30
   }
  ]
 },
 {
  "w": 3,
  "dag": 4,
  "soort": "CrossFit",
  "titel": "Bovenlichaam en AMRAP",
  "min": 65,
  "doel": "Bovenlichaam trainen en de benen sparen voor dag 5.",
  "wu": [
   "5 minuten rustig op de SkiErg",
   "10 schoudercirkels, 10 keer scapula push-up (alleen de schouderbladen bewegen), 10 lichte rows",
   "Opbouwen: lege stang x 10"
  ],
  "cd": [
   "4 minuten rustig fietsen",
   "Rekken: borst, schouders en rug (lats), 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Kracht, 2,5 minuut rust",
    "ex": [
     {
      "k": "press",
      "n": "Staand drukken boven het hoofd",
      "d": "4 x 5",
      "g": "Je druk-gewicht min 10%",
      "l": "Zittend drukken met twee dumbbells van 8 tot 10 kg."
     }
    ],
    "m": "sets",
    "n": 4,
    "reps": "5 herhalingen",
    "rust": 150,
    "lift": "press",
    "p": 90
   },
   {
    "naam": "Kracht, 2 minuten rust",
    "ex": [
     {
      "k": "pull",
      "n": "Pull-ups, strak",
      "d": "3 sets, stop met 2 over",
      "g": "Eigen gewicht. Geen stang? Doe rows met dumbbells, 10 per arm",
      "l": "Pull-ups met elastiek, of rows met dumbbells."
     }
    ],
    "m": "sets",
    "n": 3,
    "reps": "Zoveel als netjes gaat, stop met 2 over",
    "rust": 120
   },
   {
    "naam": "AMRAP 12 minuten",
    "ex": [
     {
      "k": "air",
      "n": "Airbike",
      "d": "10 calorieën",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "7 calorieën."
     },
     {
      "k": "floor",
      "n": "Drukken met dumbbells, liggend op de grond",
      "d": "10 keer",
      "g": "2 x 16 tot 20 kg",
      "l": "2 x 10 tot 12 kg."
     },
     {
      "k": "sit",
      "n": "Sit-ups",
      "d": "10 keer",
      "g": "Eigen gewicht",
      "l": "Plank, 20 seconden."
     }
    ],
    "m": "amrap",
    "min": 12
   }
  ]
 },
 {
  "w": 3,
  "dag": 5,
  "soort": "Hyrox",
  "titel": "Duurloop buiten",
  "min": 65,
  "doel": "Uithoudingsvermogen op peil houden. Dit moet echt rustig.",
  "wu": [
   "5 minuten stevig wandelen",
   "10 beenzwaaien per kant, 10 uitvalspassen, 20 kuitheffingen",
   "De eerste kilometer hoort extra rustig te zijn"
  ],
  "cd": [
   "5 minuten wandelen",
   "Rekken: kuit, bovenbeen en heup, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Buiten",
    "ex": [
     {
      "k": "run",
      "n": "Hardlopen",
      "d": "4 km",
      "g": "6:30 tot 7:00 per km. Kun je geen hele zin zeggen, dan ga je te hard.",
      "l": "3 km, of elke 9 minuten 1 minuut wandelen."
     }
    ],
    "m": "run",
    "meet": "run"
   },
   {
    "naam": "Meteen daarna in de fitness",
    "ex": [
     {
      "k": "bike",
      "n": "BikeErg",
      "d": "15 minuten",
      "g": "Rustig, je kunt nog praten. Extra conditie zonder de klappen van het lopen",
      "l": "8 minuten."
     }
    ],
    "m": "blokken",
    "namen": [
     "BikeErg"
    ],
    "keys": [
     "bike"
    ],
    "werk": 900,
    "lwerk": 480,
    "rust": 0
   },
   {
    "naam": "Tot slot: 3 rondes, 1 minuut rust",
    "ex": [
     {
      "k": "lunge",
      "n": "Uitvalspassen lopend",
      "d": "20 passen",
      "g": "2 dumbbells van 8 tot 10 kg",
      "l": "Zonder gewicht, of 10 passen."
     },
     {
      "k": "farmers",
      "n": "Lopen met gewichten (farmers carry)",
      "d": "50 m",
      "g": "2 x 24 kg",
      "l": "2 x 16 kg."
     }
    ],
    "m": "na",
    "n": 3,
    "rust": 60
   }
  ]
 },
 {
  "w": 4,
  "dag": 1,
  "soort": "CrossFit",
  "titel": "Squat en rondes",
  "min": 65,
  "doel": "Beenkracht en conditie op peil houden.",
  "wu": [
   "5 minuten rustig fietsen op de BikeErg",
   "10 squats zonder gewicht, 10 uitvalspassen, 10 keer je heupen openen per kant",
   "Opbouwen met de stang: 20 kg x 8, daarna 60 kg x 5"
  ],
  "cd": [
   "4 minuten rustig fietsen",
   "Rekken: heup, bovenbeen en bil, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Kracht, 2,5 minuut rust",
    "ex": [
     {
      "k": "squat",
      "n": "Squat",
      "d": "4 x 5",
      "g": "75% van je rekenmax, dus 90 kg bij een rekenmax van 120 kg. Pas aan met de tabel op pagina 5.",
      "l": "Goblet squat (gewicht voor de borst), 8 keer met 20 tot 24 kg."
     }
    ],
    "m": "sets",
    "n": 4,
    "reps": "5 herhalingen",
    "rust": 150,
    "lift": "squat",
    "p": 75
   },
   {
    "naam": "Kracht",
    "ex": [
     {
      "k": "row",
      "n": "Row met dumbbell",
      "d": "3 x 10 per arm, 75 sec rust",
      "g": "20 tot 24 kg",
      "l": "Zelfde oefening met 5 tot 10 kg minder."
     }
    ],
    "m": "sets",
    "n": 3,
    "reps": "10 per arm",
    "rust": 75,
    "kg": 20
   },
   {
    "naam": "4 rondes, 1 minuut rust",
    "ex": [
     {
      "k": "ski",
      "n": "SkiErg",
      "d": "12 calorieën",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "8 calorieën."
     },
     {
      "k": "wall",
      "n": "Wall balls",
      "d": "12 keer",
      "g": "9 kg",
      "l": "Bal van 6 kg, of squat zonder gewicht."
     }
    ],
    "m": "na",
    "n": 4,
    "rust": 60
   }
  ]
 },
 {
  "w": 4,
  "dag": 2,
  "soort": "Hyrox",
  "titel": "Loopband en oefeningen",
  "min": 55,
  "doel": "Lopen afwisselen met Hyrox-oefeningen.",
  "wu": [
   "6 minuten rustig op de BikeErg, daarna 2 minuten op de loopband op 8,5 km/u",
   "10 squats, 10 uitvalspassen, 20 kuitheffingen",
   "2 keer 20 seconden op 10,5 km/u, met een minuut wandelen ertussen"
  ],
  "cd": [
   "6 minuten wandelen op de loopband, 5 km/u",
   "Rekken: kuit en heup, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "4 rondes: eerst lopen, dan de oefening van die ronde, dan 90 seconden rust",
    "ex": [
     {
      "k": "loop",
      "n": "Loopband",
      "d": "400 m per ronde",
      "g": "10,3 km/u (5:50 per km), helling 1%",
      "l": "300 m, of 9,5 km/u."
     },
     {
      "k": "rowzwaar",
      "n": "Row met dumbbell (vervangt de slee trekken)",
      "d": "15 per arm",
      "g": "30 kg",
      "l": "20 kg."
     },
     {
      "k": "steil",
      "n": "Steil wandelen (vervangt de slee duwen)",
      "d": "3 minuten",
      "g": "Loopband op 12 tot 15%, 4,5 tot 5 km/u, niet vasthouden",
      "l": "8% helling."
     },
     {
      "k": "ski",
      "n": "SkiErg",
      "d": "500 m",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "300 m."
     },
     {
      "k": "wall",
      "n": "Wall balls",
      "d": "25 keer",
      "g": "6 kg, richthoogte 3 meter",
      "l": "15 keer, of een bal van 4 kg."
     }
    ],
    "m": "rondes",
    "n": 4,
    "rust": 90
   },
   {
    "naam": "Romp: 3 rondes",
    "ex": [
     {
      "k": "plank",
      "n": "Plank",
      "d": "30 seconden, 30 seconden rust",
      "g": "Eigen gewicht",
      "l": "Met de knieën op de grond."
     }
    ],
    "m": "plank",
    "n": 3,
    "sec": 30,
    "rust": 30
   }
  ]
 },
 {
  "w": 4,
  "dag": 3,
  "soort": "CrossFit",
  "titel": "Deadlift en AMRAP",
  "min": 65,
  "doel": "Rug en heupen sterk houden.",
  "wu": [
   "5 minuten rustig roeien",
   "10 keer vooroverbuigen met rechte rug, 10 bruggetjes, 20 seconden plank per kant",
   "Opbouwen met de stang: 60 kg x 5, daarna 80 kg x 5"
  ],
  "cd": [
   "4 minuten rustig wandelen",
   "Rekken: hamstrings en bil, 45 seconden per kant; 1 minuut rustig ademen op je rug"
  ],
  "bl": [
   {
    "naam": "Kracht, 2,5 minuut rust",
    "ex": [
     {
      "k": "deadlift",
      "n": "Deadlift",
      "d": "4 x 4",
      "g": "75% van je rekenmax, dus 112,5 kg bij een rekenmax van 150 kg. Pas aan met de tabel op pagina 5.",
      "l": "Deadlift met de stang verhoogd op schijven of blokken, met 20% minder gewicht."
     }
    ],
    "m": "sets",
    "n": 4,
    "reps": "4 herhalingen",
    "rust": 150,
    "lift": "deadlift",
    "p": 75
   },
   {
    "naam": "AMRAP 12 minuten",
    "ex": [
     {
      "k": "swing",
      "n": "Swing met kettlebell of dumbbell",
      "d": "12 keer",
      "g": "20 tot 24 kg",
      "l": "12 tot 16 kg."
     },
     {
      "k": "bike",
      "n": "BikeErg",
      "d": "10 calorieën",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "7 calorieën."
     },
     {
      "k": "push",
      "n": "Push-ups",
      "d": "8 keer",
      "g": "Eigen gewicht",
      "l": "Handen op een bank of verhoging."
     }
    ],
    "m": "amrap",
    "min": 12
   },
   {
    "naam": "Romp: 3 rondes",
    "ex": [
     {
      "k": "zijplank",
      "n": "Zijplank",
      "d": "30 seconden per kant",
      "g": "Eigen gewicht",
      "l": "Met de knieën op de grond."
     }
    ],
    "m": "zij",
    "n": 3,
    "sec": 30
   }
  ]
 },
 {
  "w": 4,
  "dag": 4,
  "soort": "CrossFit",
  "titel": "Bovenlichaam en roeien",
  "min": 65,
  "doel": "Bovenlichaam trainen en de benen sparen voor dag 5.",
  "wu": [
   "5 minuten rustig op de SkiErg",
   "10 schoudercirkels, 10 keer scapula push-up (alleen de schouderbladen bewegen), 10 lichte rows",
   "Opbouwen: lege stang x 10"
  ],
  "cd": [
   "4 minuten rustig fietsen",
   "Rekken: borst, schouders en rug (lats), 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Kracht, 2,5 minuut rust",
    "ex": [
     {
      "k": "press",
      "n": "Staand drukken boven het hoofd",
      "d": "4 x 5",
      "g": "Je druk-gewicht min 10%",
      "l": "Zittend drukken met twee dumbbells van 8 tot 10 kg."
     }
    ],
    "m": "sets",
    "n": 4,
    "reps": "5 herhalingen",
    "rust": 150,
    "lift": "press",
    "p": 90
   },
   {
    "naam": "Kracht, 2 minuten rust",
    "ex": [
     {
      "k": "pull",
      "n": "Pull-ups, strak",
      "d": "3 sets, stop met 2 over",
      "g": "Eigen gewicht. Geen stang? Doe rows met dumbbells, 10 per arm",
      "l": "Pull-ups met elastiek, of rows met dumbbells."
     }
    ],
    "m": "sets",
    "n": 3,
    "reps": "Zoveel als netjes gaat, stop met 2 over",
    "rust": 120
   },
   {
    "naam": "Intervallen: 5 rondes",
    "ex": [
     {
      "k": "roei",
      "n": "Roeien",
      "d": "1 minuut stevig, 90 seconden heel rustig",
      "g": "Ongeveer 7 van de 10 zwaar",
      "l": "30 seconden stevig, 2 minuten rustig."
     }
    ],
    "m": "interval",
    "n": 5,
    "werk": 60,
    "rust": 90,
    "lwerk": 30,
    "lrust": 120
   }
  ]
 },
 {
  "w": 4,
  "dag": 5,
  "soort": "Hyrox",
  "titel": "Duurloop buiten",
  "min": 65,
  "doel": "Uithoudingsvermogen op peil houden. Dit moet echt rustig.",
  "wu": [
   "5 minuten stevig wandelen",
   "10 beenzwaaien per kant, 10 uitvalspassen, 20 kuitheffingen",
   "De eerste kilometer hoort extra rustig te zijn"
  ],
  "cd": [
   "5 minuten wandelen",
   "Rekken: kuit, bovenbeen en heup, 45 seconden per kant"
  ],
  "bl": [
   {
    "naam": "Buiten",
    "ex": [
     {
      "k": "run",
      "n": "Hardlopen",
      "d": "4 km",
      "g": "6:30 tot 7:00 per km. Kun je geen hele zin zeggen, dan ga je te hard.",
      "l": "3 km, of elke 9 minuten 1 minuut wandelen."
     }
    ],
    "m": "run",
    "meet": "run"
   },
   {
    "naam": "Meteen daarna in de fitness",
    "ex": [
     {
      "k": "bike",
      "n": "BikeErg",
      "d": "15 minuten",
      "g": "Rustig, je kunt nog praten. Extra conditie zonder de klappen van het lopen",
      "l": "8 minuten."
     }
    ],
    "m": "blokken",
    "namen": [
     "BikeErg"
    ],
    "keys": [
     "bike"
    ],
    "werk": 900,
    "lwerk": 480,
    "rust": 0
   },
   {
    "naam": "Tot slot: 3 rondes, 1 minuut rust",
    "ex": [
     {
      "k": "lunge",
      "n": "Uitvalspassen lopend",
      "d": "20 passen",
      "g": "2 dumbbells van 8 tot 10 kg",
      "l": "Zonder gewicht, of 10 passen."
     },
     {
      "k": "row",
      "n": "Row met dumbbell",
      "d": "10 per arm",
      "g": "24 kg",
      "l": "16 kg."
     }
    ],
    "m": "na",
    "n": 3,
    "rust": 60
   }
  ]
 }
];
if(typeof module!=="undefined")module.exports=TRAININGEN;
