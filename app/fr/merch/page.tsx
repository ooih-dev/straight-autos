import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Merch & Streetwear – Boutique Officielle Straight Autos' },
  description: 'Merch officiel Straight Autos: Casquette Snapback, Maillot, Grinder, Briquet Clipper et plus. Style noir et or pour la communauté grower. Casquette offerte dès 420€ de commande.',
  alternates: {
    canonical: `${BASE}/fr/merch`,
    languages: { 'de': `${BASE}/merch`, 'en': `${BASE}/en/merch`, 'fr': `${BASE}/fr/merch`, 'x-default': `${BASE}/merch` },
  },
}

export default function MerchPageFR() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-4xl mx-auto px-4 py-24">
        <div className="text-center mb-12">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
            STRAIGHT AUTOS MERCH
          </span>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
            <span className="text-chrome block">MERCH</span>
            <span className="text-gold-gradient block">&amp; GEAR</span>
          </h1>
          <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-xl mx-auto">
            Streetwear et accessoires officiels de <strong style={{ color: '#E0B23A' }}>StraightAutos</strong> et{' '}
            <strong style={{ color: '#E0B23A' }}>gypsynando</strong>. Look noir et or, directement de l&apos;univers Straight.
          </p>
        </div>

        {/* NEW: Snapback Cap highlight */}
        <div className="rounded-2xl overflow-hidden mb-10" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.35)' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="relative h-56 sm:h-auto" style={{ background: '#0a0a0a', minHeight: '220px' }}>
              <Image src="/merch/snapback-cap.png" alt="Straight Autos Snapback Cap" fill className="object-cover" unoptimized />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="inline-block px-2 py-0.5 rounded text-xs font-black mb-3" style={{ background: '#E0B23A', color: '#000' }}>NOUVEAU</span>
              <h2 className="font-black uppercase text-white text-2xl mb-3">Casquette Snapback Straight Autos</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Casquette noire avec logo couronne dorée. Streetwear premium noir et or direct de l&apos;univers Straight. Parfaite pour la crew.
              </p>
              <div className="flex items-center gap-4 mb-5">
                <span className="font-black text-2xl" style={{ color: '#E0B23A' }}>24,90 €</span>
                <span className="text-xs text-gray-600 uppercase tracking-wider">TVA inc.</span>
              </div>
              <div className="p-4 rounded-xl mb-5" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)' }}>
                <p className="text-sm font-black" style={{ color: '#E0B23A' }}>🧢 Casquette offerte dès 420 € de commande</p>
                <p className="text-xs text-gray-500 mt-1">La casquette est ajoutée automatiquement à partir de ce montant</p>
              </div>
              <Link href="/en/merch" className="btn-gold px-6 py-3 rounded-lg font-black uppercase text-sm inline-block text-center">
                Commander maintenant
              </Link>
            </div>
          </div>
        </div>

        {/* Other items teaser */}
        <div className="p-6 rounded-2xl text-center" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
          <p className="text-sm font-black uppercase mb-2" style={{ color: '#E0B23A' }}>🎁 Plus de merch disponible</p>
          <p className="text-sm text-gray-400 mb-4">Maillot, Basketball Jersey, Grinder, Briquet Clipper, Papers et Rolling Tray.</p>
          <Link href="/en/merch" className="btn-outline-gold px-6 py-3 rounded-lg font-black uppercase text-sm inline-block">
            Voir toute la collection →
          </Link>
        </div>
      </div>
    </div>
  )
}
