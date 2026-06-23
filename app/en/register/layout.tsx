import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: 'Create Account',
  description: 'Create your free Straight Autos account and join the Straight Family.',
  alternates: {
    canonical: `${BASE}/en/register`,
    languages: {
      de: `${BASE}/register`,
      en: `${BASE}/en/register`,
      'x-default': `${BASE}/register`,
    },
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
