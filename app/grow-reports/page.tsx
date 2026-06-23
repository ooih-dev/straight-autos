import Link from 'next/link'
import { smallGrows } from '@/lib/small-grows'

const BASE = 'https://straight-autos.vercel.app'

export const metadata = {
  title: { absolute: 'Kleine Grows, echte Ergebnisse – 2 bis 3 Pflanzen Berichte | Straight Autos' },
  description: 'Autoflower anbauen mit 2-3 Pflanzen: echte Berichte von Einsteigern aus DE/AT/CH. 80er Zelt, Balkon, Fensterbank. Reale Erträge, ehrliche Fehler. Du musst kein Profi sein.',
  keywords: 'autoflower anfänger, kleine grow berichte, 2 pflanzen grow, autoflower einsteiger, 80er zelt grow, balkon grow cannabis, autoflower für anfänger, erster grow cannabis, kleiner grow bericht, autoflower indoor anfänger, cannabis anbau einsteiger',
  alternates: {
    canonical: `${BASE}/grow-reports`,
    languages: {
      'de': `${BASE}/grow-reports`,
      'x-default': `${BASE}/grow-reports`,
    },
  },
  openGraph: {
    title: 'Kleine Grows – 2 bis 3 Pflanzen, echte Berichte | Straight Autos',
    description: 'Autoflower mit 2-3 Pflanzen: Berichte von echten Einsteigern. 80er Zelt, Balkon, Fensterbank. Reale Erträge ohne Profi-Setup.',
    url: `${BASE}/grow-reports`,
    type: 'website',
    locale: 'de_DE',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos – Autoflower Anfänger Grow Berichte 2-3 Pflanzen' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kleine Grows – 2-3 Pflanzen Berichte | Straight Autos',
    description: 'Echte Autoflower Berichte von Einsteigern: Fensterbank, 80er Zelt, Balkon. Reale Erträge, ehrliche Fehler.',
    images: [`${BASE}/og-image.jpg`],
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Grow Reports', item: `${BASE}/grow-reports` },
  ],
}

const collectionJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Kleine Grow-Berichte – 2 bis 3 Pflanzen | Straight Autos',
  description: 'Echte Berichte von Autoflower-Einsteigern mit 2-3 Pflanzen aus Deutschland, Österreich und der Schweiz',
  url: `${BASE}/grow-reports`,
  numberOfItems: smallGrows.length,
  hasPart: smallGrows.map(g => ({
    '@type': 'Article',
    headline: `${g.autor} aus ${g.region}: ${g.anzahlPflanzen} Pflanzen, ${g.ertragGesamt}`,
    author: { '@type': 'Person', name: g.autor },
    datePublished: g.dateISO,
    articleSection: 'Grow Report',
    keywords: `autoflower anfänger, ${g.strainName.toLowerCase()}, ${g.anzahlPflanzen} pflanzen grow`,
  })),
}

const articleJsonLdList = smallGrows.map(g => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: `${g.anzahlPflanzen} Pflanzen, ${g.ertragGesamt}: ${g.autor} baut ${g.strainName} an`,
  author: { '@type': 'Person', name: g.autor },
  datePublished: g.dateISO,
  publisher: { '@type': 'Organization', name: 'Straight Autos', url: BASE },
  description: g.story.slice(0, 200),
  articleBody: g.story,
  keywords: `autoflower anfänger, kleiner grow, ${g.zelt.toLowerCase()}`,
}))

