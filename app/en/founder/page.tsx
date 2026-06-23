import type { Metadata } from 'next'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'
const DISCORD = 'https://discord.gg/8nQCZUDqX'

export const metadata: Metadata = {
  title: { absolute: 'Founder Membership – Straight Autos | Exclusive Early-Backer Slot' },
  description: 'Become a Straight Autos Founder: lifetime conditions, Discord Founder rank, voting on new strains, early access & consulting priority. Limited to 20 slots. Secure yours now.',
  keywords: 'straight autos founder, founder membership, early backer cannabis brand, autoflower community founder, gypsynando founding member',
  alternates: {
    canonical: `${BASE}/en/founder`,
    languages: {
      'de': `${BASE}/founder`,
      'en': `${BASE}/en/founder`,
      'es': `${BASE}/es/founder`,
      'fr': `${BASE}/fr/founder`,
      'ru': `${BASE}/ru/founder`,
      'x-default': `${BASE}/founder`,
    },
  },
  openGraph: {
    title: 'Founder Membership – Straight Autos | Limited Early-Backer Slots',
    description: 'Lifetime Founder conditions, Discord rank, strain voting, early access. Limited to max. 20 Founders.',
    url: `${BASE}/en/founder`,
    type: 'website',
    locale: 'en_GB',
    images: [{ url: `${BASE}/real-logo-v2.jpg`, width: 850, height: 1000, alt: 'Straight Autos Founder Membership' }],
  },
}

const benefits = [
  { icon: '🚀', title: 'Early Access — always first', desc: 'New strains, new drops, new services: as a Founder you see everything 48 hours before the public. What sells out is gone — you see it first.', tag: 'EXCLUSIVE' },
  { icon: '👑', title: 'Lifetime Founder Conditions', desc: 'Once a Founder, always a Founder. Your conditions are permanent — regardless of how prices develop. That is the advantage of getting in early.', tag: 'LIFETIME' },
  { icon: '🎖️', title: 'Discord Founder Rank', desc: 'Visible Founder badge in the Straight Autos Discord. Dedicated Founder channel, direct line to Nando. No support ticket, no waiting.', tag: 'VISIBLE' },
  { icon: '🗳️', title: 'Voting on New Strains', desc: 'A real say in planning new genetics. Which crosses come next? Founders vote. Your input reaches Nando directly.', tag: 'VOICE' },
  { icon: '🎯', title: 'Consulting Priority', desc: 'Grow Consulting, StraightCheck, StaaS requests: Founders come first. No queue, no waitlist — personal priority on every service.', tag: 'PRIORITY' },
  { icon: '🧬', title: 'Founder Drops & Preview Access', desc: 'Limited Founder packages with genetics that never appear in the public shop. Prototypes, F2 phenos, and testing seeds directly from Nando\'s grow.', tag: 'LIMITED' },
]

const roadmapItems = [
  { done: true, title: 'Shop & 17 Strains live', detail: 'Full lineup available internationally' },
  { done: true, title: 'Strain as a Service (StaaS)', detail: 'Own F1 strain for collectors & partners' },
  { done: true, title: 'Grow Equipment Category', detail: 'LEDs, tents & complete kits in the shop' },
  { done: true, title: 'Multilingual — 5 Languages', detail: 'DE, EN, ES, FR, RU simultaneously live' },
  { done: true, title: 'Stories & Grow Reports', detail: 'Real grow logs from the community' },
  { done: true, title: 'Academy & Grow Guides', detail: 'From seed to harvest, free' },
  { done: false, title: 'Masterclass (paid tiers)', detail: 'Paid course levels: Beginner → Pro' },
  { done: false, title: 'Community Expansion', detail: 'Discord channels, events, live Q&A with Nando' },
  { done: false, title: 'Payment Integration', detail: 'Credit card, PayPal, Klarna directly in shop' },
  { done: false, title: 'StraightDrops & Limited Series', detail: 'Regular limited collections & collabs' },
]

