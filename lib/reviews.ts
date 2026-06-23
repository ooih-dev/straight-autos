export interface StrainReview {
  id: string
  strainSlug: string
  autor: string
  location: string
  stars: 4 | 5
  text: string
  erfahrung: 'Anfänger' | 'Fortgeschritten' | 'Profi'
  datum: string
  dateISO: string
  verifiziert: boolean
}

export const strainReviews: StrainReview[] = [
  // ── GORILLA SKITTLEZ ──
  {
    id: 'gs-01',
    strainSlug: 'gorilla-skittlez',
    autor: 'PhilipLED',
    location: 'Stuttgart, BW',
    stars: 5,
    text: 'Keimrate 100%, alle 3 Samen durch, keine Diskussion. Woche 8 war die Ernte knackig und aromatisch. 68g von einer Pflanze unter 200W LED ist fuer mich ein echter Benchmark. Der Candy-Geruch beim Trocknen war der Wahnsinn.',
    erfahrung: 'Fortgeschritten',
    datum: '14. Juni 2026',
    dateISO: '2026-06-14',
    verifiziert: true,
  },
  {
    id: 'gs-02',
    strainSlug: 'gorilla-skittlez',
    autor: 'GrowEinstieg_AT',
    location: 'Salzburg, AT',
    stars: 5,
    text: 'Mein erster Auto überhaupt und ich hab ehrlich gesagt Angst gehabt, etwas falsch zu machen. Woche 3 gab es leichten Stickstoffmangel, Foto an Nando geschickt und das Problem war binnen 2 Tagen geloest. Ernte: 53g. Fuer einen Erstgrower mehr als ich erhofft hatte.',
    erfahrung: 'Anfänger',
    datum: '9. Juni 2026',
    dateISO: '2026-06-09',
    verifiziert: true,
  },

  // ── GELATO AUTO ──
  {
    id: 'gel-01',
    strainSlug: 'gelato',
    autor: 'FrederikC',
    location: 'Köln, NRW',
    stars: 5,
    text: 'Gelato Auto ist eine Dame, die man respektieren muss. VPD hab ich erst in Woche 5 wirklich verstanden, vorher lief die Luftfeuchte zu hoch. Trotzdem 74g rausgeholt. Das Aroma erinnert mich an frische Beeren mit einem cremigen Finish. Absolut top Genetik.',
    erfahrung: 'Fortgeschritten',
    datum: '11. Juni 2026',
    dateISO: '2026-06-11',
    verifiziert: true,
  },
  {
    id: 'gel-02',
    strainSlug: 'gelato',
    autor: 'AnnaB_Freiburg',
    location: 'Freiburg, BW',
    stars: 4,
    text: 'Wachstum war langsamer als erwartet, ich hatte mit einer schnelleren Blüte gerechnet. Am Ende 61g in 67 Tagen, was okay ist. Das Aroma hat mich dann doch überzeugt, suess und komplex. Beim naechsten Mal werde ich mehr auf den Stickstoff achten, dann sollte mehr drinstecken.',
    erfahrung: 'Anfänger',
    datum: '7. Juni 2026',
    dateISO: '2026-06-07',
    verifiziert: true,
  },

  // ── AMNESIA AUTO ──
  {
    id: 'am-01',
    strainSlug: 'amnesia',
    autor: 'SativaFan_NRW',
    location: 'Dortmund, NRW',
    stars: 5,
    text: 'Amnesia ist eine echte Sativa-Diva und wer damit noch nie gearbeitet hat, der sollte Geduld mitbringen. 72 Tage bis zur Ernte, aber das Resultat hat sich gelohnt. 78g, fluffige airy Buds, der Effekt ist klar und energetisch. Genau das was ich wollte.',
    erfahrung: 'Profi',
    datum: '3. Juni 2026',
    dateISO: '2026-06-03',
    verifiziert: true,
  },
  {
    id: 'am-02',
    strainSlug: 'amnesia',
    autor: 'ThomasHH',
    location: 'Hamburg',
    stars: 4,
    text: 'Amnesia Auto hat eine etwas schwierigere Keimungsphase als meine vorherigen Autos. 2 von 3 Samen liefen super, einer war schwaecher. Endergebnis war trotzdem 55g zusammen. Die Haze-Note im Aroma ist authentisch. Nicht die einfachste Sorte fuer Anfaenger, aber lohnend.',
    erfahrung: 'Fortgeschritten',
    datum: '1. Juni 2026',
    dateISO: '2026-06-01',
    verifiziert: true,
  },

  // ── GIRL SCOUT COOKIES AUTO ──
  {
    id: 'gsc-01',
    strainSlug: 'girl-scout-cookies',
    autor: 'CannaCulture_Bayern',
    location: 'Augsburg, BY',
    stars: 5,
    text: 'GSC Auto unter 315W CMH, 80x80 Zelt, Coco/Perlite. 91g von einer Pflanze, dichte OG-Buds mit violetten Akzenten ab Woche 7. Der Terpen-Ausdruck ist phenomemal, suess mit einem erdigen Kushy-Finish. Eine der besten Sorten die ich je gezogen hab.',
    erfahrung: 'Profi',
    datum: '5. Juni 2026',
    dateISO: '2026-06-05',
    verifiziert: true,
  },
  {
    id: 'gsc-02',
    strainSlug: 'girl-scout-cookies',
    autor: 'BalkonGrower_Wien',
    location: 'Wien, AT',
    stars: 5,
    text: 'Outdoor auf dem Suedbalkon, GSC Auto im 15-Liter-Topf. Kaum Aufwand, kaum Pflege, trotzdem 49g ernte-trockenes Bud. Fuer einen simplen Balkongrow bin ich begeistert. Naechsten Sommer nehme ich zwei Pflanzen.',
    erfahrung: 'Anfänger',
    datum: '2. Juni 2026',
    dateISO: '2026-06-02',
    verifiziert: true,
  },

  // ── BLUEBERRY AUTO ──
  {
    id: 'bb-01',
    strainSlug: 'blueberry',
    autor: 'BerndRheinMain',
    location: 'Frankfurt, Hessen',
    stars: 5,
    text: 'Blueberry Auto hat mein Zelt nach Woche 6 in eine Fruchtbombe verwandelt. Das Aroma beim Trocknen war so intensiv, ich musste extra einen zweiten Aktivkohle-Filter kaufen. 60g, tiefblaue Nuancen an den Blaettern gegen Ende. Traumhaft fuer eine Indica-Liebhaberin wie mich.',
    erfahrung: 'Fortgeschritten',
    datum: '10. Juni 2026',
    dateISO: '2026-06-10',
    verifiziert: true,
  },
  {
    id: 'bb-02',
    strainSlug: 'blueberry',
    autor: 'LucasT_Bern',
    location: 'Bern, CH',
    stars: 4,
    text: 'Blueberry hat mich beim Ertrag etwas ueberrascht, ich hatte auf 70g+ gehofft und kam auf 54g. Wachstum etwas langsamer als angekuendigt, vielleicht lag es am Substrat. Das Aroma ist aber genau das was auf der Packung steht, echter Blueberry-Duft. Fuer den naechsten Run plane ich groesseren Topf.',
    erfahrung: 'Anfänger',
    datum: '6. Juni 2026',
    dateISO: '2026-06-06',
    verifiziert: true,
  },

  // ── SKUNK #1 AUTO ──
  {
    id: 'sk-01',
    strainSlug: 'skunk-1',
    autor: 'OGSkunkFan',
    location: 'Leipzig, Sachsen',
    stars: 5,
    text: 'Skunk #1 ist ein Klassiker und Straight Autos hat eine solide Auto-Version davon. Stabiles Wachstum, keine Macken, kein Drama. 66g unter 250W LED in 8 Wochen. Der klassische Skunk-Geruch ist voll da, authentisch und unverkennbar. Nichts fuer schwache Nasen, aber genau richtig.',
    erfahrung: 'Fortgeschritten',
    datum: '8. Juni 2026',
    dateISO: '2026-06-08',
    verifiziert: true,
  },
  {
    id: 'sk-02',
    strainSlug: 'skunk-1',
    autor: 'GrowStart22',
    location: 'Hannover, Niedersachsen',
    stars: 4,
    text: 'Skunk #1 war meine zweite Pflanze überhaupt. Wachstum gut, Blüte etwas ungleichmaessig, aber das liegt wahrscheinlich eher an mir als an der Sorte. 48g ist okay fuer den zweiten Versuch. Der Geruch ist intensiv und der Effekt kraenevoll. Beim naechsten Mal mit mehr Erfahrung.',
    erfahrung: 'Anfänger',
    datum: '4. Juni 2026',
    dateISO: '2026-06-04',
    verifiziert: true,
  },

  // ── LA KUSH CAKE AUTO ──
  {
    id: 'lkc-01',
    strainSlug: 'la-kush-cake',
    autor: 'IndoorPro_Muenchen',
    location: 'München, BY',
    stars: 5,
    text: 'La Kush Cake Auto baut Indica-typisch dichte, harzig-klebrige Buds. 88g unter 320W Quantum Board in einem 80x80 Zelt. Der vanille-erdige Geruch beim Trocknen war herrlich. Effekt tief entspannend, ideal fuer den Abend. Wird definitiv wiederholt.',
    erfahrung: 'Profi',
    datum: '13. Juni 2026',
    dateISO: '2026-06-13',
    verifiziert: true,
  },
  {
    id: 'lkc-02',
    strainSlug: 'la-kush-cake',
    autor: 'RelaGrow_Graz',
    location: 'Graz, AT',
    stars: 5,
    text: 'La Kush Cake hat mir genau das gegeben, was ich wollte. Niedrige, kompakte Pflanze, kein Stress, kein Training noetig. 57g ohne LST oder sonstige Eingriffe. Fuer Leute die einfach in Ruhe einen guten Auto ziehen wollen, empfehle ich diese Sorte sehr.',
    erfahrung: 'Anfänger',
    datum: '7. Juni 2026',
    dateISO: '2026-06-07',
    verifiziert: true,
  },

  // ── SUPER SILVER HAZE AUTO ──
  {
    id: 'ssh-01',
    strainSlug: 'super-silver-haze',
    autor: 'AutoFlower_Hannes',
    location: 'Nuernberg, BY',
    stars: 5,
    text: 'SSH Auto ist fuer mich die beste Sativa-dominante Sorte die ich bisher gezogen habe. Dritter Straight Autos Order, Keimrate 100%, Versand in 2 Tagen. 58g bei 18L Topf auf Coco, dichtes harziges Bud, der Effekt ist clean und energetisch.',
    erfahrung: 'Fortgeschritten',
    datum: '12. Juni 2026',
    dateISO: '2026-06-12',
    verifiziert: true,
  },
  {
    id: 'ssh-02',
    strainSlug: 'super-silver-haze',
    autor: 'KaiS_Zurich',
    location: 'Zürich, CH',
    stars: 5,
    text: 'SSH Auto ist gross gewachsen, groesser als alle anderen Autos die ich bisher hatte. Musste LST anwenden damit sie ins Zelt passt. Ernte: 82g, sehr airy und harzige Buds. Haze-Geruch ist kraftig, Silver-Frost auf den Buds sieht einfach prachtig aus.',
    erfahrung: 'Profi',
    datum: '9. Juni 2026',
    dateISO: '2026-06-09',
    verifiziert: true,
  },

  // ── LEMON CHERRY GELATO AUTO ──
  {
    id: 'lcg-01',
    strainSlug: 'lemon-cherry-gelato',
    autor: 'CannaCulture_RLP',
    location: 'Koblenz, RLP',
    stars: 5,
    text: 'Türkis-lila Farben ab Woche 6, süsslich-zitroniger Geruch der einem die Nase kitzelt. 90g unter 300W LED. Nando kennt seine Genetik und steht dafuer. Lemon Cherry Gelato ist meine Sorte des Jahres.',
    erfahrung: 'Fortgeschritten',
    datum: '3. Juni 2026',
    dateISO: '2026-06-03',
    verifiziert: true,
  },
  {
    id: 'lcg-02',
    strainSlug: 'lemon-cherry-gelato',
    autor: 'MerleV_Hamburg',
    location: 'Hamburg',
    stars: 5,
    text: 'Das ist eine der visuell schoensten Pflanzen die ich je gezogen habe. Die violetten Toene gegen Ende der Bluete waren atemberaubend. Ertrag 72g, komplexes Aroma, Limette und Kirsche gleichzeitig. Absolute Empfehlung fuer alle die optisch beeindruckende Sorten lieben.',
    erfahrung: 'Fortgeschritten',
    datum: '5. Juni 2026',
    dateISO: '2026-06-05',
    verifiziert: true,
  },

  // ── CEREAL MILK AUTO ──
  {
    id: 'cm-01',
    strainSlug: 'cereal-milk',
    autor: 'MaxDropHunter',
    location: 'Berlin',
    stars: 5,
    text: 'Cereal Milk war mein erster Limited Drop und das war eine sehr gute Entscheidung. Die Trichomproduktion ist unglaublich, fast weiss von aussen. 101g unter 400W LED. Aroma ist creamy und süss, echt wie Reismilch mit einem Fruchtkick.',
    erfahrung: 'Profi',
    datum: '1. Juni 2026',
    dateISO: '2026-06-01',
    verifiziert: true,
  },
  {
    id: 'cm-02',
    strainSlug: 'cereal-milk',
    autor: 'JonasSE_Dresden',
    location: 'Dresden, Sachsen',
    stars: 4,
    text: 'Cereal Milk hat mich durch die Seltenheit etwas unter Druck gesetzt, aber das war unnoetig. Die Pflanze macht eigentlich alles selbst. Ein Same hatte etwas langsame Keimung, der andere war dafuer ein Powerwachstum. 64g insgesamt. Das Aroma hat mein Zelt wochenlang nach frischer Milch riechen lassen.',
    erfahrung: 'Fortgeschritten',
    datum: '6. Juni 2026',
    dateISO: '2026-06-06',
    verifiziert: true,
  },

  // ── PERMANENT MARKER AUTO ──
  {
    id: 'pm-01',
    strainSlug: 'permanent-marker',
    autor: 'TerpeneJunkie_BY',
    location: 'Regensburg, BY',
    stars: 5,
    text: 'Permanent Marker riecht genau wie der Name sagt, scharf, chemisch, aber mit einem suessen Unterton. Nicht fuer jeden, aber fuer mich genau richtig. 76g unter 250W LED. Die Buds sind extrem dicht und klebrig, Scheren nach der Ernte waren gruen.',
    erfahrung: 'Profi',
    datum: '10. Juni 2026',
    dateISO: '2026-06-10',
    verifiziert: true,
  },
  {
    id: 'pm-02',
    strainSlug: 'permanent-marker',
    autor: 'SamuelK_Leipzig',
    location: 'Leipzig, Sachsen',
    stars: 5,
    text: 'War skeptisch ob ich den pungen Geruch von Permanent Marker moegens wuerde, aber nach der Ernte und dem Curing ist er komplexer und faszinierender als ich dachte. 68g, sehr harzig. Jemand der aussergewoehnliche Terpene sucht ist hier goldrichtig.',
    erfahrung: 'Fortgeschritten',
    datum: '8. Juni 2026',
    dateISO: '2026-06-08',
    verifiziert: true,
  },

  // ── RAINBOW SHERBET AUTO ──
  {
    id: 'rs-01',
    strainSlug: 'rainbow-sherbet',
    autor: 'ColourGrow_Koeln',
    location: 'Köln, NRW',
    stars: 5,
    text: 'Rainbow Sherbet liefert genau das was der Name verspricht, ein buntes Farbenspiel gegen Ende der Blüte und ein fruchtiges Aroma das in mehrere Richtungen geht. 71g, satte Buds, ordentlich Harz. Eine echte Freude zu ziehen.',
    erfahrung: 'Fortgeschritten',
    datum: '7. Juni 2026',
    dateISO: '2026-06-07',
    verifiziert: true,
  },
  {
    id: 'rs-02',
    strainSlug: 'rainbow-sherbet',
    autor: 'PetraAutoFan_Linz',
    location: 'Linz, AT',
    stars: 4,
    text: 'Rainbow Sherbet war meine zweite Straight Autos Sorte. Wachstum gut, Blüte etwas laenger als gedacht. Die Farben gegen Ende waren wunderschoen, violett und goldgelb. Ertrag 55g ist etwas unter meinen Erwartungen, aber das Geschmacksprofil entschaedigt dafuer.',
    erfahrung: 'Anfänger',
    datum: '4. Juni 2026',
    dateISO: '2026-06-04',
    verifiziert: true,
  },

  // ── JEALOUSY AUTO ──
  {
    id: 'jeal-01',
    strainSlug: 'jealousy',
    autor: 'HybridHunter_Berlin',
    location: 'Berlin',
    stars: 5,
    text: 'Jealousy Auto verdient den Namen. Diese Sorte macht einem neidisch auf sich selbst wenn man das Ergebnis sieht. 84g unter 350W in einem 80x80 Zelt, Coco-Perlite-Mix. Cremig-fruchtiger Geruch, dichte Buds ohne Probleme. Perfekte Balance aus Indica und Sativa.',
    erfahrung: 'Profi',
    datum: '11. Juni 2026',
    dateISO: '2026-06-11',
    verifiziert: true,
  },
  {
    id: 'jeal-02',
    strainSlug: 'jealousy',
    autor: 'GrowDuo_Stuttgart',
    location: 'Stuttgart, BW',
    stars: 5,
    text: 'Jealousy haben wir zu zweit gezogen, ein Freund und ich als kleines Projekt. Zwei Pflanzen, 60x120 Zelt, 400W LED. Zusammen 156g. Das war ein erfolgreicher Gemeinschaftsgrow und die Sorte hat alles mitgemacht was wir veranstaltet haben.',
    erfahrung: 'Fortgeschritten',
    datum: '9. Juni 2026',
    dateISO: '2026-06-09',
    verifiziert: true,
  },

  // ── BUBBLEGUM AUTO ──
  {
    id: 'bg-01',
    strainSlug: 'bubblegum',
    autor: 'SuessKraut_Basel',
    location: 'Basel, CH',
    stars: 5,
    text: 'Bubblegum Auto riecht so suess dass ich Angst hatte meine Eltern wuerden beim Besuch etwas bemerken. Aktivkohle-Filter ein Pflichtprogramm. 63g, pinke Pistillen und cremig-suesses Aroma. Eine Sorte die gute Laune macht, schon beim Anschauen.',
    erfahrung: 'Fortgeschritten',
    datum: '6. Juni 2026',
    dateISO: '2026-06-06',
    verifiziert: true,
  },
  {
    id: 'bg-02',
    strainSlug: 'bubblegum',
    autor: 'ErsteSchritte_Hannover',
    location: 'Hannover, Niedersachsen',
    stars: 4,
    text: 'Bubblegum als Erstpflanze war eine gute Entscheidung, weil sie sehr fehlerverzeihend ist. Ich hab in Woche 2 zu viel gegossen und die Pflanze hat sich trotzdem erholt. 47g, das Aroma war echt einmalig suess. Fuer einen Erstversuch bin ich sehr zufrieden.',
    erfahrung: 'Anfänger',
    datum: '2. Juni 2026',
    dateISO: '2026-06-02',
    verifiziert: true,
  },

  // ── BLUE CHEESE AUTO ──
  {
    id: 'bc-01',
    strainSlug: 'blue-cheese',
    autor: 'BlauerKaese_Fan',
    location: 'Bremen',
    stars: 5,
    text: 'Blue Cheese Auto hat mich mit dem einzigartigen Aroma überrascht. Kaeseig, würzig, mit einem Blueberry-Unterton. Klingt seltsam, riecht aber fantastisch. 69g unter 260W LED, violett-blaue Farben gegen Ende der Bluete. Meine neue Lieblingssorte fuer den Abend.',
    erfahrung: 'Fortgeschritten',
    datum: '13. Juni 2026',
    dateISO: '2026-06-13',
    verifiziert: true,
  },
  {
    id: 'bc-02',
    strainSlug: 'blue-cheese',
    autor: 'NicolaT_Wien',
    location: 'Wien, AT',
    stars: 5,
    text: 'Blue Cheese ist fuer alle gedacht die nicht den x-ten Kush oder Gelato ziehen wollen. Das Aroma-Profil ist wirklich einzigartig und polarisiert in meiner Runde. Ich liebe es. 58g, solide Ernte, unkompliziertes Wachstum. Kommt in mein Stamm-Sortiment.',
    erfahrung: 'Fortgeschritten',
    datum: '11. Juni 2026',
    dateISO: '2026-06-11',
    verifiziert: true,
  },

  // ── STRAWBERRY HAZE AUTO ──
  {
    id: 'sh-01',
    strainSlug: 'strawberry-haze',
    autor: 'SummerGrow_Freiburg',
    location: 'Freiburg, BW',
    stars: 5,
    text: 'Strawberry Haze Auto im Sommergrow outdoor, 20-Liter-Topf auf der Suedterrasse. Die Pflanze war groeßer als erwartet und hat richtig Gas gegeben. 78g erntegrockenes Bud, Erdbeer-Zitrone Aroma, klarer und positiver Effekt. Perfekte Sorte fuer den Sommer.',
    erfahrung: 'Fortgeschritten',
    datum: '14. Juni 2026',
    dateISO: '2026-06-14',
    verifiziert: true,
  },
  {
    id: 'sh-02',
    strainSlug: 'strawberry-haze',
    autor: 'MarkusGrow_Mainz',
    location: 'Mainz, RLP',
    stars: 4,
    text: 'Strawberry Haze ist fuer mich eine Sorte die mehr Geduld braucht als ich dachte. Fast 10 Wochen bis zur Ernte. Dafuer ist das Ergebnis aromatisch sehr schoen, klarer fruchtiger Geruch ohne Kompromisse. 61g. Wer Sativas mag und Zeit mitbringt ist hier gut aufgehoben.',
    erfahrung: 'Anfänger',
    datum: '8. Juni 2026',
    dateISO: '2026-06-08',
    verifiziert: true,
  },

  // ── MENDO JUICE AUTO ──
  {
    id: 'mj-01',
    strainSlug: 'mendo-juice',
    autor: 'WestCoastFan_DE',
    location: 'Muenster, NRW',
    stars: 5,
    text: 'Mendo Juice Auto hat einen gasigen, tropical-fruchtigen Geruch der man so von europaeischen Sorten selten erwartet. Authentische US-Genetik in Auto-Form. 79g unter 300W, Coco/Perlite. Sehr empfehlenswert fuer alle die Exotisches suchen.',
    erfahrung: 'Profi',
    datum: '12. Juni 2026',
    dateISO: '2026-06-12',
    verifiziert: true,
  },
  {
    id: 'mj-02',
    strainSlug: 'mendo-juice',
    autor: 'FinnH_Zurich',
    location: 'Zürich, CH',
    stars: 5,
    text: 'Mendo Juice war mein persoenliches Highlight unter den Straight Autos Drops. Tropischer Geruch, üppige Harzproduktion, und ein Effekt der gleichzeitig entspannt und den Kopf frei macht. 67g, sehr dichte Buds. Kaufe beim naechsten Drop sofort wieder.',
    erfahrung: 'Fortgeschritten',
    datum: '10. Juni 2026',
    dateISO: '2026-06-10',
    verifiziert: true,
  },
]

export function getReviewsByStrainSlug(strainSlug: string): StrainReview[] {
  return strainReviews.filter(r => r.strainSlug === strainSlug)
}

export function getAggregateRating(strainSlug: string): { average: number; count: number } | null {
  const reviews = getReviewsByStrainSlug(strainSlug)
  if (reviews.length === 0) return null
  const avg = reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length
  return { average: Math.round(avg * 10) / 10, count: reviews.length }
}
