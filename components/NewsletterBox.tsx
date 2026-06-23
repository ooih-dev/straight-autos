'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'

const COPY = {
  de: {
    eyebrow: 'Newsletter',
    heading: 'Bleib dran',
    sub: 'Neue Sorten, Grow-Tipps und Insider-News, immer kostenlos. Dazu: Gratis Grow-Guide und dein 5-Euro-Willkommensgutschein.',
    placeholder: 'Deine E-Mail-Adresse',
    button: 'Anmelden',
    noSpam: 'Kein Spam. Jederzeit abmeldbar.',
    successHead: 'Angemeldet!',
    successSub: 'Dein Willkommens-Gutschein-Code:',
    guideLabel: 'Gratis Grow-Guide herunterladen',
    codeNote: '5 € Rabatt auf deine erste Bestellung',
    emailError: 'Bitte eine gültige E-Mail-Adresse eingeben.',
    serverError: 'Etwas ist schiefgelaufen. Bitte versuche es erneut.',
  },
  en: {
    eyebrow: 'Newsletter',
    heading: 'Stay Updated',
    sub: 'New strains, grow tips and insider news, always free. Plus your free Grow Guide and a 5 EUR welcome voucher.',
    placeholder: 'Your email address',
    button: 'Sign Up',
    noSpam: 'No spam. Unsubscribe anytime.',
    successHead: "You're in!",
    successSub: 'Your welcome voucher code:',
    guideLabel: 'Download free Grow Guide',
    codeNote: '5 EUR off your first order',
    emailError: 'Please enter a valid email address.',
    serverError: 'Something went wrong. Please try again.',
  },
  es: {
    eyebrow: 'Newsletter',
    heading: 'Mantente al día',
    sub: 'Nuevas variedades, consejos y noticias exclusivas, siempre gratis. Guía de cultivo gratuita y cupón de bienvenida de 5 EUR.',
    placeholder: 'Tu dirección de email',
    button: 'Suscribirme',
    noSpam: 'Sin spam. Cancela cuando quieras.',
    successHead: 'Ya estás dentro!',
    successSub: 'Tu código de bienvenida:',
    guideLabel: 'Descargar guía de cultivo gratis',
    codeNote: '5 EUR de descuento en tu primer pedido',
    emailError: 'Por favor introduce un email válido.',
    serverError: 'Algo salió mal. Inténtalo de nuevo.',
  },
  fr: {
    eyebrow: 'Newsletter',
    heading: 'Reste informé',
    sub: 'Nouvelles variétés, conseils de culture et news exclusives, toujours gratuites. Guide offert et bon de bienvenue de 5 EUR.',
    placeholder: 'Ton adresse email',
    button: "S'inscrire",
    noSpam: 'Pas de spam. Désinscription à tout moment.',
    successHead: 'Bienvenue!',
    successSub: 'Ton code de bienvenue:',
    guideLabel: 'Télécharger le guide de culture gratuit',
    codeNote: '5 EUR de réduction sur ta première commande',
    emailError: 'Veuillez saisir une adresse email valide.',
    serverError: 'Quelque chose a mal tourné. Réessaie.',
  },
  ru: {
    eyebrow: 'Рассылка',
    heading: 'Будь в курсе',
    sub: 'Новые сорта, советы и эксклюзивные новости, всегда бесплатно. Плюс: бесплатное руководство и приветственный купон 5 EUR.',
    placeholder: 'Твой email',
    button: 'Подписаться',
    noSpam: 'Без спама. Отписка в любой момент.',
    successHead: 'Добро пожаловать!',
    successSub: 'Твой промокод:',
    guideLabel: 'Скачать бесплатное руководство',
    codeNote: 'Скидка 5 EUR на первый заказ',
    emailError: 'Пожалуйста, введи корректный email.',
    serverError: 'Что-то пошло не так. Попробуй снова.',
  },
}

function getLocale(pathname: string): keyof typeof COPY {
  if (pathname.startsWith('/en')) return 'en'
  if (pathname.startsWith('/es')) return 'es'
  if (pathname.startsWith('/fr')) return 'fr'
  if (pathname.startsWith('/ru')) return 'ru'
  return 'de'
}

interface Props {
  compact?: boolean
}

