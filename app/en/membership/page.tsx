import type { Metadata } from 'next'
import Link from 'next/link'
import MemberActivateButton from '@/components/MemberActivateButton'
import Logo from '@/components/Logo'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Become a Member – Straight Autos Members | Grow Notes, Genetics & Early Access' },
  description: 'Straight Autos Membership from €4.99/month: 2 bonus seeds on every order, 10% discount, early drop access, exclusive Mystery Drops, and direct connection to Nando. Join now.',
  keywords: 'straight autos membership, cannabis seed membership, autoflower community, bonus seeds, early access drops, straight member',
  alternates: {
    canonical: `${BASE}/en/membership`,
    languages: { 'de': `${BASE}/membership`, 'en': `${BASE}/en/membership`, 'x-default': `${BASE}/membership` },
  },
  openGraph: {
    title: 'Become a Member – Straight Autos Members | Exclusive Benefits',
    description: '2 bonus seeds, 10% discount, Early Drops, Mystery Packs. Activate Straight Autos membership.',
    url: `${BASE}/en/membership`,
    type: 'website',
    locale: 'en_GB',
    images: [{ url: `${BASE}/real-logo-v2.jpg`, width: 850, height: 1000, alt: 'Straight Autos Membership' }],
  },
}

const memberFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What do I get as a Straight Autos member?',
      acceptedAnswer: { '@type': 'Answer', text: 'As a member you get: 2 bonus seeds on every order from Nando\'s personal selection, 10% off all seeds in the shop, early access to new strain drops 24h before everyone else, exclusive Mystery Drops, Members-only content, and direct contact with Nando.' } },
    { '@type': 'Question', name: 'How do I activate member mode?',
      acceptedAnswer: { '@type': 'Answer', text: 'Click Activate Member Mode on this page. Your member prices are immediately visible in your cart. Then briefly contact Nando on Telegram (@straightnando) so he can officially verify your membership.' } },
    { '@type': 'Question', name: 'What does the membership cost?',
      acceptedAnswer: { '@type': 'Answer', text: 'The casual membership is free to activate with the button on this page. The official paid tier starts at €4.99/month or €49.99/year and unlocks all premium features including grow notes and full masterclass content.' } },
  ],
}

export default function MembershipPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(memberFaqJsonLd) }} />

      {/* Hero */}
      <section className="py-24 text-center" style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1000 0%, #0a0a0a 60%)' }}>
        <div className="max-w-3xl mx-auto px-4">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
            ★ STRAIGHT AUTOS MEMBERS
          </span>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
            <span className="text-chrome block">MORE THAN</span>
            <span className="text-gold-gradient block">A SHOP.</span>
          </h1>
          <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-xl mx-auto">
            Become a Straight Autos Member and unlock exclusive benefits. Real community benefits for people who grow seriously.
          </p>
          <Link href="#aktivieren" className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Become a Member →
          </Link>
        </div>
      </section>

      {/* Benefits grid */}
      <section className="py-20" style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-gold-gradient">YOUR BENEFITS</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🎁', title: '2 Bonus Seeds', desc: 'On every order, from Nando\'s personal selection. Extra seeds, no catch.' },
              { icon: '💰', title: '10% Discount', desc: 'On all seeds in the shop, with every order, for as long as you\'re a member.' },
              { icon: '⚡', title: 'Early Access', desc: '24 hours before everyone else on new strain drops. The advantage when it matters.' },
              { icon: '🎲', title: 'Exclusive Mystery Drops', desc: 'Members-only surprise drops with genetics not available anywhere else.' },
              { icon: '📚', title: 'Members-only Content', desc: 'Nando\'s personal grow notes per strain, genetic analysis, and masterclass content.' },
              { icon: '🤝', title: 'Inner Circle', desc: 'Direct access to Nando and the core community. Questions answered. Grows accompanied.' },
            ].map((b) => (
              <div key={b.title} className="p-5 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.15)' }}>
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-black uppercase text-sm mb-2" style={{ color: '#E0B23A' }}>{b.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activate section */}
      <section id="aktivieren" className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
            <span className="text-gold-gradient">START NOW</span>
          </h2>
          <p className="text-gray-400 mb-8 text-sm leading-relaxed">
            Click to activate member mode and unlock your 10% discount and 2 bonus seeds in your cart immediately. Then message Nando on Telegram so he can officially verify your membership.
          </p>
          <div className="p-6 rounded-2xl mb-8" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.3)' }}>
            <MemberActivateButton />
          </div>
          <p className="text-xs text-gray-600">
            For the official paid membership (€4.99/month): contact Nando directly on{' '}
            <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer" className="text-yellow-400">Telegram @straightnando</a>
          </p>
        </div>
      </section>

      {/* Why section — Nando's story */}
      <section className="py-20" style={{ background: '#080808' }}>
        <div className="max-w-3xl mx-auto px-4">
          <div className="p-8 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
            <div className="text-3xl mb-4">👑</div>
            <h3 className="font-black italic uppercase text-xl mb-4" style={{ color: '#E0B23A' }}>More than a shop — a community.</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Straight Autos is not just a seed shop. It is a community built around the love of growing. Every member is part of something that keeps growing.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              The membership is my way of giving something back to the people who trust my genetics. Bonus seeds, discount, early access — these are real benefits, not empty marketing promises.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              The Inner Circle is where the real conversations happen: grow problems, new genetics, upcoming drops. Be part of it.
            </p>
            <p className="text-xs mt-6 font-black uppercase tracking-wider" style={{ color: '#E0B23A' }}>
              — Gypsynando, Founder
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
              <span className="text-gold-gradient">FAQ</span>
            </h2>
          </div>
          <div className="space-y-3">
            {[
              { q: 'What do I get as a member?', a: '2 bonus seeds on every order, 10% off everything in the shop, early access to new drops 24h before everyone else, exclusive Mystery Drops, Members-only content, and direct contact with Nando.' },
              { q: 'How do I activate member mode?', a: 'Click Activate Member Mode on this page. Your member prices are immediately visible in your cart. Then briefly message Nando on Telegram (@straightnando) so he can officially verify you.' },
              { q: 'What does the membership cost?', a: 'The casual mode (cart toggle) is free. The official paid membership starts at €4.99/month or €49.99/year and unlocks all premium features including grow notes and masterclass content.' },
              { q: 'How do I get the 2 bonus seeds?', a: 'When member mode is active in your cart, 2 bonus seeds from Nando\'s personal selection are automatically added to every order. Nando confirms the exact seeds when processing your order.' },
              { q: 'What is the difference between milestones and membership?', a: 'The free seed milestones (€35, €70, €120) are available to all customers regardless of membership. The membership adds 2 bonus seeds and 10% off on top of that.' },
              { q: 'Can I cancel the membership?', a: 'Yes, at any time. Simply message Nando on Telegram. No cancellation period, no hassle.' },
            ].map((faq) => (
              <details key={faq.q} className="group rounded-xl overflow-hidden" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer font-black text-sm uppercase tracking-wider text-white hover:text-yellow-400 transition-colors">
                  {faq.q}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
                    className="flex-shrink-0 transition-transform group-open:rotate-180">
                    <path d="M3 6l5 5 5-5"/>
                  </svg>
                </summary>
                <div className="px-6 pb-5 text-sm text-gray-400 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
