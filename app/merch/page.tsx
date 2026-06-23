'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/lib/cart-context'

interface MerchItem {
  slug: string
  name: string
  preis: number
  emoji: string
  image: string
  category: 'Apparel' | 'Smoking-Gear'
  desc: string
  badge?: string
}

const MERCH_ITEMS: MerchItem[] = [
  // Apparel
  { slug: 'merch-trikot', name: 'Straight Autos Trikot', preis: 49.90, emoji: '⚽', image: '/merch/trikot.jpg', category: 'Apparel', desc: 'Breathable Performance-Trikot im schwarz-gold Look. Branded "StraightAutos".', badge: 'Bestseller' },
  { slug: 'merch-basketball-shirt', name: 'Basketball-Jersey gypsynando', preis: 39.90, emoji: '🏀', image: '/merch/basketball.jpg', category: 'Apparel', desc: 'Streetstyle Basketball-Jersey, locker und leicht. Branded "gypsynando".', },
  { slug: 'merch-snapback-cap', name: 'Straight Autos Snapback-Cap', preis: 24.90, emoji: '🧢', image: '/merch/snapback-cap.png', category: 'Apparel', desc: 'Schwarze Snapback mit goldenem Krone-Logo. Premium Schwarz-Gold-Streetwear direkt aus dem Straight-Universum. Sitzt perfekt, läuft zur Crew.', badge: 'NEU' },
  // Smoking-Gear
  { slug: 'merch-feuerzeug', name: 'Clipper-Feuerzeug', preis: 2.95, emoji: '🔥', image: '/merch/clipper.webp', category: 'Smoking-Gear', desc: 'Original Clipper mit Top-Logo. Nachfüllbar, robuster Flint-Mechanismus, der Klassiker unter den Grower-Feuerzeugen.', badge: 'Clipper' },
  { slug: 'merch-grinder', name: 'Premium Grinder', preis: 9.95, emoji: '⚙️', image: '/merch/grinder.jpg', category: 'Smoking-Gear', desc: '4-teiliger Premium Grinder mit eingraviertem Straight Autos Logo. Inkl. Pollensieb (Kief-Catcher), kein Staub geht verloren.', },
  { slug: 'merch-papers', name: 'King Size Slim Papers inkl. Tips', preis: 1.95, emoji: '📄', image: '/merch/papers.webp', category: 'Smoking-Gear', desc: 'King Size Slim Papers mit echtem Straight Autos Branding. Tips inklusive, 10 Heftchen pro Pack.', },
  { slug: 'merch-rolling-tray', name: 'Rolling Tray gypsynando', preis: 4.95, emoji: '🟫', image: '/merch/rolling_tray.jpg', category: 'Smoking-Gear', desc: 'Medium Rolling Tray aus beschichtetem Metall, schwarz-gold Design.', },
]

function AddButton({ slug, name, preis }: { slug: string; name: string; preis: number }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addItem({ slug, name, preis })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <button
      onClick={handleAdd}
      className="w-full py-2.5 rounded-lg font-black uppercase text-xs transition-all"
      style={{
        background: added
          ? 'linear-gradient(135deg, #4ade80, #22c55e)'
          : 'linear-gradient(135deg, #E0B23A, #B8860B)',
        color: '#000',
      }}
    >
      {added ? '✓ Im Warenkorb' : 'In den Warenkorb'}
    </button>
  )
}

function MerchCard({ item }: { item: MerchItem }) {
  return (
    <div
      className="rounded-xl overflow-hidden flex flex-col"
      style={{ background: '#111', border: '1px solid #2a2a2a' }}
    >
      {/* Product image */}
      <div className="relative h-48 overflow-hidden" style={{ background: '#0a0a0a' }}>
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover"
          unoptimized
        />
        {item.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span className="px-2 py-0.5 rounded font-black text-black text-xs" style={{ background: '#E0B23A' }}>
              {item.badge}
            </span>
          </div>
        )}
        <div
          className="absolute bottom-0 left-0 right-0 h-12 z-10"
          style={{ background: 'linear-gradient(to top, rgba(17,17,17,1) 0%, transparent 100%)' }}
        />
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="font-black uppercase text-white text-sm leading-tight">{item.name}</div>
        <p className="text-gray-500 text-xs leading-relaxed flex-1">{item.desc}</p>
        <div className="flex items-center justify-between mb-2">
          <span className="font-black text-xl" style={{ color: '#E0B23A' }}>
            €{item.preis.toFixed(2).replace('.', ',')}
          </span>
          <span className="text-xs text-gray-600 uppercase tracking-wider">inkl. MwSt.</span>
        </div>
        <AddButton slug={item.slug} name={item.name} preis={item.preis} />
      </div>
    </div>
  )
}

