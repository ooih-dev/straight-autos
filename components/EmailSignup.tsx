'use client'

import { useState, useRef } from 'react'

export default function EmailSignup() {
  const [submitted, setSubmitted] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const email = emailRef.current?.value || ''
    const msg = encodeURIComponent(`Hallo Nando! Bitte trag mich in die Drop-Liste ein: ${email} 🌱`)
    window.open(`https://t.me/straightnando?text=${msg}`, '_blank')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-sm text-yellow-400 font-bold py-2.5">
        ✓ Telegram geöffnet. Schick die Nachricht ab und Nando trägt dich ein!
      </div>
    )
  }

  return (
    <form className="flex gap-2" onSubmit={handleSubmit}>
      <input
        ref={emailRef}
        type="email"
        placeholder="Deine E-Mail-Adresse"
        required
        className="flex-1 px-4 py-2.5 rounded-lg text-sm outline-none"
        style={{ background: '#1a1a1a', border: '1px solid #333', color: '#fff' }}
      />
      <button type="submit" className="btn-gold px-5 py-2.5 rounded-lg text-sm font-black uppercase">
        Anmelden
      </button>
    </form>
  )
}
