'use client'

import { useState } from 'react'
import Link from 'next/link'
import { signIn } from 'next-auth/react'
import { useRouter, usePathname } from 'next/navigation'
import { authI18n, getAuthLocale, getRegisterPath, getKontoPath } from '@/lib/auth-i18n'

export default function LoginPageClient() {
  const pathname = usePathname()
  const locale = getAuthLocale(pathname)
  const t = authI18n[locale]
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await signIn('credentials', {
        redirect: false,
        email: email.trim().toLowerCase(),
        password,
      })
      if (res?.error) {
        if (res.error === 'CredentialsSignin') {
          setError(t.errorInvalidCredentials)
        } else {
          setError(t.errorServer)
        }
      } else {
        router.push(getKontoPath(locale))
      }
    } catch {
      setError(t.errorServer)
    } finally {
      setLoading(false)
    }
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
              {t.loginTitle}
            </h1>
            <p className="text-sm" style={{ color: '#666' }}>{t.loginSubtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
                style={{
                  background: '#1a1a1a',
                  border: '1px solid rgba(224,178,58,0.2)',
                  caretColor: '#E0B23A',
                }}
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
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-colors"
                style={{
                  background: '#1a1a1a',
                  border: '1px solid rgba(224,178,58,0.2)',
                  caretColor: '#E0B23A',
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(224,178,58,0.6)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(224,178,58,0.2)')}
              />
            </div>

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
              {loading ? t.loggingIn : t.loginButton}
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: '#555' }}>
            {t.noAccount}{' '}
            <Link href={getRegisterPath(locale)} style={{ color: '#E0B23A', fontWeight: 700 }}>
              {t.registerLink}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
