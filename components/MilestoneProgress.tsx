'use client'

import { useCart, BONUS_CONFIG } from '@/lib/cart-context'

const DISPLAY_THRESHOLDS = [35, 70, 105, 120, 140] as const

export default function MilestoneProgress() {
  const { subtotal, freeSeeds, hasMystery, hasCap, amountToNextSeed, progressToNextSeed } = useCart()

  const amountToCap = Math.max(0, Math.ceil(BONUS_CONFIG.CAP_THRESHOLD - subtotal))
  const capProgress = Math.min(100, (subtotal / BONUS_CONFIG.CAP_THRESHOLD) * 100)

  return (
    <div
      className="rounded-xl p-5"
      style={{ background: '#111', border: '1px solid rgba(224,178,58,0.25)' }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#E0B23A' }}>
          Bonus-Fortschritt
        </span>
        {freeSeeds > 0 && (
          <span
            className="text-xs font-black px-2.5 py-0.5 rounded-full"
            style={{ background: 'rgba(34,197,94,0.12)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.25)' }}
          >
            {freeSeeds} Gratis-{freeSeeds === 1 ? 'Seed' : 'Seeds'} ✓
          </span>
        )}
      </div>

      {/* Status line */}
      <p className="text-sm font-bold mb-4" style={{ color: hasMystery ? '#4ade80' : '#E0B23A' }}>
        {hasMystery
          ? `${freeSeeds} Gratis-Seeds + Mystery-Überraschung freigeschaltet 🎁`
          : freeSeeds > 0
            ? `Noch ${amountToNextSeed} € bis zum ${freeSeeds + 1}. Gratis-Seed 🌱`
            : `Noch ${amountToNextSeed} € bis zum ersten Gratis-Seed 🌱`}
      </p>

      {/* Progress bar */}
      <div className="relative h-2.5 rounded-full mb-1" style={{ background: '#1e1e1e' }}>
        <div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{
            width: `${progressToNextSeed}%`,
            background: 'linear-gradient(90deg, #E0B23A 0%, #FFD750 100%)',
            boxShadow: progressToNextSeed > 5 ? '0 0 10px rgba(224,178,58,0.45)' : 'none',
            transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1)',
          }}
        />
      </div>
      <div className="flex justify-between text-xs mb-4" style={{ color: '#3a3a3a' }}>
        <span>{freeSeeds * BONUS_CONFIG.SEED_PER_EUROS} €</span>
        <span>{(freeSeeds + 1) * BONUS_CONFIG.SEED_PER_EUROS} €</span>
      </div>

      {/* Milestone tiles */}
      <div className="flex gap-1.5">
        {DISPLAY_THRESHOLDS.map(threshold => {
          const reached = subtotal >= threshold
          const isMystery = threshold === BONUS_CONFIG.MYSTERY_THRESHOLD
          const seedCount = Math.floor(threshold / BONUS_CONFIG.SEED_PER_EUROS)
          return (
            <div
              key={threshold}
              className="flex-1 flex flex-col items-center p-2 rounded-lg text-center"
              style={{
                background: reached
                  ? isMystery ? 'rgba(124,58,237,0.12)' : 'rgba(224,178,58,0.08)'
                  : 'transparent',
                border: `1px solid ${reached
                  ? isMystery ? 'rgba(124,58,237,0.4)' : 'rgba(224,178,58,0.3)'
                  : '#1e1e1e'}`,
              }}
            >
              <div className="text-xs mb-0.5">
                {reached ? (isMystery ? '🎁' : '✅') : (isMystery ? '✨' : '🌱')}
              </div>
              <div
                className="font-black"
                style={{ color: reached ? (isMystery ? '#a78bfa' : '#E0B23A') : '#3a3a3a', fontSize: '9px' }}
              >
                {threshold} €
              </div>
              <div style={{ color: reached ? '#888' : '#2e2e2e', fontSize: '8px', marginTop: '2px', lineHeight: '1.3' }}>
                {isMystery ? 'Mystery' : `${seedCount}× Seed`}
              </div>
            </div>
          )
        })}
      </div>

      {/* 420€ Cap Milestone */}
      <div
        className="mt-4 pt-4 border-t"
        style={{ borderColor: 'rgba(224,178,58,0.12)' }}
      >
        {hasCap ? (
          <div
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.4)' }}
          >
            <span className="text-xl">🧢</span>
            <div className="flex-1 min-w-0">
              <div className="font-black text-sm uppercase" style={{ color: '#E0B23A' }}>
                Gratis-Cap freigeschaltet!
              </div>
              <div className="text-xs mt-0.5" style={{ color: '#888' }}>Snapback-Cap liegt deiner Bestellung bei</div>
            </div>
            <div className="font-black text-green-400 text-sm flex-shrink-0">Gratis</div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold" style={{ color: '#888' }}>
                🧢 Noch <span style={{ color: '#E0B23A' }}>{amountToCap} €</span> bis zur Gratis-Cap
              </span>
              <span className="text-xs font-black" style={{ color: '#555' }}>420 €</span>
            </div>
            <div className="relative h-1.5 rounded-full" style={{ background: '#1e1e1e' }}>
              <div
                className="absolute left-0 top-0 h-full rounded-full"
                style={{
                  width: `${capProgress}%`,
                  background: 'linear-gradient(90deg, #8B6914 0%, #E0B23A 100%)',
                  transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1)',
                }}
              />
            </div>
          </>
        )}
      </div>

      {/* Shipping note */}
      <div
        className="mt-3 pt-3 border-t flex items-center gap-2 text-xs font-bold"
        style={{ borderColor: 'rgba(224,178,58,0.12)', color: '#4ade80' }}
      >
        <span>📦</span>
        <span>Versand immer gratis innerhalb der EU</span>
      </div>
    </div>
  )
}
