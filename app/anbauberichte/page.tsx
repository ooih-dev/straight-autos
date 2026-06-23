import Link from 'next/link'
import { reports } from '@/lib/reports'

const BASE = 'https://straight-autos.vercel.app'

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Anbauberichte', item: `${BASE}/anbauberichte` },
  ],
}

export const metadata = {
  title: { absolute: 'Autoflower Anbauberichte – 35 echte Grow-Berichte | Straight Autos' },
  description: 'Über 35 echte Autoflower Anbauberichte aus der Straight Autos Community. Anfänger bis Profi, Indoor & Outdoor. Gorilla Skittlez, Gelato, SSH, GSC, Cereal Milk und mehr – mit Kundenfoto und Ergebnis.',
  keywords: 'autoflower anbauberichte, cannabis grow tagebuch, autoflower anbauen hilfe, grow berichte community, autoflower erfahrungen, grow bericht indoor outdoor, autoflower samen erfahrung, cannabis anbau tipps',
  alternates: {
    canonical: 'https://straight-autos.vercel.app/anbauberichte',
    languages: {
      'de': 'https://straight-autos.vercel.app/anbauberichte',
      'en': 'https://straight-autos.vercel.app/en/anbauberichte',
      'x-default': 'https://straight-autos.vercel.app/anbauberichte',
    },
  },
  openGraph: {
    title: 'Autoflower Anbauberichte – 35 echte Grow-Berichte | Straight Autos',
    description: 'Echte Grow-Tagebücher aus der Community, Anfänger bis Profi, Indoor & Outdoor. Mit Kundenfoto, Setup-Details und ehrlichen Ergebnissen.',
    url: 'https://straight-autos.vercel.app/anbauberichte',
    type: 'website',
    locale: 'de_DE',
    images: [{ url: 'https://straight-autos.vercel.app/og-image.jpg', width: 1200, height: 630, alt: 'Straight Autos Anbauberichte – 35 Echte Autoflower Grow Reports' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '35 echte Autoflower Anbauberichte | Straight Autos Community',
    description: 'Grow-Tagebücher, Anfänger bis Profi, Indoor & Outdoor. Mit Kundenfoto, Setup und ehrlichen Ergebnissen.',
    images: ['https://straight-autos.vercel.app/real-logo-v2.jpg'],
  },
}

const aggregateRatingJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Straight Autos Autoflower Anbauberichte',
  description: 'Echte Community Grow-Berichte zu Straight Autos Autoflower Genetik',
  url: 'https://straight-autos.vercel.app/anbauberichte',
  numberOfItems: reports.length,
  itemListElement: reports.slice(0, 10).map((r, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: `https://straight-autos.vercel.app/anbauberichte/${r.slug}`,
    name: `${r.strain} Anbaubericht von ${r.autor} aus ${r.ort} – ${r.ergebnis.ertrag}`,
  })),
}

const orgReviewJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Straight Autos',
  url: 'https://straight-autos.vercel.app',
  description: 'Premium Autoflower Cannabis Samen und persönliche Grow-Beratung von Gypsynando',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.7',
    bestRating: '5',
    worstRating: '1',
    ratingCount: String(reports.length),
    reviewCount: String(reports.length),
  },
}

