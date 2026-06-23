import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Merch & Gear – Straight Autos Streetwear | Trikot, Basketball-Jersey & Smoking-Gear' },
  description: 'Straight Autos Merch Shop: Trikot, Basketball-Jersey, Clipper-Feuerzeug, Grinder, King Size Slim Papers und Rolling Tray im schwarz-gold Look. Offizielles StraightAutos & gypsynando Streetwear. Ab 120€ Bestellwert: Gratis Merch inklusive.',
  keywords: 'straight autos merch, gypsynando streetwear, straight autos trikot, basketball jersey gypsynando, straight autos grinder, papers rolling tray, clipper feuerzeug, straight autos shop, cannabis gear',
  alternates: {
    canonical: `${BASE}/merch`,
    languages: {
      'de': `${BASE}/merch`,
      'en': `${BASE}/en/merch`,
      'es': `${BASE}/es/merch`,
      'fr': `${BASE}/fr/merch`,
      'ru': `${BASE}/ru/merch`,
      'x-default': `${BASE}/merch`,
    },
  },
  openGraph: {
    title: 'Merch & Gear – Straight Autos Streetwear & Zubehör',
    description: 'Offizielles Straight Autos Merch: Trikot, Basketball-Jersey & Smoking-Gear im schwarz-gold Look. Gratis Merch ab 120€ Bestellwert.',
    url: `${BASE}/merch`,
    type: 'website',
    locale: 'de_DE',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos Merch – Offizielles Streetwear & Gear' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Merch & Gear – Straight Autos Streetwear & Zubehör',
    description: 'Trikot, Basketball-Jersey & Smoking-Gear von Straight Autos. Gratis Merch ab 120€.',
    images: [`${BASE}/og-image.jpg`],
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Merch & Gear', item: `${BASE}/merch` },
  ],
}

const merchProductsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Straight Autos Merch Collection',
  description: 'Offizielles Streetwear & Smoking-Gear von StraightAutos und gypsynando',
  url: `${BASE}/merch`,
  numberOfItems: 6,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'Product',
        name: 'Straight Autos Trikot',
        description: 'Breathable Performance-Trikot im schwarz-gold Look. Branded "StraightAutos".',
        brand: { '@type': 'Brand', name: 'Straight Autos' },
        sku: 'merch-trikot',
        image: `${BASE}/merch/trikot.jpg`,
        offers: { '@type': 'Offer', priceCurrency: 'EUR', price: '49.90', availability: 'https://schema.org/InStock', seller: { '@type': 'Organization', name: 'Straight Autos' } },
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'Product',
        name: 'Basketball-Jersey gypsynando',
        description: 'Streetstyle Basketball-Jersey, locker und leicht. Branded "gypsynando".',
        brand: { '@type': 'Brand', name: 'gypsynando' },
        sku: 'merch-basketball-shirt',
        image: `${BASE}/merch/basketball.jpg`,
        offers: { '@type': 'Offer', priceCurrency: 'EUR', price: '39.90', availability: 'https://schema.org/InStock', seller: { '@type': 'Organization', name: 'Straight Autos' } },
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'Product',
        name: 'Clipper-Feuerzeug',
        description: 'Original Clipper mit Top-Logo. Nachfüllbar, robuster Flint-Mechanismus, der Klassiker unter den Grower-Feuerzeugen.',
        brand: { '@type': 'Brand', name: 'Straight Autos' },
        sku: 'merch-feuerzeug',
        image: `${BASE}/merch/clipper.webp`,
        offers: { '@type': 'Offer', priceCurrency: 'EUR', price: '2.95', availability: 'https://schema.org/InStock', seller: { '@type': 'Organization', name: 'Straight Autos' } },
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': 'Product',
        name: 'Premium Grinder',
        description: '4-teiliger Premium Grinder mit eingraviertem Straight Autos Logo. Inkl. Pollensieb (Kief-Catcher) – kein Staub geht verloren.',
        brand: { '@type': 'Brand', name: 'Straight Autos' },
        sku: 'merch-grinder',
        image: `${BASE}/merch/grinder.jpg`,
        offers: { '@type': 'Offer', priceCurrency: 'EUR', price: '9.95', availability: 'https://schema.org/InStock', seller: { '@type': 'Organization', name: 'Straight Autos' } },
      },
    },
    {
      '@type': 'ListItem',
      position: 5,
      item: {
        '@type': 'Product',
        name: 'King Size Slim Papers inkl. Tips',
        description: 'King Size Slim Papers mit echtem Straight Autos Branding. Tips inklusive, 10 Heftchen pro Pack.',
        brand: { '@type': 'Brand', name: 'Straight Autos' },
        sku: 'merch-papers',
        image: `${BASE}/merch/papers.webp`,
        offers: { '@type': 'Offer', priceCurrency: 'EUR', price: '1.95', availability: 'https://schema.org/InStock', seller: { '@type': 'Organization', name: 'Straight Autos' } },
      },
    },
    {
      '@type': 'ListItem',
      position: 6,
      item: {
        '@type': 'Product',
        name: 'Rolling Tray gypsynando',
        description: 'Medium Rolling Tray aus beschichtetem Metall, schwarz-gold Design.',
        brand: { '@type': 'Brand', name: 'gypsynando' },
        sku: 'merch-rolling-tray',
        image: `${BASE}/merch/rolling_tray.jpg`,
        offers: { '@type': 'Offer', priceCurrency: 'EUR', price: '4.95', availability: 'https://schema.org/InStock', seller: { '@type': 'Organization', name: 'Straight Autos' } },
      },
    },
  ],
}

export default function MerchLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(merchProductsJsonLd) }} />
      {children}
    </>
  )
}
