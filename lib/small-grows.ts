export interface SmallGrowReport {
  slug: string
  autor: string
  region: string
  strainName: string
  strainNames?: string[]
  anzahlPflanzen: number
  zelt: string
  licht: string
  ertragProPflanze: string[]
  ertragGesamt: string
  dauer: string
  fehler?: string
  story: string
  gelerntes: string
  datum: string
  dateISO: string
}

export const smallGrows: SmallGrowReport[] = [
  {
    slug: 'fabian-koeln-2-pflanzen-80er-zelt',
    autor: 'Fabian W.',
    region: 'Köln, NRW',
    strainName: 'Gorilla Skittlez Auto + Gelato Auto',
    strainNames: ['gorilla-skittlez', 'gelato'],
    anzahlPflanzen: 2,
    zelt: '80x80x180 Zelt',
    licht: 'Mars Hydro SP250',
    ertragProPflanze: ['44g', '58g'],
    ertragGesamt: '102g',
    dauer: '65 Tage',
    fehler: 'Zu früh mit Dünger angefangen, Woche 2 schon Biobizz Grow gegeben',
    story: `Ich hab mit zwei Pflanzen angefangen weil ich nicht gleich alles riskieren wollte. Gorilla Skittlez und Gelato Auto, beide gleichzeitig rein. Mein Zelt steht in der Abstellkammer, das Setup ist überschaubar, Mars Hydro SP250 und fertig. Die ersten zehn Tage hab ich die Keimlinge auf der Fensterbank angezogen, dann ins Zelt.

Fehler Nummer eins: ich hab in Woche 2 schon mit Biobizz Grow angefangen. Zu früh. Die Gorilla hat ein bisschen gezickt, die Spitzen haben sich leicht gerollt. Ich hab den Fehler schnell erkannt und bin auf pures Wasser zurück. Ab Woche 3 war wieder alles normal.

Die Gelato hat dagegen von Anfang an sehr entspannt reagiert. Ich glaub das ist einfach eine dankbarere Sorte für Anfänger. Ernte bei Tag 65: Gorilla 44 Gramm, Gelato 58 Gramm. Das ist kein Rekord aber das war mein erster Grow und ich hab sofort kapiert wie das Prinzip funktioniert.`,
    gelerntes: 'Autoflower brauchen in den ersten zwei Wochen fast gar keinen Dünger. Plagron Light Mix reicht vollkommen, da sind genug Nährstoffe drin. Weniger ist mehr, gerade am Anfang.',
    datum: '14. Juni 2026',
    dateISO: '2026-06-14',
  },
  {
    slug: 'anna-graz-2-pflanzen-balkon',
    autor: 'Anna S.',
    region: 'Graz, AT',
    strainName: 'Blueberry Auto',
    strainNames: ['blueberry'],
    anzahlPflanzen: 2,
    zelt: 'Suedbalkon, 12-Liter-Töpfe',
    licht: 'Nur Sonnenlicht',
    ertragProPflanze: ['27g', '34g'],
    ertragGesamt: '61g',
    dauer: '74 Tage',
    fehler: 'September zu wenig direkte Sonne, hätte früher anbauen sollen',
    story: `Ich wollte es so einfach wie möglich halten. Kein Zelt, keine Lampe, einfach zwei Töpfe auf dem Balkon und schauen was passiert. Blueberry Auto, beide aus demselben Pack.

Juli war perfekt, die Pflanzen sind so schnell gewachsen dass ich kaum hinterhergekuckt hab. August war noch gut, aber September hat mich kalt erwischt. Der Balkon bekommt ab September viel weniger Sonne, die Buds haben sich nicht mehr so vollständig entwickelt wie ich es mir erhofft hatte.

Trotzdem: 61 Gramm von zwei Pflanzen ohne ein einziges technisches Gerät. Eine Pflanze hat 27 Gramm gebracht, die andere 34. Der Blueberry-Geschmack war trotz allem überzeugend.`,
    gelerntes: 'Outdoor und Balkon in Mitteleuropa: lieber Ende April oder Mai starten damit die Pflanze die starken Sommermonate komplett mitnimmt. Im September kann das Licht schon zu schwach werden für eine volle Blüte.',
    datum: '17. Juni 2026',
    dateISO: '2026-06-17',
  },
  {
    slug: 'tobias-berlin-3-pflanzen-gorilla',
    autor: 'Tobias R.',
    region: 'Berlin',
    strainName: 'Gorilla Skittlez Auto',
    strainNames: ['gorilla-skittlez'],
    anzahlPflanzen: 3,
    zelt: '80x80x160 Zelt',
    licht: 'ViparSpectra XS2000',
    ertragProPflanze: ['58g', '71g', '64g'],
    ertragGesamt: '193g',
    dauer: '63 Tage',
    fehler: 'Stickstoffmangel Woche 4, Blätter gelb, hab zu lange gewartet bevor ich gefragt hab',
    story: `Drei Pflanzen in einem 80er Zelt, das ist etwas eng aber machbar. Ich hab alle drei Gorilla Skittlez Auto gleichzeitig angebaut damit ich das Ergebnis gut vergleichen kann. In Woche 4 haben zwei der drei Pflanzen angefangen die unteren Blätter zu vergilben. Ich hab erstmal zwei Tage lang Fotos gemacht und gegoogelt, aber Google ist keine große Hilfe wenn man nicht genau weiß was man sucht.

Dann hab ich im Straight Autos Discord gefragt und Fotos reingestellt. Innerhalb von ein paar Stunden war klar: Stickstoffmangel, wahrscheinlich weil ich mit Plagron Light Mix angefangen hab und der nach vier Wochen leer ist. Ich hab auf Biobizz Grow gewechselt und die Pflanzen haben innerhalb von wenigen Tagen wieder grün aufgeholt.

Ernte bei Tag 63: 58, 71 und 64 Gramm. Die mittlere Pflanze die etwas mehr Platz hatte ist die Stärkste geworden. Insgesamt 193 Gramm von drei Pflanzen, das hat mich ehrlich gesagt überrascht.`,
    gelerntes: 'Früher fragen ist immer besser als warten und beobachten. Die Community im Discord hat das in einer Stunde gelöst was mir zwei Tage Google-Suche nicht gebracht hat.',
    datum: '11. Juni 2026',
    dateISO: '2026-06-11',
  },
  {
    slug: 'maja-zuerich-2-pflanzen-fensterbank',
    autor: 'Maja K.',
    region: 'Zürich, CH',
    strainName: 'Lemon Cherry Gelato Auto + Gelato Auto',
    strainNames: ['lemon-cherry-gelato', 'gelato'],
    anzahlPflanzen: 2,
    zelt: 'Fensterbank, keine Kunstlicht',
    licht: 'Nur Sonnenlicht (Südfenster)',
    ertragProPflanze: ['19g', '23g'],
    ertragGesamt: '42g',
    dauer: '71 Tage',
    fehler: 'Fensterbank gibt zu wenig Licht für gute Erträge',
    story: `Ich war ehrlich gesagt nicht bereit für ein ganzes Zelt-Setup. Ich wollte einfach mal schauen ob ich eine Pflanze am Leben halten kann, und ob Autoflower wirklich so unkompliziert sind wie alle sagen.

Lemon Cherry Gelato und Gelato Auto, beide aufs Südfenster gestellt, keine Lampe, kein Zelt, nur Töpfe und Erde. Das Wachstum war langsamer als alles was ich online gesehen hatte aber die Pflanzen sind tatsächlich geblüht. Das war für mich schon eine Überraschung.

42 Gramm total ist nicht viel, das ist mir klar. Und der Unterschied zwischen den beiden war spürbar: die Gelato hat sich minimal besser entwickelt als die LCG. Aber das Ziel war nicht der Rekord, das Ziel war zu verstehen wie das Ganze funktioniert. Das hat geklappt.`,
    gelerntes: 'Für wirklich gute Erträge braucht es echte Wachstumsbeleuchtung oder mindestens einen sehr sonnigen Außenbereich. Fensterbank reicht für ein erstes Experiment, aber mehr auch nicht.',
    datum: '9. Juni 2026',
    dateISO: '2026-06-09',
  },
  {
    slug: 'stefan-wien-3-pflanzen-kleiderschrank',
    autor: 'Stefan M.',
    region: 'Wien, AT',
    strainName: 'Gorilla Skittlez, GSC + Blueberry Auto',
    strainNames: ['gorilla-skittlez', 'girl-scout-cookies', 'blueberry'],
    anzahlPflanzen: 3,
    zelt: 'Umgebauter Kleiderschrank (60x60x170)',
    licht: 'Sonlux 150W LED',
    ertragProPflanze: ['52g', '47g', '38g'],
    ertragGesamt: '137g',
    dauer: '67 Tage',
    fehler: 'Hitzeproblem im Sommer, Temperatur zeitweise 32 Grad',
    story: `Der Kleiderschrank hat schon bessere Zeiten gesehen. Ich hab ihn komplett leergeräumt, eine billige 150W LED drangehängt und drei Töpfe reingestellt. Das war mein erstes Setup und es hat funktioniert, auch wenn nicht alles rund gelaufen ist.

Der Sommer in Wien war dieses Jahr brutal warm. Ende Juli hatte ich zeitweise 32 Grad im Schrank, das war definitiv zu viel. Die Gorilla Skittlez hat gut mitgemacht aber die Blueberry hat merklich gelitten. Ich hab einen alten Laptop-Ventilator reingestellt und ab dann war die Temperatur zumindest auf 28 Grad runter.

Am Ende: Gorilla 52 Gramm, GSC 47 Gramm, Blueberry 38 Gramm. Die Blueberry war von der Hitze gezeichnet aber hat trotzdem etwas gebracht. Das Ergebnis hat mich motiviert, als nächstes werd ich mehr auf die Temperatur achten.`,
    gelerntes: 'Temperatur über 30 Grad macht Autoflower sehr zu schaffen. Ein günstiger Ventilator oder ein Inline-Lüfter ist kein Luxus sondern Pflicht, gerade in einem kleinen geschlossenen Setup im Sommer.',
    datum: '16. Juni 2026',
    dateISO: '2026-06-16',
  },
  {
    slug: 'lukas-frankfurt-2-pflanzen-amnesia',
    autor: 'Lukas F.',
    region: 'Frankfurt, Hessen',
    strainName: 'Amnesia Auto',
    strainNames: ['amnesia'],
    anzahlPflanzen: 2,
    zelt: '60x60x140 Zelt',
    licht: 'ViparSpectra P600',
    ertragProPflanze: ['38g', '44g'],
    ertragGesamt: '82g',
    dauer: '70 Tage',
    fehler: 'Zu wenig Wasser in der ersten Woche, Erde war manchmal zu trocken',
    story: `Ich hab mich von Anfang an für Amnesia Auto entschieden weil mich der Sativa-Charakter interessiert hat, also eine etwas ungewöhnliche Wahl für den ersten Grow. Zwei Pflanzen, 60er Zelt, P600 drüber.

Die erste Woche war holprig, ich hab die Pflanzen zu selten gegossen weil ich Angst vor Übergiessen hatte. Die Erde war manchmal zu trocken. Jetzt weiß ich dass Autoflower regelmäßiges Gießen brauchen und der Fingertest der beste Weg ist, zwei Zentimeter Erde trocken, dann gießen.

Ab Woche 3 hab ich den Rhythmus gefunden und danach war der Grow relativ unkompliziert. Die Amnesia braucht etwas länger als andere Autos, 70 Tage, das ist normal für eine Sativa-lastige Sorte. 38 und 44 Gramm pro Pflanze. Für mich ist das ein guter Start.`,
    gelerntes: 'Der Fingertest beim Gießen ist das Wichtigste was man lernen kann. Zwei Zentimeter Erde oben trocken, dann gießen. Kein Gießplan, kein starres Schema, einfach schauen und reagieren.',
    datum: '13. Juni 2026',
    dateISO: '2026-06-13',
  },
]
