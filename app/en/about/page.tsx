import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'About Straight Autos – Gypsynando | EST. 2024 | Straight Genetics International' },
  description: 'Straight Autos was founded in 2024 by Gypsynando (Worms, Germany). Over 26 years of experience with cannabis genetics and autoflower cultivation. Premium genetics, personal grow support, and a real community.',
  keywords: 'gypsynando, straight autos about, autoflower breeder, cannabis genetics, straight genetics international, autoflower experience',
  alternates: {
    canonical: `${BASE}/en/about`,
    languages: { 'de': `${BASE}/about`, 'en': `${BASE}/en/about`, 'x-default': `${BASE}/about` },
  },
  openGraph: {
    title: 'About Straight Autos – Gypsynando | EST. 2024',
    description: 'Over 26 years of experience with cannabis genetics. Straight Autos: premium autoflower seeds, personal grow support, and a real community.',
    url: `${BASE}/en/about`,
    type: 'website',
    locale: 'en_GB',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos – Gypsynando Brand Logo' }],
  },
}

export default function AboutPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>

      {/* Hero */}
      <section className="py-24 text-center" style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1000 0%, #0a0a0a 60%)' }}>
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
            STRAIGHT GENETICS INTERNATIONAL · EST. 2024
          </span>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
            <span className="text-chrome block">ABOUT</span>
            <span className="text-gold-gradient block">STRAIGHT AUTOS</span>
          </h1>
          <p className="text-gray-400 text-base leading-relaxed max-w-2xl mx-auto">
            Premium autoflower genetics. Real grow support. A community built for growers who take their craft seriously.
          </p>
        </div>
      </section>

      {/* Nando section */}
      <section className="py-20" style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="relative max-w-sm mx-auto lg:mx-0 rounded-2xl overflow-hidden"
                style={{ border: '2px solid #E0B23A' }}>
                <Image src="/nando.jpg" alt="Gypsynando, Founder of Straight Autos"
                  width={862} height={1280} className="w-full h-auto block" />
                <div className="absolute bottom-0 left-0 right-0 px-4 py-4"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.97) 0%, transparent 100%)' }}>
                  <p className="font-black uppercase text-sm" style={{ color: '#E0B23A' }}>Gypsynando</p>
                  <p className="text-xs text-gray-400">Founder · Straight Genetics International</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-black italic uppercase text-3xl mb-6" style={{ color: '#E0B23A' }}>
                The person behind the genetics
              </h2>
              <div className="space-y-4 text-sm text-gray-400 leading-relaxed">
                <p>
                  Gypsynando started working with cannabis genetics in 2000. What began as curiosity became a serious passion by 2002 and has since grown into over 26 years of hands-on experience with autoflower cultivation, genetics selection, and community building.
                </p>
                <p>
                  Straight Autos was founded in 2024 with a clear goal: bring premium autoflower genetics to growers who do not compromise on quality. Not quick flips, not mass production, but carefully selected and personally tested strains.
                </p>
                <p>
                  The grow support is personal and direct. No bot, no ticket system. If you have a problem with your grow, you get a real answer from someone who has been there.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* StraightWormser block */}
      <section className="py-16" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto px-4">
          <div className="p-8 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.3)' }}>
            <span className="text-xs font-black uppercase tracking-[0.2em] mb-3 block" style={{ color: '#E0B23A' }}>
              📍 StraightWormser — Roots & Vision
            </span>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Worms is where it all started for Nando. Born and raised there. The city shaped him, and the StraightWormser identity reflects that: staying true to your roots while reaching internationally. A mindset, not just an address.
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              The brand is international. The genetics are selected worldwide. But the character, the directness, the authenticity — that comes from where Nando grew up.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ background: '#080808' }}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-gold-gradient">WHAT WE STAND FOR</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: '🧬', title: 'Real genetics', text: 'Every strain is personally selected, tested, and documented by Gypsynando. No compromises on quality.' },
              { icon: '🤝', title: 'Personal community', text: 'Grow support from seed to harvest. Direct access to Nando. A community that helps each other.' },
              { icon: '🔥', title: 'Always-dropping exclusives', text: 'Limited drops create real scarcity. Genetics that are worth hunting for. Always something new on the horizon.' },
            ].map((v) => (
              <div key={v.title} className="p-6 rounded-2xl text-center" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="font-black uppercase text-sm mb-2" style={{ color: '#E0B23A' }}>{v.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center" style={{ background: '#0a0a0a' }}>
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
            <span className="text-gold-gradient">JOIN THE COMMUNITY</span>
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/en/shop" className="btn-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Shop Strains
            </Link>
            <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
              className="btn-outline-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Join Discord
            </a>
            <Link href="/en/contact" className="btn-outline-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
