'use client'

import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import { useState, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { getAuthLocale, getLoginPath, getKontoPath } from '@/lib/auth-i18n'

export default function AuthButton() {
  const { data: session, status } = useSession()
  const [open, setOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()
  const locale = getAuthLocale(pathname)
  const loginPath = getLoginPath(locale)
  const kontoPath = getKontoPath(locale)

  const isEN = locale !== 'de'
  const labelAccount = isEN ? 'My Account' : 'Mein Konto'
  const labelLogout = isEN ? 'Sign Out' : 'Abmelden'
  const labelLogin = isEN ? 'Sign In' : 'Anmelden'

  if (status === 'loading') {
    return (
      <div className="w-8 h-8 flex items-center justify-center" aria-hidden>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
          <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>
        </svg>
      </div>
    )
  }

  if (!session) {
    return (
      <Link
        href={loginPath}
        className="text-gray-400 hover:text-yellow-400 transition-colors p-2 flex items-center"
        aria-label={labelLogin}
        title={labelLogin}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>
        </svg>
      </Link>
    )
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        if (closeTimer.current) clearTimeout(closeTimer.current)
        setOpen(true)
      }}
      onMouseLeave={() => {
        closeTimer.current = setTimeout(() => setOpen(false), 150)
      }}
    >
      <button
        className="text-yellow-400 p-2 flex items-center"
        aria-label={labelAccount}
        title={labelAccount}
        onClick={() => setOpen(!open)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>
        </svg>
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-1 rounded-xl overflow-hidden shadow-2xl"
          style={{ background: '#111', border: '1px solid rgba(224,178,58,0.25)', minWidth: '180px', zIndex: 200 }}
          onMouseEnter={() => { if (closeTimer.current) clearTimeout(closeTimer.current) }}
          onMouseLeave={() => { closeTimer.current = setTimeout(() => setOpen(false), 150) }}
        >
          <div className="px-4 py-2.5 border-b" style={{ borderColor: 'rgba(224,178,58,0.1)' }}>
            <div className="text-xs font-bold text-yellow-400 truncate">{session.user?.email}</div>
            {session.user?.name && <div className="text-xs text-gray-500 truncate">{session.user.name}</div>}
          </div>
          <Link
            href={kontoPath}
            className="flex items-center gap-2 px-4 py-3 text-sm text-gray-300 hover:text-yellow-400 hover:bg-yellow-400/5 transition-colors border-b"
            style={{ borderColor: 'rgba(224,178,58,0.08)' }}
            onClick={() => setOpen(false)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/>
            </svg>
            {labelAccount}
          </Link>
          <button
            className="w-full flex items-center gap-2 px-4 py-3 text-sm text-gray-400 hover:text-red-400 hover:bg-red-400/5 transition-colors text-left"
            onClick={() => {
              setOpen(false)
              signOut({ callbackUrl: loginPath })
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            {labelLogout}
          </button>
        </div>
      )}
    </div>
  )
}
