'use client'

import { useState, useRef } from 'react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const subjectRef = useRef<HTMLSelectElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      {/* Hero */}
      <section
        className="py-24 px-4 text-center"
        style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0a0a0a 100%)' }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: '#E0B23A' }}>Direkt & Persönlich</div>
          <h1 className="font-black italic uppercase text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.05 }}>
            <span className="text-gold-gradient">Kontakt</span>
          </h1>
          <p className="text-gray-400 leading-relaxed">
            Schreib Nando direkt. Kein Ticket, kein Bot, kein Warten. Direkte Antworten für echte Fragen.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact channels */}
          <div>
            <h2 className="font-black italic uppercase text-white text-2xl mb-6">
              Direkt zu <span className="text-gold-gradient">Nando</span>
            </h2>

            <div className="space-y-4 mb-8">
              {[
                {
                  platform: 'Telegram',
                  handle: '@straightnando',
                  href: 'https://t.me/straightnando',
                  desc: 'Schreib uns direkt. Schnellste Antworten für Bestellungen, Beratung und alles andere.',
                  icon: (
                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                  ),
                  color: '#0088cc',
                },
                {
                  platform: 'Instagram',
                  handle: '@straightautos_gypsynando',
                  href: 'https://instagram.com/straightautos_gypsynando',
                  desc: 'Fotos, Strain-Updates und Behind-the-Scenes.',
                  icon: (
                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  ),
                  color: '#E1306C',
                },
              ].map(ch => (
                <a
                  key={ch.platform}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl transition-all hover:scale-[1.02]"
                  style={{ background: '#111', border: `1px solid ${ch.color}30` }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${ch.color}15`, color: ch.color }}
                  >
                    {ch.icon}
                  </div>
                  <div className="flex-1">
                    <div className="font-black text-white text-sm">{ch.platform}</div>
                    <div className="text-xs font-bold" style={{ color: ch.color }}>{ch.handle}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{ch.desc}</div>
                  </div>
                  <svg width="16" height="16" fill="none" stroke="#555" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              ))}
            </div>

            {/* Location */}
            <div className="rounded-xl p-5" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">📍</span>
                <div>
                  <div className="font-black text-white text-sm uppercase">Standort</div>
                  <div className="text-gray-400 text-sm">Worms, Rheinland-Pfalz, Deutschland</div>
                </div>
              </div>
              <p className="text-xs text-gray-600">
                Straight Autos ist ein deutsches Unternehmen. Versand innerhalb der EU.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <h2 className="font-black italic uppercase text-white text-2xl mb-6">
              Nachricht <span className="text-gold-gradient">schicken</span>
            </h2>

            {submitted ? (
              <div className="rounded-2xl p-10 text-center" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.3)' }}>
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-black uppercase text-white text-xl mb-2">E-Mail-App geöffnet!</h3>
                <p className="text-gray-400 mb-4">Schick die vorausgefüllte E-Mail ab. Nando meldet sich so schnell wie möglich. Für noch schnellere Antworten direkt via Telegram.</p>
                <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer" className="btn-gold px-6 py-2.5 rounded-lg font-black uppercase text-sm inline-block">
                  Direkt auf Telegram schreiben
                </a>
              </div>
            ) : (
              <form
                className="space-y-4"
                onSubmit={e => {
                  e.preventDefault()
                  const name = nameRef.current?.value || ''
                  const email = emailRef.current?.value || ''
                  const subject = subjectRef.current?.value || 'Anfrage'
                  const message = messageRef.current?.value || ''
                  const mailSubject = encodeURIComponent(`Straight Autos Kontakt: ${subject}`)
                  const mailBody = encodeURIComponent(
                    `Hallo Nando,\n\n${message}\n\nName: ${name}\nE-Mail: ${email}\nBetreff: ${subject}\n\n★ STAY STRAIGHT. ★`
                  )
                  window.open(`mailto:straightautos@proton.me?subject=${mailSubject}&body=${mailBody}`, '_blank')
                  setSubmitted(true)
                }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-gray-400 mb-1.5">Name</label>
                    <input
                      ref={nameRef}
                      type="text"
                      required
                      placeholder="Dein Name"
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:border-yellow-400 transition-colors"
                      style={{ background: '#111', border: '1px solid #2a2a2a', color: '#fff' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-gray-400 mb-1.5">E-Mail</label>
                    <input
                      ref={emailRef}
                      type="email"
                      required
                      placeholder="deine@email.de"
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:border-yellow-400 transition-colors"
                      style={{ background: '#111', border: '1px solid #2a2a2a', color: '#fff' }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-400 mb-1.5">Betreff</label>
                  <select
                    ref={subjectRef}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                    style={{ background: '#111', border: '1px solid #2a2a2a', color: '#fff' }}
                  >
                    <option>Bestellung / Strain-Anfrage</option>
                    <option>Grow Consulting</option>
                    <option>Academy</option>
                    <option>Community / Zusammenarbeit</option>
                    <option>Sonstiges</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-400 mb-1.5">Nachricht</label>
                  <textarea
                    ref={messageRef}
                    required
                    rows={5}
                    placeholder="Was liegt dir auf dem Herzen?"
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none resize-none"
                    style={{ background: '#111', border: '1px solid #2a2a2a', color: '#fff' }}
                  />
                </div>

                <button type="submit" className="btn-gold w-full py-4 rounded-lg font-black uppercase text-sm">
                  Nachricht senden
                </button>

                <p className="text-xs text-gray-600 text-center">
                  Für schnellste Antwort: Direkt auf Telegram schreiben @straightnando
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
