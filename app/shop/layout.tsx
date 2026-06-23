import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Shop – Merch & Grow Equipment | Straight Autos' },
  description: 'Straight Autos Shop: Merch & Streetwear von Gypsynando + Grow Equipment (LED, Zelte, Komplett-Sets). Alles für deinen Grow und Lifestyle.',
  keywords: 'straight autos merch, grow equipment kaufen, grow zelt set, led lampe grow, grinder cannabis, rolling tray, grow starter set',
  alternates: {
    canonical: `${BASE}/shop`,
    languages: { 'de': `${BASE}/shop`, 'en': `${BASE}/en/shop`, 'es': `${BASE}/es/shop`, 'fr': `${BASE}/fr/shop`, 'x-default': `${BASE}/shop` },
  },
  openGraph: {
    title: 'Straight Autos Shop – Merch & Grow Equipment',
    description: 'Merch von Gypsynando + Grow Equipment (LED, Zelte, Komplettsets) – alles für deinen Grow und Lifestyle.',
    url: `${BASE}/shop`,
    type: 'website',
    locale: 'de_DE',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos Shop' }],
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Shop', item: `${BASE}/shop` },
  ],
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {children}
    </>
  )
}
