'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface OrderData {
  orderRef?: string
  items?: { slug: string; name: string; qty: number; preis: number }[]
  freeSeeds?: number
  hasMystery?: boolean
  isMember?: boolean
  memberDiscount?: number
}

export default function CheckoutSuccessEN() {
  const [order, setOrder] = useState<OrderData | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('sa_last_order')
      if (stored) {
        setOrder(JSON.parse(stored))
        localStorage.removeItem('sa_last_order')
      }
    }
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center py-20" style={{ background: '#0a0a0a' }}>
      <div className="max-w-2xl mx-auto px-4 text-center">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="font-black italic uppercase text-3xl mb-4" style={{ color: '#E0B23A' }}>
          Order Submitted!
        </h1>
        {order?.orderRef && (
          <p className="text-sm text-gray-400 mb-2">Order reference: <strong className="text-white">{order.orderRef}</strong></p>
        )}
        <p className="text-sm text-gray-400 mb-8 leading-relaxed">
          Thank you for your order! Nando will review it shortly and contact you via Discord or Telegram with payment details and confirmation.
        </p>

        {order && (
          <div className="p-6 rounded-2xl mb-8 text-left" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
            <h3 className="font-black uppercase text-sm mb-4" style={{ color: '#E0B23A' }}>Your Order</h3>
            {order.items?.map(item => (
              <div key={item.slug} className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">{item.name} ×{item.qty}</span>
                <span className="text-white">€{(item.preis * item.qty).toFixed(2)}</span>
              </div>
            ))}
            {(order.freeSeeds ?? 0) > 0 && (
              <div className="flex justify-between text-sm">
                <span style={{ color: '#E0B23A' }}>🎁 {order.freeSeeds} Free Mystery Seed{(order.freeSeeds ?? 0) !== 1 ? 's' : ''}</span>
                <span className="text-green-400">FREE</span>
              </div>
            )}
            {order.hasMystery && (
              <div className="flex justify-between text-sm">
                <span style={{ color: '#E0B23A' }}>+ Free Merch + Free Shipping</span>
                <span className="text-green-400">FREE</span>
              </div>
            )}
            {order.isMember && (order.memberDiscount ?? 0) > 0 && (
              <div className="flex justify-between text-sm">
                <span style={{ color: '#E0B23A' }}>👑 Member discount</span>
                <span className="text-green-400">-€{(order.memberDiscount ?? 0).toFixed(2)}</span>
              </div>
            )}
          </div>
        )}

        <div className="space-y-3 mb-8 text-left">
          <h3 className="font-black uppercase text-sm text-center mb-4" style={{ color: '#E0B23A' }}>Next Steps</h3>
          {[
            { n: '01', t: 'Nando reviews your order', d: 'Usually within a few hours during business hours.' },
            { n: '02', t: 'Payment confirmation', d: 'Nando will contact you via Discord or Telegram with payment details.' },
            { n: '03', t: 'Payment', d: 'Bank transfer (SEPA) or crypto — secure and hassle-free.' },
            { n: '04', t: 'Dispatch', d: 'Your order ships discreetly after payment confirmation.' },
          ].map(step => (
            <div key={step.n} className="flex gap-4 p-4 rounded-xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
              <span className="font-black text-xl flex-shrink-0" style={{ color: '#E0B23A' }}>{step.n}</span>
              <div>
                <p className="font-black text-sm text-white">{step.t}</p>
                <p className="text-xs text-gray-500">{step.d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
            className="btn-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Join Discord
          </a>
          <Link href="/en/shop" className="btn-outline-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Back to Shop
          </Link>
        </div>
      </div>
    </div>
  )
}
