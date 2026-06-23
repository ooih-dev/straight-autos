import type { Metadata } from 'next'
import Link from 'next/link'
import { strains } from '@/lib/strains'
import StammbaumClient from './StammbaumClient'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: {
    absolute: 'Genetischer Stammbaum – Alle 17 Autoflower Linien | Straight Autos',
  },
  description:
    'Interaktiver Genetik-Stammbaum: Woher kommen Gorilla Skittlez, Gelato, Permanent Marker & Co.? Alle 17 Straight Autos Sorten, ihre Eltern, Vorfahren und Landrace-Wurzeln – vollständig dokumentiert.',
  keywords:
    'cannabis genetik stammbaum, autoflower genealogie, gsc abstammung, afghani landrace, og kush herkunft, cannabis familie, straight autos genetik',
  alternates: {
    canonical: `${BASE}/stammbaum`,
    languages: {
      'de': `${BASE}/stammbaum`,
      'en': `${BASE}/en/stammbaum`,
      'x-default': `${BASE}/stammbaum`,
    },
  },
  openGraph: {
    title: 'Genetischer Stammbaum – Straight Autos | 17 Autoflower Linien',
    description:
      'Interaktiver Genetik-Stammbaum: Alle 17 Straight Autos Sorten mit ihren Eltern, Hubs und Landrace-Wurzeln. GSC, Afghani, OG Kush, Haze – hier siehst du woher alles kommt.',
    url: `${BASE}/stammbaum`,
    type: 'website',
    locale: 'de_DE',
    siteName: 'Straight Autos',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos – Genetischer Stammbaum aller 17 Autoflower Linien' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Genetischer Stammbaum – Straight Autos',
    description: 'Alle 17 Autoflower-Linien im interaktiven Stammbaum.',
    images: [`${BASE}/real-logo-v2.jpg`],
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Genetischer Stammbaum', item: `${BASE}/stammbaum` },
  ],
}

const webPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Genetischer Stammbaum – Alle 17 Autoflower Linien',
  url: `${BASE}/stammbaum`,
  description:
    'Interaktiver genetischer Stammbaum aller 17 Straight Autos Autoflower-Sorten. Zeigt Elternlinien, genetische Hubs (GSC, Afghani, OG Kush, Haze, Skunk #1, Sunset Sherbet) und Landrace-Wurzeln.',
  publisher: {
    '@type': 'Organization',
    name: 'Straight Autos',
    url: BASE,
  },
  inLanguage: 'de',
}

