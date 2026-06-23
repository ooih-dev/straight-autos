import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: 'Registrieren',
  description: 'Erstelle dein kostenloses Straight Autos Konto und werde Teil der Straight-Family.',
  alternates: {
    canonical: `${BASE}/register`,
    languages: {
      de: `${BASE}/register`,
      en: `${BASE}/en/register`,
      es: `${BASE}/es/register`,
      fr: `${BASE}/fr/register`,
      ru: `${BASE}/ru/register`,
      'x-default': `${BASE}/register`,
    },
  },
}

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children
}
