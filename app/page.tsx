'use client'
import Image from 'next/image'
import { useState } from 'react'
import dynamic from 'next/dynamic'

// ──────────────────────────────────────────────────────────────
// KONFIGURATION
// ──────────────────────────────────────────────────────────────
const COUNTDOWN_DATE = '2026-07-31T19:00:00'

// PLATZHALTER — von Nando vor Go-Live befüllen:
// [TERMIN]        Konkretes Datum + Uhrzeit: "31. Juli 2026, 19:00 Uhr" — noch von Nando zu bestätigen
// [NANDO_FOTO]    public/nando.jpg — echtes Foto von Nando hochladen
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
      className="inline-block px-10 py-4 rounded-lg text-black font-black uppercase tracking-wider text-base transition-all duration-200 hover:brightness-110 active:scale-95"
      style={{
        background: 'linear-gradient(135deg, var(--gold-light), var(--gold), var(--gold-dark))',
        fontFamily: 'var(--font-display), sans-serif',
        letterSpacing: '0.1em',
        boxShadow: '0 4px 24px rgba(224,178,58,0.35)',
      }}
    >
      {children}
    </a>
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
            boxShadow: '0 4px 20px rgba(224,178,58,0.35)',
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
          Kein Spam. Keine Weitergabe.{' '}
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
      a: 'Die Masterclass findet live online statt, voraussichtlich am 31. Juli 2026 um 19:00 Uhr. Den genauen Zugangslink bekommst du nach deiner Anmeldung per E-Mail.',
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
      a: 'Das ist eine der meistgestellten Fragen und genau darum widmet Nando ihr einen eigenen Block. Autoflower, Feminisiert, Hybrid, du bekommst eine klare Erklärung der Unterschiede und konkrete Empfehlungen für den Start.',
    },
    {
      q: 'Gibt es eine Aufzeichnung, wenn ich nicht live dabei sein kann?',
      a: '[PLATZHALTER: Nando entscheidet ob eine Aufzeichnung verfügbar sein wird. Empfehlung: Für alle angemeldeten Teilnehmer planen wir eine Aufzeichnung. Live ist aber empfohlen, da es eine Q&A-Runde gibt.]',
    },
  ]

  return (
    <div style={{ background: 'var(--black)', minHeight: '100vh', color: '#fff' }}>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative flex flex-col items-center justify-center text-center px-4 pt-12 pb-20"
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

        <div className="hero-animate-1 mb-6">
          <Image
            src="/logo-transparent.png"
            alt="Straight Autos"
            width={100}
            height={100}
            style={{ objectFit: 'contain' }}
            priority
          />
        </div>

        <div className="hero-animate-2 mb-2">
          <GoldBadge>Kostenlose LIVE-Masterclass &middot; Begrenzte Live-Platze</GoldBadge>
        </div>

        {/* Eyebrow: Nandos Kerngedanke */}
        <p
          className="hero-animate-2 mt-2 mb-5 text-sm font-semibold uppercase tracking-widest"
          style={{ color: 'var(--gold)', opacity: 0.85, letterSpacing: '0.15em' }}
        >
          Nach 25 Jahren Erfahrung wird es Zeit, dieses Wissen zu teilen.
        </p>

        <h1
          className="hero-animate-2 text-4xl md:text-6xl lg:text-7xl font-black uppercase leading-tight mb-3"
          style={{ fontFamily: 'var(--font-display), sans-serif', letterSpacing: '0.02em' }}
        >
          Tausende wollen<br />
          legal anbauen.<br />
          <span className="text-gold-gradient">Keiner zeigt ihnen wie.</span>
        </h1>

        <p
          className="hero-animate-2 text-2xl md:text-4xl font-black uppercase mb-6"
          style={{ fontFamily: 'var(--font-display), sans-serif', color: 'var(--gold)', letterSpacing: '0.08em' }}
        >
          Ich schon.
        </p>

        <p
          className="hero-animate-3 text-lg md:text-xl max-w-2xl leading-relaxed mb-3"
          style={{ color: '#ccc' }}
        >
          25 Jahre Anbau-Wissen, zum allerersten Mal offentlich geteilt.
          Von der Rechtslage bis zur ersten stolzen Ernte.
        </p>

        <p
          className="hero-animate-3 text-base md:text-lg max-w-xl leading-relaxed mb-8 font-semibold"
          style={{ color: 'var(--gold)', opacity: 0.9 }}
        >
          Nur einmal live. Nur am 31. Juli, 19:00 Uhr. Begrenzte Platze.
        </p>

        <div className="hero-animate-3 w-full max-w-md mb-4">
          <EmailCapture position="hero" showDsgvo={false} />
        </div>

        <div className="hero-animate-4 flex gap-4 justify-center flex-wrap text-sm mb-6" style={{ color: '#888' }}>
          <span>&#10003; 100% kostenlos</span>
          <span>&#10003; Nur einmal live</span>
          <span>&#10003; Begrenzte Live-Platze</span>
          <span>&#10003; 25+ Jahre Erfahrung</span>
        </div>

        {/* Termin-Chip */}
        <div className="hero-animate-4 mb-6">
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

      {/* ── KOMMT DIR DAS BEKANNT VOR? (ICP-Angste / Anfanger-Fragen) ─── */}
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
              Genau diese Fragen beantwortet Nando live. Zum allerersten Mal offentlich.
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
            Alles, was du fur deinen ersten legalen Grow brauchst. Kompakt. Praxis. Live.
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
            { icon: '👥', label: 'Gruppen-Session', desc: 'Kein 1:1-Gesprach' },
            { icon: '⏱️', label: 'Ca. 2-3 Stunden', desc: 'inkl. Pause' },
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
            31. Juli 2026 &middot; 19:00 Uhr &middot; kostenlos &middot; live &middot; begrenzte Platze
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
            <GoldBadge>Das erste Mal. Offentlich.</GoldBadge>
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
                sollen. Welche Sorte? Was darf ich uberhaupt? Was brauche ich? Und dann passiert nichts, weil keiner
                da ist, der es ihnen einfach erklart.&ldquo;
              </p>
              <p className="text-lg leading-relaxed" style={{ color: '#e0e0e0' }}>
                &bdquo;Ich bin seit uber 25 Jahren dabei. Ich habe jeden Fehler selbst gemacht. Ich weiß, was Anfanger
                wirklich brauchen, und was ihnen sonst niemand sagt. Diese Masterclass ist meine Antwort darauf.&ldquo;
              </p>
              <p className="text-lg leading-relaxed" style={{ color: '#e0e0e0' }}>
                &bdquo;Ich will der sein, der dich vom ersten unsicheren Schritt bis zum stolzen ersten Ertrag an die
                Hand nimmt. Nicht als Verkaufer. Als jemand, der selbst dort war, und weiß, wie sich dieser
                erste Moment anfuhlt.&ldquo;
              </p>
            </div>
            <p
              className="mt-8 text-base font-bold text-right"
              style={{ color: 'var(--gold)', fontFamily: 'var(--font-display), sans-serif', letterSpacing: '0.06em' }}
            >
              Nando (Gypsynando)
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

      {/* ── ÜBER NANDO ────────────────────────────────────────────────── */}
      <section
        id="ueber-nando"
        className="px-4 py-20"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="flex-shrink-0">
              <div
                className="rounded-2xl overflow-hidden relative animate-glow-border"
                style={{ width: 200, height: 200, border: '2px solid var(--gold)' }}
              >
                {/* [NANDO_FOTO] public/nando.jpg — echtes Foto eintragen */}
                <Image
                  src="/nando.jpg"
                  alt="Gypsynando, dein Trainer"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
            <div>
              <GoldBadge>25 Jahre. Eine Session.</GoldBadge>
              <h2
                className="mt-4 text-3xl md:text-4xl font-black uppercase"
                style={{ fontFamily: 'var(--font-display), sans-serif' }}
              >
                Gypsynando
              </h2>
              <p className="text-sm uppercase tracking-wider mt-1 mb-4" style={{ color: 'var(--gold)' }}>
                Founder Straight Autos &middot; 25+ Jahre Grow-Erfahrung
              </p>
              <div className="space-y-3 text-sm leading-relaxed" style={{ color: '#ccc' }}>
                <p>
                  Nando baut seit uber 25 Jahren an. Was er in dieser Zeit gelernt hat, steht in keinem Buch.
                  Ihn interessiert nicht die Theorie, sondern was wirklich funktioniert.
                </p>
                <p>
                  Mit Straight Autos hat er eine Marke aufgebaut, die Anfanger genau dort abholt, wo sie sind.
                  Kein Fachjargon, kein Overcomplizieren. Nur das, was zahlt.
                </p>
                <p>
                  <strong style={{ color: 'var(--gold)' }}>Zum allerersten Mal</strong> gibt Nando dieses Wissen in einer offentlichen Live-Session weiter.
                  25 Jahre Erfahrung, eine Session. Diese Gelegenheit gibt es so kein zweites Mal.
                </p>
              </div>

              <div className="flex gap-8 mt-6">
                <div className="text-center">
                  <div
                    className="text-3xl font-black"
                    style={{ color: 'var(--gold)', fontFamily: 'var(--font-display), sans-serif' }}
                  >
                    25+
                  </div>
                  <div className="text-xs uppercase tracking-wider mt-1" style={{ color: '#666' }}>
                    Jahre Erfahrung
                  </div>
                </div>
                <div className="text-center">
                  <div
                    className="text-3xl font-black"
                    style={{ color: 'var(--gold)', fontFamily: 'var(--font-display), sans-serif' }}
                  >
                    1.&nbsp;Mal
                  </div>
                  <div className="text-xs uppercase tracking-wider mt-1" style={{ color: '#666' }}>
                    Nur einmal live
                  </div>
                </div>
                <div className="text-center">
                  <div
                    className="text-3xl font-black"
                    style={{ color: 'var(--gold)', fontFamily: 'var(--font-display), sans-serif' }}
                  >
                    100%
                  </div>
                  <div className="text-xs uppercase tracking-wider mt-1" style={{ color: '#666' }}>
                    Praxis-Fokus
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <CtaButton href="#anmeldung">Jetzt kostenlosen Platz sichern</CtaButton>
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
            viel Verwirrung daruber, was jetzt wirklich erlaubt ist und was nicht. Genau deshalb macht Nando
            diese Masterclass: damit du nicht auf halbgares Halbwissen angewiesen bist, sondern weißt, woran du bist.
          </p>

          <p className="text-base leading-relaxed mb-6" style={{ color: '#ccc' }}>
            Seit dem CanG durfen Erwachsene in Deutschland zu Hause bis zu 3 Cannabispflanzen zum Eigenkonsum
            anbauen. Das Gesetz regelt klar, was erlaubt ist und was nicht.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {[
              { icon: '🌿', label: 'Bis zu 3 Pflanzen', desc: 'Zuhause zum Eigenkonsum' },
              { icon: '📦', label: 'Bis zu 50 g', desc: 'Zu Hause besitzen' },
              { icon: '🚶', label: 'Bis zu 25 g', desc: 'In der Offentlichkeit' },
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
            Nando erklart in der Masterclass alle wichtigen Regeln verstandlich und direkt. Damit du weißt, was du tust,
            und keine unnötigen Risiken eingehst. Die Masterclass dient der Aufklarung und stellt keine Rechtsberatung dar.
          </p>
        </div>

        <div className="mt-10 text-center">
          <CtaButton href="#anmeldung">Jetzt kostenlosen Platz sichern</CtaButton>
        </div>
      </section>

      {/* ── SOCIAL PROOF / TESTIMONIALS ───────────────────────────────── */}
      <section
        id="testimonials"
        className="px-4 py-20"
        style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <GoldBadge>Community</GoldBadge>
            <h2
              className="mt-4 text-3xl md:text-5xl font-black uppercase"
              style={{ fontFamily: 'var(--font-display), sans-serif' }}
            >
              Was Grower sagen
            </h2>
            <SectionDivider />
          </div>

          {/* ⚠️ PLATZHALTER: Echte Testimonials von Nando eintragen */}
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                name: '[PLATZHALTER: Vorname, Ort]',
                text: '[PLATZHALTER: Echter O-Ton des Teilnehmers, 2 bis 3 Satze. Was hat ihm die Session gebracht? Konkret und personlich, z.B. "Ich hatte keine Ahnung von... Dank Nando weiß ich jetzt..."]',
              },
              {
                name: '[PLATZHALTER: Vorname, Ort]',
                text: '[PLATZHALTER: Echter O-Ton. Gerne mit einem konkreten Detail oder Ergebnis, das der Teilnehmer nach der Masterclass umgesetzt hat.]',
              },
              {
                name: '[PLATZHALTER: Vorname, Ort]',
                text: '[PLATZHALTER: Echter O-Ton. Kann kurzer sein, 1 bis 2 Satze. Hauptsache authentisch und nicht wie Marketing.]',
              },
            ].map((t, i) => (
              <div
                key={i}
                className="rounded-xl px-6 py-6"
                style={{ background: '#111', border: '1px solid #222' }}
              >
                <div className="flex mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} style={{ color: 'var(--gold)', fontSize: 14 }}>&#9733;</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#aaa', fontStyle: 'italic' }}>
                  &quot;{t.text}&quot;
                </p>
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--gold)' }}>
                  {t.name}
                </p>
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
          <GoldBadge>Begrenzte Platze &middot; Nur einmal live</GoldBadge>
          <h2
            className="mt-4 text-3xl md:text-5xl font-black uppercase mb-2"
            style={{ fontFamily: 'var(--font-display), sans-serif' }}
          >
            31. Juli. 19:00 Uhr.
          </h2>
          <p className="mb-2 text-base font-semibold uppercase tracking-widest" style={{ color: 'var(--gold)', opacity: 0.8 }}>
            Wenn Nando zum allerersten Mal offentlich teilt
          </p>
          <p className="mb-8 text-sm" style={{ color: '#666' }}>
            Die Masterclass startet in ...
          </p>
          <MasterclassCountdown targetDate={COUNTDOWN_DATE} />
          {/* [TERMIN] — 31. Juli 2026, 19:00 Uhr — noch von Nando zu bestätigen */}
          <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl" style={{ background: '#1a1200', border: '1px solid #2e2000' }}>
            <span style={{ fontSize: '1.1em' }}>&#128197;</span>
            <span className="text-base font-bold" style={{ color: '#fff' }}>31. Juli 2026</span>
            <span className="text-base font-bold" style={{ color: 'var(--gold)' }}>19:00 Uhr</span>
            <span className="text-xs" style={{ color: '#666' }}>(Termin noch zu bestatigen)</span>
          </div>
          <p className="mt-4 text-base font-semibold" style={{ color: '#ccc' }}>
            Kostenlos. Live. Mit Q&A. Die Platze sind begrenzt. Danach gibt es keine zweite Chance.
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
              Haufige Fragen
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

          <GoldBadge>Kostenlos &middot; Nur einmal live &middot; Begrenzte Platze</GoldBadge>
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
            Nando beantwortet deine Fragen direkt. Melde dich jetzt an, bevor alle Platze weg sind.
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
                'Begrenzte Platze',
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
          <p className="mt-4 text-xs" style={{ color: '#333' }}>
            Straight Autos by Gypsynando &middot; Straight Genetics International
          </p>
        </div>
      </section>

    </div>
  )
}
