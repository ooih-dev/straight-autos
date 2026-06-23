import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: 'Mein Konto',
  description: 'Dein Straight Autos Konto: Profil, Bestellungen, Founder-Status und mehr.',
  robots: { index: false },
  alternates: {
    canonical: `${BASE}/konto`,
    languages: {
      de: `${BASE}/konto`,
      en: `${BASE}/en/konto`,
      es: `${BASE}/es/konto`,
      fr: `${BASE}/fr/konto`,
      ru: `${BASE}/ru/konto`,
      'x-default': `${BASE}/konto`,
    },
  },
}

export default function KontoLayout({ children }: { children: React.ReactNode }) {
  return children
}