export default function MerchPage() {
  const apparel = MERCH_ITEMS.filter(i => i.category === 'Apparel')
  const gear = MERCH_ITEMS.filter(i => i.category === 'Smoking-Gear')

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-32 pb-16"
        style={{ background: 'radial-gradient(ellipse at 30% 40%, #1a1200 0%, #0a0a0a 60%)' }}
      >
        <div
          className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 70% 40%, #E0B23A 0%, transparent 60%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4"
            style={{ background: 'rgba(224,178,58,0.12)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}
          >
            👕 Streetwear &amp; Gear
          </div>
          <h1 className="font-black italic uppercase leading-none text-white mb-4" style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}>
            Straight Autos
            <br />
            <span className="text-gold-gradient">Merch Collection</span>
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto mb-6 leading-relaxed">
            Offizielles Streetwear &amp; Smoking-Gear von <strong style={{ color: '#E0B23A' }}>StraightAutos</strong> und{' '}
            <strong style={{ color: '#E0B23A' }}>gypsynando</strong>. Schwarz-gold Look, limitiert, direkt aus dem Straight-Universum.
          </p>
          {/* Milestone callouts */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <div
              className="inline-flex items-center gap-3 px-5 py-3 rounded-xl text-sm"
              style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)' }}
            >
              <span className="text-xl">🎁</span>
              <span className="text-gray-300">
                Ab <strong style={{ color: '#E0B23A' }}>120€</strong> Gratis Merch + 3 Mystery Seeds.{' '}
                <Link href="/cart" className="underline hover:text-yellow-400 transition-colors" style={{ color: '#E0B23A' }}>
                  Mehr erfahren
                </Link>
              </span>
            </div>
            <div
              className="inline-flex items-center gap-3 px-5 py-3 rounded-xl text-sm"
              style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.45)' }}
            >
              <span className="text-xl">🧢</span>
              <span className="text-gray-300">
                Ab <strong style={{ color: '#E0B23A' }}>420€</strong> Gratis <strong style={{ color: '#E0B23A' }}>Snapback-Cap</strong>.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Apparel Section */}
      <section className="py-16" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Kollektion</div>
            <h2 className="section-title text-white">Apparel &amp; <span className="text-gold-gradient">Streetwear</span></h2>
            <p className="text-gray-500 text-sm mt-2">Trikot &amp; Basketball-Jersey. Schwarz-gold, branded StraightAutos &amp; gypsynando.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
            {apparel.map(item => (
              <MerchCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px mx-auto max-w-7xl" style={{ background: 'rgba(224,178,58,0.12)' }} />

      {/* Smoking-Gear Section */}
      <section className="py-16" style={{ background: '#0d0d0d' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Zubehör</div>
            <h2 className="section-title text-white">Smoking <span className="text-gold-gradient">Gear</span></h2>
            <p className="text-gray-500 text-sm mt-2">Clipper, Grinder, Papers & Rolling Tray. Alles mit Straight Autos Spirit.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {gear.map(item => (
              <MerchCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Milestone Callout Banner */}
      <section className="py-16" style={{ background: '#080808' }}>
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          {/* 120€ milestone */}
          <div
            className="rounded-2xl p-6 text-center relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #1a1200 0%, #0f0f0f 100%)', border: '1px solid rgba(224,178,58,0.35)' }}
          >
            <div className="text-3xl mb-3">🎁</div>
            <h3 className="font-black uppercase text-white text-lg mb-2">
              120€ Meilenstein: <span className="text-gold-gradient">Gratis Merch</span>
            </h3>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Bestell ab <strong style={{ color: '#E0B23A' }}>120€</strong> und du bekommst automatisch{' '}
              <strong style={{ color: '#E0B23A' }}>3 Gratis Mystery Seeds</strong> und{' '}
              <strong style={{ color: '#E0B23A' }}>Gratis Merch</strong> von StraightAutos. Kein Code nötig.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/shop" className="btn-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block">
                🌱 Seeds entdecken
              </Link>
              <Link href="/cart" className="btn-outline-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block">
                Warenkorb ansehen
              </Link>
            </div>
          </div>

          {/* 420€ cap milestone */}
          <div
            className="rounded-2xl p-6 text-center relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #181200 0%, #0f0f0f 100%)', border: '2px solid rgba(224,178,58,0.5)' }}
          >
            <div className="text-3xl mb-3">🧢</div>
            <h3 className="font-black uppercase text-white text-lg mb-2">
              420€ Meilenstein: <span className="text-gold-gradient">Gratis Snapback-Cap</span>
            </h3>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Bestell ab <strong style={{ color: '#E0B23A' }}>420€</strong> und du bekommst die{' '}
              <strong style={{ color: '#E0B23A' }}>Straight Autos Snapback-Cap</strong> gratis dazu. Schwarze Cap mit goldenem Krone-Logo, direkt aus dem Straight-Universum. Kein Code nötig.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/shop" className="btn-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block">
                🌱 Seeds entdecken
              </Link>
              <Link href="/cart" className="btn-outline-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block">
                Warenkorb ansehen
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
