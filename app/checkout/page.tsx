'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useCart } from '@/lib/cart-context'
import ProductThumb from '@/components/ProductThumb'
import VoucherInput from '@/components/VoucherInput'

interface FormData {
  name: string
  email: string
  strasse: string
  plz: string
  ort: string
  land: string
  telefon: string
  notiz: string
}

const INITIAL: FormData = {
  name: '',
  email: '',
  strasse: '',
  plz: '',
  ort: '',
  land: 'Deutschland',
  telefon: '',
  notiz: '',
}

function Field({
  label,
  id,
  type = 'text',
  value,
  onChange,
  required,
  error,
  placeholder,
}: {
  label: string
  id: keyof FormData
  type?: string
  value: string
  onChange: (v: string) => void
  required?: boolean
  error?: string
  placeholder?: string
}) {
  return (
    <div>
      <label className="block text-xs font-black uppercase tracking-widest mb-1.5" style={{ color: '#E0B23A' }}>
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg text-white text-sm font-semibold outline-none transition-all focus:ring-1"
        style={{
          background: '#1a1a1a',
          border: `1px solid ${error ? '#f87171' : '#333'}`,
          color: '#fff',
        }}
        onFocus={e => { e.currentTarget.style.borderColor = '#E0B23A' }}
        onBlur={e => { e.currentTarget.style.borderColor = error ? '#f87171' : '#333' }}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )
}

function TextAreaField({
  label,
  id,
  value,
  onChange,
  placeholder,
}: {
  label: string
  id: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
}) {
  return (
    <div>
      <label className="block text-xs font-black uppercase tracking-widest mb-1.5" style={{ color: '#E0B23A' }}>
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="w-full px-4 py-3 rounded-lg text-sm font-semibold outline-none transition-all resize-none"
        style={{
          background: '#1a1a1a',
          border: '1px solid #333',
          color: '#fff',
        }}
        onFocus={e => { e.currentTarget.style.borderColor = '#E0B23A' }}
        onBlur={e => { e.currentTarget.style.borderColor = '#333' }}
      />
    </div>
  )
}

