import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Strain as a Service – Deine eigene F1-Autoflower-Sorte | Straight Autos' },
  description: 'Strain as a Service von Gypsynando: deine eigene exklusive F1-Autoflower-Sorte, gezüchtet von Grund auf. Genetik, Begleitung, Masterclass-Wissen, nummeriertes Echtheitszertifikat. 8 Monate, 3 Stufen, limitierte Slots.',
  keywords: 'strain as a service, eigene cannabis sorte züchten, F1 hybrid autoflower, custom cannabis genetik, straight autos züchtung, gypsynando breeder, autoflower züchter deutschland, eigene sorte, cannabis genetik service',
  alternates: { canonical: `${BASE}/staas` },
  openGraph: {
    title: 'Strain as a Service – Deine eigene F1-Autoflower-Sorte | Straight Autos',
    description: 'Gypsynando züchtet deine eigene exklusive F1-Autoflower. 8 Monate Prozess, persönliche Begleitung, volle Namensrechte, nummeriertes Zertifikat. Limitierte Slots.',
    url: `${BASE}/staas`,
    type: 'website',
    locale: 'de_DE',
    images: [{ url: `${BASE}/real-logo-v2.jpg`, width: 850, height: 1000, alt: 'Straight Autos – Strain as a Service' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Strain as a Service – Deine eigene F1-Autoflower | Straight Autos',
    description: 'Deine eigene exklusive Autoflower-Genetik, gezüchtet von Nando. 3 Stufen, limitierte Slots, volles Namensrecht.',
    images: [`${BASE}/real-logo-v2.jpg`],
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE}/services` },
    { '@type': 'ListItem', position: 3, name: 'Strain as a Service', item: `${BASE}/staas` },
  ],
}

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Strain as a Service – Eigene F1-Autoflower-Sorte',
  description: 'Gypsynando züchtet über 8 Monate deine eigene exklusive F1-Autoflower-Kreuzung. Inklusive Briefing, Eltern-Selektion, Pheno-Hunt, Kreuzung, F1-Samen, Echtheitszertifikat und vollem Namensrecht.',
  provider: {
    '@type': 'Person',
    name: 'Gypsynando',
    url: `${BASE}/about`,
    sameAs: ['https://www.instagram.com/straightautos_gypsynando', 'https://t.me/straightnando'],
  },
  url: `${BASE}/staas`,
  areaServed: { '@type': 'GeoShape', name: 'International' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Strain as a Service Stufen',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Foundation',
        description: 'Eigene F1-Sorte, monatliche Updates, F1-Samen-Paket, Echtheitszertifikat.',
        priceCurrency: 'EUR',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: '7500', maxPrice: '9000', priceCurrency: 'EUR' },
      },
      {
        '@type': 'Offer',
        name: 'Signature',
        description: 'Full-Service F1-Züchtung, garantierter exklusiver Slot, erweitertes Samen-Paket, volles Namensrecht.',
        priceCurrency: 'EUR',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: '12000', maxPrice: '15000', priceCurrency: 'EUR' },
      },
      {
        '@type': 'Offer',
        name: 'Heritage Founder-Slot',
        description: 'Ultra-limitiert 1 bis 3 Plätze pro Jahr. Erweiterte Dokumentation, Nando als Co-Breeder-Credit, für Sammler und Investoren.',
        priceCurrency: 'EUR',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: '18000', maxPrice: '25000', priceCurrency: 'EUR' },
      },
    ],
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Was ist Strain as a Service bei Straight Autos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Strain as a Service bedeutet: Nando (Gypsynando) züchtet über 8 Monate eine exklusive F1-Autoflower-Sorte nur fuer dich. Du bringst deine Vorstellung ein, er bringt Genetik, Know-how und Execution. Am Ende gehoert dir eine Sorte mit deinem Namen, nummerierten Zertifikaten und echten F1-Samen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was ist im Preis enthalten?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Abhaengig von der Stufe: Eltern-Auswahl, Pheno-Hunt, Kreuzung, F1-Samen-Paket, monatliche Updates, nummeriertes Echtheits-Zertifikat, volles Namensrecht auf die Sorte, und je nach Stufe persoenliches Briefing und Nandos Co-Breeder-Credit.',
      },
    },
    {
      '@type': 'Question',
      name: 'Wie lange dauert der Prozess?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ca. 8 Monate von Briefing bis Uebergabe. 5 Schritte: Briefing, Eltern-Auswahl, Pheno-Hunt, Kreuzung, Uebergabe. Du bekommst monatliche Updates.',
      },
    },
    {
      '@type': 'Question',
      name: 'Wie viele Plaetze gibt es pro Jahr?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Limitiert. Foundation und Signature: wenige Plaetze pro Jahr. Heritage Founder-Slot: maximal 1 bis 3 Plaetze jaehrlich. Wer einen will, muss fruehzeitig anfragen.',
      },
    },
  ],
}

const steps = [
  { n: '01', title: 'Briefing', desc: 'Du beschreibst deine Vorstellung: Geschmack, Effekt, Struktur. Wir legen gemeinsam fest, was die Sorte leisten soll.' },
  { n: '02', title: 'Eltern-Auswahl', desc: 'Nando selektiert aus dem bestehenden Straight-Autos-Genpool und bewaehrten Linien die besten Kandidaten fuer deine Kreuzung.' },
  { n: '03', title: 'Pheno-Hunt', desc: 'Mehrere Phänotyten werden angebaut, ausgewertet und nach deinen Vorgaben selektiert. Du bekommst monatliche Foto-Updates.' },
  { n: '04', title: 'Kreuzung & F1', desc: 'Die besten Eltern werden gekreuzt. Erste echte F1-Samen entstehen, die Basis deiner exklusiven Sorte.' },
  { n: '05', title: 'Übergabe', desc: 'Du erhältst dein F1-Samen-Paket, das nummerierte Echtheits-Zertifikat, den Züchtungs-Log und das Namensrecht. Deine Sorte gehört dir.' },
]

const tiers = [
  {
    name: 'Foundation',
    price: '7.500',
    maxPrice: '9.000',
    badge: null,
    highlight: false,
    desc: 'Einstieg in die exklusive F1-Züchtung.',
    features: [
      'Eigene F1-Custom-Sorte (Autoflower)',
      'Eltern-Selektion aus SA-Genpool',
      'Monatliche Foto-Updates',
      'F1-Samen-Paket (mindestens 20 Seeds)',
      'Nummeriertes Echtheitszertifikat',
      'Volle Namensrechte auf die Sorte',
    ],
    cta: 'Foundation anfragen',
  },
  {
    name: 'Signature',
    price: '12.000',
    maxPrice: '15.000',
    badge: '★ Beliebteste Wahl ★',
    highlight: true,
    desc: 'Full-Service F1-Züchtung, garantierter Slot, erweitertes Paket.',
    features: [
      'Alles aus Foundation',
      'Garantierter exklusiver Slot',
      'Erweitertes F1-Samen-Paket (mindestens 50 Seeds)',
      'Persönliches monatliches Briefing mit Nando',
      'Vollständiger Züchtungs-Log und Dokumentation',
      'Marketing-Ready Strain-Sheet für Social/Presse',
    ],
    cta: 'Signature anfragen',
  },
  {
    name: 'Heritage Founder-Slot',
    price: '18.000',
    maxPrice: '25.000',
    badge: '🔥 Nur 1-3 Slots / Jahr',
    highlight: false,
    desc: 'Für Sammler und Investoren. Ein Projekt das bleibt. Maximal 1 bis 3 Plätze weltweit pro Jahr.',
    features: [
      'Alles aus Signature',
      'Nando als Co-Breeder-Credit auf der Sorte',
      'Erweiterte Archiv-Dokumentation & Züchtungs-Logbuch',
      'Persönliches Founder-Briefing direkt mit Nando',
      'Lifetime-Priority auf alle Folgeprojekte',
      'Nummeriertes Collector-Zertifikat mit Nandos Signatur',
    ],
    cta: '🔐 Jetzt Founder-Slot sichern',
  },
]

const includes = [
  { icon: '🧬', title: 'Echte Genetik', desc: 'Nandos persönlich selektierter Genpool. Keine Massenware, keine kopierten Linien. Jede Elternsorte hat eine Geschichte.' },
  { icon: '🎓', title: 'Masterclass-Wissen', desc: 'Über 20 Jahre Anbau-Erfahrung fliessen in jede Kreuzung ein. Pheno-Hunt, Selektion, Stabilisierung. Nandos know-how steht hinter dem Prozess.' },
  { icon: '👤', title: 'Persönliche Begleitung', desc: 'Du bist kein Auftraggeber im Hintergrund. Nando hält dich über jeden Schritt auf dem Laufenden, von der ersten Kreuzung bis zur Übergabe.' },
  { icon: '📜', title: 'Nummeriertes Zertifikat', desc: 'Jede Sorte bekommt ein nummeriertes Echtheits-Zertifikat. Deine Sorte, dein Name, Nandos Bestätigung. Einmalig, nicht reproduzierbar.' },
  { icon: '🏷️', title: 'Volles Namensrecht', desc: 'Du benennst die Sorte. Du hast das Recht, sie unter diesem Namen zu kultivieren, zu dokumentieren und weiterzugeben.' },
  { icon: '🔒', title: '50/50-Zahlungsstruktur', desc: '50% bei Projektstart, 50% bei Übergabe. Kein Risiko auf deine Seite. Wir starten erst, wenn die erste Hälfte sitzt.' },
]

export default function StaaSPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* HERO */}
      <section
        className="relative py-28 px-4 text-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1200 0%, #0a0a0a 70%)' }}
      >
        <div className="relative max-w-3xl mx-auto">
          <div
            className="inline-block mb-6 px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest"
            style={{ background: 'rgba(224,178,58,0.15)', border: '1px solid rgba(224,178,58,0.5)', color: '#E0B23A' }}
          >
            ★ Nandos Premium-Züchtungsservice ★
          </div>

          <h1 className="font-black italic uppercase leading-none mb-6 text-white" style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)' }}>
            Strain as a<br />
            <span className="text-gold-gradient">Service.</span>
          </h1>

          <p className="text-gray-300 text-xl mb-4 max-w-2xl mx-auto leading-relaxed">
            Nando züchtet deine eigene exklusive F1-Autoflower-Sorte. Von der ersten Kreuzung bis zum nummerierten Echtheits-Zertifikat.
          </p>
          <p className="text-gray-500 text-sm mb-10 max-w-xl mx-auto">
            8 Monate Prozess. Volle Namensrechte. Limitierte Slots. Anfragen via Discord.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://discord.gg/8nQCZUDqX"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-base inline-block"
            >
              Slot anfragen via Discord
            </a>
            <Link
              href="#stufen"
              className="px-10 py-4 rounded-xl font-black uppercase text-sm inline-block"
              style={{ background: '#111', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.35)' }}
            >
              Stufen & Preise ansehen
            </Link>
          </div>
        </div>
      </section>

      {/* FOUNDER CREDIBILITY */}
      <section className="py-20 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: '#E0B23A' }}>
                Warum Nando. Warum Straight Autos.
              </div>
              <h2 className="font-black italic uppercase text-white mb-6" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)' }}>
                Gegründet 2024.<br />
                <span className="text-gold-gradient">Aufgebaut seit 2002.</span>
              </h2>

              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Nando hatte seinen ersten Kontakt mit Cannabis im Jahr 2000. Die echte Leidenschaft für Genetik und Anbau kam um 2002. Seitdem hat er nie aufgehört.
                </p>
                <p>
                  Damals war er viel auf Montage, wochenlang nicht zu Hause. Normale Pflanzen sind in dieser Zeit eingegangen. Autoflower nicht. Ein Kumpel brachte ihn auf Ruderalis-Genetik. Sie bauten zusammen die ersten Lowrider an, draußen, fast ohne Aufwand. In einem einzigen Sommer drei Runs. Das hat alles verändert.
                </p>
                <p>
                  Aus dieser Praxis, diesen Enttäuschungen und diesen Erfolgen ist das Know-how entstanden, das heute in jeden StaaS-Auftrag fliesst. Keine Theorie, keine YouTube-Kurse. Echter Grow, echter Fehlschlag, echte Erfahrung.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center font-black text-black text-xl flex-shrink-0"
                  style={{ background: '#E0B23A' }}
                >
                  N
                </div>
                <div>
                  <div className="font-black text-white">Gypsynando</div>
                  <div className="text-xs text-gray-500">Gründer & Züchter · Straight Autos · EST. 2024</div>
                  <div className="text-xs text-gray-600 mt-0.5">Erster Kontakt 2000 · Autoflower seit 2002</div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                {[
                  { n: '20+', label: 'Jahre Erfahrung' },
                  { n: '17', label: 'Eigene Sorten' },
                  { n: '3', label: 'Slots pro Jahr' },
                ].map(stat => (
                  <div
                    key={stat.label}
                    className="rounded-xl p-4 text-center"
                    style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.2)' }}
                  >
                    <div className="font-black text-2xl" style={{ color: '#E0B23A' }}>{stat.n}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Portrait */}
            <div className="flex justify-center">
              <div
                className="relative w-full max-w-xs rounded-2xl overflow-hidden"
                style={{ border: '2px solid rgba(224,178,58,0.4)', boxShadow: '0 0 60px rgba(224,178,58,0.15)' }}
              >
                <Image
                  src="/nando.jpg"
                  alt="Gypsynando – Gründer Straight Autos, Züchter"
                  width={862}
                  height={1280}
                  className="w-full h-auto block"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 px-4 py-4"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.5) 60%, transparent 100%)' }}
                >
                  <p className="font-black uppercase text-sm" style={{ color: '#E0B23A' }}>Gypsynando</p>
                  <p className="text-xs text-gray-400">Gründer · Züchter · Straight Autos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS StaaS */}
      <section className="py-20 px-4" style={{ background: '#0a0a0a' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Das Konzept</div>
            <h2 className="font-black italic uppercase text-white" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)' }}>
              Was steckt in <span className="text-gold-gradient">Strain as a Service</span>?
            </h2>
            <p className="text-gray-500 text-sm mt-3 max-w-xl mx-auto">
              StaaS ist mehr als Züchtungsauftrag. Es ist Genetik plus Wissen plus Begleitung, alles aus einer Hand.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {includes.map((item, i) => (
              <div
                key={i}
                className="rounded-2xl p-6"
                style={{ background: '#111', border: '1px solid #1e1e1e' }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.25)' }}
                >
                  {item.icon}
                </div>
                <h3 className="font-black uppercase text-sm tracking-wider mb-2" style={{ color: '#E0B23A' }}>{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>8 Monate · 5 Schritte</div>
            <h2 className="font-black italic uppercase text-white" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)' }}>
              Der <span className="text-gold-gradient">Prozess</span>
            </h2>
          </div>

          <div className="space-y-0">
            {steps.map((step, i) => (
              <div key={step.n} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0"
                    style={{ background: 'rgba(224,178,58,0.15)', border: '2px solid rgba(224,178,58,0.5)', color: '#E0B23A' }}
                  >
                    {step.n}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-px flex-1 my-2" style={{ background: 'rgba(224,178,58,0.15)', minHeight: '32px' }} />
                  )}
                </div>
                <div className="pb-8">
                  <div className="font-black uppercase text-sm tracking-wider mb-1" style={{ color: '#E0B23A' }}>{step.title}</div>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="mt-6 rounded-xl p-5 text-center"
            style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.25)' }}
          >
            <p className="text-sm text-gray-400">
              Zahlung: <strong style={{ color: '#E0B23A' }}>50% bei Projektstart</strong> und <strong style={{ color: '#E0B23A' }}>50% bei Übergabe</strong>. Kein Vorleistungsrisiko auf deine Seite.
            </p>
          </div>
        </div>
      </section>

      {/* TIERS */}
      <section id="stufen" className="py-20 px-4" style={{ background: '#0a0a0a' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Drei Stufen</div>
            <h2 className="font-black italic uppercase text-white" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)' }}>
              Stufen & <span className="text-gold-gradient">Preise</span>
            </h2>
            <p className="text-gray-500 text-sm mt-3">Alle Stufen beinhalten deine eigene F1-Autoflower-Sorte mit Namensrecht und Zertifikat. Anfragen via Discord.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {tiers.map((tier, i) => (
              <div
                key={i}
                className="rounded-2xl p-7 flex flex-col"
                style={{
                  background: tier.highlight ? 'linear-gradient(135deg, #1a1200 0%, #111 100%)' : '#111',
                  border: tier.highlight ? '2px solid #E0B23A' : '1px solid #2a2a2a',
                  boxShadow: tier.highlight ? '0 0 40px rgba(224,178,58,0.15)' : 'none',
                  position: 'relative',
                }}
              >
                {tier.badge && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider whitespace-nowrap"
                    style={{
                      background: tier.name === 'Heritage Founder-Slot' ? '#1a1200' : '#E0B23A',
                      color: tier.name === 'Heritage Founder-Slot' ? '#E0B23A' : '#000',
                      border: tier.name === 'Heritage Founder-Slot' ? '1px solid rgba(224,178,58,0.5)' : 'none',
                    }}
                  >
                    {tier.badge}
                  </div>
                )}

                <div className="mb-6">
                  <div className="font-black uppercase text-sm tracking-widest mb-1" style={{ color: '#E0B23A' }}>{tier.name}</div>
                  <div className="text-3xl font-black text-white mb-1">
                    ab {tier.price} €
                  </div>
                  <div className="text-xs text-gray-500">bis {tier.maxPrice} € · 50/50-Zahlung</div>
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">{tier.desc}</p>
                </div>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <span className="flex-shrink-0 mt-0.5" style={{ color: '#E0B23A' }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="https://discord.gg/8nQCZUDqX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 rounded-xl font-black uppercase text-sm text-center block ${tier.highlight ? 'btn-gold' : ''}`}
                  style={tier.highlight ? {} : { background: '#1a1a1a', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.35)' }}
                >
                  {tier.cta} →
                </a>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-gray-600 mt-6">
            Alle Preise netto. Kein Mindestbestellwert. Anfragen sind unverbindlich.
          </p>
        </div>
      </section>

      {/* WHO IS IT FOR */}
      <section className="py-16 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-black italic uppercase text-white text-2xl">
              Für wen ist <span className="text-gold-gradient">StaaS</span>?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: '🏆', title: 'Sammler', desc: 'Du willst eine Sorte, die nur dir gehört. Kein Copy-Paste aus dem Katalog, eine Kreuzung mit deinem Namen dran.' },
              { icon: '🧬', title: 'Züchter & Enthusiasten', desc: 'Du willst verstehen wie F1-Hybriden entstehen und an einem echten Projekt beteiligt sein, nicht nur Seed-Consumer.' },
              { icon: '💼', title: 'Unternehmer', desc: 'Du baust eine eigene Brand auf und brauchst eine exklusive Signature-Sorte als Alleinstellungsmerkmal. StaaS liefert die Genetik.' },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-2xl p-6"
                style={{ background: 'rgba(224,178,58,0.04)', border: '1px solid rgba(224,178,58,0.2)' }}
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-black uppercase text-sm tracking-wider mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4" style={{ background: '#0a0a0a' }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-black italic uppercase text-white text-2xl">
              Häufige <span className="text-gold-gradient">Fragen</span>
            </h2>
          </div>
          <div className="space-y-4">
            {[
              { q: 'Was bekomme ich am Ende?', a: 'Du bekommst dein F1-Samen-Paket (je nach Stufe 20 bis 50+ Seeds), ein nummeriertes Echtheits-Zertifikat, einen vollständigen Züchtungs-Log und das Namensrecht auf deine Sorte. Die Sorte gehört dir.' },
              { q: 'Was bedeutet Autoflower F1?', a: 'F1 = erste Filialgeneration, die erste direkte Kreuzung zweier selektierter Elternpflanzen. Autoflower bedeutet Ruderalis-Genetik, blüht automatisch ohne Lichtwechsel. Deine Sorte ist damit sofort reproduzierbar und stabil in der ersten Generation.' },
              { q: 'Wie ist die Zahlung geregelt?', a: '50% bei Projektstart, 50% bei Übergabe. Kein vollständiges Vorleistungsrisiko auf deiner Seite. Details werden im persönlichen Briefing mit Nando besprochen.' },
              { q: 'Kann ich die Sorte selbst verkaufen?', a: 'Das Namensrecht liegt bei dir. Was du mit deiner Sorte machst, ist deine Entscheidung. Nando verkauft sie nicht weiter. Sie bleibt exklusiv für dich.' },
              { q: 'Wie viele Slots gibt es?', a: 'Limitiert, bewusst. Foundation und Signature: wenige Plätze pro Jahr. Heritage Founder-Slot: maximal 1 bis 3 Plätze jaehrlich. Wer einen will, fragt früh an.' },
            ].map((faq, i) => (
              <details
                key={i}
                className="rounded-xl overflow-hidden"
                style={{ background: '#111', border: '1px solid #222' }}
              >
                <summary
                  className="px-5 py-4 cursor-pointer font-black text-sm text-white flex items-center justify-between"
                  style={{ listStyle: 'none' }}
                >
                  <span>{faq.q}</span>
                  <span style={{ color: '#E0B23A', flexShrink: 0, marginLeft: 8 }}>+</span>
                </summary>
                <div className="px-5 pb-4 text-sm text-gray-400 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="py-24 px-4 text-center"
        style={{ background: 'linear-gradient(135deg, #1a1200 0%, #0a0a0a 100%)' }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-center mb-4">
            <span className="font-black tracking-[0.3em]" style={{ color: 'rgba(224,178,58,0.45)', fontSize: '20px' }}>★ ◆ ★</span>
          </div>
          <h2 className="font-black italic uppercase text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Deine Sorte wartet <span className="text-gold-gradient">nicht</span>.
          </h2>
          <p className="text-gray-400 mb-3">Slots sind limitiert. Wer einen will, muss früh anfragen. Heritage-Slots 2026 fast vergeben.</p>
          <p className="text-gray-600 text-xs mb-8">Alle Anfragen landen direkt bei Nando im Discord. Keine Warteschlange, kein Bot.</p>
          <a
            href="https://discord.gg/8nQCZUDqX"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-12 py-5 rounded-xl font-black uppercase text-base inline-block"
          >
            Jetzt Slot anfragen via Discord
          </a>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center text-sm text-gray-600">
            <span>oder</span>
            <Link href="/services" className="hover:text-yellow-400 transition-colors" style={{ color: '#E0B23A' }}>
              Alle Services ansehen →
            </Link>
            <Link href="/about" className="hover:text-yellow-400 transition-colors" style={{ color: '#888' }}>
              Mehr über Nando →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
