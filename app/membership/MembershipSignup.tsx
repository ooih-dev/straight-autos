'use client'

import { useState } from 'react'
import MembershipForm from '@/components/MembershipForm'

type Tier = {
  id: 'monthly' | 'yearly'
  name: string
  price: string
  period: string
  hint: string
  badge: string | null
  highlight: boolean
  saving?: string | null
}

export default function MembershipSignup({ tiers }: { tiers: Tier[] }) {
  const [selectedTier, setSelectedTier] = useState<'monthly' | 'yearly'>('yearly')

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
      {/* Left: Tier selection */}
      <div>
        <h3 className="font-black uppercase text-sm tracking-wider mb-5 text-white">1. Tarif wählen</h3>
        <div className="space-y-4 mb-8">
          {tiers.map(tier => (
            <button
              key={tier.id}
              onClick={() => setSelectedTier(tier.id)}
              className="w-full text-left rounded-2xl p-5 transition-all duration-300"
              style={{
                background: selectedTier === tier.id ? 'linear-gradient(135deg, #1a1200, #111)' : '#111',
                border: selectedTier === tier.id ? '2px solid #E0B23A' : '2px solid #2a2a2a',
                boxShadow: selectedTier === tier.id ? '0 0 30px rgba(224,178,58,0.15)' : 'none',
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      border: '2px solid',
                      borderColor: selectedTier === tier.id ? '#E0B23A' : '#444',
                      background: selectedTier === tier.id ? '#E0B23A' : 'transparent',
                    }}
                  >
                    {selectedTier === tier.id && (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="#000">
                        <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="#000" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <span className="font-black uppercase text-sm tracking-wider text-white">{tier.name}</span>
                  {tier.badge && (
                    <span
                      className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{ background: '#E0B23A', color: '#000', fontSize: '0.6rem' }}
                    >
                      {tier.badge}
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <span className="font-black text-2xl" style={{ color: '#E0B23A' }}>{tier.price} €</span>
                  <span className="text-gray-500 text-xs">{tier.period}</span>
                </div>
              </div>
              <div className="text-xs text-gray-500 ml-8">{tier.hint}</div>
              {tier.saving && selectedTier === tier.id && (
                <div className="mt-2 ml-8 text-xs font-black uppercase tracking-wide" style={{ color: '#22c55e' }}>
                  {tier.saving}
                </div>
              )}
            </button>
          ))}
        </div>

        {/* What's included summary */}
        <div className="rounded-xl p-5" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
          <div className="text-xs font-black uppercase tracking-wider mb-3" style={{ color: '#E0B23A' }}>Alles enthalten:</div>
          <ul className="space-y-2">
            {[
              '📝 Nandos Grow-Notes pro Sorte (exklusiv)',
              '🧬 Genetik-Tiefe & Stammbaum-Details',
              '🎓 Volle Masterclass inklusive',
              '🌱 2 Bonus-Seeds pro Bestellung',
              '💸 10% Rabatt auf Seeds & Merch',
              '🚀 Early Access zu neuen Strain Drops',
              '🎁 Exklusive Mystery Drops',
              '👑 Direkter Kontakt zu Nando',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: Form */}
      <div>
        <h3 className="font-black uppercase text-sm tracking-wider mb-5 text-white">2. Anmelden</h3>
        <div className="rounded-2xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
          <MembershipForm tier={selectedTier} />
        </div>
        <p className="text-xs text-gray-600 mt-3 text-center">
          Kein Risiko · Jederzeit kündbar (Monats-Tarif) · Zahlung & Freischaltung via Nando
        </p>
      </div>
    </div>
  )
}