export default function GrowReportsPage() {
  return (
    <div className="min-h-screen" style={{ background: '#080808' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />
      {articleJsonLdList.map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}

      {/* Hero */}
      <section
        className="py-24 px-4 text-center"
        style={{ background: 'linear-gradient(180deg, #0d0900 0%, #080808 100%)' }}
      >
        <div className="max-w-3xl mx-auto">
          <div
            className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}
          >
            Echte Einsteiger-Grows
          </div>
          <h1 className="font-black italic uppercase text-white mb-5 leading-tight" style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}>
            Kleine Grows.<br />
            <span className="text-gold-gradient">Echte Ergebnisse.</span>
          </h1>
          <p className="text-gray-300 text-lg mb-4 leading-relaxed max-w-2xl mx-auto">
            Du musst kein Profi sein mit 10 Pflanzen und 2000-Watt-Lampe. Hier sind echte Berichte von Anfängern die mit 2 oder 3 Pflanzen angefangen haben. Im 80er Zelt. Auf dem Balkon. Auf der Fensterbank.
          </p>
          <p className="text-gray-500 mb-8 text-sm leading-relaxed">
            Mit ehrlichen Fehlern, realen Erträgen und dem was sie gelernt haben.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <div className="px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider" style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', color: '#22c55e' }}>
              🌱 {smallGrows.length} Berichte
            </div>
            <div className="px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>
              ★ DE / AT / CH
            </div>
            <div className="px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider" style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.25)', color: '#60a5fa' }}>
              🏠 2–3 Pflanzen
            </div>
          </div>
        </div>
      </section>

      {/* Einsteiger-Hinweis */}
      <div className="max-w-3xl mx-auto px-4 mb-12">
        <div
          className="rounded-2xl p-6 text-center"
          style={{ background: 'rgba(224,178,58,0.04)', border: '1px solid rgba(224,178,58,0.15)' }}
        >
          <p className="text-gray-300 text-sm leading-relaxed">
            <span className="font-black" style={{ color: '#E0B23A' }}>Warum klein anfangen?</span> Zwei oder drei Pflanzen lassen sich besser beobachten, besser betreuen, und besser aus Fehlern lernen. Du bekommst ein echtes Gefühl für Wachstum, Blüte und Ernte, bevor du größer wirst. Das ist kein Kompromiss. Das ist der richtige Weg.
          </p>
        </div>
      </div>

      {/* Reports Grid */}
      <section className="max-w-5xl mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {smallGrows.map((grow) => (
            <article
              key={grow.slug}
              className="rounded-2xl overflow-hidden flex flex-col"
              style={{ background: '#111', border: '1px solid rgba(224,178,58,0.15)' }}
            >
              {/* Header */}
              <div className="p-6 pb-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <div className="font-black text-white text-base">{grow.autor}</div>
                    <div className="text-xs text-gray-500 mt-0.5">📍 {grow.region}</div>
                  </div>
                  <div
                    className="px-2.5 py-1 rounded-lg text-xs font-black uppercase tracking-wider flex-shrink-0"
                    style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', color: '#22c55e' }}
                  >
                    {grow.anzahlPflanzen} Pflanzen
                  </div>
                </div>
                <div className="font-black text-sm uppercase tracking-wide mt-2" style={{ color: '#E0B23A' }}>
                  {grow.strainName}
                </div>
              </div>

              {/* Stats */}
              <div className="px-6 py-3 grid grid-cols-4 gap-2 text-center" style={{ background: 'rgba(0,0,0,0.3)', borderBottom: '1px solid #1a1a1a' }}>
                <div>
                  <div className="text-gray-600 text-xs uppercase tracking-wider font-bold mb-0.5">Setup</div>
                  <div className="text-gray-300 text-xs font-semibold leading-snug">{grow.zelt.split(',')[0]}</div>
                </div>
                <div>
                  <div className="text-gray-600 text-xs uppercase tracking-wider font-bold mb-0.5">Dauer</div>
                  <div className="font-black text-sm text-white">{grow.dauer}</div>
                </div>
                <div>
                  <div className="text-gray-600 text-xs uppercase tracking-wider font-bold mb-0.5">Gesamt</div>
                  <div className="font-black text-sm" style={{ color: '#E0B23A' }}>{grow.ertragGesamt}</div>
                </div>
                <div>
                  <div className="text-gray-600 text-xs uppercase tracking-wider font-bold mb-0.5">Pro Pflanze</div>
                  <div className="font-black text-xs text-gray-300">{grow.ertragProPflanze.join(' / ')}</div>
                </div>
              </div>

              {/* Story */}
              <div className="px-6 pt-5 pb-4 flex-1">
                <p className="text-gray-400 text-sm leading-relaxed">{grow.story}</p>
              </div>

              {/* Fehler */}
              {grow.fehler && (
                <div
                  className="mx-6 mb-4 rounded-xl p-3"
                  style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.15)' }}
                >
                  <div className="text-xs font-black uppercase tracking-wider mb-1" style={{ color: '#ef4444' }}>
                    Fehler gemacht:
                  </div>
                  <p className="text-gray-500 text-xs leading-relaxed italic">{grow.fehler}</p>
                </div>
              )}

              {/* Gelerntes */}
              <div
                className="mx-6 mb-6 rounded-xl p-4"
                style={{ background: 'rgba(224,178,58,0.05)', border: '1px solid rgba(224,178,58,0.15)' }}
              >
                <div className="text-xs font-black uppercase tracking-wider mb-1.5" style={{ color: '#E0B23A' }}>
                  Was ich gelernt hab:
                </div>
                <p className="text-gray-400 text-xs leading-relaxed italic">{grow.gelerntes}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Discord CTA */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div
            className="rounded-2xl p-8"
            style={{ background: 'linear-gradient(135deg, #1a1200 0%, #111 100%)', border: '1px solid rgba(224,178,58,0.3)' }}
          >
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
              Community beitreten
            </div>
            <h2 className="font-black italic uppercase text-white text-xl mb-3">
              Fragen zu deinem Grow?
            </h2>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Nando und die Community helfen dir direkt im Discord. Foto rein, Frage stellen, Antwort bekommen. Gerade für Anfänger der direkteste Weg.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="https://discord.gg/8nQCZUDqX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-black uppercase text-sm transition-all hover:scale-105"
                style={{ background: '#E0B23A', color: '#000' }}
              >
                Discord beitreten
              </a>
              <Link
                href="/grow-consulting"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-black uppercase text-sm border transition-all hover:scale-105"
                style={{ borderColor: 'rgba(224,178,58,0.4)', color: '#E0B23A', background: 'transparent' }}
              >
                Grow Consulting ansehen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-links */}
      <section className="border-t py-10 px-4 pb-20" style={{ borderColor: '#1a1a1a' }}>
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4 text-sm">
          <Link href="/anbauberichte" className="font-bold hover:text-white transition-colors" style={{ color: '#E0B23A' }}>
            Detaillierte Anbauberichte →
          </Link>
          <Link href="/stories" className="font-bold text-gray-500 hover:text-white transition-colors">
            Grower Stories →
          </Link>
          <Link href="/shop" className="font-bold text-gray-500 hover:text-white transition-colors">
            Sorten entdecken →
          </Link>
          <Link href="/academy" className="font-bold text-gray-500 hover:text-white transition-colors">
            Grow-Academy →
          </Link>
        </div>
      </section>
    </div>
  )
}
