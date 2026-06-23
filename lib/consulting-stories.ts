export interface ConsultingStory {
  id: number
  name: string
  location: string
  typ: 'Grow-Analyse' | 'Problem-Rettung' | 'Setup-Planung' | 'Nährstoff-Plan' | 'Stammbaum-Check'
  story: string
  ergebnis: string
  datum: string
  dateISO: string
}

export const consultingStories: ConsultingStory[] = [
  {
    id: 1,
    name: 'Marc D.',
    location: 'München, DE',
    typ: 'Problem-Rettung',
    story: `Ich hatte keine Samen von Straight Autos, aber meine Gorilla Glue aus einer anderen Quelle hat in Woche 5 komische gelbe Blätter entwickelt. Ich hab überall gegoogelt, konnte aber nicht sagen ob das ein Mangel ist, ob der pH stimmt oder ob ich zu viel gegossen hab.

Dann hab ich einfach im Straight Autos Discord gefragt und Fotos reingestellt. Nando hat sich das angeschaut und sofort geantwortet: pH-Problem, wahrscheinlich zu sauer. Er hat mir erklärt was ich messen soll und wie ich korrigiere. Keine Umschweife, keine Theorie, einfach direkte Anweisung.

Drei Tage später waren die neuen Blätter wieder normal grün. Die Pflanze ist gerettet worden ohne dass ich auch nur einen Samen von Straight Autos gekauft hab.`,
    ergebnis: 'Pflanze gerettet, pH auf 6.2 korrigiert, Ernte 71g',
    datum: '5. Juni 2026',
    dateISO: '2026-06-05',
  },
  {
    id: 2,
    name: 'Sandra B.',
    location: 'Hamburg, DE',
    typ: 'Setup-Planung',
    story: `Ich wollte mit Indoor-Growing anfangen und hatte keine Ahnung von Zelten, Lampen, Substraten. Budget: circa 300 Euro für alles zusammen. Ich hab Nando meine Situation beschrieben, ohne irgendetwas zu kaufen.

Er hat mir erklärt was mit 300 Euro realistisch ist: ein 60er oder 80er Zelt, welche LED-Watt sinnvoll sind, welches Substrat für Einsteiger funktioniert und was man weglassen kann. Er hat auch konkret gesagt welche Kombinationen er nicht empfehlen würde und warum.

Das hat mir nach eigener Einschätzung mindestens 200 Euro an Fehlkäufen erspart. Mein erstes Setup war von Anfang an vernünftig. Die Samen für den ersten Grow hab ich dann natürlich bei Straight Autos geholt.`,
    ergebnis: 'Setup mit 280€ aufgebaut, erster Grow 94g von 2 Pflanzen',
    datum: '3. Juni 2026',
    dateISO: '2026-06-03',
  },
  {
    id: 3,
    name: 'Florian A.',
    location: 'Bern, CH',
    typ: 'Stammbaum-Check',
    story: `Ich interessiere mich für Genetik, nicht nur für den Grow selbst. Ich hab Nando gefragt ob er mir die Lineage einer seiner Limited-Drop-Strains erklären kann, woher die Mutterpflanzen stammen, welchen Ruderalis-Anteil sie hat und wie sich das auf den Phänotyp auswirkt.

Was ich erwartet hab: eine kurze Antwort mit drei Sätzen. Was ich bekommen hab: eine echte Analyse mit Background zu den Elternstrains, Erklärung warum bestimmte Eigenschaften dominant werden und was das für Klima und Substrat bedeutet.

Das ist Fachwissen das man sonst nirgendwo so direkt bekommt. Ob von einem Saatgut-Händler aus dem Internet oder aus einem Forum. Nando weiß was er angebaut hat und warum.`,
    ergebnis: 'Genetik-Analyse erhalten, direkt danach Pack bestellt',
    datum: '8. Juni 2026',
    dateISO: '2026-06-08',
  },
  {
    id: 4,
    name: 'Katharina P.',
    location: 'Leipzig, DE',
    typ: 'Nährstoff-Plan',
    story: `Ich hatte einen laufenden Grow mit Coco-Substrat und war mit meinem Nährstoffplan nicht zufrieden. Die Pflanzen haben gewachsen aber irgendwie nicht so wie ich es erwartet hatte. Ich hab Nando gebeten meinen aktuellen Plan anzuschauen, obwohl die Samen nicht von ihm stammten.

Er hat sich meinen Zeitplan angeschaut, nach meinen EC-Werten und der Wassertemperatur gefragt und dann den Plan Woche für Woche überarbeitet. Konkret, mit Zahlen. Was ich in welcher Woche geben soll, was ich weglassen kann.

Der Grow danach war messbar besser. Ich hab das erste Mal Buds gehabt die wirklich so dicht waren wie ich sie mir vorgestellt hatte.`,
    ergebnis: 'Nährstoffplan neu erstellt, nächster Grow 40% mehr Ertrag',
    datum: '7. Juni 2026',
    dateISO: '2026-06-07',
  },
  {
    id: 5,
    name: 'David L.',
    location: 'Amsterdam, NL',
    typ: 'Problem-Rettung',
    story: `Botrytis in Woche 9. Für jeden Outdoor-Grower ein Albtraum. Ich hab Fotos gemacht und sofort im Discord gepostet, weil ich nicht wusste ob ich sofort ernten soll oder noch warten kann.

Nando hat die Fotos angeschaut und innerhalb von einer Stunde geantwortet: befallene Bereiche sofort raus, Luftzirkulation erhöhen, Ernte in spätestens 3 Tagen wenn kein weiterer Fortschritt. Keine langen Erklärungen, einfach was zu tun ist.

Ich hab alles so gemacht wie er gesagt hat und einen Großteil der Ernte gerettet. Ohne diese schnelle Einschätzung hätte ich wahrscheinlich noch eine Woche gewartet und die Hälfte verloren.`,
    ergebnis: 'Ernte zu 80% gerettet, Schimmelverlust minimal gehalten',
    datum: '10. Juni 2026',
    dateISO: '2026-06-10',
  },
]
