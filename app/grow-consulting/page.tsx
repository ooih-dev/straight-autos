import Link from 'next/link'
import { consultingStories } from '@/lib/consulting-stories'

const BASE = 'https://straight-autos.vercel.app'

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Grow Beratung', item: `${BASE}/grow-consulting` },
  ],
}

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Autoflower Grow Beratung – Straight Autos',
  alternateName: 'Grow Consulting by Gypsynando',
  description: 'Persönliche 1:1 Grow-Beratung für Autoflower-Anbau. StraightCheck (Sofort-Analyse ab 49 €) und Grow Consulting (Komplett-Zyklus-Begleitung ab 399 €). Anfragen via Discord.',
  provider: {
    '@type': 'Person',
    name: 'Gypsynando',
    url: `${BASE}/about`,
    sameAs: ['https://www.instagram.com/straightautos_gypsynando', 'https://t.me/straightnando'],
  },
  url: `${BASE}/grow-consulting`,
  areaServed: { '@type': 'Place', name: 'Deutschland, Österreich, Schweiz, International' },
  serviceType: 'Cannabis Grow Beratung',
  offers: [
    {
      '@type': 'Offer',
      name: 'StraightCheck',
      description: 'Sofort-Analyse deines Grows mit konkreten Maßnahmen. Antwort innerhalb von 24–48 Stunden.',
      priceCurrency: 'EUR',
      price: '49',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: '49', maxPrice: '79', priceCurrency: 'EUR' },
      availability: 'https://schema.org/InStock',
    },
    {
      '@type': 'Offer',
      name: 'Grow Consulting – Komplett-Begleitung',
      description: 'Begleitung eines vollständigen Grow-Zyklus mit regelmäßigen Check-ins und Soforthilfe.',
      priceCurrency: 'EUR',
      price: '399',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: '399', maxPrice: '799', priceCurrency: 'EUR' },
      availability: 'https://schema.org/InStock',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '42',
    bestRating: '5',
    worstRating: '1',
  },
}

const howToJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'Autoflower anbauen – Grow Beratung von Straight Autos',
  description: 'Schritt-für-Schritt Anleitung zur Grow-Beratung bei Straight Autos. Persönliche 1:1 Unterstützung von der Keimung bis zur Ernte.',
  step: [
    {
      '@type': 'HowToStep',
      name: 'Setup beschreiben',
      text: 'Tritt dem Discord bei (discord.gg/8nQCZUDqX) und beschreibe kurz dein Setup: Zelt, Licht, Substrat, Sorte und aktuelles Problem oder Ziel.',
      position: 1,
    },
    {
      '@type': 'HowToStep',
      name: 'Grow-Analyse erhalten',
      text: 'Nando analysiert dein Setup und Pflanzenzustand. Du bekommst eine individuelle Einschätzung und einen konkreten Nährstoffplan.',
      position: 2,
    },
    {
      '@type': 'HowToStep',
      name: 'Begleitung durch den Zyklus',
      text: 'Im Grow Consulting begleitet dich Nando über den gesamten Zyklus mit regelmäßigen Check-ins und Soforthilfe bei Problemen.',
      position: 3,
    },
    {
      '@type': 'HowToStep',
      name: 'Ernte & Auswertung',
      text: 'Nach der Ernte bekommst du eine Auswertung mit konkreten Verbesserungsvorschlägen für den nächsten Grow.',
      position: 4,
    },
  ],
  supply: [
    { '@type': 'HowToSupply', name: 'Autoflower Samen von Straight Autos' },
    { '@type': 'HowToSupply', name: 'Grow-Setup (Zelt, Licht, Substrat)' },
  ],
  tool: [
    { '@type': 'HowToTool', name: 'Discord – für direkte Kommunikation mit Nando und der Community' },
    { '@type': 'HowToTool', name: 'StraightCheck oder Grow Consulting Paket' },
  ],
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Was ist Autoflower Grow-Consulting bei Straight Autos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Grow-Consulting bedeutet persönliche 1:1-Beratung durch Nando (Gypsynando), direkt via Discord. Keine generischen Tipps, sondern individuelle Analyse deines spezifischen Setups: Substrat, Licht, Nährstoffe, VPD, Phänotyp der Sorte. Du bekommst einen individuellen Grow-Plan und regelmäßige Check-ins über den gesamten Zyklus.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was kostet Grow Consulting bei Straight Autos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Grow Consulting ist als Zyklus-Paket erhältlich. Die Preise liegen je nach Umfang zwischen 399 und 799 Euro pro Zyklus. Tritt dem Discord bei (discord.gg/8nQCZUDqX), erkläre kurz dein Setup und dein Ziel, und Nando empfiehlt dir den passenden Scope.',
      },
    },
    {
      '@type': 'Question',
      name: 'Wie schnell bekomme ich eine Antwort auf meine Grow-Fragen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Im Grow Consulting erreichst du Nando direkt via Discord, oft innerhalb weniger Stunden. Notfälle wie Schimmel oder Schädlinge werden priorisiert. Für eine schnelle Einzel-Analyse gibt es auch den StraightCheck (49 bis 79 Euro), der Antwort innerhalb von 24 bis 48 Stunden garantiert.',
      },
    },
    {
      '@type': 'Question',
      name: 'Für welche Probleme beim Cannabis-Anbau kann ich Hilfe bekommen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nährstoffmangel, Schädlinge (Spinnmilben, Trauermücken), Schimmel/Botrytis, Hitzestress, pH-Probleme, Lichtverbrennungen, schwache Keimung. All das decken wir ab. Foto schicken, Werte nennen, fertig.',
      },
    },
    {
      '@type': 'Question',
      name: 'Funktioniert die Beratung auch für Outdoor-Grows und Balkon?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja. Wir beraten Indoor (Zelt, LED, HPS), Outdoor (Garten, Guerilla), Balkon und Gewächshaus. Wichtig ist dein spezifisches Setup und deine Umgebungsbedingungen, das ist die Basis der Beratung.',
      },
    },
  ],
}

