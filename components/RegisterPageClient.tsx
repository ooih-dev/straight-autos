'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { authI18n, getAuthLocale, getLoginPath, getPrivacyPath } from '@/lib/auth-i18n'

type ApiError = 'email_invalid' | 'password_too_short' | 'privacy_required' | 'email_exists' | 'setup_required' | 'server_error'

export default function RegisterPageClient() {
  const pathname = usePathname()
  const locale = getAuthLocale(pathname)
  const t = authI18n[locale]
  const router = useRouter()
  const loginPath = getLoginPath(locale)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [privacyAccepted, setPrivacyAccepted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function errorMsg(code: ApiError): string {
    const map: Record<ApiError, string> = {
      email_invalid: t.errorEmailInvalid,
      password_too_short: t.errorPasswordTooShort,
      privacy_required: t.errorPrivacyRequired,
      email_exists: t.errorEmailExists,
      setup_required: t.errorSetupRequired,
      server_error: t.errorServer,
    }
    return map[code] ?? t.errorServer
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!privacyAccepted) { setError(t.errorPrivacyRequired); return }

    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password, name: name.trim() || undefined, privacyAccepted }),
      })
      const data = await res.json()
      if (res.ok) {
        setSuccess(true)
        setTimeout(() => router.push(loginPath), 2000)
      } else {
        setError(errorMsg((data.error ?? 'server_error') as ApiError))
      }
    } catch {
      setError(t.errorServer)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16" style={{ background: '#0a0a0a' }}>
        <div className="text-center">
          <div className="text-4xl mb-4">✓</div>
          <p className="font-bold" style={{ color: '#E0B23A' }}>{t.successRegistered}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16" style={{ background: '#0a0a0a' }}>
      <div className="w-full max-w-md">
        <div
          className="rounded-2xl p-8"
          style={{ background: '#111', border: '1px solid rgba(224,178,58,0.25)' }}
        >
          <div className="text-center mb-8">
            <h1
              className="font-black italic uppercase text-2xl tracking-widest mb-2"
              style={{ color: '#E0B23A' }}
            >
              {t.registerTitle}
            </h1>
            <p className="text-sm" style={{ color: '#666' }}>{t.registerSubtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>
                {t.nameLabel}
              </label>
              <input
                type="text"
                autoComplete="name"
                placeholder={t.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-colors"
                style={{ background: '#1a1a1a', border: '1px solid rgba(224,178,58,0.2)', caretColor: '#E0B23A' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(224,178,58,0.6)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(224,178,58,0.2)')}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>
                {t.emailLabel}
              </label>
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-colors"
                style={{ background: '#1a1a1a', border: '1px solid rgba(224,178,58,0.2)', caretColor: '#E0B23A' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(224,178,58,0.6)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(224,178,58,0.2)')}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider" style={{ color: '#888' }}>
                {t.passwordLabel}
              </label>
              <input
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-colors"
                style={{ background: '#1a1a1a', border: '1px solid rgba(224,178,58,0.2)', caretColor: '#E0B23A' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(224,178,58,0.6)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(224,178,58,0.2)')}
              />
              <span className="text-xs" style={{ color: '#555' }}>{t.passwordMinHint}</span>
            </div>

            <label className="flex items-start gap-3 cursor-pointer mt-1">
              <input
                type="checkbox"
                required
                checked={privacyAccepted}
                onChange={(e) => setPrivacyAccepted(e.target.checked)}
                className="mt-0.5 flex-shrink-0"
                style={{ accentColor: '#E0B23A' }}
              />
              <span className="text-xs leading-relaxed" style={{ color: '#666' }}>
                {t.privacyLabel}{' '}
                <Link href={getPrivacyPath(locale)} target="_blank" style={{ color: '#E0B23A', fontWeight: 700 }}>
                  {t.privacyLink}
                </Link>{' '}
                gelesen und akzeptiert.
              </span>
            </label>

            {error && (
              <p className="text-sm text-center rounded-lg px-4 py-3" style={{ background: 'rgba(255,60,60,0.08)', color: '#ff6b6b', border: '1px solid rgba(255,60,60,0.2)' }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-black uppercase tracking-wider text-sm transition-all mt-2"
              style={{
                background: loading ? 'rgba(224,178,58,0.4)' : '#E0B23A',
                color: '#000',
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? t.registering : t.registerButton}
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: '#555' }}>
            {t.hasAccount}{' '}
            <Link href={loginPath} style={{ color: '#E0B23A', fontWeight: 700 }}>
              {t.loginLink}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
