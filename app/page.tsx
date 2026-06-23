'use client'
import Image from 'next/image'
import { useState } from 'react'
import dynamic from 'next/dynamic'

// ─── KONFIGURATION ─────────────────────────────────────────────────────────
// Datum: Ende der Early-Bird-Anmeldung / Masterclass-Start
const COUNTDOWN_DATE = '2026-08-15T20:00:00'
// Preise (Platzhalter ersetzen bevor Launch)
const PREIS_FULL = '[PLATZHALTER Normalpreis, z.B. 297 €]'
const PREIS_EARLYBIRD = '[PLATZHALTER Early-Bird, z.B. 197 €]'
// ───────────────────────────────────────────────────────────────────────────

const MasterclassCountdown = dynamic(
  () => import('@/components/MasterclassCountdown'),
  { ssr: false }
)

function SectionDivider() {
  return (
    <div
      className="mx-auto my-2"
      style={{
        width: 60,
        height: 3,
        background: 'linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-dark))',
        borderRadius: 2,
      }}
    />
  )
}

function GoldBadge({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest rounded"
      style={{ background: 'var(--gold)', color: '#000', letterSpacing: '0.12em' }}
    >
      {children}
    </span>
  )
}

function EmailCapture({ position }: { position: string }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !email.includes('@')) return
    setStatus('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: `masterclass-${position}` }),
      })
      if (res.ok) {
        setStatus('success')
        setMessage('Du bist dabei! Wir melden uns mit allen Details.')
      } else {
        setStatus('error')
        setMessage('Etwas ist schiefgelaufen. Versuch es nochmal.')
      }
    } catch {
      setStatus('error')
      setMessage('Verbindungsfehler. Versuch es nochmal.')
    }
  }

  if (status === 'success') {
    return (
      <div
        className="rounded-lg px-6 py-5 text-center"
        style={{ background: '#161616', border: '1px solid var(--gold)' }}
      >
        <div className="text-3xl mb-2">&#10003;</div>
        <p className="font-bold text-lg" style={{ color: 'var(--gold)' }}>
          Anmeldung erfolgreich!
        </p>
        <p className="mt-1 text-sm" style={{ color: '#aaa' }}>{message}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Deine E-Mail-Adresse"
          required
          disabled={status === 'loading'}
          className="flex-1 px-4 py-3 rounded-lg text-white text-sm outline-none"
          style={{ background: '#1a1a1a', border: '1px solid #333' }}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="px-6 py-3 rounded-lg font-bold uppercase tracking-wider text-sm transition-all duration-200 hover:brightness-110 active:scale-95 disabled:opacity-60"
          style={{
            background: 'var(--gold)',
            color: '#000',
            fontFamily: 'var(--font-display), sans-serif',
            letterSpacing: '0.1em',
            whiteSpace: 'nowrap',
          }}
        >
          {status === 'loading' ? '...' : 'Jetzt anmelden'}
        </button>
      </div>
      {status === 'error' && (
        <p className="mt-2 text-sm text-center" style={{ color: '#e74c3c' }}>{message}</p>
      )}
      <p className="mt-3 text-xs text-center" style={{ color: '#666' }}>
        Kein Spam. Keine Weitergabe. Abmeldung jederzeit.
      </p>
    </form>
  )
}

