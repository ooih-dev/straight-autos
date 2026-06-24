'use client'
import Image from 'next/image'
import { useState } from 'react'
import dynamic from 'next/dynamic'

const COUNTDOWN_DATE = '2026-07-31T19:00:00'

const INSTAGRAM_URL = 'https://instagram.com/StraightAutos_gypsynando'
// TODO: Replace with real discord.gg/... invite link once Nando provides it
const DISCORD_INVITE = ''  // hide until real invite link is provided

const MasterclassCountdown = dynamic(
  () => import('@/components/MasterclassCountdown'),
  { ssr: false }
)

function GoldBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest rounded" style={{ background: 'var(--gold)', color: '#000', letterSpacing: '0.12em' }}>
      {children}
    </span>
  )
}

function SectionDivider() {
  return <div className="mx-auto my-3" style={{ width: 60, height: 3, background: 'linear-gradient(90deg, transparent, var(--gold), transparent)', borderRadius: 2 }} />
}

function CtaButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="inline-block px-10 py-4 rounded-lg text-black font-black uppercase tracking-wider text-base transition-all duration-200 hover:brightness-110 active:scale-95"
      style={{ background: 'linear-gradient(135deg, var(--gold-light), var(--gold), var(--gold-dark))', fontFamily: 'var(--font-display), sans-serif', letterSpacing: '0.1em', boxShadow: '0 4px 24px rgba(224,178,58,0.35)' }}>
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
        body: JSON.stringify({ email, source: `masterclass-fr-${position}` }),
      })
      if (res.ok) {
        setStatus('success')
        setMessage('Place reservee! Nous vous enverrons tous les details par email avant le 31 juillet.')
      } else {
        setStatus('error')
        setMessage('Une erreur est survenue. Veuillez reessayer.')
      }
    } catch {
      setStatus('error')
      setMessage('Erreur de connexion. Veuillez reessayer.')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl px-6 py-6 text-center" style={{ background: '#161616', border: '1px solid var(--gold)' }}>
        <div className="text-4xl mb-3" style={{ color: 'var(--gold)' }}>&#10003;</div>
        <p className="font-bold text-lg" style={{ color: 'var(--gold)' }}>Vous etes inscrit!</p>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: '#aaa' }}>{message}</p>
        <div className="mt-6 pt-5" style={{ borderTop: '1px solid #2a2a2a' }}>
          <p className="text-xs mb-3" style={{ color: '#888' }}>Suivez-nous et restez informe:</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:brightness-110"
              style={{ background: '#1a1a1a', border: '1px solid #444', color: '#e0e0e0', textDecoration: 'none' }}>
              <IgIcon size={16} />
              Suivez-nous sur Instagram
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Votre adresse email" required disabled={status === 'loading'}
          className="flex-1 px-4 py-3 rounded-lg text-white text-sm outline-none" style={{ background: '#1a1a1a', border: '1px solid #333', fontSize: '16px' }} />
        <button type="submit" disabled={status === 'loading' || (showDsgvo && !dsgvo)}
          className="px-6 py-3 rounded-lg font-black uppercase tracking-wider text-sm transition-all duration-200 hover:brightness-110 active:scale-95 disabled:opacity-60"
          style={{ background: 'linear-gradient(135deg, var(--gold-light), var(--gold), var(--gold-dark))', color: '#000', fontFamily: 'var(--font-display), sans-serif', letterSpacing: '0.1em', whiteSpace: 'nowrap', boxShadow: '0 4px 20px rgba(224,178,58,0.35)' }}>
          {status === 'loading' ? '...' : 'Reserver ma place gratuite'}
        </button>
      </div>
      {showDsgvo && (
        <label className="flex items-start gap-3 mt-4 cursor-pointer text-left">
          <input type="checkbox" checked={dsgvo} onChange={(e) => setDsgvo(e.target.checked)} required className="mt-0.5 flex-shrink-0" style={{ width: 16, height: 16, accentColor: '#E0B23A' }} />
          <span className="text-xs leading-relaxed" style={{ color: '#666' }}>
            J&apos;accepte le traitement de mon adresse email pour recevoir des informations sur la masterclass gratuite. Voir la{' '}
            <a href="/datenschutz" className="underline hover:text-white transition-colors" style={{ color: '#888' }}>Politique de confidentialite</a>. Desabonnement possible a tout moment.
          </span>
        </label>
      )}
      {status === 'error' && <p className="mt-2 text-sm text-center" style={{ color: '#e74c3c' }}>{message}</p>}
      {!showDsgvo && <p className="mt-2 text-xs text-center" style={{ color: '#555' }}>Pas de spam. Pas de partage. <a href="/datenschutz" className="underline" style={{ color: '#666' }}>Confidentialite</a></p>}
    </form>
  )
}

