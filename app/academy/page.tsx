import Link from 'next/link'
import MasterclassSection from '@/components/MasterclassSection'

const BASE = 'https://straight-autos.vercel.app'

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Academy & Masterclass', item: `${BASE}/academy` },
  ],
}

const courseJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Straight Autos Academy – Autoflower Grow Masterclass',
  description: 'Strukturierter Online-Kurs zum Autoflower-Anbau. 5 Levels vom Anfänger bis Profi: Basics, Fortgeschritten, Profi-Level, Problemlösung, Technik. Inklusive 1:1 Beratung durch Gypsynando und Geld-zurück-Garantie.',
  provider: {
    '@type': 'Organization',
    name: 'Straight Autos',
    url: BASE,
    sameAs: ['https://www.instagram.com/straightautos_gypsynando'],
  },
  instructor: {
    '@type': 'Person',
    name: 'Gypsynando',
    url: `${BASE}/about`,
    sameAs: ['https://www.instagram.com/straightautos_gypsynando', 'https://t.me/straightnando'],
  },
  url: `${BASE}/academy`,
  image: `${BASE}/real-logo-v2.jpg`,
  inLanguage: 'de',
  courseMode: 'online',
  hasCourseInstance: [
    {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseSchedule: { '@type': 'Schedule', repeatFrequency: 'monthly', byMonth: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    },
  ],
  offers: {
    '@type': 'Offer',
    url: `${BASE}/academy`,
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
    validFrom: '2026-01-01',
  },
  educationalLevel: 'Anfänger bis Profi',
  teaches: [
    'Autoflower Cannabis anbauen',
    'Keimung und Sämlingsphase',
    'Substrat, pH-Wert, Bewässerung',
    'Licht-Optimierung und VPD',
    'Nährstoffpläne',
    'LST Training und SCROG',
    'Ernte, Trocknung und Curing',
    'Fehler erkennen und beheben',
  ],
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Was lerne ich in der Straight Autos Academy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Die Academy deckt alle wichtigen Themen des Autoflower-Grows ab: Grundlagen (Genetik, Keimung, Substrat), Setup (Licht, Töpfe, Klima), Nährstoffe & Bewässerung, Training-Methoden (LST, Defoliation), Ernte, Trocknung & Curing sowie häufige Fehler und deren Behebung. 5 strukturierte Level vom Anfänger bis zum Profi.',
      },
    },
    {
      '@type': 'Question',
      name: 'Für wen ist die Straight Autos Academy geeignet?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Die Academy richtet sich an alle Grower, vom absoluten Anfänger (noch nie eine Pflanze gezogen) bis zum erfahrenen Grower, der spezifische Techniken optimieren möchte. Jedes Level ist separat buchbar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Gibt es eine Geld-zurück-Garantie?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja. Alle Academy-Pakete haben eine 30-Tage-Geld-zurück-Garantie. Wenn du nicht zufrieden bist, bekommst du deinen vollen Betrag erstattet. Kein Wenn und Aber.',
      },
    },
    {
      '@type': 'Question',
      name: 'Gibt es einen kostenlosen Kurs zum Reinschnuppern?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja. Einmal pro Monat bietet Straight Autos einen kostenlosen Schnupperkurs an. Keine Kreditkarte, keine automatische Verlängerung. Einfach mitmachen und schauen ob die Academy das Richtige für dich ist.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was unterscheidet die Academy von kostenlosen YouTube-Videos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'YouTube gibt generische Tipps. Die Straight Autos Academy gibt dir strukturiertes, levelbasiertes Wissen kombiniert mit 1:1-Beratung durch Nando, zugeschnitten auf dein Setup, deine Sorte, dein Substrat. Plus: Community, Notfall-Support und echte Anbauberichte aus der Praxis.',
      },
    },
    {
      '@type': 'Question',
      name: 'Warum sind Autoflowers anders als photoperiodische Pflanzen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Autoflowers blühen unabhängig vom Lichtzyklus, sie wechseln nach 3–4 Wochen automatisch in die Blüte. Das macht sie schneller (60–90 Tage Gesamtzyklus), platzsparender und einfacher für Anfänger. Allerdings reagieren sie sensibler auf Stress (kein Recover-Fenster wie bei Photoperiodischen), weshalb schonende Techniken (LST statt Topping) bevorzugt werden.',
      },
    },
  ],
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Autoflower Grow Guide: Von der Keimung bis zur Ernte | Straight Autos Academy',
  description:
    'Vollständiger Leitfaden für den Autoflower-Anbau: Genetik-Grundlagen, Keimung, Substrat, Licht, Nährstoffe, LST-Training, Ernte, Trocknung und Curing. Strukturierte Lernmodule von Straight Autos.',
  author: { '@type': 'Person', name: 'Gypsynando', url: 'https://straight-autos.vercel.app/about' },
  publisher: {
    '@type': 'Organization',
    name: 'Straight Autos by Gypsynando',
    logo: { '@type': 'ImageObject', url: 'https://straight-autos.vercel.app/real-logo-v2.jpg' },
  },
  url: 'https://straight-autos.vercel.app/academy',
  datePublished: '2026-06-20',
  dateModified: '2026-06-20',
  image: 'https://straight-autos.vercel.app/real-logo-v2.jpg',
  inLanguage: 'de',
  keywords:
    'autoflower anbau, cannabis grow guide, keimung, lst training, ernte trocknung, autoflower grundlagen',
}

