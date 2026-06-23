import type { Metadata } from 'next'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Strain as a Service – Your Own F1 Autoflower Strain | Straight Autos' },
  description: 'Strain as a Service by Gypsynando: your own exclusive F1 autoflower strain, bred from scratch. Genetics, guidance, masterclass knowledge, numbered authenticity certificate. 8 months, 3 tiers, limited slots.',
  keywords: 'strain as a service, custom cannabis strain, F1 hybrid autoflower, custom cannabis genetics, straight autos breeding, gypsynando breeder, autoflower breeder, own strain',
  alternates: {
    canonical: `${BASE}/en/staas`,
    languages: { 'de': `${BASE}/staas`, 'en': `${BASE}/en/staas`, 'x-default': `${BASE}/staas` },
  },
  openGraph: {
    title: 'Strain as a Service – Your Own F1 Autoflower Strain | Straight Autos',
    description: 'Gypsynando breeds your own exclusive F1 autoflower. 8-month process, personal guidance, full naming rights, numbered certificate. Limited slots.',
    url: `${BASE}/en/staas`,
    type: 'website',
    locale: 'en_GB',
    images: [{ url: `${BASE}/real-logo-v2.jpg`, width: 850, height: 1000, alt: 'Straight Autos – Strain as a Service' }],
  },
}

const faqData = [
  { q: 'What exactly is Strain as a Service?', a: 'Gypsynando breeds an exclusive F1 hybrid autoflower strain specifically for you over 8 months. You define the direction in a briefing, Nando selects the parent genetics, guides the pheno hunt and the cross, and delivers a complete package including F1 seeds, documentation, and full naming rights.' },
  { q: 'What does F1 mean in this context?', a: 'F1 (First Filial Generation) is the direct cross of two genetically stable parent strains. F1 hybrids typically show exceptional vigor and consistency. Your strain will be a unique F1 cross that exists nowhere else.' },
  { q: 'What is included in the handover package?', a: 'F1 seed pack, documented grow story, numbered authenticity certificate, full naming rights, and the complete project log from briefing to completion. The Signature and Heritage tiers also include Nando as co-breeder credit.' },
  { q: 'How many slots are available?', a: 'The capacity is very limited by design. Foundation and Signature: a handful of slots per year. Heritage: maximum 1-3 per year. This ensures Nando can dedicate full attention to every project.' },
  { q: 'How is the payment structured?', a: '50% upfront at the start of the project, 50% on delivery. No hidden costs, no additional fees.' },
  { q: 'Can I commission a strain as a gift or investment?', a: 'Yes. The Heritage/Founder Slot in particular is designed for collectors and investors who want a unique and documented piece of autoflower history.' },
]

