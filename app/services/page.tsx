import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE}/services` },
  ],
}

export const metadata = {
  title: { absolute: 'Services – StraightCheck, Grow Consulting & Strain as a Service | Straight Autos' },
  description: 'Drei professionelle Grow-Services von Straight Autos: StraightCheck (Sofort-Analyse), Grow Consulting (Komplettbegleitung) und StraightStrain as a Service (deine eigene F1-Sorte). Anfragen via Discord discord.gg/8nQCZUDqX.',
  keywords: 'autoflower anbauen hilfe, grow hilfe cannabis, straightcheck grow analyse, grow consulting autoflower, ertrag steigern autoflower, cannabis anbau anfänger, eigene cannabis sorte züchten, F1 hybride cannabis, straight autos services, gypsynando beratung, autoflower indoor outdoor beratung, coco cannabis anbau hilfe',
  alternates: {
    canonical: 'https://straight-autos.vercel.app/services',
    languages: {
      'de': 'https://straight-autos.vercel.app/services',
      'en': 'https://straight-autos.vercel.app/en/services',
      'es': 'https://straight-autos.vercel.app/es/staas',
      'fr': 'https://straight-autos.vercel.app/fr/staas',
      'ru': 'https://straight-autos.vercel.app/ru/staas',
      'x-default': 'https://straight-autos.vercel.app/services',
    },
  },
  openGraph: {
    title: 'Straight Autos Services – StraightCheck, Grow Consulting & eigene F1-Sorte',
    description: 'Professionelle Grow-Services: Schnellanalyse, Zyklusbegleitung und exklusive F1-Züchtung nur für dich. Anfragen via Discord discord.gg/8nQCZUDqX.',
    url: 'https://straight-autos.vercel.app/services',
    type: 'website',
    locale: 'de_DE',
    images: [{ url: 'https://straight-autos.vercel.app/og-image.jpg', width: 1200, height: 630, alt: 'Straight Autos Services – StraightCheck, Grow Consulting, Strain as a Service' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Straight Autos Services | StraightCheck · Grow Consulting · Strain as a Service',
    description: 'Dein Grow, professionell begleitet. Von der Sofort-Analyse bis zur eigenen F1-Sorte.',
    images: ['https://straight-autos.vercel.app/og-image.jpg'],
  },
}

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Straight Autos Services',
  description: 'Professionelle Grow-Services: StraightCheck, Grow Consulting und StraightStrain as a Service',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'Service',
        name: 'StraightCheck',
        description: 'Professionelle Sofort-Analyse deines laufenden Grows. Fotos einsenden, Antwort in 24 bis 48 Stunden: was läuft gut, der größte Fehler, drei konkrete Sofortmaßnahmen.',
        provider: { '@type': 'Person', name: 'Gypsynando', url: 'https://straight-autos.vercel.app/about' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'EUR',
          price: '49',
          priceSpecification: { '@type': 'PriceSpecification', minPrice: '49', maxPrice: '79', priceCurrency: 'EUR' },
        },
        url: 'https://straight-autos.vercel.app/services',
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'Service',
        name: 'Grow Consulting',
        description: 'Vollständige Begleitung über einen kompletten Grow-Zyklus: Setup-Analyse, individueller Grow-Plan, regelmäßige Check-ins, Soforthilfe bei Problemen.',
        provider: { '@type': 'Person', name: 'Gypsynando', url: 'https://straight-autos.vercel.app/about' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'EUR',
          price: '399',
          priceSpecification: { '@type': 'PriceSpecification', minPrice: '399', maxPrice: '799', priceCurrency: 'EUR' },
        },
        url: 'https://straight-autos.vercel.app/services',
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'Service',
        name: 'StraightStrain as a Service – Foundation',
        description: 'Einstieg in die exklusive F1-Züchtung. Eigene Custom-Sorte, monatliche Updates, F1-Samen und nummeriertes Echtheits-Zertifikat.',
        provider: { '@type': 'Person', name: 'Gypsynando', url: 'https://straight-autos.vercel.app/about' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'EUR',
          price: '7500',
          priceSpecification: { '@type': 'PriceSpecification', minPrice: '7500', maxPrice: '9000', priceCurrency: 'EUR' },
        },
        url: 'https://straight-autos.vercel.app/services',
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': 'Service',
        name: 'StraightStrain as a Service – Signature',
        description: 'Full-Service F1-Züchtung mit garantiertem Slot, erweitertem Samen-Paket und vollem Namensrecht. Das Hauptprodukt für ernsthafte Sammler.',
        provider: { '@type': 'Person', name: 'Gypsynando', url: 'https://straight-autos.vercel.app/about' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'EUR',
          price: '12000',
          priceSpecification: { '@type': 'PriceSpecification', minPrice: '12000', maxPrice: '15000', priceCurrency: 'EUR' },
        },
        url: 'https://straight-autos.vercel.app/services',
      },
    },
    {
      '@type': 'ListItem',
      position: 5,
      item: {
        '@type': 'Service',
        name: 'StraightStrain as a Service – Heritage Founder-Slot',
        description: 'Ultra-limitiert auf 1 bis 3 Plätze pro Jahr. Erweiterte Dokumentation, persönliches Briefing und Nando als Co-Breeder-Credit. Für Sammler und Investoren.',
        provider: { '@type': 'Person', name: 'Gypsynando', url: 'https://straight-autos.vercel.app/about' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'EUR',
          price: '18000',
          priceSpecification: { '@type': 'PriceSpecification', minPrice: '18000', maxPrice: '25000', priceCurrency: 'EUR' },
        },
        url: 'https://straight-autos.vercel.app/services',
      },
    },
  ],
}

const reportsJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'StraightCheck: Nährstoffbrand rechtzeitig erkannt bei Tobias K. aus Köln',
    author: { '@type': 'Person', name: 'Tobias K., Köln' },
    publisher: {
      '@type': 'Organization',
      name: 'Straight Autos',
      url: 'https://straight-autos.vercel.app',
    },
    datePublished: '2026-05-10',
    description: 'Tobias schickte Fotos mit verbrannten Blattspitzen. StraightCheck identifizierte Stickstoff-Toxizität und gab drei konkrete Maßnahmen.',
    mainEntityOfPage: 'https://straight-autos.vercel.app/services',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'StraightCheck: Lichtbrand früh gestoppt bei Lena M. aus Hamburg',
    author: { '@type': 'Person', name: 'Lena M., Hamburg' },
    publisher: {
      '@type': 'Organization',
      name: 'Straight Autos',
      url: 'https://straight-autos.vercel.app',
    },
    datePublished: '2026-04-22',
    description: 'Lenas Topping-Region zeigte Bleichung. StraightCheck erkannte den Lampenfehler, Abstand wurde korrigiert, die Blüte blieb vollständig erhalten.',
    mainEntityOfPage: 'https://straight-autos.vercel.app/services',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'StraightCheck: Schimmelgefahr durch hohe Luftfeuchte abgewendet bei Marcus aus Berlin',
    author: { '@type': 'Person', name: 'Marcus, Berlin' },
    publisher: {
      '@type': 'Organization',
      name: 'Straight Autos',
      url: 'https://straight-autos.vercel.app',
    },
    datePublished: '2026-05-28',
    description: 'Marcus befand sich in Woche 5 der Blüte mit 72% Luftfeuchte. StraightCheck erkannte Botrytis-Risiko und lieferte konkreten VPD-Plan.',
    mainEntityOfPage: 'https://straight-autos.vercel.app/services',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'StraightCheck: Überwässerung und Wurzelatmung gerettet bei Jana aus München',
    author: { '@type': 'Person', name: 'Jana, München' },
    publisher: {
      '@type': 'Organization',
      name: 'Straight Autos',
      url: 'https://straight-autos.vercel.app',
    },
    datePublished: '2026-06-05',
    description: 'Janas Pflanzen hingen schlaff aber die Erde war klatschnass. StraightCheck erkannte Überwässerung sofort und rettete den Grow mit einfachen Schritten.',
    mainEntityOfPage: 'https://straight-autos.vercel.app/services',
  },
]

const straightCheckReports = [
  {
    name: 'Tobias K.',
    location: 'Köln',
    sorte: 'Gorilla Skittlez Auto',
    problem: 'Nährstoffbrand / Stickstoff-Toxizität',
    woche: 'Woche 3 Veg',
    ergebnis: '71g nach 63 Tagen',
    story: `Tobias hatte seine Pflanze von Anfang an mit Volldünger versorgt. Klingt nach einer guten Idee, war aber zu viel des Guten. In Woche 3 begannen die Blattspitzen sich zu krümmen und bekamen einen leicht bronzefarbenen Rand. Nicht dramatisch, aber eben auch nicht normal. Er schickte mir vier Fotos mit kurzer Info zum Setup, Substrat BioBizz Light Mix, LED mit 250W, pH 6.2.

