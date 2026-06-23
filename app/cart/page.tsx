'use client'

import Link from 'next/link'
import { useCart, BONUS_CONFIG } from '@/lib/cart-context'
import MilestoneProgress from '@/components/MilestoneProgress'
import ProductThumb from '@/components/ProductThumb'
import VoucherInput from '@/components/VoucherInput'

export default function CartPage() {
  const {
    items, subtotal, memberDiscount, discountedSubtotal,
    voucherDiscount, finalTotal, appliedVoucher,
    itemCount, removeItem, updateQty,
    freeSeeds, hasMystery, hasCap,
    isMember, toggleMember,
    setVoucher, removeVoucher,
  } = useCart()

  // Versand is always free within EU
  const gesamt = finalTotal
  const mwst = finalTotal * 0.19 / 1.19

  if (items.length === 0) {
    return (
      <div className="min-h-screen py-16 px-4 flex flex-col items-center justify-center" style={{ background: '#0a0a0a' }}>
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="font-black uppercase text-white text-2xl mb-2 tracking-wider">Dein Warenkorb ist leer</h1>
        <p className="text-gray-500 text-sm mb-8">Entdecke unsere Premium Autoflower Sorten</p>

        <div className="w-full max-w-md mb-8 p-5 rounded-xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
          <p className="text-xs font-black uppercase tracking-widest mb-4 text-center" style={{ color: '#E0B23A' }}>
            🎁 Bonus-System
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-lg">🌱</span>
              <span className="text-gray-300">Je {BONUS_CONFIG.SEED_PER_EUROS} € = 1 Gratis-Seed (kumulativ)</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-lg">🎁</span>
              <span className="text-gray-300">Ab {BONUS_CONFIG.MYSTERY_THRESHOLD} € = Mystery-Überraschung</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-lg text-green-400">📦</span>
              <span className="text-gray-300">Versand immer gratis innerhalb EU</span>
            </div>
          </div>
        </div>

        <Link href="/shop" className="btn-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block">
          Jetzt shoppen
        </Link>
      </div>
    )
  }

  const hasAnyBonus = freeSeeds > 0 || hasMystery || hasCap || isMember

  return (
    <div className="min-h-screen py-16 px-4" style={{ background: '#0a0a0a' }}>
      <div className="max-w-5xl mx-auto">
        <h1 className="font-black italic uppercase text-white text-3xl mb-8">
          Dein <span className="text-gold-gradient">Warenkorb</span>
          <span className="ml-3 text-base font-black" style={{ color: '#E0B23A' }}>
            ({itemCount} {itemCount === 1 ? 'Artikel' : 'Artikel'})
          </span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left: bonus bar + items */}
          <div className="lg:col-span-2 space-y-3">

            {/* BONUS PROGRESS BAR — prominent */}
            <MilestoneProgress />

            {/* Member toggle */}
            <div
              className="rounded-xl p-4"
              style={{
                background: isMember ? 'rgba(224,178,58,0.07)' : '#111',
                border: `1px solid ${isMember ? 'rgba(224,178,58,0.45)' : '#2a2a2a'}`,
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: isMember ? 'rgba(224,178,58,0.15)' : '#1a1a1a', border: '1px solid rgba(224,178,58,0.3)' }}
                  >
                    👑
                  </div>
                  <div className="min-w-0">
                    <div className="font-black uppercase text-sm tracking-wider" style={{ color: isMember ? '#E0B23A' : '#fff' }}>
                      {isMember ? 'Mitglieder-Bonus aktiv' : 'Bist du Mitglied?'}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: '#888' }}>
                      {isMember ? '2 Gratis-Seeds + 10% Rabatt aktiv' : '+2 Seeds & 10% Rabatt für Mitglieder'}
                    </div>
                  </div>
                </div>
                <button
                  onClick={toggleMember}
                  className="px-4 py-2 rounded-lg font-black uppercase text-xs tracking-wider transition-all flex-shrink-0"
                  style={isMember
                    ? { background: 'rgba(224,178,58,0.15)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.4)' }
                    : { background: '#1a1a1a', color: '#888', border: '1px solid #333' }
                  }
                >
                  {isMember ? '✓ Aktiv' : 'Aktivieren'}
                </button>
              </div>
            </div>

            {/* Cart items */}
            <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #222' }}>
              {items.map((item, i) => (
                <div
                  key={item.slug}
                  className="flex items-center gap-4 p-4"
                  style={{
                    background: '#111',
                    borderBottom: i < items.length - 1 ? '1px solid #1e1e1e' : 'none',
                  }}
                >
                  {/* Product thumbnail */}
                  <div
                    className="relative w-16 h-16 rounded-xl flex-shrink-0 overflow-hidden"
                    style={{ background: '#1a1a0a', border: '1px solid rgba(224,178,58,0.15)' }}
                  >
                    <ProductThumb slug={item.slug} name={item.name} />
                  </div>

                  {/* Name + unit price */}
                  <div className="flex-1 min-w-0">
                    <div className="font-black text-white text-sm uppercase truncate">{item.name}</div>
                    <div className="text-xs mt-0.5" style={{ color: '#666' }}>
                      {item.preis.toFixed(2).replace('.', ',')} € / Stück
                    </div>
                  </div>

                  {/* Quantity stepper */}
                  <div
                    className="flex items-center rounded-lg flex-shrink-0"
                    style={{ background: '#1a1a1a', border: '1px solid #333' }}
                  >
                    <button
                      className="w-9 h-9 flex items-center justify-center font-black text-gray-400 hover:text-white transition-colors"
                      onClick={() => updateQty(item.slug, item.qty - 1)}
                      aria-label="Menge verringern"
                    >
                      −
                    </button>
                    <span className="text-white font-black text-sm w-6 text-center select-none">{item.qty}</span>
                    <button
                      className="w-9 h-9 flex items-center justify-center font-black text-gray-400 hover:text-white transition-colors"
                      onClick={() => updateQty(item.slug, item.qty + 1)}
                      aria-label="Menge erhöhen"
                    >
                      +
                    </button>
                  </div>

                  {/* Line subtotal */}
                  <div
                    className="font-black text-sm flex-shrink-0 text-right"
                    style={{ color: '#E0B23A', minWidth: '56px' }}
                  >
                    {(item.preis * item.qty).toFixed(2).replace('.', ',')} €
                  </div>

                  {/* Remove */}
                  <button
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
                    style={{ color: '#555' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#f87171' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#555' }}
                    onClick={() => removeItem(item.slug)}
                    aria-label={`${item.name} entfernen`}
                  >
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M18 6 6 18M6 6l12 12"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {/* Earned bonus rows */}
            {hasAnyBonus && (
              <div className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(224,178,58,0.18)' }}>
                {freeSeeds > 0 && (
                  <div
                    className="flex items-center gap-3 px-4 py-3.5"
                    style={{ background: 'rgba(224,178,58,0.05)' }}
                  >
                    <span className="text-xl flex-shrink-0">🌱</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-black text-sm uppercase" style={{ color: '#E0B23A' }}>
                        {freeSeeds}× Gratis Mystery Seed{freeSeeds > 1 ? 's' : ''} freigeschaltet
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: '#666' }}>Wird automatisch beigelegt</div>
                    </div>
                    <div className="font-black text-green-400 text-sm flex-shrink-0">Gratis</div>
                  </div>
                )}
                {hasMystery && (
                  <div
                    className="flex items-center gap-3 px-4 py-3.5"
                    style={{
                      background: 'rgba(124,58,237,0.06)',
                      borderTop: freeSeeds > 0 ? '1px solid rgba(124,58,237,0.12)' : 'none',
                    }}
                  >
                    <span className="text-xl flex-shrink-0">🎁</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-black text-sm uppercase" style={{ color: '#a78bfa' }}>
                        Mystery-Überraschung freigeschaltet
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: '#666' }}>
                        Ab {BONUS_CONFIG.MYSTERY_THRESHOLD} € inklusive
                      </div>
                    </div>
                    <div className="font-black text-green-400 text-sm flex-shrink-0">Gratis</div>
                  </div>
                )}
                {hasCap && (
                  <div
                    className="flex items-center gap-3 px-4 py-3.5"
                    style={{
                      background: 'rgba(224,178,58,0.07)',
                      borderTop: (freeSeeds > 0 || hasMystery) ? '1px solid rgba(224,178,58,0.15)' : 'none',
                    }}
                  >
                    <span className="text-xl flex-shrink-0">🧢</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-black text-sm uppercase" style={{ color: '#E0B23A' }}>
                        Gratis Snapback-Cap freigeschaltet
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: '#666' }}>
                        Ab {BONUS_CONFIG.CAP_THRESHOLD} € inklusive
                      </div>
                    </div>
                    <div className="font-black text-green-400 text-sm flex-shrink-0">Gratis</div>
                  </div>
                )}
                {isMember && (
                  <div
                    className="flex items-center gap-3 px-4 py-3.5"
                    style={{
                      background: 'rgba(224,178,58,0.05)',
                      borderTop: (freeSeeds > 0 || hasMystery) ? '1px solid rgba(224,178,58,0.1)' : 'none',
                    }}
                  >
                    <span className="text-xl flex-shrink-0">👑</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-black text-sm uppercase" style={{ color: '#E0B23A' }}>
                        Mitglieder-Bonus: 2 Gratis-Seeds
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: '#666' }}>Exklusiv für Mitglieder</div>
                    </div>
                    <div className="font-black text-green-400 text-sm flex-shrink-0">Gratis</div>
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Right: order summary sticky */}
          <div>
            <div
              className="rounded-2xl p-6 sticky"
              style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)', top: '168px' }}
            >
              <h2 className="font-black uppercase text-white text-base mb-5 tracking-wider">Bestellübersicht</h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Zwischensumme</span>
                  <span className="text-white font-semibold">{subtotal.toFixed(2).replace('.', ',')} €</span>
                </div>

                {isMember && memberDiscount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#E0B23A' }}>👑 10% Mitglieder-Rabatt</span>
                    <span className="text-green-400 font-semibold">−{memberDiscount.toFixed(2).replace('.', ',')} €</span>
                  </div>
                )}

                {isMember && (
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#E0B23A' }}>👑 2× Bonus-Seeds</span>
                    <span className="text-green-400 font-semibold">Gratis</span>
                  </div>
                )}

                {freeSeeds > 0 && (
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#E0B23A' }}>🌱 {freeSeeds}× Mystery Seed{freeSeeds > 1 ? 's' : ''}</span>
                    <span className="text-green-400 font-semibold">Gratis</span>
                  </div>
                )}

                {hasMystery && (
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#a78bfa' }}>🎁 Mystery-Überraschung</span>
                    <span className="text-green-400 font-semibold">Gratis</span>
                  </div>
                )}

                {hasCap && (
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#E0B23A' }}>🧢 Snapback-Cap</span>
                    <span className="text-green-400 font-semibold">Gratis</span>
                  </div>
                )}

                {voucherDiscount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#4ade80' }}>🎟 Rabatt {appliedVoucher?.code}</span>
                    <span className="text-green-400 font-semibold">−{voucherDiscount.toFixed(2).replace('.', ',')} €</span>
                  </div>
                )}

                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Versand</span>
                  <span className="font-semibold text-green-400">Gratis (EU) ✓</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">MwSt. (19%)</span>
                  <span className="text-white font-semibold">{mwst.toFixed(2).replace('.', ',')} €</span>
                </div>

                <div className="divider-gold" />

                <div className="flex justify-between items-baseline">
                  <span className="font-black text-white uppercase text-sm tracking-wide">Gesamt</span>
                  <span className="font-black text-xl" style={{ color: '#E0B23A' }}>
                    {gesamt.toFixed(2).replace('.', ',')} €
                  </span>
                </div>
              </div>

              {/* Voucher input */}
              <div className="mb-4">
                <VoucherInput
                  cartTotal={discountedSubtotal}
                  appliedCode={appliedVoucher?.code}
                  appliedDiscount={appliedVoucher?.discount}
                  appliedLabel={appliedVoucher?.label}
                  onApply={setVoucher}
                  onRemove={removeVoucher}
                />
              </div>

              <Link
                href="/checkout"
                className="btn-gold w-full py-4 rounded-lg font-black uppercase text-sm mb-3 block text-center"
              >
                Zur Kasse
              </Link>

              <div className="flex gap-2 justify-center opacity-60 flex-wrap">
                {['Überweisung', 'SEPA', 'Krypto'].map(pm => (
                  <span key={pm} className="text-xs text-gray-500 border border-gray-700 px-2 py-0.5 rounded">{pm}</span>
                ))}
              </div>

              <div className="mt-4 p-3 rounded-lg text-xs text-center text-gray-600" style={{ background: '#0a0a0a', border: '1px solid #1a1a1a' }}>
                🔒 Sichere und verschlüsselte Übertragung
              </div>
            </div>
          </div>

        </div>

        <div className="mt-8 text-center">
          <Link href="/shop" className="text-sm font-bold hover:text-yellow-400 transition-colors" style={{ color: '#E0B23A' }}>
            ← Weiter einkaufen
          </Link>
        </div>
      </div>
    </div>
  )
}