export default function STaaSPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>

      {/* Hero */}
      <section className="py-24 text-center" style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1000 0%, #0a0a0a 60%)' }}>
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
            STaaS · STRAIN AS A SERVICE
          </span>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
            <span className="text-chrome block">YOUR OWN</span>
            <span className="text-gold-gradient block">F1 AUTOFLOWER</span>
          </h1>
          <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-2xl mx-auto">
            Gypsynando breeds your own exclusive F1 autoflower strain from scratch. An 8-month breeding project with full documentation, personal guidance, and complete naming rights.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <div className="px-4 py-2 rounded-lg text-xs font-black uppercase" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
              🧬 Custom F1 Genetics
            </div>
            <div className="px-4 py-2 rounded-lg text-xs font-black uppercase" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
              📜 Authenticity Certificate
            </div>
            <div className="px-4 py-2 rounded-lg text-xs font-black uppercase" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
              ⚡ Limited Slots
            </div>
          </div>
          <p className="text-xs text-gray-500">All requests via Discord: discord.gg/8nQCZUDqX</p>
        </div>
      </section>

      {/* Three tiers */}
      <section className="py-20" style={{ background: '#0d0d0d' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
              <span className="text-gold-gradient">3 TIERS</span>
            </h2>
            <p className="text-gray-400 text-sm">Choose the level that fits your project.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Foundation',
                price: '€7,500 – €9,000',
                desc: 'Your own F1 custom strain with monthly project updates, F1 seed pack, and authenticity certificate.',
                features: ['F1 Custom Strain', 'Monthly updates', 'F1 seed pack', 'Authenticity certificate', '50% upfront / 50% delivery'],
                highlight: false,
              },
              {
                name: 'Signature',
                price: '€12,000 – €15,000',
                desc: 'Full-service F1 breeding. Guaranteed exclusive slot, extended seed pack, full naming rights, and personal guidance throughout.',
                features: ['Everything in Foundation', 'Guaranteed exclusive slot', 'Extended seed pack', 'Full naming rights', 'Personal guidance', '★ Most popular'],
                highlight: true,
              },
              {
                name: 'Heritage / Founder',
                price: '€18,000 – €25,000',
                desc: 'Ultra-limited 1-3 slots per year. Extended documentation, Nando as co-breeder credit. For collectors and investors.',
                features: ['Everything in Signature', 'Extended documentation', 'Nando as co-breeder credit', 'Maximum 1-3 slots/year', 'For collectors & investors'],
                highlight: false,
              },
            ].map((tier) => (
              <div key={tier.name} className="p-6 rounded-2xl flex flex-col"
                style={{
                  background: tier.highlight ? 'rgba(224,178,58,0.07)' : '#111',
                  border: `1px solid ${tier.highlight ? '#E0B23A' : '#1a1a1a'}`,
                  boxShadow: tier.highlight ? '0 0 30px rgba(224,178,58,0.1)' : 'none',
                }}>
                {tier.highlight && (
                  <div className="text-center mb-3">
                    <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full"
                      style={{ background: '#E0B23A', color: '#000' }}>★ Most Popular</span>
                  </div>
                )}
                <h3 className="font-black uppercase text-lg mb-1" style={{ color: tier.highlight ? '#E0B23A' : '#fff' }}>{tier.name}</h3>
                <p className="font-black text-2xl mb-3" style={{ color: '#E0B23A' }}>{tier.price}</p>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{tier.desc}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {tier.features.filter(f => !f.startsWith('★')).map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <span style={{ color: '#E0B23A' }}>✓</span>
                      <span className="text-gray-300">{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
                  className={`w-full py-3 rounded-xl text-sm font-black uppercase text-center block transition-all ${tier.highlight ? 'btn-gold' : 'btn-outline-gold'}`}>
                  Request a Slot via Discord
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-gold-gradient">THE 5-STEP PROCESS</span>
            </h2>
          </div>
          <div className="space-y-4">
            {[
              { step: '01', title: 'Briefing', desc: 'We discuss your vision: aroma profile, effect, genetics direction. What do you want your strain to stand for?' },
              { step: '02', title: 'Parent Selection', desc: 'Nando selects the most suitable parent strains based on the briefing. You have a say in the final selection.' },
              { step: '03', title: 'Pheno Hunt', desc: 'Multiple phenotypes of the parent strains are grown out and evaluated for the best combination.' },
              { step: '04', title: 'Cross', desc: 'The selected parents are crossed. F1 seeds are produced and tested for consistency.' },
              { step: '05', title: 'Handover', desc: 'You receive your F1 seed pack, full documentation, project log, and numbered authenticity certificate with your strain name.' },
            ].map((s) => (
              <div key={s.step} className="flex gap-5 p-5 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                <div className="font-black text-2xl flex-shrink-0" style={{ color: '#E0B23A' }}>{s.step}</div>
                <div>
                  <h3 className="font-black uppercase text-sm mb-1 text-white">{s.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you receive */}
      <section className="py-16" style={{ background: '#080808' }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="p-8 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.3)' }}>
            <h3 className="font-black italic uppercase text-xl mb-6" style={{ color: '#E0B23A' }}>
              What you receive at handover
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: '🌱', text: 'F1 seed pack (your exclusive strain)' },
                { icon: '📖', text: 'Documented grow story & project log' },
                { icon: '📜', text: 'Numbered authenticity certificate' },
                { icon: '©️', text: 'Full naming rights' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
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
            {faqData.map((faq) => (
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

      {/* CTA */}
      <section className="py-20 text-center" style={{ background: '#080808' }}>
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-black italic uppercase text-2xl mb-4" style={{ color: '#E0B23A' }}>
            Request a Slot
          </h2>
          <p className="text-sm text-gray-400 mb-8 leading-relaxed">
            Slots are very limited. All requests exclusively via Discord. Describe your vision briefly and we will discuss the next steps.
          </p>
          <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
            className="btn-gold px-12 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Request via Discord →
          </a>
        </div>
      </section>
    </div>
  )
}