export default function MasterclassLandingFR() {
  const learningPoints = [
    { icon: '⚖️', text: 'La loi allemande expliquee clairement: ce qui est permis, ce qui ne l\'est pas, et comment rester en securite.' },
    { icon: '🌱', text: 'Les bases de l\'autoflower de zero: pourquoi elles sont ideales pour les debutants et quelle variete vous convient.' },
    { icon: '🛒', text: 'Selection et achat: quel equipement vous avez vraiment besoin et ce que vous pouvez eviter.' },
    { icon: '🪴', text: 'Rempotage etape par etape: les premieres semaines qui decident du succes ou de l\'echec.' },
    { icon: '💧', text: 'Entretien quotidien: lumiere, eau, nutriments expliques si clairement que vous n\'oublierez rien.' },
    { icon: '🏆', text: 'Les techniques de Nando pour de hauts rendements: ce qui fait vraiment la difference apres 25 ans.' },
  ]

  return (
    <div style={{ background: 'var(--black)', minHeight: '100vh', color: '#fff' }}>

      <section className="relative flex flex-col items-center justify-center text-center px-4 pt-12 pb-20"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1400 0%, var(--black) 70%)', minHeight: '100vh' }}>
        <div style={{ height: 3, position: 'absolute', top: 0, left: 0, right: 0, background: 'linear-gradient(90deg, transparent, var(--gold), transparent)' }} />
        <div className="hero-animate-1 mb-6">
          <Image src="/logo-transparent.png" alt="Straight Autos" width={100} height={100} style={{ objectFit: 'contain' }} priority />
        </div>
        <div className="hero-animate-2 mb-2"><GoldBadge>Masterclass LIVE gratuite &middot; Places limitees</GoldBadge></div>
        <p className="hero-animate-2 mt-2 mb-5 text-sm font-semibold uppercase tracking-widest" style={{ color: 'var(--gold)', opacity: 0.85, letterSpacing: '0.15em' }}>
          Apres 25 ans d&apos;experience, il est temps de partager ce savoir.
        </p>
        <h1 className="hero-animate-2 text-4xl md:text-6xl lg:text-7xl font-black uppercase leading-tight mb-3" style={{ fontFamily: 'var(--font-display), sans-serif', letterSpacing: '0.02em' }}>
          Des milliers veulent<br />cultiver legalement.<br /><span className="text-gold-gradient">Personne ne leur montre comment.</span>
        </h1>
        <p className="hero-animate-2 text-2xl md:text-4xl font-black uppercase mb-6" style={{ fontFamily: 'var(--font-display), sans-serif', color: 'var(--gold)', letterSpacing: '0.08em' }}>
          Moi si.
        </p>
        <p className="hero-animate-3 text-lg md:text-xl max-w-2xl leading-relaxed mb-3" style={{ color: '#ccc' }}>
          25 ans de savoir-faire, partage publiquement pour la toute premiere fois. Du cadre legal jusqu&apos;a votre premiere recolte.
        </p>
        <p className="hero-animate-3 text-base md:text-lg max-w-xl leading-relaxed mb-8 font-semibold" style={{ color: 'var(--gold)', opacity: 0.9 }}>
          Une seule fois en direct. 31 juillet, 19h00. Places limitees.
        </p>
        <div className="hero-animate-3 w-full max-w-md mb-4">
          <EmailCapture position="hero" showDsgvo={false} />
        </div>
        <div className="hero-animate-4 flex gap-4 justify-center flex-wrap text-sm mb-6" style={{ color: '#888' }}>
          <span>&#10003; 100% gratuit</span><span>&#10003; Une seule fois en direct</span><span>&#10003; Places limitees</span><span>&#10003; 25+ ans d&apos;experience</span>
        </div>
        <div className="hero-animate-4 mb-6">
          <a href="#inscription" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-bold transition-all hover:brightness-110"
            style={{ background: '#1a1200', border: '1px solid #3a2800', color: 'var(--gold)', textDecoration: 'none' }}>
            <span>&#128197;</span>
            <span><span className="font-black">31 juillet 2026 &middot; 19h00 CET</span><span style={{ opacity: 0.6 }}> — soyez la en direct</span></span>
            <span className="px-2 py-0.5 rounded text-xs font-black uppercase" style={{ background: 'var(--gold)', color: '#000' }}>S&apos;inscrire</span>
          </a>
        </div>
      </section>

      <section className="px-4 py-20 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <GoldBadge>Contenu de la Masterclass</GoldBadge>
          <h2 className="mt-4 text-3xl md:text-5xl font-black uppercase" style={{ fontFamily: 'var(--font-display), sans-serif' }}>Ce que vous apprendrez</h2>
          <SectionDivider />
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: '#888' }}>
            Tout ce dont vous avez besoin pour votre premiere culture legale. Pratique. En direct. Unique.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mb-10">
          {learningPoints.map((point, i) => (
            <div key={i} className="flex gap-4 items-start rounded-xl px-5 py-5" style={{ background: '#111', border: '1px solid #1e1e1e' }}>
              <span className="text-2xl flex-shrink-0">{point.icon}</span>
              <span className="text-sm leading-relaxed" style={{ color: '#ccc' }}>{point.text}</span>
            </div>
          ))}
        </div>
        <div className="text-center">
          <CtaButton href="#inscription">Reserver ma place gratuite maintenant</CtaButton>
        </div>
      </section>

      {/* ── NANDO / LE VISAGE DERRIÈRE STRAIGHTAUTOS ─── */}
      <section className="px-4 py-20" style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <GoldBadge>Le visage derriere StraightAutos</GoldBadge>
            <h2 className="mt-4 text-3xl md:text-5xl font-black uppercase" style={{ fontFamily: 'var(--font-display), sans-serif' }}>Gypsynando</h2>
            <SectionDivider />
            <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: '#888' }}>Fondateur. 25+ ans d&apos;experience. Votre formateur pour la masterclass gratuite en direct.</p>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start">
            <div className="flex-shrink-0 mx-auto lg:mx-0">
              <div className="relative overflow-hidden rounded-2xl" style={{ width: 'min(400px, 88vw)', height: 'min(400px, 88vw)', border: '2px solid var(--gold)', boxShadow: '0 0 48px rgba(212,175,55,0.28), 0 0 96px rgba(212,175,55,0.10)' }}>
                <Image src="/nando-portrait.png" alt="Gypsynando, Fondateur de Straight Autos" fill style={{ objectFit: 'cover' }} sizes="(max-width: 640px) 88vw, 400px" priority />
              </div>
            </div>
            <div className="flex-1">
              <GoldBadge>25 ans. Une session.</GoldBadge>
              <h3 className="mt-4 text-2xl md:text-3xl font-black uppercase" style={{ fontFamily: 'var(--font-display), sans-serif' }}>Gypsynando</h3>
              <p className="text-sm uppercase tracking-wider mt-1 mb-6" style={{ color: 'var(--gold)' }}>Fondateur Straight Autos &middot; 25+ ans d&apos;experience</p>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: '#ccc' }}>
                <p>Nando cultive depuis plus de 25 ans. Ce qu&apos;il a appris pendant ce temps ne se trouve dans aucun livre. Il ne s&apos;interesse pas a la theorie, seulement a ce qui fonctionne vraiment.</p>
                <p>Avec Straight Autos, il a construit une marque qui accueille les debutants exactement la ou ils en sont. Pas de jargon, pas de complications. Seulement ce qui compte.</p>
                <p><strong style={{ color: 'var(--gold)' }}>Pour la toute premiere fois</strong> Nando partage ce savoir lors d&apos;une session en direct publique. 25 ans d&apos;experience, une session. Cette opportunite ne se reproduira pas.</p>
              </div>
              <div className="flex gap-8 mt-8 flex-wrap">
                {[{ v: '25+', l: "Ans d'experience" }, { v: '1re fois', l: 'Une seule fois en direct' }, { v: '100%', l: 'Focus pratique' }].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl font-black" style={{ color: 'var(--gold)', fontFamily: 'var(--font-display), sans-serif' }}>{s.v}</div>
                    <div className="text-xs uppercase tracking-wider mt-1" style={{ color: '#666' }}>{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="mt-10"><CtaButton href="#inscription">Reserver ma place gratuite maintenant</CtaButton></div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 text-center" style={{ background: '#111', borderTop: '2px solid #2e2000', borderBottom: '2px solid #2e2000' }}>
        <div className="max-w-2xl mx-auto">
          <GoldBadge>Places limitees &middot; Une seule fois en direct</GoldBadge>
          <h2 className="mt-4 text-3xl md:text-5xl font-black uppercase mb-2" style={{ fontFamily: 'var(--font-display), sans-serif' }}>31 juillet. 19h00.</h2>
          <p className="mb-8 text-base font-semibold" style={{ color: 'var(--gold)', opacity: 0.8 }}>Quand Nando partage publiquement pour la toute premiere fois</p>
          <MasterclassCountdown targetDate={COUNTDOWN_DATE} />
          <p className="mt-6 text-base font-semibold" style={{ color: '#ccc' }}>Gratuit. En direct. Avec Q&R. Places limitees. Il n&apos;y aura pas de deuxieme chance.</p>
          <div className="mt-8"><CtaButton href="#inscription">Reserver ma place gratuite maintenant</CtaButton></div>
        </div>
      </section>

      <section id="inscription" className="px-4 py-20 text-center" style={{ background: 'radial-gradient(ellipse at 50% 100%, #1a1400 0%, var(--black) 70%)' }}>
        <div className="max-w-lg mx-auto">
          <Image src="/logo-transparent.png" alt="Straight Autos" width={80} height={80} className="mx-auto mb-6" style={{ objectFit: 'contain' }} />
          <GoldBadge>Gratuit &middot; Une seule fois &middot; Places limitees</GoldBadge>
          <h2 className="mt-4 text-3xl md:text-5xl font-black uppercase mb-4" style={{ fontFamily: 'var(--font-display), sans-serif' }}>Votre place. Maintenant.</h2>
          <p className="mb-4 text-base font-semibold" style={{ color: 'var(--gold)', opacity: 0.9 }}>31 juillet 2026 &middot; 19h00 CET &middot; En direct &middot; Avec Q&R</p>
          <p className="mb-8 text-base" style={{ color: '#aaa' }}>
            Cette session en direct n&apos;aura lieu qu&apos;une seule fois. Gratuit. 2 a 3 heures de savoir-faire pratique pur. Inscrivez-vous avant que toutes les places soient prises.
          </p>
          <div className="rounded-2xl px-8 py-10 animate-glow-border" style={{ background: '#111', border: '2px solid var(--gold)' }}>
            <EmailCapture position="final" showDsgvo={true} />
            <div className="mt-8 flex gap-6 justify-center flex-wrap">
              {['100% gratuit', 'Une seule fois', 'Places limitees', 'Pas de spam'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs" style={{ color: '#666' }}>
                  <span style={{ color: 'var(--gold)' }}>&#10003;</span><span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 flex gap-5 justify-center">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all hover:brightness-110"
              style={{ background: '#1a1a1a', border: '1px solid #333', color: '#e0e0e0', textDecoration: 'none' }}>
              <IgIcon size={14} />
              Instagram @StraightAutos_gypsynando
            </a>
          </div>
          <p className="mt-4 text-xs" style={{ color: '#333' }}>Straight Autos by Gypsynando &middot; Straight Genetics International</p>
        </div>
      </section>

    </div>
  )
}
