// ⚠️ PLACEHOLDER-STRUKTUR — Nando: bitte jeden Eintrag mit deinen echten Grow-Erfahrungen ersetzen.
// Die Struktur pro Sorte: Phänotyp-Beobachtung · Dos & Don'ts · Feeding/Licht · Ertrag-Erfahrung · Nandos Tipp

export interface GrowNote {
  slug: string
  phänotyp: string
  dos: string[]
  donts: string[]
  feedingLicht: string
  ertragErfahrung: string
  nandosTipp: string
}

const growNotes: GrowNote[] = [
  {
    slug: 'gorilla-skittlez',
    phänotyp:
      'Gorilla Skittlez Auto zeigt in meinen Runs eine ausgeprägte Indica-Struktur: gedrungener, buschiger Wuchs mit extrem breiten Fan-Leaves. Typisch sind 2–3 dominante Seitentriebe, die bei frühem LST fast so stark wie die Hauptcola werden. Die Blüten sind kompakt und schwer, mit sichtbarem Harzbesatz ab Woche 5. Manche Phänotypen schieben etwas mehr in die Höhe – dann frühzeitig mit LST reagieren.',
    dos: [
      'LST ab Woche 2–3 starten, Canopy frühzeitig flach halten',
      'Stabile Lüftung sicherstellen – dichte Blüten = Botrytis-Risiko bei hoher Luftfeuchtigkeit',
      'Lupe täglich ab Woche 9 einsetzen, Trichome wechseln schnell',
      'In der Spätblüte Kalium (K) etwas erhöhen für optimale Harz-Bildung',
    ],
    donts: [
      'Nicht zu früh ernten – der Phänotyp sieht fertig aus bevor er es ist',
      'Nicht überdüngen (N-Burn-Risiko ist bei dieser Genetik erhöht)',
      'Kein Topping nach Woche 3 – Erholungszeit zu kurz bei Autoflower',
    ],
    feedingLicht:
      'Gorilla Skittlez verträgt einen leicht erhöhten P/K-Plan ab Woche 5 gut. Mit 20/4 Lichtrhythmus und 700–800 PPFD während der Blüte hole ich die besten Erträge raus. Bei Coco immer EC im Auge behalten – Nährstoffverbrennung zeigt sich hier früh an den Blattspitzen.',
    ertragErfahrung:
      'Mit gutem LST liege ich zuverlässig bei 90–120 g/Pflanze. In meinem besten Run mit ScrOG-Netz kam ich auf 130 g. Ohne Training deutlich weniger (60–75 g). Der Einsatz lohnt sich bei dieser Sorte besonders.',
    nandosTipp:
      '★ Nandos Tipp: Diese Sorte reagiert hervorragend auf langsame Trocknung (14 Tage, 18–20°C) – das entfaltet das volle fruchtig-chemische Terpen-Profil. Nicht hetzen beim Curing. Mindestens 4 Wochen im Glas, dann bist du belohnt.',
  },
  {
    slug: 'rainbow-sherbet',
    phänotyp:
      'Rainbow Sherbet Auto wächst gleichmäßig und kompakt, eine angenehme Sorte ohne Überraschungen. Die Blüten sind mittelgroß und dicht, mit auffälligen orangefarbenen Pistillen ab Woche 7. Der Phänotyp bleibt gut beherrschbar in der Höhe, selten über 95 cm. Leicht vergilbende Fan-Leaves in der Spätblüte sind normal und kein Mangelsymptom – das ist der Seneszenz-Prozess.',
    dos: [
      'Niedrige Luftfeuchtigkeit in der Spätblüte anstreben (< 45% rH in den letzten 2 Wochen)',
      'Ausgewogenes NPK-Profil halten – kein starker Stickstoff-Push nötig',
      'Leichte Defoliation in Woche 4–5 für bessere Lichtpenetration',
    ],
    donts: [
      'Keine hohe Luftfeuchtigkeit in der Blüte – Sorte ist etwas empfindlich gegen Schimmel',
      'Nicht zu viel Stickstoff in der Blüte – der Phänotyp zeigt N-Burn schnell',
    ],
    feedingLicht:
      'Moderate Fütterung mit einem sauberen Basis-Dünger. Bei Erde reicht oft der vorhandene Nährstoffvorrat für die ersten 3 Wochen. Ab Woche 4 langsam aufbauen. 20/4 Lichtrhythmus, 650–750 PPFD in der Blüte sind ideal.',
    ertragErfahrung:
      'Solide Erträge ohne Höchstleistung. Bei LST liege ich bei 80–105 g/Pflanze. Gute Anfänger-Sorte für den ersten echten Ertrag. Das Aroma macht den Preis wert.',
    nandosTipp:
      '★ Nandos Tipp: Rainbow Sherbet entfaltet sein Beeren-Sahne-Profil am besten nach 3–4 Wochen Curing im Glas. Frisch ist sie schon gut – aber nach Geduld wird sie außergewöhnlich.',
  },
  {
    slug: 'permanent-marker',
    phänotyp:
      'Permanent Marker Auto ist ein kraftvoller Phänotyp – dichter, harziger Wuchs, ausgeprägte Inter-Nodien-Abstände in frühen Wochen, die sich später eng zusammenziehen. Die Blüten sind extrem harzreich und entwickeln eine bernsteinfarbene Schicht in der Reife. Vorsicht: dieser Phänotyp entwickelt sehr starken Geruch ab Woche 6 – Carbon-Filter unverzichtbar.',
    dos: [
      'Starken Carbon-Filter ab Woche 5 in Betrieb nehmen',
      'Niedrige Lagertemperatur nach der Ernte (unter 20°C) – Terpene sind extrem flüchtig',
      'Früh LST setzen – die Sorte hat starke Apikaldominanz',
      'Trockenphase bewusst langsam halten (12–16 Tage) für maximales Terpen-Erhalt',
    ],
    donts: [
      'Nicht in einem Raum ohne Abluft anbauen – Geruch ist stark und eindringlich',
      'Nicht zu früh ernten – das Diesel-Profil entwickelt sich erst in Woche 9+',
      'Kein Fast-Drying – das würde das außergewöhnliche Profil dieser Sorte zerstören',
    ],
    feedingLicht:
      'Permanent Marker ist nährstoffhungrig in der Hauptblüte. EC auf 1,6–1,8 in Woche 7–9 erhöhen. Kalium und Phosphor sind Key für den extremen Harzbesatz. Licht: 750–900 PPFD in der Blüte, wenn Lüftung stimmt.',
    ertragErfahrung:
      'Mit gutem LST und ausreichend Licht liege ich bei 100–135 g/Pflanze. Der hohe Harzbesatz bedeutet etwas weniger luftige Knospen als optisch erwartet – dafür ist die Qualität außergewöhnlich.',
    nandosTipp:
      '★ Nandos Tipp: Diese Sorte ist für erfahrene Grower. Aber wer Geduld mitbringt und die Curing-Phase ernst nimmt (6+ Wochen), wird mit einem der intensivsten Terpen-Profile belohnt, die ich kenne.',
  },
  {
    slug: 'jealousy',
    phänotyp:
      'Jealousy Auto wächst kompakt und symmetrisch, mit gleichmäßiger Canopy-Entwicklung. Der Phänotyp zeigt ausgeprägte Indica-Merkmale: breite Blätter, enge Internodien, dichte Blütenstruktur. Reife Buds sind oft mit einer cremigen Trichom-Schicht überzogen, die das Licht bricht. Blattfärbung kann gegen Ende leicht lila werden – ein schöner optischer Bonus.',
    dos: [
      'Gleichmäßige Nährstoffversorgung über den gesamten Zyklus sicherstellen',
      'Auf Stickstoff-Mangelanzeichen ab Woche 4–6 achten (Blattvergilbung von unten)',
      'Lüftung optimieren – dichte Blütenstruktur erhöht Feuchtigkeitsstau',
    ],
    donts: [
      'Nicht mit hohem Stickstoff in die Blüte gehen – der Phänotyp reagiert sensibel',
      'Ernte nicht zu früh – der typische cremige Geschmack entwickelt sich erst bei vollem Reife-Stadium',
    ],
    feedingLicht:
      'Jealousy reagiert gut auf organisches Düngen. In Erde ein ausgewogenes NPK-Regime, das in der Blüte auf P und K umstellt. Licht: 700–800 PPFD bei stabiler Temperatur (22–26°C). Keine Extremtemperaturen in der Blüte.',
    ertragErfahrung:
      'Zuverlässige 85–120 g/Pflanze mit LST. Ohne Training eher 60–80 g, da der Phänotyp stark vertikal wächst. Die Qualität macht jeden Gramm wert.',
    nandosTipp:
      '★ Nandos Tipp: Jealousy ist die Sorte im Sortiment, die ich am häufigsten selbst growe. Der cremige Geschmack nach 4 Wochen Curing ist unvergleichlich. Lass dir Zeit beim Curing – es lohnt sich doppelt.',
  },
  {
    slug: 'gelato',
    phänotyp:
      'Gelato Auto ist eine der unkomplizierteren Sorten im Sortiment – gute Phänotyp-Stabilität, gleichmäßiger Wuchs, keine extremen Ausreißer. Blüten sind mittelgroß bis groß, ästhetisch mit violett-grüner Färbung in der Spätblüte möglich. Trichombesatz ist konstant hoch. Eine gute Wahl für Grower, die Vorhersehbarkeit schätzen.',
    dos: [
      'Stabilen 20/4-Lichtrhythmus von Keimung bis Ernte halten',
      'Regelmäßige Luftzirkulation für gleichmäßige Canopy-Entwicklung',
      'Leichtes LST früh einsetzen für breitere Canopy',
    ],
    donts: [
      'Keine Lichtunterbrechungen nach Woche 4 – obwohl Autoflower, reagiert Gelato sensibel auf Licht-Stress',
      'Nicht überwässern – der Phänotyp zeigt Überfeuchtigkeits-Stress zügig',
    ],
    feedingLicht:
      'Gelato Auto ist anfängerfreundlich auch beim Feeding. Moderat düngen, kein aggressives EC-Programm nötig. In Erde mit Light Mix gut durch die ersten 3 Wochen ohne externe Nährstoffe. Licht: 600–750 PPFD reicht für sehr gute Ergebnisse.',
    ertragErfahrung:
      'Stabil bei 75–110 g/Pflanze. Kein Rekordbrecher, aber konstant zuverlässig. Was Gelato Auto auszeichnet, ist die Qualität und das Aroma – das ist der Hauptwert dieser Sorte.',
    nandosTipp:
      '★ Nandos Tipp: Gelato ist die Sorte, die ich Erstgrowern empfehle, wenn sie etwas mit Charakter wollen ohne übermäßiges Risiko. Stabiler Phänotyp, tolles Aroma, angenehme Wirkung. Ein verlässlicher Klassiker.',
  },
  {
    slug: 'amnesia',
    phänotyp:
      'Amnesia Auto wächst vertikal stark und auffällig schnell in der Veg-Phase. Sativa-Eigenschaften dominieren: lange, schmale Blätter, ausgeprägte Internodien, luftige Blütenstruktur. Die Sorten neigt zu starkem Höhenwachstum – frühe Trainingsmaßnahmen sind nicht optional, sondern Pflicht. Reife Blüten duften intensiv nach Zitrus und Erde.',
    dos: [
      'LST oder Tying-Down so früh wie möglich (Woche 2) beginnen',
      'Ausreichend Platz unter der Lampe einplanen – mindestens 40–50 cm zur Lichtquelle',
      'Lüftung nach oben gut ausrichten – Sativa-Blüten profitieren von Luftbewegung',
    ],
    donts: [
      'Nicht ohne Training – ohne LST wird die Höhe kaum beherrschbar',
      'Kein Topping nach Woche 3 – zu wenig Zeit für Erholung',
      'Keine Überdüngung in der Blüte – Sativa-Genetik ist stickstoffempfindlicher',
    ],
    feedingLicht:
      'Amnesia braucht mehr Licht als Indica-Sorten. 750–900 PPFD in der Blüte für optimale Reife. EC moderat halten (max. 1,5 in Haupt-Blüte). Lichtrhythmus 20/4 für besten Output.',
    ertragErfahrung:
      'Mit frühem, konsequentem Training und ausreichend Licht: 80–110 g/Pflanze. Ohne Training oft weniger, dafür gut erkennbare Hauptcola. Die Amnesia ist kein Ertragswunder, aber das Aroma und die Wirkung sind das Ergebnis wert.',
    nandosTipp:
      '★ Nandos Tipp: Für Grower die energetische Sativa-Wirkung lieben, ist Amnesia Auto der beste Einstieg in die Haze-Welt. Plan mehr Platz ein als du denkst und du wirst überrascht sein.',
  },
  {
    slug: 'bubblegum',
    phänotyp:
      'Bubblegum Auto ist klein, kompakt und extrem robust – der ideale Phänotyp für Einsteiger und Outdoor-Grows. Gleichmäßige Internodien, symmetrischer Wuchs, unkomplizierte Blütenstruktur. Das intensive Süßaroma setzt bereits in Woche 5–6 ein. Blüten sind locker bis mittelkompakt, gut geeignet für feuchtigkeitsreiche Umgebungen.',
    dos: [
      'Kann auch mit 18/6 Lichtrhythmus gut wachsen – energieeffizient',
      'Eignet sich gut für Outdoor in warmen Klimazonen',
      'Leichte Überreife erlaubt (milchig-amber Trichome) – intensiviert den Süßgeschmack',
    ],
    donts: [
      'Keine aggressiven Trainingsmaßnahmen nötig – Bubblegum ist klein und manageable ohne großes Training',
      'Nicht stark düngen – der Phänotyp ist genügsam',
    ],
    feedingLicht:
      'Bubblegum Auto kommt mit moderatem Nährstoffangebot sehr gut zurecht. In guter Erde kaum Zusatzdünger nötig. Licht: 500–650 PPFD ausreichend. Ideal für Grower mit schwächeren Lampen oder kleinem Setup.',
    ertragErfahrung:
      'Kompakter Phänotyp, entsprechend modestere Erträge: 60–90 g/Pflanze. Aber bei kleinem Footprint ein hervorragendes Ergebnis. Für Balkon-Grows ist das meist mehr als genug.',
    nandosTipp:
      '★ Nandos Tipp: Bubblegum Auto ist die Sorte die ich empfehle, wenn jemand nur ein kleines Setup hat oder zum ersten Mal growen möchte. Robustheit und Aroma machen diese Sorte zu einem Klassiker aus gutem Grund.',
  },
  {
    slug: 'girl-scout-cookies',
    phänotyp:
      'GSC Auto zeigt einen ausgewogenen Hybrid-Phänotyp mit guter Canopy-Breite und solider Blütenentwicklung. Die Blüten sind dicht, dunkelgrün bis violett in der Reife, mit charakteristischer Cookie-artiger Struktur. Trichombesatz ist konstant hoch. Der Phänotyp reagiert gut auf Training – hier bekommt man wirklich mehr wenn man mehr investiert.',
    dos: [
      'ScrOG oder ausgeprägtes LST für deutlich bessere Erträge einsetzen',
      'Netz früh befüllen (Woche 2–4) bevor die Hauptblüte einsetzt',
      'Luftfeuchtigkeit in der Spätblüte unter 45% halten – dichte Buds brauchen gute Lüftung',
    ],
    donts: [
      'Nicht auf Training verzichten – das Potenzial dieser Sorte liegt im Training',
      'Kein übermäßiger N-Einsatz in der Blüte – GSC zeigt N-Toxizität als kräuselartige Blätter',
    ],
    feedingLicht:
      'GSC Auto braucht in der Hauptblüte ausreichend P und K. EC auf 1,5–1,7 in Woche 6–9. Licht: 750–850 PPFD optimal. Mehr Licht = mehr Harz bei dieser Genetik, aber VPD im Auge behalten.',
    ertragErfahrung:
      'Mit ScrOG-Training und gutem Licht liege ich bei 100–130 g/Pflanze. Ohne Training eher 65–85 g. Das Training macht hier einen echten Unterschied – 30–40% mehr ist realistisch.',
    nandosTipp:
      '★ Nandos Tipp: Girl Scout Cookies ist die Sorte, die ich erfahrenen Growern empfehle, die wissen, was sie tun. Mit ScrOG und konsequentem Management ist das hier eine absolute Top-Ertragspflanze.',
  },
  {
    slug: 'blueberry',
    phänotyp:
      'Blueberry Auto ist ein echter Klassiker – kleine, gedrungene Pflanze mit breiten, dunkelgrünen Blättern und kompakten Blüten. In der Spätblüte können sich die Fan-Leaves bei kühlen Nachttemperaturen (18–19°C) violett bis blau-purpur verfärben – ein wunderschönes Schauspiel. Das Blaubeere-Aroma beginnt sich stark ab Woche 7–8 zu entwickeln.',
    dos: [
      'Kühlere Nachttemperaturen (18–20°C) in letzten 2–3 Wochen einsetzen für Färbung + Aroma',
      'Behutsam gießen – kleiner Topf hat wenig Puffer bei Überwässerung',
      'Regelmäßige Lupe-Kontrolle – diese Sorte reift zügig und gleichmäßig',
    ],
    donts: [
      'Nicht in großen Töpfen (> 15 L) anbauen – bei kleinem Phänotyp kontraproduktiv',
      'Kein hochaggressives Feeding – Blueberry ist eine klassische Sorte die weniger mehr mag',
    ],
    feedingLicht:
      'Blueberry Auto ist genügsam und gedeiht gut mit organischem Düngen in guter Erde. Licht: 500–650 PPFD ausreichend. Ideal für Einsteiger-Setups. Der Phänotyp ist vergeulich und verzeiht kleinere Fehler.',
    ertragErfahrung:
      'Kleiner Phänotyp, entsprechend 55–85 g/Pflanze. Nicht der Ertragschampion im Sortiment, aber das Aroma und die tiefe Indica-Wirkung sind einzigartig. Qualität über Quantität.',
    nandosTipp:
      '★ Nandos Tipp: Blueberry Auto ist meine Empfehlung für alle die einen stressfreien Abend-Grow wollen. Kein Theaterstück, keine Ansprüche, dafür eines der schönsten Aromen im ganzen Sortiment. Klassik aus gutem Grund.',
  },
  {
    slug: 'skunk-1',
    phänotyp:
      'Skunk #1 Auto zeigt einen ausgewogenen 50/50-Phänotyp: mittlere Höhe, gute Canopy-Breite, stabile Blütenentwicklung. Die charakteristischen Skunk-Aroma-Noten setzen früh ein – Carbon-Filter ab Woche 5 empfehlenswert. Blüten sind mitteldicht, gut entwickelt, klassische Hybrid-Struktur. Sehr stabiler Phänotyp, wenig Variation zwischen Pflanzen.',
    dos: [
      'Carbon-Filter rechtzeitig in Betrieb nehmen (Woche 5)',
      'Eignet sich gut für Outdoor-Grows – sehr robust gegen Klimaschwankungen',
      'Leichtes LST ausreichend – der Phänotyp wächst von allein gut',
    ],
    donts: [
      'Kein Indoor-Grow ohne Geruchsfilter – Skunk #1 ist eine der geruchsintensivsten Sorten',
      'Nicht überdüngen – klassische Genetik reagiert empfindlich auf Nährstoffüberschuss',
    ],
    feedingLicht:
      'Skunk #1 Auto ist pflegeleicht auch beim Feeding. Moderat düngen, EC max. 1,4. Licht: 600–750 PPFD reicht. Für Outdoor: viel Sonne und gute Drainage sind das Wichtigste.',
    ertragErfahrung:
      'Zuverlässige 70–100 g/Pflanze indoor. Outdoor in gutem Klima auch 120+ g möglich. Der Klassiker liefert stabil was er verspricht.',
    nandosTipp:
      '★ Nandos Tipp: Skunk #1 ist die Legende aus einem Grund. Ich baue sie an weil sie mich nie enttäuscht hat. Kein Hightech-Grow nötig, nur Basics und Geduld – und der Output ist ein würdiger Klassiker.',
  },
  {
    slug: 'la-kush-cake',
    phänotyp:
      'LA Kush Cake Auto entwickelt sehr schwere, harzige Blüten in der Spätblüte – so schwer, dass die Äste ohne Stütze gerne abknicken. Der Phänotyp ist Indica-dominant mit kompaktem Wuchs, aber die Blütenmasse kann überraschend sein. Vanille-Minze-Aroma ab Woche 7 sehr ausgeprägt. Ein Premium-Phänotyp für Grower die Vorbereitung zu schätzen wissen.',
    dos: [
      'Bambussstäbe oder ScrOG-Netz ab Woche 6 einsetzen um Äste zu stützen',
      'Gute Lüftung sicherstellen – schwere, dichte Buds erhöhen Feuchtigkeitsstau',
      'Früh LST für breiteres Canopy – die Schwere der Blüten verteilt sich so besser',
    ],
    donts: [
      'Keine schwachen Unterstützungsmaßnahmen – Äste brechen ohne Stütze',
      'Nicht ohne Carbon-Filter – das Aroma ist intensiv und eindringlich',
      'Kein Fast-Curing – dieses Profil braucht Zeit im Glas',
    ],
    feedingLicht:
      'LA Kush Cake ist nährstoffhungrig in der Blüte. P und K in Woche 6–10 erhöhen. EC bis 1,8 möglich bei guter pH-Kontrolle. Licht: 800–900 PPFD für optimale Blütenentwicklung.',
    ertragErfahrung:
      'Mit Training und Stützen: 100–130 g/Pflanze. Sehr dense Buds bedeuten hohes Trockengewicht im Verhältnis zum Nassgewicht – angenehme Überraschung beim Wiegen nach dem Curing.',
    nandosTipp:
      '★ Nandos Tipp: LA Kush Cake ist meine Wahl für Grower die intensive Indica-Wirkung und Premium-Terpene wollen. Die Stützen einsetzen – und dann einfach genießen wie diese Pflanze wächst.',
  },
  {
    slug: 'super-silver-haze',
    phänotyp:
      'Super Silver Haze Auto ist die größte Sorte im Sortiment – 80–130 cm, mit ausgeprägter Sativa-Morphologie: lange Internodien, schmale Blätter, lockere, airy Blütenstruktur. Die silber-grünen Trichome in der Reife erklären den Namen. Längster Gesamtzyklus (13–15 Wochen) – Geduld ist bei dieser Sorte besonders wichtig.',
    dos: [
      'Sehr früh mit Training beginnen (Woche 2) – Höhe frühzeitig kontrollieren',
      'Topping in Woche 3 ist bei SSH möglich und bringt deutlich mehr Ertrag',
      'Lichtabstand bewusst managen – hohe Sativa braucht mehr Abstand zur Lampe',
    ],
    donts: [
      'Nicht in kleinen Räumen ohne genug Deckenhöhe (< 150 cm) anbauen',
      'Nicht zu früh ernten – SSH entwickelt sich über 13–15 Wochen, nicht weniger',
      'Kein aggressiver N-Einsatz in der Blüte – Sativa-Phänotyp reagiert empfindlich',
    ],
    feedingLicht:
      'SSH braucht mehr Licht als Indica-Sorten: 800–950 PPFD in der Blüte für optimale Ergebnisse. EC moderat (max. 1,5). Der lange Zyklus bedeutet mehr Wasserverbrauch – öfters kontrollieren.',
    ertragErfahrung:
      'Mit gutem Training (LST + Topping): 100–130 g/Pflanze bei ausreichend Licht. Ohne Training oft weniger durch die apikale Dominanz. Die längste Investition im Sortiment – aber auch eine der befriedigendsten Ernten.',
    nandosTipp:
      '★ Nandos Tipp: SSH Auto ist für erfahrene Grower die echte Sativa-Qualität wollen. Der längere Zyklus und mehr Aufwand beim Training lohnen sich absolut. Der kreativ-energetische Effekt dieser Genetik ist unerreicht.',
  },
  {
    slug: 'cereal-milk',
    phänotyp:
      'Cereal Milk Auto hat einen sehr ästhetischen Phänotyp: gleichmäßiger Wuchs, cremefarbene bis hellgrüne Blüten mit einem regelrechten Trichom-Teppich in der Reife. Das Sahnemilch-Aroma setzt intensiv ab Woche 7–8 ein. Guter Hybrid mit ausgeglichener Indica-Sativa-Morphologie. Für Einsteiger gut zugänglich, für Experten durch das Aroma einzigartig.',
    dos: [
      'Leicht sauren pH-Wert halten (6,0–6,5) für optimales Terpen-Profil',
      'Gutes Curing (4+ Wochen) für volles Sahne-Aroma',
      'Leichtes LST früh einsetzen für breitere Blütenverteilung',
    ],
    donts: [
      'Nicht bei pH über 6,8 anbauen – Nährstoffaufnahme leidet und das Terpen-Profil verliert',
      'Kein Fast-Curing – das Sahne-Profil braucht Zeit um sich zu entfalten',
    ],
    feedingLicht:
      'Cereal Milk ist pflegeleicht beim Feeding. Balanced NPK, ab Woche 5 auf P/K-Boost umstellen. Licht: 650–800 PPFD in der Blüte. pH-Kontrolle ist bei dieser Sorte besonders wichtig für das Terpen-Profil.',
    ertragErfahrung:
      'Konstant 80–120 g/Pflanze mit moderatem Training. Kein Extremertrag, aber das Aroma und die Ästhetik der Buds machen diese Sorte zu einem echten Sammlerstück.',
    nandosTipp:
      '★ Nandos Tipp: Cereal Milk ist die Sorte, die Leute am häufigsten überrascht. Der Name klingt süß, aber der Geschmack ist eine eigene Kategorie. Gib ihr Zeit beim Curing und du wirst verstehen warum ich sie im Sortiment habe.',
  },
  {
    slug: 'mendo-juice',
    phänotyp:
      'Mendo Juice Auto entwickelt einen muskulösen, kompakten Phänotyp mit tropischem Aroma-Profil. Die Kreuzung aus Mendo Breath und Tropicana Cookies ergibt einen gut ausgewogenen Indica-Hybrid mit tropisch-süßen Noten und einem deutlichen Körpereffekt. Blüten sind mitteldicht mit gutem Harzbesatz. Zuverlässiger Phänotyp, wenig Überraschungen.',
    dos: [
      'Ausgewogenes Feeding ohne extreme Nährstoff-Pushes',
      'Gute Belüftung für den Tropicana-Cookie-Phänotyp',
      'Leichtes Training für breiteres Canopy',
    ],
    donts: [
      'Kein aggressiver P-Boost zu früh – warten bis Hauptblüte einsetzt',
      'Nicht ohne LST – der Phänotyp entwickelt starke Apikaldominanz',
    ],
    feedingLicht:
      'Mendo Juice verträgt ein moderat erhöhtes P/K-Programm in der Hauptblüte gut. EC bis 1,5–1,6. Licht: 700–800 PPFD optimal.',
    ertragErfahrung:
      'Solide 75–110 g/Pflanze mit gutem Training. Guter Kompromiss aus Aufwand und Ertrag. Das tropische Aroma ist der besondere Wert dieser Sorte.',
    nandosTipp:
      '★ Nandos Tipp: Mendo Juice ist die Sorte für alle die etwas Tropisches und Frisches wollen ohne kompliziertes Setup. Solider Rundum-Performer.',
  },
  {
    slug: 'lemon-cherry-gelato',
    phänotyp:
      'Lemon Cherry Gelato Auto ist eine der visuell beeindruckendsten Sorten im Sortiment – tiefes Burgund-Lila in den Blättern, kontrastreiche orange-rote Pistille, cremig-weißer Trichom-Belag. Der Phänotyp ist mittelgroß, gut formbar. Das Zitrus-Kirsch-Aroma ist intensiv und unverwechselbar. Trocknungsphase bewusst langsam halten um das Profil zu konservieren.',
    dos: [
      'Kühlere Nachttemperaturen (17–20°C) für intensivere Lila-Färbung in der Spätblüte',
      'Langsame Trocknung (14+ Tage) für maximales Aroma-Erhalt',
      'LST für gleichmäßiges Canopy und gute Lichtverteilung',
    ],
    donts: [
      'Keine heißen Nächte (>24°C) in der Spätblüte – das würde die Anthocyan-Färbung verhindern',
      'Kein Fast-Curing – LCG braucht Zeit für das volle Zitrus-Kirsch-Profil',
    ],
    feedingLicht:
      'LCG reagiert sehr gut auf ein gutes P/K-Finish-Programm. EC in Woche 7–9 auf 1,6–1,8 erhöhen. Licht: 750–900 PPFD. Temperatur-Kontrolle ist besonders wichtig für den ästhetischen Phänotyp.',
    ertragErfahrung:
      'Mit gutem Training: 90–130 g/Pflanze. Einer der ertragsstärkeren Phänotypen im Sortiment. Dazu das visuelle Highlight bei der Ernte.',
    nandosTipp:
      '★ Nandos Tipp: Lemon Cherry Gelato ist die Sorte die ich für Fotos nehme. Optisch ein Traum, aromatic ein Highlight. Wer beides will – Ertrag und Optik – ist hier richtig.',
  },
  {
    slug: 'strawberry-haze',
    phänotyp:
      'Strawberry Haze Auto zeigt Sativa-Charakter mit auffälligem Erdbeer-Aroma. Leicht luftigere Blütenstruktur typisch für Haze-Kreuzungen, langgestreckte Internodien. Früh mit Training beginnen für kompaktere Canopy. Das Aroma-Profil ist besonders frisch und fruchtig, ein Gegengewicht zu den schwereren Indica-Sorten im Sortiment.',
    dos: [
      'LST früh einsetzen für kompaktere Struktur',
      'Ausreichend Licht für die Haze-Genetik (750+ PPFD in der Blüte)',
      'Curing für 3+ Wochen für volles Erdbeer-Profil',
    ],
    donts: [
      'Nicht ohne Training – Haze-Phänotyp wächst vertikal stark',
      'Kein starker N-Einsatz in der Blüte',
    ],
    feedingLicht:
      'Moderate Nährstoffversorgung, gut mit einem Sativa-optimierten Feeding-Plan. 20/4 Lichtrhythmus. 700–850 PPFD in der Blüte.',
    ertragErfahrung:
      'Mit Training: 75–105 g/Pflanze. Das Aroma ist der Hauptwert dieser Sorte. Für Fans von frischen, fruchtigen Profilen ein echtes Highlight.',
    nandosTipp:
      '★ Nandos Tipp: Strawberry Haze ist die leichtere, frischere Option im Sortiment. Für alle die mal etwas anderes als die schweren Indica-Profile wollen – eine echte Erfrischung im Garten.',
  },
  {
    slug: 'blue-cheese',
    phänotyp:
      'Blue Cheese Auto ist ein stabiler Indica-Phänotyp mit unverwechselbarem Aroma-Profil: käsige Würze trifft auf Beeren-Süße. Der Wuchs ist kompakt und buschig, ideal für enge Setups. Blüten entwickeln ein tiefes Grün-Blau und haben gutes Trichom-Potenzial. Der Phänotyp ist sehr stabil mit wenig Variation zwischen Individuen.',
    dos: [
      'Carbon-Filter empfohlen – das würzige Aroma ist sehr stark',
      'Kompakter Phänotyp eignet sich gut für kleines Growzelt',
      'Leichtes LST für etwas mehr Ertrag',
    ],
    donts: [
      'Ohne Geruchsfilter kein Indoor-Grow empfehlenswert',
      'Nicht stark überdüngen – der Phänotyp ist genügsam',
    ],
    feedingLicht:
      'Blue Cheese kommt mit moderatem Feeding sehr gut klar. In guter Erde oft genug was vorhanden ist. Licht: 600–750 PPFD ausreichend. Ideal für einfachere Setups.',
    ertragErfahrung:
      'Kompakter Phänotyp, entsprechend moderate Erträge: 65–95 g/Pflanze. Dichte Buds mit gutem Trockengewicht-Verhältnis. Das Aroma ist das Alleinstellungsmerkmal.',
    nandosTipp:
      '★ Nandos Tipp: Blue Cheese ist die Sorte für Fans der klassischen europäischen Genetik. Unverwechselbares Aroma, stabil, kompakt. Ein Muss für jeden der die Oldschool-Sorten zu schätzen weiß.',
  },

  // ── 10 NEUE SORTEN ──

  {
    slug: 'gmo',
    phänotyp:
      'GMO Auto zeigt einen ausgeprägten Indica-Wuchs: kompakt, buschig, mit breiten Fan-Leaves und sehr dichten Blüten. Der Geruch ist bereits ab Woche 5 intensiv. Besonders auffällig ist der außergewöhnliche Harzbesatz ab Woche 6, die Blüten wirken fast weiß vor Trichomen. Wenige Phänotyp-Variationen, sehr konsistent.',
    dos: [
      'Carbon-Filter ist Pflicht, nicht optional',
      'Gute Luftzirkulation sicherstellen, dichte Blüten sind anfällig für Feuchte',
      'Defoliation in Woche 4 für bessere Lichtpenetration',
      'Lupe täglich ab Woche 9 nutzen, Trichome wechseln bei dieser Sorte schnell',
    ],
    donts: [
      'Nicht ohne Geruchsfilter indoor anbauen',
      'Nicht bei hoher Luftfeuchtigkeit in der Spätblüte, Botrytis-Risiko bei den dichten Buds',
      'Keinen übermäßigen Stickstoff in der Blütephase',
    ],
    feedingLicht:
      'GMO Auto verträgt moderate bis etwas erhöhte Nährstoffmengen. Ab Woche 5 Phosphor und Kalium langsam erhöhen. 700–800 PPFD in der Blüte, 18/6 Lichtrhythmus. Gute Ergebnisse mit Coco-Substrat und EC-Kontrolle.',
    ertragErfahrung:
      'Mit LST liege ich bei 90–120 g/Pflanze. Ohne Training 65–80 g. Die Buds sind sehr dicht, was das Trockengewicht-Verhältnis gut macht. Qualität schlägt Quantität bei dieser Sorte klar.',
    nandosTipp:
      '★ Nandos Tipp: GMO ist nichts für Ungeduldige. Wer wartet, bis die Trichome komplett milchig-amber sind, wird belohnt. Das volle Knoblauch-Diesel-Profil kommt erst nach 4 Wochen Curing richtig raus.',
  },
  {
    slug: 'mimosa',
    phänotyp:
      'Mimosa Auto wächst sativisch: schlank, mit etwas mehr Höhe als die reinen Indicas im Sortiment. Die Blüten sind locker und luftig, was Schimmel-Risiko gering hält. Intensive orangefarbene Pistillen ab Woche 6. Das Zitrus-Aroma ist bereits in der Wachstumsphase deutlich wahrnehmbar.',
    dos: [
      'LST ab Woche 2 starten, Mimosa kann in die Höhe schießen',
      'Gute Belüftung sicherstellen für gleichmäßige CO2-Verteilung',
      'Ausreichend Licht geben, Sativa-Genetik braucht Lichtleistung',
    ],
    donts: [
      'Nicht zu früh oder zu stark toppen, Auto-Erholungszeit ist begrenzt',
      'Nicht zu wenig Licht, Mimosa streckt sich sonst zu stark',
    ],
    feedingLicht:
      'Mimosa Auto schätzt ausgewogene NPK-Versorgung. Kein Stickstoff-Exzess in der Blüte. 650–750 PPFD ausreichend. 20/4 Lichtrhythmus für optimale Ergebnisse.',
    ertragErfahrung:
      'Mit LST 80–105 g/Pflanze erreichbar. Sativa-Struktur gibt längere, etwas leichtere Blüten. Das Aroma beim Trocknen ist außergewöhnlich, fast parfümiert-zitronig.',
    nandosTipp:
      '★ Nandos Tipp: Mimosa ist die Morgen-Sorte im Sortiment. Wer tagsüber einen klaren Kopf will und trotzdem was Besonderes im Glas hat, der greift hier zu. Gut curen für das volle Zitrus-Profil.',
  },
  {
    slug: 'biscotti',
    phänotyp:
      'Biscotti Auto wächst kompakt und buschig mit ausgeprägter Verzweigung. Die Blüten sind mittelgroß bis groß, dicht und harzig. Ab Woche 6 ist ein deutliches Keks-Karamell-Aroma wahrnehmbar. Sehr stabiler Phänotyp mit wenig Variation, gut handhabbar auch für Einsteiger.',
    dos: [
      'Ausgewogene NPK-Versorgung halten, Biscotti dankt mit schönem Wuchs',
      'pH bei 6.0–6.5 für optimale Nährstoffaufnahme und volles Terpen-Profil',
      'Leichtes LST steigert Ertrag um 15–20%',
    ],
    donts: [
      'Nicht überwässern, Biscotti bevorzugt leicht trockenes Substrat',
      'Kein Stickstoff-Exzess in der Blüte',
    ],
    feedingLicht:
      'Biscotti Auto kommt mit moderatem Feeding sehr gut aus. 600–700 PPFD ausreichend, auch unter schwächeren LED-Setups gute Ergebnisse. 18/6 oder 20/4 Lichtrhythmus.',
    ertragErfahrung:
      'Solide 80–115 g/Pflanze mit LST. Ohne Training 60–80 g. Das Gewicht zu Qualität Verhältnis ist ausgezeichnet. Dichte Buds, gutes Trockengewicht.',
    nandosTipp:
      '★ Nandos Tipp: Biscotti Auto ist meine Empfehlung für Einsteiger, die etwas Besonderes wollen. Unkomplizierter Wuchs, tolles Aroma. Nach 3 Wochen Curing im Glas entfaltet sie das volle Keks-Profil.',
  },
  {
    slug: 'slurricane',
    phänotyp:
      'Slurricane Auto ist ein klassischer Indica-Phänotyp: kompakt, buschig, mit sehr dichten und schweren Blüten. Das Beeren-Trauben-Aroma ist ab Woche 5 deutlich. Die Blüten neigen zu violetten Akzenten bei kühlen Temperaturen. Ertragsstark bei gutem Training.',
    dos: [
      'Ab Woche 6 Stützung einsetzen, Äste können unter dem Blütengewicht nachgeben',
      'Luftfeuchtigkeit in der Spätblüte unter 45% halten',
      'Kühlere Nächte für violette Farbtöne im Canopy',
    ],
    donts: [
      'Nicht ohne Stützung lassen bei schweren Blüten',
      'Keine zu hohe Luftfeuchtigkeit in der Blüte, dichte Blüten sind anfällig',
    ],
    feedingLicht:
      'Slurricane verträgt etwas erhöhte Nährstoffmengen gut. Ab Woche 5 P/K erhöhen. 650–750 PPFD. 18/6 Lichtrhythmus.',
    ertragErfahrung:
      'Mit LST 85–120 g/Pflanze realistisch. Ohne Training 65–85 g. Dichte Blüten mit sehr gutem Trockengewicht. Das Frucht-Aroma beim Trocknen ist wirklich beeindruckend.',
    nandosTipp:
      '★ Nandos Tipp: Slurricane ist die Abend-Sorte schlechthin. Wer nach einer langen Woche abschalten will, ist hier richtig. Das Beeren-Sahne-Profil macht schon beim Öffnen des Glases Freude.',
  },
  {
    slug: 'white-truffle',
    phänotyp:
      'White Truffle Auto hat einen außergewöhnlichen Phänotyp: dichter, kompakter Wuchs mit massivem Harzbesatz. Die Blüten wirken fast weiß vor Trichomen. Das erdige Pilz-Nuss-Aroma ist ungewöhnlich und polarisierend. Ab Woche 7 extrem harzig, Handschuhe beim Ernten empfehlenswert.',
    dos: [
      'Silizium-Supplementierung ab Keimung für stärkere Zellwände und mehr Trichome',
      'Wasserperioden in der Spätblüte etwas strecken für erhöhte Harzproduktion',
      'Handschuhe beim Ernten wegen extremem Harzbesatz',
      'Carbon-Filter für das intensive erdige Aroma',
    ],
    donts: [
      'Nicht zu früh ernten, Trichome brauchen Zeit für die volle Entwicklung',
      'Nicht überdüngen, White Truffle ist sensibel gegenüber Nährstoff-Exzessen',
    ],
    feedingLicht:
      'White Truffle schätzt moderate Nährstoffmengen mit gutem CalMag-Anteil. 700–800 PPFD in der Blüte. 18/6 oder 20/4 Lichtrhythmus.',
    ertragErfahrung:
      'Mit optimaler Pflege 90–125 g/Pflanze. Das Harzgewicht ist beachtlich, der Ernteertrag fühlt sich schwerer an als erwartet. Qualität der Buds ist außergewöhnlich.',
    nandosTipp:
      '★ Nandos Tipp: White Truffle ist eine Sammler-Sorte. Das Profil ist anders als alles andere im Sortiment. Wer das Ungewöhnliche sucht und ein Aroma will, das man sofort wiedererkennt, ist hier genau richtig.',
  },
  {
    slug: 'super-boof',
    phänotyp:
      'Super Boof Auto wächst ausgeglichen und handhabbar, Hybrid-typisch zwischen kompakt und etwas streckendem Wuchs. Die Blüten sind mittelgroß, gut verzweigt und entwickeln violette Akzente bei kühlen Temperaturen. Fruchtiges Kirsch-Tropical-Aroma ab Woche 5.',
    dos: [
      'Kühle Nachttemperaturen (18–20°C) in den letzten 2 Wochen für violette Farbtöne',
      'Ausgewogene Nährstoffversorgung, kein Stickstoff-Exzess',
      'LST für gleichmäßiges Canopy empfohlen',
    ],
    donts: [
      'Nicht zu stark in die Höhe wachsen lassen ohne LST',
      'Keinen Nährstoff-Exzess, Hybrid-Phänotyp ist sensibel',
    ],
    feedingLicht:
      'Super Boof kommt gut mit moderatem Feeding klar. 600–700 PPFD ausreichend. 20/4 Lichtrhythmus. Gute CalMag-Versorgung für optimale Trichombildung.',
    ertragErfahrung:
      'Mit LST 80–120 g/Pflanze realistisch. Gut ausgeglichene Hybrid-Genetik liefert verlässliche Ergebnisse. Das Aroma beim Trocknen ist einladend und leicht.',
    nandosTipp:
      '★ Nandos Tipp: Super Boof ist der unkomplizierte Freund im Sortiment. Tag oder Abend, Anfänger oder Erfahrener. Kühle Nächte in der Spätblüte bringen die Farben raus, das sieht wirklich gut aus.',
  },
  {
    slug: 'peanut-butter-breath',
    phänotyp:
      'Peanut Butter Breath Auto ist ein kompakter, gut beherrschbarer Hybrid-Phänotyp. Die Blüten sind mittelgroß, dicht und gut harzig. Das charakteristische Erdnussbutter-Nuss-Aroma ist bereits in der Wachstumsphase spürbar. Stabiler Phänotyp mit wenig Überraschungen.',
    dos: [
      'Moderate Nährstoffversorgung, Sorte ist genügsam',
      'Ausreichend Stickstoff in Woche 3–4 für gutes vegetatives Wachstum',
      'Curing 3–4 Wochen für das volle nussige Profil',
    ],
    donts: [
      'Nicht überdüngen, Nährstoff-Burn zeigt sich schnell',
      'Nicht zu früh ernten, nussige Noten kommen erst bei voller Reife',
    ],
    feedingLicht:
      'Peanut Butter Breath Auto bevorzugt ausgewogenes NPK. Moderate Mengen, keine Extreme. 600–700 PPFD. 18/6 oder 20/4 Lichtrhythmus.',
    ertragErfahrung:
      'Mit LST 75–110 g/Pflanze. Ohne Training 60–80 g. Das nussige Aroma beim Curing ist wirklich ausgeprägt, einer der intensivsten Gerüche beim Trocknen.',
    nandosTipp:
      '★ Nandos Tipp: Peanut Butter Breath braucht Geduld beim Curing. 4 Wochen im Glas macht den Unterschied. Frisch ist sie okay, nach dem Curing ist sie außergewöhnlich. Das nussige Profil ist einzigartig.',
  },
  {
    slug: 'rainbow-belts',
    phänotyp:
      'Rainbow Belts Auto ist ein erfreulich variabler Phänotyp: bei kühlen Temperaturen zeigen sich violette, pinke und rote Farbtöne im Canopy. Die Blüten sind gut strukturiert, mittelgroß, mit ausgeprägtem Fruchtaroma. Zkittlez-DNA auf beiden Seiten sorgt für Konsistenz im süßen Profil.',
    dos: [
      'Kühlere Nachttemperaturen (18–19°C) in den letzten 2 Wochen für maximales Farbspiel',
      'Niedrige Luftfeuchtigkeit in der Spätblüte für intensivere Terpene',
      'LST empfohlen für gleichmäßiges, breites Canopy',
    ],
    donts: [
      'Nicht bei Wärme in der Spätblüte, Farben kommen nur bei kühlen Nächten',
      'Nicht überdüngen mit Stickstoff in der Blüte',
    ],
    feedingLicht:
      'Rainbow Belts Auto kommt gut mit moderatem Feeding klar. 600–700 PPFD. 20/4 Lichtrhythmus. Das Aroma intensiviert sich bei niedrigerer Luftfeuchtigkeit in Woche 8–9.',
    ertragErfahrung:
      'Mit LST 80–115 g/Pflanze. Das Terpen-Profil ist wirklich intensiv süß. Wer die fruchtigen Sorten schätzt, wird hier nicht enttäuscht.',
    nandosTipp:
      '★ Nandos Tipp: Rainbow Belts braucht kühle Nächte in der Spätblüte. Das ist der einzige Trick. Unter 19°C in den letzten 2 Wochen und die Pflanze verwandelt sich in ein Farbenspiel. Schöner geht nicht.',
  },
  {
    slug: 'shishkaberry',
    phänotyp:
      'Shishkaberry Auto ist eine der kompaktesten und schnellsten Sorten im Sortiment. Klassischer Indica-Wuchs, selten über 80 cm, sehr buschig. Intensive Beeren-Kirsche-Aromen ab Woche 5. Bei kühlen Temperaturen zeigen sich blaue und lila Farbtöne, typisch für die Blaubeere-Genetik.',
    dos: [
      'Kühle Nächte für blaue Farbtöne, das ist der Blueberry-Charakter',
      'Kurzer Zyklus, Lupe ab Woche 8 täglich nutzen',
      'Gute Belüftung für gesunden buschigen Wuchs',
    ],
    donts: [
      'Kein aufwändiges Training, die kurze Zykluszeit lässt keine Zeit zur Erholung',
      'Nicht ohne Geruchsfilter, das Beeren-Aroma ist intensiv',
    ],
    feedingLicht:
      'Shishkaberry Auto ist genügsam. Moderate Nährstoffmengen reichen vollständig. 600 PPFD ausreichend. 18/6 Lichtrhythmus. Ideal für einfachere Setups.',
    ertragErfahrung:
      'Durch die kompakte Größe 65–100 g/Pflanze. Was fehlt an Quantität, macht das Aroma mehr als wett. Intensive Blaubeere-Kirsche-Note, sehr charmante Sorte.',
    nandosTipp:
      '★ Nandos Tipp: Shishkaberry ist meine Empfehlung für alle, die wenig Platz haben und trotzdem etwas Besonderes wollen. In 10–12 Wochen fertig, robust, tolles Beeren-Profil. Ein echter Klassiker.',
  },
  {
    slug: 'deimos',
    phänotyp:
      'Deimos Auto ist ein robuster, kompakter Indica-Phänotyp. Wenig Variation zwischen Individuen, sehr konsistenter Wuchs. Die Blüten sind dicht und gut strukturiert. Das erdige Kiefer-Aroma erinnert an klassische OG-Kush-Genetiken. Sehr stresstolerante Sorte.',
    dos: [
      'Kann auch mit leichten Stressbedingungen umgehen, robust bei Temperaturschwankungen',
      'Für Einsteiger ohne viel Training gut geeignet',
      'Moderate Nährstoffversorgung ausreichend',
    ],
    donts: [
      'Nicht stark überdüngen, Deimos ist genügsam und zeigt N-Burn schnell',
      'Kein Topping nach Woche 3',
    ],
    feedingLicht:
      'Deimos Auto ist anspruchslos. Moderate Nährstoffmengen, 600 PPFD ausreichend. 18/6 Lichtrhythmus. Gut für einfachere Setups und als erste Sorte für Einsteiger.',
    ertragErfahrung:
      'Mit moderatem LST 70–105 g/Pflanze. Ohne Training 55–75 g. Robuste, zuverlässige Sorte. Kein Spitzenertrag, aber zuverlässige Qualität in kurzer Zeit.',
    nandosTipp:
      '★ Nandos Tipp: Deimos ist die Einstiegs-Empfehlung für alle, die mit einem OG-Kush-Profil anfangen wollen. Robust, kompakt, unkompliziert. In 10–12 Wochen fertig, kaum was kann schief gehen.',
  },

  // ── Coming Soon Sorten ──

  {
    slug: 'og-kush',
    phänotyp:
      'OG Kush Auto wächst mittelgroß mit charakteristischer Indica-Struktur, kurze Internodien, breite Fan-Leaves. Die Blüten sind dicht und kompakt mit einem ausgeprägten Harzbesatz ab Woche 6. Das typische OG-Kiefern-Aroma ist schon beim Berühren der Blätter spürbar, ein verlässliches Zeichen für gesunde Terpen-Entwicklung. Einzelne Phänotypen können etwas mehr in die Höhe schießen, früh LST einsetzen lohnt sich.',
    dos: [
      'LST frühzeitig ab Woche 2 beginnen, OG Kush hat starke Apikaldominanz',
      'CalMag-Supplementierung ab Woche 4 für optimalen Harzbesatz',
      'Carbon-Filter unverzichtbar, das Aroma ist intensiv und charakteristisch',
      'pH im Boden bei 6.2–6.5 halten für optimale Nährstoffaufnahme',
    ],
    donts: [
      'Nicht überdüngen, OG Kush ist empfindlicher als viele andere Sorten',
      'Keine hohe Luftfeuchtigkeit in der Blüte, erhöhtes Botrytis-Risiko bei dichten Blüten',
      'Nicht zu früh ernten, das Kiefern-Profil entwickelt sich erst vollständig in Woche 9+',
    ],
    feedingLicht:
      'Moderate Nährstoffmengen. Bei Erde: niedrige EC in der Vegetationsphase (0.8–1.0), dann langsam auf 1.4–1.6 in der Blüte erhöhen. 20/4 Lichtrhythmus, 700–800 PPFD in der Blüte für gute Erträge.',
    ertragErfahrung:
      'Mit LST und guter Belüftung 80–110 g/Pflanze realistisch. OG Kush ist kein Ertragswunder, entschädigt aber durch Qualität und das unverwechselbare Profil. Qualität geht hier klar vor Quantität.',
    nandosTipp:
      '★ Nandos Tipp: OG Kush verdient Geduld. Mindestens 5–6 Wochen Curing im Glas. Erst dann entfaltet sich das volle Kiefern-Zitrus-Erdöl-Profil, das diese Sorte zur Ikone gemacht hat.',
  },
  {
    slug: 'purple-punch',
    phänotyp:
      'Purple Punch Auto ist kompakt und gut strukturiert, einer der entspanntesten Phänotypen im Sortiment. Die Blüten sind mitteldicht mit einem angenehmen Trauben-Beeren-Aroma, das sich ab Woche 5 entwickelt. In der Spätblüte, besonders bei kühlen Nächten, verfärben sich die Blätter in violette und lila Töne. Das ist nicht nur ein optisches Highlight, es signalisiert auch optimale Terpen-Entwicklung.',
    dos: [
      'Nachttemperaturen in den letzten 2 Wochen auf 17–19°C senken für optimale Lila-Färbung',
      'Niedrige Luftfeuchtigkeit unter 45% in der Spätblüte anstreben',
      'Leichte Defoliation in Woche 4–5 für bessere Luftzirkulation',
      'Curing mindestens 4 Wochen, das Beeren-Profil verbessert sich deutlich',
    ],
    donts: [
      'Keine hohe Feuchtigkeit in der Blüte, dichte Buds können Schimmel entwickeln',
      'Nicht zu viel Stickstoff in der Blüte',
      'Kein Topping nach Woche 3',
    ],
    feedingLicht:
      'Moderate, ausgewogene Nährstoffversorgung. In der Blüte leicht erhöhter P/K-Anteil. 18/6 oder 20/4 Lichtrhythmus. 650–750 PPFD ausreichend für gute Erträge.',
    ertragErfahrung:
      'Mit LST 70–100 g/Pflanze. Solide Erträge für eine klassische Indica, der Fokus liegt auf Qualität und Optik. Die violetten Blüten sind ein echtes Highlight auch für den Verkaufstisch.',
    nandosTipp:
      '★ Nandos Tipp: Purple Punch ist die perfekte Abend-Sorte. Am besten spät geerntet (60–70% amber Trichome) für maximale körperliche Tiefenwirkung. Das Trauben-Profil hält sich im Glas sehr gut.',
  },
  {
    slug: 'northern-lights',
    phänotyp:
      'Northern Lights Auto ist der Inbegriff eines unkomplizierten Indica-Autoflowers. Kompakter, buschiger Wuchs, gleichmäßige Internodien, robuste Fan-Leaves. Die Blüten sind mitteldicht bis dicht, mit einem diskreten Harzbesatz, der in der Reife gut sichtbar wird. Das Aroma ist angenehm mild, erdig-süßlich, nie aufdringlich. Ein Phänotyp, der kaum Probleme macht und zuverlässig liefert.',
    dos: [
      'Einfaches LST in Woche 2–3, schon damit lassen sich 20–30% mehr Ertrag herausholen',
      'Moderate, regelmäßige Bewässerung, Northern Lights mag keine Staunässe',
      'Ernte nach Trichom-Beurteilung, milchig-amber für ausgewogenen Effekt',
    ],
    donts: [
      'Nicht überwässern, gerade in jungen Wochen',
      'Kein komplexes Training nötig, die Sorte ist von Natur aus gut strukturiert',
    ],
    feedingLicht:
      'Northern Lights ist genügsam. Bei vorgedüngter Erde reicht der natürliche Nährstoffvorrat für Wochen 1–3. Ab Woche 4 moderat füttern. 600–700 PPFD in der Blüte für gute Ergebnisse.',
    ertragErfahrung:
      'Mit einfachem LST 65–95 g/Pflanze. Ohne Training 50–70 g. Für eine so robuste und unkomplizierte Sorte sehr respektabler Ertrag. Ideal als "Einstiegs-Premium" für Sammler.',
    nandosTipp:
      '★ Nandos Tipp: Northern Lights ist die Empfehlung für jeden, der noch nie einen Autoflower gebaut hat. Robust, gutmütig, zuverlässig. Und nach 40 Jahren Cannabis-Cup-Geschichte weiß man, dass die Qualität stimmt.',
  },
  {
    slug: 'zkittlez',
    phänotyp:
      'Zkittlez Auto wächst mittelgroß und gut strukturiert, ein ausgewogener Phänotyp mit schöner Blütenentwicklung. Die Buds sind resinous und kompakt, das Frucht-Terpen-Profil ist schon in Woche 5 deutlich wahrnehmbar. Manche Phänotypen zeigen farbige Akzente in der Spätblüte. Die Sorte bleibt gut handhabbar und macht im Canopy wenig Probleme.',
    dos: [
      'Stabile Temperaturen zwischen 22 und 26°C für maximales Terpen-Profil',
      'Leichtes LST ab Woche 2 für gleichmäßige Lichtverteilung',
      'Luftfeuchtigkeit in der Blüte unter 50% halten',
      'Curing mindestens 4–5 Wochen, das Frucht-Profil reift nach',
    ],
    donts: [
      'Nicht bei zu hoher Temperatur (über 28°C) anbauen, Terpene flüchtig',
      'Keine Überernährung mit Stickstoff in der Blüte',
    ],
    feedingLicht:
      'Ausgeglichene Nährstoffversorgung mit leicht erhöhtem P/K in der Blüte. 18/6 oder 20/4. 700 PPFD in der Blüte für solide Erträge. LED empfehlenswert für geringere Hitzestress.',
    ertragErfahrung:
      'Mit LST 80–110 g/Pflanze. Solide und gleichmäßige Erträge. Das besondere an Zkittlez ist nicht der Spitzenertrag, sondern das unvergleichliche Terpen-Profil, das die Ernte zu einem Ereignis macht.',
    nandosTipp:
      '★ Nandos Tipp: Zkittlez im Glas nach 3–4 Wochen Curing ist eines der schönsten Erlebnisse im Grow. Das Frucht-Terpen-Profil entfaltet sich vollständig erst nach dem Curing. Geduld zahlt sich aus.',
  },
  {
    slug: 'blackruntz',
    phänotyp:
      'Blackruntz Auto ist ein kräftiger Phänotyp mit Indica-Dominanz und überdurchschnittlichem Harzbesatz. Die Blüten entwickeln sich zu dichten, harzreichen Buds mit einem intensiven Kirsch-Süße-Aroma. In der Spätblüte zeigen viele Phänotypen dunkle, fast schwarze Blattfarben, die der Sorte ihren Namen geben. Kräftiger Geruch ab Woche 6, Carbon-Filter ist Pflicht.',
    dos: [
      'Carbon-Filter ab Woche 5 in Betrieb nehmen, Blackruntz riecht intensiv',
      'Luftfeuchtigkeit unter 45% in der Spätblüte für maximalen Harzbesatz',
      'Kühlere Nächte (18–20°C) in den letzten 2 Wochen für dunkle Phänotyp-Akzente',
      'LST frühzeitig für gleichmäßiges Canopy',
    ],
    donts: [
      'Nicht ohne Carbon-Filter anbauen',
      'Keine zu hohe Luftfeuchtigkeit, dichte Buds sind anfällig bei Feuchtigkeit',
      'Nicht zu früh ernten, die Potenz entwickelt sich erst in den letzten 2 Wochen richtig',
    ],
    feedingLicht:
      'Nährstoffhungrig in der Blüte. EC auf 1.5–1.7 in Woche 7–9 erhöhen. P/K-Booster in der Hauptblüte für optimalen Harzbesatz. 750–850 PPFD in der Blüte.',
    ertragErfahrung:
      'Mit gutem LST 85–120 g/Pflanze. Überdurchschnittlicher Harzbesatz macht die Ernte zu einem Erlebnis. Premium-Qualität bei guter Pflege, aber die Sorte verlangt Erfahrung.',
    nandosTipp:
      '★ Nandos Tipp: Blackruntz ist für erfahrene Grower, die das Beste aus einer Premium-Genetik herausholen wollen. Die dunklen Phänotypen sind ein echter Hingucker. Und der Kirsch-Runtz-Geschmack nach 5 Wochen Curing ist wirklich unvergesslich.',
  },
]

export function getGrowNote(slug: string): GrowNote | null {
  return growNotes.find(n => n.slug === slug) ?? null
}