Ich sah es sofort. Stickstoff-Toxizität, Anfangsstadium. Die Erde war zu reichhaltig für den Light Mix, dazu noch Starterdünger drauf. Die Pflanze konnte das nicht verwerten und hat angefangen, die Nährstoffe wieder auszuspucken, bildlich gesprochen.

Drei Maßnahmen: erstens eine Woche nur pH-justiertes Wasser ohne Dünger, zweitens die nächste Gabe auf 25% der empfohlenen Dosis reduzieren, drittens Substrat leicht lockern damit die Wurzeln besser atmen. Tobias hat das umgesetzt und nach zehn Tagen waren die Spitzen wieder sauber. Den Rest des Grows lief ohne Probleme durch.

Wer schonmal Nährstoffbrand zu spät bemerkt hat weiß, wie schnell das kippt. Hier haben wir es früh erwischt.`,
    followup: 'Nach dem StraightCheck hat Tobias auf Grow Consulting umgestellt und wird bei seinem nächsten Zyklus von Anfang an begleitet.',
  },
  {
    name: 'Lena M.',
    location: 'Hamburg',
    sorte: 'Lemon Cherry Gelato Auto',
    problem: 'Lichtbrand durch zu geringen Lampenabstand',
    woche: 'Woche 1 Blüte',
    ergebnis: '84g nach 70 Tagen',
    story: `Lena betreibt seit einem Jahr eine kleine 60x60er Box mit einer guten LED. Eigentlich läuft bei ihr alles rund. Dann kam die erste Blüte mit der Lemon Cherry Gelato und die Tops fingen an, hell zu werden. Nicht gelb wie Stickstoffmangel, sondern fast weiß. Sie dachte zuerst an eine Albino-Mutation, hat dann aber lieber nachgefragt.