export default function MasterclassLanding() {
  const learningPoints = [
    '[PLATZHALTER: Was Teilnehmer lernen, z.B. "Wie du als Anfanger ab dem ersten Grow erntetest"]',
    '[PLATZHALTER: z.B. "Die 3 haufigsten Fehler beim Autoflower-Grow und wie du sie vermeidest"]',
    '[PLATZHALTER: z.B. "Welches Setup du wirklich brauchst, ohne Geld zu verschwenden"]',
    '[PLATZHALTER: z.B. "Genetik-Auswahl: Welche Sorten fur welchen Grow-Typ passen"]',
    '[PLATZHALTER: z.B. "Nahrstoffe, Licht und VPD fur maximale Ertrage erklaren"]',
    '[PLATZHALTER: z.B. "Meine personliche Grow-Routine, Schritt fur Schritt"]',
  ]

  const targetGroups = [
    { icon: '🌱', label: 'Einsteiger', desc: '[PLATZHALTER: Wer noch nie angebaut hat und strukturiert starten will]' },
    { icon: '📈', label: 'Fortgeschrittene', desc: '[PLATZHALTER: Wer schon wachst, aber Ertrag und Qualitat steigern mochte]' },
    { icon: '🔬', label: 'Genetik-Fans', desc: '[PLATZHALTER: Wer die Unterschiede zwischen Sorten wirklich verstehen will]' },
    { icon: '🏆', label: 'Ehrgeizige', desc: '[PLATZHALTER: Wer den nachsten Level in seinem Grow-Game erreichen will]' },
  ]

  const ablaufSteps = [
    { step: '01', title: '[PLATZHALTER: Format, z.B. Live-Session oder Video-Kurs]', desc: '[PLATZHALTER: Beschreibung des Formats]' },
    { step: '02', title: '[PLATZHALTER: Datum oder Termin]', desc: '[PLATZHALTER: Wann findet es statt, wie lang, welche Zeiten]' },
    { step: '03', title: '[PLATZHALTER: Besonderheit, z.B. Q&A, Community, Material]', desc: '[PLATZHALTER: Was ist inbegriffen]' },
    { step: '04', title: '[PLATZHALTER: Bonus oder Zusatz]', desc: '[PLATZHALTER: z.B. Grow-Guide PDF, Discord-Zugang, Follow-Up]' },
  ]

  const faqs = [
    {
      q: '[PLATZHALTER: Frage 1, z.B. "Fur wen ist die Masterclass geeignet?"]',
      a: '[PLATZHALTER: Antwort 1]',
    },
    {
      q: '[PLATZHALTER: Frage 2, z.B. "Wann und wo findet die Masterclass statt?"]',
      a: '[PLATZHALTER: Antwort 2]',
    },
    {
      q: '[PLATZHALTER: Frage 3, z.B. "Gibt es eine Geldback-Garantie?"]',
      a: '[PLATZHALTER: Antwort 3, z.B. "Ja, 30 Tage Geldback ohne Fragen"]',
    },
    {
      q: '[PLATZHALTER: Frage 4, z.B. "Was brauche ich um teilzunehmen?"]',
      a: '[PLATZHALTER: Antwort 4]',
    },
    {
      q: '[PLATZHALTER: Frage 5, z.B. "Gibt es eine Aufzeichnung?"]',
      a: '[PLATZHALTER: Antwort 5]',
    },
  ]

  return (
    <div style={{ background: 'var(--black)', minHeight: '100vh', color: '#fff' }}>

      {/* HERO */}
      <section
        id="hero"
        className="relative flex flex-col items-center justify-center text-center px-4 py-20"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, #1a1400 0%, var(--black) 70%)',
          borderBottom: '1px solid #1a1a1a',
          minHeight: '92vh',
        }}
      >
        <div style={{ height: 3, position: 'absolute', top: 0, left: 0, right: 0, background: 'linear-gradient(90deg, transparent, var(--gold), transparent)' }} />

        <Image
          src="/logo-transparent.png"
          alt="Straight Autos"
          width={120}
          height={120}
          style={{ objectFit: 'contain' }}
          priority
        />

        <div className="mt-6 mb-3">
          <GoldBadge>Masterclass 2026</GoldBadge>
        </div>

        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-none mt-4"
          style={{ fontFamily: 'var(--font-display), sans-serif', letterSpacing: '0.02em' }}
        >
          [PLATZHALTER
          <br />
          <span style={{ color: 'var(--gold)' }}>HEADLINE]</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl max-w-2xl leading-relaxed" style={{ color: '#ccc' }}>
          [PLATZHALTER Sub-Headline: ca. 1-2 Satze, z.B. &quot;Gypsynando zeigt dir genau, wie du als Anfanger deinen ersten Autoflower erfolgreich aufziehst und dabei keine Zeit und kein Geld verschwendest.&quot;]
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center">
          <a
            href="#anmeldung"
            className="px-10 py-4 rounded-lg text-black font-black uppercase tracking-wider text-lg transition-all duration-200 hover:brightness-110 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, var(--gold-light), var(--gold), var(--gold-dark))',
              fontFamily: 'var(--font-display), sans-serif',
              letterSpacing: '0.1em',
              boxShadow: '0 4px 24px rgba(224,178,58,0.3)',
            }}
          >
            Jetzt anmelden
          </a>
          <a
            href="#was-du-lernst"
            className="px-6 py-4 rounded-lg font-bold uppercase tracking-wider text-sm transition-all duration-200 hover:bg-white/10"
            style={{ border: '1px solid #333', letterSpacing: '0.1em' }}
          >
            Mehr erfahren
          </a>
        </div>

        <div className="mt-12 flex gap-8 justify-center flex-wrap text-sm" style={{ color: '#888' }}>
          <span>&#10003; [PLATZHALTER Vorteil 1]</span>
          <span>&#10003; [PLATZHALTER Vorteil 2]</span>
          <span>&#10003; [PLATZHALTER Vorteil 3]</span>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, var(--gold), transparent)' }} />
        </div>
      </section>

      {/* COUNTDOWN */}
      <section
        id="countdown"
        className="px-4 py-14 text-center"
        style={{ background: '#0d0d0d', borderBottom: '1px solid #1a1a1a' }}
      >
        <p className="text-sm uppercase tracking-widest mb-2" style={{ color: 'var(--gold)' }}>
          Early-Bird endet in
        </p>
        <MasterclassCountdown targetDate={COUNTDOWN_DATE} />
        <p className="mt-6 text-sm" style={{ color: '#666' }}>
          [PLATZHALTER: Konkreter Termin der Masterclass, z.B. &quot;15. August 2026, 20:00 Uhr&quot;]
        </p>
      </section>

      {/* WAS DU LERNST */}
      <section id="was-du-lernst" className="px-4 py-20 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <GoldBadge>Inhalte</GoldBadge>
          <h2
            className="mt-4 text-3xl md:text-5xl font-black uppercase"
            style={{ fontFamily: 'var(--font-display), sans-serif' }}
          >
            Was du lernst
          </h2>
          <SectionDivider />
          <p className="mt-4 text-base" style={{ color: '#888' }}>
            [PLATZHALTER: 1-2 Satze Intro zum Kurs-Inhalt]
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {learningPoints.map((point, i) => (
            <div
              key={i}
              className="flex gap-4 items-start rounded-lg px-5 py-4"
              style={{ background: '#111', border: '1px solid #1e1e1e' }}
            >
              <span className="text-xl flex-shrink-0 mt-0.5" style={{ color: 'var(--gold)' }}>&#10003;</span>
              <span className="text-sm leading-relaxed" style={{ color: '#ccc' }}>{point}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FUR WEN */}
      <section
        id="fuer-wen"
        className="px-4 py-20"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <GoldBadge>Zielgruppe</GoldBadge>
            <h2
              className="mt-4 text-3xl md:text-5xl font-black uppercase"
              style={{ fontFamily: 'var(--font-display), sans-serif' }}
            >
              Fur wen ist das?
            </h2>
            <SectionDivider />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {targetGroups.map((tg, i) => (
              <div
                key={i}
                className="rounded-xl px-6 py-6"
                style={{ background: '#111', border: '1px solid #222' }}
              >
                <div className="text-3xl mb-3">{tg.icon}</div>
                <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--gold)' }}>{tg.label}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#aaa' }}>{tg.desc}</p>
              </div>
            ))}
          </div>

          <div
            className="mt-10 rounded-xl px-6 py-5"
            style={{ background: '#1a1400', border: '1px solid var(--gold-dark)' }}
          >
            <p className="text-sm font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--gold)' }}>
              Nicht fur dich wenn:
            </p>
            <p className="text-sm" style={{ color: '#888' }}>
              [PLATZHALTER: Wer die Masterclass NICHT kaufen sollte, z.B. &quot;du schon uber 10 erfolgreiche Grows hast&quot;]
            </p>
          </div>
        </div>
      </section>

      {/* UBER MICH */}
      <section id="ueber-mich" className="px-4 py-20 max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <div className="flex-shrink-0">
            <div
              className="rounded-2xl overflow-hidden relative"
              style={{ width: 200, height: 200, border: '2px solid var(--gold)' }}
            >
              <Image
                src="/nando.jpg"
                alt="Gypsynando, Founder Straight Autos"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
          <div>
            <GoldBadge>Dein Trainer</GoldBadge>
            <h2
              className="mt-4 text-3xl md:text-4xl font-black uppercase"
              style={{ fontFamily: 'var(--font-display), sans-serif' }}
            >
              Gypsynando
            </h2>
            <p className="text-sm uppercase tracking-wider mt-1 mb-4" style={{ color: 'var(--gold)' }}>
              Founder, Straight Autos
            </p>
            <div className="space-y-3 text-sm leading-relaxed" style={{ color: '#ccc' }}>
              <p>
                [PLATZHALTER: Nandos Story, ca. 3-4 Satze. Woher kommt er, wie hat er angefangen, was macht ihn besonders. Authentischer Ton, keine Marketing-Floskeln.]
              </p>
              <p>
                [PLATZHALTER: Was er aufgebaut hat, seine Erfahrung, Zahlen wenn moglich, z.B. &quot;X Grows, X Jahre Erfahrung, X Community-Mitglieder&quot;]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABLAUF */}
      <section
        id="ablauf"
        className="px-4 py-20"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <GoldBadge>Format</GoldBadge>
            <h2
              className="mt-4 text-3xl md:text-5xl font-black uppercase"
              style={{ fontFamily: 'var(--font-display), sans-serif' }}
            >
              So lauft es ab
            </h2>
            <SectionDivider />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {ablaufSteps.map((step, i) => (
              <div
                key={i}
                className="rounded-xl px-6 py-6"
                style={{ background: '#111', border: '1px solid #222' }}
              >
                <div
                  className="text-4xl font-black mb-3"
                  style={{ color: '#222', fontFamily: 'var(--font-display), sans-serif' }}
                >
                  {step.step}
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: 'var(--gold)' }}>{step.title}</h3>
                <p className="text-sm" style={{ color: '#888' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREIS + ANMELDUNG */}
      <section id="anmeldung" className="px-4 py-20 max-w-2xl mx-auto text-center">
        <GoldBadge>Early Bird</GoldBadge>
        <h2
          className="mt-4 text-3xl md:text-5xl font-black uppercase"
          style={{ fontFamily: 'var(--font-display), sans-serif' }}
        >
          Jetzt anmelden
        </h2>
        <SectionDivider />

        <div
          className="mt-10 rounded-2xl px-8 py-10"
          style={{ background: '#111', border: '2px solid var(--gold)' }}
        >
          <div className="mb-2">
            <span className="text-sm line-through" style={{ color: '#555' }}>
              Normalpreis: {PREIS_FULL}
            </span>
          </div>
          <div
            className="text-5xl md:text-6xl font-black mb-2"
            style={{ color: 'var(--gold)', fontFamily: 'var(--font-display), sans-serif' }}
          >
            {PREIS_EARLYBIRD}
          </div>
          <p className="text-sm mb-8" style={{ color: '#888' }}>
            [PLATZHALTER: Was ist inbegriffen, z.B. &quot;inkl. Workbook, Discord-Zugang, 30 Tage Geldback&quot;]
          </p>

          <EmailCapture position="main" />

          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { icon: '🔒', label: '[PLATZHALTER Sicherheit]' },
              { icon: '↩️', label: '[PLATZHALTER Garantie]' },
              { icon: '⚡', label: '[PLATZHALTER Zugang]' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className="text-2xl">{item.icon}</span>
                <span className="text-xs" style={{ color: '#666' }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="px-4 py-20"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <GoldBadge>FAQ</GoldBadge>
            <h2
              className="mt-4 text-3xl md:text-4xl font-black uppercase"
              style={{ fontFamily: 'var(--font-display), sans-serif' }}
            >
              Haufige Fragen
            </h2>
            <SectionDivider />
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="rounded-xl group"
                style={{ background: '#111', border: '1px solid #1e1e1e' }}
              >
                <summary
                  className="flex justify-between items-center px-6 py-4 cursor-pointer font-semibold text-sm select-none"
                  style={{ listStyle: 'none' }}
                >
                  <span>{faq.q}</span>
                  <span className="ml-4 flex-shrink-0 text-lg" style={{ color: 'var(--gold)' }}>+</span>
                </summary>
                <div className="px-6 pb-5">
                  <p className="text-sm leading-relaxed" style={{ color: '#888' }}>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINALER CTA */}
      <section
        id="final-cta"
        className="px-4 py-20 text-center"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, #1a1400 0%, var(--black) 70%)' }}
      >
        <div className="max-w-2xl mx-auto">
          <Image
            src="/logo-transparent.png"
            alt="Straight Autos"
            width={80}
            height={80}
            className="mx-auto mb-6"
            style={{ objectFit: 'contain' }}
          />

          <h2
            className="text-3xl md:text-5xl font-black uppercase"
            style={{ fontFamily: 'var(--font-display), sans-serif' }}
          >
            [PLATZHALTER: Abschluss-Headline, z.B. &quot;Bereit fur deinen besten Grow?&quot;]
          </h2>

          <p className="mt-4 mb-10 text-base" style={{ color: '#888' }}>
            [PLATZHALTER: Kurzer Call-to-Action Text, 1-2 Satze]
          </p>

          <EmailCapture position="final" />

          <p className="mt-10 text-xs" style={{ color: '#444' }}>
            Straight Autos by Gypsynando &mdash; Straight Genetics International
          </p>
          <div className="mt-4 flex gap-6 justify-center">
            <a href="/impressum" className="text-xs hover:text-white transition-colors" style={{ color: '#444' }}>Impressum</a>
            <a href="/datenschutz" className="text-xs hover:text-white transition-colors" style={{ color: '#444' }}>Datenschutz</a>
            <a href="/agb" className="text-xs hover:text-white transition-colors" style={{ color: '#444' }}>AGB</a>
          </div>
        </div>
      </section>

    </div>
  )
}
