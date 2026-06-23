import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Logo from '@/components/Logo'
import SectionDivider from '@/components/SectionDivider'
import AnimateIn from '@/components/AnimateIn'
import { strains } from '@/lib/strains'

const BASE = 'https://straight-autos.vercel.app'

const homeFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What are autoflower cannabis seeds?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Autoflower seeds are cannabis strains derived from Cannabis ruderalis crosses. They flower automatically regardless of light schedule, making them faster (8-14 weeks from seed to harvest), more compact, and ideal for beginners and growers with limited space.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does an autoflower take to harvest?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most Straight Autos strains take 10-14 weeks from germination to harvest. The exact total cycle is listed on each strain page. Flowering time alone: 7-10 weeks.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which autoflower strain is best for beginners?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We recommend Blueberry Auto and Gelato Auto for beginners. Both are robust, forgiving with watering and require little to no additional nutrients. Nando is happy to advise you directly on Discord which strain suits your setup.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the Free Seed milestones?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For every €35 in order value you receive 1 free seed, cumulatively: €35 = 1 seed, €70 = 2 seeds, €105 = 3 seeds. From €120 you also get a mystery surprise plus free shipping. Members receive an additional 2 bonus seeds and 10% discount on every order.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are Limited Drops at Straight Autos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Limited Drops are exclusive strains in very limited quantities with no restocking guaranteed. When a drop strain is gone, it is gone. Activate notifications on Telegram (@straightnando) or join our Discord to never miss a Drop announcement.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I get grow support from Nando?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Join our Discord server (discord.gg/8nQCZUDqX) or message Nando directly on Telegram (@straightnando). He answers grow questions personally, no bot, no support ticket. You can send photos, share readings, and get direct answers.',
      },
    },
  ],
}

export const metadata: Metadata = {
  title: { absolute: 'Buy Autoflower Seeds – Premium Autoflower Cannabis Genetics | Straight Autos' },
  description: 'Buy premium autoflower cannabis seeds from Gypsynando. 17 exclusive strains, Limited Drops, personal grow support. Gorilla Skittlez, Gelato, Lemon Cherry Gelato & more. Fast shipping across Europe.',
  keywords: 'buy autoflower seeds, autoflowering seeds uk, cannabis seeds europe, buy cannabis seeds online, best autoflowering strains 2025, autoflower seeds beginner, fast flowering cannabis seeds, gelato autoflower seeds, gorilla skittlez auto, gorilla glue auto seeds, autoflower grow guide, small tent autoflower, feminized autoflower seeds, premium cannabis genetics, straight autos, gypsynando',
  alternates: {
    canonical: `${BASE}/en`,
    languages: {
      'de': BASE,
      'en': `${BASE}/en`,
      'es': `${BASE}/es`,
      'fr': `${BASE}/fr`,
      'ru': `${BASE}/ru`,
      'x-default': BASE,
    },
  },
  openGraph: {
    title: 'Straight Autos – Premium Autoflower Seeds | Limited Drops',
    description: '17 exclusive autoflower strains by Gypsynando. Limited Drops, personal grow support, Free Seeds from €35. Discover now.',
    url: `${BASE}/en`,
    type: 'website',
    locale: 'en_GB',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos – Premium Autoflower Genetics by Gypsynando' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Straight Autos – Premium Autoflower Seeds | Limited Drops',
    description: '17 exclusive autoflower strains. Limited Drops, grow support, Free Seeds from €35. Straight Genetics International.',
    images: [`${BASE}/og-image.jpg`],
  },
}

