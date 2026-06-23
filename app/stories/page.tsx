import type { Metadata } from 'next'
import Link from 'next/link'
import { growerStories } from '@/lib/stories'
import { consultingStories } from '@/lib/consulting-stories'
import { deliveryEntries } from '@/lib/delivery-trust'
import NewsletterBox from '@/components/NewsletterBox'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Grower Stories – Echte Erfahrungsberichte der Community | Straight Autos' },
  description: 'Authentische Grower Stories: Echte Erfahrungsberichte, Grow-Ergebnisse und Versand-Reviews aus der Straight Autos Community. Anfänger, erfahrene Grower, Consulting-Kunden aus DE/AT/CH und ganz Europa.',
  keywords: 'grower stories, cannabis erfahrungsberichte, autoflower community, grow ergebnisse, straight autos community, gypsynando reviews, autoflower review, cannabis grow erfahrung',
  alternates: {
    canonical: `${BASE}/stories`,
    languages: {
      'de': `${BASE}/stories`,
      'en': `${BASE}/en/stories`,
      'x-default': `${BASE}/stories`,
    },
  },
  openGraph: {
    title: 'Grower Stories – Echte Erfahrungsberichte | Straight Autos Community',
    description: 'Was die Community sagt: Echte Grow-Ergebnisse, Versand-Reviews und Consulting-Erfahrungen. Authentisch, ungefiltert, direkt aus der Szene.',
    url: `${BASE}/stories`,
    type: 'website',
    locale: 'de_DE',
    siteName: 'Straight Autos',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos – Grower Stories Community' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grower Stories – Straight Autos Community',
    description: 'Echte Erfahrungsberichte von Growern. Grow-Ergebnisse, Versand-Reviews, Consulting-Feedback.',
    images: [`${BASE}/og-image.jpg`],
  },
}

const storiesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Grower Stories | Straight Autos Community',
  description: 'Authentische Erfahrungsberichte von Growern aus Deutschland, Österreich und der Schweiz',
  url: `${BASE}/stories`,
  publisher: {
    '@type': 'Organization',
    name: 'Straight Autos',
    url: BASE,
  },
  hasPart: growerStories.map(s => ({
    '@type': 'Article',
    headline: `${s.autor} aus ${s.location}: ${s.strain}`,
    author: { '@type': 'Person', name: s.autor },
    datePublished: s.dateISO,
    articleSection: 'Grower Story',
  })),
}

const deliveryReviewsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Straight Autos – Autoflower Samen Versand',
  description: 'Diskreter und zuverlässiger Versand von Autoflower Cannabis Samen innerhalb Europas',
  brand: { '@type': 'Brand', name: 'Straight Autos' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: String(deliveryEntries.length),
    bestRating: '5',
    worstRating: '1',
  },
  review: deliveryEntries.map(e => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: e.name },
    datePublished: e.datum,
    reviewRating: { '@type': 'Rating', ratingValue: String(e.sterne), bestRating: '5' },
    reviewBody: e.text,
    name: `Versand nach ${e.land}`,
  })),
}

const erfahrungColor: Record<string, string> = {
  Anfänger: '#22c55e',
  Fortgeschritten: '#f59e0b',
  Profi: '#E0B23A',
}

const envIcon: Record<string, string> = {
  Indoor: '🏠',
  Outdoor: '☀️',
  'Indoor/Outdoor': '🌿',
}