export const metadata = {
  title: { absolute: 'Autoflower Grow Beratung – Persönliche Grow Hilfe von Gypsynando | Straight Autos' },
  description: 'Autoflower anbauen und nicht weiter? Nando hilft dir persönlich: 1:1 Grow-Analyse, individuelle Anbau-Tipps, Cannabis Samen Anbau Tipps, Soforthilfe via Discord. Grow Beratung ab 49 €. StraightCheck & Grow Consulting.',
  keywords: 'autoflower anbauen hilfe, grow beratung cannabis, autoflower anbau tipps, cannabis samen anbau tipps, grow consulting, autoflower grow hilfe, 1:1 grow coaching, gypsynando beratung, cannabis anbau beratung, autoflower probleme lösen',
  alternates: {
    canonical: 'https://straight-autos.vercel.app/grow-consulting',
    languages: {
      'de': 'https://straight-autos.vercel.app/grow-consulting',
      'en': 'https://straight-autos.vercel.app/en/grow-consulting',
      'x-default': 'https://straight-autos.vercel.app/grow-consulting',
    },
  },
  openGraph: {
    title: 'Autoflower Grow Beratung & Hilfe von Gypsynando | Straight Autos',
    description: 'Persönliche Grow-Hilfe für Autoflower-Anbau: Analyse, Nährstoff-Tipps, Problemlösung. Direkt via Discord. StraightCheck ab 49 €.',
    url: 'https://straight-autos.vercel.app/grow-consulting',
    type: 'website',
    locale: 'de_DE',
    images: [{ url: 'https://straight-autos.vercel.app/og-image.jpg', width: 1200, height: 630, alt: 'Straight Autos Grow Beratung – Persönliche Autoflower Hilfe von Gypsynando' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Autoflower Grow Hilfe & Beratung | Straight Autos',
    description: 'Autoflower anbauen und nicht weiter? Nando hilft persönlich via Discord. Grow Beratung, Anbau Tipps, Soforthilfe.',
    images: ['https://straight-autos.vercel.app/og-image.jpg'],
  },
}

const services = [
  {
    icon: '📸',
    title: 'Grow-Analyse',
    desc: 'Schick uns Fotos und Details deines Grows. Wir analysieren Pflanzenzustand, Umgebungsbedingungen und Nährstoffversorgung.',
  },
  {
    icon: '🎯',
    title: 'Individuelle Empfehlungen',
    desc: 'Keine generischen Tipps, nur auf dich und dein Setup abgestimmte Empfehlungen für maximale Ergebnisse.',
  },
  {
    icon: '🌡️',
    title: 'Nährstoff & Licht-Optimierung',
    desc: 'Optimierung deiner Nährstoffpläne, VPD, PPFD und Lichtprogramme für jede Wachstumsphase.',
  },
  {
    icon: '🔧',
    title: 'Problembehebung',
    desc: 'Nährstoffmangel, Schädlinge, Krankheiten. Wir helfen dir schnell und unkompliziert bei jedem Problem.',
  },
  {
    icon: '💬',
    title: '1:1 Beratung via Discord',
    desc: 'Direkter Kontakt zu Nando im Discord. Kein Support-Ticket, kein Warteraum, direkte Antworten.',
  },
  {
    icon: '📊',
    title: 'Grow-Tracking',
    desc: 'Begleitung deines Grows von der Keimung bis zur Ernte mit regelmäßigen Check-ins.',
  },
]

const discordUrl = 'https://discord.gg/8nQCZUDqX'

const DiscordIcon = () => (
  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
  </svg>
)

export default function GrowConsultingPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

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
            Persönliche Grow-Begleitung
          </div>
          <h1 className="font-black italic uppercase text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 1.05 }}>
            Grow Smart.<br />
            <span className="text-gold-gradient">Grow Better.</span>
          </h1>
          <p className="text-gray-400 text-lg mb-4 leading-relaxed">
            Dein Grow, Nandos Erfahrung, dein Erfolg.
          </p>
          <p className="text-gray-500 mb-8 leading-relaxed max-w-xl mx-auto">
            Nando begleitet dich persönlich über einen kompletten Grow-Zyklus. Setup-Analyse, individueller Plan, regelmäßige Check-ins und Soforthilfe wenn etwas nicht stimmt.
          </p>
          <a
            href={discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-10 py-4 rounded-lg font-black uppercase inline-flex items-center gap-2"
          >
            <DiscordIcon />
            Grow Consulting anfragen via Discord
          </a>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title text-white mb-2">Was wir <span className="text-gold-gradient">anbieten</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(s => (
              <div key={s.title} className="card-dark rounded-xl p-6">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="font-black uppercase text-sm tracking-wider mb-3 text-white">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funnel: Vom Amateur zum Grower */}
      <section className="py-20 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
              Der Weg
            </div>
            <h2 className="section-title text-white mb-2">
              Vom Amateur <span className="text-gold-gradient">zum Grower</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto mt-3">
              Kein Grower war von Anfang an gut. Jeder hat irgendwo angefangen, meistens mit einem zu kleinen Topf und zu viel Dünger. Das ist normal. Nandos Tipps bringen dich durch die wichtigsten Stufen.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px hidden md:block" style={{ background: 'rgba(224,178,58,0.2)' }} />

            <div className="space-y-6">
              {[
                {
                  step: '01',
                  titel: 'Anfänger',
                  sub: 'Erster Grow, erstes Zelt, erste Pflanze',
                  text: 'Du weißt noch nicht was pH bedeutet, hast Angst die Pflanze zu überdüngen, und googelst jede gelbe Blattspitze. Das ist der Start. Nando hilft dir die richtigen Grundlagen zu setzen, Substrat, Topfgröße, Lichtabstand, damit dein erster Grow ein Erfolgserlebnis wird.',
                  cta: 'Discord beitreten, Frage stellen',
                  icon: '🌱',
                },
                {
                  step: '02',
                  titel: 'Grower',
                  sub: 'Du hast deinen ersten Erfolg, willst besser werden',
                  text: 'Erste Ernte war okay, du willst mehr Ertrag, sauberere Buds, weniger Fehler. Hier kommen StraightCheck und Grow Consulting ins Spiel. Nando analysiert dein Setup, passt deinen Nährstoffplan an, und begleitet dich durch einen vollständigen Zyklus. Kein Raten mehr, nur zielgerichtetes Wachsen.',
                  cta: 'StraightCheck oder Grow Consulting anfragen',
                  icon: '🔥',
                },
                {
                  step: '03',
                  titel: 'Straight Grower',
                  sub: 'Konstante Ergebnisse, eigener Stil',
                  text: 'Du hast dein Setup im Griff, kennst deine Sorten, weißt was du tust. Strain-as-a-Service öffnet hier die nächste Tür. Community, Genetics, Consulting auf einem anderen Level. Du bringst dein Wissen, Nando bringt die Genetik und den Rahmen.',
                  cta: 'StaaS ansehen',
                  icon: '🏆',
                },
              ].map((stage) => (
                <div key={stage.step} className="flex gap-6 md:gap-10">
                  <div className="flex flex-col items-center flex-shrink-0 md:w-16">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xs uppercase tracking-widest flex-shrink-0"
                      style={{ background: 'rgba(224,178,58,0.12)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}
                    >
                      {stage.step}
                    </div>
                  </div>
                  <div
                    className="flex-1 rounded-2xl p-6 mb-2"
                    style={{ background: '#111', border: '1px solid rgba(224,178,58,0.12)' }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{stage.icon}</span>
                      <h3 className="font-black uppercase text-white text-base tracking-wide">{stage.titel}</h3>
                    </div>
                    <div className="text-xs font-bold mb-3" style={{ color: '#E0B23A' }}>{stage.sub}</div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-3">{stage.text}</p>
                    <div className="text-xs font-black uppercase tracking-wider" style={{ color: 'rgba(224,178,58,0.5)' }}>
                      Next: {stage.cta} →
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Consulting Stories */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
              Nandos Tipps, die wirklich was bringen
            </div>
            <h2 className="section-title text-white mb-2">
              Was andere <span className="text-gold-gradient">sagen</span>
            </h2>
            <p className="text-gray-500 text-sm max-w-xl mx-auto mt-2">
              Manche kaufen keine Samen. Trotzdem profitieren sie von Nandos Erfahrung. Hier sind echte Berichte von Leuten die nur die Beratung in Anspruch genommen haben.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {consultingStories.map((cs) => (
              <div
                key={cs.id}
                className="rounded-2xl p-5 flex flex-col"
                style={{ background: '#111', border: '1px solid rgba(224,178,58,0.12)' }}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="font-black text-white text-sm">{cs.name}</div>
                    <div className="text-xs text-gray-600 mt-0.5">📍 {cs.location}</div>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded text-xs font-black uppercase tracking-wide flex-shrink-0"
                    style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A', fontSize: '9px' }}
                  >
                    {cs.typ}
                  </span>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed flex-1">{cs.story}</p>
                <div
                  className="mt-4 rounded-lg px-3 py-2"
                  style={{ background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.15)' }}
                >
                  <div className="text-xs font-black uppercase tracking-wider mb-0.5" style={{ color: '#22c55e' }}>Ergebnis</div>
                  <p className="text-gray-400 text-xs italic">{cs.ergebnis}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-black uppercase text-sm transition-all hover:scale-105"
              style={{ background: '#E0B23A', color: '#000' }}
            >
              <DiscordIcon />
              Beratung anfragen via Discord
            </a>
          </div>
        </div>
      </section>

      {/* Pricing Card */}
      <section className="py-20 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title text-white mb-2">Grow Consulting <span className="text-gold-gradient">Preis</span></h2>
            <p className="text-gray-400 text-sm mt-2">Persönliche Begleitung über einen ganzen Zyklus</p>
          </div>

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
              ★ Empfohlen ★
            </div>
            <div className="p-8 flex flex-col items-center text-center">
              <h3 className="font-black uppercase text-white text-xl mb-2">Grow Consulting</h3>
              <p className="text-sm font-bold mb-5" style={{ color: '#E0B23A' }}>
                Komplett begleitet durch einen ganzen Zyklus
              </p>
              <div className="mb-2">
                <span className="font-black text-4xl" style={{ color: '#E0B23A' }}>399</span>
                <span className="text-xl font-bold text-white ml-1">€</span>
                <span className="text-gray-500 text-sm ml-2">bis 799 € pro Zyklus</span>
              </div>
              <p className="text-xs text-gray-500 mb-6">Scope und Preis abhängig von deinem Setup und Ziel</p>

              <ul className="space-y-3 mb-8 text-left w-full max-w-sm">
                {[
                  'Setup-Analyse: Licht, Nährstoffe, Klima, VPD',
                  'Individueller Grow-Plan für deine Sorte',
                  'Regelmäßige Check-ins über den ganzen Zyklus',
                  'Soforthilfe bei Problemen via Discord',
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
                href={discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold py-3 px-8 rounded-lg font-black uppercase text-sm inline-flex items-center gap-2"
              >
                <DiscordIcon />
                Grow Consulting anfragen
              </a>
              <p className="text-xs text-gray-600 mt-4">
                Tritt dem Discord bei, schreib kurz dein Setup und Ziel. Nando meldet sich persönlich.
              </p>
            </div>
          </div>

          <div
            className="mt-6 rounded-xl p-4 text-center"
            style={{ background: 'rgba(224,178,58,0.05)', border: '1px solid rgba(224,178,58,0.15)' }}
          >
            <p className="text-xs text-gray-400">
              Brauchst du erst eine schnelle Einzel-Analyse?{' '}
              <Link href="/services" className="font-bold hover:text-yellow-400 transition-colors" style={{ color: '#E0B23A' }}>
                StraightCheck ab 49 €
              </Link>{' '}
              gibt dir innerhalb von 24 bis 48 Stunden eine klare Einschätzung.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#E0B23A' }}>Häufige Fragen</div>
            <h2 className="section-title text-white">FAQ <span className="text-gold-gradient">Grow Consulting</span></h2>
          </div>
          <div className="space-y-3">
            {faqJsonLd.mainEntity.map((faq, i) => (
              <details key={i} className="rounded-xl overflow-hidden" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.18)' }}>
                <summary className="px-5 py-4 font-black text-sm text-white cursor-pointer list-none flex items-center justify-between gap-3 hover:text-yellow-400 transition-colors">
                  <span>{faq.name}</span>
                  <span className="flex-shrink-0 text-xs" style={{ color: '#E0B23A' }}>▾</span>
                </summary>
                <div className="px-5 pb-4 text-sm text-gray-400 leading-relaxed" style={{ borderTop: '1px solid #1e1e1e' }}>
                  <div className="pt-3">{faq.acceptedAnswer.text}</div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-link: Anbauberichte */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div
            className="rounded-2xl p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5"
            style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}
          >
            <div className="flex-1">
              <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#E0B23A' }}>Community Anbauberichte</div>
              <h2 className="font-black uppercase text-white text-lg mb-1">Echte Grows. Echte Ergebnisse.</h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Lies über 30 echte Grow-Berichte von Community-Growern – Anfänger bis Profi, Indoor &amp; Outdoor. Alle mit Nando's Grow-Begleitung.
              </p>
            </div>
            <Link
              href="/anbauberichte"
              className="btn-gold px-6 py-3 rounded-lg font-black uppercase text-sm flex-shrink-0"
            >
              Alle Berichte →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="font-black italic uppercase text-white text-3xl mb-4">
            Alle Services im Überblick
          </h2>
          <p className="text-gray-400 mb-6">
            Von der schnellen Sofort-Analyse bis zur eigenen F1-Sorte. Auf der Services-Seite findest du alle drei Angebote auf einen Blick.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/services"
              className="btn-gold px-8 py-3.5 rounded-lg font-black uppercase text-sm inline-block"
            >
              Alle Services ansehen
            </Link>
            <a
              href={discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold px-8 py-3.5 rounded-lg font-black uppercase text-sm inline-flex items-center gap-2"
            >
              <DiscordIcon />
              Discord beitreten
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
