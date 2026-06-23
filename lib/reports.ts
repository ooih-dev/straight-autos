export interface Report {
  slug: string
  autor: string
  ort: string
  datum: string
  dateISO: string
  strain: string
  strainSlug: string
  tags: string[]
  setup: {
    zelt: string
    licht: string
    topf: string
    substrat: string
    duenger: string
  }
  ergebnis: {
    ertrag: string
    dauer: string
    hoehe: string
  }
  excerpt: string
  content: string
  photo?: string
}

export const reports: Report[] = [
  {
    slug: 'gorilla-skittlez-marco-k',
    autor: 'Marco K.',
    ort: 'Worms, Rheinland-Pfalz',
    datum: '8. Juni 2026',
    dateISO: '2026-06-08',
    strain: 'Gorilla Skittlez Auto',
    strainSlug: 'gorilla-skittlez',
    tags: ['Autoflower', 'Indoor', 'LED', 'Erde'],
    setup: {
      zelt: '60×60×160 cm',
      licht: 'Mars Hydro TS600 · 100W',
      topf: '11 Liter · Air-Pot',
      substrat: 'Plagron Light Mix',
      duenger: 'Biobizz Root Juice + Bloom',
    },
    ergebnis: {
      ertrag: '62g',
      dauer: '64 Tage',
      hoehe: '58 cm',
    },
    excerpt: 'Als Nando mir den Gorilla Skittlez Auto empfohlen hat, war ich erstmal skeptisch. Bis dahin hatte ich nur photoperiodische Pflanzen gemacht. Das war ein Irrtum, den ich gerne zugebe. 62g unter 100W.',
    content: `Als Nando mir den Gorilla Skittlez Auto empfohlen hat, war ich erstmal skeptisch. Ich hatte bis dahin nur photoperiodische Pflanzen gemacht und dachte, Autos wären irgendwie weniger "ernst zu nehmen". Das war ein Irrtum, den ich gerne zugebe.

**Keimung & Anzucht (Woche 1–2)**

Samen direkt in 11-Liter Air-Pot gesetzt, keine Vorabkeimung. Nach 28 Stunden war das erste Keimblatt draußen. Wachstum in Woche 1 zögerlich, aber ab Woche 2 hat die Pflanze Gas gegeben, deutlich mehr als ich erwartet hatte. Beleuchtung auf 20/4, Temperatur zwischen 22 und 25 Grad, Luftfeuchte um die 65%.

**Vegetative Phase (Woche 3–4)**

Hier kam meine erste Herausforderung: leichte Stickstoffmangel-Symptome an den unteren Blättern, gelbe Ränder, etwas weicher als der Rest. Foto an Nando per Telegram, und er hat mir erklärt, dass das bei Light Mix in Woche 3 öfters vorkommt wenn man zu früh gießt und Staunässe die Nährstoffaufnahme blockiert. Fingertest konsequent angewendet, Problem war in einer Woche erledigt.

**Blütephase (Woche 5–9)**

Die Blüte hat Woche 5 mit ersten Pistillen begonnen. Woche 6 war das echte Feuerwerk: die Buds haben angefangen zu stapeln, der Geruch intensivierte sich von fruchtig zu einer komplexen Mischung aus Candy und Erde. Ich war kaum noch in der Lage, die Lüftung wegzulassen ohne sofort den Geruch zu verteilen.

Woche 8 habe ich zum ersten Mal Trichomen unter der Lupe inspiziert: überwiegend milchig, vereinzelte Bernstein-Trichome. Ich habe noch eine Woche gewartet und dann mit Wasser gespült (Flush).

**Ernte & Fazit**

Tag 64 Schere angesetzt. Ergebnis nach Trocknung: 62 Gramm von einer Pflanze unter 100W. Ich bin echt stolz auf das Resultat. Das Aroma im getrockneten Zustand ist genau das was ich erhofft hatte: Tropenfrüchte mit einem erdigen, fast schon kushy Unterton.

Was ich Nando hoch anrechne: er hat mich nicht mit Informationen überhäuft. Kurze, klare Antworten, immer auf den Punkt. Wenn du mit Autos anfangen willst und dir jemanden wünschst der dir den Rücken freihält, das ist der richtige Ort.

Nächster Grow: Lemon Cherry Gelato. Schon bestellt.`,
  },
  {
    slug: 'gelato-auto-lena',
    autor: 'LenaGrows',
    ort: 'Hamburg',
    datum: '2. Juni 2026',
    dateISO: '2026-06-02',
    strain: 'Gelato Auto',
    strainSlug: 'gelato',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Erstgrower'],
    setup: {
      zelt: '80×80×180 cm',
      licht: 'Spider Farmer SF2000 · 240W',
      topf: '15 Liter · Air-Pot',
      substrat: 'Coco Coir + 30% Perlite',
      duenger: 'House & Garden Cocos A+B',
    },
    ergebnis: {
      ertrag: '78g',
      dauer: '71 Tage',
      hoehe: '72 cm',
    },
    excerpt: 'Ich bin Erstgrowerin. Ich sage das bewusst, weil dieser Bericht vor allem für Leute geschrieben ist, die noch zögern und denken: "Kann ich das überhaupt?" Die Antwort ist ja. 78g als Erstgrowerin.',
    content: `Ich bin Erstgrowerin. Ich sage das bewusst, weil dieser Bericht vor allem für Leute geschrieben ist, die noch zögern und denken: "Kann ich das überhaupt?" Die Antwort ist ja. Und Gelato Auto ist eine Sorte, die dir dieses Vertrauen zurückgibt.

**Warum Straight Autos?**

Ich hatte mir drei Wochen lang verschiedene Shops verglichen. Was mich bei Straight Autos überzeugt hat, war weniger das Sortiment (das ist gut, keine Frage) als die Tatsache, dass Nando auf meine Fragen vor dem Kauf auf Instagram geantwortet hat. Nicht mit einem Template, sondern mit echten Antworten, spezifisch auf mein Setup bezogen.

**Keimung & erste Wochen**

Gelato Auto ist als Erstgrower-Strain bekannt, und das merkt man. Die Keimung verlief in 48 Stunden, beide Samen kamen durch (ich habe zwei Packs genommen, um auf Nummer sicher zu gehen). Wachstum in Woche 1–2 sehr gleichmäßig, das Substrat-Coco hat sich als etwas anspruchsvoller rausgestellt als gedacht. Man muss täglich gießen, auf den Leitwert achten und den pH-Wert konsequent bei 5.8–6.0 halten.

**Die Krise in Woche 3**

In Woche 3 begannen die Blätter sich nach oben zu rollen. Hitzestress oder pH-Problem, ich wusste es nicht. Ich habe Nando auf Telegram ein Foto geschickt mit den Werten (Temp 27°C, EC 1.4, pH 6.2). Er hat innerhalb einer Stunde geantwortet: pH zu hoch für Coco, auf 5.8 runter und Temperatur muss unter 26 Grad. Zwei Tage später war die Pflanze wieder stabil.

Dieser Moment war für mich der Schlüssel. Ich hatte das Gefühl nicht allein zu sein, und das ist bei einem ersten Grow unfassbar wertvoll.

**Blüte & Ernte**

Ab Woche 5 begann die Blüte, und die Gelato Auto ist dann förmlich explodiert. Die Buds stapelten sich wöchentlich, das Terpenprofil ist cremig-süß mit leichten Zitrusnoten. In Woche 9 war der Großteil der Trichome milchig bis bernsteinfarbig. Ich habe am Tag 71 geerntet.

78 Gramm nach dem Trocknen. Als Erstgrower unter 240W. Ich weinte fast.

Das Aroma im Glas ist cremig-vanillig mit einem frischen Unterton, genau das was auf der Strain-Seite beschrieben war. Keine Enttäuschung, keine Überraschung nach unten. Ehrliche Genetik.

Ich werde weitermachen. Nächste Sorte: Lemon Cherry Gelato, weil ich das Terpenprofil sehen will. Danke Nando, danke Straight Autos.`,
  },
  {
    slug: 'lemon-cherry-gelato-ccrlp',
    autor: 'CannaCulture_RLP',
    ort: 'Kaiserslautern',
    datum: '12. Juni 2026',
    dateISO: '2026-06-12',
    strain: 'Lemon Cherry Gelato Auto',
    strainSlug: 'lemon-cherry-gelato',
    tags: ['Autoflower', 'Indoor', 'Coco/Perlite', 'Fortgeschritten'],
    setup: {
      zelt: '120×120×200 cm',
      licht: 'HLG 600 Rspec · 600W',
      topf: '20 Liter · Classic Pot',
      substrat: 'Coco Coir + 25% Perlite',
      duenger: 'Canna Coco A+B, PK 13/14, Boost',
    },
    ergebnis: {
      ertrag: '91g',
      dauer: '68 Tage',
      hoehe: '83 cm',
    },
    excerpt: 'Ich growr seit vier Jahren, hauptsächlich photoperiodisch, und habe Autos immer etwas belächelt. Dann habe ich Lemon Cherry Gelato Auto bei Straight Autos gesehen. 91g, das war eine Korrektur meines Weltbilds.',
    content: `Ich growr seit vier Jahren, hauptsächlich photoperiodisch, und habe Autos immer etwas belächelt. "Zu wenig Kontrolle, zu wenig Ertrag" war mein Vorurteil. Dann habe ich Lemon Cherry Gelato Auto bei Straight Autos gesehen und auf Empfehlung eines Freundes aus der Community bestellt. Das war eine Korrektur meines Weltbilds.

**Setup & Philosophie**

Ich fahre einen fortgeschrittenen Coco-Run: tägliche Bewässerung mit kontrollierten EC-Werten, VPD-Management, und die Lichtsteuerung lasse ich nicht dem Zufall. 600W HLG über einer Pflanze ist viel, ich wollte sehen was die Genetik wirklich liefert wenn man ihr alle Werkzeuge gibt.

**Woche 1–3: Keimung und veg**

Keimung innerhalb von 30 Stunden, erste Finger-Blätter nach 4 Tagen. Das Wachstum in Woche 2 war schneller als ich erwartet hatte, die Lemon Cherry Gelato streckte sich deutlich, was mir bei Coco entgegenkommt. Ich habe Low Stress Training (LST) ab Woche 2 eingesetzt um den Canopy-Aufbau zu begünstigen.

In Woche 3 erste Anzeichen der Geschlechtsreife: Pistillen am Haupttrieb. Schneller als erwartet.

**Woche 4–6: Blüteeinleitung**

Hier wurde es visuell interessant. Die Lemon Cherry Gelato begann ab Woche 5 Farbtöne zu entwickeln, zunächst grün-türkis an den Blattunterseiten, später lila Töne an den Calyx-Rändern. Das habe ich so bei keiner anderen Sorte gesehen, und es kommt ohne irgendwelche Kältestress-Tricks.

Das Terpenprofil war ab Woche 5 schon deutlich: Zitrone zuerst, dann ein cremig-süßes Fundament. Meine Karbonfilter-Lüftung war auf Vollast.

**Woche 7–10: Buds und Reife**

In Woche 7 bis 9 war der Zuwachs täglich sichtbar. Ich habe täglich zwischen 1.0 und 1.4 EC gedüngt, in Woche 8 mit PK 13/14 einen Boost gegeben. Die Trichomproduktion war außergewöhnlich, dichter Reif bis in die kleinsten Äste.

Flush in Woche 9, Ernte Tag 68. Beim Runterschneiden der Pflanze war meine gesamte Wohnung parfümiert, ohne Übertreibung.

**Ergebnis**

91 Gramm nach 10 Tagen Trocknung (Hang-Dry, 15°C, 60% rF). Das Aroma im Glas ist komplex: Zitronenschale, reife Kirschen, ein cremiger Abgang. Der Effekt ist entspannt-euphorisch, angenehme Länge.

Das war mein bisher bester Autoflower-Run, und ich sage das nach 4 Jahren Erfahrung. Wer mir vor einem Jahr gesagt hätte, dass ein Auto mich so überraschen kann, ich hätte gelacht. Straight Autos, ich werde wiederkommen.`,
  },
  // ─── NEW REPORTS ───────────────────────────────────────────────────────────
  {
    slug: 'anfaenger-blueberry-thomas',
    autor: 'Thomas B.',
    ort: 'Leipzig',
    datum: '15. Juni 2026',
    dateISO: '2026-06-15',
    strain: 'Blueberry Auto',
    strainSlug: 'blueberry',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Anfänger'],
    setup: {
      zelt: '50×50×100 cm · Budget-Zelt',
      licht: 'Viparspectra P600 · 100W (eff.)',
      topf: '7 Liter · normaler Kunststofftopf',
      substrat: 'Plagron Grow Mix',
      duenger: 'Ohne Dünger (nur Substrat)',
    },
    ergebnis: {
      ertrag: '48g',
      dauer: '72 Tage',
      hoehe: '42 cm',
    },
    excerpt: 'Ich hatte noch nie eine Pflanze gezogen. Kein Witz, mein einziger Bezugspunkt war ein toter Kaktus. Dass am Ende 48g trockenes Blueberry Auto auf dem Tisch lagen, fühlt sich noch immer unwirklich an.',
    content: `Ich hatte noch nie eine Pflanze gezogen. Kein Witz, mein einziger Bezugspunkt war ein toter Kaktus. Dass am Ende 48g trockenes Blueberry Auto auf dem Tisch lagen, fühlt sich noch immer unwirklich an.

**Warum Blueberry Auto?**

Ich hatte Nando auf Instagram angeschrieben und ihm einfach gesagt: "Ich bin absoluter Anfänger, kleines Setup, kein Budget für Extras, was empfiehlst du?" Ohne Umschweife kam die Antwort: Blueberry Auto. Robust, verzeiht Fehler, braucht kaum Dünger, und das Aroma ist legendary. Ich habe bestellt.

**Der Fehler in Woche 2 und warum er nicht katastrophal war**

In Woche 2 habe ich zu viel gegossen. Zu viel Wasser, zu oft. Die unteren Blätter wurden gelb und ich war sicher, die Pflanze stirbt. Screenshot an Nando, er hat mir in drei Sätzen erklärt was passiert und wie ich es behebe: Substrat trockner lassen, Fingertest vor jedem Gießen, keine Panik. Innerhalb von vier Tagen sah die Pflanze wieder gesund aus.

Genau das meint Straight Autos mit Grow-Begleitung. Nicht ein PDF, das man nie liest, sondern ein Mensch, der antwortet.

**Vegetative Phase & Staunen**

Ab Woche 3 wuchs die Blueberry zuverlässig durch, und ich merkte: Autoflower macht wirklich keine Pause. Keine Lichtzyklus-Änderung, kein Stress. Einfach wachsen lassen. In Woche 4 sah ich die ersten weißen Pistillen am Haupttrieb, ich dachte erst, ich hätte etwas falsch gemacht, aber das ist bei Autos normal: sie blühen von alleine.

**Blüte, Geruch & Geduld**

Woche 5 bis 9 war ein langsames Wunder. Die Blueberry Auto entwickelt einen intensiven Blaubeer-Fruchtgeruch, gemischt mit erdigen Holztönen, das ist wirklich dieser klassische Blueberry-Strain-Duft, den man online beschrieben sieht, und er ist echt. Ich hatte einen einfachen Kohlefilter, ohne den wäre ich aufgeflogen.

In Woche 10 habe ich mit einer günstigen Trichom-Lupe nachgeschaut: milchig-weiß, ein paar Bernstein-Trichome. Ich habe noch zwei Tage gewartet und dann geerntet. Tag 72.

**Das Ergebnis**

48 Gramm nach einer Woche Trocknung. In einem 50×50 Zelt unter 100W. Als totaler Anfänger, ohne Dünger außer dem was im Substrat war. Ich weiß, dass das nicht viel ist, aber für mich ist es alles. Ich habe etwas von Null aufgebaut und geerntet.

Das Aroma im Glas ist intensiv fruchtig, tiefblau wenn das Sinn ergibt. Der Effekt ist entspannend, körperbetont. Abend-Strain ohne Frage.

Tipp für andere Anfänger: Weniger ist mehr. Nicht zu viel gießen, nicht zu früh düngen, und Nando fragen wenn du nicht weiterkommst. Er antwortet wirklich.`,
  },
  {
    slug: 'indoor-profi-ssh-philipp',
    autor: 'PhilippDLX',
    ort: 'München',
    datum: '17. Juni 2026',
    dateISO: '2026-06-17',
    strain: 'Super Silver Haze Auto',
    strainSlug: 'super-silver-haze',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Profi-Setup'],
    setup: {
      zelt: '100×100×220 cm',
      licht: 'HLG 320 XW · 320W',
      topf: '15 Liter · Fabric Pot',
      substrat: 'Coco Coir 70% + Perlite 30%',
      duenger: 'Advanced Nutrients Connoisseur Coco',
    },
    ergebnis: {
      ertrag: '134g',
      dauer: '77 Tage',
      hoehe: '94 cm',
    },
    excerpt: 'Ich growr seit sechs Jahren, ausschließlich photoperiodisch. Autos waren für mich lange "Hobbyisten-Kram". Dann hat mich die Super Silver Haze Auto überzeugt, das Gegenteil zu beweisen. 134g in 77 Tagen.',
    content: `Ich growr seit sechs Jahren, ausschließlich photoperiodisch, hauptsächlich Sativa-dominante Strains. Autos waren für mich lange "Hobbyisten-Kram", zu wenig Kontrolle über den Zyklus, zu kompromissbehaftetes Terpenprofil. Dann hat mich ein Freund auf die Super Silver Haze Auto bei Straight Autos aufmerksam gemacht, und ich dachte: Ich beweise das Gegenteil.

**Warum SSH Auto?**

Super Silver Haze ist eine meiner Lieblings-Sativas. Den klassischen SSH-Charakter in einem Autoflower zu bekommen, das erschien mir unmöglich. Nando hat mir auf Nachfrage erklärt, welche Genetiken hinter der Version stecken und dass das Terpenprofil dem Original deutlich näher kommt als bei den meisten SSH-Autos auf dem Markt. Das reichte, um mich zu überzeugen.

**Setup & Herangehensweise**

Ich habe mein normales Coco-Setup ohne Anpassungen genutzt. Advanced Nutrients Connoisseur Coco ist ein aggressiverer Dünger, ich habe den EC-Wert bewusst niedriger gehalten als bei meinen Photos, da Autos empfindlicher sind. Start mit 0.4 EC, schrittweise auf 1.3 EC in der Hauptblüte.

Licht: 320W auf 18/6, PPFD ca. 800–900 µmol/m²/s in der veg-Phase, auf 1000+ in der Blüte hochgedreht.

**Vegetative Phase, eine angenehme Überraschung**

Die SSH Auto wächst schneller als ich erwartet hatte. In Woche 2 war sie schon deutlich über 20cm. Ich habe frühzeitig leichtes LST gemacht, Haupttrieb nach außen geleitet, um ein breiteres Canopy zu entwickeln. Das funktionierte deutlich besser als bei Indica-dominanten Autos, die ohnehin kompakter bleiben.

In Woche 4 erste Pistillen, gleichzeitig noch starkes vegetatives Wachstum. Dieser Stretch-Moment ist bei SSH-Genetiken der kritische Punkt. Ich habe das Licht früh auf maximale PPFD hochgedreht.

**Blüte & Terpenprofil**

Ab Woche 5 war die SSH Auto in ihrer vollen Blüte, und hier wurde es interessant: das Terpenprofil entwickelte sich genau so wie ich es vom Original kenne. Erdige Zitrusnoten, ein leichter Kiefer-Unterton, und darunter die typische hazeige Süße. Das hatte ich bei keiner anderen Autoflower in dieser Form erlebt.

Die Buds sind nicht so kompakt wie bei Indicas. SSH baut silbrige, längliche Colas. Deswegen unterschätzt man das Gewicht beim Anblick.

**Ernte & Ergebnis**

Tag 77, Schere angesetzt. Nach 8 Tagen Hang-Dry: 134 Gramm. Von einer Pflanze. In einem 100×100 Zelt.

Das übersteigt einige meiner Photo-Ergebnisse. Die Qualität ist top, dicht, aromatisch, kein Anzeichen von Airy-Buds. Der Effekt ist genau das SSH-Signature: cerebraler, kreativer Uplift, lange anhaltend.

Ich werde mein Urteil zu Autoflowern überdenken müssen. Wenn die Genetik stimmt und man das Setup ernst nimmt, ist das Ergebnis beeindruckend. Straight Autos hat geliefert, und ich komme für die nächste Drop zurück.`,
  },
  {
    slug: 'outdoor-gsc-naturgrower',
    autor: 'NaturalRoots_K',
    ort: 'Freiburg im Breisgau',
    datum: '18. Juni 2026',
    dateISO: '2026-06-18',
    strain: 'Girl Scout Cookies Auto',
    strainSlug: 'girl-scout-cookies',
    tags: ['Autoflower', 'Outdoor', 'Balkon', 'Guerilla'],
    setup: {
      zelt: 'Keines (Outdoor, Süd-Balkon, 4. Stock)',
      licht: 'Natürliches Sonnenlicht · 10–14h/Tag',
      topf: '20 Liter · Terracotta-Topf',
      substrat: 'BioBizz Light Mix + 20% Komposterde',
      duenger: 'BioBizz BioGrow + Alga Bloom',
    },
    ergebnis: {
      ertrag: '55g',
      dauer: '82 Tage',
      hoehe: '78 cm',
    },
    excerpt: 'Ich wollte keine künstliche Beleuchtung, kein teures Zelt, keine Stromrechnung. Nur Sonne, Erde und eine gute Genetik. Der Balkon in Freiburg war mein Grow-Room, und die Girl Scout Cookies Auto hat geliefert.',
    content: `Ich wollte keine künstliche Beleuchtung, kein teures Zelt, keine Stromrechnung. Nur Sonne, Erde und eine gute Genetik. Der Balkon in Freiburg war mein Grow-Room, und die Girl Scout Cookies Auto hat dabei geliefert, wenn auch mit einigen Lernmomenten.

**Warum Outdoor, warum GSC Auto?**

Ich growr seit zwei Jahren, aber immer Indoor mit teuren Setups. Dieses Jahr wollte ich etwas anderes. Freiburg hat einen der sonnigsten Sommer in Deutschland, da wäre es eine Verschwendung, diese Energie nicht zu nutzen. Nando habe ich gefragt welche Sorte für Outdoor/Balkon geeignet ist. Seine Empfehlung: Girl Scout Cookies Auto. Kompakter Wuchs, gut temperatur-tolerant, Indica-Backbone der ihr etwas Robustheit gibt.

**Keimung & Start**

Samen im Haus keimen lassen (feuchtes Taschentuch, 36h) und direkt in den 20-Liter-Terracotta-Topf gepflanzt. Der Balkon war voll nach Süden ausgerichtet, die Pflanze stand von 9–19 Uhr in direkter Sonne. In Woche 1–2 sehr gleichmäßiges Wachstum, deutlich ruhiger als Indoor mit konstantem Kunstlicht.

**Das Wetterrisiko**

Mitte Mai gab es in Freiburg eine Kältewelle, drei Nächte unter 10 Grad. Ich habe die Pflanze in diesen Nächten ins Zimmer geholt (sie passte gerade noch durch die Balkontür). Das hat genervt, aber die GSC Auto hat es ohne sichtbaren Stress überlebt. Kältestress in Maßen kann sogar Farben fördern, meine Pflanze hat ab Woche 7 leichte lila Töne an den Blättern entwickelt.

**Die Schimmelgefahr am Ende**

Das größte Outdoor-Problem: Schimmel. In Woche 10 gab es Regentage und hohe Luftfeuchtigkeit. Ich habe täglich die Buds kontrolliert und zweimal kleine Botrytis-Nester entfernt. Das ist unangenehm, aber normal bei Outdoor-Grows. Wer outdoor baut, muss das im Blick behalten und früher ernten als man denkt. Ich habe Tag 82 geerntet, obwohl ich gerne noch eine Woche gewartet hätte.

**Ernte & Ergebnis**

55 Gramm nach dem Trocknen. Das ist natürlich weniger als Indoor möglich gewesen wäre, aber der Aufwand war ein Bruchteil. Keine Stromrechnung, kein Zelt-Aufbau, keine Lüftungsanlage. Ein Topf, ein Balkon, Sonne.

Das Aroma ist klassisches GSC: erdig-süß, mit Unterton von gebackenen Keksen und frischer Erde. Der Effekt körperbetont-entspannend, aber mit einem cerebral angenehmen Lift am Anfang.

Fazit: Für Outdoor-Grower in sonnenreichen Lagen Deutschlands ist Autoflower ideal. Man umgeht die Problem-Photoperiode, die Pflanze blüht durch, und wenn man früh genug erntet bevor der Herbst kommt, ist das Ergebnis solide. Straight Autos und Nando haben mich gut beraten. Nächstes Jahr: zwei Pflanzen auf dem Balkon.`,
  },
  {
    slug: 'cereal-milk-limited-drop-max',
    autor: 'MaxDropHunter',
    ort: 'Berlin',
    datum: '19. Juni 2026',
    dateISO: '2026-06-19',
    strain: 'Cereal Milk Auto',
    strainSlug: 'cereal-milk',
    tags: ['Autoflower', 'Indoor', 'Limited Drop', 'Coco'],
    setup: {
      zelt: '80×80×200 cm',
      licht: 'Mars Hydro FC-E3000 · 300W',
      topf: '12 Liter · Fabric Pot',
      substrat: 'Coco Coir + Perlite 1:1',
      duenger: 'Canna Coco A+B + Canna Boost',
    },
    ergebnis: {
      ertrag: '101g',
      dauer: '74 Tage',
      hoehe: '68 cm',
    },
    excerpt: 'Ich jage Limited Drops. Seit ich den ersten Drop von Straight Autos mitgemacht habe, ist das Ritual klar: Nachricht, Check-out, warten. Cereal Milk Auto war mein neuester Fang, und der Beste bisher. 101g.',
    content: `Ich jage Limited Drops. Das ist meine Nische. Seit ich den ersten Drop von Straight Autos mitgemacht habe, ist das Ritual fest: Telegram-Nachricht von Nando, kurzes Check-out-Fenster, warten. Cereal Milk Auto war mein neuester Fang, und bisher der Beste, den ich angebaut habe.

**Warum Limited Drops bei Straight Autos?**

Ich habe gelernt: Genetics mit Limitierung bedeutet nicht immer Qualität. Viele Brands spielen mit der Scarcity-Karte bei mittelmäßiger Ware. Bei Nando ist das anders. Ich habe jetzt drei Drops mitgemacht, und jede Sorte hat das gehalten was die Beschreibung versprochen hat. Vertrauen aufgebaut über Ergebnisse.

Cereal Milk, die phenotypische Eigenschaft cremig-milchige Trichome mit einem süßlichen Nachgeschmack der tatsächlich an Milch nach dem Corn-Flakes-Frühstück erinnert, hatte ich immer mal ausprobieren wollen. Als der Drop kam, war ich schnell.

**Setup & Dünger-Strategie**

Mein Standard: Coco 1:1 mit Perlite, Canna Coco A+B, tägliche Bewässerung. Für die Cereal Milk habe ich bewusst etwas weniger EC gefahren als gewohnt, 0.6 Start, Maximum 1.2 in der Hauptblüte. Cereal Milk ist für seinen reichen Trichombesatz bekannt, und ich wollte diesen nicht mit Dünger-Stress gefährden.

Canna Boost in der Blüte (Woche 5–8) für zusätzlichen Bud-Aufbau.

**Der besondere Phenotyp**

In Woche 6 begann ich zu verstehen, warum diese Sorte so besonders ist. Die Trichomproduktion ist phänomenal, eine opake weiße Schicht die sich über jeden Ast legt. Unter der Lupe schaut das aus als wäre die Pflanze mit Puderzucker bestäubt. Das habe ich in diesem Ausmaß bei keiner anderen Autoflower gesehen.

Der Geruch in Woche 7: süß-cremig, mit einer Vanille-Note, und darunter ein leicht ätherischer Unterton. Mein Karbonfilter hatte zu tun.

**Ernte & Qualität**

Tag 74, sehr kompakte aber schwere Buds. Nach Trocknung: 101 Gramm. Für eine einzelne Autoflower unter 300W ist das solide, aber das Besondere an Cereal Milk ist nicht das Gewicht, sondern die Qualität.

Das Terpenprofil ist genau das was ich erhofft hatte: wenn man den Deckel der Glasdose öffnet, riecht es tatsächlich cremig-süß, leicht nussig. Der Effekt ist körperbetont entspannend, mental klar, ideal für den Abend.

Mein Drop-Hunting Fazit: Straight Autos Limited Drops sind das Gegenteil von Marketing-Gimmicks. Nando selektiert sorgfältig, und man merkt das in jedem Phänotyp. Wer den nächsten Drop verpasst, ärgert sich. Telegram-Benachrichtigungen an, ich warte auf den nächsten.`,
  },
  // ─── BATCH 2 – 15 WEITERE BERICHTE ───────────────────────────────────────
  {
    slug: 'amnesia-auto-stefan-dortmund',
    autor: 'Stefan M.',
    ort: 'Dortmund',
    datum: '3. Mai 2026',
    dateISO: '2026-05-03',
    strain: 'Amnesia Auto',
    strainSlug: 'amnesia',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Anfänger'],
    setup: {
      zelt: '40×40×120 cm · Mini-Zelt',
      licht: 'Viparspectra XS1000 · 100W',
      topf: '7 Liter · Normaltopf',
      substrat: 'Plagron Light Mix',
      duenger: 'Ohne – nur Substrat-Nährstoffe',
    },
    ergebnis: {
      ertrag: '31g',
      dauer: '69 Tage',
      hoehe: '36 cm',
    },
    excerpt: 'Ich hab das Zelt im Keller aufgestellt, 40×40, mehr Platz war nicht. 31g ist nicht die Welt, aber für mich als absoluten Anfänger mit Minisetup war das ein riesiger Moment. Und die Unterstützung von Nando war Gold wert.',
    content: `Ich hab das Zelt im Keller aufgestellt, 40×40 cm, mehr Platz war nicht. Eine Pflanze, 100W, kein Erfahrungswissen außer dem was ich mir auf YouTube zusammengesucht hatte. 31g ist sicher keine Rekordernte, aber für mich als absoluten Anfänger mit einem Minisetup war das ein riesiger Moment.

**Warum Amnesia Auto?**

Ich wollte einen klassischen Strain, etwas das ich kenne vom Geruch her. Nando habe ich auf Telegram gefragt: "Kleines Zelt, 40×40, Anfänger, was bau ich an?" Seine Antwort kam schnell: Amnesia Auto. Die bleibt kompakt, verzeiht Fehler beim Düngen, und das Terpenprofil ist das was ich gesucht habe.

**Keimung & erste Wochen**

Samen ins feuchte Taschentuch, nach 30 Stunden war der Keimling da. Direkt in den 7-Liter-Topf mit Plagron Light Mix. Wachstum in Woche 1 zögerlich, dann ab Woche 2 merklich schneller. Das Zelt hat kaum Platz für mehr als die Pflanze selbst, Airflow war mein größtes Problem, kleiner USB-Ventilator musste reichen.

**Das Problem in Woche 4**

Die Blätter hatten leichte Flecken, ich dachte erst an Schimmel. Foto an Nando, er hat mir erklärt: Calciumangel durch zu hartes Wasser. Empfehlung: pH ein bisschen runter, einmal mit leichtem CalMag düngen. Er hat mir sogar gesagt was ich aus der Drogerie bekomme. Hat funktioniert.

**Ernte & Ergebnis**

Tag 69, Ernte. 31 Gramm nach Trocknung. Wenig? Ja, objektiv schon. Aber im Kontext: 40×40 Zelt, 100W, absoluter Anfänger, kein Dünger. Dass da überhaupt was rausgekommen ist, und dass es gut riecht und entspannend wirkt, das ist alles was ich erhofft hatte. Das nächste Mal baue ich ein 60×60 Zelt. Dann werden die Zahlen besser. Straight Autos kommt mit.`,
  },
  {
    slug: 'blueberry-outdoor-monika-graz',
    autor: 'Monika_Gärtnerin',
    ort: 'Graz, Österreich',
    datum: '11. Mai 2026',
    dateISO: '2026-05-11',
    strain: 'Blueberry Auto',
    strainSlug: 'blueberry',
    tags: ['Autoflower', 'Outdoor', 'Balkon', 'Österreich'],
    setup: {
      zelt: 'Keines (Süd-Balkon, Graz)',
      licht: 'Natürliches Sonnenlicht',
      topf: '12 Liter · Terracotta',
      substrat: 'BioBizz Light Mix',
      duenger: 'Keine Zusätze',
    },
    ergebnis: {
      ertrag: '28g',
      dauer: '78 Tage',
      hoehe: '48 cm',
    },
    excerpt: 'Als Hobbygärtnerin hab ich gedacht, ich probier das einfach mal auf dem Balkon. 28g am Ende – das klingt nach wenig, aber der Blueberry-Geruch war atemberaubend. Nando hat mir erklärt warum die Pflanze zwischendurch stagniert hat.',
    content: `Als Hobbygärtnerin hab ich gedacht, ich probier das einfach mal auf dem Balkon. Ich züchte sonst Tomaten und Kräuter, bin das Konzept "Pflanze pflegen" also nicht ganz fremd. Aber Cannabis war neu für mich, und Autoflower noch neuer.

**Start und Erwartungen**

Nando auf Telegram kontaktiert, ihm mein Balkon-Setup beschrieben: Süd-Ausrichtung, Graz, volle Sonne von 9 bis 18 Uhr im Sommer. Er meinte, das klingt gut für Outdoor-Autos, und Blueberry Auto wäre für Anfänger mit Outdoor-Grow ideal: robust, nicht zu empfindlich bei Temperaturschwankungen.

**Wachstum & Stagnation**

Die ersten drei Wochen lief alles gut. Dann, in Woche 4, schien die Pflanze zu stagnieren. Kein Wachstum mehr sichtbar. Foto an Nando. Er erklärte: Das ist normal bei Outdoor-Grows wenn die Tageslänge noch nicht optimal ist für die Blüteeinleitung, die Pflanze akkumuliert intern Energie. In Woche 5 brach dann die Blüte los und das Wachstum war wieder sichtbar.

**Der Blueberry-Geruch**

Ab Woche 6 roch mein Balkon nach Beeren. Meine Nachbarin kam raus und fragte ob ich Erdbeeren anbaue. Der Blueberry-Geruch ist wirklich echt – cremig, fruchtig, mit einem leichten Holzunterton.

**Ergebnis**

28 Gramm nach Trocknung. Das ist nicht viel, ich weiß. Für eine Terracotta-Topf Balkon-Pflanze ohne Dünger unter natürlichem Sonnenlicht ist das aber absolut in Ordnung. Ich habe kein Geld für ein Indoor-Setup ausgegeben, keine Stromrechnung, keine Ventilatoren. Ein Topf, Erde, Sonne.

Nando war durch den ganzen Prozess erreichbar und hat mir erklärt was passiert, ohne mich zu überfordern. Ich werde es nächsten Sommer wieder probieren, diesmal mit zwei Töpfen und etwas Dünger.`,
  },
  {
    slug: 'rainbow-sherbet-felix-stuttgart',
    autor: 'Felix W.',
    ort: 'Stuttgart',
    datum: '22. Mai 2026',
    dateISO: '2026-05-22',
    strain: 'Rainbow Sherbet Auto',
    strainSlug: 'rainbow-sherbet',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Semi-erfahren'],
    setup: {
      zelt: '80×80×180 cm',
      licht: 'Mars Hydro FC-E3000 · 300W',
      topf: '12 Liter · Fabric Pot',
      substrat: 'Coco Coir + 30% Perlite',
      duenger: 'Canna Coco A+B + Rhizotonic',
    },
    ergebnis: {
      ertrag: '57g',
      dauer: '73 Tage',
      hoehe: '64 cm',
    },
    excerpt: 'Rainbow Sherbet Auto hat mich mit dem Terpenprofil überrascht. Das erinnert wirklich an Fruchtbonbons, komplex und tief. 57g unter 300W, solide. Den StraightCheck haben wir in Woche 5 gemacht, hat mir Sicherheit gegeben.',
    content: `Ich growr seit zwei Jahren, hauptsächlich Indica-lastige Sorten. Rainbow Sherbet Auto war mein erster Versuch mit einer fruchtigen Hybride als Autoflower, und ich war neugierig ob das Terpenprofil hält was die Beschreibung verspricht.

**Setup & Vorbereitung**

Mein Standard-Coco-Run: 80×80 Zelt, Mars Hydro FC-E3000, tägliche Bewässerung. Für Autos passe ich die EC-Werte nach unten an, 0.5 Start, Maximum 1.2 in der Spätblüte. Rhizotonic von Canna in der Keimphase für bessere Wurzelentwicklung.

**Keimung & veg**

Keimung in 36 Stunden. Das Wachstum in Woche 1–3 war gleichmäßig und kompakt, die Rainbow Sherbet bleibt niedriger als ich erwartet hatte. In Woche 4 habe ich den StraightCheck gemacht, Fotos an Nando, und er hat bestätigt dass Entwicklung und Farbe super aussehen. Kleiner Tipp: Das Licht auf 18/6 lassen und nicht auf 20/4 hochgehen, die Pflanze ist zufrieden mit dem Rhythmus.

**Das Terpenprofil in der Blüte**

Ab Woche 5 wurde es olfaktorisch interessant. Der Geruch beginnt mit einer süßen Fruchtigkeit, dann kommen cremige Noten dazu, fast wie Vanilleeis mit Fruchttopping. Das ist kein generisches "Strain riecht süß": Rainbow Sherbet riecht wirklich distinkt. Mein Karbonfilter lief auf Vollleistung.

Die Buds sind mittelkompakt, gut beharzt, die Trichomproduktion war gleichmäßig und dicht.

**Ernte**

Tag 73. Nach Trocknung 57 Gramm. Solide für eine Autoflower unter 300W in einem 80er Zelt. Der Effekt ist hybrid: körperliche Entspannung mit einem angehobenen, kreativen Geisteszustand. Genau was ich erhofft hatte.

Das Terpenprofil im Glas hält exakt das, was die Blüte versprochen hatte. Straight Autos Genetik ist ehrlich. Ich werde Rainbow Sherbet nochmal anbauen, diesmal mit LST von Anfang an.`,
  },
  {
    slug: 'mendo-juice-tobias-hannover',
    autor: 'Tobias_GrowTV',
    ort: 'Hannover',
    datum: '27. Mai 2026',
    dateISO: '2026-05-27',
    strain: 'Mendo Juice Auto',
    strainSlug: 'mendo-juice',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Erfahren'],
    setup: {
      zelt: '120×120×220 cm',
      licht: 'HLG 600 Rspec · 600W',
      topf: '20 Liter · Air-Pot',
      substrat: 'Coco Coir + 25% Perlite',
      duenger: 'Plagron Coco Grow + Terra Bloom + Sugar Royal',
    },
    ergebnis: {
      ertrag: '112g',
      dauer: '76 Tage',
      hoehe: '89 cm',
    },
    excerpt: 'Mendo Juice war mein Blindtest: nur die Genetik, kein Marketing-Hype. 112g und ein Terpenprofil das nach Orange-Grapefruit und Kräutern riecht. Nando hat mir erklärt was hinter dieser Kreuzung steckt – da merkt man dass er seine Strains kennt.',
    content: `Mendo Juice ist nicht die bekannteste Sorte auf dem Markt. Kein Hype-Name, keine Influencer die es promoten. Das war genau der Grund warum ich sie ausprobieren wollte: Ich wollte sehen ob Straight Autos auch bei den weniger gehypten Strains liefert.

**Vor dem Kauf**

Nando auf Telegram gefragt: "Was ist das Terpenprofil vom Mendo Juice, und was macht den besonders?" Er hat nicht mit einem Standard-Template geantwortet, sondern mir erklärt was hinter der Kreuzung steht, welche Phänotypen zu erwarten sind, und warum er diesen Strain ausgewählt hat. Das Vertrauen war da, bevor ich bestellt hatte.

**Setup & Run**

Ich fahre in meinem 120er Zelt unter 600W. Für eine Autoflower ist das viel Licht, ich dimme immer auf 60% in den ersten Wochen und drehe dann langsam hoch. EC-Werte: 0.4 Start, Peak 1.35 in der Hauptblüte. Sugar Royal in der Blütephase als Enzym- und Zuckerboost.

**Vegetative Phase**

Die Mendo Juice Auto wächst schneller als die meisten Indicas die ich kenne. In Woche 2 war sie schon deutlich gestreckt, in Woche 3 sah man die ersten Pistillen. Das Wachstum blieb bis in Woche 5 dynamisch, sanfte Blüteeinleitung.

**Blüte & Aroma**

Woche 5–8 war das Highlight. Das Terpenprofil entwickelte sich zu einer Kombination aus frischer Citrusfrucht (Orange, Grapefruit) und einer kräuterigen, fast salbeiähnlichen Unternote. Das ist ungewöhnlich und macht die Mendo Juice zu etwas Eigenem. Kein Strain der ich kenne riecht so.

**Ernte**

Tag 76, 112 Gramm nach Trocknung. Die Buds sind mittelfest, gut beharzt. Der Effekt ist kopfbetont-euphorisch, eher für den Nachmittag.

Mein Fazit zu Straight Autos: Auch die Nischen-Strains kommen mit sorgfältig selektierter Genetik. Das merkt man am Endprodukt.`,
  },
  {
    slug: 'la-kush-cake-sandra-wien',
    autor: 'Sandra K.',
    ort: 'Wien, Österreich',
    datum: '31. Mai 2026',
    dateISO: '2026-05-31',
    strain: 'LA Kush Cake Auto',
    strainSlug: 'la-kush-cake',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Erstgrowerin', 'Österreich'],
    setup: {
      zelt: '60×60×140 cm',
      licht: 'Mars Hydro TS600 · 100W',
      topf: '10 Liter · Normaltopf',
      substrat: 'Plagron Grow Mix',
      duenger: 'Biobizz Fish Mix (sehr wenig)',
    },
    ergebnis: {
      ertrag: '34g',
      dauer: '71 Tage',
      hoehe: '44 cm',
    },
    excerpt: 'Erstgrowerin aus Wien. Das Zelt steht im Schlafzimmer-Schrank, 60×60 cm. 34g war mein Ergebnis. Weniger als erwartet, aber ich bin ehrlich zufrieden – und ich weiß jetzt genau warum, dank Nando der mir jeden Schritt erklärt hat.',
    content: `Erstgrowerin aus Wien. Das Zelt steht buchstäblich im Schlafzimmer-Schrank, 60×60 cm, Höhe 140 cm. Ich wollte etwas anbauen, aber ich hatte keinen Keller, kein separates Zimmer, kein Budget für ein großes Setup. Diese Situation kenne ich von vielen anderen die zögern, und genau für diese Situation schreibe ich das hier.

**Warum LA Kush Cake?**

Ich hatte Nando auf Instagram angeschrieben mit einem Foto meines Schranks und der Frage: "Was bau ich an?" Er hat sich das Foto angeschaut und LA Kush Cake Auto empfohlen: Indica-dominant, bleibt kompakt, sehr gut für kleine Setups, entspannter Effekt. Genau richtig.

**Keimung & erste Wochen**

Keimung in 48 Stunden, direkt in den Topf. Wachstum in Woche 1–2 langsamer als erwartet, ich war unruhig. Nando auf Telegram gefragt: "Ist das normal?" Er hat erklärt, dass Plagron Grow Mix nährstoffreicher ist als Light Mix, und die Pflanze in den ersten Wochen damit klar kommen muss. Keine Sorge, einfach warten und nicht zu viel gießen.

**Die Blüte**

Ab Woche 4 sah ich erste Pistillen, in Woche 5–8 war die Blüte voll aktiv. La Kush Cake bleibt sehr kompakt, die Buds sind dicht und harzig. Der Geruch ist intensiv: erdig-süß, mit einem Hauch Vanille und Kiefer. Schrank-Lüftung war wirklich notwendig.

**Ergebnis & Ehrlichkeit**

34 Gramm nach Trocknung. Das ist weniger als die Beschreibungen suggerieren, aber: 60×60 Zelt, 100W, Erstgrowerin, Standard-Erde, minimaler Dünger. Die Rahmenbedingungen waren nicht optimal. Und trotzdem hat die Pflanze durchgezogen und gutes Material produziert.

Nando hat mir nach der Ernte erklärt womit ich beim nächsten Grow mehr rausholen kann. Nicht verkäuferisch, sondern sachlich: größerer Topf, Coco-Mix, etwas mehr Licht wenn möglich. Das ist der Wert von Straight Autos für mich: nicht nur gute Samen, sondern echte Grow-Begleitung.`,
  },
  {
    slug: 'gorilla-skittlez-ronnie-koeln',
    autor: 'Ronnie B.',
    ort: 'Köln',
    datum: '5. Juni 2026',
    dateISO: '2026-06-05',
    strain: 'Gorilla Skittlez Auto',
    strainSlug: 'gorilla-skittlez',
    tags: ['Autoflower', 'Outdoor', 'Balkon', 'Erfahren'],
    setup: {
      zelt: 'Keines (West-Balkon, 3. Stock)',
      licht: 'Natürliches Sonnenlicht + 3h LED-Ergänzung',
      topf: '15 Liter · Fabric Pot',
      substrat: 'BioBizz All-Mix',
      duenger: 'BioBizz BioGrow + BioBloom + Top Max',
    },
    ergebnis: {
      ertrag: '43g',
      dauer: '79 Tage',
      hoehe: '61 cm',
    },
    excerpt: 'Vier Jahre Grow-Erfahrung, erster Outdoor-Run mit Autoflower. West-Balkon in Köln, direkte Sonne nur bis 17 Uhr. Das hat den Ertrag limitiert. 43g ist ein ehrliches Ergebnis unter diesen Bedingungen – und der Gorilla Skittlez hat trotzdem glänzend abgeliefert.',
    content: `Vier Jahre Grow-Erfahrung, alles Indoor unter LED. Diesen Sommer wollte ich Outdoor ausprobieren, und Autoflower ist dafür ideal: man braucht sich nicht um die Licht-Photoperiode zu kümmern. Gorilla Skittlez Auto war meine Wahl, weil ich die Indoor-Version schon kenne und einen Vergleich machen wollte.

**Das Balkon-Problem**

West-Balkon, dritter Stock in Köln. Das bedeutet direkte Sonne erst ab ca. 12 Uhr, und bis 17–18 Uhr. Morgens Schatten vom Nachbargebäude. Das ist suboptimal für Outdoor-Grows, und ich wusste das. Als ich Nando fragte ob das trotzdem funktioniert, war er ehrlich: "Geht, aber Ertrag wird limitierter sein als bei voller Südausrichtung. Dafür ist der Balkon geschützt vor Wind und das Schimmel-Risiko geringer."

Das war die Antwort die ich brauchte: kein Schönreden, sondern Realismus.

**Die LED-Ergänzung**

Ich habe von 19–22 Uhr mit einer kleinen 60W LED supplementiert, das hat geholfen die Photoperiode etwas zu verlängern ohne das Lichtprofil zu stören.

**Grow-Verlauf**

Die Gorilla Skittlez Auto hat auf dem Balkon gut angefangen, etwas langsamer als Indoor aber solide. In Woche 5 begann die Blüte, und das Aroma war von Anfang an: fruchtig-süß, mit einer fast tropischen Note. Schimmelprobleme hatte ich keine, der Balkon hat gute Luftzirkulation.

**Ernte & Fazit**

Tag 79, 43 Gramm nach Trocknung. Für einen West-Balkon mit eingeschränkter Sonne ist das solide. Das Aroma ist intensiv geblieben, vielleicht sogar etwas terpenlastiger als das Indoor-Pendant. Sun-grown hat seinen Charakter. Der Effekt: entspannend-körperbetont mit einem fruchtigen Uplift am Anfang.

Fazit: Gorilla Skittlez Auto ist für Outdoor robust und liefert auch bei suboptimalen Bedingungen gutes Material. Nächstes Jahr: Süd-Balkon suchen.`,
  },
  {
    slug: 'amnesia-profi-stephan-zuerich',
    autor: 'StephanZ_CH',
    ort: 'Zürich, Schweiz',
    datum: '10. Juni 2026',
    dateISO: '2026-06-10',
    strain: 'Amnesia Auto',
    strainSlug: 'amnesia',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Profi', 'Schweiz'],
    setup: {
      zelt: '100×100×220 cm',
      licht: 'HLG 550 V2 Rspec · 550W',
      topf: '18 Liter · Air-Pot',
      substrat: 'Coco Coir 100% + Perlite 20%',
      duenger: 'Canna Coco A+B + Canna PK 13/14 + CannaBoost',
    },
    ergebnis: {
      ertrag: '98g',
      dauer: '74 Tage',
      hoehe: '88 cm',
    },
    excerpt: 'Amnesia ist einer meiner Lieblings-Strains, und ich war skeptisch ob ein Auto das Terpenprofil des Originals replizieren kann. 98g später und nach einem Aroma-Vergleich: Straight Autos Amnesia Auto kommt erstaunlich nah ran.',
    content: `Amnesia Haze ist einer meiner Lieblings-Strains seit Jahren. Der charakteristische Zitrus-Haze-Duft, der cerebrale Effekt, die Länge des Highs – das ist schwer zu replizieren. Als Autoflower erschien mir das zunächst unmöglich. Ich habe mich bei Straight Autos umentschieden, und das war richtig.

**Voraussetzungen**

Ich growr seit acht Jahren, ausschließlich Sativa-dominante Genetics. Mein Setup ist darauf ausgelegt: 550W HLG über einem 100×100 Zelt, 18-Liter Air-Pots, Canna Coco als Basis, VPD-Management auf 0.8–1.1 kPa.

Nando habe ich vor dem Kauf zwei Fragen gestellt: Wie sieht das Terpen-Profil aus im Vergleich zum Photo-Original? Und wie verhält sich die Sativa-Genetik in der Autoflower-Version? Er hat beide Fragen präzise beantwortet, ohne Marketing-Floskeln. Das hat mich überzeugt.

**Vegetative Phase & Stretch**

Keimung innerhalb von 24 Stunden. Das Wachstum war von Anfang an sativa-typisch gestreckt, in Woche 3 war die Pflanze schon 35 cm. LST ab Woche 2, Haupttrieb nach außen geleitet um ein breiteres Canopy zu fördern.

Die Streckphase in Woche 4–5 war beeindruckend: die Pflanze hat in zwei Wochen von 40 auf 65 cm zugelegt. Typisch Haze-Genetik.

**Blüte & Terpenprofil**

In Woche 6 begann das Terpenprofil sich zu entwickeln. Zuerst ein frischer Zitrus-Duft, dann der charakteristische Haze-Unterton: erdig-holzig mit einem fast würzigen Abschluss. Das ist der Amnesia-Terpenkomplex. Ich konnte es kaum glauben.

**Ernte**

Tag 74, 98 Gramm. Nach 10 Tagen Hang-Dry: komplexes Aroma, Zitronenschale, Erde, Gewürze. Der Effekt ist cerebral-euphorisch, klar und lang anhaltend. Das Original-Amnesia-Feeling in einem 74-Tage-Auto.

Nando hat mein Urteil geändert. Wenn Genetik stimmt und man das Setup ernst nimmt, verliert man nichts gegenüber Photo-Strains.`,
  },
  {
    slug: 'bubblegum-johanna-bremen',
    autor: 'JohannaH.',
    ort: 'Bremen',
    datum: '14. Juni 2026',
    dateISO: '2026-06-14',
    strain: 'Bubblegum Auto',
    strainSlug: 'bubblegum',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Anfänger'],
    setup: {
      zelt: '60×60×150 cm',
      licht: 'Spider Farmer SF1000 · 100W',
      topf: '10 Liter · Fabric Pot',
      substrat: 'Plagron Light Mix + 10% Perlite',
      duenger: 'Biobizz Root Juice + LeafCoat',
    },
    ergebnis: {
      ertrag: '37g',
      dauer: '67 Tage',
      hoehe: '40 cm',
    },
    excerpt: 'Bubblegum Auto, erster Grow überhaupt. 37g und ein Aroma das tatsächlich nach Kaugummi riecht. Das klingt nach wenig, aber ich bin stolz. Was mich am meisten beeindruckt hat: Nando ist immer da gewesen wenn ich nicht weiterwusste.',
    content: `Mein erster Grow überhaupt. Ich habe mir das Zelt zu Weihnachten gegönnt, 60×60, Spider Farmer SF1000, alles zusammen unter 300€. Bubblegum Auto hat Nando mir empfohlen als ich ihn auf Telegram fragte was für Einsteiger passt. Schnell, robust, unvergesslicher Geruch.

**Warum Bubblegum?**

Nando hat mir erklärt: Bubblegum Auto ist eine der unkompliziertesten Autoflower-Sorten, kurze Blütezeit, kompakter Wuchs, und das Aroma macht Laune. Guter Einstiegsstrain für jemanden der "einfach mal schauen will ob das klappt". Hat geklappt.

**Keimung & erste Phase**

Samen ins Wasser für 12 Stunden, dann auf feuchtem Küchentuch. Nach 28 Stunden war der Keimling da. Das Wachstum in Woche 1 war sehr zögerlich und ich wurde nervös. Nando: "Woche 1 ist immer langsam, die Wurzeln suchen ihren Weg. Wenig gießen, viel Geduld." Woche 2 hat die Pflanze dann deutlich Gas gegeben.

**Das Aroma**

In Woche 5 habe ich mein erstes Mal gerochen was einen Kaugummi-Strain ausmacht. Das ist nicht süß-kunstig wie ein Duftspray, sondern warm-fruchtig, mit einem cremigen Unterton. Meine Mitbewohnerin kam rein und fragte ob ich Bonbons gemacht habe. Ich fand es großartig.

**Ergebnis**

Tag 67, Ernte. 37 Gramm nach Trocknung. Das ist nicht viel, und das weiß ich. 60er Zelt, 100W, kein Profi-Dünger, kein Coco. Aber der Geruch im Glas ist genau der Bubblegum-Flavor den ich erhofft hatte, und das Highlight für mich war: ich habe das selbst gemacht. Von Samen bis Ernte.

Nando hat mir am Ende Feedback gegeben was beim nächsten Mal mehr Ertrag bringen würde – ohne dass ich gefragt habe. Einfach so. Das ist Unterstützung die sich ehrlich anfühlt.`,
  },
  {
    slug: 'jealousy-auto-danny-dortmund',
    autor: 'Danny_Grows',
    ort: 'Dortmund',
    datum: '16. Juni 2026',
    dateISO: '2026-06-16',
    strain: 'Jealousy Auto',
    strainSlug: 'jealousy',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Semi-erfahren'],
    setup: {
      zelt: '80×80×200 cm',
      licht: 'Spider Farmer SF2000 · 240W',
      topf: '12 Liter · Fabric Pot',
      substrat: 'Coco Coir + Perlite 1:1',
      duenger: 'Canna Coco A+B + Rhizotonic + Boost',
    },
    ergebnis: {
      ertrag: '74g',
      dauer: '72 Tage',
      hoehe: '71 cm',
    },
    excerpt: 'Jealousy war für mich ein Fragezeichen: der Name ist bekannt, der Hype um den Photo-Strain ist groß, aber hält ein Auto das? 74g und ein Terpenprofil das tatsächlich nach Sahne, Kiefer und Zitrus riecht. Ja, das hält das.',
    content: `Jealousy ist einer der gehyptesten Strains der letzten Jahre. Der Photo-Original ist extrem gefragt, und als ich gesehen habe dass Straight Autos eine Auto-Version hat, war ich neugierig und skeptisch zugleich. Der Hype stirbt oft in der Autoflower-Konvertierung.

**Das Gespräch vor dem Kauf**

Nando auf Telegram: "Ich habe die Jealousy als Autoflower schon mehrfach gesehen, meistens wird das Terpenprofil nicht sauber übertragen. Was macht eure Version anders?" Seine Antwort war direkt: sorgfältige Phänotyp-Selektion über mehrere Generationen, Fokus auf Terpene nicht nur Ertrag. Das hat mich überzeugt.

**Setup**

Zweites Jahr mit Coco, mein Setup ist recht stabil. SF2000 über einem 80er Zelt, Canna Coco A+B tägliche Bewässerung, Rhizotonic in den ersten Wochen für Wurzelaufbau.

**Vegetative Phase**

Keimung in 24 Stunden. Die Jealousy Auto wächst von Anfang an dynamisch: in Woche 2 war die Pflanze schon 18 cm und deutlich buschiger als andere Autos die ich kenne. In Woche 4 begann die Vorblüte, Pistillen am Haupttrieb.

**Blüte**

Woche 5–9 war das Highlight. Das Terpenprofil entwickelte sich zu genau dem was ich vom Photo kenne: cremig-süß (Sahne, Vanille), ein Kiefernunterton, und etwas Zitrus im Hintergrund. Das ist der Jealousy-Komplex. Ich konnte es kaum glauben.

Die Buds sind kompakt und schwer, typisch Indica-Hybrid.

**Ergebnis**

Tag 72, 74 Gramm. Für eine Autoflower unter 240W in einem 80er Zelt ist das sehr gut. Die Qualität ist hervorragend: dicht, harzig, das Aroma persistent. Der Effekt: körperbetont entspannend mit einem ruhigen, klaren mentalen Raum. Abend-Strain.

Mein Skeptizismus war unbegründet. Wenn Straight Autos sorgfältig selektiert, überlebt das Terpenprofil den Autoflower-Konvertierungsprozess.`,
  },
  {
    slug: 'permanent-marker-alex-frankfurt',
    autor: 'AlexGrowFM',
    ort: 'Frankfurt am Main',
    datum: '20. Juni 2026',
    dateISO: '2026-06-20',
    strain: 'Permanent Marker Auto',
    strainSlug: 'permanent-marker',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Erfahren'],
    setup: {
      zelt: '100×100×220 cm',
      licht: 'HLG 320 XW Bspec · 320W',
      topf: '15 Liter · Air-Pot',
      substrat: 'Coco 70% + Perlite 30%',
      duenger: 'Advanced Nutrients Sensi Coco + Bud Candy',
    },
    ergebnis: {
      ertrag: '82g',
      dauer: '75 Tage',
      hoehe: '79 cm',
    },
    excerpt: 'Permanent Marker ist ein Statement-Strain. Das Terpenprofil riecht nach frisch geöffnetem Edding, cremig und würzig zugleich. 82g nach 75 Tagen, und der StraightCheck in Woche 6 hat mir geholfen den richtigen Erntezeitpunkt zu bestimmen.',
    content: `Permanent Marker ist ein Statement. Der Name sagt alles: das Terpenprofil ist extrem distinct, cremig-würzig-funky, ein bisschen wie frisch geöffneter Edding gemischt mit Vanille. Als Nando die Sorte ankündigte war ich sofort dabei.

**Das Setup**

Fünf Jahre Grow-Erfahrung, seit drei Jahren ausschließlich Coco. HLG 320W, Air-Pots für maximale Sauerstoffversorgung der Wurzeln, Advanced Nutrients für präzise EC-Kontrolle. Mein Standard für jeden Run.

Für Autos senke ich EC immer um 15–20% gegenüber meinen Photo-Werten. Autos verkraften weniger Stress, und Dünger-Stress in der Blüte schadet dem Terpenprofil.

**Wachstum**

Keimung in 30 Stunden. Die Permanent Marker Auto wächst hybridtypisch: anfangs kompakt, dann in Woche 4 ein deutlicher Stretch. Ich habe LST ab Woche 3 eingesetzt, Haupttrieb nach außen, Nebentriebe aufgebogen. Das Canopy war dadurch breiter und die Lichtdurchdringung besser.

**Blüte & Woche-6-Check**

In Woche 6 war ich mir nicht sicher über den Nährstoffstatus, die Blätter sahen etwas dunkelgrün aus. StraightCheck: Foto an Nando. Er meinte, das sieht gut aus, keine Toxizität, das ist der normale Phenotyp bei dieser Sorte in der Blüte. Empfehlung: EC etwas senken in Woche 7, dann Flush in Woche 9. Das hat genau gepasst.

**Ernte**

Tag 75, 82 Gramm. Das Aroma beim Öffnen des Gläschens ist markant: dieser distinct-würzige Permanent-Marker-Komplex, cremig und anders. Der Effekt ist körperbetont aber mental klar, ein guter Abend-Hybrid.

Straight Autos bringt konsequent Strains die ich nirgends sonst finde. Das ist der Grund warum ich wiederkomme.`,
  },
  {
    slug: 'blue-cheese-rudi-salzburg',
    autor: 'Rudi M.',
    ort: 'Salzburg, Österreich',
    datum: '4. Juni 2026',
    dateISO: '2026-06-04',
    strain: 'Blue Cheese Auto',
    strainSlug: 'blue-cheese',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Anfänger', 'Österreich'],
    setup: {
      zelt: '40×40×120 cm',
      licht: 'Billig-LED ~50W',
      topf: '5 Liter · Normaltopf',
      substrat: 'Universal-Blumenerde + 10% Perlite',
      duenger: 'Keine',
    },
    ergebnis: {
      ertrag: '28g',
      dauer: '71 Tage',
      hoehe: '33 cm',
    },
    excerpt: 'Ich war ehrlich gesagt überrascht dass überhaupt was rausgekommen ist. Billig-LED, 5-Liter-Topf, Blumenerde. 28g Blue Cheese Auto. Der Käse-Geruch ist da, die Unterstützung war top. Für das nächste Mal weiß ich was ich besser machen muss.',
    content: `Ich muss ehrlich sein: mein Setup war nicht gut. Billig-LED aus dem Baumarkt, 5-Liter-Topf, normale Blumenerde aus dem Gartenmarkt. Das ist nicht wie man eine Autoflower anbauen soll, und das Ergebnis spiegelt das wider. Aber: 28g Blue Cheese Auto, und die sind gut.

**Wie es angefangen hat**

Ich habe auf Telegram Nando kontaktiert und ihm mein Setup beschrieben. Er war ehrlich: "Das ist sehr limitiert, das Licht allein macht schon viel aus. Du wirst nicht viel bekommen, aber die Genetik macht das Beste draus." Kein Schönreden, kein Verkaufs-Pitch. Das habe ich geschätzt.

Er hat mir empfohlen, wenigstens in einen vernünftigen Topf zu investieren, 10 Liter mindestens. Ich habe das ignoriert und bereue es.

**Der Grow**

Keimung hat länger gedauert als erwartet, fast 60 Stunden. Die Pflanze ist sehr langsam gewachsen, das Licht war schlicht zu schwach. In Woche 4 sah ich erste Pistillen, die Pflanze war zu diesem Zeitpunkt kaum 20 cm.

**Das Positive**

Blue Cheese ist eine der robustesten Sorten die ich kenne. Trotz schlechter Bedingungen hat die Pflanze durchgehalten, keine Krankheiten, kein Absterben. Das Aroma in der Blüte war der klassische Blue Cheese: würzig-käsig mit einem fruchtigen Unterton. Unverwechselbar.

**Fazit**

28 Gramm. Das ist mein Ergebnis unter diesen Bedingungen. Ich schreibe das hier nicht um zu prahlen, sondern um zu zeigen: auch mit einem schlechten Setup kommt was raus, wenn die Genetik stimmt. Nando hat mir nach der Ernte geholfen einen Plan für den nächsten Grow zu machen: 80W LED minimum, 10-Liter-Fabric-Pot, Plagron Light Mix. Das werde ich umsetzen. Straight Autos bleibt meine Quelle.`,
  },
  {
    slug: 'strawberry-haze-jule-dresden',
    autor: 'Jule T.',
    ort: 'Dresden',
    datum: '6. Juni 2026',
    dateISO: '2026-06-06',
    strain: 'Strawberry Haze Auto',
    strainSlug: 'strawberry-haze',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Photo-Umsteigerin'],
    setup: {
      zelt: '80×80×200 cm',
      licht: 'Spider Farmer SF2000 · 240W',
      topf: '12 Liter · Fabric Pot',
      substrat: 'Plagron Light Mix + 15% Perlite',
      duenger: 'Biobizz BioGrow + BioBloom',
    },
    ergebnis: {
      ertrag: '63g',
      dauer: '80 Tage',
      hoehe: '74 cm',
    },
    excerpt: 'Vier Jahre Photos, erster Autoflower-Versuch. Strawberry Haze Auto hat mich mit dem Sativa-Charakter überrascht: cerebral, frisch, Erdbeere-Citrus-Terpenprofil. 63g und ein Grow ohne großen Stress, weil Nando bei jeder Frage dabei war.',
    content: `Vier Jahre lang habe ich ausschließlich photoperiodische Sorten gebaut. Der Umstieg auf Autoflower hat mich etwas Überwindung gekostet, weil ich das Gefühl hatte die Kontrolle zu verlieren. Kein Flip, kein Einfluss auf die Blüteeinleitung, kein Timing. Strawberry Haze Auto hat mir gezeigt: das ist kein Verlust, das ist eine andere Freiheit.

**Warum Strawberry Haze?**

Ich mag Sativa-Genetiken für den Effekt und das Terpenprofil. Erdbeere-Haze ist ein klassisches Profil das ich schon in Photo-Versionen mochte. Nando hat mir bestätigt: die Auto-Version behält den Sativa-Charakter gut, blüht aber schneller als die meisten Photos. Win-Win.

**Der erste Unterschied zu Photos**

Als Autoflower-Erstgrowerin war der größte Unterschied: ich konnte nicht nachkorrigieren durch Lichtänderung. Die Pflanze tut was sie will. Das war am Anfang ungewohnt. Aber es hat mich gelehrt, der Pflanze mehr zu vertrauen und weniger einzugreifen.

In Woche 3 hatte ich Fragen zum Blattwachstum das mir ungewöhnlich erschien. StraightCheck, Foto an Nando. Alles normal, typisches Sativa-Strecken in der Pre-Blüte.

**Terpenprofil & Blüte**

Ab Woche 6 entwickelte sich das Aroma: frische Erdbeere, ein Hauch Zitrusschale, und der Haze-Unterton kommt mit Fortschreiten der Blüte heraus. In Woche 8 war der Geruch so stark, dass ich den Karbonfilter auf maximale Stufe stellen musste.

**Ergebnis**

Tag 80, 63 Gramm. Für eine erste Autoflower-Runde unter meinem Setup ist das ein gutes Ergebnis. Das Aroma im Glas ist persistent und genau das was ich erhofft hatte. Der Effekt ist sativa-typisch: cerebral, kreativ, angehoben aber nicht überwältigend. Tagsüber-Strain.

Ich baue weiter Autos. Strawberry Haze Auto hat mich überzeugt, und Nando hat dazu beigetragen.`,
  },
  {
    slug: 'skunk1-michael-zuerich',
    autor: 'Michael B.',
    ort: 'Zürich, Schweiz',
    datum: '9. Juni 2026',
    dateISO: '2026-06-09',
    strain: 'Skunk-1 Auto',
    strainSlug: 'skunk-1',
    tags: ['Autoflower', 'Outdoor', 'Balkon', 'Klassiker', 'Schweiz'],
    setup: {
      zelt: 'Keines (Süd-West-Balkon, 5. Stock, Zürich)',
      licht: 'Natürliches Sonnenlicht',
      topf: '20 Liter · Rattan-Korb mit Einsatz',
      substrat: 'BioBizz All-Mix',
      duenger: 'BioBizz Top Max + Alga Bloom',
    },
    ergebnis: {
      ertrag: '39g',
      dauer: '82 Tage',
      hoehe: '54 cm',
    },
    excerpt: 'Skunk-1, ein Klassiker der nicht veraltet. Auf dem Zürcher Balkon, 20 Liter Topf, reines Sonnenlicht. 39g am Ende – weniger als gedacht, aber der typische Skunk-Geruch war so stark dass meine Frau mir fast verboten hat weiterzumachen.',
    content: `Skunk-1 ist ein Klassiker der nie veraltet. Diesen Strain kennt man schon seit Jahrzehnten, und die Autoflower-Variante interessierte mich weil ich sehen wollte ob der charakteristische Skunk-Geruch im Auto erhalten bleibt. Spoiler: ja, und zwar massiv.

**Das Zürcher Balkon-Setup**

Fünfter Stock, Südwest-Ausrichtung, Zürich. Direkte Sonne von ca. 11 bis 19 Uhr. Kein Indoor-Setup, kein künstliches Licht. 20-Liter-Topf in einem Rattan-Korb (sieht besser aus, meine Frau hat das so gewollt). BioBizz All-Mix als Substrat.

**Nando vor dem Kauf**

Ich habe Nando gefragt ob Skunk-1 Auto für Outdoor in der Schweiz geeignet ist und wie das Terpenprofil im Vergleich zum Klassiker steht. Er: sehr gut für Outdoor, kompakter Wuchs, der Skunk-Charakter ist bei dieser Version stark ausgeprägt – mehr als bei vielen anderen Auto-Versionen auf dem Markt. Die Ausrichtung in Zürich sei gut.

**Das Geruch-Problem (das kein Problem ist)**

Ab Woche 6 konnte man auf dem Balkon nicht mehr stehen ohne sofort den intensiven Skunk-Geruch zu riechen. Meine Frau hat das nicht so begeistert aufgenommen. Die Nachbarn haben nichts gesagt, aber der Geruch ist wirklich nicht zu übersehen. Das ist Skunk-1: kein subtiles Terpenprofil.

**Ergebnis**

Tag 82, 39 Gramm. Das ist weniger als ich gehofft hatte. Der Balkon hat gute Sonne, aber Schweizer Sommer ist nicht Bayern, und die letzten Wochen hatten viel Bewölkung. Das limitiert den Ertrag. Trotzdem: die Qualität ist da. Skunk-Geschmack, Skunk-Effekt, alles stimmig.

Nando war während des Grows immer erreichbar wenn ich Fragen hatte. Support top, Genetik top, Ernte okay für Outdoor-Bedingungen. Nächstes Jahr: Südbalkon eines Freundes, mehr Sonne.`,
  },
  {
    slug: 'gelato-anfaenger-klaus-mannheim',
    autor: 'Klaus D.',
    ort: 'Mannheim',
    datum: '13. Juni 2026',
    dateISO: '2026-06-13',
    strain: 'Gelato Auto',
    strainSlug: 'gelato',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Anfänger'],
    setup: {
      zelt: '60×60×140 cm',
      licht: 'Mars Hydro TS600 · 100W',
      topf: '7 Liter · Normaltopf',
      substrat: 'Plagron Light Mix',
      duenger: 'Keine (nur was im Substrat war)',
    },
    ergebnis: {
      ertrag: '31g',
      dauer: '68 Tage',
      hoehe: '38 cm',
    },
    excerpt: 'Ich habe nie eine Pflanze angebaut. 31g Gelato Auto, 60er Zelt, 100W. Das ist mein Ergebnis. Nicht viel, aber das Aroma hat mich umgehauen – und Nando hat mich durch jeden Schritt begleitet. Der Support war das Beste am ganzen Erlebnis.',
    content: `Ich habe in meinem Leben noch keine einzige Pflanze angebaut. Nicht mal Tomaten. Autoflower erschien mir als Einstieg geeignet weil man keinen Lichtzyklus managen muss, und Gelato Auto weil der Name schön klingt und Nando es mir empfohlen hat.

**Vor dem Kauf: Wie ich zu Straight Autos gekommen bin**

Ich habe auf Instagram nach Autoflower-Samen gesucht und bin über Straight Autos gestolpert. Mich hat interessiert, dass Nando persönlich antwortet und nicht einfach Produkte verkauft. Ich habe ihn direkt gefragt: "Ich bin absoluter Anfänger, kleines Setup, was ist der richtigste Strain für mich?" Innerhalb von 30 Minuten kam eine detaillierte Antwort: Gelato Auto, und warum.

**Das Setup und die Erwartungen**

60×60 Zelt, Mars Hydro TS600, 7-Liter-Topf, Plagron Light Mix, kein Dünger. Das ist ein Minimal-Setup. Ich hatte keine großen Erwartungen, ich wollte sehen ob das Konzept funktioniert.

**Probleme und Nando**

In Woche 3 haben sich die Blattränder leicht nach oben gerollt. Ich wusste nicht was das bedeutet. Foto auf Telegram. Nando: Hitzestress, das Licht ist zu nah. 30 cm Abstand halten statt 20 cm. Zwei Tage später war das erledigt.

Ohne diese Antwort hätte ich vielleicht die Pflanze verloren. Das ist der konkrete Wert des StraightCheck.

**Blüte & Ergebnis**

Woche 4 begann die Blüte, sehr früh für eine Autoflower aber normal. In Woche 5–8 haben sich die Buds entwickelt, kompakt und gut beharzt für die Lichtmenge.

Tag 68, 31 Gramm. Das ist nicht viel. Ich weiß das. Aber der Geruch ist cremig-süß-vanillig, genau das Gelato-Profil, und das Erlebnis des ersten Grows hat mich vollständig überzeugt weiterzumachen. Nächster Grow: 80×80 Zelt, mehr Licht, 15-Liter-Topf. Nando hat mir den Plan schon gegeben.

Der Support von Straight Autos ist nicht Marketing. Es ist echte Hilfe.`,
  },
  {
    slug: 'lemon-cherry-gelato-profi-berlin',
    autor: 'BerlinGrowClub',
    ort: 'Berlin-Neukölln',
    datum: '21. Juni 2026',
    dateISO: '2026-06-21',
    strain: 'Lemon Cherry Gelato Auto',
    strainSlug: 'lemon-cherry-gelato',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Profi-Setup', 'Terpene'],
    setup: {
      zelt: '120×120×220 cm',
      licht: 'HLG 600 Diablo · 600W',
      topf: '20 Liter · Air-Pot',
      substrat: 'Coco Coir + 20% Perlite',
      duenger: "Remo Nutrients Magnifical + Nature's Candy + Astro Fleur",
    },
    ergebnis: {
      ertrag: '119g',
      dauer: '76 Tage',
      hoehe: '91 cm',
    },
    excerpt: 'Wir bauen seit Jahren kollektiv an, immer Photos. Lemon Cherry Gelato Auto für einen Vergleichstest: kann eine Auto wirklich mit Photo-Qualität konkurrieren? 119g und ein Terpenprofil das uns sprachlos gemacht hat. Fazit: ja, wenn die Genetik stimmt.',
    content: `Wir sind eine kleine Grow-Gruppe in Neukölln, drei Leute die seit vier Jahren gemeinsam anbauen. Bisher ausschließlich photoperiodisch. Dieser Run mit Lemon Cherry Gelato Auto war ein Vergleichstest: Kann eine Autoflower in Qualität und Ertrag mit unseren Photo-Runs konkurrieren? Das Ergebnis hat uns überrascht.

**Das Setup**

600W HLG Diablo über einem 120er Zelt, Air-Pots für maximale Wurzelaeration, Remo Nutrients als unser Standard-Dünger-Setup. Für den Auto-Run haben wir EC auf 80% unseres üblichen Photo-Wertes gesenkt: Autos verzeihen Überdüngung weniger.

Nando haben wir vor dem Run kontaktiert und er hat uns erklärt was er an dieser Genetik besonders selektiert hat: Terpenprofil-Stabilität, Reifekonsistenz, und Farb-Expression. Wir wollten das überprüfen.

**Vegetative Phase & LST**

Keimung in 36 Stunden. Wachstum ab Woche 1 dynamisch, die Lemon Cherry Gelato Auto hat einen erkennbaren Sativa-Anteil der sich im Stretch zeigt. Wir haben aggressives LST ab Woche 2 eingesetzt um ein flaches, breites Canopy zu entwickeln. Das hat funktioniert.

Woche 3: erste Pistillen. Gleichzeitig noch starkes vegetatives Wachstum. Typisch für diese Genetik.

**Blüte & Terpenprofil**

Ab Woche 5 begann das Terpenprofil sich zu manifestieren: Zitronenschale, reife Kirschen, cremige Basis. In Woche 6–7 kamen lila Farbtöne an den Calyx-Rändern, spontan, ohne Kältestress. Das hat uns alle drei beeindruckt.

Die Trichomproduktion war außergewöhnlich dicht. Unter der Lupe sah es aus wie Puderzucker.

**Ernte & Vergleich**

Tag 76, nach 8 Tagen Hang-Dry: 119 Gramm. Aus einer Pflanze. Das übertrifft einige unserer Photo-Resultate.

Das Fazit unseres Vergleichstests: Lemon Cherry Gelato Auto von Straight Autos konkurriert in Qualität direkt mit Top-Photo-Genetics. Das Terpenprofil ist komplex und persistent, der Effekt euphorisch-entspannend. Wir haben uns daraufhin entschieden, jeden zweiten Run mit Autos zu machen.

Nando hat uns mit seiner präzisen Produktkenntnis überzeugt. Das ist kein Shop, das ist ein Breeder der sein Handwerk kennt.`,
  },
  // ─── BATCH 3 – 8 NEUE BERICHTE ────────────────────────────────────────────
  {
    slug: 'bubblegum-sonja-wien',
    autor: 'Sonja K.',
    ort: 'Wien, Österreich',
    datum: '7. Juni 2026',
    dateISO: '2026-06-07',
    strain: 'Bubblegum Auto',
    strainSlug: 'bubblegum',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Erstgrowerin', 'Österreich'],
    photo: '/anbauberichte/grow_01.jpg',
    setup: {
      zelt: '60×60×160 cm',
      licht: 'Spider Farmer SF1000 · 100W',
      topf: '10 Liter · Fabric Pot',
      substrat: 'Plagron Light Mix + 10% Perlite',
      duenger: 'Keine Zusätze',
    },
    ergebnis: {
      ertrag: '32g',
      dauer: '66 Tage',
      hoehe: '38 cm',
    },
    excerpt: 'Mein allererster Grow, ein 60er Zelt im Wohnzimmerschrank. 32g am Ende – das klingt wenig, aber ich bin so was von stolz. Nando hat mir buchstäblich durch jeden Schritt geholfen, ohne ihn hätte ich die Pflanze in Woche 3 verloren.',
    content: `Mein allererster Grow überhaupt. Das Zelt steht seit Weihnachten im Wohnzimmerschrank, 60×60, Spider Farmer SF1000. Ich wohne in Wien, hatte keine Erfahrung, kein Wissen, nur viel Neugier und ein bisschen Mut. Bubblegum Auto hat Nando mir auf Telegram empfohlen, als ich ihm geschrieben habe: "Ich bin Anfängerin, kleines Setup, was passt?"

**Warum Bubblegum Auto?**

Seine Antwort kam innerhalb von 20 Minuten: Bubblegum Auto ist unkompliziert, bleibt kompakt, braucht wenig Dünger, und das Aroma macht einfach Laune. Guter Einstiegsstrain. Ich habe bestellt, einen 3er-Pack, mit dem Plan eine davon anzubauen und die anderen aufzuheben.

**Die Krise in Woche 3**

Woche 3 war mein erster echter Stressmoment. Die unteren Blätter wurden gelb, von den Rändern aus. Ich dachte die Pflanze stirbt. Foto auf Telegram, Nando hat innerhalb von zwei Stunden geantwortet: Substrat feucht gehalten, Staunässe möglich. Er hat mir erklärt wie der Fingertest funktioniert und dass ich einfach trockener gießen soll.

Ohne diese Hilfe hätte ich wahrscheinlich weitergemacht wie bisher und die Pflanze wäre wirklich eingegangen. Das war der Moment, in dem ich verstanden habe, was Straight Autos von anderen Shops unterscheidet.

**Blüte & Aroma**

Woche 5 kam der Geruch. Wirklich, der Bubblegum-Geruch ist kein Klischee: warm, süßlich, fruchtiger Kaugummi-Ton. Meine Mitbewohnerin hat gefragt ob ich Muffins backe.

Die Buds blieben kompakt, gut beharzt, die Pflanze hat bei 38 cm Höhe geblieben – perfekt für mein 60er Zelt.

**Ergebnis**

Tag 66, Ernte. 32 Gramm nach dem Trocknen. Das ist mein Ergebnis. Ich weiß dass das nicht viel ist, aber für ein erstes Setup, ohne Dünger, als absolute Anfängerin, bin ich mehr als zufrieden. Das Aroma im Glas ist genau das Bubblegum-Profil das Nando versprochen hat.

Nando hat mir nach der Ernte unaufgefordert erklärt was ich beim nächsten Run besser machen kann: 10-Liter statt 7-Liter (ich habe diesmal einen 10-Liter genommen, gut), und ein bisschen Biobizz-Startdünger ab Woche 3. Nächster Grow kommt bestimmt.`,
  },
  {
    slug: 'ssh-tobias-trier',
    autor: 'Tobias_RHR',
    ort: 'Trier, Rheinland-Pfalz',
    datum: '9. Juni 2026',
    dateISO: '2026-06-09',
    strain: 'Super Silver Haze Auto',
    strainSlug: 'super-silver-haze',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Semi-erfahren'],
    photo: '/anbauberichte/grow_02.jpg',
    setup: {
      zelt: '80×80×200 cm',
      licht: 'Mars Hydro FC-E3000 · 300W',
      topf: '12 Liter · Fabric Pot',
      substrat: 'Coco Coir + 30% Perlite',
      duenger: 'Canna Coco A+B + Rhizotonic',
    },
    ergebnis: {
      ertrag: '78g',
      dauer: '78 Tage',
      hoehe: '85 cm',
    },
    excerpt: 'Zweiter Grow, erster mit Coco und mit einer Sativa-dominanten Sorte. Super Silver Haze Auto hat mich mit dem Stretch überrascht: 85 cm in 78 Tagen. 78g und ein Haze-Terpenprofil das sich vom Klassiker kaum unterscheidet.',
    content: `Zweiter Grow, erster mit Coco. Ich habe nach meinem ersten Run mit Plagron Erde auf Coco umgestellt, weil ich mehr Kontrolle über EC und Bewässerung wollte. Und erster Versuch mit einer Sativa-dominanten Sorte: Super Silver Haze Auto.

**Warum SSH Auto?**

Ich mag cerebrale Sativa-Effekte, und SSH ist eines der bekanntesten Sativa-Profile. Nando habe ich gefragt ob die Auto-Version den Haze-Charakter behält. Seine Antwort war differenziert: "Mehr als die meisten SSH-Autos auf dem Markt, aber du wirst etwas mehr Geduld brauchen. Sie ist die langsamere Auto." Das hat mich überzeugt.

**Coco-Einstieg & erste Überraschungen**

Erster Coco-Run: Ich habe unterschätzt wie oft man in Coco gießen muss. Täglich, manchmal zweimal. In Woche 2 hatte ich einen leichten EC-Fehler (0.6 war noch okay, aber das pH war kurz auf 6.1, Coco mag 5.8). Nando per StraightCheck kontaktiert, er hat das Problem sofort erkannt und mir erklärt warum das in Coco wichtig ist.

**Der Stretch in Woche 4–5**

Hier kam die SSH-Natur raus: die Pflanze hat in zwei Wochen von 40 auf 65 cm gestreckt. Das war deutlich mehr als bei meinen Indica-Erfahrungen. Ich habe leichtes LST gemacht, den Haupttrieb nach außen gezogen. Hat gut funktioniert.

**Blüte & Terpenprofil**

Ab Woche 6 war das Terpenprofil eindeutig: Zitrone, ein leichter Kiefernunterton, und diese typische Haze-Erdigkeit. Das war anders als alles was ich bisher angebaut hatte. Mein Karbonfilter lief auf Vollleistung.

Die Buds sind für eine Sativa charakteristisch: nicht kompakt, silbrig-frostig, elongiert. Wer Gewicht erwartet, täuscht sich beim Anblick.

**Ergebnis**

Tag 78, 78 Gramm. Für einen zweiten Grow, erste Coco-Erfahrung, unter 300W in einem 80er Zelt ist das sehr gut. Der Effekt ist genau der Haze-Uplift den ich erhofft hatte: cerebral, kreativ, klar und lang anhaltend.

Straight Autos und SSH Auto: eine gute Kombination für alle die Sativa-Profiles lieben und nicht auf ein Photo-Setup angewiesen sein wollen.`,
  },
  {
    slug: 'skunk1-indoor-heiko-nrw',
    autor: 'Heiko M.',
    ort: 'Leverkusen, NRW',
    datum: '11. Juni 2026',
    dateISO: '2026-06-11',
    strain: 'Skunk-1 Auto',
    strainSlug: 'skunk-1',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Erfahren', 'Klassiker'],
    setup: {
      zelt: '80×80×180 cm',
      licht: 'Spider Farmer SF2000 · 240W',
      topf: '12 Liter · Air-Pot',
      substrat: 'BioBizz All-Mix',
      duenger: 'BioBizz BioGrow + BioBloom (halbe Dosierung)',
    },
    ergebnis: {
      ertrag: '57g',
      dauer: '74 Tage',
      hoehe: '65 cm',
    },
    excerpt: 'Skunk-1 ist der Strain meiner Jugend. Die Auto-Version musste ich ausprobieren – und ich war skeptisch ob der Skunk-Geruch da bleibt. Er bleibt. 57g und ein intensives, echtes Skunk-Terpenprofil aus dem 80er Zelt.',
    content: `Skunk-1 ist der Strain meiner Jugend, wenn ich ehrlich bin. Dieser unverwechselbare Geruch, das klare Kopfhigh, der klassische Charakter. Als ich die Auto-Version bei Straight Autos gesehen habe, war ich sofort dabei – und sofort skeptisch: Bleibt das Skunk-Profil erhalten?

**Vor dem Kauf**

Nando auf Telegram gefragt: "Ist das wirklich Skunk? Der echte Geruch?" Er hat nicht herumgeredet: "Wenn du Skunk kennst, wirst du den Geruch ab Woche 5 wiedererkennen. Das ist der eigentliche Grund warum ich diese Genetik führe." Diese Direktheit hat mir gefallen.

**Setup & Besonderheiten**

Ich fahre BioBizz, halbe Dosierung. In Erde mit All-Mix läuft Skunk-1 problemlos, das Substrat gibt schon genug Nährstoffe für die ersten Wochen. Ich dünge erst ab Woche 4 leicht, und halte mich an die BioBizz-Empfehlungen – unter, nicht drüber.

**Wachstum & Stretch**

Die Skunk-1 Auto wächst gleichmäßig und vorhersehbar. Kein verrückter Stretch, kein Überraschungsmoment. Das ist gut: bei Klassikern will ich Verlässlichkeit. In Woche 4 begann die Vorblüte, in Woche 5 war die Hauptblüte voll aktiv.

**Der Geruch**

Woche 5, 19:30 Uhr. Ich öffne das Zelt und es schlägt mir diese intensiv-würzige, erdig-skunky Wolke entgegen. Das war es. Das ist der Skunk-Geruch. Meine Frau, die nebenan saß, hat ohne aufzuschauen gesagt: "Nein, das geht nicht." Karbonfilter ist Pflicht.

**Ergebnis**

Tag 74, 57 Gramm. Für ein 80er Zelt unter 240W mit Erde ist das ein gutes Ergebnis. Das Aroma im Glas ist persistent, der Effekt klassisch: klares, angenehmes Kopfhigh, nicht überwältigend. Abend- oder Nachmittag-Strain.

Fazit: Ja, der echte Skunk-Charakter ist da. Straight Autos hat geliefert. Für alle die Klassiker schätzen.`,
  },
  {
    slug: 'mendo-juice-katrin-kiel',
    autor: 'Katrin S.',
    ort: 'Kiel, Schleswig-Holstein',
    datum: '12. Juni 2026',
    dateISO: '2026-06-12',
    strain: 'Mendo Juice Auto',
    strainSlug: 'mendo-juice',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Erfahren'],
    photo: '/anbauberichte/grow_03.jpg',
    setup: {
      zelt: '100×100×220 cm',
      licht: 'HLG 320 XW · 320W',
      topf: '18 Liter · Fabric Pot',
      substrat: 'Coco Coir 70% + Perlite 30%',
      duenger: 'Canna Coco A+B + Canna Boost + PK 13/14',
    },
    ergebnis: {
      ertrag: '93g',
      dauer: '75 Tage',
      hoehe: '87 cm',
    },
    excerpt: 'Mendo Juice ist kein Mainstream-Strain, und genau das ist das Interessante daran. Das Terpenprofil: Zitrus-Orange, ein kräuteriger Unterton, fast salbeiähnlich. 93g aus einem 100er Zelt. Nando kennt diese Sorte in- und auswendig.',
    content: `Ich growr seit vier Jahren, immer Indoor mit Coco. Mendo Juice Auto war meine Neuentdeckung bei Straight Autos: nicht der bekannteste Strain, kein Influencer-Hype, aber eine Beschreibung die mich sofort neugierig gemacht hat.

**Warum Mendo Juice?**

Das Terpenprofil auf der Strain-Seite: Zitrus-Orange, Kräuter, eine salbeiähnliche Unternote. Das klingt so anders dass ich es einfach ausprobieren musste. Nando auf Telegram gefragt was ihn an dieser Sorte begeistert – und er hat mir in einer langen Antwort erklärt woher die Genetik kommt, welche Phänotypen er selektiert hat und warum das Terpenprofil bei dieser Version besonders stabil ist. So eine Antwort bekommt man nicht in einem normalen Samenhandel.

**Setup & Herangehensweise**

Mein Standard-Coco-Run: 18-Liter Fabric Pot, Canna Coco A+B, VPD-Management auf 0.85–1.0 kPa, PPFD ca. 900 µmol/m²/s in der Hauptblüte. Für die Mendo Juice habe ich EC bewusst etwas tiefer gehalten als gewohnt, 0.5 Start, Maximum 1.3 in der Spätblüte.

**Wachstum**

Die Mendo Juice Auto wächst von Anfang an flott. In Woche 2 schon merklich gestreckt, in Woche 3 erste Pistillen. Das Blattwerk ist charakteristisch: schmale Blätter mit einem leichten Sativa-Einschlag, deutlich gestreckt im Internodiensatz.

**Das Terpenprofil**

Woche 5, die Blüte läuft voll: der Geruch ist exakt das was auf der Strain-Seite beschrieben ist. Frischer Citrus (Orange dominiert), dann darunter eine kräuterige Komponente die tatsächlich an Salbei oder frische Kräuter erinnert. Ich habe das in dieser Kombination bei keiner anderen Sorte je erlebt. Ungewöhnlich und einprägsam.

**Ernte**

Tag 75, 93 Gramm nach 8 Tagen Hang-Dry bei 15°C und 60% rF. Das Aroma im Glas ist persistenter als erwartet, der Effekt euphorisch-kopfbetont, gut für den Nachmittag. Keine Müdigkeit, kreativer Raum.

Mein Fazit: Straight Autos bringt auch Nischen-Strains mit sorgfältig selektierter Genetik. Nando weiß genau was er anbietet.`,
  },
  {
    slug: 'la-kush-cake-anton-basel',
    autor: 'Anton W.',
    ort: 'Basel, Schweiz',
    datum: '13. Juni 2026',
    dateISO: '2026-06-13',
    strain: 'LA Kush Cake Auto',
    strainSlug: 'la-kush-cake',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Anfänger', 'Schweiz'],
    photo: '/anbauberichte/grow_04.jpg',
    setup: {
      zelt: '60×60×140 cm',
      licht: 'Mars Hydro TS1000 · 150W (gedimmt 80%)',
      topf: '10 Liter · Normaltopf',
      substrat: 'Plagron Light Mix',
      duenger: 'Biobizz Fish Mix (sehr sparsam ab Woche 4)',
    },
    ergebnis: {
      ertrag: '29g',
      dauer: '70 Tage',
      hoehe: '36 cm',
    },
    excerpt: '29g, das ist nicht viel, das weiß ich. Aber ich bin ehrlich zufrieden damit. Erster Grow, Basel, kleines Setup. Nando hat mich durch jeden Moment begleitet – das war wertvoller als das Ergebnis selbst.',
    content: `Ich wohne in Basel und wollte einfach wissen ob ich eine Pflanze von Anfang bis Ende begleiten kann. 29g ist das Ergebnis. Das ist nicht viel, und ich sage das ganz offen. Aber dieser Bericht ist für alle die zögern und denken "Kann ich das?".

**Der Anfang: Nando kontaktiert**

Bevor ich bestellt habe, habe ich Nando auf Telegram angeschrieben. Nicht kurz, sondern mit einer langen Nachricht: mein Setup (60×60 Zelt, 150W LED, normaler Topf, Plagron Light Mix), meine Ziele (einfach mal was wachsen lassen), meine Fragen (wie oft gießen, wann düngen, wie erkenne ich Probleme). Er hat geantwortet – ausführlich, auf jeden Punkt eingehend. Das hat mich überzeugt zu bestellen.

**Keimung & erste Wochen**

LA Kush Cake Auto, Samen in feuchtes Küchenpapier, 40 Stunden bis zum Keimling. Direkt in den 10-Liter-Topf. Woche 1 war ruhig, die Pflanze schien kaum zu wachsen. Nando: "Woche 1 ist Wurzelwachstum. Die Pflanze ist beschäftigt, man sieht es nur nicht."

In Woche 2 dann sichtbares Wachstum. Ich habe angefangen den Fingertest anzuwenden – trockener wird besser als nasser Boden, wie Nando mir erklärt hatte.

**Woche 5: Kleines Problem**

Die Blättchen der mittleren Etage wurden heller als die oberen. Foto an Nando, Frage: Stickstoffmangel? Ja, er hat es bestätigt, leichter Mangel durch zu starkes Auswaschen beim Gießen. Empfehlung: einmal mit Fish Mix düngen, halbe Dosierung. In einer Woche war alles wieder gleichmäßig grün.

**Blüte & Harvest**

Die LA Kush Cake bleibt kompakt – ideal für mein Setup. Buds sind nicht groß, aber harzig und gut riechend: erdig-süß, ein Hauch Vanille. Tag 70, Ernte.

29 Gramm. Ich habe das Trocknungsergebnis dreimal auf der Waage kontrolliert. 29 Gramm. Wenig, ja. Aber ich habe es geschafft. Von Samen bis Ernte, ersten Grow überhaupt, 60er Zelt, ohne Erfahrung.

Nando hat mir danach gesagt: für mein Setup ist das ein solides Ergebnis. Beim nächsten Run: 12-Liter-Topf, keine Dimmung mehr, etwas mehr Dünger. Ich freue mich schon drauf.`,
  },
  {
    slug: 'strawberry-haze-renate-augsburg',
    autor: 'Renate P.',
    ort: 'Augsburg, Bayern',
    datum: '15. Juni 2026',
    dateISO: '2026-06-15',
    strain: 'Strawberry Haze Auto',
    strainSlug: 'strawberry-haze',
    tags: ['Autoflower', 'Outdoor', 'Balkon', 'Bayern'],
    photo: '/anbauberichte/grow_05.jpg',
    setup: {
      zelt: 'Keines (Süd-Balkon, Augsburg)',
      licht: 'Natürliches Sonnenlicht · volle Südausrichtung',
      topf: '15 Liter · Fabric Pot',
      substrat: 'BioBizz Light Mix + 15% Perlite',
      duenger: 'BioBizz BioGrow + Alga Bloom (leicht)',
    },
    ergebnis: {
      ertrag: '48g',
      dauer: '83 Tage',
      hoehe: '80 cm',
    },
    excerpt: 'Strawberry Haze Auto auf dem Augsburger Südbalkon. Volle Sonne, natürliche Luft, kein künstliches Licht. 48g und ein Terpenprofil das tatsächlich nach frischer Erdbeere riecht. Nando hat mich für Outdoor-Anbau gut vorbereitet.',
    content: `Ich growr seit einem Jahr, nur Indoor. Dieses Jahr wollte ich Outdoor ausprobieren: echter Sonnenlicht, echte Luft, keine Stromrechnung. Augsburg, Südbalkon, volle Sonnenexposition von 9 bis 20 Uhr. Strawberry Haze Auto hat Nando mir empfohlen als ich ihm von meinem Balkon erzählt habe.

**Warum Strawberry Haze Auto?**

Nando: "Für einen gut ausgerichteten Südbalkon in Bayern ist Strawberry Haze Auto eine gute Wahl. Der Sativa-Anteil kommt unter natürlichem Licht besonders gut raus, und das Erdbeerprofil ist eine der stabilsten Terpenkombinationen bei dieser Sorte." Das Terpenprofil klingt gut, und ich wollte mal etwas anderes als die Indicas die ich Indoor gebaut hatte.

**Start & Anpassung an Outdoor**

Outdoor ist anders als Indoor: keine Klimakontrolle, keine Konsistenz. In der ersten Juniwoche hatten wir in Augsburg noch kühle Nächte um 12–14°C. Die Pflanze hat es überlebt, war aber in dieser Zeit merklich langsamer. Ich habe Nando gefragt ob ich sie in diesen Nächten reinholen sollte – er meinte: wenn unter 10°C, ja, sonst lassen. Das war praktischer Rat, kein Panikrezept.

**Wachstum & Stretch**

Strawberry Haze Auto streckt merklich, 80 cm am Ende. Das war mehr als ich für einen Balkon-Grow erwartet hatte, aber mein Balkon-Geländer hat geholfen die Pflanze zu stützen. LST mit Blumendraht ab Woche 4, damit der Wind nicht schaden kann.

**Das Terpenprofil**

Ab Woche 7 der Geruch: frische Erdbeere, ein Hauch Haze-Erde darunter. Das ist kein künstlicher Erdbeer-Candy-Geruch sondern etwas wirklich Frisches, Grünes. Meine Nachbarin vom Balkon daneben kam raus und fragte ob ich Erdbeerpflanzen habe. Ich habe gelacht.

**Ernte & Ergebnis**

Tag 83 – Outdoor geht immer etwas länger als Indoor, das Lichtprofil ist natürlich anders. 48 Gramm nach Trocknung. Für einen Balkon-Grow ohne künstliches Licht ist das ein gutes Ergebnis. Das Aroma hat sich beim Trocknen intensiviert. Der Effekt: sativa-typisch cerebral, kreativ, für den Morgen oder Nachmittag.

Nando war immer erreichbar wenn ich Outdoor-spezifische Fragen hatte. Das macht den Unterschied.`,
  },
  {
    slug: 'permanent-marker-uwe-hamburg',
    autor: 'Uwe D.',
    ort: 'Hamburg',
    datum: '17. Juni 2026',
    dateISO: '2026-06-17',
    strain: 'Permanent Marker Auto',
    strainSlug: 'permanent-marker',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Profi'],
    setup: {
      zelt: '100×100×220 cm',
      licht: 'HLG 320 XW Rspec · 320W',
      topf: '18 Liter · Air-Pot',
      substrat: 'Coco Coir + Perlite 1:1',
      duenger: 'Advanced Nutrients Sensi Coco Grow/Bloom',
    },
    ergebnis: {
      ertrag: '89g',
      dauer: '76 Tage',
      hoehe: '82 cm',
    },
    excerpt: 'Permanent Marker Auto – ein Statement-Strain. Das Terpenprofil ist so distinct dass es kaum zu beschreiben ist: würzig, cremig, funky, ein bisschen wie frisch geöffneter Edding gemischt mit Vanille. 89g nach 76 Tagen, kein Tropfen zu viel.',
    content: `Permanent Marker ist kein Strain für Leute die generisches Terpenprofil suchen. Das ist ein Statement-Strain: ungewöhnlich, unverwechselbar, und wenn man das Profil erst kennt, vergisst man es nicht. Als Straight Autos den Auto ankündigte, war ich sofort dabei.

**Das Gespräch vor dem Kauf**

Nando auf Telegram: "Was macht das Permanent Marker Terpenprofil besonders, und wie stabil ist es in der Auto-Version?" Er hat mir detailliert erklärt was er an der Phänotyp-Selektion achtet: Stabilität des Terpenkomplexes, nicht nur Ertrag. Bei Premium-Strains ist das der entscheidende Unterschied.

**Setup & EC-Strategie**

Sechs Jahre Grow-Erfahrung, alles mit Advanced Nutrients und Coco. Für Autos senke ich EC immer um 20% gegenüber meinen Photo-Werten: 0.5 Start, Peak bei 1.25 in der Hauptblüte. Autos reagieren auf Stress in der Blüte mit schlechterem Terpenprofil – weniger ist mehr.

**Vegetative Phase**

Keimung 28 Stunden. Die Permanent Marker Auto wächst hybrid-typisch: in Woche 1–3 kompakt, dann in Woche 4 ein deutlicher Stretch auf fast 60 cm. LST ab Woche 3, Haupttrieb nach außen. Das Canopy war danach gut ausgeglichen.

**Blüte & Terpenprofil**

Woche 6: Es trifft mich. Der Geruch der sich entwickelt ist genau das, was der Name andeutet: ein intensiver, cremig-würziger Komplex, funky, fast chemisch-vanillig. Es riecht tatsächlich ein bisschen nach einem frisch geöffneten Edding – aber in einer angenehmen, wachen Art. Mein Karbonfilter hatte seine härteste Arbeit.

**Ernte & Fazit**

Tag 76, 89 Gramm. Das Aroma im Glas ist intensiver als in der Blüte – das ist bei Strains mit starkem Terpenprofil oft so. Der Effekt: körperbetont entspannend mit einem kurzen, klaren mentalen Uplift am Anfang. Abend-Strain.

Straight Autos bringt konsequent Strains die anderswo kaum zu finden sind. Permanent Marker Auto ist das beste Beispiel dafür.`,
  },
  {
    slug: 'gsc-eva-nuernberg',
    autor: 'Eva K.',
    ort: 'Nürnberg, Bayern',
    datum: '18. Juni 2026',
    dateISO: '2026-06-18',
    strain: 'Girl Scout Cookies Auto',
    strainSlug: 'girl-scout-cookies',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Semi-erfahren'],
    photo: '/anbauberichte/grow_06.jpg',
    setup: {
      zelt: '80×80×180 cm',
      licht: 'Spider Farmer SF2000 · 240W',
      topf: '11 Liter · Fabric Pot',
      substrat: 'Plagron Grow Mix + 15% Perlite',
      duenger: 'Biobizz BioGrow + BioBloom + Top Max',
    },
    ergebnis: {
      ertrag: '61g',
      dauer: '73 Tage',
      hoehe: '67 cm',
    },
    excerpt: 'Girl Scout Cookies Auto im zweiten Grow-Jahr. 61g aus einem 80er Zelt unter 240W, der klassische GSC-Charakter: erdig-süß, ein Hauch Keks, körperbetont entspannend. Nando hat meine Setup-Fragen vor dem Kauf präzise beantwortet.',
    content: `Zweites Grow-Jahr. Ich habe inzwischen ein paar Runs gemacht und wollte mich an einem der bekanntesten Strains versuchen: Girl Scout Cookies Auto. Der Name klingt verlockend, und ich wollte sehen ob das GSC-Profil in der Auto-Version erhalten bleibt.

**Vor dem Kauf**

Nando auf Telegram kontaktiert, drei Fragen gestellt: Wie kompakt bleibt GSC Auto in einem 80er Zelt? Behält das GSC-Profil sich im Auto? Und: halbe oder volle BioBizz-Dosierung? Alle drei Fragen wurden beantwortet, nicht generisch, sondern auf mein Setup zugeschnitten. "GSC Auto bleibt handlich, 60 bis 75 cm typischerweise. Terpenprofil stabil. BioBizz: 60% Dosierung, nicht mehr."

**Setup & Besonderheiten**

Ich fahre Plagron Grow Mix, was nährstoffreicher ist als Light Mix. Das bedeutet: weniger Dünger nötig, dafür muss ich den pH-Wert besser im Auge behalten. Biobizz auf 60%, Top Max in der Blüte.

**Wachstum**

Keimung in 36 Stunden. Wachstum in Woche 1 bis 3 gleichmäßig und kompakt. In Woche 4 begann die Vorblüte, in Woche 5 war die Blüte voll aktiv. GSC Auto bleibt, wie Nando versprochen hatte, unter 70 cm, perfekt für mein Zelt.

**Das GSC-Profil**

Ab Woche 6 war der Geruch deutlich: erdig-süß, ein Hauch gebackener Kekse (klingt klischeehaft, ist aber tatsächlich so), ein leichter Minze-Unterton. Das ist GSC. In Woche 8 waren die Trichome unter der Lupe milchig-weiß mit vereinzelten Bernstein-Trichomen.

**Ergebnis**

Tag 73, 61 Gramm. Das Aroma im Glas ist genau das was ich erhofft hatte: dieses charakteristische GSC-Profil, cremig-erdig-süß. Der Effekt ist körperbetont entspannend, leicht sedierend, ideal für den Abend.

Fazit: Straight Autos hält was das Terpenprofil verspricht. GSC Auto war ein guter Strain für mein zweites Grow-Jahr, und Nando hat mich gut vorbereitet.`,
  },
  {
    slug: 'rainbow-sherbet-outdoor-sven-heidelberg',
    autor: 'Sven M.',
    ort: 'Heidelberg, Baden-Württemberg',
    datum: '20. Juni 2026',
    dateISO: '2026-06-20',
    strain: 'Rainbow Sherbet Auto',
    strainSlug: 'rainbow-sherbet',
    tags: ['Autoflower', 'Outdoor', 'Balkon', 'Erde'],
    setup: {
      zelt: 'Keins (Balkon, Südseite)',
      licht: 'Sonne + vereinzelt Bewölkung',
      topf: '15 Liter · Fabric Pot',
      substrat: 'Plagron Royal Mix',
      duenger: 'Biobizz BioBloom ab Woche 4',
    },
    ergebnis: {
      ertrag: '44g',
      dauer: '68 Tage',
      hoehe: '55 cm',
    },
    excerpt: 'Balkon Heidelberg, Südseite, Mai bis Juli. Rainbow Sherbet Auto hatte es nicht leicht: ein paar kühle Wochen Anfang Mai, dann die volle Hitze. Hat alles überlebt und 44g geliefert. Ehrlicher Bericht.',
    content: `Balkon-Grow auf einer Südseite in Heidelberg, Mai bis Juli. Ich wollte mal einen Autoflower draußen ausprobieren ohne extra Ausrüstung. Rainbow Sherbet Auto war die Empfehlung von Nando, weil sie draußen gut funktioniert und robust auf wechselhafte Bedingungen reagiert.

**Bedingungen & Setup**

Gepflanzt Anfang Mai in einem 15-Liter Fabric Pot auf dem Balkon. Die ersten zwei Wochen waren suboptimal: Temperaturen zwischen 10 und 18 Grad, bedeckter Himmel. Die Pflanze hat sich damit arrangiert, langsamer als indoor, aber sie ist nicht eingegangen.

Ab Mitte Mai hat die Sonne zugeschlagen, plötzlich 28 bis 32 Grad. Das Substrat, Plagron Royal Mix, hat die Feuchtigkeit gut gehalten. Ich habe täglich kontrolliert und bei Bedarf gegossen, oft zweimal täglich in den heißen Phasen.

**Wachstum**

Woche 1 bis 3 war das Wachstum verhalten. Dann ein deutlicher Schub in Woche 4, die Pflanze hat sich gestreckt und erste Blütenansätze zeigten sich. Autoflower halt: kein Lichtzyklus nötig, die Pflanze entscheidet selbst. Das ist das Schöne daran.

**Blüte & Terpenprofil**

Ab Woche 5 war das Terpenprofil spürbar: eine süßlich-fruchtiger Duft, ein bisschen wie Sherbet-Bonbons, aber nicht künstlich. Eher wie frisch aufgeschnittene Früchte mit einem Hauch Erdbeere. Mein Balkon roch herrlich, was allerdings auch Aufmerksamkeit erregt hat.

Woche 7 war die Blüte auf dem Höhepunkt. Trichome unter der Billig-Lupe: viele milchige, vereinzelte Bernstein.

**Ernte & Fazit**

Tag 68, 44 Gramm getrocknet. Für einen Outdoor-Balkon in einem nicht-mediterranen Klima bin ich damit zufrieden. Hätte ich die erste kühle Phase nicht gehabt, wären wahrscheinlich 10 bis 15 Gramm mehr drin gewesen.

Rainbow Sherbet Auto ist robust, gut geeignet für Outdoor-Anfänger. Nando hat das Setup gut eingeschätzt. Die Sorte hält, was sie verspricht.`,
  },
  {
    slug: 'jealousy-profi-daniel-koeln',
    autor: 'Daniel R.',
    ort: 'Köln, Nordrhein-Westfalen',
    datum: '19. Juni 2026',
    dateISO: '2026-06-19',
    strain: 'Jealousy Auto',
    strainSlug: 'jealousy',
    tags: ['Autoflower', 'Indoor', 'Coco', 'Profi', 'ScrOG'],
    setup: {
      zelt: '100×100×200 cm',
      licht: 'HLG 320 XW Rspec · 320W',
      topf: '15 Liter · Air-Pot',
      substrat: 'Coco Coir + 20% Perlite',
      duenger: 'Canna Coco A+B + PK 13/14 + Cannazym',
    },
    ergebnis: {
      ertrag: '112g',
      dauer: '75 Tage',
      hoehe: '70 cm (ScrOG)',
    },
    excerpt: 'Jealousy Auto im professionellen Coco-Setup mit ScrOG-Netz unter 320W. 112g aus einer Pflanze. Das THC-Profil (23 bis 26%) ist nicht für Anfänger gedacht. Nando hat meine Erwartung an diese Sorte gut kalibriert.',
    content: `Ich grow seit sieben Jahren. Coco, LED, ScrOG. Das ist mein Standard. Als Jealousy Auto angekündigt wurde, war ich neugierig: 23 bis 26% THC in einer Autoflower ist nicht alltäglich, und ich wollte sehen ob das in der Praxis stimmt.

**Warum Jealousy Auto?**

Ich habe Nando auf Telegram gefragt ob Jealousy Auto ScrOG-tauglich ist. Seine Antwort: ja, aber frühzeitig anfangen, spätestens Woche 3, und nicht zu aggressiv in der Entblätterung. Autos bestrafen Stress anders als Photos. Das wusste ich, aber gut dass er's bestätigt hat.

**ScrOG-Aufbau**

Netz gespannt in 30 cm Höhe ab Topfrand. Haupttrieb in Woche 3 durch das Netz geführt und befestigt. Ab Woche 4 alle Seitentriebe ebenso, immer waagerecht. Die Pflanze hat das Netz bis Woche 5 gleichmäßig gefüllt.

**Feeding-Strategie in Coco**

EC: Start bei 0.6, linear auf 1.4 in der Hauptblüte, PK 13/14 ab Woche 6, Flush ab Tag 68 mit reinem Wasser. pH konstant bei 5.8 bis 6.0. Zweimal täglich bewässert, Ablauf immer kontrolliert.

**Blüte**

Woche 5 bis 7 war das Wachstum der Blüten beeindruckend: dichte, kompakte Buds, sattgrün mit weißen Pistillen, die sich langsam orange-amber verfärbten. Der Geruch war intensiv aber komplex. Fruchtig-süß auf einem erdigen, fast cremigen Untergrund.

**Ernte**

Tag 75, 112 Gramm getrocknet und gecured. Das Aroma nach dem Curing ist noch intensiver als in der Blüte. Der Effekt: euphorisch am Anfang, dann körperbetont entspannend. Kein Strain für einen entspannten Abend vor dem Fernseher. Eher für Leute die wissen was sie tun.

Straight Autos Jealousy Auto hat die Erwartung erfüllt. Gutes Terpenprofil, stabiler Phänotyp. Kommt wieder ins Repertoire.`,
  },
  {
    slug: 'cereal-milk-sarah-muenster',
    autor: 'Sarah V.',
    ort: 'Münster, Nordrhein-Westfalen',
    datum: '17. Juni 2026',
    dateISO: '2026-06-17',
    strain: 'Cereal Milk Auto',
    strainSlug: 'cereal-milk',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Zweit-Grow', 'Limited Drop'],
    setup: {
      zelt: '60×60×140 cm',
      licht: 'Mars Hydro TS1000 · 150W',
      topf: '11 Liter · Fabric Pot',
      substrat: 'Biobizz Light Mix + 10% Perlite',
      duenger: 'Biobizz BioGrow + BioBloom',
    },
    ergebnis: {
      ertrag: '57g',
      dauer: '70 Tage',
      hoehe: '52 cm',
    },
    excerpt: 'Cereal Milk Auto war mein erster Limited Drop von Straight Autos. 57g aus einem kleinen 60er Zelt unter 150W. Das Profil ist außergewöhnlich: cremig, süßlich, mit einer leichten Getreidenote. Zweiter Grow, erstes Mal so eine besondere Sorte.',
    content: `Cereal Milk war ein Limited Drop. Als Nando ankündigte, dass noch ein paar Packs verfügbar sind, habe ich nicht lange überlegt. Das ist jetzt mein zweiter Grow insgesamt, und ich wollte etwas Besonderes ausprobieren.

**Die Entscheidung**

Mein erstes Mal war Blueberry Auto, eine sichere Wahl für Anfänger. Cereal Milk ist komplizierter, und ich habe Nando ehrlich gefragt ob ich als Zweit-Growerin damit umgehen kann. Seine Antwort: "Wenn du auf den pH achtest und nicht überwässerst, schaffst du das. Cereal Milk ist stabiler als ihr Ruf." Okay dann.

**Kleines Setup, kleine Erwartungen**

60er Zelt, 150W, 11 Liter Fabric Pot. Das ist nicht das Setup für Rekorderträge. Ich habe entsprechende Erwartungen. Aber das Terpenprofil interessiert mich mehr als die Grammzahl.

Keimung in 30 Stunden. Die Pflanze war von Anfang an kompakter und dichter als meine Blueberry davor. In Woche 3 erste Blütenansätze, in Woche 5 war die Blüte voll da.

**Das Profil**

Der Geruch in Woche 6 war unerwartet: nicht fruchtig, nicht erdig. Eher cremig-süßlich, fast wie Milchschokolade mit einem getreideartigen Unterton. Ich habe versucht es zu beschreiben und bin auf "Cornflakes-Milch am Morgen" gekommen. Das klingt seltsam aber trifft es gut.

**Ernte & Fazit**

Tag 70, 57 Gramm. Für ein 60er Zelt mit 150W ist das ein ordentliches Ergebnis. Das Aroma nach dem Curing ist das beste was ich bisher gezogen habe. Der Effekt ist ausgewogen: leicht euphorisch, entspannend, kein Sofa-Lock.

Nächster Grow: Jealousy Auto oder Permanent Marker. Straight Autos Limited Drops sind es wert, schnell zu sein.`,
  },
  {
    slug: 'blue-cheese-marcus-leipzig',
    autor: 'Marcus F.',
    ort: 'Leipzig, Sachsen',
    datum: '15. Juni 2026',
    dateISO: '2026-06-15',
    strain: 'Blue Cheese Auto',
    strainSlug: 'blue-cheese',
    tags: ['Autoflower', 'Indoor', 'Erde', 'Dritter Grow'],
    setup: {
      zelt: '80×80×180 cm',
      licht: 'Spider Farmer SE3000 · 300W',
      topf: '13 Liter · Fabric Pot',
      substrat: 'Plagron Royal Mix',
      duenger: 'Plagron Alga Bloom + Green Sensation',
    },
    ergebnis: {
      ertrag: '83g',
      dauer: '72 Tage',
      hoehe: '65 cm',
    },
    excerpt: 'Blue Cheese Auto, dritter Grow. 83g unter 300W in 72 Tagen. Der Strain hat mich überrascht: stabiler als erwartet, schönes klassisches Blue-Cheese-Profil. Nando hat den richtigen Substrat-Tipp gegeben.',
    content: `Dritter Grow. Ich wollte mal etwas "Klassisches" probieren, eine Sorte mit Geschichte. Blue Cheese hat Tradition, und ich war gespannt ob die Auto-Version das Profil trifft.

**Vor dem Kauf**

Nando kurz auf Telegram angeschrieben: "Wie verhält sich Blue Cheese Auto in Plagron Royal Mix? Zu nährstoffreich?" Antwort: "Royal Mix ist gut, aber 60% Dünger-Dosierung, nicht voll. Erste vier Wochen ohne Zusatzdünger." Das war der richtige Rat.

**Setup**

80er Zelt, Spider Farmer SE3000 (300W effektiv). 13 Liter Fabric Pot. Plagron Royal Mix, Alga Bloom ab Woche 4, Green Sensation in der Hauptblüte als Booster.

Keimung 24 Stunden. Die Blue Cheese Auto wächst gleichmäßig, eher kompakt. In Woche 2 bis 4 konstantes Wachstum ohne Überraschungen. Erste Blütenansätze Woche 3, Ende.

**Blüte**

Ab Woche 5 nahm das Aroma zu: ein klassisches erdiges Käse-Profil, aber mit einer süßlichen Note die man eher von Blueberry-Kreuzungen kennt. Ich hatte erwartet, dass es intensiver riecht, aber der Charakter war klar erkennbar.

Woche 8 erste Trichom-Kontrolle: viele milchige, wenige bernstein. Ich habe noch eine Woche gewartet.

**Ernte**

Tag 72, 83 Gramm getrocknet. Gut für ein 80er Zelt, solide Leistung. Das Aroma nach dem Curing ist das Beste: cremig-erdig mit Blaubeere-Unterton und dem charakteristischen Blue-Cheese-Kick. Der Effekt: entspannend, körperbetont, aber ohne Sofa-Lock.

Straight Autos Blue Cheese Auto: solide, ehrliche Sorte. Kein Hype, keine Überraschungen. Macht was sie soll. Kommt wieder.`,
  },
]

export function getReportBySlug(slug: string): Report | undefined {
  return reports.find(r => r.slug === slug)
}

export function getReportsByStrainSlug(strainSlug: string): Report[] {
  return reports.filter(r => r.strainSlug === strainSlug)
}
