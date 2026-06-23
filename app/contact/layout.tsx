import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Kontakt – Direkt zu Nando | Straight Autos' },
  description: 'Schreib Nando (Gypsynando) direkt per Telegram @straightnando oder Instagram @straightautos_gypsynando. Grow-Beratung, Bestellfragen, Community. Direkte Antworten, kein Bot.',
  keywords: 'straight autos kontakt, gypsynando, straightnando telegram, grow beratung kontakt',
  alternates: {
    canonical: 'https://straight-autos.vercel.app/contact',
    languages: {
      'de': 'https://straight-autos.vercel.app/contact',
      'en': 'https://straight-autos.vercel.app/en/contact',
      'x-default': 'https://straight-autos.vercel.app/contact',
    },
  },
  openGraph: {
    title: 'Kontakt – Direkt zu Nando (Gypsynando) | Straight Autos',
    description: 'Per Telegram @straightnando oder Instagram @straightautos_gypsynando, direkte Antworten, kein Bot.',
    url: 'https://straight-autos.vercel.app/contact',
    type: 'website',
    locale: 'de_DE',
    images: [{ url: 'https://straight-autos.vercel.app/real-logo-v2.jpg', width: 850, height: 1000, alt: 'Straight Autos – Kontakt' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kontakt – Direkt zu Nando | Straight Autos',
    description: 'Telegram @straightnando · Instagram @straightautos_gypsynando. Grow-Beratung & Bestellfragen.',
    images: ['https://straight-autos.vercel.app/real-logo-v2.jpg'],
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
