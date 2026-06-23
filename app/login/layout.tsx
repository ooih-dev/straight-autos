import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: 'Anmelden',
  description: 'Melde dich bei deinem Straight Autos Konto an.',
  alternates: {
    canonical: `${BASE}/login`,
    languages: {
      de: `${BASE}/login`,
      en: `${BASE}/en/login`,
      es: `${BASE}/es/login`,
      fr: `${BASE}/fr/login`,
      ru: `${BASE}/ru/login`,
      'x-default': `${BASE}/login`,
    },
  },
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children
}
