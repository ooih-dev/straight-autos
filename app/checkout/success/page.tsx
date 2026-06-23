'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface OrderData {
  orderRef: string
  customer: {
    name: string
    email: string
    strasse: string
    plz: string
    ort: string
    land: string
    telefon?: string
    notiz?: string
  }
  items: { slug: string; name: string; preis: number; qty: number }[]
  subtotal: number
  memberDiscount?: number
  discountedSubtotal?: number
  versandKosten: number
  gesamt: number
  isMember?: boolean
  freeSeeds?: number
  hasMystery?: boolean
}

export default function CheckoutSuccessPage() {
  const [order, setOrder] = useState<OrderData | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('sa_last_order')
      if (raw) {
        setOrder(JSON.parse(raw))
        localStorage.removeItem('sa_last_order')
      }
    } catch {}
  }, [])

  return (
    <div className="min-h-screen py-16 px-4" style={{ background: '#0a0a0a' }}>
      <div className="max-w-2xl mx-auto">

        {/* Hero */}
        <div className="text-center mb-10">
          <div className="text-6xl mb-5">✅</div>
          <h1 className="font-black italic uppercase text-white text-4xl tracking-wide mb-3">
            <span className="text-gold-gradient">Bestellung</span> aufgegeben
          </h1>
          <p className="text-gray-400 text-base">
            Danke für deine Bestellung{order ? `, ${order.customer.name.split(' ')[0]}` : ''}!
          </p>
          {order && (
            <div className="inline-block mt-4 px-5 py-2 rounded-lg font-black text-sm tracking-widest" style={{ background: 'rgba(224,178,58,0.12)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}>
              Bestellnummer: {order.orderRef}
            </div>
          )}
        </div>

        {/* Next steps */}
        <div className="rounded-2xl p-6 mb-6" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
          <h2 className="font-black uppercase text-white text-sm tracking-widest mb-4">Wie geht es weiter?</h2>
          <ol className="space-y-4">
            {[
              { icon: '📩', text: 'Nando meldet sich in Kürze per Telegram (@straightnando) oder E-Mail mit deinen Zahlungsdetails.' },
              { icon: '💳', text: 'Nach Zahlungseingang wird deine Bestellung sorgfältig verpackt und versendet.' },
              { icon: '📦', text: 'Du erhältst eine Versandbestätigung, sobald dein Paket unterwegs ist.' },
              { icon: '🌱', text: 'Bei Fragen zum Grow stehen dir Nando und die Community jederzeit zur Verfügung.' },
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="text-2xl flex-shrink-0 mt-0.5">{step.icon}</span>
                <p className="text-sm" style={{ color: '#aaa' }}>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Order summary */}
        {order && (
          <div className="rounded-2xl p-6 mb-6 space-y-5" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-sm tracking-widest border-b pb-4" style={{ borderColor: '#2a2a2a' }}>
              Deine Bestellung
            </h2>

            {/* Items */}
            <div className="space-y-3">
              {order.items.map(item => (
                <div key={item.slug} className="flex items-center justify-between gap-4 text-sm">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base">🌿</span>
                    <div className="min-w-0">
                      <div className="font-black text-white uppercase text-xs truncate">{item.name}</div>
                      <div className="text-xs" style={{ color: '#666' }}>x{item.qty}</div>
                    </div>
                  </div>
                  <div className="font-black text-sm flex-shrink-0" style={{ color: '#E0B23A' }}>
                    {(item.preis * item.qty).toFixed(2).replace('.', ',')} EUR
                  </div>
                </div>
              ))}
            </div>

            {/* Member bonus */}
            {order.isMember && (
              <div className="rounded-lg p-3 flex items-center justify-between" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)' }}>
                <div>
                  <div className="font-black text-xs uppercase" style={{ color: '#E0B23A' }}>
                    👑 Mitglieder-Bonus
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: '#bbb' }}>2 Gratis-Seeds + 10% Rabatt</div>
                </div>
                <span className="text-green-400 font-black text-sm">Inklusive</span>
              </div>
            )}

            {/* Free seeds bonus */}
            {(order.freeSeeds ?? 0) > 0 && (
              <div className="rounded-lg p-3 flex items-center justify-between" style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.2)' }}>
                <div>
                  <div className="font-black text-xs uppercase" style={{ color: '#E0B23A' }}>
                    🌱 {order.freeSeeds}× Gratis Mystery Seed{(order.freeSeeds ?? 0) > 1 ? 's' : ''}
                  </div>
                </div>
                <span className="text-green-400 font-black text-sm">Gratis</span>
              </div>
            )}
            {/* Mystery bonus */}
            {order.hasMystery && (
              <div className="rounded-lg p-3 flex items-center justify-between" style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.25)' }}>
                <div>
                  <div className="font-black text-xs uppercase" style={{ color: '#a78bfa' }}>
                    🎁 Mystery-Überraschung
                  </div>
                </div>
                <span className="text-green-400 font-black text-sm">Gratis</span>
              </div>
            )}

            {/* Totals */}
            <div className="border-t pt-4 space-y-2 text-sm" style={{ borderColor: '#2a2a2a' }}>
              <div className="flex justify-between">
                <span className="text-gray-400">Zwischensumme</span>
                <span className="text-white font-semibold">{order.subtotal.toFixed(2).replace('.', ',')} EUR</span>
              </div>
              {order.isMember && order.memberDiscount && order.memberDiscount > 0 && (
                <div className="flex justify-between">
                  <span style={{ color: '#E0B23A' }}>👑 10% Mitglieder-Rabatt</span>
                  <span className="text-green-400 font-semibold">-{order.memberDiscount.toFixed(2).replace('.', ',')} EUR</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-400">Versand</span>
                <span className="font-semibold" style={{ color: order.versandKosten === 0 ? '#4ade80' : '#fff' }}>
                  {order.versandKosten === 0 ? 'Gratis' : `${order.versandKosten.toFixed(2).replace('.', ',')} EUR`}
                </span>
              </div>
              <div className="h-px mt-1" style={{ background: 'rgba(224,178,58,0.25)' }} />
              <div className="flex justify-between items-baseline pt-1">
                <span className="font-black uppercase text-white tracking-wide">Gesamt</span>
                <span className="font-black text-xl" style={{ color: '#E0B23A' }}>{order.gesamt.toFixed(2).replace('.', ',')} EUR</span>
              </div>
            </div>

            {/* Delivery address */}
            <div className="border-t pt-4 text-xs" style={{ borderColor: '#2a2a2a', color: '#666' }}>
              <p className="font-black uppercase text-xs tracking-widest mb-2" style={{ color: '#E0B23A' }}>Lieferadresse</p>
              <p>{order.customer.name}</p>
              <p>{order.customer.strasse}</p>
              <p>{order.customer.plz} {order.customer.ort}</p>
              <p>{order.customer.land}</p>
            </div>
          </div>
        )}

        {/* Contact */}
        <div className="rounded-2xl p-6 mb-8 text-center" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
          <p className="text-sm mb-4" style={{ color: '#888' }}>Fragen zu deiner Bestellung?</p>
          <a
            href="https://t.me/straightnando"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-6 py-3 rounded-xl font-black uppercase text-sm tracking-widest inline-flex items-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.43 13.617l-2.96-.924c-.642-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.718.942z"/>
            </svg>
            @straightnando
          </a>
        </div>

        <div className="flex gap-4 justify-center">
          <Link
            href="/shop"
            className="btn-outline-gold px-6 py-3 rounded-xl font-black uppercase text-xs tracking-widest inline-block"
          >
            Weiter shoppen
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl font-black uppercase text-xs tracking-widest inline-block transition-colors"
            style={{ background: '#1a1a1a', color: '#888', border: '1px solid #2a2a2a' }}
          >
            Zur Startseite
          </Link>
        </div>

      </div>
    </div>
  )
}
