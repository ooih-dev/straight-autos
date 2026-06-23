'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart, BONUS_CONFIG } from '@/lib/cart-context'

interface MerchItem {
  slug: string
  name: string
  preis: number
  image: string
  category: 'Apparel' | 'Smoking-Gear'
  desc: string
  badge?: string
}

const MERCH_ITEMS: MerchItem[] = [
  { slug: 'merch-snapback-cap', name: 'Straight Autos Snapback Cap', preis: 24.90, image: '/merch/snapback-cap.png', category: 'Apparel', desc: 'Black snapback with gold crown logo. Premium black-gold streetwear straight from the Straight universe. Fits the crew perfectly.', badge: 'NEW' },
  { slug: 'merch-trikot', name: 'Straight Autos Jersey', preis: 49.90, image: '/merch/trikot.jpg', category: 'Apparel', desc: 'Breathable performance jersey in black-gold look. Branded "StraightAutos".', badge: 'Bestseller' },
  { slug: 'merch-basketball-shirt', name: 'Basketball Jersey gypsynando', preis: 39.90, image: '/merch/basketball.jpg', category: 'Apparel', desc: 'Streetstyle basketball jersey, loose and light. Branded "gypsynando".', },
  { slug: 'merch-feuerzeug', name: 'Clipper Lighter', preis: 2.95, image: '/merch/clipper.webp', category: 'Smoking-Gear', desc: 'Original Clipper with top logo. Refillable, robust flint mechanism. The classic lighter for growers.', badge: 'Clipper' },
  { slug: 'merch-grinder', name: 'Premium Grinder', preis: 9.95, image: '/merch/grinder.jpg', category: 'Smoking-Gear', desc: '4-piece premium grinder with engraved Straight Autos logo. Includes pollen sieve (kief catcher).', },
  { slug: 'merch-papers', name: 'King Size Slim Papers incl. Tips', preis: 1.95, image: '/merch/papers.webp', category: 'Smoking-Gear', desc: 'King Size Slim Papers with real Straight Autos branding. Tips included, 10 booklets per pack.', },
  { slug: 'merch-rolling-tray', name: 'Rolling Tray gypsynando', preis: 4.95, image: '/merch/rolling_tray.jpg', category: 'Smoking-Gear', desc: 'Medium rolling tray from coated metal, black-gold design.', },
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
      {added ? '✓ In Cart' : 'Add to Cart'}
    </button>
  )
}

function MerchCard({ item }: { item: MerchItem }) {
  return (
    <div className="rounded-xl overflow-hidden flex flex-col" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
      <div className="relative h-48 overflow-hidden" style={{ background: '#0a0a0a' }}>
        <Image src={item.image} alt={item.name} fill sizes="(max-width: 640px) 50vw, 33vw" className="object-cover" unoptimized />
        {item.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span className="px-2 py-0.5 rounded font-black text-black text-xs" style={{ background: '#E0B23A' }}>
              {item.badge}
            </span>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 h-12 z-10" style={{ background: 'linear-gradient(to top, rgba(17,17,17,1) 0%, transparent 100%)' }} />
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="font-black uppercase text-white text-sm leading-tight">{item.name}</div>
        <p className="text-gray-500 text-xs leading-relaxed flex-1">{item.desc}</p>
        <div className="flex items-center justify-between mb-2">
          <span className="font-black text-xl" style={{ color: '#E0B23A' }}>€{item.preis.toFixed(2)}</span>
          <span className="text-xs text-gray-600 uppercase tracking-wider">incl. VAT</span>
        </div>
        <AddButton slug={item.slug} name={item.name} preis={item.preis} />
      </div>
    </div>
  )
}

export default function MerchPageEN() {
  const apparel = MERCH_ITEMS.filter(i => i.category === 'Apparel')
  const gear = MERCH_ITEMS.filter(i => i.category === 'Smoking-Gear')

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16" style={{ background: 'radial-gradient(ellipse at 30% 40%, #1a1200 0%, #0a0a0a 60%)' }}>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4"
            style={{ background: 'rgba(224,178,58,0.12)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}>
            👕 Streetwear &amp; Gear
          </div>
          <h1 className="font-black italic uppercase leading-none text-white mb-4" style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}>
            Straight Autos<br />
            <span className="text-gold-gradient">Merch Collection</span>
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto mb-6 leading-relaxed">
            Official streetwear &amp; smoking gear from <strong style={{ color: '#E0B23A' }}>StraightAutos</strong> and{' '}
            <strong style={{ color: '#E0B23A' }}>gypsynando</strong>. Black-gold look, limited, straight from the Straight universe.
          </p>
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl text-sm"
            style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)' }}>
            <span className="text-xl">🧢</span>
            <span className="text-gray-300">
              From <strong style={{ color: '#E0B23A' }}>€{BONUS_CONFIG.CAP_THRESHOLD}</strong> order value get a{' '}
              <strong style={{ color: '#E0B23A' }}>Free Snapback Cap</strong>.{' '}
              <Link href="/en/cart" className="underline" style={{ color: '#E0B23A' }}>View cart</Link>
            </span>
          </div>
        </div>
      </section>

      {/* Apparel */}
      <section className="py-16" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Collection</div>
            <h2 className="section-title text-white">Apparel &amp; <span className="text-gold-gradient">Streetwear</span></h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {apparel.map(item => <MerchCard key={item.slug} item={item} />)}
          </div>
        </div>
      </section>

      <div className="h-px mx-auto max-w-7xl" style={{ background: 'rgba(224,178,58,0.12)' }} />

      {/* Smoking Gear */}
      <section className="py-16" style={{ background: '#0d0d0d' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Accessories</div>
            <h2 className="section-title text-white">Smoking <span className="text-gold-gradient">Gear</span></h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {gear.map(item => <MerchCard key={item.slug} item={item} />)}
          </div>
        </div>
      </section>

      {/* 420€ Cap Milestone banner */}
      <section className="py-16" style={{ background: '#080808' }}>
        <div className="max-w-3xl mx-auto px-4">
          <div className="rounded-2xl p-8 text-center relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #1a1200 0%, #0f0f0f 100%)', border: '1px solid rgba(224,178,58,0.35)' }}>
            <div className="text-4xl mb-4">🧢</div>
            <h3 className="font-black uppercase text-white text-xl mb-3">
              €{BONUS_CONFIG.CAP_THRESHOLD} Milestone: <span className="text-gold-gradient">Free Snapback Cap</span>
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Order for <strong style={{ color: '#E0B23A' }}>€{BONUS_CONFIG.CAP_THRESHOLD}+</strong> and get the{' '}
              <strong style={{ color: '#E0B23A' }}>Straight Autos Snapback Cap</strong> added to your order for free. No code needed.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/en/shop" className="btn-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block">
                Shop Seeds
              </Link>
              <Link href="/en/cart" className="btn-outline-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block">
                View Cart
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