export default function AnbauberichtePage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRatingJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgReviewJsonLd) }} />

      {/* Hero */}
      <section
        className="py-20 px-4"
        style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0a0a0a 100%)' }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: '#E0B23A' }}>Community · Grow-Tagebücher</div>
          <h1 className="font-black italic uppercase text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.05 }}>
            Anbaube<span className="text-gold-gradient">richte</span>
          </h1>
          <p className="text-gray-400 leading-relaxed max-w-xl mx-auto mb-6">
            Echte Grows. Echte Zahlen. Community-Grower berichten über ihre Erfahrungen mit Straight Autos Genetik, von der ersten Keimung bis zur letzten Ernte.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <div className="px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
              ★ Verifizierte Community-Grower
            </div>
            <div className="px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider" style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', color: '#22c55e' }}>
              🌱 {reports.length} Berichte
            </div>
            <div className="px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider" style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.25)', color: '#60a5fa' }}>
              🏠 Indoor & Outdoor
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report) => (
            <Link key={report.slug} href={`/anbauberichte/${report.slug}`} className="group block">
              <article
                className="h-full rounded-2xl overflow-hidden transition-transform group-hover:-translate-y-1 flex flex-col"
                style={{ background: '#111', border: '1px solid rgba(224,178,58,0.18)' }}
              >
                {/* Card header */}
                <div className="p-5 flex-1">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {report.tags.slice(0, 3).map(t => (
                      <span key={t} className="px-2 py-0.5 rounded text-xs font-bold text-black" style={{ background: '#E0B23A', fontSize: '10px' }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-black italic uppercase text-white text-lg leading-tight mb-1 group-hover:text-yellow-400 transition-colors">
                    {report.strain}
                  </h2>

                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <span className="font-bold" style={{ color: '#E0B23A' }}>{report.autor}</span>
                    <span>·</span>
                    <span>{report.ort}</span>
                  </div>

                  <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">
                    {report.excerpt}
                  </p>
                </div>

                {/* Stats bar */}
                <div
                  className="px-5 py-3 grid grid-cols-3 gap-2"
                  style={{ background: '#0d0d0d', borderTop: '1px solid #1e1e1e' }}
                >
                  {[
                    { label: 'Ertrag', val: report.ergebnis.ertrag },
                    { label: 'Dauer', val: report.ergebnis.dauer },
                    { label: 'Datum', val: report.datum.split(' ').slice(-2).join(' ') },
                  ].map(item => (
                    <div key={item.label} className="text-center">
                      <div className="font-black text-sm leading-tight" style={{ color: '#E0B23A' }}>{item.val}</div>
                      <div className="text-gray-600 uppercase tracking-wider mt-0.5" style={{ fontSize: '9px' }}>{item.label}</div>
                    </div>
                  ))}
                </div>

                {/* Read more */}
                <div className="px-5 py-3" style={{ borderTop: '1px solid #1e1e1e' }}>
                  <span className="text-xs font-black uppercase tracking-wider transition-colors group-hover:text-yellow-400" style={{ color: '#E0B23A' }}>
                    Bericht lesen →
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl p-8 text-center" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.25)' }}>
            <div className="text-3xl mb-4">📝</div>
            <h2 className="font-black uppercase text-white text-xl mb-2">Teile deinen Grow</h2>
            <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto leading-relaxed">
              Nutzt du Straight Autos Genetik? Schick uns deinen Grow-Bericht via Telegram. Wir veröffentlichen ihn hier und du wirst Teil der Straight Community.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="https://t.me/straightnando"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block"
              >
                Bericht einreichen → Telegram
              </a>
              <Link href="/shop" className="btn-outline-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block">
                Strains entdecken
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-link: Grow Consulting */}
      <section className="py-10 px-4 pb-20">
        <div className="max-w-2xl mx-auto">
          <div
            className="rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{ background: 'rgba(224,178,58,0.04)', border: '1px solid rgba(224,178,58,0.15)' }}
          >
            <div className="flex-1">
              <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Brauchst du Hilfe beim Anbauen?</div>
              <p className="text-gray-300 font-bold text-sm">Nando begleitet dich persönlich durch deinen Grow – StraightCheck ab 49 €.</p>
              <p className="text-gray-500 text-xs mt-1">Autoflower anbauen Hilfe · Grow Beratung · Individuelle Anbau-Tipps</p>
            </div>
            <Link
              href="/grow-consulting"
              className="btn-gold px-6 py-2.5 rounded-lg font-black uppercase text-sm flex-shrink-0 whitespace-nowrap"
            >
              Grow Beratung →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