export default function StoriesPage() {
  return (
    <div className="min-h-screen" style={{ background: '#080808' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(storiesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(deliveryReviewsJsonLd) }}
      />

      {/* ── Hero ── */}
      <section className="pt-28 pb-16 px-4" style={{ background: 'linear-gradient(180deg, #0d0900 0%, #080808 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
            ★ Community
          </div>
          <h1 className="text-4xl md:text-5xl font-black italic uppercase text-white mb-4 leading-tight">
            Grower <span className="text-gold-gradient">Stories</span>
          </h1>
          <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto leading-relaxed">
            Echte Erfahrungen aus der Straight Autos Community. Anfänger die ihren ersten Auto ziehen, Profis die Ertragsrekorde jagen, und alles dazwischen. Mit dem was nicht klappt, genauso wie mit dem was funktioniert.
          </p>
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.25)' }}>
            <span className="font-black text-sm" style={{ color: '#E0B23A' }}>★ 4.8</span>
            <span className="text-gray-600 text-xs">·</span>
            <span className="text-xs font-bold text-gray-300">600+ zufriedene Grower</span>
            <span className="text-gray-600 text-xs">·</span>
            <span className="text-xs font-bold text-gray-400">DE / AT / CH</span>
          </div>
        </div>
      </section>

      {/* ── Filter bar ── */}
      <div className="max-w-6xl mx-auto px-4 mb-10">
        <div className="flex flex-wrap gap-2 justify-center">
          {(['Anfänger', 'Fortgeschritten', 'Profi'] as const).map(level => (
            <span
              key={level}
              className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider"
              style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: erfahrungColor[level] }}
            >
              {level}
            </span>
          ))}
          <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#60a5fa' }}>Indoor</span>
          <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#34d399' }}>Outdoor</span>
        </div>
      </div>

      {/* ── Stories Grid ── */}
      <section className="max-w-6xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {growerStories.map((story, i) => (
            <article
              key={story.slug}
              className="rounded-2xl overflow-hidden flex flex-col"
              style={{ background: '#111', border: '1px solid rgba(224,178,58,0.15)' }}
            >
              {/* Header */}
              <div className="p-6 pb-4" style={{ borderBottom: '1px solid #1a1a1a' }}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="font-black text-white text-base">{story.autor}</div>
                    <div className="text-xs text-gray-500 mt-0.5">📍 {story.location}</div>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-lg text-xs font-black uppercase tracking-wider flex-shrink-0"
                    style={{
                      background: 'rgba(224,178,58,0.08)',
                      border: '1px solid rgba(224,178,58,0.2)',
                      color: erfahrungColor[story.erfahrung],
                    }}
                  >
                    {story.erfahrung}
                  </span>
                </div>

                <Link
                  href={`/strains/${story.strainSlug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-black uppercase hover:underline"
                  style={{ color: '#E0B23A' }}
                >
                  {envIcon[story.environment]} {story.strain}
                </Link>
              </div>

              {/* Setup table */}
              <div className="px-6 py-3" style={{ background: 'rgba(0,0,0,0.3)', borderBottom: '1px solid #1a1a1a' }}>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <div className="text-gray-600 text-xs uppercase tracking-wider font-bold mb-0.5">Setup</div>
                    <div className="text-gray-300 text-xs font-semibold leading-snug">{story.setup.split(',')[0]}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 text-xs uppercase tracking-wider font-bold mb-0.5">Blütezeit</div>
                    <div className="font-black text-sm text-white">{story.bluezezeit}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 text-xs uppercase tracking-wider font-bold mb-0.5">Ertrag</div>
                    <div className="font-black text-sm" style={{ color: '#E0B23A' }}>{story.ertrag}</div>
                  </div>
                </div>
              </div>

              {/* Story text */}
              <div className="px-6 pt-5 pb-4 flex-1">
                <p className="text-gray-400 text-sm leading-relaxed">{story.story}</p>
              </div>

              {/* Gelerntes */}
              <div
                className="mx-6 mb-6 rounded-xl p-4"
                style={{ background: 'rgba(224,178,58,0.05)', border: '1px solid rgba(224,178,58,0.15)' }}
              >
                <div className="text-xs font-black uppercase tracking-wider mb-1.5" style={{ color: '#E0B23A' }}>
                  Was ich gelernt hab:
                </div>
                <p className="text-gray-400 text-xs leading-relaxed italic">{story.gelerntes}</p>
              </div>
            </article>
          ))}
        </div>

        {/* ── Consulting Stories Block ── */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
              Nandos Tipps, die wirklich was bringen
            </div>
            <h2 className="text-2xl md:text-3xl font-black italic uppercase text-white mb-3">
              Nur die <span className="text-gold-gradient">Beratung</span> genutzt
            </h2>
            <p className="text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
              Keine Samen von Straight Autos. Nur Nandos Analyse und Tipps. Und trotzdem einen besseren Grow gehabt.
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

          <div className="mt-8 text-center">
            <Link
              href="/grow-consulting"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-black uppercase text-sm border transition-all hover:scale-105"
              style={{ borderColor: 'rgba(224,178,58,0.4)', color: '#E0B23A', background: 'transparent' }}
            >
              Grow Consulting ansehen →
            </Link>
          </div>
        </div>

        {/* CTA block */}
        <div className="mt-16 text-center">
          <div
            className="inline-block rounded-2xl p-8 max-w-xl"
            style={{ background: 'linear-gradient(135deg, #1a1200 0%, #111 100%)', border: '1px solid rgba(224,178,58,0.3)' }}
          >
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Community beitreten</div>
            <h2 className="font-black italic uppercase text-white text-xl mb-3">
              Deine Story fehlt noch
            </h2>
            <p className="text-gray-400 text-sm mb-5 leading-relaxed">
              Zeig der Community was du gebaut hast. Erfahrene Grower helfen dir weiter, Anfänger lernen von deinen Erfahrungen. Tritt dem Straight Autos Discord bei und teile deinen Grow.
            </p>
            <a
              href="https://discord.gg/8nQCZUDqX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-black uppercase text-sm transition-all hover:scale-105"
              style={{ background: '#E0B23A', color: '#000' }}
            >
              Discord beitreten →
            </a>
          </div>
        </div>
      </section>

      {/* ── Versand Trust ── */}
      <section className="py-16 px-4" style={{ borderTop: '1px solid #1a1a1a' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
              Versand und Lieferung
            </div>
            <h2 className="text-2xl font-black italic uppercase text-white mb-2">
              Sicher angekommen – <span className="text-gold-gradient">europaweit</span>
            </h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto">
              Diskrete Verpackung, sicherer Versand innerhalb Europas. Was Kunden aus DE, AT, CH, ES, FR, IT und NL berichten.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {deliveryEntries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-xl p-4"
                style={{ background: '#111', border: '1px solid rgba(224,178,58,0.1)' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{entry.flagge}</span>
                  <div>
                    <div className="font-black text-white text-sm">{entry.name}</div>
                    <div className="text-xs text-gray-600">{entry.land}</div>
                  </div>
                  <div className="ml-auto text-xs font-black" style={{ color: '#E0B23A' }}>
                    {'★'.repeat(entry.sterne)}
                  </div>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed">{entry.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="border-t py-8 px-4" style={{ borderColor: '#1a1a1a', background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto">
          <NewsletterBox compact />
        </div>
      </section>

      {/* ── Quick links ── */}
      <section className="border-t py-10 px-4" style={{ borderColor: '#1a1a1a' }}>
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4 text-sm">
          <Link href="/anbauberichte" className="font-bold hover:text-white transition-colors" style={{ color: '#E0B23A' }}>
            Detaillierte Anbauberichte →
          </Link>
          <Link href="/shop" className="font-bold text-gray-500 hover:text-white transition-colors">
            Alle Sorten ansehen →
          </Link>
          <Link href="/academy" className="font-bold text-gray-500 hover:text-white transition-colors">
            Grow-Academy →
          </Link>
        </div>
      </section>
    </div>
  )
}
