'use client'

import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { authI18n, getAuthLocale, getLoginPath } from '@/lib/auth-i18n'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl p-6" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.15)' }}>
      <h2 className="text-sm font-black uppercase tracking-widest mb-4" style={{ color: '#E0B23A' }}>{title}</h2>
      {children}
    </div>
  )
}

function EmptyState({ text }: { text: string }) {
  return <p className="text-sm" style={{ color: '#444' }}>{text}</p>
}

export default function AccountPageClient() {
  const pathname = usePathname()
  const locale = getAuthLocale(pathname)
  const t = authI18n[locale]
  const { data: session, status } = useSession()
  const router = useRouter()
  const loginPath = getLoginPath(locale)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(loginPath)
    }
  }, [status, router, loginPath])

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a0a0a' }}>
        <div className="w-8 h-8 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4" style={{ background: '#0a0a0a' }}>
        <p style={{ color: '#666' }}>{t.notLoggedIn}</p>
        <Link
          href={loginPath}
          className="px-6 py-3 rounded-lg font-black uppercase tracking-wider text-sm"
          style={{ background: '#E0B23A', color: '#000' }}
        >
          {t.goToLogin}
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-4 py-12" style={{ background: '#0a0a0a' }}>
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        <div className="text-center mb-4">
          <h1 className="font-black italic uppercase text-3xl tracking-widest" style={{ color: '#E0B23A' }}>
            {t.accountTitle}
          </h1>
        </div>

        <Section title={t.profileSection}>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <span className="text-xs uppercase tracking-wider" style={{ color: '#555', minWidth: '80px' }}>E-Mail</span>
              <span className="text-sm text-white">{session.user?.email}</span>
            </div>
            {session.user?.name && (
              <div className="flex gap-3">
                <span className="text-xs uppercase tracking-wider" style={{ color: '#555', minWidth: '80px' }}>Name</span>
                <span className="text-sm text-white">{session.user.name}</span>
              </div>
            )}
          </div>
        </Section>

        <Section title={t.ordersSection}>
          <EmptyState text={t.ordersEmpty} />
        </Section>

        <Section title={t.founderSection}>
          <EmptyState text={t.founderEmpty} />
        </Section>

        <Section title={t.vouchersSection}>
          <EmptyState text={t.vouchersEmpty} />
        </Section>

        <Section title={t.wishlistSection}>
          <EmptyState text={t.wishlistEmpty} />
        </Section>

        <button
          onClick={() => signOut({ callbackUrl: loginPath })}
          className="w-full py-3 rounded-lg font-black uppercase tracking-wider text-sm transition-all mt-2"
          style={{ background: 'rgba(255,60,60,0.1)', color: '#ff6b6b', border: '1px solid rgba(255,60,60,0.2)', cursor: 'pointer' }}
        >
          {t.logoutButton}
        </button>
      </div>
    </div>
  )
}