export default function StammbaumPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }} />

      {/* Hero */}
      <div
        className="py-16 px-4 text-center"
        style={{ background: 'linear-gradient(180deg, #0f0800 0%, #0a0a0a 100%)', borderBottom: '1px solid rgba(224,178,58,0.15)' }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)' }}>
            <span style={{ color: '#E0B23A' }}>🧬</span>
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#E0B23A' }}>
              Genetik & Herkunft
            </span>
          </div>
          <h1
            className="font-black italic uppercase text-white mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.05 }}
          >
            Genetischer
            <br />
            <span className="text-gold-gradient">Stammbaum</span>
          </h1>
          <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed mb-8">
            Woher kommt was, woraus ist was gemacht? Entdecke die vollständige genetische Abstammung
            aller 17 Straight Autos Sorten: von den Landrace-Wurzeln bis zu den modernen Premium-Hybriden.
          </p>

          {/* Quick stats */}
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { val: '17', label: 'Sorten' },
              { val: '6',  label: 'Genetik-Hubs' },
              { val: '50+', label: 'Vorfahren' },
              { val: '7+', label: 'Landraces' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="font-black text-2xl" style={{ color: '#E0B23A' }}>{s.val}</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* ── INTERACTIVE SECTION ── */}
        <StammbaumClient />

        {/* ── STRAIN GRID ── */}
        <div className="mt-16">
          <div
            className="inline-block px-4 py-1.5 rounded-full mb-6 text-xs font-black uppercase tracking-widest"
            style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#22c55e' }}
          >
            🟢 Alle 17 Sorten im Überblick
          </div>
          <h2 className="font-black italic uppercase text-white text-2xl mb-6">
            Sortenübersicht <span className="text-gold-gradient">nach Genetik</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {strains.map(s => (
              <Link
                key={s.slug}
                href={`/strains/${s.slug}`}
                className="group block rounded-xl p-4 transition-transform hover:-translate-y-1"
                style={{ background: '#111', border: '1px solid #1e1e1e' }}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <div className="font-black text-sm text-white uppercase group-hover:text-yellow-400 transition-colors">
                      {s.fullName}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.thc} THC · {s.indicaSativa}</div>
                  </div>
                  <span
                    className="flex-shrink-0 text-xs px-2 py-0.5 rounded font-black uppercase"
                    style={{ background: s.tier === 'core' ? 'rgba(224,178,58,0.15)' : 'rgba(249,115,22,0.1)', color: s.tier === 'core' ? '#E0B23A' : '#f97316', border: `1px solid ${s.tier === 'core' ? 'rgba(224,178,58,0.3)' : 'rgba(249,115,22,0.25)'}`, fontSize: '9px' }}
                  >
                    {s.tier === 'core' ? '◆ CORE' : '🔥 DROP'}
                  </span>
                </div>
                <div
                  className="text-xs font-semibold mt-1"
                  style={{ color: '#E0B23A' }}
                >
                  🧬 {s.genetik}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ── LEGEND BOX ── */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="rounded-2xl p-6"
            style={{ background: '#111', border: '1px solid #1e1e1e' }}
          >
            <h3 className="font-black uppercase tracking-widest text-sm mb-4" style={{ color: '#E0B23A' }}>
              Knotentypen
            </h3>
            <div className="space-y-3">
              {[
                { color: '#22c55e',  label: '🟢 Straight Autos Sorte', desc: 'Direkt im Shop erhältlich, klickbar im Stammbaum' },
                { color: '#f97316',  label: '🟠 Genetik-Hub',          desc: 'Schlüsselvorfahre mit 3+ Nachkommen im Sortiment' },
                { color: '#E0B23A',  label: '🟡 Elternlinie',          desc: 'Bekannte Zwischenprodukt-Kreuzung' },
                { color: '#6b7280',  label: '⬛ Landrace',             desc: 'Urform / ursprüngliche Regionalpflanze' },
                { color: '#60a5fa',  label: '🔵 Ruderalis',            desc: 'Autoflowering-Genträger aus Sibirien' },
              ].map(l => (
                <div key={l.label} className="flex items-start gap-3">
                  <span className="w-3 h-3 rounded-full mt-0.5 flex-shrink-0" style={{ background: l.color }}/>
                  <div>
                    <div className="text-sm font-bold text-white">{l.label}</div>
                    <div className="text-xs text-gray-500">{l.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="rounded-2xl p-6"
            style={{ background: '#111', border: '1px solid #1e1e1e' }}
          >
            <h3 className="font-black uppercase tracking-widest text-sm mb-4" style={{ color: '#E0B23A' }}>
              Dokumentationsstatus
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-lg">✅</span>
                <div>
                  <div className="text-sm font-bold text-white">Gut dokumentiert</div>
                  <div className="text-xs text-gray-500">
                    Elternlinien durch Leafly, AllBud, Seedfinder oder Breeder-Angaben belegt.
                    Kreuze und Herkunft nachvollziehbar.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg">⚠️</span>
                <div>
                  <div className="text-sm font-bold text-white">Teilweise dokumentiert</div>
                  <div className="text-xs text-gray-500">
                    Herkunft unvollständig oder umstritten. Proprietäre Linien, verschiedene
                    Ursprungsberichte oder Auto-Versionen ohne offizielle Breeder-Angabe.
                    Wir stellen nur gesichertes Wissen dar.
                  </div>
                </div>
              </div>
              <div
                className="mt-4 p-3 rounded-lg text-xs text-gray-400"
                style={{ background: 'rgba(224,178,58,0.05)', border: '1px solid rgba(224,178,58,0.15)' }}
              >
                Alle Genetik-Daten basieren auf öffentlich zugänglichen Quellen (Leafly, AllBud, Seedfinder)
                und werden nur so präsentiert, wie sie tatsächlich belegt sind.
              </div>
            </div>
          </div>
        </div>

        {/* CTA → Shop */}
        <div
          className="mt-12 rounded-2xl p-8 text-center"
          style={{ background: 'linear-gradient(135deg, #1a0d00, #0f0800)', border: '1px solid rgba(224,178,58,0.25)' }}
        >
          <div className="text-3xl mb-3">🌱</div>
          <h3 className="font-black italic uppercase text-white text-2xl mb-3">
            Jetzt <span className="text-gold-gradient">Samen sichern</span>
          </h3>
          <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
            Premium Autoflower Genetik, direkt von Gypsynando. Alle 17 Sorten mit persönlicher
            Grow-Begleitung über Telegram.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/shop" className="btn-gold px-8 py-3 rounded-lg font-black uppercase text-sm">
              Zum Shop →
            </Link>
            <Link
              href="/grow-consulting"
              className="px-8 py-3 rounded-lg font-black uppercase text-sm transition-colors"
              style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}
            >
              Grow Consulting
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
