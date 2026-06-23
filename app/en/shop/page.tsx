import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Shop – Merch & Grow Equipment | Straight Autos' },
  description: 'Straight Autos Shop: Merch & Streetwear + Grow Equipment (LED lights, tents, complete kits). Everything for your grow and lifestyle.',
  alternates: {
    canonical: `${BASE}/en/shop`,
    languages: { 'de': `${BASE}/shop`, 'en': `${BASE}/en/shop`, 'x-default': `${BASE}/shop` },
  },
}

const MERCH_PREVIEW = [
  { name: 'Straight Autos Jersey', preis: 49.90, image: '/merch/trikot.jpg', badge: 'Bestseller' },
  { name: 'Premium Grinder', preis: 9.95, image: '/merch/grinder.jpg' },
  { name: 'Clipper Lighter', preis: 2.95, image: '/merch/clipper.webp' },
  { name: 'Rolling Tray gypsynando', preis: 4.95, image: '/merch/rolling_tray.jpg' },
]

const EQUIPMENT_BUNDLES = [
  { name: 'Starter Bundle', tagline: '2–3 Plants · First Grow', preis: 249, badge: '🟢 STARTER', color: '#4ade80', image: '/equipment/bundle-starter.png' },
  { name: 'Grower Bundle', tagline: '4–6 Plants · Real Grow Setup', preis: 449, badge: '🔵 GROWER', color: '#60a5fa', image: '/equipment/bundle-grower.png' },
  { name: 'Pro Bundle', tagline: '6–9 Plants · Full Climate Control', preis: 749, badge: '🟣 PRO', color: '#c084fc', image: '/equipment/bundle-pro.png' },
]

export default function ShopPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-14">
          <span className="text-xs font-black uppercase tracking-[0.2em] mb-3 block" style={{ color: '#E0B23A' }}>Merch · Gear · Equipment</span>
          <h1 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2.5rem,6vw,4rem)', color: '#fff' }}>
            <span className="text-chrome">STRAIGHT AUTOS</span>{' '}
            <span className="text-gold-gradient">SHOP</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Everything that completes your grow and lifestyle. Merch by Gypsynando – Grow Equipment for real growers.
          </p>
        </div>

        {/* Merch */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-black uppercase text-lg tracking-widest" style={{ color: '#E0B23A' }}>MERCH & STREETWEAR</h2>
            <Link href="/en/merch" className="text-xs font-black uppercase" style={{ color: '#E0B23A', opacity: 0.7 }}>View all →</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {MERCH_PREVIEW.map((item, i) => (
              <Link key={i} href="/en/merch" className="group block">
                <div className="rounded-xl overflow-hidden" style={{ background: '#161616', border: '1px solid #1a1a1a' }}>
                  <div className="relative h-40 overflow-hidden">
                    <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                  </div>
                  <div className="p-3">
                    <h3 className="font-black text-sm text-white">{item.name}</h3>
                    <p className="font-black text-sm mt-1" style={{ color: '#E0B23A' }}>€{item.preis.toFixed(2)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link href="/en/merch" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-black uppercase text-sm"
              style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
              View all Merch →
            </Link>
          </div>
        </section>

        {/* Equipment */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-black uppercase text-lg tracking-widest" style={{ color: '#E0B23A' }}>GROW EQUIPMENT</h2>
            <Link href="/en/equipment" className="text-xs font-black uppercase" style={{ color: '#E0B23A', opacity: 0.7 }}>View all →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {EQUIPMENT_BUNDLES.map((bundle, i) => (
              <Link key={i} href="/en/equipment" className="group block">
                <div className="rounded-2xl overflow-hidden" style={{ background: '#111', border: `1px solid ${bundle.color}33` }}>
                  <div className="relative h-44 overflow-hidden">
                    <Image src={bundle.image} alt={bundle.name} fill className="object-contain group-hover:scale-105 transition-transform duration-500" unoptimized />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(17,17,17,0.9) 0%,transparent 60%)' }} />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-black" style={{ color: bundle.color }}>{bundle.badge}</span>
                    <h3 className="font-black uppercase text-sm text-white mt-1">{bundle.name}</h3>
                    <p className="text-xs mt-0.5 mb-3" style={{ color: '#555' }}>{bundle.tagline}</p>
                    <p className="font-black text-lg text-white">€{bundle.preis}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link href="/en/equipment" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-black uppercase text-sm"
              style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
              All Equipment & Products →
            </Link>
          </div>
        </section>

        <div className="mt-16 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ background: 'rgba(224,178,58,0.04)', border: '1px solid rgba(224,178,58,0.12)' }}>
          <div>
            <p className="font-black uppercase text-sm text-white mb-1">🌱 Looking for Strains?</p>
            <p className="text-xs" style={{ color: '#555' }}>All 17 autoflower genetics in the Strains section – with genetics filter.</p>
          </div>
          <Link href="/en/sorten" className="px-5 py-2.5 rounded-lg font-black uppercase text-xs flex-shrink-0"
            style={{ background: '#E0B23A', color: '#000' }}>
            Browse Strains →
          </Link>
        </div>
      </div>
    </div>
  )
}
