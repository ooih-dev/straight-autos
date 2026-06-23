import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Logo from '@/components/Logo'
import AnimateIn from '@/components/AnimateIn'
import { strains } from '@/lib/strains'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Comprar Semillas Autoflorecientes Premium – Straight Autos | Straight Genetics International' },
  description: 'Semillas de cannabis autoflorecientes premium de Gypsynando. 17 variedades exclusivas, Limited Drops, asesoramiento de cultivo personalizado. Gorilla Skittlez, Gelato, Lemon Cherry Gelato. Envío a España y Europa.',
  keywords: 'semillas autoflorecientes, comprar semillas cannabis, semillas autofloración, semillas cannabis feminizadas autoflorecientes, cultivar autoflower, semillas cannabis españa, mejores semillas autoflorecientes 2025, gorilla skittlez auto, gelato autoflower, semillas cannabis europa, donde comprar semillas cannabis, semillas auto para principiantes',
  alternates: {
    canonical: `${BASE}/es`,
    languages: { 'de': BASE, 'en': `${BASE}/en`, 'es': `${BASE}/es`, 'fr': `${BASE}/fr`, 'ru': `${BASE}/ru`, 'x-default': BASE },
  },
  openGraph: {
    title: 'Straight Autos – Semillas Autoflower Premium | Limited Drops',
    description: '17 variedades autoflower exclusivas de Gypsynando. Limited Drops, soporte de cultivo, semillas gratis desde 35€.',
    url: `${BASE}/es`,
    type: 'website',
    locale: 'es_ES',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos – Semillas Autoflower' }],
  },
}

export default function HomeES() {
  const coreStrains = strains.filter(s => s.tier === 'core').slice(0, 4)

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 25% 55%, #1a1200 0%, #0a0a00 35%, #0a0a0a 100%)' }}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full pt-28 pb-20 lg:pt-32 lg:pb-24">
          <div className="hero-animate-1 text-center mb-10 lg:mb-14">
            <span className="inline-block px-5 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em]"
              style={{ color: '#E0B23A', background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.25)' }}>
              ★ Straight Autos Community · Unete al Equipo ★
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div>
                <h1 className="hero-animate-2 font-black italic uppercase leading-none mb-7"
                  style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}>
                  <span className="text-chrome block">UNETE</span>
                  <span className="text-chrome block">AL EQUIPO.</span>
                  <span className="text-gold-gradient block">STRAIGHT</span>
                  <span className="text-gold-gradient block">FAMILY.</span>
                </h1>

                <p className="text-base lg:text-lg mb-6 leading-relaxed max-w-lg" style={{ color: '#bbb' }}>
                  Solo cultivadores reales entran.{' '}
                  <strong style={{ color: '#E0B23A' }}>Los miembros lo obtienen todo primero</strong> – nuevos drops, recomendaciones
                  personales de Nando, descuentos exclusivos y contacto directo con el.
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {['👑 Drops exclusivos primero', '🌱 +2 Seeds bonus', '🏷️ 10% descuento', '🎯 Asesoramiento directo'].map(b => (
                    <span key={b} className="px-3 py-1.5 rounded-full text-xs font-black"
                      style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.25)', color: '#E0B23A' }}>{b}</span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link href="/es/membership" className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block animate-pulse-gold">
                    👑 Hazte miembro
                  </Link>
                  <Link href="/es/sorten" className="btn-outline-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
                    Ver variedades
                  </Link>
                </div>
              </div>

              <div className="hero-animate-4 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden animate-glow-border"
                  style={{ border: '2px solid #E0B23A' }}>
                  <Image src="/nando.jpg" alt="Gypsynando, fundador de Straight Autos"
                    width={862} height={1280} className="w-full h-auto block" priority />
                  <div className="absolute bottom-0 left-0 right-0 px-4 py-4"
                    style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.97) 0%, transparent 100%)' }}>
                    <p className="font-black uppercase text-sm" style={{ color: '#E0B23A' }}>Gypsynando</p>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Straight Autos International · EST. 2024</p>
                  </div>
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-lg text-xs font-black uppercase"
                    style={{ background: 'rgba(10,10,10,0.85)', border: '1px solid rgba(224,178,58,0.5)', color: '#E0B23A' }}>
                    👑 Fundador
                  </div>
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Strains */}
      <section className="py-24" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              <span className="text-gold-gradient">VARIEDADES PRINCIPALES</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {coreStrains.map((strain) => (
              <AnimateIn key={strain.slug}>
                <Link href="/es/sorten" className="group block rounded-2xl overflow-hidden transition-all hover:-translate-y-1"
                  style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                  <div className="relative h-52 overflow-hidden">
                    <Image src={`/strains/strain_${strain.slug}.png`} alt={strain.fullName}
                      fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%)' }} />
                  </div>
                  <div className="p-4">
                    <h3 className="font-black uppercase text-sm mb-1 text-white">{strain.fullName}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold" style={{ color: '#E0B23A' }}>{strain.thc} THC</span>
                      <span className="font-black text-sm text-white">€{strain.preis}</span>
                    </div>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
          <div className="text-center">
            <Link href="/es/sorten" className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Ver las 17 Variedades →
            </Link>
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-24 text-center" style={{ background: '#080808' }}>
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
            <span className="text-gold-gradient">ÚNETE A LA COMUNIDAD</span>
          </h2>
          <p className="text-gray-400 mb-8 text-sm">La comunidad de cultivadores de Straight Autos. Discord para preguntas, Telegram para notificaciones de drops.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
              className="btn-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
              💬 Unirse a Discord
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
