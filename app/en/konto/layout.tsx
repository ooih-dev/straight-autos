import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: 'My Account',
  description: 'Your Straight Autos account: profile, orders, founder status and more.',
  robots: { index: false },
  alternates: {
    canonical: `${BASE}/en/konto`,
    languages: {
      de: `${BASE}/konto`,
      en: `${BASE}/en/konto`,
      'x-default': `${BASE}/konto`,
    },
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