export default function CheckoutPage() {
  const router = useRouter()
  const {
    items, subtotal, memberDiscount, discountedSubtotal,
    voucherDiscount, finalTotal, appliedVoucher,
    itemCount, freeSeeds, hasMystery, isMember, clearCart,
    setVoucher, removeVoucher,
  } = useCart()
  const [form, setForm] = useState<FormData>(INITIAL)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [submitting, setSubmitting] = useState(false)

  const versandKosten = 0  // Versand immer gratis innerhalb EU
  const gesamt = finalTotal
  const mwst = finalTotal * 0.19 / 1.19

  function set(field: keyof FormData) {
    return (v: string) => {
      setForm(prev => ({ ...prev, [field]: v }))
      if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  function validate(): boolean {
    const e: Partial<FormData> = {}
    if (!form.name.trim()) e.name = 'Name ist erforderlich'
    if (!form.email.trim()) {
      e.email = 'E-Mail ist erforderlich'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Bitte eine gültige E-Mail-Adresse eingeben'
    }
    if (!form.strasse.trim()) e.strasse = 'Straße ist erforderlich'
    if (!form.plz.trim()) e.plz = 'PLZ ist erforderlich'
    if (!form.ort.trim()) e.ort = 'Ort ist erforderlich'
    if (!form.land.trim()) e.land = 'Land ist erforderlich'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(evt: FormEvent) {
    evt.preventDefault()
    if (items.length === 0) return
    if (!validate()) return

    setSubmitting(true)
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: form,
          items,
          subtotal,
          memberDiscount,
          discountedSubtotal,
          voucherCode: appliedVoucher?.code ?? null,
          voucherDiscount,
          versandKosten,
          gesamt,
          freeSeeds,
          hasMystery,
          isMember,
        }),
      })
      const data = await res.json()
      const orderRef = data.orderRef ?? 'SA-DEMO'

      localStorage.setItem(
        'sa_last_order',
        JSON.stringify({
          orderRef,
          customer: form,
          items,
          subtotal,
          memberDiscount,
          discountedSubtotal,
          voucherCode: appliedVoucher?.code ?? null,
          voucherDiscount,
          versandKosten,
          gesamt,
          freeSeeds,
          hasMystery,
          isMember,
        })
      )

      clearCart()
      router.push('/checkout/success')
    } catch {
      setSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen py-20 px-4 flex flex-col items-center justify-center" style={{ background: '#0a0a0a' }}>
        <div className="text-5xl mb-4">🛒</div>
        <h1 className="font-black uppercase text-white text-2xl mb-2 tracking-wider">Dein Warenkorb ist leer</h1>
        <p className="text-gray-500 text-sm mb-8">Lege zuerst Produkte in deinen Warenkorb</p>
        <Link href="/shop" className="btn-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block">
          Zum Shop
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-16 px-4" style={{ background: '#0a0a0a' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <Link href="/cart" className="text-xs uppercase tracking-widest font-bold hover:opacity-80 transition-opacity mb-4 inline-flex items-center gap-2" style={{ color: '#E0B23A' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Zurück zum Warenkorb
          </Link>
          <h1 className="font-black italic uppercase text-white text-3xl tracking-wide">
            Zur <span className="text-gold-gradient">Kasse</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {itemCount} {itemCount === 1 ? 'Artikel' : 'Artikel'} im Warenkorb
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            {/* Left: Form */}
            <div className="lg:col-span-3 space-y-8">

              {/* Contact */}
              <div className="rounded-2xl p-6 space-y-5" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
                <h2 className="font-black uppercase text-white text-base tracking-widest border-b pb-4" style={{ borderColor: 'rgba(224,178,58,0.2)' }}>
                  Kontaktdaten
                </h2>
                <Field label="Name" id="name" value={form.name} onChange={set('name')} required error={errors.name} placeholder="Vor- und Nachname" />
                <Field label="E-Mail" id="email" type="email" value={form.email} onChange={set('email')} required error={errors.email} placeholder="deine@email.de" />
                <Field label="Telefon / Telegram (optional)" id="telefon" value={form.telefon} onChange={set('telefon')} placeholder="+49 ... oder @TelegramHandle" />
              </div>

              {/* Delivery */}
              <div className="rounded-2xl p-6 space-y-5" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
                <h2 className="font-black uppercase text-white text-base tracking-widest border-b pb-4" style={{ borderColor: 'rgba(224,178,58,0.2)' }}>
                  Lieferadresse
                </h2>
                <Field label="Straße und Hausnummer" id="strasse" value={form.strasse} onChange={set('strasse')} required error={errors.strasse} placeholder="Musterstraße 12" />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="PLZ" id="plz" value={form.plz} onChange={set('plz')} required error={errors.plz} placeholder="12345" />
                  <Field label="Ort" id="ort" value={form.ort} onChange={set('ort')} required error={errors.ort} placeholder="Berlin" />
                </div>
                <Field label="Land" id="land" value={form.land} onChange={set('land')} required error={errors.land} />
              </div>

              {/* Note */}
              <div className="rounded-2xl p-6 space-y-5" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
                <h2 className="font-black uppercase text-white text-base tracking-widest border-b pb-4" style={{ borderColor: 'rgba(224,178,58,0.2)' }}>
                  Anmerkungen (optional)
                </h2>
                <TextAreaField label="Notiz zur Bestellung" id="notiz" value={form.notiz} onChange={set('notiz')} placeholder="z.B. bevorzugte Versandzeit, Abholhinweise..." />
              </div>

              {/* Info box */}
              <div className="rounded-xl p-4 text-sm" style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.2)', color: '#b89a38' }}>
                <p className="font-bold mb-1">Wie läuft die Bestellung ab?</p>
                <p className="text-xs leading-relaxed" style={{ color: '#888' }}>
                  Da wir aktuell kein Online-Zahlungssystem nutzen, sendet Nando dir nach Bestelleingang direkt eine Nachricht (Telegram oder E-Mail) mit allen Zahlungsdetails. Deine Bestellung wird nach Zahlungsbestätigung versendet.
                </p>
              </div>
            </div>

            {/* Right: Order summary sticky */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl p-6 sticky" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.25)', top: '168px' }}>
                <h2 className="font-black uppercase text-white text-base tracking-widest mb-5">Bestellübersicht</h2>

                {/* Items */}
                <div className="space-y-3 mb-5">
                  {items.map(item => (
                    <div key={item.slug} className="flex items-center gap-3 text-sm">
                      <div
                        className="relative w-12 h-12 rounded-lg flex-shrink-0 overflow-hidden"
                        style={{ background: '#1a1a0a', border: '1px solid rgba(224,178,58,0.15)' }}
                      >
                        <ProductThumb slug={item.slug} name={item.name} sizes="48px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-black text-white uppercase truncate text-xs">{item.name}</div>
                        <div className="text-xs" style={{ color: '#666' }}>Menge: {item.qty}</div>
                      </div>
                      <div className="font-black flex-shrink-0 text-sm" style={{ color: '#E0B23A' }}>
                        {(item.preis * item.qty).toFixed(2).replace('.', ',')} EUR
                      </div>
                    </div>
                  ))}
                </div>

                {/* Member bonus */}
                {isMember && (
                  <div className="rounded-lg p-3 mb-3 flex items-center justify-between" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.3)' }}>
                    <div>
                      <div className="font-black text-xs uppercase" style={{ color: '#E0B23A' }}>
                        👑 Mitglieder-Bonus
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: '#bbb' }}>2 Gratis-Seeds + 10% Rabatt</div>
                    </div>
                    <span className="text-green-400 font-black text-sm">Aktiv</span>
                  </div>
                )}

                {/* Free seeds bonus */}
                {freeSeeds > 0 && (
                  <div className="rounded-lg p-3 mb-2 flex items-center justify-between" style={{ background: 'rgba(224,178,58,0.07)', border: '1px solid rgba(224,178,58,0.2)' }}>
                    <div>
                      <div className="font-black text-xs uppercase" style={{ color: '#E0B23A' }}>
                        🌱 {freeSeeds}× Mystery Seed{freeSeeds > 1 ? 's' : ''}
                      </div>
                    </div>
                    <span className="text-green-400 font-black text-sm">Gratis</span>
                  </div>
                )}
                {/* Mystery bonus */}
                {hasMystery && (
                  <div className="rounded-lg p-3 mb-4 flex items-center justify-between" style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.25)' }}>
                    <div>
                      <div className="font-black text-xs uppercase" style={{ color: '#a78bfa' }}>
                        🎁 Mystery-Überraschung
                      </div>
                    </div>
                    <span className="text-green-400 font-black text-sm">Gratis</span>
                  </div>
                )}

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

                <div className="border-t pt-4 mt-2 space-y-2.5 mb-5" style={{ borderColor: '#2a2a2a' }}>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Zwischensumme</span>
                    <span className="text-white font-semibold">{subtotal.toFixed(2).replace('.', ',')} EUR</span>
                  </div>
                  {isMember && memberDiscount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span style={{ color: '#E0B23A' }}>👑 10% Mitglieder-Rabatt</span>
                      <span className="text-green-400 font-semibold">-{memberDiscount.toFixed(2).replace('.', ',')} EUR</span>
                    </div>
                  )}
                  {voucherDiscount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span style={{ color: '#4ade80' }}>🎟 Rabatt {appliedVoucher?.code}</span>
                      <span className="text-green-400 font-semibold">-{voucherDiscount.toFixed(2).replace('.', ',')} EUR</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Versand</span>
                    <span className="font-semibold text-green-400">Gratis (EU) ✓</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">MwSt. (19% inkl.)</span>
                    <span className="text-white font-semibold">{mwst.toFixed(2).replace('.', ',')} EUR</span>
                  </div>
                  <div className="h-px" style={{ background: 'rgba(224,178,58,0.3)' }} />
                  <div className="flex justify-between items-baseline">
                    <span className="font-black uppercase text-white text-sm tracking-wide">Gesamt</span>
                    <span className="font-black text-2xl" style={{ color: '#E0B23A' }}>{gesamt.toFixed(2).replace('.', ',')} EUR</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold w-full py-4 rounded-xl font-black uppercase text-sm tracking-widest mb-3 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                >
                  {submitting ? 'Bestellung wird aufgegeben...' : 'Bestellung aufgeben'}
                </button>

                <p className="text-center text-xs" style={{ color: '#555' }}>
                  Keine Zahlung jetzt. Nando meldet sich direkt.
                </p>

                <div className="mt-4 p-3 rounded-lg text-center text-xs" style={{ background: '#0a0a0a', border: '1px solid #1a1a1a', color: '#555' }}>
                  🔒 Deine Daten sind sicher
                </div>
              </div>
            </div>

          </div>
        </form>
      </div>
    </div>
  )
}
