'use client'

import Link from 'next/link'
import { useCart, BONUS_CONFIG } from '@/lib/cart-context'
import MilestoneProgress from '@/components/MilestoneProgress'
import ProductThumb from '@/components/ProductThumb'

export default function CartPageEN() {
  const {
    items, subtotal, memberDiscount, discountedSubtotal,
    itemCount, removeItem, updateQty,
    freeSeeds, hasMystery, hasCap,
    isMember, toggleMember,
  } = useCart()

  const gesamt = discountedSubtotal
  const mwst = discountedSubtotal * 0.19 / 1.19

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center py-20" style={{ background: '#0a0a0a' }}>
        <div className="text-center px-4 max-w-md">
          <div className="text-5xl mb-6">🛒</div>
          <h1 className="font-black italic uppercase text-2xl mb-4" style={{ color: '#E0B23A' }}>Your Cart is Empty</h1>
          <p className="text-gray-400 text-sm mb-8">No strains selected yet. Discover our core range and limited drops.</p>
          <div className="p-4 rounded-xl mb-8" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
            <p className="text-xs font-bold" style={{ color: '#E0B23A' }}>🎁 Free seeds from €35 · 👑 Members: 2 Bonus Seeds + 10% off</p>
          </div>
          <Link href="/en/shop" className="btn-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Shop Now
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-5xl mx-auto px-4 py-16">
        <h1 className="font-black italic uppercase text-3xl mb-8" style={{ color: '#fff' }}>
          Your Cart <span className="text-base text-gray-500 font-normal normal-case">({itemCount} item{itemCount !== 1 ? 's' : ''})</span>
        </h1>

        <MilestoneProgress />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Member toggle */}
            <div className="p-5 rounded-2xl" style={{ background: '#111', border: `1px solid ${isMember ? '#E0B23A' : 'rgba(224,178,58,0.2)'}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-black text-sm uppercase" style={{ color: '#E0B23A' }}>
                    {isMember ? '👑 Member Mode Active' : '👑 Are you a Member?'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {isMember ? '2 Bonus Seeds + 10% discount activated' : 'Activate for 2 bonus seeds + 10% off'}
                  </p>
                </div>
                <button onClick={toggleMember}
                  className="px-4 py-2 rounded-lg text-xs font-black uppercase transition-all"
                  style={isMember ? { background: '#E0B23A', color: '#000' } : { background: 'transparent', border: '1px solid rgba(224,178,58,0.4)', color: '#E0B23A' }}>
                  {isMember ? '✓ Active' : 'Activate'}
                </button>
              </div>
            </div>

            {items.map(item => (
              <div key={item.slug} className="p-4 rounded-2xl flex gap-4" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 relative" style={{ background: '#1a1a1a' }}>
                  <ProductThumb slug={item.slug} name={item.name} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-black text-sm text-white truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">3-pack</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-2" style={{ background: '#1a1a1a', borderRadius: 8, padding: '2px 8px' }}>
                      <button onClick={() => updateQty(item.slug, item.qty - 1)} className="text-gray-400 hover:text-white w-5 h-5 flex items-center justify-center">−</button>
                      <span className="text-sm font-bold text-white">{item.qty}</span>
                      <button onClick={() => updateQty(item.slug, item.qty + 1)} className="text-gray-400 hover:text-white w-5 h-5 flex items-center justify-center">+</button>
                    </div>
                    <button onClick={() => removeItem(item.slug)} className="text-xs text-gray-600 hover:text-red-400 transition-colors">Remove</button>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-black text-sm text-white">€{(item.preis * item.qty).toFixed(2)}</p>
                  <p className="text-xs text-gray-600">€{item.preis}/pack</p>
                </div>
              </div>
            ))}

            {/* Free seeds */}
            {freeSeeds > 0 && (
              <div className="p-4 rounded-2xl" style={{ background: 'rgba(224,178,58,0.05)', border: '1px solid rgba(224,178,58,0.3)' }}>
                <div className="flex items-center justify-between">
                  <p className="font-black text-sm" style={{ color: '#E0B23A' }}>🎁 {freeSeeds} Free Mystery Seed{freeSeeds !== 1 ? 's' : ''} unlocked!</p>
                  <p className="text-sm font-black text-green-400">FREE</p>
                </div>
                {hasMystery && <p className="text-xs text-gray-500 mt-1">+ Free Merch + Free Shipping</p>}
              </div>
            )}

            {/* Free Snapback Cap at 420€ */}
            {hasCap && (
              <div className="p-4 rounded-2xl" style={{ background: 'rgba(224,178,58,0.07)', border: '1px solid rgba(224,178,58,0.4)' }}>
                <div className="flex items-center justify-between">
                  <p className="font-black text-sm" style={{ color: '#E0B23A' }}>🧢 Free Snapback Cap unlocked!</p>
                  <p className="text-sm font-black text-green-400">FREE</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">Straight Autos Snapback Cap included with your order</p>
              </div>
            )}

            {isMember && (
              <div className="p-4 rounded-2xl" style={{ background: 'rgba(224,178,58,0.05)', border: '1px solid rgba(224,178,58,0.2)' }}>
                <div className="flex items-center justify-between">
                  <p className="font-black text-sm" style={{ color: '#E0B23A' }}>👑 2 Bonus Seeds (Member)</p>
                  <p className="text-sm font-black text-green-400">FREE</p>
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="p-6 rounded-2xl sticky top-24" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
              <h3 className="font-black uppercase text-sm mb-5" style={{ color: '#E0B23A' }}>Order Summary</h3>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white font-bold">€{subtotal.toFixed(2)}</span>
                </div>
                {isMember && memberDiscount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Member discount (10%)</span>
                    <span className="text-green-400 font-bold">-€{memberDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-400">Shipping</span>
                  <span className={hasMystery ? 'text-green-400 font-bold' : 'text-white font-bold'}>
                    {hasMystery ? 'FREE' : 'varies'}
                  </span>
                </div>
                <div className="border-t pt-2 flex justify-between font-black text-base" style={{ borderColor: 'rgba(224,178,58,0.2)' }}>
                  <span className="text-white">Total</span>
                  <span className="text-white">€{gesamt.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-600">incl. {(mwst).toFixed(2)} EUR VAT</p>
              </div>
              <Link href="/en/checkout" className="btn-gold w-full py-4 rounded-xl font-black uppercase text-sm text-center block">
                Proceed to Checkout
              </Link>
              <Link href="/en/shop" className="text-center block mt-3 text-xs text-gray-500 hover:text-yellow-400 transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