export default function NewsletterBox({ compact = false }: Props) {
  const pathname = usePathname()
  const locale = getLocale(pathname)
  const t = COPY[locale]

  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [fieldError, setFieldError] = useState('')
  const [result, setResult] = useState<{ code: string; guideUrl: string } | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError(t.emailError)
      return
    }
    setFieldError('')
    setLoading(true)
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (data.success) {
        setResult({ code: data.code, guideUrl: data.guideUrl })
      } else {
        setFieldError(t.serverError)
      }
    } catch {
      setFieldError(t.serverError)
    } finally {
      setLoading(false)
    }
  }

  // Success state — same for both compact and full
  if (result) {
    return (
      <div
        className="rounded-2xl p-6 text-center"
        style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.35)' }}
      >
        <div className="text-3xl mb-3">✓</div>
        <div className="font-black uppercase text-white text-lg mb-1">{t.successHead}</div>
        <div className="text-sm text-gray-400 mb-4">{t.successSub}</div>
        <div
          className="inline-block px-6 py-2 rounded-lg font-black tracking-[0.25em] text-2xl mb-2"
          style={{ background: '#161616', border: '1px solid rgba(224,178,58,0.6)', color: '#E0B23A' }}
        >
          {result.code}
        </div>
        <p className="text-xs text-gray-500 mb-5">{t.codeNote}</p>
        <a
          href={result.guideUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-black uppercase text-sm transition-opacity hover:opacity-90"
          style={{ background: '#E0B23A', color: '#000' }}
        >
          📥 {t.guideLabel}
        </a>
      </div>
    )
  }

  // Compact variant — for /shop and /stories
  if (compact) {
    return (
      <div
        className="rounded-xl px-5 py-4"
        style={{ background: '#0f0f0f', border: '1px solid rgba(224,178,58,0.18)' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1 min-w-0">
            <div className="font-black uppercase text-sm text-white tracking-wider">{t.heading}</div>
            <div className="text-xs mt-0.5 leading-relaxed" style={{ color: '#666' }}>{t.sub}</div>
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2 flex-shrink-0">
            <input
              type="email"
              value={email}
              onChange={e => { setEmail(e.target.value); setFieldError('') }}
              placeholder={t.placeholder}
              required
              className="px-3 py-2 rounded-lg text-sm outline-none min-w-0 w-40"
              style={{
                background: '#1a1a1a',
                border: `1px solid ${fieldError ? '#f87171' : '#2a2a2a'}`,
                color: '#fff',
              }}
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-lg text-xs font-black uppercase flex-shrink-0 transition-opacity disabled:opacity-50"
              style={{ background: '#E0B23A', color: '#000' }}
            >
              {loading ? '...' : t.button}
            </button>
          </form>
        </div>
        {fieldError && <p className="text-red-400 text-xs mt-2">{fieldError}</p>}
      </div>
    )
  }

  // Full variant — for homepage section and footer
  return (
    <div
      className="rounded-2xl p-8"
      style={{ background: '#0d0d0d', border: '1px solid rgba(224,178,58,0.25)' }}
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
          {t.eyebrow}
        </div>
        <h3
          className="font-black italic uppercase text-white mb-3"
          style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
        >
          {t.heading}
        </h3>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed max-w-md mx-auto">{t.sub}</p>
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm mx-auto">
          <input
            type="email"
            value={email}
            onChange={e => { setEmail(e.target.value); setFieldError('') }}
            placeholder={t.placeholder}
            required
            className="flex-1 px-4 py-3 rounded-lg text-sm outline-none"
            style={{
              background: '#1a1a1a',
              border: `1px solid ${fieldError ? '#f87171' : '#2a2a2a'}`,
              color: '#fff',
            }}
          />
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-3 rounded-lg text-sm font-black uppercase flex-shrink-0 transition-opacity disabled:opacity-50"
            style={{ background: '#E0B23A', color: '#000' }}
          >
            {loading ? '...' : t.button}
          </button>
        </form>
        {fieldError && <p className="text-red-400 text-xs mt-2">{fieldError}</p>}
        <p className="text-xs mt-4" style={{ color: '#444' }}>{t.noSpam}</p>
      </div>
    </div>
  )
}