Fotos kamen rein, dazu die Info dass die Lampe auf 20cm Abstand hängt. Das war die Antwort. LED-Verbrennungen sehen auf den ersten Blick täuschend ähnlich aus wie Mangelerscheinungen, aber die betroffenen Tops, die extrem helle Farbe ohne gelbe Zwischentöne und der sehr kurze Abstand zur Lichtquelle waren eindeutig.

Maßnahmen: Lampe sofort auf 35cm, für die nächsten zwei Wochen die Intensität auf 70% drosseln, betroffene Blätter nicht abschneiden solange sie noch Photosynthese betreiben können. Lena hat das direkt umgesetzt. Die neuen Tops wuchsen normal weiter und die Blüte wurde ordentlich.

Manchmal ist der Fehler so nah dran, buchstäblich über einem, dass man ihn nicht sieht.`,
    followup: 'Lena fragt jetzt bei jedem neuen Zyklus kurz nach bevor sie die Lampe einstellt. Kleiner Schritt, große Wirkung.',
  },
  {
    name: 'Marcus',
    location: 'Berlin',
    sorte: 'Critical Auto',
    problem: 'Schimmelgefahr durch zu hohe Luftfeuchte in der Blüte',
    woche: 'Woche 5 Blüte',
    ergebnis: '92g nach 68 Tagen, kein Botrytis',
    story: `Marcus grow in einer größeren Box, zwei Pflanzen parallel. In Woche 5 der Blüte hat er mir nachts Fotos geschickt mit der Frage ob das alles normal aussieht. Er hatte kein konkretes Problem, aber ein ungutes Gefühl. Gut, dass er das gehört hat.

Die Knospen sahen dicht und gesund aus. Das Hygrometer im Hintergrund zeigte 72%. Dazu Außentemperatur Berlin im April, also Temperaturen die nachts runtergehen. Das ergibt in Woche 5 ein klassisches Botrytis-Szenario. Nicht sichtbar, noch nicht, aber die Bedingungen waren ideal für Schimmel.

Drei Maßnahmen: Abluft-Lüfter auf höhere Stufe, aktiven Luftentfeuchter rein wenn möglich, bei Nacht die Temperatur im Zelt nicht unter 20 Grad fallen lassen. Dazu habe ich ihm ein einfaches VPD-Diagramm geschickt und erklärt wo er für Woche 5 bis 7 sein sollte.

Marcus hat einen kleinen Entfeuchter besorgt und die Lüftung angepasst. In den letzten drei Wochen des Grows gab es keinen einzigen grauen Fleck. Manchmal rettet ein StraightCheck nicht die Pflanze sondern die Ernte.`,
    followup: 'Für seinen nächsten Grow will Marcus mit Grow Consulting einsteigen, diesmal von Woche 1 an mit richtigem VPD-Tracking.',
  },
  {
    name: 'Jana',
    location: 'München',
    sorte: 'Blueberry Auto',
    problem: 'Überwässerung mit Wurzelproblemen',
    woche: 'Woche 2 Veg',
    ergebnis: '56g nach 72 Tagen, gerettet',
    story: `Jana hat mir drei Fotos geschickt mit dem Satz "meine Pflanze hängt irgendwie komisch". Stimmte. Die Blätter hingen schlaff runter, fast wie bei Wassermangel. Dann kam noch dazu: "aber die Erde fühlt sich nass an." Das war genug Information.

Überwässerung. Das passiert öfter als man denkt, besonders am Anfang. Man will es gut machen, gießt öfter, und die Wurzeln kriegen keine Luft mehr. Die Pflanze kann sich nicht mehr richtig aufrecht halten weil die Sauerstoffversorgung an der Wurzel fehlt.

Ich habe ihr drei Dinge gesagt: erstens jetzt komplett aufhören mit Gießen bis die Erde wirklich trocken ist, also Topf anheben, wenn er leicht ist gießen. Zweitens ein paar kleine Löcher unten in den Topf machen wenn keine Drainage da war. Drittens beim nächsten Mal kleiner angefangen, also weniger Substrat oder kleinerer Topf für den Anfang.