export const metadata = {
  title: { absolute: 'Grow Masterclass – Autoflower Cannabis anbauen lernen | Straight Autos Academy' },
  description:
    'Autoflower Grow Masterclass von Straight Autos: Von Keimung bis Ernte, 5 Levels, 1:1 Beratung durch Gypsynando. Cannabis Samen Anbau Tipps, Licht-Optimierung, LST-Training, Fehler vermeiden. 30-Tage Geld-zurück-Garantie.',
  keywords:
    'grow masterclass, autoflower grow lernen, cannabis anbau kurs, autoflower anbauen hilfe, cannabis samen anbau tipps, straight autos academy, autoflower grundlagen, keimung cannabis, lst training autoflower, ernte trocknung curing, grow kurs online',
  alternates: { canonical: `${BASE}/academy` },
  openGraph: {
    title: 'Grow Masterclass – Autoflower Cannabis anbauen | Straight Autos Academy',
    description:
      'Grow Masterclass: Von Basics bis Profi-Level. Keimung, Licht, Nährstoffe, LST, Ernte. 5 Levels, 1:1 Beratung, 30-Tage Geld-zurück-Garantie.',
    url: `${BASE}/academy`,
    type: 'website',
    locale: 'de_DE',
    images: [
      {
        url: `${BASE}/real-logo-v2.jpg`,
        width: 850,
        height: 1000,
        alt: 'Straight Autos Academy – Grow Masterclass',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grow Masterclass – Autoflower Cannabis anbauen | Straight Autos',
    description: 'Grow Masterclass: 5 Levels, 1:1 Beratung durch Gypsynando. Autoflower von A–Z lernen, 30-Tage Garantie.',
    images: [`${BASE}/real-logo-v2.jpg`],
  },
}

// ─── DATA ───────────────────────────────────────────────────────────────────

const levels = [
  {
    num: '01',
    label: 'Basics',
    sub: 'Für Einsteiger',
    icon: '🌱',
    color: '#4a9',
    topics: [
      'Was sind Autoflower-Pflanzen?',
      'Grundlagen der Keimung',
      'Einfaches Indoor-Setup',
      'Erde, pH-Wert, Bewässerung',
      'Dein erster Grow Step-by-Step',
    ],
  },
  {
    num: '02',
    label: 'Fortgeschritten',
    sub: 'Verbessere dein Setup',
    icon: '📈',
    color: '#58a',
    topics: [
      'Nährstoffpläne & EC-Wert',
      'Training-Methoden (LST, Topping)',
      'VPD & Klimasteuerung',
      'Beleuchtungsoptimierung',
      'Hydroponics-Grundlagen',
    ],
  },
  {
    num: '03',
    label: 'Profi-Level',
    sub: 'Maximiere deinen Ertrag',
    icon: '🏆',
    color: '#E0B23A',
    topics: [
      'SCROG & SOG Techniken',
      'Fortgeschrittene Nährstoff-Protokolle',
      'Automated Growing Systems',
      'CO₂-Anreicherung',
      'Maximale Ertragsoptimierung',
    ],
  },
  {
    num: '04',
    label: 'Probleme',
    sub: 'Lösungen & Hilfe',
    icon: '🔧',
    color: '#e74',
    topics: [
      'Nährstoffmangel erkennen & beheben',
      'Schädlinge & Krankheiten',
      'Root Zone Probleme',
      'Lichtverbrennungen & Hitzestress',
      'Rettung von sterbenden Pflanzen',
    ],
  },
  {
    num: '05',
    label: 'Technik',
    sub: 'Equipment & Tools',
    icon: '⚙️',
    color: '#a58',
    topics: [
      'LED vs. HPS vs. CMH',
      'Belüftungs- & Filtersysteme',
      'Grow Controller & Automatisierung',
      'Messgeräte & Monitoring',
      'Setup-Kosten & Wirtschaftlichkeit',
    ],
  },
]

const masterclassTiers = [
  {
    name: 'Anfänger',
    icon: '🌱',
    price: '49',
    desc: 'Perfekt für den ersten Grow. Alle Basics, klar erklärt.',
    features: ['5 Video-Module', 'PDF-Leitfäden', 'Community-Zugang', '30 Tage Geld-zurück'],
    highlight: false,
  },
  {
    name: 'Fortgeschritten',
    icon: '🔥',
    price: '99',
    desc: 'Für Grower die ihre Ergebnisse auf das nächste Level heben wollen.',
    features: [
      '12 Video-Module',
      'Live Q&A monatlich',
      '1× Consulting-Session',
      '30 Tage Geld-zurück',
      'Exklusiver Discord-Kanal',
    ],
    highlight: true,
  },
  {
    name: 'Professionell',
    icon: '🏆',
    price: '199',
    desc: 'Das komplette Programm für ernsthafte Grower.',
    features: [
      'Alle Module (20+)',
      '4× 1:1 Coaching-Calls',
      'Individueller Grow-Plan',
      'Lebenslanger Zugang',
      '30 Tage Geld-zurück',
      'Priority-Support',
    ],
    highlight: false,
  },
]

// ─── LEARNING MODULES ────────────────────────────────────────────────────────

const modules = [
  {
    id: 'grundlagen',
    icon: '🧬',
    title: 'Autoflower-Grundlagen',
    badge: 'Modul 1 · Basics',
    badgeColor: '#4a9',
    intro:
      'Autoflowering Pflanzen sind eine Revolution im Cannabis-Anbau. Bevor dein erster Samen in die Erde geht, solltest du verstehen, was Autoflowers von photoperiodischen Sorten unterscheidet. Das ist entscheidend für deinen Erfolg als Grower.',
    sections: [
      {
        heading: 'Was ist ein Autoflower?',
        content: `Autoflowering Sorten blühen **unabhängig vom Lichtzyklus**. Während photoperiodische Pflanzen einen Wechsel auf 12/12 Stunden Licht/Dunkel brauchen, um in die Blüte zu wechseln, starten Autoflowers nach ca. 3–4 Wochen automatisch, dank ihrer Genetik aus Cannabis ruderalis, einer wilden Unterart aus Sibirien und Zentralasien.

Die wichtigsten Eigenschaften auf einen Blick:
- **Gesamtzyklus:** 60–85 Tage von Samen bis Ernte (vs. 100–140 Tage bei Photoperiodischen)
- **Lichtprogramm:** 18/6 oder 20/4 Stunden Licht, die ganze Zeit, keine Umstellung nötig
- **Wuchsgröße:** kompakter (50–120 cm), ideal für kleines Growzelt oder Balkon
- **Stressempfindlichkeit:** höher als bei Photos, kein langer Recover-Zeitraum`,
      },
      {
        heading: 'Ruderalis-Genetik & Moderne Hybriden',
        content: `Die ursprünglichen Ruderalis-Pflanzen waren klein und wenig potent. Durch jahrzehntelanges Kreuzungsprogramm (z. B. von Dutch Passion, Fast Buds, RQS) wurden Ruderalis-Gene mit Top-Indica- und Sativa-Sorten kombiniert. Das Ergebnis: moderne Autoflower-Hybriden mit bis zu 25 % THC, komplexen Terpen-Profilen und stabilen, reproduzierbaren Ergebnissen.

Straight Autos selektiert nur Genetiken aus bewährten, reproduzierbaren Linien, keine Single-Run-Phenos, nur stabile Mutterpflanzen mit konsistenten Phänotypen. Beispiele:
- **Gorilla Skittlez Auto** → Gorilla Glue × Skittlez × Ruderalis, kraftvoller Indica-Hybrid, bis 25 % THC
- **Super Silver Haze Auto** → Northern Lights × Haze × Skunk, Sativa-dominante Klassiker-Genetik
- **Gelato Auto** → Sunset Sherbet × Thin Mint GSC, cremig-süß, 22–24 % THC`,
      },
      {
        heading: 'Autoflower vs. Photoperiodisch: Wann welche Wahl?',
        content: `**Autoflower ist die richtige Wahl wenn du:**
- Schnelle, mehrere Ernten pro Jahr willst
- Wenig Platz hast (Zelt < 1 m², Balkon, Dachboden)
- Einsteiger bist und Einfachheit bevorzugst
- Mit einem festen 18/6 oder 20/4 Lichtzyklus arbeiten willst

**Photoperiodisch ist besser wenn du:**
- Maximale Erträge anstrebst und Platz keine Rolle spielt
- Klonieren und Mutterpflanzen halten willst
- Sehr anspruchsvolle Züchtungsprojekte planst

Für die meisten Hobby-Grower sind Autoflowers heute die erste Wahl. Die Qualität moderner Genetiken ist auf Augenhöhe mit den besten Photos.`,
      },
    ],
    strainLinks: [
      { slug: 'gorilla-skittlez', label: 'Gorilla Skittlez Auto' },
      { slug: 'super-silver-haze', label: 'Super Silver Haze Auto' },
      { slug: 'gelato', label: 'Gelato Auto' },
    ],
  },
  {
    id: 'keimung',
    icon: '💧',
    title: 'Keimung: Der richtige Start',
    badge: 'Modul 2 · Basics',
    badgeColor: '#4a9',
    intro:
      'Der wichtigste Moment im Grow-Zyklus: die Keimung. Ein schlechter Start kostet Wochen, ein guter Start ist der Grundstein für maximalen Ertrag. Hier lernst du die zuverlässigste Methode für Autoflower-Samen.',
    sections: [
      {
        heading: 'Die Glas-Wasser-Methode (empfohlen)',
        content: `Die einfachste und zuverlässigste Keimmethode, besonders für Autoflower-Samen:

**Was du brauchst:**
- Ein sauberes Glas mit lauwarmem Wasser (22–25 °C)
- pH-Wert des Wassers: 6,0–6,5
- Dunkler, warmer Ort (Schrank, über Heizkörper)

**Schritt für Schritt:**
1. Samen ins Wasser legen. Sie sinken nach 1–12 Stunden (schwimmende Samen sind meist noch keimfähig)
2. 12–24 Stunden im Glas lassen
3. Samenschale beginnt zu reißen, Keimwurzel (Taproot) wird sichtbar
4. **Spätestens nach 48 Stunden** transferieren, auch wenn kein Taproot sichtbar ist
5. Samen mit der Keimwurzel nach unten, 0,5–1 cm tief in angefeuchtetes Substrat setzen
6. Samen MIT einem feuchten Papiertuch bedecken, bis Cotyledonen auftauchen`,
      },
      {
        heading: 'Substrat & erster Topf',
        content: `**Für Autoflowers gilt: Direkt in den Endtopf.** Umtopfen stresst Autoflowers und kann Wochen kosten, die du dir bei einem 75-Tage-Zyklus nicht leisten kannst.

Optimales Startsubstrat:
- **Coco/Perlit-Mix (60/40):** top für Anfänger, gute Drainage, schwer zu überwässern, wenig Schädlingsrisiko
- **Leichte Erde (z. B. Biobizz Light Mix):** etwas nährstoffreicher, verzeihender bei pH-Schwankungen
- **pH-Ziel:** 5,8–6,2 (Coco) oder 6,0–6,5 (Erde)

**Topfgröße:** 11–15 L für die meisten Autoflowers. Zu klein (< 6 L) kostet Ertrag durch eingeschränkte Wurzelentwicklung.`,
      },
      {
        heading: 'Häufige Fehler bei der Keimung',
        content: `Diese Fehler passieren fast jedem Anfänger. Hier die wichtigsten:

❌ **Zu viel Wasser:** Samen mögen Feuchtigkeit, nicht Staunässe. Substrat sollte feucht sein wie ein ausgewrungener Schwamm.
❌ **Zu tief gepflanzt:** Mehr als 1–1,5 cm Tiefe verlängert die Keimzeit unnötig.
❌ **Kaltes Substrat:** Unter 20 °C keimen Samen sehr langsam oder gar nicht. Heizmatte nutzen.
❌ **Falscher pH-Wert:** pH unter 5,5 oder über 7,0 blockiert Nährstoffaufnahme von Anfang an.
❌ **Licht zu früh zu nah:** Cotyledonen-Phase braucht kein starkes Licht, 50–100 PPFD reicht.`,
      },
    ],
    strainLinks: [
      { slug: 'blueberry', label: 'Blueberry Auto (Anfänger)' },
      { slug: 'amnesia', label: 'Amnesia Auto (Anfänger)' },
    ],
  },
  {
    id: 'licht-topfe',
    icon: '💡',
    title: 'Licht & Töpfe: Setup richtig machen',
    badge: 'Modul 3 · Setup',
    badgeColor: '#58a',
    intro:
      'Licht ist das wichtigste Produktionsmittel deines Grows. Und der richtige Topf ist die Basis für gesunde Wurzeln. Hier bekommst du konkrete Empfehlungen, kein theoretisches Gelaber, sondern das, was wirklich funktioniert.',
    sections: [
      {
        heading: 'Licht: PPFD, DLI und was wirklich zählt',
        content: `**PPFD (Photosynthetic Photon Flux Density)** = Lichtmenge, die pro Sekunde auf deine Pflanzen trifft (µmol/m²/s). Das ist die einzige Zahl, die beim Licht wirklich zählt. Watt-Angaben auf LED-Verpackungen sind Marketing.

Zielwerte für Autoflowers:
- **Keimling/Cotyledon (Woche 1–2):** 100–200 PPFD
- **Vegetative Phase (Woche 2–4):** 400–600 PPFD
- **Blüte (Woche 4 bis Ernte):** 600–900 PPFD
- **Spät-Blüte (letzte 2–3 Wochen):** bis 1000 PPFD möglich, wenn VPD stimmt

**DLI (Daily Light Integral)** = PPFD × Lichtstunden × 0,0036. Ziel: 35–45 mol/m²/d für maximale Blüte. Mit 18h Licht und 700 PPFD erreichst du ~45 DLI. Perfekt.`,
      },
      {
        heading: 'LED, HPS oder CMH: Was passt zu dir?',
        content: `**LED (empfohlen für 90 % aller Grower):**
- Geringere Betriebskosten (50 % weniger Strom als HPS)
- Weniger Hitze → einfachere Klimakontrolle
- Vollspektrum → optimale Photosynthese in jeder Phase
- Empfehlung: Samsung LM301H-basierte Boards (z. B. Mars Hydro, Spider Farmer) für 1–4 m²

**HPS (High Pressure Sodium):**
- Bewährt seit 30 Jahren, gute Ergebnisse in der Blüte
- Günstig in der Anschaffung, teuer im Betrieb
- Hitze erfordert mehr Lüftungsaufwand
- Für Einsteiger ohne Lüftungserfahrung eher zweite Wahl

**CMH (Ceramic Metal Halide):**
- Exzellentes Spektrum, besonders für Terpen-Entwicklung
- Hohe Anschaffungskosten, mittlere Betriebskosten
- Profi-Wahl für kleine bis mittlere Setups

**Faustregel:** 200–250 echte Watt LED pro m² Zeltfläche (tatsächlicher Verbrauch, nicht "Equivalent"-Angaben).`,
      },
      {
        heading: 'Töpfe: Stoff, Plastik oder Air-Pots?',
        content: `**Fabric Pots (Stoff-Töpfe), empfohlen:**
Ermöglichen Air-Pruning der Wurzeln. Wurzelspitzen sterben beim Kontakt mit Luft ab, was zur Bildung dichterer Wurzelverzweigung führt. Ergebnis: größeres Wurzelvolumen, bessere Nährstoffaufnahme, schnellerer Wuchs.

Vorteile: bessere Drainage, keine Staunässe, leichter
Nachteil: trocknen schneller aus → häufigeres Wässern nötig

**Air-Pots:** ähnliches Prinzip wie Fabric, mit Löchern in der Seite. Sehr effektiv, aber aufwendiger zu handhaben.

**Klassische Plastik-Töpfe:** günstig, einfach, funktionieren. Etwas vorsichtiger beim Gießen (Staunässegefahr). Für Anfänger gut geeignet.

**Optimale Größen für Autoflowers:**
- Kompakte Sorten (bis 70 cm): 11 L
- Standard (70–100 cm): 15 L
- Großwüchsige Sorten: 20 L`,
      },
    ],
    strainLinks: [
      { slug: 'lemon-cherry-gelato', label: 'Lemon Cherry Gelato (High-Yield)' },
      { slug: 'permanent-marker', label: 'Permanent Marker Auto' },
    ],
  },
  {
    id: 'naehrstoffe',
    icon: '🌿',
    title: 'Nährstoffe & Bewässerung',
    badge: 'Modul 4 · Fortgeschritten',
    badgeColor: '#58a',
    intro:
      'Überdüngen ist der häufigste Fehler beim Autoflower-Grow. Autos brauchen weniger Nährstoffe als Photos, aber die richtigen zur richtigen Zeit. Hier lernst du, wie du deinen Grow-Plan strukturierst.',
    sections: [
      {
        heading: 'Makro- und Mikronährstoffe verstehen',
        content: `Cannabis braucht drei Hauptnährstoffe (**NPK**):
- **N (Stickstoff):** Blattmasse, Chlorophyll, vegetatives Wachstum. Hoch in Veg, runter in Blüte.
- **P (Phosphor):** Wurzelentwicklung, Blütenbildung, Energietransfer (ATP). Steigt in der Blüte.
- **K (Kalium):** Wasserregulation, Fotosynthese, Immunsystem. Konstant wichtig, steigt in Spät-Blüte.

Sekundärnährstoffe: **Calcium (Ca), Magnesium (Mg), Schwefel (S)**, besonders in Coco/Hydro wichtig.

Mikronährstoffe (Spuren): Eisen, Mangan, Zink, Bor, Kupfer, werden in kleinen Mengen aus Dünger und pH-korrektem Wasser aufgenommen.

**Wichtig:** In Coco sind keine Nährstoffe vorhanden, du musst von Anfang an düngen. In Erde (z. B. Light Mix) reichen die ersten 2–3 Wochen die enthaltenen Nährstoffe.`,
      },
      {
        heading: 'EC-Wert, pH und Bewässerungsplan',
        content: `**EC (Electrical Conductivity)** = Leitfähigkeit deines Gießwassers, misst die Nährstoffkonzentration.

Ziel-EC nach Wachstumsphase:
- **Woche 1–2 (Keimling):** 0,4–0,8 EC (kaum Nährstoffe)
- **Woche 3–4 (Veg):** 0,8–1,2 EC
- **Woche 5–8 (Früh-Blüte):** 1,2–1,6 EC
- **Woche 8–10 (Haupt-Blüte):** 1,4–1,8 EC
- **Letzte 2 Wochen (Flush):** <0,5 EC (reines Wasser)

**pH-Ziele:**
- Erde: 6,0–6,5
- Coco/Hydro: 5,8–6,2

Falscher pH blockiert Nährstoffaufnahme ("Nutrient Lockout"), die häufigste Ursache für Mangelerscheinungen.

**Bewässerungsregel:** Gegossen wird, wenn der Topf ~30 % des voll bewässerten Gewichts erreicht hat ("Lift-Methode"). Immer 10–20 % Abfluss anstreben um Salz-Akkumulation zu vermeiden.`,
      },
      {
        heading: 'Organisch vs. Mineralisch: Wann was sinnvoll ist',
        content: `**Mineralische Dünger (z. B. Canna, General Hydroponics, Plagron):**
- Sofort verfügbar für die Pflanze
- Präzise steuerbar über EC/pH
- Ideal für Coco und Hydro
- Erfordert mehr Aufmerksamkeit und regelmäßiges Monitoring

**Organische Dünger (z. B. Biobizz, Plagron Alga):**
- Wirken langsamer, aber nachhaltiger
- Fördern gesundes Bodenleben (Myzel, Bakterien)
- Weniger Überdüngungs-Risiko
- Ideal für Erde, weniger geeignet für Coco/Hydro

**Für Einsteiger empfehlen wir:** Erde + organischer Dünger. Etwas mehr Verzeihlichkeit, einfacher pH-Management, kein tägliches EC-Monitoring nötig.

Für maximale Kontrolle und Ertrag: Coco + mineralisch.`,
      },
    ],
    strainLinks: [
      { slug: 'girl-scout-cookies', label: 'Girl Scout Cookies Auto' },
      { slug: 'rainbow-sherbet', label: 'Rainbow Sherbet Auto' },
    ],
  },
  {
    id: 'lst-training',
    icon: '✂️',
    title: 'LST & Training für Autoflowers',
    badge: 'Modul 5 · Fortgeschritten',
    badgeColor: '#58a',
    intro:
      'Training ist der effektivste Weg, den Ertrag deiner Autoflower-Pflanzen zu maximieren, ohne mehr Licht, mehr Substrat oder mehr Platz. LST (Low Stress Training) ist die Nummer-1-Methode für Autos.',
    sections: [
      {
        heading: 'Warum Training bei Autoflowers anders funktioniert',
        content: `Photoperiodische Pflanzen erholen sich von Hochstress-Methoden wie Topping oder FIM in der verlängerten Vegetationsphase. Autoflowers haben diese Puffer-Zeit nicht, ihre Uhr tickt unaufhaltsam. Deswegen gilt:

**Für Autoflowers: Low Stress Training (LST) > High Stress Training (HST)**

Topping ist möglich (viele erfahrene Grower tun es), aber nur bei stabilen Genetiken und in Woche 2–3, nicht später. Bei empfindlicheren Sorten oder Anfängern: Finger weg und LST nutzen.

LST bringt bis zu **20–40 % mehr Ertrag** ohne Stressrisiko. Und das ist kein Marketing, das ist messbar in Community-Grow-Reports.`,
      },
      {
        heading: 'LST Step-by-Step: So geht\'s',
        content: `**Was du brauchst:** Sanfter Gartendraht, Schnürsenkel oder Yo-Yos; Clips oder kleine Haken am Topfrand.

**Timing:** Start in Woche 2–3, wenn 3–4 Internodien sichtbar sind.

**Schritt-für-Schritt:**
1. **Haupttrieb (Apikalmeristem) identifizieren**, das ist die Spitze, die normalerweise höher wächst als alles andere.
2. **Vorsichtig zur Seite biegen** (in Richtung des Topfrandes, 30–45° Winkel). Nicht knicken, biegen.
3. **Mit Clip oder Draht fixieren**, Ziel ist eine möglichst horizontale Wuchsrichtung.
4. **Seitentriebe aufstehen lassen**, sie wachsen nun als neue Haupttriebe nach oben (Canopy-Ausweitung).
5. **Täglich prüfen und anpassen**, Pflanzen wachsen schnell, neue Triebe brauchen neue Befestigung.
6. **Ergebnis:** flache, breite Canopy statt Tannenbaum. Mehr Licht erreicht mehr Knospen.`,
      },
      {
        heading: 'Defoliation & Lollipopping bei Autos',
        content: `**Defoliation (Entblättern):**
Strategisches Entfernen großer Fan-Leaves verbessert die Lichtpenetration in die tieferen Canopy-Bereiche. Bei Autoflowers: nur leichte Defoliation (max. 20–30 % der Blätter) und nur in der frühen Blüte (Woche 4–5). Nie später, die Pflanze braucht Blattmasse für die Zuckerproduktion in der Reifephase.

**Lollipopping:**
Entfernen von kleinen, schattigen Zweigen und Knospen im unteren Drittel der Pflanze. Lenkt die Energie in die oberen, belichteten Knospen. Sinnvoll ab Woche 5–6 der Blüte, wenn die unteren Knospen kaum Licht bekommen.

**Wann NICHT trainieren:**
- In der ersten Keimwoche
- Nach dem Umsetzen (kein Umtopfen bei Autos!)
- Bei sichtbaren Stresssymptomen (Blattvergilbung, Wachstumsstopp)
- In den letzten 3 Wochen vor der Ernte`,
      },
    ],
    strainLinks: [
      { slug: 'gorilla-skittlez', label: 'Gorilla Skittlez Auto' },
      { slug: 'mendo-juice', label: 'Mendo Juice Auto' },
    ],
    reportLinks: [{ slug: 'indoor-profi-ssh-philipp', label: 'Grow-Report: SSH 134g (Profi-LST)' }],
  },
  {
    id: 'ernte-trocknung',
    icon: '🌾',
    title: 'Ernte, Trocknung & Curing',
    badge: 'Modul 6 · Profi-Level',
    badgeColor: '#E0B23A',
    intro:
      'Die Ernte ist der Lohn deiner Arbeit. Aber der Weg vom Schnitt bis zum vollen Potenzial dauert noch Wochen. Trocknung und Curing sind entscheidend für Geschmack, Wirkung und Haltbarkeit. Hier lernst du es richtig.',
    sections: [
      {
        heading: 'Erntezeitpunkt bestimmen: Die Trichom-Methode',
        content: `**Das Wichtigste zuerst:** Ernte niemals nach Kalender, sondern nach Trichomen. Jede Sorte, jedes Setup und jedes Klima beeinflusst den Reifegrad.

**Ausrüstung:** Lupe mit 30–60× Vergrößerung oder digitales USB-Mikroskop.

**Trichom-Zustände:**
- **Klar/Transparent:** Noch nicht reif, THC-Bildung noch im Gang. Wirkung unfertig, headig, dünn.
- **Milchig-weiß/Trüb:** Peak-THC, maximale Potenz, klare, energetische Wirkung. **Idealer Erntepunkt für die meisten Konsumenten.**
- **Bernstein/Amber:** THC beginnt zu THCv/CBN zu degradieren, stärkere, sedierendere, körperbetonte Wirkung. Gut für Abend-Sorten oder medizinische Nutzung.

**Faustregel:** 70–90 % milchig-trüb + 10–30 % amber = klassischer Erntepunkt. Je mehr amber, desto körperschwerer die Wirkung.

Weitere Zeichen: rote/orange Pistille (Haare), Calyx-Schwellung, Geruch auf Maximum.`,
      },
      {
        heading: 'Trocknung: Slow Dry ist Pflicht',
        content: `**Ziel:** Feuchtigkeitsgehalt der Knospen von ~75 % auf 10–13 % senken, langsam und kontrolliert.

**Optimale Bedingungen:**
- Temperatur: 18–21 °C
- Luftfeuchtigkeit: 55–62 %
- Dunkel (Licht degradiert THC)
- Gute Luftzirkulation, aber kein direkter Wind auf die Knospen
- Dauer: **10–14 Tage** (kein Fast-Dry!)

**Warum kein Fast-Dry (< 5 Tage)?**
Zu schnelle Trocknung lässt Chlorophyll und Gras-Geruch in der Pflanze. Das Ergebnis: Heu-Geschmack, weniger Aroma, rauer Rauch. Slow Dry erlaubt enzymatische Prozesse, die den Geschmack entwickeln.

**Der Zanharten-Test:** Wenn du einen Zweig biegst und er mit einem trockenen "Knack" bricht (statt zu biegen), ist die Außenseite trocken. Curing kann beginnen.`,
      },
      {
        heading: 'Curing: Der Unterschied zwischen gut und außergewöhnlich',
        content: `Curing (Reifung) ist der entscheidende Schritt, der Amateur-Gras von Profi-Gras trennt. Viele Grower überspringen ihn. Ein teurer Fehler.

**Was passiert beim Curing:**
- Restliche Chlorophyll und Pflanzensucker werden abgebaut (weniger Schärfe, sauberer Rauch)
- Terpene stabilisieren sich und entwickeln Komplexität
- Feuchtigkeitsverteilung homogenisiert sich im Knosp-Inneren

**Der Prozess:**
1. **Trockene Knospen in Glasgefäße** (Mason Jars) mit 60–62 % Luftfeuchtigkeit (Boveda Packs 62 % empfohlen)
2. **Erste Woche:** Jars täglich 15–30 Minuten öffnen ("Burpen"), frische Luft rein, Feuchtigkeit regulieren
3. **Ab Woche 2:** Alle 2–3 Tage burpen
4. **Mindestdauer:** 2–4 Wochen für gutes Ergebnis. 6–8 Wochen für Profi-Qualität.
5. **Bei Lagerung (> 3 Monate):** auf 58 % RH absenken, kühl und dunkel

**Geruchs-Check:** Frisch getrocknetes Gras riecht scharf und etwas nach Heu. Nach 2 Wochen Curing sollte der sortentypische Duft klar hervortreten.`,
      },
    ],
    strainLinks: [
      { slug: 'lemon-cherry-gelato', label: 'Lemon Cherry Gelato Auto (Top-Aroma)' },
      { slug: 'cereal-milk', label: 'Cereal Milk Auto (Terpene)' },
    ],
    reportLinks: [
      { slug: 'gorilla-skittlez-marco', label: 'Grow-Report: Gorilla Skittlez 62g' },
      { slug: 'cereal-milk-limited-drop-max', label: 'Grow-Report: Cereal Milk 101g' },
    ],
  },
  {
    id: 'haeufige-fehler',
    icon: '⚠️',
    title: 'Häufige Fehler & wie du sie vermeidest',
    badge: 'Modul 7 · Probleme',
    badgeColor: '#e74',
    intro:
      'Fehler gehören zum Lernen, aber manche kosten dich eine komplette Ernte. Hier sind die sieben häufigsten Fehler, die Grower machen, mit konkreten Lösungen damit du nicht dieselben Fehler begehst.',
    sections: [
      {
        heading: 'Fehler 1–3: Setup & Grundlagen',
        content: `**Fehler 1: Zu kleiner Topf**
Symptom: Stunted Growth, Blätter leuchten gelb obwohl Nährstoffe stimmen, Wurzeln kommen aus den Löchern.
Lösung: Für Autoflowers mindestens 11–15 L nutzen. Root-bound-Pflanzen können ihren Ertrag halbieren.

**Fehler 2: Zu hohe/niedrige Temperatur**
Ideal: 22–28 °C tagsüber, 18–22 °C nachts. Über 30 °C: Terpenverlust, gestresste Stomata, verlangsamtes Wachstum. Unter 18 °C: verlangsamt Nährstoffaufnahme stark.
Lösung: Thermometer + Hygrometer ins Zelt, Lüftung anpassen, Klimaanlage oder Heizung als Reserve.

**Fehler 3: pH-Wert ignorieren**
Der häufigste Anfängerfehler. Beim Gießen immer pH messen, nicht nur beim Ansetzen des Düngers.
Lösung: Digitales pH-Meter (kein Trop-Test) + pH-Up/pH-Down immer im Setup. Tägliche pH-Kontrolle in den ersten Wochen.`,
      },
      {
        heading: 'Fehler 4–5: Düngen & Wässern',
        content: `**Fehler 4: Überdüngen (Nutrient Burn)**
Symptom: Braune, "verbrannte" Blattspitzen, kräuselnde Blätter, generelle Starre im Wuchs.
Ursache: Zu hoher EC-Wert, zu viel Stickstoff in der Blüte.
Lösung: Flush mit pH-korrektem reinen Wasser (2–3 Topf-Volumina), EC auf 0,5 reduzieren, langsam wieder aufbauen.

**Fehler 5: Überwässerung**
Symptom: Gelbe, welke Blätter die "nach unten hängen" (Clawing), langsames Wachstum, Schimmelgefahr an Wurzeln.
Ursache: Zu häufiges Gießen, schlechte Drainage.
Lösung: Lift-Methode (Topf-Gewicht prüfen), Drainage-Löcher checken, zwischen Gießen mindestens 30–40 % Trocknungsphase einplanen.`,
      },
      {
        heading: 'Fehler 6–7: Timing & Harvest',
        content: `**Fehler 6: Zu früh geerntet**
Symptom: Dünne, leichte Knospen, headige/unkomplexe Wirkung, kaum Aroma.
Ursache: Kalender-Ernte statt Trichom-Kontrolle.
Lösung: Immer Lupe nutzen. Mindestens 80 % milchige Trichome abwarten. "Geduld ist Ertrag."

**Fehler 7: Kein Flushing**
In der letzten Phase (1–2 Wochen vor Ernte) nur noch pH-korrektes reines Wasser geben ("Flushen"). Das entfernt Dünger-Rückstände aus dem Substrat.
Keine Flush-Phase führt zu: hartem Rauch, chemischem Nachgeschmack, unvollständigem Abbrennen.
Ausnahme: Bei rein organischem Anbau in Erde ist Flushen weniger kritisch, hier sorgt das Bodenleben für den Abbau.`,
      },
    ],
    strainLinks: [
      { slug: 'blueberry', label: 'Blueberry Auto (anfängerfreundlich)' },
      { slug: 'amnesia', label: 'Amnesia Auto (robust)' },
    ],
    reportLinks: [{ slug: 'anfaenger-blueberry-thomas', label: 'Grow-Report: Anfänger-Blueberry (Thomas B.)' }],
  },
]

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default function AcademyPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      {/* ── HERO ── */}
      <section
        className="py-24 px-4 text-center"
        style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0a0a0a 100%)' }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: '#E0B23A' }}>
            Bildung & Wissen
          </div>
          <h1
            className="font-black italic uppercase text-white mb-4"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.05 }}
          >
            Straight Autos
            <br />
            <span className="text-gold-gradient">Academy</span>
          </h1>
          <p className="text-gray-400 text-lg mb-4 leading-relaxed">
            Lerne alles, was du für einen erfolgreichen Autoflower-Grow wissen musst, von der Keimung bis zur
            Ernte. Strukturiert, praxisnah, auf Basis echter Grows.
          </p>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">
            7 ausführliche Lernmodule · 5 Academy-Level · Masterclass · 1:1 Beratung mit Nando
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://t.me/straightnando"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-3.5 rounded-lg font-black uppercase text-sm"
            >
              Kostenloser Schnupperkurs
            </a>
            <Link href="#masterclass" className="btn-outline-gold px-8 py-3.5 rounded-lg font-black uppercase text-sm">
              Masterclass ansehen
            </Link>
          </div>
          <p className="text-xs text-gray-600 mt-4">1 kostenloser Kurs / Monat · Keine Kreditkarte erforderlich</p>
        </div>
      </section>

      {/* ── MODULE QUICK-NAV ── */}
      <section className="py-10 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-xs font-black uppercase tracking-widest text-center mb-5" style={{ color: '#E0B23A' }}>
            Lernmodule · Direkt springen
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {modules.map(m => (
              <a
                key={m.id}
                href={`#${m.id}`}
                className="px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all hover:scale-105"
                style={{ background: '#111', border: '1px solid #2a2a2a', color: '#aaa' }}
              >
                {m.icon} {m.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEARNING MODULES ── */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto space-y-24">
          {modules.map((mod, idx) => (
            <article key={mod.id} id={mod.id}>
              {/* Module header */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="text-4xl">{mod.icon}</span>
                <div>
                  <div
                    className="text-xs font-black uppercase tracking-widest mb-1"
                    style={{ color: mod.badgeColor }}
                  >
                    {mod.badge}
                  </div>
                  <h2 className="font-black uppercase text-white text-2xl md:text-3xl">{mod.title}</h2>
                </div>
              </div>

              {/* Intro */}
              <p className="text-gray-300 text-base leading-relaxed mb-8 max-w-3xl">{mod.intro}</p>

              {/* Sections */}
              <div className="space-y-8">
                {mod.sections.map((sec, si) => (
                  <div
                    key={si}
                    className="rounded-2xl p-6 md:p-8"
                    style={{ background: '#111', border: '1px solid #1e1e1e' }}
                  >
                    <h3
                      className="font-black uppercase text-white text-lg mb-4 pb-3"
                      style={{ borderBottom: `2px solid ${mod.badgeColor}30` }}
                    >
                      <span style={{ color: mod.badgeColor }}>▸ </span>
                      {sec.heading}
                    </h3>
                    <div className="text-gray-400 text-sm leading-relaxed space-y-3">
                      {sec.content.split('\n\n').map((para, pi) => {
                        // Render paragraphs — handle bold **text** simply
                        if (para.startsWith('- ') || para.includes('\n- ')) {
                          const lines = para.split('\n')
                          return (
                            <ul key={pi} className="space-y-2 pl-2">
                              {lines.map((line, li) => {
                                const clean = line.replace(/^-\s*/, '')
                                if (!clean.trim()) return null
                                return (
                                  <li key={li} className="flex items-start gap-2">
                                    <span style={{ color: mod.badgeColor }} className="flex-shrink-0 mt-0.5">▸</span>
                                    <span
                                      dangerouslySetInnerHTML={{
                                        __html: clean.replace(/\*\*(.+?)\*\*/g, '<strong class="text-gray-200">$1</strong>'),
                                      }}
                                    />
                                  </li>
                                )
                              })}
                            </ul>
                          )
                        }
                        return (
                          <p
                            key={pi}
                            dangerouslySetInnerHTML={{
                              __html: para.replace(/\*\*(.+?)\*\*/g, '<strong class="text-gray-200">$1</strong>'),
                            }}
                          />
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Cross-links */}
              {(mod.strainLinks?.length || mod.reportLinks?.length) && (
                <div className="mt-6 flex flex-wrap gap-3 items-center">
                  {mod.strainLinks?.length ? (
                    <span className="text-xs text-gray-600 uppercase font-black tracking-wider mr-1">
                      Passende Sorten:
                    </span>
                  ) : null}
                  {mod.strainLinks?.map(l => (
                    <Link
                      key={l.slug}
                      href={`/strains/${l.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all hover:scale-105"
                      style={{
                        background: 'rgba(224,178,58,0.08)',
                        border: '1px solid rgba(224,178,58,0.25)',
                        color: '#E0B23A',
                      }}
                    >
                      🌱 {l.label}
                    </Link>
                  ))}
                  {mod.reportLinks?.map(l => (
                    <Link
                      key={l.slug}
                      href={`/anbauberichte/${l.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all hover:scale-105"
                      style={{ background: '#111', border: '1px solid #2a2a2a', color: '#888' }}
                    >
                      📋 {l.label}
                    </Link>
                  ))}
                </div>
              )}

              {/* Divider (not last) */}
              {idx < modules.length - 1 && (
                <div className="mt-16 border-t" style={{ borderColor: 'rgba(224,178,58,0.1)' }} />
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ── 5 LEVELS ── */}
      <section className="py-20 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title text-white mb-2">
              Die 5 <span className="text-gold-gradient">Level</span>
            </h2>
            <p className="text-gray-400 text-sm mt-2">Strukturiertes Lernen vom Einsteiger bis zum Profi</p>
          </div>

          <div className="space-y-4">
            {levels.map(level => (
              <div
                key={level.num}
                className="rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start"
                style={{ background: '#111', border: `1px solid ${level.color}30` }}
              >
                <div className="flex-shrink-0">
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center font-black text-2xl"
                    style={{ background: `${level.color}20`, border: `2px solid ${level.color}` }}
                  >
                    {level.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-black text-xs" style={{ color: level.color }}>
                      Level {level.num}
                    </span>
                    <h3 className="font-black uppercase text-lg text-white">{level.label}</h3>
                    <span className="text-xs text-gray-500">– {level.sub}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {level.topics.map(topic => (
                      <div key={topic} className="flex items-center gap-2 text-sm text-gray-400">
                        <span style={{ color: level.color }} className="flex-shrink-0">
                          ▸
                        </span>
                        {topic}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <a
                    href="https://t.me/straightnando"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg font-black uppercase text-xs transition-all hover:scale-105 inline-block"
                    style={{
                      background: `${level.color}20`,
                      border: `1px solid ${level.color}`,
                      color: level.color,
                    }}
                  >
                    Starten →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MASTERCLASS ── */}
      <section id="masterclass" className="py-20 px-4" style={{ background: '#0a0a0a' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title text-white mb-2">
              Straight Autos <span className="text-gold-gradient">Masterclass</span>
            </h2>
            <p className="text-gray-400 text-sm mt-2">3 Stufen · 30 Tage Geld-zurück-Garantie · 1:1 Beratung inklusive</p>
          </div>

          <MasterclassSection />
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#E0B23A' }}>
              Häufige Fragen
            </div>
            <h2 className="section-title text-white">
              FAQ <span className="text-gold-gradient">Academy</span>
            </h2>
          </div>
          <div className="space-y-3">
            {faqJsonLd.mainEntity.map((faq, i) => (
              <details
                key={i}
                className="rounded-xl overflow-hidden"
                style={{ background: '#111', border: '1px solid rgba(224,178,58,0.18)' }}
              >
                <summary className="px-5 py-4 font-black text-sm text-white cursor-pointer list-none flex items-center justify-between gap-3 hover:text-yellow-400 transition-colors">
                  <span>{faq.name}</span>
                  <span className="flex-shrink-0 text-xs" style={{ color: '#E0B23A' }}>
                    ▾
                  </span>
                </summary>
                <div
                  className="px-5 pb-4 text-sm text-gray-400 leading-relaxed"
                  style={{ borderTop: '1px solid #1e1e1e' }}
                >
                  <div className="pt-3">{faq.acceptedAnswer.text}</div>
                </div>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/grow-consulting"
              className="btn-outline-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block"
            >
              Lieber direkte Beratung? → Grow Consulting
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BOX ── */}
      <section
        className="py-20 px-4 text-center"
        style={{ background: 'linear-gradient(180deg, #0a0a0a, #1a1200, #0a0a0a)' }}
      >
        <div className="max-w-2xl mx-auto">
          <h2 className="font-black italic uppercase text-white text-3xl mb-3">
            Bereit für deinen ersten<br />
            <span style={{ color: '#E0B23A' }}>perfekten Grow?</span>
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Starte mit einem kostenlosen Schnupperkurs oder hol dir direkt Nandos 1:1 Grow-Beratung.
            Ab 35€ Bestellwert gibt es Gratis Seeds. Starte mit den besten Genetiken.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://t.me/straightnando"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-3.5 rounded-lg font-black uppercase text-sm"
            >
              Kostenloser Kurs anfordern
            </a>
            <Link href="/shop" className="btn-outline-gold px-8 py-3.5 rounded-lg font-black uppercase text-sm">
              Shop · Premium Genetics
            </Link>
          </div>
          <p className="text-xs text-gray-600 mt-4">Weltweiter Versand · Gratis Seeds ab 35€ · Mitglieder: 2 Bonus-Seeds + 10% · 18+</p>
        </div>
      </section>
    </div>
  )
}
