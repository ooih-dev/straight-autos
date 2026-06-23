import type { Metadata } from 'next'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'
const DISCORD = 'https://discord.gg/8nQCZUDqX'

export const metadata: Metadata = {
  title: { absolute: 'Membresía Founder – Straight Autos | Slot Exclusivo Early Backer' },
  description: 'Conviértete en Founder de Straight Autos: condiciones de por vida, rango Discord Founder, voto en nuevas variedades, acceso anticipado y prioridad en consultoría. Máx. 20 slots.',
  alternates: {
    canonical: `${BASE}/es/founder`,
    languages: { 'de': `${BASE}/founder`, 'en': `${BASE}/en/founder`, 'es': `${BASE}/es/founder`, 'fr': `${BASE}/fr/founder`, 'ru': `${BASE}/ru/founder`, 'x-default': `${BASE}/founder` },
  },
  openGraph: {
    title: 'Membresía Founder – Straight Autos | Slots Limitados',
    description: 'Condiciones Founder de por vida, rango Discord, voto en variedades, acceso anticipado. Máx. 20 Founders.',
    url: `${BASE}/es/founder`,
    type: 'website',
    locale: 'es_ES',
    images: [{ url: `${BASE}/real-logo-v2.jpg`, width: 850, height: 1000, alt: 'Straight Autos Founder' }],
  },
}

const benefits = [
  { icon: '🚀', title: 'Acceso Anticipado — siempre primero', desc: 'Nuevas variedades, drops y servicios: como Founder ves todo 48h antes que el público. Lo que se agota, se va — tú lo ves primero.', tag: 'EXCLUSIVO' },
  { icon: '👑', title: 'Condiciones Founder de por Vida', desc: 'Una vez Founder, siempre Founder. Tus condiciones son permanentes sin importar cómo evolucionen los precios.', tag: 'LIFETIME' },
  { icon: '🎖️', title: 'Rango Discord Founder', desc: 'Badge Founder visible en el Discord de Straight Autos. Canal exclusivo, línea directa con Nando. Sin tickets, sin esperas.', tag: 'VISIBLE' },
  { icon: '🗳️', title: 'Voto en Nuevas Variedades', desc: '¿Qué cruces vienen a continuación? Los Founders votan. Tu opinión llega directamente a Nando.', tag: 'VOZ' },
  { icon: '🎯', title: 'Prioridad en Consultoría', desc: 'Grow Consulting, StraightCheck, solicitudes StaaS: los Founders van primero. Sin cola, sin lista de espera.', tag: 'PRIORIDAD' },
  { icon: '🧬', title: 'Drops Founder & Preview Access', desc: 'Paquetes limitados con genética que no aparece en la tienda pública. Prototipos, F2 phenos y semillas de prueba directas del grow de Nando.', tag: 'LIMITADO' },
]

export default function FounderPageES() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      {/* HERO */}
      <section className="relative py-28 px-4 text-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1000 0%, #0a0a0a 70%)' }}>
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)' }}>
            <span style={{ color: '#E0B23A' }} className="text-xs font-black uppercase tracking-[0.2em]">
              ★ MEMBRESÍA FOUNDER — MÁX. 20 SLOTS
            </span>
          </div>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', lineHeight: 1 }}>
            <span className="text-chrome block">SÉ UN</span>
            <span className="text-gold-gradient block">FOUNDER.</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-4 max-w-xl mx-auto">
            No cliente. No suscriptor. <strong style={{ color: '#fff' }}>Cofundador de una marca que acaba de comenzar.</strong>
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-10 max-w-lg mx-auto">
            Straight Autos no es solo una marca de semillas. Es un movimiento para cultivadores serios — y puedes estar desde el principio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={DISCORD} target="_blank" rel="noopener noreferrer"
              className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Reservar Slot Founder →
            </a>
          </div>
          <p className="text-xs text-gray-600 mt-5">
            Sin promesas de rentabilidad. Sin costes ocultos. Membresía Founder = membresía comunitaria con ventajas permanentes.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="py-14" style={{ background: '#0d0d0d', borderTop: '1px solid rgba(224,178,58,0.08)' }}>
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-center text-xs font-black uppercase tracking-[0.2em] mb-8" style={{ color: '#E0B23A' }}>
            Straight Autos — Dónde Estamos
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '600+', label: 'Cultivadores activos' },
              { value: '★ 4.8', label: 'Valoración comunidad' },
              { value: '17', label: 'Variedades en tienda' },
              { value: '5', label: 'Idiomas disponibles' },
            ].map((s) => (
              <div key={s.label} className="text-center p-6 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.12)' }}>
                <div className="font-black italic text-4xl mb-1" style={{ color: '#E0B23A' }}>{s.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#E0B23A' }}>Lo que obtienen los Founders</span>
            <h2 className="font-black italic uppercase mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-gold-gradient">VENTAJAS FOUNDER.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="p-6 rounded-2xl flex flex-col"
                style={{ background: '#111', border: '1px solid rgba(224,178,58,0.12)' }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{b.icon}</div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(224,178,58,0.12)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.2)' }}>
                    {b.tag}
                  </span>
                </div>
                <h3 className="font-black uppercase text-sm mb-2 leading-tight" style={{ color: '#fff' }}>{b.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed flex-1">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center" style={{ background: 'radial-gradient(ellipse at 50% 100%, #1a1000 0%, #0a0a0a 70%)' }}>
        <div className="max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.4)' }}>
            <span style={{ color: '#E0B23A' }} className="text-xs font-black uppercase tracking-[0.2em]">
              🔐 MÁX. 20 SLOTS FOUNDER MUNDIALES
            </span>
          </div>
          <h2 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1 }}>
            <span className="text-gold-gradient block">¿POR QUÉ AHORA?</span>
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            <strong style={{ color: '#fff' }}>Los que entran ahora están aquí antes de que la marca sea grande.</strong> Las condiciones, el rango, la influencia en las próximas variedades — esto solo existe una vez, al principio. Únete al Discord e introduce en el canal <strong style={{ color: '#fff' }}>#founder-membership</strong>.
          </p>
          <a href={DISCORD} target="_blank" rel="noopener noreferrer"
            className="btn-gold px-12 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Unirse al Discord y Solicitar Slot →
          </a>
          <div className="mt-6 flex justify-center gap-6 text-xs text-gray-600">
            <Link href="/es/membership" className="hover:text-yellow-400 transition-colors">→ Membresía Regular</Link>
            <Link href="/es/staas" className="hover:text-yellow-400 transition-colors">→ Strain as a Service</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