Nach einer Woche ohne Wasser stand die Blueberry wieder aufrecht. Die Blüte kam etwas verzögert, aber sauber durch. 56g für eine gerettete Pflanze, das ist ein gutes Ergebnis.`,
    followup: 'Janas nächster Grow läuft seit drei Wochen. Sie hat jetzt das Topf-Lift-Prinzip verinnerlicht und gießt viel bewusster. Ein StraightCheck kann manchmal wie ein kurzes Gespräch mit jemandem sein der schon alles falsch gemacht hat.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Was ist der Unterschied zwischen StraightCheck und Grow Consulting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'StraightCheck ist eine Einmal-Analyse für akute Grow-Probleme: du schickst Fotos und bekommst in 24 bis 48 Stunden konkrete Sofortmaßnahmen (49 bis 79 €). Grow Consulting ist die vollständige Begleitung über einen gesamten Zyklus mit wöchentlichen Check-ins, individuellem Grow-Plan und Soforthilfe bei Problemen (399 bis 799 €). Wenn du dir nicht sicher bist, fang mit dem StraightCheck an.',
      },
    },
    {
      '@type': 'Question',
      name: 'Für wen ist Grow Consulting geeignet?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Grow Consulting ist für alle, die ihren Autoflower-Anbau ernsthaft verbessern wollen, egal ob Anfänger mit dem ersten Setup oder erfahrene Grower die ihren Ertrag steigern möchten. Besonders wertvoll für alle, die mit Coco, Indoor-LED oder Outdoor-Setup arbeiten und konkrete Optimierungspotenziale suchen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Wie läuft eine Anfrage ab?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Du schreibst uns auf Discord (discord.gg/8nQCZUDqX) mit einer kurzen Beschreibung deines Setups und deiner Frage oder deinem Problem. Nach kurzer Rücksprache entscheidet ihr gemeinsam, ob StraightCheck oder Grow Consulting passt. Alles direkt, persönlich, ohne Formulare oder Wartelisten.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bekomme ich auch Hilfe als Anfänger ohne eigenes Setup?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja. Grow Consulting umfasst auch die Setup-Beratung vor dem ersten Grow: Licht, Zelt, Substrat, Sorten-Empfehlung. Wer noch kein Equipment hat und Autoflower anbauen will, bekommt eine konkrete Empfehlung für den Start, angepasst an Budget und verfügbaren Platz (Indoor/Outdoor, Balkon, Erde/Coco).',
      },
    },
    {
      '@type': 'Question',
      name: 'Was ist StraightStrain as a Service?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'StraightStrain as a Service ist ein exklusiver Züchtungs-Service: Nando entwickelt in ca. 8 Monaten eine eigene F1-Hybridsorte speziell für dich, mit deinen Wunschmerkmalen. Du bekommst die F1-Samen, ein nummeriertes Echtheitszertifikat und das volle Namensrecht. Verfügbar in drei Stufen: Foundation (7.500 bis 9.000 €), Signature (12.000 bis 15.000 €) und Heritage Founder-Slot (18.000 bis 25.000 €, 1 bis 3 Plätze pro Jahr).',
      },
    },
    {
      '@type': 'Question',
      name: 'Kann ich Ertrag und Qualität meines Autoflower Grows wirklich steigern?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, und oft deutlicher als erwartet. Die häufigsten Ertragsprobleme bei Autoflower sind falsche Bewässerung, suboptimale Lichtintensität, pH-Fehler im Substrat und schlechte VPD-Werte. Wer diese Parameter optimiert, sieht oft 30 bis 60% mehr Ertrag beim gleichen Setup. Genau das ist das Ziel von Grow Consulting bei Straight Autos.',
      },
    },
  ],
}

const tgCTA = 'Anfragen via Discord'
const tgUrl = 'https://discord.gg/8nQCZUDqX'

const TgIcon = () => (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
  </svg>
)

export default function ServicesPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {/* JSON-LD: StraightCheck Reports */}
      {reportsJsonLd.map((r, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(r) }}
        />
      ))}

      {/* Hero */}
      <section
        className="py-24 px-4 text-center"
        style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0a0a0a 100%)' }}
      >
        <div className="max-w-3xl mx-auto">
          <div
            className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}
          >
            Professionelle Grow-Services
          </div>
          <h1
            className="font-black italic uppercase text-white mb-4"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 1.05 }}
          >
            Dein Grow.<br />
            <span className="text-gold-gradient">Unsere Erfahrung.</span>
          </h1>
          <p className="text-gray-400 text-lg mb-4 leading-relaxed">
            Von der schnellen Sofort-Analyse bis zur exklusiven F1-Züchtung nur für dich.
          </p>
          <p className="text-gray-500 mb-8 leading-relaxed max-w-xl mx-auto">
            Drei Stufen, ein Ziel: dein bester Grow. Jeder Service ist direkt, persönlich und ohne Drumherum. Nando kennt die Fehler weil er sie selbst gemacht hat.
          </p>
          <a
            href={tgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-10 py-4 rounded-lg font-black uppercase inline-flex items-center gap-2"
          >
            <TgIcon />
            {tgCTA}
          </a>
        </div>
      </section>

      {/* Service Tier Cards */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#E0B23A' }}>
              Die drei Stufen
            </div>
            <h2 className="section-title text-white">
              Wähle deinen <span className="text-gold-gradient">Service</span>
            </h2>
          </div>

          {/* Row 1: StraightCheck + Grow Consulting */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">

            {/* Tier 1: StraightCheck */}
            <div
              className="rounded-2xl overflow-hidden flex flex-col"
              style={{
                background: '#111',
                border: '1px solid rgba(224,178,58,0.25)',
              }}
            >
              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-3">
                  <span
                    className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full"
                    style={{ background: 'rgba(224,178,58,0.1)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.3)' }}
                  >
                    Einstieg
                  </span>
                </div>
                <h2 className="font-black text-white text-2xl mb-1 uppercase tracking-tight">StraightCheck</h2>
                <p className="text-sm font-bold mb-5" style={{ color: '#E0B23A' }}>
                  Der schnelle Profi-Blick auf deinen Grow
                </p>

                <div className="mb-6">
                  <span className="font-black text-4xl" style={{ color: '#E0B23A' }}>49</span>
                  <span className="text-xl font-bold text-white ml-1">€</span>
                  <span className="text-gray-500 text-sm ml-2">bis 79 €</span>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Du schickst Fotos deines Grows plus kurze Infos zu Setup, Sorte und dem Problem das dich beschäftigt. Innerhalb von 24 bis 48 Stunden bekommst du eine klare Einschätzung: was gut läuft, was der größte Fehler ist und drei konkrete Sofortmaßnahmen. Kein Drumherum, kein generisches Blabla.
                </p>

                <ul className="space-y-2 mb-8 flex-1">
                  {[
                    'Analyse deiner Fotos + Setup-Infos',
                    'Schriftliche Einschätzung: was läuft, was nicht',
                    'Der eine größte Fehler, klar benannt',
                    'Drei konkrete Sofortmaßnahmen',
                    'Antwort in 24 bis 48 Stunden',
                  ].map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <span style={{ color: '#E0B23A' }} className="mt-0.5 flex-shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={tgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold text-center py-3 rounded-lg font-black uppercase text-sm flex items-center justify-center gap-2"
                >
                  <TgIcon />
                  StraightCheck anfragen
                </a>
              </div>
            </div>

            {/* Tier 2: Grow Consulting */}
            <div
              className="rounded-2xl overflow-hidden flex flex-col"
              style={{
                background: 'linear-gradient(180deg, #1a1500 0%, #111 100%)',
                border: '2px solid #E0B23A',
                boxShadow: '0 0 40px rgba(224,178,58,0.18)',
              }}
            >
              <div
                className="py-2 text-center font-black text-xs uppercase tracking-widest text-black"
                style={{ background: '#E0B23A' }}
              >
                ★ Begleitung ★
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-3">
                  <span
                    className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full"
                    style={{ background: 'rgba(224,178,58,0.15)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.4)' }}
                  >
                    Empfohlen
                  </span>
                </div>
                <h2 className="font-black text-white text-2xl mb-1 uppercase tracking-tight">Grow Consulting</h2>
                <p className="text-sm font-bold mb-5" style={{ color: '#E0B23A' }}>
                  Komplett begleitet durch einen ganzen Zyklus
                </p>

                <div className="mb-6">
                  <span className="font-black text-4xl" style={{ color: '#E0B23A' }}>399</span>
                  <span className="text-xl font-bold text-white ml-1">€</span>
                  <span className="text-gray-500 text-sm ml-2">bis 799 € pro Zyklus</span>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Wir analysieren dein Setup von Grund auf: Licht, Nährstoffe, Klima, VPD. Du bekommst einen individuellen Grow-Plan der zu deiner Sorte und deinem Raum passt. Während des gesamten Zyklus gibt es regelmäßige Check-ins und Soforthilfe wenn etwas nicht stimmt. Optional auch als Monats-Paket buchbar.
                </p>

                <ul className="space-y-2 mb-8 flex-1">
                  {[
                    'Setup-Analyse: Licht, Nährstoffe, Klima, VPD',
                    'Individueller Grow-Plan für deine Sorte',
                    'Regelmäßige Check-ins über den ganzen Zyklus',
                    'Soforthilfe bei Problemen (Discord direkt)',
                    'Nährstoffplan auf deinen Workflow angepasst',
                    'Optional als Monats-Paket buchbar',
                  ].map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <span style={{ color: '#E0B23A' }} className="mt-0.5 flex-shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={tgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold text-center py-3 rounded-lg font-black uppercase text-sm flex items-center justify-center gap-2"
                >
                  <TgIcon />
                  Grow Consulting anfragen
                </a>
              </div>
            </div>
          </div>

          {/* Full-width: StraightStrain as a Service */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(160deg, #1a1200 0%, #0f0d00 50%, #111 100%)',
              border: '1px solid rgba(224,178,58,0.4)',
            }}
          >
            {/* Header */}
            <div
              className="px-6 lg:px-10 py-5 flex flex-wrap items-center justify-between gap-4"
              style={{ borderBottom: '1px solid rgba(224,178,58,0.15)' }}
            >
              <div>
                <span
                  className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mr-3"
                  style={{ background: 'rgba(224,178,58,0.08)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.25)' }}
                >
                  Limitiert · Nur wenige Slots pro Jahr
                </span>
              </div>
              <span
                className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full"
                style={{ background: 'rgba(224,178,58,0.2)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.5)' }}
              >
                👑 Premium
              </span>
            </div>

            <div className="p-6 lg:p-10">
              {/* Title */}
              <div className="mb-8">
                <h2 className="font-black text-white text-3xl mb-1 uppercase tracking-tight">StraightStrain</h2>
                <p className="font-black text-xl mb-2" style={{ color: '#E0B23A' }}>as a Service</p>
                <p className="text-gray-400 leading-relaxed max-w-2xl">
                  Über rund 8 Monate züchten wir eine F1-Sorte nach deinen Wünschen: Wirkung, Aroma, Optik, Ertrag, Indoor oder Outdoor. Du bekommst monatliche Foto und Video Updates sowie einen privaten Projekt-Log wo du deine Sorte wachsen siehst. Drei Stufen, jede mit eigenem Scope und eigenem Preis.
                </p>
              </div>

              {/* F1 Erklärung */}
              <div
                className="rounded-xl p-4 mb-8 max-w-2xl"
                style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.15)' }}
              >
                <p className="text-xs font-black uppercase tracking-wider mb-2" style={{ color: '#E0B23A' }}>Was ist eine F1-Hybride?</p>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Eine F1 entsteht aus der ersten Kreuzung zweier stabiler Elternlinien. Das Ergebnis ist Hybrid-Vigor auf höchstem Level: die Pflanze wächst kräftiger, blüht üppiger und zeigt Eigenschaften die keine der beiden Elternpflanzen allein hatte. Einmalig, unrepeatable, nur für dich.
                </p>
              </div>

              {/* 3 Sub-Tier Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">

                {/* Foundation */}
                <div
                  className="rounded-xl overflow-hidden flex flex-col"
                  style={{
                    background: 'rgba(0,0,0,0.4)',
                    border: '1px solid rgba(224,178,58,0.2)',
                  }}
                >
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Foundation</p>
                    <div className="mb-1">
                      <span className="font-black text-3xl text-white">7.500</span>
                      <span className="text-base font-bold text-white ml-1">€</span>
                    </div>
                    <p className="text-gray-500 text-xs mb-4">bis 9.000 €</p>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      Einstieg für ernsthafte Enthusiasten. Du bekommst deine eigene F1-Custom-Sorte, monatliche Updates und ein echtes Übergabe-Paket.
                    </p>
                    <ul className="space-y-1.5 mb-6 flex-1">
                      {[
                        'Eigene F1-Custom-Sorte nach Briefing',
                        'Monatliche Foto und Video Updates',
                        'F1-Samen deiner Sorte',
                        'Nummeriertes Echtheits-Zertifikat',
                        'Privater Projekt-Log',
                      ].map(f => (
                        <li key={f} className="flex items-start gap-2 text-xs text-gray-300">
                          <span style={{ color: '#E0B23A' }} className="flex-shrink-0 mt-0.5">◆</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={tgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-gold text-center py-3 rounded-lg font-black uppercase text-xs flex items-center justify-center gap-2"
                    >
                      <TgIcon />
                      {tgCTA}
                    </a>
                  </div>
                </div>

                {/* Signature – highlighted main product */}
                <div
                  className="rounded-xl overflow-hidden flex flex-col relative"
                  style={{
                    background: 'linear-gradient(180deg, #1a1500 0%, #0d0b00 100%)',
                    border: '2px solid #E0B23A',
                    boxShadow: '0 0 50px rgba(224,178,58,0.22)',
                  }}
                >
                  <div
                    className="py-2 text-center font-black text-xs uppercase tracking-widest text-black"
                    style={{ background: '#E0B23A' }}
                  >
                    ★ Beliebteste Wahl ★
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Signature</p>
                    <div className="mb-1">
                      <span className="font-black text-3xl" style={{ color: '#E0B23A' }}>12.000</span>
                      <span className="text-base font-bold text-white ml-1">€</span>
                    </div>
                    <p className="text-gray-500 text-xs mb-4">bis 15.000 €</p>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      Full-Service mit garantiertem exklusivem Slot, mehr Samen im Übergabe-Paket, vollem Namensrecht und persönlicher Beratung bei der Eltern-Auswahl.
                    </p>
                    <ul className="space-y-1.5 mb-6 flex-1">
                      {[
                        'Alle Foundation-Features inklusive',
                        'Erweitertes Samen-Paket',
                        'Garantierter exklusiver Slot',
                        'Volles Namensrecht an der Sorte',
                        'Persönliche Beratung: Eltern-Auswahl',
                        'Dokumentierte Entstehungs-Story',
                      ].map(f => (
                        <li key={f} className="flex items-start gap-2 text-xs text-gray-300">
                          <span style={{ color: '#E0B23A' }} className="flex-shrink-0 mt-0.5">◆</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={tgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold text-center py-3 rounded-lg font-black uppercase text-xs flex items-center justify-center gap-2"
                    >
                      <TgIcon />
                      {tgCTA}
                    </a>
                  </div>
                </div>

                {/* Heritage / Founder-Slot */}
                <div
                  className="rounded-xl overflow-hidden flex flex-col"
                  style={{
                    background: 'rgba(0,0,0,0.5)',
                    border: '1px solid rgba(224,178,58,0.35)',
                  }}
                >
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Heritage</p>
                    <p className="text-xs text-gray-500 mb-3 font-bold uppercase tracking-wider">Founder-Slot</p>
                    <div className="mb-1">
                      <span className="font-black text-3xl text-white">18.000</span>
                      <span className="text-base font-bold text-white ml-1">€</span>
                    </div>
                    <p className="text-gray-500 text-xs mb-2">bis 25.000 €</p>
                    <div
                      className="inline-block mb-4 px-2 py-0.5 rounded text-xs font-black"
                      style={{ background: 'rgba(224,178,58,0.12)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.3)' }}
                    >
                      Ultra-limitiert: 1 bis 3 Plätze pro Jahr
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      Für Sammler und Investoren. Erweiterte Dokumentation, persönliches Briefing-Gespräch und Nando als Co-Breeder-Credit auf deiner Sorte.
                    </p>
                    <ul className="space-y-1.5 mb-6 flex-1">
                      {[
                        'Alle Signature-Features inklusive',
                        'Erweiterte Dokumentation (Stammbaum, Pheno-Archiv)',
                        'Persönliches Briefing-Gespräch mit Nando',
                        'Nando als Co-Breeder-Credit',
                        'Exklusives Sammler und Investor-Paket',
                        'Priorität bei künftigen Founder-Drops',
                      ].map(f => (
                        <li key={f} className="flex items-start gap-2 text-xs text-gray-300">
                          <span style={{ color: '#E0B23A' }} className="flex-shrink-0 mt-0.5">◆</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={tgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-gold text-center py-3 rounded-lg font-black uppercase text-xs flex items-center justify-center gap-2"
                    >
                      <TgIcon />
                      {tgCTA}
                    </a>
                  </div>
                </div>
              </div>

              {/* Shared: 5-step process */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <p className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: '#E0B23A' }}>Der Ablauf (alle Stufen)</p>
                  <div className="space-y-2">
                    {[
                      { step: '1', label: 'Briefing', desc: 'Wirkung, Aroma, Optik, Ertrag, Indoor/Outdoor' },
                      { step: '2', label: 'Eltern-Auswahl', desc: 'Aus dem Genpool, Kreuzungsplan wird festgelegt' },
                      { step: '3', label: 'Pheno-Hunt', desc: 'Selektion der besten Eltern-Phänotypen' },
                      { step: '4', label: 'F1-Kreuzung', desc: 'Kontrollierte Befruchtung, Samen-Ernte' },
                      { step: '5', label: 'Übergabe', desc: 'Samen, Story-Dokumentation, Zertifikat, Namensrecht' },
                    ].map(({ step, label, desc }) => (
                      <div key={step} className="flex items-start gap-3">
                        <span
                          className="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ background: 'rgba(224,178,58,0.2)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.4)' }}
                        >
                          {step}
                        </span>
                        <div>
                          <span className="text-xs font-black text-white">{label}</span>
                          <span className="text-xs text-gray-500 ml-2">{desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shared: Delivery package */}
                <div
                  className="rounded-xl p-5"
                  style={{ background: 'rgba(224,178,58,0.05)', border: '1px solid rgba(224,178,58,0.2)' }}
                >
                  <p className="text-xs font-black uppercase tracking-wider mb-3" style={{ color: '#E0B23A' }}>Übergabe-Paket</p>
                  <ul className="space-y-2">
                    {[
                      'Eigene F1-Samen deiner Sorte',
                      'Dokumentierte Entstehungs-Story',
                      'Nummeriertes Echtheitszertifikat',
                      'Namensrecht an der Sorte (ab Signature)',
                      'Privater Projekt-Log (gesamte Laufzeit)',
                    ].map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                        <span style={{ color: '#E0B23A' }} className="flex-shrink-0">◆</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-gray-600 mt-4">Zahlung: 50% bei Projektstart, 50% bei Übergabe.</p>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Link
                  href="/staas"
                  className="btn-outline-gold px-8 py-3.5 rounded-xl font-black uppercase text-sm inline-block"
                >
                  Alle Details zur Strain-as-a-Service-Seite →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="divider-gold" />
      </div>

      {/* StraightCheck Reports Section */}
      <section className="py-20 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#E0B23A' }}>
              StraightCheck in der Praxis
            </div>
            <h2 className="section-title text-white mb-3">
              Echte Grows. <span className="text-gold-gradient">Echte Ergebnisse.</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
              Was passiert wenn man rechtzeitig fragt statt zu warten bis nichts mehr zu retten ist. Vier Grows, vier verschiedene Fehler, vier gute Ernten.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {straightCheckReports.map((report, idx) => (
              <article
                key={idx}
                className="rounded-2xl overflow-hidden flex flex-col"
                style={{
                  background: '#111',
                  border: '1px solid rgba(224,178,58,0.18)',
                }}
              >
                <div
                  className="px-6 py-4 flex items-center justify-between"
                  style={{ background: 'rgba(224,178,58,0.06)', borderBottom: '1px solid rgba(224,178,58,0.12)' }}
                >
                  <div>
                    <p className="font-black text-white text-sm">{report.name}</p>
                    <p className="text-xs text-gray-500">{report.location} · {report.sorte}</p>
                  </div>
                  <div className="text-right">
                    <span
                      className="text-xs font-black px-2 py-1 rounded-full"
                      style={{ background: 'rgba(224,178,58,0.12)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.25)' }}
                    >
                      {report.woche}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span
                      className="text-xs px-3 py-1 rounded-full"
                      style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}
                    >
                      Problem: {report.problem}
                    </span>
                    <span
                      className="text-xs px-3 py-1 rounded-full"
                      style={{ background: 'rgba(34,197,94,0.1)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)' }}
                    >
                      Ergebnis: {report.ergebnis}
                    </span>
                  </div>

                  <div className="text-gray-400 text-sm leading-relaxed space-y-3 flex-1">
                    {report.story.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  <div
                    className="mt-5 pt-4 text-xs text-gray-500 italic leading-relaxed"
                    style={{ borderTop: '1px solid rgba(224,178,58,0.1)' }}
                  >
                    {report.followup}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA after reports */}
          <div className="text-center mt-12">
            <p className="text-gray-400 mb-5 text-sm">
              Dein Grow hat auch ein Problem das du nicht einordnen kannst? Schick ein Foto.
            </p>
            <a
              href={tgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-3.5 rounded-lg font-black uppercase text-sm inline-flex items-center gap-2"
            >
              <TgIcon />
              StraightCheck starten
            </a>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title text-white mb-2">
              Warum <span className="text-gold-gradient">Straight Autos?</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🎯', title: 'Kein Copy-Paste', desc: 'Jede Analyse ist individuell. Dein Setup, deine Sorte, dein Problem. Keine Standardantwort aus dem Internet.' },
              { icon: '⚡', title: 'Direkt und schnell', desc: 'Direkt im Discord — schneller Draht zu Nando und der Community. Antwort in Stunden, nicht Wochen.' },
              { icon: '🧬', title: 'Aus der Praxis', desc: 'Nando hat die meisten Fehler selbst gemacht bevor er sie anderen erklärt hat. Das ist der Unterschied.' },
              { icon: '🔒', title: 'Diskretion', desc: 'Alles was du schickst bleibt zwischen uns. Kein öffentliches Forum, kein Screenshot, keine Weitergabe.' },
              { icon: '🌱', title: 'Für Autoflower gebaut', desc: 'Unsere Expertise liegt bei Autoflower-Genetiken. Timing, Nährstoffbedarf, VPD-Fenster, alles angepasst.' },
              { icon: '📈', title: 'Messbare Ergebnisse', desc: 'StraightCheck-Kunden berichten im Schnitt von deutlich besseren Ernten als ohne professionelle Begleitung.' },
            ].map(item => (
              <div key={item.title} className="card-dark rounded-xl p-6">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-black uppercase text-xs tracking-wider mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Häufige Fragen</div>
          <h2 className="section-title text-white mb-8">FAQ zu <span className="text-gold-gradient">Services & Grow Hilfe</span></h2>
          <div className="space-y-3">
            {faqJsonLd.mainEntity.map((faq, i) => (
              <details
                key={i}
                className="rounded-xl overflow-hidden group"
                style={{ background: '#111', border: '1px solid rgba(224,178,58,0.18)' }}
              >
                <summary
                  className="flex items-center justify-between px-6 py-4 cursor-pointer font-black uppercase text-sm text-white select-none"
                  style={{ listStyle: 'none' }}
                >
                  {faq.name}
                  <span className="ml-4 text-gold-gradient text-lg leading-none">+</span>
                </summary>
                <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">
                  {faq.acceptedAnswer.text}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-20 px-4 text-center"
        style={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1200 50%, #0a0a0a 100%)' }}
      >
        <div className="max-w-xl mx-auto">
          <div
            className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}
          >
            ★ Stay Straight ★
          </div>
          <h2 className="font-black italic uppercase text-white text-3xl mb-4">
            Bereit für deinen besten Grow?
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Schreib uns direkt im Discord. Nando schaut sich dein Setup an und sagt dir ehrlich welcher Service zu dir und deinem Grow passt.
          </p>
          <a
            href={tgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-10 py-4 rounded-lg font-black uppercase text-base inline-flex items-center gap-3"
          >
            <TgIcon />
            Discord beitreten
          </a>
          <p className="text-gray-600 text-xs mt-4">
            Auf Wunsch auch kurzes kostenloses Erstgespräch möglich.
          </p>
        </div>
      </section>
    </div>
  )
}
