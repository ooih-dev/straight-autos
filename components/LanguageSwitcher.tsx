'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'

const LOCALES = [
  { code: 'de', label: 'DE', flag: '🇩🇪', name: 'Deutsch' },
  { code: 'en', label: 'EN', flag: '🇬🇧', name: 'English' },
  { code: 'es', label: 'ES', flag: '🇪🇸', name: 'Español' },
  { code: 'fr', label: 'FR', flag: '🇫🇷', name: 'Français' },
  { code: 'ru', label: 'RU', flag: '🇷🇺', name: 'Русский' },
]

function getLocaleFromPath(pathname: string): string {
  if (pathname.startsWith('/en/') || pathname === '/en') return 'en'
  if (pathname.startsWith('/es/') || pathname === '/es') return 'es'
  if (pathname.startsWith('/fr/') || pathname === '/fr') return 'fr'
  if (pathname.startsWith('/ru/') || pathname === '/ru') return 'ru'
  return 'de'
}

function switchLocalePath(pathname: string, currentLocale: string, targetLocale: string): string {
  let base = pathname
  if (currentLocale !== 'de') {
    base = pathname.replace(new RegExp(`^/${currentLocale}`), '') || '/'
  }
  if (targetLocale === 'de') return base || '/'
  return `/${targetLocale}${base === '/' ? '' : base}`
}

export default function LanguageSwitcher() {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const currentLocale = getLocaleFromPath(pathname)
  const current = LOCALES.find(l => l.code === currentLocale) ?? LOCALES[0]

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function selectLocale(code: string) {
    setOpen(false)
    if (typeof window !== 'undefined') {
      localStorage.setItem('sa_locale', code)
    }
    const target = switchLocalePath(pathname, currentLocale, code)
    router.push(target)
  }

  return (
    <div ref={ref} className="relative flex-shrink-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200"
        style={{
          background: 'rgba(224,178,58,0.08)',
          border: '1px solid rgba(224,178,58,0.3)',
          color: '#E0B23A',
          minWidth: 56,
        }}
        aria-label="Select language"
        aria-expanded={open}
      >
        <span>{current.flag}</span>
        <span>{current.label}</span>
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.5"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s', opacity: 0.7 }}>
          <path d="M1 2l3 3 3-3"/>
        </svg>
      </button>

      {open && (
        <div
          className="absolute right-0 mt-1 rounded-xl overflow-hidden shadow-2xl z-[200]"
          style={{ background: '#111', border: '1px solid rgba(224,178,58,0.25)', minWidth: 150, top: '100%' }}
        >
          {LOCALES.map(l => (
            <button
              key={l.code}
              onClick={() => selectLocale(l.code)}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-sm hover:bg-yellow-400/5 transition-colors border-b"
              style={{
                borderColor: 'rgba(224,178,58,0.08)',
                color: l.code === currentLocale ? '#E0B23A' : '#ccc',
                fontWeight: l.code === currentLocale ? 700 : 400,
              }}
            >
              <span>{l.flag}</span>
              <span className="font-bold text-xs tracking-wider">{l.label}</span>
              <span className="text-xs opacity-60">{l.name}</span>
              {l.code === currentLocale && (
                <span className="ml-auto text-yellow-400">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
