'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'

const MESSAGES = {
  de: {
    label: 'Rabattcode',
    placeholder: 'Gutschein-Code eingeben',
    apply: 'Anwenden',
    remove: 'Entfernen',
    invalid: 'Ungültiger oder abgelaufener Code.',
    minOrder: (min: number) => `Mindestbestellwert ${min.toFixed(2).replace('.', ',')} € erforderlich.`,
    fetchError: 'Fehler beim Prüfen des Codes. Bitte erneut versuchen.',
  },
  en: {
    label: 'Discount code',
    placeholder: 'Enter voucher code',
    apply: 'Apply',
    remove: 'Remove',
    invalid: 'Invalid or expired code.',
    minOrder: (min: number) => `Minimum order ${min.toFixed(2)} EUR required.`,
    fetchError: 'Error checking code. Please try again.',
  },
}

function getLang(pathname: string): keyof typeof MESSAGES {
  return pathname.startsWith('/en') ? 'en' : 'de'
}

interface Props {
  cartTotal: number
  appliedCode?: string | null
  appliedDiscount?: number | null
  appliedLabel?: string | null
  onApply: (code: string, discount: number, label: string) => void
  onRemove: () => void
}

export default function VoucherInput({
  cartTotal,
  appliedCode,
  appliedDiscount,
  appliedLabel,
  onApply,
  onRemove,
}: Props) {
  const lang = getLang(usePathname())
  const t = MESSAGES[lang]
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleApply(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = code.trim()
    if (!trimmed) return
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/voucher/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: trimmed, cartTotal }),
      })
      const data = await res.json()
      if (data.valid) {
        onApply(data.code, data.discount, data.label)
        setCode('')
      } else if (data.error === 'MIN_ORDER') {
        setError(t.minOrder(data.minOrder))
      } else {
        setError(t.invalid)
      }
    } catch {
      setError(t.fetchError)
    } finally {
      setLoading(false)
    }
  }

  // Applied state — show code + discount + remove button
  if (appliedCode) {
    return (
      <div
        className="rounded-lg px-4 py-3 flex items-center justify-between gap-3"
        style={{ background: 'rgba(224,178,58,0.07)', border: '1px solid rgba(224,178,58,0.3)' }}
      >
        <div className="min-w-0">
          <div className="font-black text-xs uppercase tracking-wider" style={{ color: '#E0B23A' }}>
            🎟 {appliedCode}
          </div>
          {appliedLabel && (
            <div className="text-xs mt-0.5" style={{ color: '#666' }}>{appliedLabel}</div>
          )}
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className="text-green-400 font-black text-sm">
            &minus;{appliedDiscount?.toFixed(2).replace('.', ',')} €
          </span>
          <button
            type="button"
            onClick={onRemove}
            className="text-xs font-bold transition-colors hover:text-red-400"
            style={{ color: '#555' }}
          >
            {t.remove}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <label
        className="block text-xs font-black uppercase tracking-widest mb-1.5"
        style={{ color: '#666' }}
      >
        {t.label}
      </label>
      <form onSubmit={handleApply} className="flex gap-2">
        <input
          type="text"
          value={code}
          onChange={e => { setCode(e.target.value.toUpperCase()); setError('') }}
          placeholder={t.placeholder}
          className="flex-1 px-3 py-2.5 rounded-lg text-sm outline-none font-mono tracking-wider"
          style={{
            background: '#1a1a1a',
            border: `1px solid ${error ? '#f87171' : '#2a2a2a'}`,
            color: '#fff',
          }}
        />
        <button
          type="submit"
          disabled={loading || !code.trim()}
          className="px-4 py-2.5 rounded-lg text-xs font-black uppercase flex-shrink-0 transition-opacity disabled:opacity-40"
          style={{
            background: 'rgba(224,178,58,0.12)',
            color: '#E0B23A',
            border: '1px solid rgba(224,178,58,0.3)',
          }}
        >
          {loading ? '...' : t.apply}
        </button>
      </form>
      {error && <p className="text-red-400 text-xs mt-1.5">{error}</p>}
    </div>
  )
}
