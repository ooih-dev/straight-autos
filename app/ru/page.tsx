import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Logo from '@/components/Logo'
import AnimateIn from '@/components/AnimateIn'
import { strains } from '@/lib/strains'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Купить Автоцветущие Семена Премиум – Straight Autos | Straight Genetics International' },
  description: 'Семена каннабиса автофлауэр премиум от Gypsynando. 17 эксклюзивных сортов, Limited Drops, персональная поддержка выращивания. Gorilla Skittlez, Gelato и другие. Доставка по Европе.',
  keywords: 'автоцветущие семена, купить семена конопли, семена автоцвет, автоцветущие сорта конопли, купить автоцвет, лучшие автоцветы 2025, выращивание автоцветов, семена cannabis для новичков, gorilla skittlez auto, gelato autoflower, семена cannabis европа',
  alternates: {
    canonical: `${BASE}/ru`,
    languages: { 'de': BASE, 'en': `${BASE}/en`, 'es': `${BASE}/es`, 'fr': `${BASE}/fr`, 'ru': `${BASE}/ru`, 'x-default': BASE },
  },
  openGraph: {
    title: 'Straight Autos – Семена Автофлауэр Премиум',
    description: '17 эксклюзивных сортов автофлауэр от Gypsynando. Бесплатные семена от 35€.',
    url: `${BASE}/ru`,
    type: 'website',
    locale: 'ru_RU',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos – Семена Автофлауэр' }],
  },
}

export default function HomeRU() {
  const coreStrains = strains.filter(s => s.tier === 'core').slice(0, 4)

  return (
    <>
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 25% 55%, #1a1200 0%, #0a0a00 35%, #0a0a0a 100%)' }}>
        <div className="relative max-w-7xl mx-auto px-4 w-full pt-28 pb-20">
          <div className="text-center mb-10">
            <span className="inline-block px-5 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em]"
              style={{ color: '#E0B23A', background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.25)' }}>
              ★ Straight Autos Community · Стань частью команды ★
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h1 className="font-black italic uppercase leading-none mb-7"
                  style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}>
                  <span className="text-chrome block">СТАНЬ ЧАСТЬЮ</span>
                  <span className="text-chrome block">КОМАНДЫ.</span>
                  <span className="text-gold-gradient block">STRAIGHT</span>
                  <span className="text-gold-gradient block">FAMILY.</span>
                </h1>
                <p className="text-base mb-6 leading-relaxed max-w-lg" style={{ color: '#bbb' }}>
                  Только настоящие гроверы.{' '}
                  <strong style={{ color: '#E0B23A' }}>Члены получают всё первыми</strong> – новые дропы, личные рекомендации
                  Нандо, эксклюзивные скидки и прямую связь с ним.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {['👑 Эксклюзивные дропы первым', '🌱 +2 бонусных семени', '🏷️ Скидка 10%', '🎯 Прямой совет Нандо'].map(b => (
                    <span key={b} className="px-3 py-1.5 rounded-full text-xs font-black"
                      style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.25)', color: '#E0B23A' }}>{b}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/ru/membership" className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block animate-pulse-gold">
                    👑 Стать участником
                  </Link>
                  <Link href="/ru/sorten" className="btn-outline-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
                    Смотреть сорта
                  </Link>
                </div>
              </div>

              <div className="flex justify-center lg:justify-end">
                <div className="relative w-full max-w-sm rounded-2xl overflow-hidden animate-glow-border"
                  style={{ border: '2px solid #E0B23A' }}>
                  <Image src="/nando.jpg" alt="Gypsynando, основатель Straight Autos"
                    width={862} height={1280} className="w-full h-auto block" priority />
                  <div className="absolute bottom-0 left-0 right-0 px-4 py-4"
                    style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.97) 0%, transparent 100%)' }}>
                    <p className="font-black uppercase text-sm" style={{ color: '#E0B23A' }}>Gypsynando</p>
                    <p className="text-xs text-gray-400">Straight Autos International · EST. 2024</p>
                  </div>
                </div>
              </div>
            </div>
        </div>
      </section>

      <section className="py-24" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              <span className="text-gold-gradient">ОСНОВНЫЕ СОРТА</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {coreStrains.map(s => (
              <AnimateIn key={s.slug}>
                <Link href="/ru/sorten" className="group block rounded-2xl overflow-hidden hover:-translate-y-1 transition-all"
                  style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                  <div className="relative h-52 overflow-hidden">
                    <Image src={`/strains/strain_${s.slug}.png`} alt={s.fullName} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-black uppercase text-sm mb-1 text-white">{s.fullName}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold" style={{ color: '#E0B23A' }}>{s.thc} THC</span>
                      <span className="font-black text-sm text-white">€{s.preis}</span>
                    </div>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
          <div className="text-center">
            <Link href="/ru/sorten" className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Смотреть все 17 сортов →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 text-center" style={{ background: '#080808' }}>
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-black italic uppercase mb-6 text-2xl" style={{ color: '#E0B23A' }}>Присоединяйтесь к Сообществу</h2>
          <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
            className="btn-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
            💬 Вступить в Discord
          </a>
        </div>
      </section>
    </>
  )
}
