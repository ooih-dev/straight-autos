import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Contact – Straight Autos | Discord & Telegram' },
  description: 'Get in touch with Straight Autos. Questions about strains, orders, or grow support? Join our Discord or message Nando directly on Telegram.',
  alternates: {
    canonical: `${BASE}/en/contact`,
    languages: { 'de': `${BASE}/contact`, 'en': `${BASE}/en/contact`, 'x-default': `${BASE}/contact` },
  },
}

export default function ContactPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-3xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
            GET IN TOUCH
          </span>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}>
            <span className="text-gold-gradient">CONTACT</span>
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xl mx-auto">
            The fastest way to reach us is via Discord or Telegram. No contact form needed, no waiting. Just write directly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
            className="p-6 rounded-2xl flex flex-col gap-4 hover:border-opacity-60 transition-all group"
            style={{ background: '#111', border: '1px solid rgba(224,178,58,0.3)' }}>
            <div className="text-3xl">💬</div>
            <div>
              <h3 className="font-black uppercase text-base mb-1" style={{ color: '#E0B23A' }}>Discord Community</h3>
              <p className="text-sm text-gray-400">discord.gg/8nQCZUDqX</p>
              <p className="text-xs text-gray-600 mt-2">For grow questions, orders, general inquiries, and service requests</p>
            </div>
            <span className="text-xs font-black uppercase mt-auto" style={{ color: '#E0B23A' }}>Join Discord →</span>
          </a>
          <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer"
            className="p-6 rounded-2xl flex flex-col gap-4 hover:border-opacity-60 transition-all group"
            style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
            <div className="text-3xl">✈️</div>
            <div>
              <h3 className="font-black uppercase text-base mb-1" style={{ color: '#E0B23A' }}>Telegram</h3>
              <p className="text-sm text-gray-400">@straightnando</p>
              <p className="text-xs text-gray-600 mt-2">For personal grow support and drop notifications</p>
            </div>
            <span className="text-xs font-black uppercase mt-auto" style={{ color: '#E0B23A' }}>Write on Telegram →</span>
          </a>
        </div>

        <div className="p-6 rounded-2xl mb-8" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
          <h3 className="font-black uppercase text-sm mb-4" style={{ color: '#E0B23A' }}>What we help with</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>✓ Questions about strains and genetics</li>
            <li>✓ Order inquiries and custom requests</li>
            <li>✓ Grow support (from seed to harvest)</li>
            <li>✓ Service requests (StraightCheck, Grow Consulting, STaaS)</li>
            <li>✓ Membership activation and questions</li>
            <li>✓ Partnership and collaboration inquiries</li>
          </ul>
        </div>

        <div className="text-center text-xs text-gray-600">
          <p>Straight Autos by Gypsynando · Straight Genetics International · EST. 2024</p>
        </div>
      </div>
    </div>
  )
}
