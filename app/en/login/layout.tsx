import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your Straight Autos account.',
  alternates: {
    canonical: `${BASE}/en/login`,
    languages: {
      de: `${BASE}/login`,
      en: `${BASE}/en/login`,
      'x-default': `${BASE}/login`,
    },
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
