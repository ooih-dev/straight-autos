import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Shop – Merch & Grow Equipment | Straight Autos' },
  description: 'Straight Autos Shop: Merch & Streetwear (Trikot, Grinder, Papers, Rolling Tray) + Grow Equipment (LED, Zelte, Komplettsets). Alles auf einen Blick.',
  alternates: {
    canonical: `${BASE}/shop`,
    languages: { 'de': `${BASE}/shop`, 'en': `${BASE}/en/shop`, 'es': `${BASE}/es/shop`, 'fr': `${BASE}/fr/shop`, 'ru': `${BASE}/ru/shop`, 'x-default': `${BASE}/shop` },
  },
}

const MERCH_PREVIEW = [
  { slug: 'merch-snapback-cap', name: 'Straight Autos Snapback-Cap', preis: 24.90, image: '/merch/snapback-cap.png', badge: 'NEU' },
  { slug: 'merch-trikot', name: 'Straight Autos Trikot', preis: 49.90, image: '/merch/trikot.jpg', badge: 'Bestseller' },
  { slug: 'merch-grinder', name: 'Premium Grinder', preis: 9.95, image: '/merch/grinder.jpg' },
  { slug: 'merch-feuerzeug', name: 'Clipper-Feuerzeug', preis: 2.95, image: '/merch/clipper.webp' },
]

const EQUIPMENT_BUNDLES = [
  { slug: 'bundle-starter', name: 'Starter Bundle', tagline: '2–3 Pflanzen · Erster Grow', preis: 249, badge: '🟢 STARTER', color: '#4ade80', image: '/equipment/bundle-starter.png' },
  { slug: 'bundle-grower', name: 'Grower Bundle', tagline: '4–6 Pflanzen · Echter Grow-Schrank', preis: 449, badge: '🔵 GROWER', color: '#60a5fa', image: '/equipment/bundle-grower.png' },
  { slug: 'bundle-pro', name: 'Pro Bundle', tagline: '6–9 Pflanzen · Volle Klima-Kontrolle', preis: 749, badge: '🟣 PRO', color: '#c084fc', image: '/equipment/bundle-pro.png' },
]

export default function ShopPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-black uppercase tracking-[0.2em] mb-3 block" style={{ color: '#E0B23A' }}>
            Merch · Gear · Equipment
          </span>
          <h1 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#fff' }}>
            <span className="text-chrome">STRAIGHT AUTOS</span>{' '}
            <span className="text-gold-gradient">SHOP</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Alles, was dein Grow und deinen Lifestyle komplettiert. Merch von Gypsynando – Grow Equipment für echte Grower.
          </p>
        </div>

        {/* ── MERCH SECTION ── */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="h-px w-12" style={{ background: 'rgba(224,178,58,0.3)' }} />
              <h2 className="font-black uppercase text-lg tracking-widest" style={{ color: '#E0B23A' }}>
                MERCH & STREETWEAR
              </h2>
            </div>
            <Link
              href="/merch"
              className="text-xs font-black uppercase tracking-wider"
              style={{ color: '#E0B23A', opacity: 0.7 }}
            >
              Alle ansehen →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {MERCH_PREVIEW.map(item => (
              <Link key={item.slug} href="/merch" className="group block">
                <div className="rounded-xl overflow-hidden transition-all duration-300 group-hover:-translate-y-1" style={{ background: '#161616', border: '1px solid #1a1a1a' }}>
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      unoptimized
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-black text-sm text-white leading-tight">{item.name}</h3>
                    <p className="font-black text-sm mt-1" style={{ color: '#E0B23A' }}>{item.preis.toFixed(2).replace('.', ',')} €</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/merch"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-black uppercase text-sm"
              style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}
            >
              Alle Merch-Items ansehen →
            </Link>
          </div>
        </section>

        {/* ── EQUIPMENT SECTION ── */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="h-px w-12" style={{ background: 'rgba(224,178,58,0.3)' }} />
              <h2 className="font-black uppercase text-lg tracking-widest" style={{ color: '#E0B23A' }}>
                GROW EQUIPMENT
              </h2>
            </div>
            <Link
              href="/equipment"
              className="text-xs font-black uppercase tracking-wider"
              style={{ color: '#E0B23A', opacity: 0.7 }}
            >
              Alle ansehen →
            </Link>
          </div>

          <p className="text-sm text-gray-500 mb-8 max-w-2xl">
            Komplettsets und Einzelprodukte für deinen Grow – LED, Zelte, Abluft, Erde, Dünger. Alles auf Anfrage, Nando hilft dir beim richtigen Setup auf Discord.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {EQUIPMENT_BUNDLES.map(bundle => (
              <Link key={bundle.slug} href="/equipment" className="group block">
                <div className="rounded-2xl overflow-hidden transition-all duration-300 group-hover:-translate-y-1" style={{ background: '#111', border: `1px solid ${bundle.color}33` }}>
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={bundle.image}
                      alt={bundle.name}
                      fill
                      className="object-contain group-hover:scale-105 transition-transform duration-500"
                      unoptimized
                    />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(17,17,17,0.9) 0%,transparent 60%)' }} />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-black" style={{ color: bundle.color }}>{bundle.badge}</span>
                    <h3 className="font-black uppercase text-sm text-white mt-1">{bundle.name}</h3>
                    <p className="text-xs mt-0.5 mb-3" style={{ color: '#555' }}>{bundle.tagline}</p>
                    <p className="font-black text-lg text-white">{bundle.preis} €</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/equipment"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-black uppercase text-sm"
              style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}
            >
              Alle Equipment & Einzelprodukte →
            </Link>
          </div>
        </section>

        {/* Divider to Sorten */}
        <div className="mt-16 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ background: 'rgba(224,178,58,0.04)', border: '1px solid rgba(224,178,58,0.12)' }}>
          <div>
            <p className="font-black uppercase text-sm text-white mb-1">🌱 Auf der Suche nach Sorten?</p>
            <p className="text-xs" style={{ color: '#555' }}>Alle 17 Autoflower-Genetiken im Sorten-Bereich – mit Genetics-Filter.</p>
          </div>
          <Link href="/sorten" className="px-5 py-2.5 rounded-lg font-black uppercase text-xs flex-shrink-0"
            style={{ background: '#E0B23A', color: '#000' }}>
            Zu den Sorten →
          </Link>
        </div>

      </div>
    </div>
  )
}