export default function FounderPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>

      {/* HERO */}
      <section className="relative py-28 px-4 text-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1000 0%, #0a0a0a 70%)' }}>
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)' }}>
            <span style={{ color: '#E0B23A' }} className="text-xs font-black uppercase tracking-[0.2em]">
              ★ FOUNDER MEMBERSHIP — MAX. 20 SLOTS
            </span>
          </div>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', lineHeight: 1 }}>
            <span className="text-chrome block">BECOME A</span>
            <span className="text-gold-gradient block">FOUNDER.</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-4 max-w-xl mx-auto">
            Not a customer. Not a subscriber. <strong style={{ color: '#fff' }}>A co-founder of a brand that is just getting started.</strong>
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-10 max-w-lg mx-auto">
            Straight Autos is not just a seed brand. It is a movement for serious growers — and you can be part of it from the very beginning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={DISCORD} target="_blank" rel="noopener noreferrer"
              className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Secure Founder Slot →
            </a>
            <a href="#benefits" className="btn-outline-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
              What Founders Get ↓
            </a>
          </div>
          <p className="text-xs text-gray-600 mt-5">
            No return promises. No hidden costs. Founder Membership = community membership with permanent advantages.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="py-14" style={{ background: '#0d0d0d', borderTop: '1px solid rgba(224,178,58,0.08)' }}>
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-center text-xs font-black uppercase tracking-[0.2em] mb-8" style={{ color: '#E0B23A' }}>
            Straight Autos — Where We Stand
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '600+', label: 'Active Growers' },
              { value: '★ 4.8', label: 'Community Rating' },
              { value: '17', label: 'Strains in Shop' },
              { value: '5', label: 'Languages Live' },
            ].map((s) => (
              <div key={s.label} className="text-center p-6 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.12)' }}>
                <div className="font-black italic text-4xl mb-1" style={{ color: '#E0B23A' }}>{s.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-600 mt-6">
            All figures are real community data from straight-autos.vercel.app — no projected values.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#E0B23A' }}>Why Straight Autos</span>
            <h2 className="font-black italic uppercase mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-chrome">THE STORY.</span>
            </h2>
          </div>
          <div className="p-8 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.15)' }}>
            <div className="text-3xl mb-5">👑</div>
            <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
              <p>I am <strong style={{ color: '#fff' }}>Gypsynando</strong> from Worms, Germany — and I founded Straight Autos because the market is full of brands that look like cannabis shops but feel like discount stores. Nobody actually talks to you. Nobody wants to know how your grow is going.</p>
              <p>My approach is different. <strong style={{ color: '#E0B23A' }}>Community + grow guidance + autoflower</strong> — that is the thread running through everything at Straight Autos. I don't just breed genetics, I accompany growers. From first plant to pro grow. That is not a marketing line, that is my daily life.</p>
              <p>Straight Autos is only just beginning. <strong style={{ color: '#fff' }}>17 strains live, 5 languages, 600+ growers</strong> — but that is only the foundation. The vision is a scalable ecosystem: seeds, masterclass, community, limited drops, StaaS for serious partners. <strong style={{ color: '#E0B23A' }}>"I want something big for the future."</strong> That is not a promise — that is a plan.</p>
              <p>Being a Founder means: you were here when everything was still fresh. You saw what we are building and said "I want to be part of this." That is not forgotten.</p>
            </div>
            <div className="mt-6 pt-6 border-t" style={{ borderColor: 'rgba(224,178,58,0.15)' }}>
              <p className="text-xs font-black uppercase tracking-wider" style={{ color: '#E0B23A' }}>
                — Gypsynando, Founder & Breeder · Worms, Germany · EST. 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="py-20" style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#E0B23A' }}>What Founders Get</span>
            <h2 className="font-black italic uppercase mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-gold-gradient">FOUNDER BENEFITS.</span>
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

      {/* ROADMAP */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#E0B23A' }}>Transparency</span>
            <h2 className="font-black italic uppercase mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-chrome">ROADMAP.</span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-5 top-3 bottom-3 w-px" style={{ background: 'linear-gradient(to bottom, #E0B23A, rgba(224,178,58,0.1))' }} aria-hidden="true" />
            <div className="space-y-4">
              {roadmapItems.map((item, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 relative z-10"
                    style={{ background: item.done ? '#E0B23A' : '#111', border: item.done ? '2px solid #E0B23A' : '2px solid #333' }}>
                    {item.done ? (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2.5 7l3.5 3.5 5.5-6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : (
                      <div className="w-2 h-2 rounded-full" style={{ background: '#333' }} />
                    )}
                  </div>
                  <div className="flex-1 pb-4 pt-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-black text-sm uppercase tracking-wide" style={{ color: item.done ? '#fff' : '#555' }}>
                        {item.title}
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{ background: item.done ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.04)', color: item.done ? '#22c55e' : '#555' }}>
                        {item.done ? '✓ LIVE' : 'COMING'}
                      </span>
                    </div>
                    <p className="text-xs mt-1" style={{ color: item.done ? '#888' : '#444' }}>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCARCITY + CTA */}
      <section className="py-20 px-4 text-center" style={{ background: 'radial-gradient(ellipse at 50% 100%, #1a1000 0%, #0a0a0a 70%)' }}>
        <div className="max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.4)' }}>
            <span style={{ color: '#E0B23A' }} className="text-xs font-black uppercase tracking-[0.2em]">
              🔐 MAX. 20 FOUNDER SLOTS WORLDWIDE
            </span>
          </div>
          <h2 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1 }}>
            <span className="text-gold-gradient block">WHY NOW?</span>
          </h2>
          <div className="text-gray-300 text-sm leading-relaxed space-y-3 mb-8 max-w-lg mx-auto text-left">
            <p><strong style={{ color: '#fff' }}>Those who join now are in before the brand is big.</strong> The conditions, the rank, the influence on upcoming strains — this only exists once, at the beginning.</p>
            <p>When Straight Autos has 10,000 growers in two years, Founder slots will be gone. There will be regular members. The difference is real and permanent.</p>
            <p style={{ color: '#888' }}>Founder Membership is a community membership with permanent benefits — not a regulated financial product, not a return guarantee. This is for people who trust Nando's genetics and vision.</p>
          </div>
          <div className="p-8 rounded-2xl mb-8" style={{ background: '#111', border: '2px solid rgba(224,178,58,0.35)', boxShadow: '0 0 40px rgba(224,178,58,0.08)' }}>
            <div className="text-4xl mb-3">🎖️</div>
            <h3 className="font-black italic uppercase text-xl mb-2" style={{ color: '#E0B23A' }}>Secure Your Founder Slot</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Join the Discord and introduce yourself in the <strong style={{ color: '#fff' }}>#founder-membership</strong> channel. Nando reviews and approves each slot personally.
            </p>
            <a href={DISCORD} target="_blank" rel="noopener noreferrer"
              className="btn-gold px-12 py-4 rounded-xl font-black uppercase text-sm inline-block w-full sm:w-auto">
              Join Discord & Request Slot →
            </a>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-xs text-gray-600">
            <Link href="/en/membership" className="hover:text-yellow-400 transition-colors">→ Regular Membership</Link>
            <Link href="/en/grow-consulting" className="hover:text-yellow-400 transition-colors">→ Grow Consulting</Link>
            <Link href="/en/staas" className="hover:text-yellow-400 transition-colors">→ Strain as a Service</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
