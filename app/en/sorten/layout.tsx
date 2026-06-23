import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Buy Autoflower Strains – 32 Premium Cannabis Genetics | Straight Autos' },
  description: '32 premium autoflower cannabis strains by Gypsynando: OG Kush, Gorilla Skittlez, Gelato Auto, Northern Lights and more. Core Strains always available, Drops, plus 5 Coming Soon releases. Buy seeds online.',
  keywords: 'buy autoflower strains, autoflower seeds online, gorilla skittlez auto seeds, gelato autoflower seeds, lemon cherry gelato seeds, premium cannabis genetics, limited drop strains, feminized autoflower seeds, straight autos strains',
  alternates: {
    canonical: `${BASE}/en/sorten`,
    languages: {
      'de': `${BASE}/sorten`,
      'en': `${BASE}/en/sorten`,
      'es': `${BASE}/es/sorten`,
      'fr': `${BASE}/fr/sorten`,
      'ru': `${BASE}/ru/sorten`,
      'x-default': `${BASE}/sorten`,
    },
  },
  openGraph: {
    title: 'Autoflower Strains – 32 Premium Genetics | Straight Autos',
    description: '32 exclusive autoflower strains by Gypsynando. Core Strains, Limited Drops, plus 5 Coming Soon releases. OG Kush, Gorilla Skittlez, Gelato & more.',
    url: `${BASE}/en/sorten`,
    type: 'website',
    locale: 'en_GB',
    siteName: 'Straight Autos',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos – 17 Premium Autoflower Strains' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buy Autoflower Strains – 32 Premium Genetics | Straight Autos',
    description: '32 premium autoflower strains: Core Strains always available, Limited Drops, 5 Coming Soon. OG Kush, Gorilla Skittlez, Gelato & more.',
    images: [`${BASE}/og-image.jpg`],
  },
}

export default function EnSortenLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
