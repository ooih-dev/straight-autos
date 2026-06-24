'use client'
import Image from 'next/image'
import { useState } from 'react'
import dynamic from 'next/dynamic'

// ──────────────────────────────────────────────────────────────
// KONFIGURATION
// ──────────────────────────────────────────────────────────────
const COUNTDOWN_DATE = '2026-07-31T19:00:00'

const INSTAGRAM_URL = 'https://instagram.com/StraightAutos_gypsynando'
// Discord-Link: wird eingebaut sobald Nando den echten discord.gg-Invite liefert
const DISCORD_INVITE = ''  // leer = nicht anzeigen

// PLATZHALTER — von Nando vor Go-Live befüllen:
// [TERMIN]        Konkretes Datum + Uhrzeit: "31. Juli 2026, 19:00 Uhr" — noch von Nando zu bestätigen
// [TESTIMONIALS]  Drei echte O-Töne mit Vorname + Ort (Abschnitt weiter unten)
// ──────────────────────────────────────────────────────────────

const MasterclassCountdown = dynamic(
  () => import('@/components/MasterclassCountdown'),
  { ssr: false }
)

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

function SectionDivider() {
  return (
    <div
      className="mx-auto my-3"
      style={{
        width: 60,
        height: 3,
        background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
        borderRadius: 2,
      }}
    />
  )
}

function CtaButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-block px-10 py-4 rounded-lg text-black font-black uppercase tracking-wider text-base transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-95"
      style={{
        background: 'linear-gradient(135deg, var(--gold-light), var(--gold), var(--gold-dark))',
        fontFamily: 'var(--font-display), sans-serif',
        letterSpacing: '0.1em',
        boxShadow: '0 4px 24px rgba(224,178,58,0.40)',
      }}
    >
      {children}
    </a>
  )
}

function IgIcon({ size = 16 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={size} height={size} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

function DiscordIcon({ size = 16 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={size} height={size} aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.033.055a19.929 19.929 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.13 13.13 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
    </svg>
  )
}

function EmailCapture({ position, showDsgvo = true }: { position: string; showDsgvo?: boolean }) {
  const [email, setEmail] = useState('')
  const [dsgvo, setDsgvo] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !email.includes('@')) return
    if (showDsgvo && !dsgvo) return
    setStatus('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: `masterclass-${position}` }),
      })
      if (res.ok) {
        setStatus('success')
        setMessage('Platz gesichert! Kurz vor dem 31. Juli schicken wir dir alle Details per E-Mail.')
      } else {
        setStatus('error')
        setMessage('Etwas ist schiefgelaufen. Versuch es noch einmal.')
      }
    } catch {
      setStatus('error')
      setMessage('Verbindungsfehler. Versuch es noch einmal.')
    }
  }

  if (status === 'success') {
    return (
      <div
        className="rounded-xl px-6 py-6 text-center"
        style={{ background: '#161616', border: '1px solid var(--gold)' }}
      >
        <div className="text-4xl mb-3" style={{ color: 'var(--gold)' }}>&#10003;</div>
        <p className="font-bold text-lg" style={{ color: 'var(--gold)' }}>
          Du bist dabei!
        </p>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: '#aaa' }}>{message}</p>
        <div className="mt-6 pt-5" style={{ borderTop: '1px solid #2a2a2a' }}>
          <p className="text-xs mb-3" style={{ color: '#888' }}>Folge uns und bleib auf dem Laufenden:</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:brightness-110"
              style={{ background: '#1a1a1a', border: '1px solid #444', color: '#e0e0e0', textDecoration: 'none' }}
            >
              <IgIcon size={16} />
              Folge uns auf Instagram
            </a>
          </div>
        </div>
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
          style={{
            background: '#1a1a1a',
            border: '1px solid #333',
            fontSize: '16px',
          }}
        />
        <button
          type="submit"
          disabled={status === 'loading' || (showDsgvo && !dsgvo)}
          className="px-6 py-3 rounded-lg font-black uppercase tracking-wider text-sm transition-all duration-200 hover:brightness-110 active:scale-95 disabled:opacity-60"
          style={{
            background: 'linear-gradient(135deg, var(--gold-light), var(--gold), var(--gold-dark))',
            color: '#000',
            fontFamily: 'var(--font-display), sans-serif',
            letterSpacing: '0.1em',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 20px rgba(224,178,58,0.40)',
          }}
        >
          {status === 'loading' ? '...' : 'Jetzt Platz sichern'}
        </button>
      </div>

      {showDsgvo && (
        <label className="flex items-start gap-3 mt-4 cursor-pointer text-left">
          <input
            type="checkbox"
            checked={dsgvo}
            onChange={(e) => setDsgvo(e.target.checked)}
            required
            className="mt-0.5 flex-shrink-0"
            style={{ width: 16, height: 16, accentColor: '#E0B23A' }}
          />
          <span className="text-xs leading-relaxed" style={{ color: '#666' }}>
            Ich stimme der Verarbeitung meiner E-Mail-Adresse zur Zusendung von Informationen
            zur kostenlosen Masterclass zu. Details in der{' '}
            <a
              href="/datenschutz"
              className="underline hover:text-white transition-colors"
              style={{ color: '#888' }}
            >
              Datenschutzerklärung
            </a>
            . Abmeldung jederzeit möglich.
          </span>
        </label>
      )}

      {status === 'error' && (
        <p className="mt-2 text-sm text-center" style={{ color: '#e74c3c' }}>{message}</p>
      )}

      {!showDsgvo && (
        <p className="mt-2 text-xs text-center" style={{ color: '#555' }}>
          🔒 Kein Spam. Keine Weitergabe.{' '}
          <a href="/datenschutz" className="underline" style={{ color: '#666' }}>Datenschutz</a>
        </p>
      )}
    </form>
  )
}

