import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Tienda – Merch & Grow Equipment | Straight Autos' },
  description: 'Tienda Straight Autos: Merch & Streetwear de Gypsynando + Grow Equipment (LEDs, toldos, kits completos).',
  alternates: {
    canonical: `${BASE}/es/shop`,
    languages: { 'de': `${BASE}/shop`, 'en': `${BASE}/en/shop`, 'es': `${BASE}/es/shop`, 'x-default': `${BASE}/shop` },
  },
}

export default function ShopPageES() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2.5rem,6vw,4rem)', color: '#fff' }}>
            <span className="text-gold-gradient">TIENDA</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">Merch de Gypsynando y equipamiento para tu cultivo.</p>
        </div>

        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-black uppercase text-lg" style={{ color: '#E0B23A' }}>MERCH & STREETWEAR</h2>
            <Link href="/es/merch" className="text-xs font-black uppercase" style={{ color: '#E0B23A', opacity: 0.7 }}>Ver todo →</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { name: 'Camiseta Straight Autos', preis: 49.90, image: '/merch/trikot.jpg' },
              { name: 'Premium Grinder', preis: 9.95, image: '/merch/grinder.jpg' },
              { name: 'Mechero Clipper', preis: 2.95, image: '/merch/clipper.webp' },
              { name: 'Rolling Tray gypsynando', preis: 4.95, image: '/merch/rolling_tray.jpg' },
            ].map((item, i) => (
              <Link key={i} href="/es/merch" className="group block">
                <div className="rounded-xl overflow-hidden" style={{ background: '#161616', border: '1px solid #1a1a1a' }}>
                  <div className="relative h-40 overflow-hidden">
                    <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform" unoptimized />
                  </div>
                  <div className="p-3">
                    <h3 className="font-black text-xs text-white">{item.name}</h3>
                    <p className="font-black text-sm mt-1" style={{ color: '#E0B23A' }}>{item.preis.toFixed(2)} €</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link href="/es/merch" className="inline-block px-8 py-3 rounded-xl font-black uppercase text-sm"
              style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
              Ver todo el Merch →
            </Link>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-black uppercase text-lg" style={{ color: '#E0B23A' }}>GROW EQUIPMENT</h2>
            <Link href="/es/equipment" className="text-xs font-black uppercase" style={{ color: '#E0B23A', opacity: 0.7 }}>Ver todo →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
            {[
              { name: 'Starter Bundle', tagline: '2–3 Plantas', preis: 249, color: '#4ade80', image: '/equipment/bundle-starter.png' },
              { name: 'Grower Bundle', tagline: '4–6 Plantas', preis: 449, color: '#60a5fa', image: '/equipment/bundle-grower.png' },
              { name: 'Pro Bundle', tagline: '6–9 Plantas', preis: 749, color: '#c084fc', image: '/equipment/bundle-pro.png' },
            ].map((bundle, i) => (
              <Link key={i} href="/es/equipment" className="group block">
                <div className="rounded-2xl overflow-hidden" style={{ background: '#111', border: `1px solid ${bundle.color}33` }}>
                  <div className="relative h-40 overflow-hidden">
                    <Image src={bundle.image} alt={bundle.name} fill className="object-contain" unoptimized />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(17,17,17,0.9) 0%,transparent 60%)' }} />
                  </div>
                  <div className="p-4">
                    <h3 className="font-black text-sm text-white">{bundle.name}</h3>
                    <p className="text-xs mb-2" style={{ color: '#555' }}>{bundle.tagline}</p>
                    <p className="font-black text-lg text-white">{bundle.preis} €</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link href="/es/equipment" className="inline-block px-8 py-3 rounded-xl font-black uppercase text-sm"
              style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
              Todo el Equipamiento →
            </Link>
          </div>
        </section>

        <div className="mt-14 p-5 rounded-2xl flex items-center justify-between gap-4"
          style={{ background: 'rgba(224,178,58,0.04)', border: '1px solid rgba(224,178,58,0.12)' }}>
          <p className="text-sm text-gray-400">¿Buscas semillas? <span style={{ color: '#E0B23A' }}>Ver las variedades →</span></p>
          <Link href="/es/sorten" className="px-5 py-2 rounded-lg font-black uppercase text-xs flex-shrink-0"
            style={{ background: '#E0B23A', color: '#000' }}>Variedades</Link>
        </div>
      </div>
    </div>
  )
}
