import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Merch & Streetwear – Straight Autos Tienda Oficial' },
  description: 'Merch oficial de Straight Autos: Gorra Snapback, Camiseta, Grinder, Mechero Clipper y más. Estilo negro y dorado para la comunidad grower. Gorra gratis en pedidos +420€.',
  alternates: {
    canonical: `${BASE}/es/merch`,
    languages: { 'de': `${BASE}/merch`, 'en': `${BASE}/en/merch`, 'es': `${BASE}/es/merch`, 'x-default': `${BASE}/merch` },
  },
}

export default function MerchPageES() {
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
            Streetwear y accesorios oficiales de <strong style={{ color: '#E0B23A' }}>StraightAutos</strong> y{' '}
            <strong style={{ color: '#E0B23A' }}>gypsynando</strong>. Estilo negro y dorado, directo del universo Straight.
          </p>
        </div>

        {/* NEW: Snapback Cap highlight */}
        <div className="rounded-2xl overflow-hidden mb-10" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.35)' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="relative h-56 sm:h-auto" style={{ background: '#0a0a0a', minHeight: '220px' }}>
              <Image src="/merch/snapback-cap.png" alt="Straight Autos Snapback Cap" fill className="object-cover" unoptimized />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="inline-block px-2 py-0.5 rounded text-xs font-black mb-3" style={{ background: '#E0B23A', color: '#000' }}>NUEVO</span>
              <h2 className="font-black uppercase text-white text-2xl mb-3">Gorra Snapback Straight Autos</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Gorra negra con logo corona dorado. Streetwear premium negro y dorado directo del universo Straight. Perfecta para la crew.
              </p>
              <div className="flex items-center gap-4 mb-5">
                <span className="font-black text-2xl" style={{ color: '#E0B23A' }}>24,90 €</span>
                <span className="text-xs text-gray-600 uppercase tracking-wider">IVA inc.</span>
              </div>
              <div className="p-4 rounded-xl mb-5" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)' }}>
                <p className="text-sm font-black" style={{ color: '#E0B23A' }}>🧢 Gorra gratis con pedidos desde 420 €</p>
                <p className="text-xs text-gray-500 mt-1">La gorra se incluye automáticamente al superar ese importe</p>
              </div>
              <Link href="/en/merch" className="btn-gold px-6 py-3 rounded-lg font-black uppercase text-sm inline-block text-center">
                Comprar ahora
              </Link>
            </div>
          </div>
        </div>

        {/* Other items teaser */}
        <div className="p-6 rounded-2xl text-center" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
          <p className="text-sm font-black uppercase mb-2" style={{ color: '#E0B23A' }}>🎁 Más merch disponible</p>
          <p className="text-sm text-gray-400 mb-4">Camiseta, Basketball Jersey, Grinder, Mechero Clipper, Papers y Rolling Tray.</p>
          <Link href="/en/merch" className="btn-outline-gold px-6 py-3 rounded-lg font-black uppercase text-sm inline-block">
            Ver toda la colección →
          </Link>
        </div>
      </div>
    </div>
  )
}
