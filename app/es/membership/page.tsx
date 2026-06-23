import type { Metadata } from 'next'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Membresía – Straight Autos Members | Ventajas Exclusivas' },
  description: 'Membresía Straight Autos desde 4,99€/mes: 2 semillas bonus, 10% descuento, acceso anticipado a drops, Mystery Drops exclusivos.',
  alternates: {
    canonical: `${BASE}/es/membership`,
    languages: { 'de': `${BASE}/membership`, 'en': `${BASE}/en/membership`, 'es': `${BASE}/es/membership`, 'x-default': `${BASE}/membership` },
  },
}

export default function MembershipPageES() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
          ★ STRAIGHT AUTOS MEMBERS
        </span>
        <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
          <span className="text-chrome block">MÁS QUE</span>
          <span className="text-gold-gradient block">UNA TIENDA.</span>
        </h1>
        <p className="text-gray-400 text-base leading-relaxed mb-12 max-w-xl mx-auto">
          Conviértete en miembro de Straight Autos y desbloquea ventajas exclusivas. Beneficios reales para quien cultiva en serio.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            { icon: '🎁', title: '2 Semillas Bonus', desc: 'En cada pedido, seleccionadas personalmente por Nando.' },
            { icon: '💰', title: '10% Descuento', desc: 'En todas las semillas de la tienda, en cada pedido.' },
            { icon: '⚡', title: 'Acceso Anticipado', desc: '24 horas antes que el resto en nuevos drops de variedades.' },
            { icon: '🎲', title: 'Mystery Drops', desc: 'Drops exclusivos para miembros con genética no disponible en ningún otro lugar.' },
            { icon: '📚', title: 'Contenido Exclusivo', desc: 'Notas de cultivo de Nando, análisis genético y contenido de masterclass.' },
            { icon: '🤝', title: 'Inner Circle', desc: 'Acceso directo a Nando y la comunidad principal.' },
          ].map((b) => (
            <div key={b.title} className="p-5 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.15)' }}>
              <div className="text-3xl mb-3">{b.icon}</div>
              <h3 className="font-black uppercase text-sm mb-2" style={{ color: '#E0B23A' }}>{b.title}</h3>
              <p className="text-sm text-gray-400">{b.desc}</p>
            </div>
          ))}
        </div>
        <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer"
          className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
          Unirse via Telegram →
        </a>
      </div>
    </div>
  )
}
