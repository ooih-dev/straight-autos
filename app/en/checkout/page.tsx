'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/cart-context'
import ProductThumb from '@/components/ProductThumb'

export default function CheckoutPageEN() {
  const router = useRouter()
  const { items, subtotal, memberDiscount, discountedSubtotal, freeSeeds, hasMystery, isMember, clearCart } = useCart()
  const [form, setForm] = useState({ name: '', email: '', street: '', zip: '', city: '', country: 'Germany', phone: '', telegram: '', note: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (items.length === 0) router.push('/en/shop')
  }, [items, router])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.street || !form.zip || !form.city) {
      setError('Please fill in all required fields.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, items, subtotal, memberDiscount, discountedSubtotal, freeSeeds, hasMystery, isMember }),
      })
      const data = await res.json()
      if (data.success) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('sa_last_order', JSON.stringify({ ...data, items, freeSeeds, hasMystery, isMember, memberDiscount }))
        }
        clearCart()
        router.push('/en/checkout/success')
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch {
      setError('Connection error. Please try again.')
    }
    setLoading(false)
  }

  const gesamt = discountedSubtotal
  const mwst = discountedSubtotal * 0.19 / 1.19

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="mb-8">
          <Link href="/en/cart" className="text-xs font-bold uppercase tracking-wider hover:text-yellow-400 transition-colors" style={{ color: '#555' }}>
            ← Back to Cart
          </Link>
        </div>
        <h1 className="font-black italic uppercase text-3xl mb-8 text-white">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4">
            <div className="p-6 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
              <h2 className="font-black uppercase text-sm mb-5" style={{ color: '#E0B23A' }}>Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'name', label: 'Full Name *', type: 'text', full: true },
                  { key: 'email', label: 'Email Address *', type: 'email', full: true },
                  { key: 'street', label: 'Street & Number *', type: 'text', full: true },
                  { key: 'zip', label: 'Postcode *', type: 'text', full: false },
                  { key: 'city', label: 'City *', type: 'text', full: false },
                  { key: 'country', label: 'Country *', type: 'text', full: false },
                  { key: 'phone', label: 'Phone (optional)', type: 'tel', full: false },
                  { key: 'telegram', label: 'Telegram (optional)', type: 'text', full: false },
                ].map((f) => (
                  <div key={f.key} className={f.full ? 'sm:col-span-2' : ''}>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: '#888' }}>{f.label}</label>
                    <input type={f.type} value={form[f.key as keyof typeof form]}
                      onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                      style={{ background: '#0d0d0d', border: '1px solid #2a2a2a' }} />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: '#888' }}>Note (optional)</label>
                  <textarea value={form.note} onChange={e => setForm(prev => ({ ...prev, note: e.target.value }))}
                    rows={3} className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none resize-none"
                    style={{ background: '#0d0d0d', border: '1px solid #2a2a2a' }} />
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
              <h2 className="font-black uppercase text-sm mb-4" style={{ color: '#E0B23A' }}>Payment</h2>
              <p className="text-sm text-gray-400 mb-4">
                After order submission, Nando will contact you via Discord or Telegram to confirm payment details. We accept bank transfer (SEPA), and crypto.
              </p>
              <div className="flex gap-3">
                {['Bank Transfer', 'SEPA', 'Crypto'].map(m => (
                  <span key={m} className="px-3 py-1 rounded text-xs font-bold" style={{ background: '#1a1a1a', color: '#888' }}>{m}</span>
                ))}
              </div>
            </div>

            {error && (
              <div className="p-4 rounded-xl text-sm" style={{ background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.3)', color: '#ff6666' }}>
                {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-4 rounded-xl font-black uppercase text-sm btn-gold transition-opacity"
              style={{ opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Submitting...' : 'Submit Order'}
            </button>
          </form>

          {/* Summary */}
          <div>
            <div className="p-6 rounded-2xl sticky top-24" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
              <h3 className="font-black uppercase text-sm mb-5" style={{ color: '#E0B23A' }}>Order Summary</h3>
              <div className="space-y-3 mb-4">
                {items.map(item => (
                  <div key={item.slug} className="flex items-center gap-3 text-xs">
                    <div
                      className="relative w-10 h-10 rounded-lg flex-shrink-0 overflow-hidden"
                      style={{ background: '#1a1a0a', border: '1px solid rgba(224,178,58,0.15)' }}
                    >
                      <ProductThumb slug={item.slug} name={item.name} sizes="40px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-black text-white uppercase truncate">{item.name}</div>
                      <div style={{ color: '#666' }}>×{item.qty}</div>
                    </div>
                    <span className="text-white font-bold flex-shrink-0">€{(item.preis * item.qty).toFixed(2)}</span>
                  </div>
                ))}
                {freeSeeds > 0 && (
                  <div className="flex justify-between text-xs">
                    <span style={{ color: '#E0B23A' }}>🎁 {freeSeeds} Free Seed{freeSeeds !== 1 ? 's' : ''}</span>
                    <span className="text-green-400">FREE</span>
                  </div>
                )}
                {hasMystery && <div className="flex justify-between text-xs"><span style={{ color: '#E0B23A' }}>+ Merch + Shipping</span><span className="text-green-400">FREE</span></div>}
                {isMember && memberDiscount > 0 && (
                  <div className="flex justify-between text-xs">
                    <span style={{ color: '#E0B23A' }}>Member discount</span>
                    <span className="text-green-400">-€{memberDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t pt-2 flex justify-between font-black text-base" style={{ borderColor: 'rgba(224,178,58,0.2)' }}>
                  <span className="text-white">Total</span>
                  <span className="text-white">€{gesamt.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-600">incl. €{mwst.toFixed(2)} VAT</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
