import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Autoflower Sorten kaufen – 32 Premium Sorten | Straight Autos' },
  description: 'Alle 32 Straight Autos Autoflower Sorten: Core Strains dauerhaft verfügbar, Limited Drops in kleiner Stückzahl, 5 Coming-Soon-Drops. Gorilla Skittlez, Gelato Auto, OG Kush & mehr. Autoflower Samen kaufen.',
  keywords: 'autoflower sorten kaufen, autoflower samen kaufen, gorilla skittlez auto, gelato autoflower, lemon cherry gelato samen, cannabis sorten auswahl, straight autos sorten, premium autoflower genetik, limited drops cannabis, feminisierte autoflower samen',
  alternates: {
    canonical: `${BASE}/sorten`,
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
    title: 'Autoflower Sorten – 32 Premium Genetiken | Straight Autos',
    description: '32 exklusive Autoflower Sorten von Gypsynando: Gorilla Skittlez, Gelato Auto, OG Kush, Northern Lights und mehr. Core Strains + Drops + 5 Coming-Soon-Releases.',
    url: `${BASE}/sorten`,
    type: 'website',
    locale: 'de_DE',
    siteName: 'Straight Autos',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos – 27 Premium Autoflower Sorten' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Autoflower Sorten kaufen – 32 Sorten | Straight Autos',
    description: '32 Premium Autoflower Sorten: Core Strains dauerhaft verfügbar, Limited Drops, 5 Coming-Soon-Releases. Jetzt entdecken.',
    images: [`${BASE}/og-image.jpg`],
  },
}

const sortenJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Autoflower Sorten – 32 Premium Genetiken | Straight Autos',
  description: '32 exklusive Autoflower Cannabis Sorten von Gypsynando, darunter Core Strains, Limited Drops und 5 Coming-Soon-Releases.',
  url: `${BASE}/sorten`,
  publisher: {
    '@type': 'Organization',
    name: 'Straight Autos',
    url: BASE,
    logo: { '@type': 'ImageObject', url: `${BASE}/real-logo-v2.jpg` },
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Sorten', item: `${BASE}/sorten` },
    ],
  },
}

export default function SortenLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sortenJsonLd) }} />
      {children}
    </>
  )
}