export default function MasterclassLanding() {

  const learningPoints = [
    {
      icon: '⚖️',
      text: 'Rechtslage in Deutschland klar erklärt: was du darfst, was nicht, und wie du auf der sicheren Seite bleibst.',
    },
    {
      icon: '🌱',
      text: 'Autoflower-Grundlagen von null: warum Autos ideal für Anfänger sind und welche Sorte zu dir passt.',
    },
    {
      icon: '🛒',
      text: 'Auswahl und Kauf: welche Ausrüstung du wirklich brauchst und was du dir sparen kannst.',
    },
    {
      icon: '🪴',
      text: 'Eintopfen Schritt für Schritt: die ersten Wochen, die über Erfolg oder Misserfolg entscheiden.',
    },
    {
      icon: '💧',
      text: 'Pflege und Hege im Alltag: Licht, Wasser, Nährstoffe so erklärt, dass du nichts mehr vergisst.',
    },
    {
      icon: '🏆',
      text: 'Nandos Techniken für hohe Erträge: was nach 25 Jahren Erfahrung wirklich den Unterschied macht.',
    },
  ]

  const icpScenarios = [
    {
      icon: '🌿',
      q: 'Meine Pflanze geht ein oder wird krank.',
      text: 'Du schaust morgens rein und weißt nicht, was los ist. Blätter verfärben sich, hängen durch, und du hast keine Ahnung, was du falsch machst. Nando hat das selbst hundertmal erlebt und kennt jeden Fehler.',
    },
    {
      icon: '🌱',
      q: 'Autoflower, Feminisiert, Hybrid — was soll ich kaufen?',
      text: 'Der Sortendschungel ist real. Was passt zu dir als Anfänger? Was ist der echte Unterschied zwischen Autoflower und Feminisiert? In der Masterclass bekommst du eine klare Einordnung und konkrete Empfehlungen.',
    },
    {
      icon: '💸',
      q: 'Brauche ich teures High-Class-Equipment?',
      text: 'Nein. Nando zeigt dir, was du wirklich brauchst, was du dir sparen kannst und wie du mit überschaubarem Budget trotzdem gute Ergebnisse holst. Keine blinden Experimente mehr.',
    },
    {
      icon: '⏱️',
      q: 'Wie lange dauert es bis zur Ernte — und wie viel kommt raus?',
      text: 'Autoflower sind schnell, aber wie schnell? Und was ist eine realistische erste Ernte? Keine vagen Versprechen. Nando gibt dir echte Zahlen aus 25 Jahren Praxis.',
    },
    {
      icon: '😤',
      q: 'Du hast schon angebaut, aber das Ergebnis hat nicht gestimmt?',
      text: 'Die Masterclass ist auch für dich. Nando geht auf die häufigsten Fehler ein, die selbst erfahrenere Grower immer wieder machen. Was sabotiert den Ertrag, und wie du es beim nächsten Mal anders machst.',
    },
  ]

  const faqs = [
    {
      q: 'Ist die Masterclass wirklich kostenlos?',
      a: 'Ja, vollständig. Du meldest dich mit deiner E-Mail an und bekommst einen kostenlosen Zugangslink. Kein Haken, keine versteckten Kosten.',
    },
    {
      q: 'Wie läuft die Masterclass ab? Ist das ein 1:1-Gespräch?',
      a: 'Nein, kein Einzelgespräch. Die Masterclass ist eine kostenlose LIVE-Gruppen-Session, mehrere Teilnehmer gleichzeitig, ca. 2 bis 3 Stunden inkl. einer kurzen Pause. Du kannst Fragen live stellen und Nando beantwortet sie direkt. Das Format ist bewusst offen gehalten, damit wirklich jeder zu Wort kommen kann.',
    },
    {
      q: 'Für wen ist das gedacht?',
      a: 'Für alle, die in Deutschland legal mit dem Anbau starten wollen und noch keine Erfahrung haben. Und für alle, die schon angebaut haben, aber mit dem Ertrag nicht zufrieden waren oder denen etwas schiefgelaufen ist. Nando holt dich genau dort ab, wo du gerade stehst.',
    },
    {
      q: 'Wann und wie findet die Masterclass statt?',
      a: 'Die Masterclass findet live online statt, am 31. Juli 2026 um 19:00 Uhr. Den Zugangslink bekommst du nach deiner Anmeldung per E-Mail.',
    },
    {
      q: 'Sind die Plätze wirklich begrenzt?',
      a: 'Ja. Es ist eine Live-Session, keine Aufzeichnung zum Abrufen. Die Teilnehmerzahl ist begrenzt, damit Nando auch wirklich auf Fragen eingehen kann. Wer sich früh anmeldet, ist sicher dabei.',
    },
    {
      q: 'Was ist Cannabis-Anbau in Deutschland rechtlich erlaubt?',
      a: 'Seit dem Cannabisgesetz (CanG), das im April 2024 in Kraft trat, dürfen Erwachsene in Deutschland bis zu 3 Cannabispflanzen für den persönlichen Eigenkonsum zu Hause anbauen. Nando erklärt in der Masterclass genau, welche Regeln gelten und worauf du achten musst.',
    },
    {
      q: 'Was brauche ich, um teilzunehmen?',
      a: 'Nur eine E-Mail-Adresse und ein Gerät mit Internetzugang. Mehr nicht. Kein Vorwissen, keine besondere Technik.',
    },
    {
      q: 'Meine Pflanze stirbt — kann mir die Masterclass dabei helfen?',
      a: 'Ja. Nando geht auf die häufigsten Wachstumsprobleme ein: Verfärbungen, hängende Blätter, Überdüngung, falsches Licht. Du lernst, woran du erkennst, was deiner Pflanze fehlt, und wie du es behebst, bevor es zu spät ist.',
    },
    {
      q: 'Welche Sorte passt zu mir als Anfänger?',
      a: 'Das ist eine der meistgestellten Fragen und genau darum widmet Nando ihr einen eigenen Block. Autoflower, Feminisiert, Hybrid — du bekommst eine klare Erklärung der Unterschiede und konkrete Empfehlungen für den Start.',
    },
    {
      q: 'Gibt es eine Aufzeichnung, wenn ich nicht live dabei sein kann?',
      a: 'Für alle Angemeldeten planen wir eine Aufzeichnung — live dabei sein ist aber empfehlenswert, weil du Fragen direkt stellen kannst. Die Q&A-Runde ist oft der wertvollste Teil.',
    },
  ]

  return (
    <div style={{ background: 'var(--black)', minHeight: '100vh', color: '#fff' }}>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative flex flex-col items-center justify-center text-center px-4 pt-10 pb-16"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, #1a1400 0%, var(--black) 70%)',
          minHeight: '100vh',
        }}
      >
        <div style={{
          height: 3,
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
        }} />

        <div className="hero-animate-1 mb-4">
          <Image
            src="/logo-transparent.png"
            alt="Straight Autos"
            width={90}
            height={90}
            style={{ objectFit: 'contain' }}
            priority
          />
        </div>

        <div className="hero-animate-2 mb-2">
          <GoldBadge>Kostenlose LIVE-Masterclass &middot; Begrenzte Live-Plätze</GoldBadge>
        </div>

        {/* Eyebrow: Nandos Kerngedanke */}
        <p
          className="hero-animate-2 mt-2 mb-4 text-sm font-semibold uppercase tracking-widest"
          style={{ color: 'var(--gold)', opacity: 0.85, letterSpacing: '0.15em' }}
        >
          Nach 25 Jahren Erfahrung wird es Zeit, dieses Wissen zu teilen.
        </p>

        <h1
          className="hero-animate-2 text-3xl md:text-6xl lg:text-7xl font-black uppercase leading-tight mb-2"
          style={{ fontFamily: 'var(--font-display), sans-serif', letterSpacing: '0.02em' }}
        >
          Tausende wollen<br />
          legal anbauen.<br />
          <span className="text-gold-gradient">Keiner zeigt ihnen wie.</span>
        </h1>

        <p
          className="hero-animate-2 text-2xl md:text-4xl font-black uppercase mb-4"
          style={{ fontFamily: 'var(--font-display), sans-serif', color: 'var(--gold)', letterSpacing: '0.08em' }}
        >
          Ich schon.
        </p>

        <p
          className="hero-animate-3 text-base md:text-xl max-w-2xl leading-relaxed mb-2"
          style={{ color: '#ccc' }}
        >
          25 Jahre Anbau-Wissen, zum allerersten Mal öffentlich geteilt.
          Von der Rechtslage bis zur ersten stolzen Ernte.
        </p>

        <p
          className="hero-animate-3 text-sm md:text-lg max-w-xl leading-relaxed mb-5 font-semibold"
          style={{ color: 'var(--gold)', opacity: 0.9 }}
        >
          Nur einmal live. Nur am 31. Juli, 19:00 Uhr. Begrenzte Plätze.
        </p>

        <div className="hero-animate-3 w-full max-w-md mb-3">
          <EmailCapture position="hero" showDsgvo={false} />
        </div>

        <div className="hero-animate-4 flex gap-4 justify-center flex-wrap text-xs mb-4" style={{ color: '#888' }}>
          <span>&#10003; 100% kostenlos</span>
          <span>&#10003; Nur einmal live</span>
          <span>&#10003; Begrenzte Plätze</span>
          <span>&#10003; 25+ Jahre Erfahrung</span>
        </div>

        {/* Termin-Chip */}
        <div className="hero-animate-4 mb-5">
          <a
            href="#anmeldung"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-bold transition-all hover:brightness-110"
            style={{ background: '#1a1200', border: '1px solid #3a2800', color: 'var(--gold)', textDecoration: 'none' }}
          >
            <span style={{ fontSize: '0.9em' }}>&#128197;</span>
            <span>
              <span className="font-black">31. Juli 2026, 19:00 Uhr</span>
              <span style={{ opacity: 0.6 }}> — sei live dabei</span>
            </span>
            <span
              className="px-2 py-0.5 rounded text-xs font-black uppercase"
              style={{ background: 'var(--gold)', color: '#000', letterSpacing: '0.08em' }}
            >
              Jetzt sichern
            </span>
          </a>
        </div>

        <div className="hero-animate-5">
          <a
            href="#was-du-lernst"
            className="text-xs uppercase tracking-widest transition-colors hover:text-white"
            style={{ color: '#555' }}
          >
            Mehr erfahren
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hero-scroll-indicator">
          <div className="w-px h-8 mx-auto" style={{ background: 'linear-gradient(to bottom, var(--gold), transparent)' }} />
        </div>
      </section>

      {/* ── KOMMT DIR DAS BEKANNT VOR? (ICP-Ängste / Anfänger-Fragen) ─── */}
      <section
        id="problem"
        className="px-4 py-20"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <GoldBadge>Erkennst du dich wieder?</GoldBadge>
            <h2
              className="mt-4 text-3xl md:text-5xl font-black uppercase"
              style={{ fontFamily: 'var(--font-display), sans-serif' }}
            >
              Kommt dir das bekannt vor?
            </h2>
            <SectionDivider />
            <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: '#888' }}>
              Das sind die Fragen, die jeden Einsteiger beschäftigen.
              Nando beantwortet sie alle live, konkret und ohne Umwege.
              Nur am 31. Juli.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {icpScenarios.map((scenario, i) => (
              <div
                key={i}
                className="rounded-xl px-6 py-6 flex gap-4"
                style={{ background: '#111', border: '1px solid #222' }}
              >
                <span className="text-3xl flex-shrink-0">{scenario.icon}</span>
                <div>
                  <h3 className="font-bold text-base mb-2" style={{ color: 'var(--gold)' }}>{scenario.q}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#aaa' }}>{scenario.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-base mb-6 font-semibold" style={{ color: '#aaa' }}>
              Genau diese Fragen beantwortet Nando live. Zum allerersten Mal öffentlich.
            </p>
            <CtaButton href="#anmeldung">Jetzt kostenlosen Platz sichern</CtaButton>
          </div>
        </div>
      </section>

      {/* ── WAS DU LERNST ─────────────────────────────────────────────── */}
      <section id="was-du-lernst" className="px-4 py-20 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <GoldBadge>Masterclass-Inhalte</GoldBadge>
          <h2
            className="mt-4 text-3xl md:text-5xl font-black uppercase"
            style={{ fontFamily: 'var(--font-display), sans-serif' }}
          >
            Das lernst du
          </h2>
          <SectionDivider />
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: '#888' }}>
            Alles, was du für deinen ersten legalen Grow brauchst. Kompakt. Praxis. Live.
            Nichts davon bekommst du so woanders.
          </p>
        </div>

        {/* Format-Info-Box */}
        <div
          className="rounded-xl px-6 py-5 mb-8 flex flex-wrap gap-6 items-center justify-center"
          style={{ background: '#111', border: '1px solid #2a2000' }}
        >
          {[
            { icon: '🎥', label: 'LIVE', desc: 'Online in Echtzeit' },
            { icon: '👥', label: 'Gruppen-Session', desc: 'Kein 1:1-Gespräch' },
            { icon: '⏱️', label: 'Ca. 2–3 Stunden', desc: 'inkl. Pause' },
            { icon: '💬', label: 'Live-Q&A', desc: 'Fragen direkt stellen' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center min-w-[100px]">
              <span className="text-2xl mb-1">{item.icon}</span>
              <span className="font-bold text-sm" style={{ color: 'var(--gold)' }}>{item.label}</span>
              <span className="text-xs mt-0.5" style={{ color: '#666' }}>{item.desc}</span>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {learningPoints.map((point, i) => (
            <div
              key={i}
              className="flex gap-4 items-start rounded-xl px-5 py-5"
              style={{ background: '#111', border: '1px solid #1e1e1e' }}
            >
              <span className="text-2xl flex-shrink-0">{point.icon}</span>
              <span className="text-sm leading-relaxed" style={{ color: '#ccc' }}>{point.text}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm mb-6" style={{ color: '#666' }}>
            31. Juli 2026 &middot; 19:00 Uhr &middot; kostenlos &middot; live &middot; begrenzte Plätze
          </p>
          <CtaButton href="#anmeldung">Jetzt kostenlosen Platz sichern</CtaButton>
        </div>
      </section>

      {/* ── MEINE MISSION (Nandos Warum, Ich-Form) ───────────────────── */}
      <section
        id="meine-mission"
        className="px-4 py-20"
        style={{
          background: 'radial-gradient(ellipse at 50% 60%, #130f00 0%, #0a0a0a 75%)',
          borderTop: '1px solid #2a2000',
          borderBottom: '1px solid #2a2000',
        }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <GoldBadge>Das erste Mal. Öffentlich.</GoldBadge>
            <h2
              className="mt-4 text-3xl md:text-4xl font-black uppercase"
              style={{ fontFamily: 'var(--font-display), sans-serif' }}
            >
              Meine Mission
            </h2>
            <SectionDivider />
          </div>

          <div
            className="rounded-2xl px-8 py-10"
            style={{ background: 'rgba(26,20,0,0.6)', border: '1px solid #2a2000' }}
          >
            <div className="space-y-5">
              <p className="text-lg leading-relaxed" style={{ color: '#e0e0e0' }}>
                &bdquo;Ich sehe das jeden Tag: Menschen, die anbauen wollen und nicht wissen, wo sie anfangen
                sollen. Welche Sorte? Was darf ich überhaupt? Was brauche ich? Und dann passiert nichts, weil keiner
                da ist, der es ihnen einfach erklärt.&ldquo;
              </p>
              <p className="text-lg leading-relaxed" style={{ color: '#e0e0e0' }}>
                &bdquo;Ich bin seit über 25 Jahren dabei. Ich habe jeden Fehler selbst gemacht. Ich weiß, was Anfänger
                wirklich brauchen, und was ihnen sonst niemand sagt. Diese Masterclass ist meine Antwort darauf.&ldquo;
              </p>
              <p className="text-lg leading-relaxed" style={{ color: '#e0e0e0' }}>
                &bdquo;Ich will der sein, der dich vom ersten unsicheren Schritt bis zum stolzen ersten Ertrag an die
                Hand nimmt. Nicht als Verkäufer. Als jemand, der selbst dort war, und weiß, wie sich dieser
                erste Moment anfühlt.&ldquo;
              </p>
            </div>
            <p
              className="mt-8 text-base font-bold text-right"
              style={{ color: 'var(--gold)', fontFamily: 'var(--font-display), sans-serif', letterSpacing: '0.06em' }}
            >
              — Nando (Gypsynando)
            </p>
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm mb-6 font-semibold" style={{ color: '#aaa' }}>
              Diese Session gibt es nur einmal live. Am 31. Juli, 19:00 Uhr.
            </p>
            <CtaButton href="#anmeldung">Jetzt kostenlosen Platz sichern</CtaButton>
          </div>
        </div>
      </section>

      {/* ── ÜBER NANDO / DAS GESICHT HINTER STRAIGHTAUTOS ─────────────── */}
      <section
        id="ueber-nando"
        className="px-4 py-20"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <GoldBadge>Das Gesicht hinter StraightAutos</GoldBadge>
            <h2
              className="mt-4 text-3xl md:text-5xl font-black uppercase"
              style={{ fontFamily: 'var(--font-display), sans-serif' }}
            >
              Gypsynando
            </h2>
            <SectionDivider />
            <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: '#888' }}>
              Founder. 25+ Jahre Erfahrung. Dein Trainer für die kostenlose Live-Masterclass.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start">
            {/* Portrait */}
            <div className="flex-shrink-0 mx-auto lg:mx-0">
              <div
                className="relative overflow-hidden rounded-2xl"
                style={{
                  width: 'min(400px, 88vw)',
                  height: 'min(400px, 88vw)',
                  border: '2px solid var(--gold)',
                  boxShadow: '0 0 48px rgba(212,175,55,0.28), 0 0 96px rgba(212,175,55,0.10)',
                }}
              >
                <Image
                  src="/nando-portrait.png"
                  alt="Gypsynando, Founder von Straight Autos"
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 640px) 88vw, 400px"
                  priority
                />
              </div>
              {/* Mentor-Tagline */}
              <p
                className="mt-3 text-center text-sm font-semibold"
                style={{ color: 'var(--gold)', opacity: 0.8, letterSpacing: '0.05em' }}
              >
                Der Mentor, dem du dein Grow zeigst.
              </p>
            </div>

            {/* Bio */}
            <div className="flex-1">
              <GoldBadge>25 Jahre. Eine Session.</GoldBadge>
              <h3
                className="mt-4 text-2xl md:text-3xl font-black uppercase"
                style={{ fontFamily: 'var(--font-display), sans-serif' }}
              >
                Gypsynando
              </h3>
              <p className="text-sm uppercase tracking-wider mt-1 mb-6" style={{ color: 'var(--gold)' }}>
                Founder Straight Autos &middot; 25+ Jahre Grow-Erfahrung
              </p>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: '#ccc' }}>
                <p>
                  Nando baut seit über 25 Jahren an. Was er in dieser Zeit gelernt hat, steht in keinem Buch.
                  Ihn interessiert nicht die Theorie, sondern was wirklich funktioniert.
                </p>
                <p>
                  Mit Straight Autos hat er eine Marke aufgebaut, die Anfänger genau dort abholt, wo sie sind.
                  Kein Fachjargon, kein Überkomplizieren. Nur das, was zählt.
                </p>
                <p>
                  <strong style={{ color: 'var(--gold)' }}>Zum allerersten Mal</strong> gibt Nando dieses Wissen
                  in einer öffentlichen Live-Session weiter. 25 Jahre Erfahrung, eine Session. Diese Gelegenheit
                  gibt es so kein zweites Mal.
                </p>
              </div>

              <div className="flex gap-8 mt-8 flex-wrap">
                {[
                  { v: '25+', l: 'Jahre Erfahrung' },
                  { v: '1. Mal', l: 'Nur einmal live' },
                  { v: '100%', l: 'Praxis-Fokus' },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div
                      className="text-3xl font-black"
                      style={{ color: 'var(--gold)', fontFamily: 'var(--font-display), sans-serif' }}
                    >
                      {s.v}
                    </div>
                    <div className="text-xs uppercase tracking-wider mt-1" style={{ color: '#666' }}>{s.l}</div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <CtaButton href="#anmeldung">Jetzt kostenlosen Platz sichern</CtaButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── RECHT / SICHERHEIT ────────────────────────────────────────── */}
      <section id="recht" className="px-4 py-20 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <GoldBadge>Rechtslage Deutschland</GoldBadge>
          <h2
            className="mt-4 text-3xl md:text-5xl font-black uppercase"
            style={{ fontFamily: 'var(--font-display), sans-serif' }}
          >
            Ist das alles legal?
          </h2>
          <SectionDivider />
        </div>

        <div
          className="rounded-2xl px-8 py-8"
          style={{ background: '#111', border: '1px solid #2a2a2a' }}
        >
          <p className="text-base leading-relaxed mb-4" style={{ color: '#ccc' }}>
            Das neue Cannabisgesetz (CanG) ist seit April 2024 in Kraft. Und trotzdem herrscht in Deutschland
            viel Verwirrung darüber, was jetzt wirklich erlaubt ist und was nicht. Genau deshalb macht Nando
            diese Masterclass: damit du nicht auf halbgares Halbwissen angewiesen bist, sondern weißt, woran du bist.
          </p>

          <p className="text-base leading-relaxed mb-6" style={{ color: '#ccc' }}>
            Seit dem CanG dürfen Erwachsene in Deutschland zu Hause bis zu 3 Cannabispflanzen zum Eigenkonsum
            anbauen. Das Gesetz regelt klar, was erlaubt ist und was nicht.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {[
              { icon: '🌿', label: 'Bis zu 3 Pflanzen', desc: 'Zuhause zum Eigenkonsum' },
              { icon: '📦', label: 'Bis zu 50 g', desc: 'Zu Hause besitzen' },
              { icon: '🚶', label: 'Bis zu 25 g', desc: 'In der Öffentlichkeit' },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl px-5 py-5 text-center"
                style={{ background: '#161616', border: '1px solid #1a1a00' }}
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="font-bold text-sm mb-1" style={{ color: 'var(--gold)' }}>{item.label}</div>
                <div className="text-xs" style={{ color: '#888' }}>{item.desc}</div>
              </div>
            ))}
          </div>

          <p className="text-sm leading-relaxed" style={{ color: '#888' }}>
            Nando erklärt in der Masterclass alle wichtigen Regeln verständlich und direkt. Damit du weißt, was du tust,
            und keine unnötigen Risiken eingehst. Die Masterclass dient der Aufklärung und stellt keine Rechtsberatung dar.
          </p>
        </div>

        <div className="mt-10 text-center">
          <CtaButton href="#anmeldung">Jetzt kostenlosen Platz sichern</CtaButton>
        </div>
      </section>

      {/* ── WARUM JETZT ANMELDEN — TRUST SECTION ─────────────────────── */}
      <section
        id="trust"
        className="px-4 py-20"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <GoldBadge>Warum früh dabei sein?</GoldBadge>
            <h2
              className="mt-4 text-3xl md:text-5xl font-black uppercase"
              style={{ fontFamily: 'var(--font-display), sans-serif' }}
            >
              Kein zweites Mal
            </h2>
            <SectionDivider />
            <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: '#888' }}>
              Diese Session findet genau einmal statt. Live, kostenlos, mit persönlicher Q&A.
              Danach kommt sie in dieser Form nicht wieder.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {[
              {
                icon: '🎯',
                title: '100% kostenlos & unverbindlich',
                text: 'Kein Haken, keine versteckten Kosten. Du meldest dich an, bekommst den Link, und bist live dabei.',
              },
              {
                icon: '⚡',
                title: 'Nur einmal live',
                text: 'Diese Masterclass gibt es nur am 31. Juli, 19:00 Uhr. Was du live erlebst — die Q&A, die Energie, Nandos direkte Antworten — ist einmalig.',
              },
              {
                icon: '🔒',
                title: 'Begrenzte Plätze',
                text: 'Live-Sessions sind auf eine begrenzte Teilnehmerzahl ausgelegt, damit Nando wirklich auf Fragen eingehen kann. Früh anmelden lohnt sich.',
              },
              {
                icon: '💬',
                title: 'Deine Fragen, live beantwortet',
                text: 'Nando beantwortet deine Fragen in Echtzeit. Das ist kein aufgezeichneter Kurs — du bist mittendrin, nicht dabei.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl px-6 py-6 flex gap-4"
                style={{ background: '#111', border: '1px solid #222' }}
              >
                <span className="text-3xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-bold text-base mb-2" style={{ color: 'var(--gold)' }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#aaa' }}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <CtaButton href="#anmeldung">Jetzt kostenlosen Platz sichern</CtaButton>
          </div>
        </div>
      </section>

      {/* ── COUNTDOWN / VERKNAPPUNG ───────────────────────────────────── */}
      <section
        id="countdown"
        className="px-4 py-20 text-center"
        style={{ background: '#111', borderTop: '2px solid #2e2000', borderBottom: '2px solid #2e2000' }}
      >
        <div className="max-w-2xl mx-auto">
          <GoldBadge>Begrenzte Plätze &middot; Nur einmal live</GoldBadge>
          <h2
            className="mt-4 text-3xl md:text-5xl font-black uppercase mb-2"
            style={{ fontFamily: 'var(--font-display), sans-serif' }}
          >
            31. Juli. 19:00 Uhr.
          </h2>
          <p className="mb-2 text-base font-semibold uppercase tracking-widest" style={{ color: 'var(--gold)', opacity: 0.8 }}>
            Wenn Nando zum allerersten Mal öffentlich teilt
          </p>
          <p className="mb-8 text-sm" style={{ color: '#666' }}>
            Die Masterclass startet in ...
          </p>
          <MasterclassCountdown targetDate={COUNTDOWN_DATE} />
          <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl" style={{ background: '#1a1200', border: '1px solid #2e2000' }}>
            <span style={{ fontSize: '1.1em' }}>&#128197;</span>
            <span className="text-base font-bold" style={{ color: '#fff' }}>31. Juli 2026</span>
            <span className="text-base font-bold" style={{ color: 'var(--gold)' }}>19:00 Uhr</span>
          </div>
          <p className="mt-4 text-base font-semibold" style={{ color: '#ccc' }}>
            Kostenlos. Live. Mit Q&A. Die Plätze sind begrenzt. Danach gibt es keine zweite Chance.
          </p>
          <div className="mt-8">
            <CtaButton href="#anmeldung">Jetzt kostenlosen Platz sichern</CtaButton>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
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
              Häufige Fragen
            </h2>
            <SectionDivider />
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="rounded-xl"
                style={{ background: '#111', border: '1px solid #1e1e1e' }}
              >
                <summary
                  className="flex justify-between items-center px-6 py-4 cursor-pointer font-semibold text-sm select-none"
                  style={{ listStyle: 'none' }}
                >
                  <span style={{ color: '#fff' }}>{faq.q}</span>
                  <span className="ml-4 flex-shrink-0 text-xl" style={{ color: 'var(--gold)' }}>+</span>
                </summary>
                <div className="px-6 pb-5">
                  <p className="text-sm leading-relaxed" style={{ color: '#888' }}>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINALER CTA + ANMELDEFORMULAR + DSGVO ─────────────────────── */}
      <section
        id="anmeldung"
        className="px-4 py-20 text-center"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, #1a1400 0%, var(--black) 70%)' }}
      >
        <div className="max-w-lg mx-auto">
          <Image
            src="/logo-transparent.png"
            alt="Straight Autos"
            width={80}
            height={80}
            className="mx-auto mb-6"
            style={{ objectFit: 'contain' }}
          />

          <GoldBadge>Kostenlos &middot; Nur einmal live &middot; Begrenzte Plätze</GoldBadge>
          <h2
            className="mt-4 text-3xl md:text-5xl font-black uppercase mb-4"
            style={{ fontFamily: 'var(--font-display), sans-serif' }}
          >
            Dein Platz. Jetzt sichern.
          </h2>

          <p className="mb-4 text-base font-semibold" style={{ color: 'var(--gold)', opacity: 0.9 }}>
            31. Juli 2026 &middot; 19:00 Uhr &middot; Live &middot; Mit Q&A
          </p>

          <p className="mb-8 text-base" style={{ color: '#aaa' }}>
            Diese Live-Session gibt es nur einmal. Gratis. 2 bis 3 Stunden Praxis-Wissen pur.
            Nando beantwortet deine Fragen direkt. Melde dich jetzt an, bevor alle Plätze weg sind.
          </p>

          <div
            className="rounded-2xl px-8 py-10 animate-glow-border"
            style={{ background: '#111', border: '2px solid var(--gold)' }}
          >
            <EmailCapture position="final" showDsgvo={true} />

            <div className="mt-8 flex gap-6 justify-center flex-wrap">
              {[
                '100% kostenlos',
                'Nur einmal live',
                'Begrenzte Plätze',
                'Kein Spam',
                'Abmeldung jederzeit',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs" style={{ color: '#666' }}>
                  <span style={{ color: 'var(--gold)' }}>&#10003;</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex gap-6 justify-center flex-wrap">
            <a href="/impressum" className="text-xs hover:text-white transition-colors" style={{ color: '#444' }}>
              Impressum
            </a>
            <a href="/datenschutz" className="text-xs hover:text-white transition-colors" style={{ color: '#444' }}>
              Datenschutz
            </a>
            <a href="/agb" className="text-xs hover:text-white transition-colors" style={{ color: '#444' }}>
              AGB
            </a>
          </div>
          <div className="mt-4 flex gap-5 justify-center">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all hover:brightness-110"
              style={{ background: '#1a1a1a', border: '1px solid #333', color: '#e0e0e0', textDecoration: 'none' }}
            >
              <IgIcon size={14} />
              Instagram @StraightAutos_gypsynando
            </a>
          </div>
          <p className="mt-4 text-xs" style={{ color: '#333' }}>
            Straight Autos by Gypsynando &middot; Straight Genetics International
          </p>
        </div>
      </section>

    </div>
  )
}
