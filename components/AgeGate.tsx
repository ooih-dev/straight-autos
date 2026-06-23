'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Logo from './Logo'

function getLocale(pathname: string): string {
  if (pathname.startsWith('/en/') || pathname === '/en') return 'en'
  if (pathname.startsWith('/es/') || pathname === '/es') return 'es'
  if (pathname.startsWith('/fr/') || pathname === '/fr') return 'fr'
  if (pathname.startsWith('/ru/') || pathname === '/ru') return 'ru'
  return 'de'
}

const T = {
  de: {
    title: 'Altersverifikation',
    body: 'Du musst mindestens 18 Jahre alt sein, um diese Website zu betreten.',
    confirm: 'Ich bin 18+',
    deny: 'Unter 18',
    disclaimer: 'Seeds are sold as souvenirs for collection purposes only. Samen werden ausschließlich als Sammlerobjekte verkauft.',
  },
  en: {
    title: 'Age Verification',
    body: 'You must be at least 18 years old to enter this website.',
    confirm: 'I am 18+',
    deny: 'Under 18',
    disclaimer: 'Seeds are sold as souvenirs for collection purposes only. The purchase, possession and cultivation of cannabis seeds may be illegal in certain countries.',
  },
  es: {
    title: 'Verificación de Edad',
    body: 'Debes tener al menos 18 años para acceder a este sitio web.',
    confirm: 'Tengo 18+',
    deny: 'Menor de 18',
    disclaimer: 'Las semillas se venden únicamente como artículos de colección. El cultivo puede ser ilegal en tu país.',
  },
  fr: {
    title: 'Vérification d\'Âge',
    body: 'Vous devez avoir au moins 18 ans pour accéder à ce site.',
    confirm: 'J\'ai 18+',
    deny: 'Moins de 18',
    disclaimer: 'Les graines sont vendues uniquement comme articles de collection. La culture peut être illégale dans votre pays.',
  },
  ru: {
    title: 'Проверка возраста',
    body: 'Вам должно быть не менее 18 лет для входа на сайт.',
    confirm: 'Мне 18+',
    deny: 'До 18',
    disclaimer: 'Семена продаются исключительно как коллекционные предметы. Выращивание может быть незаконным в вашей стране.',
  },
}

export default function AgeGate() {
  const [show, setShow] = useState(false)
  const pathname = usePathname()
  const locale = getLocale(pathname) as keyof typeof T
  const t = T[locale] ?? T.de

  useEffect(() => {
    const confirmed = sessionStorage.getItem('age-confirmed')
    if (!confirmed) setShow(true)
  }, [])

  const confirm = () => {
    sessionStorage.setItem('age-confirmed', '1')
    setShow(false)
  }

  const deny = () => {
    window.location.href = 'https://www.google.com'
  }

  if (!show) return null

  return (
    <div className="age-overlay">
      <div className="text-center px-6 max-w-md">
        <div className="text-6xl mb-4 opacity-20 select-none">🌿</div>

        <Logo size={100} className="mx-auto mb-6" />

        <div
          className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 font-black text-3xl"
          style={{ background: 'rgba(224,178,58,0.15)', border: '2px solid #E0B23A', color: '#E0B23A' }}
        >
          18+
        </div>

        <h2 className="font-black italic text-3xl uppercase mb-3 text-white">
          {t.title}
        </h2>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          <strong className="text-white">18+</strong> — {t.body}
        </p>

        <div className="flex gap-3 justify-center mb-6">
          <button
            onClick={confirm}
            className="btn-gold px-8 py-3 rounded-lg font-black uppercase text-sm"
          >
            {t.confirm}
          </button>
          <button
            onClick={deny}
            className="btn-outline-gold px-8 py-3 rounded-lg font-black uppercase text-sm"
          >
            {t.deny}
          </button>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed">
          {t.disclaimer}
        </p>
      </div>
    </div>
  )
}
