'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

function getLocale(p: string) {
  if (p.startsWith('/en/') || p === '/en') return 'en'
  if (p.startsWith('/es/') || p === '/es') return 'es'
  if (p.startsWith('/fr/') || p === '/fr') return 'fr'
  if (p.startsWith('/ru/') || p === '/ru') return 'ru'
  return 'de'
}

const ITEMS_DE = [
  { text: '📦 Weltweiter Versand' },
  { text: '🎁 Gratis Seeds ab 35€' },
  { text: '🎁 Ab 120€: 3 Seeds + Gratis Merch + Versand' },
  { text: '👑 Mitglieder: 2 Bonus-Seeds + 10% auf alles' },
  { text: '🚀 Early Access zu neuen Drops' },
]

const ITEMS_EN = [
  { text: '📦 Worldwide Shipping' },
  { text: '🎁 Free Seeds from €35' },
  { text: '🎁 From €120: 3 Seeds + Free Merch + Shipping' },
  { text: '👑 Members: 2 Bonus Seeds + 10% off everything' },
  { text: '🚀 Early Access to new Drops' },
]

const ITEMS_ES = [
  { text: '📦 Envío mundial' },
  { text: '🎁 Semillas gratis desde 35€' },
  { text: '🎁 Desde 120€: 3 Semillas + Merch gratis + Envío' },
  { text: '👑 Miembros: 2 Semillas Bonus + 10% descuento' },
  { text: '🚀 Acceso anticipado a nuevos Drops' },
]

const ITEMS_FR = [
  { text: '📦 Livraison mondiale' },
  { text: '🎁 Graines gratuites dès 35€' },
  { text: '🎁 Dès 120€: 3 Graines + Merch gratuit + Livraison' },
  { text: '👑 Membres: 2 Graines Bonus + 10% sur tout' },
  { text: '🚀 Accès anticipé aux nouveaux Drops' },
]

const ITEMS_RU = [
  { text: '📦 Доставка по всему миру' },
  { text: '🎁 Бесплатные семена от 35€' },
  { text: '🎁 От 120€: 3 семени + мерч + бесплатная доставка' },
  { text: '👑 Участники: 2 бонусных семени + 10% скидка' },
  { text: '🚀 Ранний доступ к новым дропам' },
]

const ALL_ITEMS: Record<string, { text: string }[]> = {
  de: ITEMS_DE, en: ITEMS_EN, es: ITEMS_ES, fr: ITEMS_FR, ru: ITEMS_RU,
}

export default function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false)
  const pathname = usePathname()
  const locale = getLocale(pathname)
  const ITEMS = ALL_ITEMS[locale] ?? ITEMS_DE

  useEffect(() => {
    if (sessionStorage.getItem('sa_banner') === 'off') {
      setDismissed(true)
      document.documentElement.style.setProperty('--banner-h', '0px')
    } else {
      document.documentElement.style.setProperty('--banner-h', '32px')
    }
  }, [])

  function dismiss() {
    sessionStorage.setItem('sa_banner', 'off')
    setDismissed(true)
    document.documentElement.style.setProperty('--banner-h', '0px')
  }

  if (dismissed) return null

  return (
    <div
      className="fixed left-0 right-0 z-[60] flex items-center overflow-hidden"
      style={{
        top: 0,
        height: 32,
        background: 'linear-gradient(90deg, #070707 0%, #0f0f00 50%, #070707 100%)',
        borderBottom: '1px solid rgba(224,178,58,0.25)',
      }}
    >
      <div className="flex-1 overflow-hidden h-full flex items-center">
        <div className="marquee-track">
          {[0, 1].map(copy => (
            <span key={copy} className="marquee-content" aria-hidden={copy === 1 ? true : undefined}>
              {ITEMS.map((item, i) => (
                <span key={i} className="marquee-item">
                  {item.text}
                  {i < ITEMS.length - 1 && <span className="marquee-sep" style={{ marginLeft: '2rem' }}>·</span>}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <button
        onClick={dismiss}
        className="flex-shrink-0 w-8 h-full flex items-center justify-center text-gray-600 hover:text-yellow-400 transition-colors text-xl leading-none"
        aria-label="Close banner"
      >
        ×
      </button>
    </div>
  )
}
