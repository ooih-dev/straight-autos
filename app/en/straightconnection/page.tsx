import type { Metadata } from 'next'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'StraightConnection – Refer a Friend | Straight Autos' },
  description: 'The Straight Autos referral program: refer a friend and both of you get rewards. You get +1 free mystery seed + 10% off your next order. Your friend gets 5% off their first order.',
  alternates: {
    canonical: `${BASE}/en/straightconnection`,
    languages: { 'de': `${BASE}/straightconnection`, 'en': `${BASE}/en/straightconnection`, 'x-default': `${BASE}/straightconnection` },
  },
}

export default function StraightConnectionPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-4xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
            REFERRAL PROGRAM
          </span>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}>
            <span className="text-chrome">STRAIGHT</span>{' '}
            <span className="text-gold-gradient">CONNECTION</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
            Refer a friend to Straight Autos and both of you are rewarded. No complicated system, no points that expire.
          </p>
        </div>

        {/* Rewards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          <div className="p-6 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.3)' }}>
            <h3 className="font-black uppercase text-base mb-3" style={{ color: '#E0B23A' }}>You get</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex gap-2"><span style={{ color: '#E0B23A' }}>✓</span>+1 Free Mystery Seed per referred order</li>
              <li className="flex gap-2"><span style={{ color: '#E0B23A' }}>✓</span>10% discount on your next order</li>
              <li className="flex gap-2"><span style={{ color: '#E0B23A' }}>✓</span>Repeatable — every time your referral orders</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
            <h3 className="font-black uppercase text-base mb-3" style={{ color: '#E0B23A' }}>Your friend gets</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex gap-2"><span style={{ color: '#E0B23A' }}>✓</span>5% welcome discount on their first order</li>
              <li className="flex gap-2"><span style={{ color: '#E0B23A' }}>✓</span>+ standard free seed milestones</li>
              <li className="flex gap-2"><span style={{ color: '#E0B23A' }}>✓</span>Direct access to the community</li>
            </ul>
          </div>
        </div>

        {/* How it works */}
        <div className="mb-12">
          <h2 className="font-black italic uppercase text-2xl mb-8 text-center" style={{ color: '#E0B23A' }}>How it works</h2>
          <div className="space-y-4">
            {[
              { n: '01', t: 'Request your code', d: 'Message Nando on Telegram (@straightnando) and get your personal referral code "SC-YOURNAME".' },
              { n: '02', t: 'Share with friends', d: 'Share your code with friends who want to try our genetics.' },
              { n: '03', t: 'Friend orders', d: 'Your friend orders using your referral code and gets 5% off their first order.' },
              { n: '04', t: 'Both get rewarded', d: 'You get +1 free mystery seed and 10% off your next order. Automatically, with every referred order.' },
            ].map(s => (
              <div key={s.n} className="flex gap-5 p-5 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                <span className="font-black text-2xl flex-shrink-0" style={{ color: '#E0B23A' }}>{s.n}</span>
                <div>
                  <p className="font-black text-sm text-white mb-1">{s.t}</p>
                  <p className="text-sm text-gray-400">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="space-y-3">
          {[
            { q: 'How do I request a code?', a: 'Simply message Nando on Telegram (@straightnando) with the text "Referral code please". He will create a personal code for you (e.g. SC-YOURNAME) within 24 hours.' },
            { q: 'Is the referral code valid indefinitely?', a: 'Yes, your code is valid as long as you are an active customer. You receive a reward for every order your referral makes.' },
            { q: 'Can I refer multiple friends?', a: 'Yes, as many as you want. There is no limit on referrals. Each person who orders using your code counts.' },
            { q: 'When do I receive my rewards?', a: 'Nando adds the rewards (free seed + discount) manually when processing the referred order. Usually within 1-2 days after the referral order is confirmed.' },
          ].map(faq => (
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

        <div className="text-center mt-12">
          <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer"
            className="btn-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Request Code via Telegram →
          </a>
        </div>
      </div>
    </div>
  )
}