export default function HomeEN() {
  const coreStrains = strains.filter(s => s.tier === 'core').slice(0, 4)
  const liveDrops = strains.filter(s => s.isNew).slice(0, 2)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }} />

      {/* HERO */}
      <section
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 25% 55%, #1a1200 0%, #0a0a00 35%, #0a0a0a 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-0 w-2/3 h-full opacity-10"
            style={{ background: 'radial-gradient(ellipse at 75% 30%, #E0B23A 0%, transparent 60%)' }} />
          <div className="absolute bottom-0 left-0 w-1/2 h-2/3 opacity-5"
            style={{ background: 'radial-gradient(ellipse, #4a7c4a 0%, transparent 70%)' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full pt-28 pb-20 lg:pt-32 lg:pb-24">
          <div className="hero-animate-1 text-center mb-10 lg:mb-14">
            <span className="inline-block px-5 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em]"
              style={{ color: '#E0B23A', background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.25)' }}>
              ★ Straight Autos Community · Join the Crew ★
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* LEFT — membership */}
            <div>
              <h1 className="hero-animate-2 font-black italic uppercase leading-none mb-7"
                style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}>
                <span className="text-chrome block">JOIN</span>
                <span className="text-chrome block">THE CREW.</span>
                <span className="text-gold-gradient block">STRAIGHT</span>
                <span className="text-gold-gradient block">FAMILY.</span>
              </h1>

              <div className="hero-animate-3">
                <p className="text-base lg:text-lg mb-6 leading-relaxed max-w-lg" style={{ color: '#bbb' }}>
                  Real growers only.{' '}
                  <strong style={{ color: '#E0B23A' }}>Members get everything first</strong> – new drops, Nando&apos;s personal
                  recommendations, exclusive discounts, and a direct line to him.
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {[
                    '👑 Exclusive drops first',
                    '🌱 +2 Bonus Seeds',
                    '🏷️ 10% discount',
                    '🎯 Direct advice from Nando',
                  ].map(b => (
                    <span key={b} className="px-3 py-1.5 rounded-full text-xs font-black"
                      style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.25)', color: '#E0B23A' }}>
                      {b}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link href="/en/membership" className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block animate-pulse-gold">
                    👑 Become a Member
                  </Link>
                  <Link href="/en/sorten" className="btn-outline-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
                    Discover Strains
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT — Nando portrait (founder slot) */}
            <div className="hero-animate-4 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden animate-glow-border"
                style={{ border: '2px solid #E0B23A' }}>
                <Image src="/nando.jpg" alt="Gypsynando, Founder of Straight Autos"
                  width={862} height={1280} className="w-full h-auto block" priority />
                <div className="absolute bottom-0 left-0 right-0 px-4 py-4"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.6) 55%, transparent 100%)' }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-black uppercase text-sm" style={{ color: '#E0B23A' }}>Gypsynando</p>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Straight Autos International · EST. 2024</p>
                    </div>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #E0B23A, #B8860B)', color: '#000' }}>★</div>
                  </div>
                </div>
                <div className="absolute top-3 right-3 px-2 py-1 rounded-lg text-xs font-black uppercase"
                  style={{ background: 'rgba(10,10,10,0.85)', border: '1px solid rgba(224,178,58,0.5)', color: '#E0B23A' }}>
                  👑 Brand Owner
                </div>
              </div>
            </div>
          </div>

          {/* Secondary: seeds & shop */}
          <div className="mt-14 pt-10 border-t" style={{ borderColor: 'rgba(224,178,58,0.1)' }}>
            <p className="text-xs font-black uppercase tracking-widest text-center mb-6" style={{ color: '#555' }}>
              Next: Premium Seeds & Shop
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/en/sorten" className="px-6 py-3 rounded-xl font-black uppercase text-xs"
                style={{ background: '#161616', border: '1px solid #2a2a2a', color: '#888' }}>
                🌱 17 Autoflower Strains
              </Link>
              <Link href="/en/shop" className="px-6 py-3 rounded-xl font-black uppercase text-xs"
                style={{ background: '#161616', border: '1px solid #2a2a2a', color: '#888' }}>
                🛍️ Merch & Equipment
              </Link>
              <Link href="/en/grow-consulting" className="px-6 py-3 rounded-xl font-black uppercase text-xs"
                style={{ background: '#161616', border: '1px solid #2a2a2a', color: '#888' }}>
                🎯 Grow Consulting
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
          style={{ background: 'linear-gradient(transparent, #0a0a0a)' }} />
      </section>

      {/* TRUST BAR */}
      <div className="py-4 border-y" style={{ borderColor: 'rgba(224,178,58,0.12)', background: '#0d0d0d' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {[
              ['★ 4.8 Rating', '#E0B23A'],
              ['600+ happy growers', '#888'],
              ['17 Autoflower Strains', '#888'],
              ['Worldwide Shipping', '#888'],
              ['Free Seeds from €35', '#888'],
              ['Personal Grow Support', '#888'],
            ].map(([label, color], i, arr) => (
              <span key={label as string} className="flex items-center gap-6">
                <span className="text-xs font-black uppercase tracking-widest" style={{ color: color as string }}>{label}</span>
                {i < arr.length - 1 && <span className="hidden sm:inline text-xs" style={{ color: '#2a2a2a' }}>·</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* CORE STRAINS */}
      <section className="py-24 lg:py-28" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-4">
          <AnimateIn>
            <div className="text-center mb-14">
              <span className="text-xs font-black uppercase tracking-[0.25em] mb-3 block" style={{ color: '#E0B23A' }}>
                ◆ CORE RANGE
              </span>
              <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                <span className="text-chrome">FLAGSHIP</span>{' '}
                <span className="text-gold-gradient">STRAINS</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto text-sm">
                Our core lineup, always in stock. Proven genetics, reliable harvests.
              </p>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {coreStrains.map((strain) => (
              <AnimateIn key={strain.slug}>
                <Link href={`/en/strains/${strain.slug}`} className="group block rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                  <div className="relative h-52 overflow-hidden">
                    <Image src={`/strains/strain_${strain.slug}.png`} alt={strain.fullName}
                      fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%)' }} />
                    <div className="absolute top-3 left-3 flex gap-1">
                      {strain.badges.map(b => (
                        <span key={b} className="px-2 py-0.5 rounded text-xs font-black uppercase"
                          style={{ background: '#E0B23A', color: '#000' }}>{b}</span>
                      ))}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-black uppercase text-sm mb-1 text-white">{strain.fullName}</h3>
                    <p className="text-xs mb-3" style={{ color: '#777' }}>{strain.genetik}</p>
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
            <Link href="/en/shop" className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
              View All 17 Strains →
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* LIMITED DROPS */}
      <section className="py-24" style={{ background: '#080808' }}>
        <div className="max-w-7xl mx-auto px-4">
          <AnimateIn>
            <div className="text-center mb-14">
              <span className="text-xs font-black uppercase tracking-[0.25em] mb-3 block" style={{ color: '#E0B23A' }}>
                🔥 LIMITED DROPS
              </span>
              <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                <span className="text-chrome">WHEN</span>{' '}
                <span className="text-gold-gradient">IT&apos;S GONE,</span>{' '}
                <span className="text-chrome">IT&apos;S GONE.</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto text-sm">
                Exclusive limited-edition genetics. No restock guaranteed. Get notified first.
              </p>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-10">
            {liveDrops.map((strain) => (
              <AnimateIn key={strain.slug}>
                <Link href={`/en/strains/${strain.slug}`} className="group block rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                  style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
                  <div className="relative h-52 overflow-hidden">
                    <Image src={`/strains/strain_${strain.slug}.png`} alt={strain.fullName}
                      fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%)' }} />
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-0.5 rounded text-xs font-black uppercase"
                        style={{ background: '#ff4444', color: '#fff' }}>🔥 DROP</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-black uppercase text-sm mb-1 text-white">{strain.fullName}</h3>
                    <p className="text-xs mb-2" style={{ color: '#777' }}>{strain.genetik}</p>
                    <span className="text-xs font-bold" style={{ color: '#E0B23A' }}>{strain.thc} THC</span>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>

          <div className="text-center">
            <Link href="/en/shop" className="btn-outline-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
              View All Drops →
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* WHY STRAIGHT AUTOS */}
      <section className="py-24" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-4">
          <AnimateIn>
            <div className="text-center mb-14">
              <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
                <span className="text-gold-gradient">WHY STRAIGHT AUTOS?</span>
              </h2>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🧬', title: 'Genetics that deliver', text: 'Every strain is personally selected and tested by Gypsynando. No filler, no hype — only genetics that hold up under real grow conditions.' },
              { icon: '👑', title: 'Personal grow support', text: 'From seed to harvest. Message Nando directly on Discord or Telegram. Real answers, no ticket system, no bots.' },
              { icon: '🔥', title: 'Always-dropping exclusives', text: 'Limited Drops create real scarcity. Once a drop strain sells out, it may never return. Stay close to the community to not miss the next one.' },
              { icon: '🎁', title: 'Free seeds from €35', text: 'Every €35 in order value unlocks one more free mystery seed. At €120 you get 3 free seeds, free merch, and free shipping.' },
              { icon: '👑', title: 'Members get more', text: '10% off every order, 2 bonus seeds, early drop access, members-only content. Real community benefits, not empty points.' },
              { icon: '🌍', title: 'International reach', text: 'Straight Genetics International ships worldwide. Discreet packaging, reliable delivery to the EU and beyond.' },
            ].map((item) => (
              <AnimateIn key={item.title}>
                <div className="p-6 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="font-black uppercase text-sm mb-2" style={{ color: '#E0B23A' }}>{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* COMMUNITY REVIEWS */}
      <section className="py-24" style={{ background: '#080808' }}>
        <div className="max-w-7xl mx-auto px-4">
          <AnimateIn>
            <div className="text-center mb-14">
              <span className="text-xs font-black uppercase tracking-[0.25em] mb-3 block" style={{ color: '#E0B23A' }}>
                ★ 4.8 · 600+ Growers
              </span>
              <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
                <span className="text-chrome">WHAT THE</span>{' '}
                <span className="text-gold-gradient">COMMUNITY SAYS</span>
              </h2>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
            {[
              { name: 'Marco K.', location: 'Dortmund', strain: 'Gorilla Skittlez', stars: 5, text: 'Germinated in 24 hours, flowering started exactly on time. The buds are dense and rock hard. 85g from one plant under 600W LED.' },
              { name: 'LenaGrows', location: 'Munich', strain: 'Gelato', stars: 5, text: 'My first grow and I was nervous. Nando advised me step by step on Discord. Result: 78g and a real learning experience.' },
              { name: 'AnnaB', location: 'Vienna', strain: 'Gelato', stars: 4, text: 'Beautiful purple phenotype, strong smell. I could have done slightly better on the watering but the end result speaks for itself.' },
              { name: 'LucasT', location: 'Bern', strain: 'Blueberry', stars: 4, text: 'Compact, easy to manage, great aroma. For a first auto grow exactly right. Will definitely order again.' },
              { name: 'AutoFlower_Hannes', location: 'Hamburg', strain: 'Super Silver Haze', stars: 5, text: 'Incredible Sativa feeling, the effect is exactly what I was looking for. Longer growing period, but absolutely worth the wait.' },
              { name: 'Tobias', location: 'Frankfurt', strain: 'Blueberry', stars: 5, text: 'Iconic genetics in autoflower format. The smell is exactly as described and the growth is super steady.' },
              { name: 'CannaCulture', location: 'Berlin', strain: 'Lemon Cherry Gelato', stars: 5, text: 'This strain is phenomenal. 90g outdoor, incredible terpene profile. The Limited Drop was well worth it.' },
              { name: 'GreenMind', location: 'Cologne', strain: 'GSC', stars: 5, text: 'Thick resin coated buds, very manageable for Fortgeschrittene. Next time I will use a larger pot.' },
            ].map((r) => (
              <AnimateIn key={r.name}>
                <div className="p-4 rounded-2xl flex flex-col gap-3" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-black text-sm text-white">{r.name}</p>
                      <p className="text-xs" style={{ color: '#555' }}>{r.location}</p>
                    </div>
                    <div className="flex gap-0.5 flex-shrink-0">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} style={{ color: i < r.stars ? '#E0B23A' : '#2a2a2a', fontSize: '12px' }}>★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{r.text}</p>
                  <p className="text-xs font-bold" style={{ color: '#E0B23A' }}>→ {r.strain}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
          <div className="text-center flex flex-wrap gap-4 justify-center">
            <Link href="/en/stories" className="btn-gold px-8 py-3 rounded-xl font-black uppercase text-sm inline-block">
              Read Grower Stories
            </Link>
            <Link href="/en/anbauberichte" className="btn-outline-gold px-8 py-3 rounded-xl font-black uppercase text-sm inline-block">
              Grow Reports
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* MEMBERSHIP TEASER */}
      <section className="py-24" style={{ background: '#0a0a0a' }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <AnimateIn>
            <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
              ★ STRAIGHT AUTOS MEMBERS
            </span>
            <h2 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              <span className="text-chrome">MORE THAN</span>{' '}
              <span className="text-gold-gradient">A SHOP.</span>
            </h2>
            <p className="text-gray-400 mb-8 text-sm leading-relaxed max-w-2xl mx-auto">
              Become a member and get 2 bonus seeds on every order, 10% off, early access to new drops, and exclusive Mystery Packs. A real community benefit for people who grow seriously.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { icon: '🎁', label: '2 Bonus Seeds', desc: 'Every order' },
                { icon: '💰', label: '10% Discount', desc: 'On all seeds' },
                { icon: '⚡', label: 'Early Access', desc: '24h before everyone' },
              ].map((b) => (
                <div key={b.label} className="p-4 rounded-xl" style={{ background: 'rgba(224,178,58,0.05)', border: '1px solid rgba(224,178,58,0.2)' }}>
                  <div className="text-2xl mb-2">{b.icon}</div>
                  <p className="font-black text-sm" style={{ color: '#E0B23A' }}>{b.label}</p>
                  <p className="text-xs text-gray-500">{b.desc}</p>
                </div>
              ))}
            </div>
            <Link href="/en/membership" className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Become a Member →
            </Link>
          </AnimateIn>
        </div>
      </section>

      <SectionDivider />

      {/* COMMUNITY */}
      <section className="py-24" style={{ background: '#080808' }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <AnimateIn>
            <h2 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
              <span className="text-gold-gradient">JOIN THE MOVEMENT</span>
            </h2>
            <p className="text-gray-400 mb-8 text-sm leading-relaxed max-w-xl mx-auto">
              The Straight Autos community is where growers exchange grow tips, celebrate harvests, and get Nando&apos;s direct advice. Discord is our main hub.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
                className="btn-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
                💬 Join Discord
              </a>
              <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer"
                className="btn-outline-gold px-8 py-3 rounded-xl font-black uppercase text-sm inline-block">
                Telegram @straightnando
              </a>
            </div>
          </AnimateIn>
        </div>
      </section>

      <SectionDivider />

      {/* FAQ */}
      <section className="py-24" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto px-4">
          <AnimateIn>
            <div className="text-center mb-12">
              <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
                <span className="text-gold-gradient">FAQ</span>
              </h2>
            </div>
          </AnimateIn>
          <div className="space-y-3">
            {[
              { q: 'What are autoflower cannabis seeds?', a: 'Autoflower seeds are cannabis strains derived from Cannabis ruderalis crosses. They flower automatically regardless of light schedule, making them faster, more compact, and ideal for beginners and growers with limited space.' },
              { q: 'How long does an autoflower take to harvest?', a: 'Most Straight Autos strains take 10-14 weeks from germination to harvest. The exact total cycle is listed on each strain page.' },
              { q: 'What are the free seed milestones?', a: 'For every €35 in order value you receive 1 free seed: €35 = 1 seed, €70 = 2 seeds, €105 = 3 seeds. From €120 you also get free merch and free shipping. Members receive additionally 2 bonus seeds and 10% off every order.' },
              { q: 'What are Limited Drops?', a: 'Limited Drops are exclusive strains in very limited quantities with no guaranteed restock. When a drop strain sells out, it may not come back. Follow on Discord to never miss the next announcement.' },
              { q: 'How do I get grow support from Nando?', a: 'Join our Discord server (discord.gg/8nQCZUDqX) or message Nando directly on Telegram (@straightnando). He answers grow questions personally, no bot, no support ticket.' },
              { q: 'Do you do custom orders?', a: 'Yes. If you are looking for a specific strain, quantity or combination not currently available in the shop, message us on Discord (discord.gg/8nQCZUDqX). Custom orders and special requests are handled on request.' },
            ].map((faq) => (
              <AnimateIn key={faq.q}>
                <details className="group rounded-xl overflow-hidden" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                  <summary className="flex items-center justify-between px-6 py-4 cursor-pointer font-black text-sm uppercase tracking-wider text-white hover:text-yellow-400 transition-colors">
                    {faq.q}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
                      className="flex-shrink-0 transition-transform group-open:rotate-180">
                      <path d="M3 6l5 5 5-5"/>
                    </svg>
                  </summary>
                  <div className="px-6 pb-5 text-sm text-gray-400 leading-relaxed">{faq.a}</div>
                </details>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
