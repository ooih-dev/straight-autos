'use client'

import { useState } from 'react'

export default function MembershipForm({ tier }: { tier: 'monthly' | 'yearly' }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [telegram, setTelegram] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Immediately show confirmation — no hanging on mailto/email client
    setSubmitted(true)
    // Secondary capture via mailto (best-effort, silent if no client configured)
    try {
      const subject = encodeURIComponent('Straight Members Anmeldung')
      const body = encodeURIComponent(
        `Hallo Nando,\n\nich möchte Straight Member werden!\n\nName: ${name}\nE-Mail: ${email}${telegram ? `\nTelegram: ${telegram}` : ''}\nTarif: ${tier === 'yearly' ? 'Jährlich (49,99 €/Jahr)' : 'Monatlich (4,99 €/Monat)'}\n\n★ STAY STRAIGHT. ★`
      )
      window.open(`mailto:straightautos@proton.me?subject=${subject}&body=${body}`, '_blank')
    } catch {}
  }

  if (submitted) {
    return (
      <div
        className="rounded-2xl p-8 text-center"
        style={{ background: '#161616', border: '1px solid rgba(224,178,58,0.4)' }}
      >
        <div className="text-5xl mb-4">✅</div>
        <h3 className="font-black uppercase text-xl text-white mb-3">Anmeldung gesendet!</h3>
        <p className="text-gray-300 text-sm leading-relaxed mb-6">
          Danke, <strong className="text-white">{name}</strong>. Nando meldet sich persönlich bei dir, in der Regel innerhalb von 24 Stunden. Komm direkt in die Community, solange du wartest.
        </p>

        <a
          href="https://discord.gg/8nQCZUDqX"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-black uppercase text-sm mb-3"
          style={{ background: '#5865F2', color: '#fff' }}
        >
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.1.127 18.116a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
          </svg>
          Discord beitreten
        </a>

        <a
          href="https://t.me/straightnando"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-black uppercase text-xs"
          style={{ background: '#111', color: '#0088cc', border: '1px solid #1e1e1e' }}
        >
          Oder direkt bei Nando auf Telegram melden →
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-black uppercase tracking-wider mb-2" style={{ color: '#E0B23A' }}>
          Dein Name *
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Max Mustermann"
          className="w-full rounded-lg px-4 py-3 text-white text-sm focus:outline-none"
          style={{ background: '#1a1a1a', border: '1px solid #3a3a3a', transition: 'border-color 0.2s' }}
          onFocus={e => (e.target.style.borderColor = '#E0B23A')}
          onBlur={e => (e.target.style.borderColor = '#3a3a3a')}
        />
      </div>
      <div>
        <label className="block text-xs font-black uppercase tracking-wider mb-2" style={{ color: '#E0B23A' }}>
          E-Mail *
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="deine@email.de"
          className="w-full rounded-lg px-4 py-3 text-white text-sm focus:outline-none"
          style={{ background: '#1a1a1a', border: '1px solid #3a3a3a', transition: 'border-color 0.2s' }}
          onFocus={e => (e.target.style.borderColor = '#E0B23A')}
          onBlur={e => (e.target.style.borderColor = '#3a3a3a')}
        />
      </div>
      <div>
        <label className="block text-xs font-black uppercase tracking-wider mb-2" style={{ color: '#888' }}>
          Telegram Handle (optional)
        </label>
        <input
          type="text"
          value={telegram}
          onChange={e => setTelegram(e.target.value)}
          placeholder="@deinhandle"
          className="w-full rounded-lg px-4 py-3 text-white text-sm focus:outline-none"
          style={{ background: '#1a1a1a', border: '1px solid #3a3a3a', transition: 'border-color 0.2s' }}
          onFocus={e => (e.target.style.borderColor = '#E0B23A')}
          onBlur={e => (e.target.style.borderColor = '#3a3a3a')}
        />
      </div>

      <div
        className="rounded-lg p-3 text-xs text-gray-500"
        style={{ background: '#111', border: '1px solid #2a2a2a' }}
      >
        <span style={{ color: '#E0B23A' }}>★</span> Gewählter Tarif:{' '}
        <strong style={{ color: '#E0B23A' }}>
          {tier === 'yearly' ? 'Jährlich · 49,99 €/Jahr' : 'Monatlich · 4,99 €/Monat'}
        </strong>
      </div>

      <button
        type="submit"
        className="btn-gold w-full py-4 rounded-xl font-black uppercase text-sm"
      >
        Jetzt Mitglied werden ★
      </button>

      <p className="text-xs text-gray-600 text-center">
        Durch Absenden stimmst du zu, von Nando persönlich zur Mitgliedschaft kontaktiert zu werden.
        {' '}
        <span style={{ color: '#555' }}>
          {/* TODO: Stripe/payment integration needed for automated billing */}
          Zahlung & Freischaltung erfolgen aktuell manuell via Nando.
        </span>
      </p>
    </form>
  )
}
