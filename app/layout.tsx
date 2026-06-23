import type { Metadata } from 'next'
import { Barlow_Condensed } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AgeGate from '@/components/AgeGate'
import ChatBot from '@/components/ChatBot'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import { CartProvider } from '@/lib/cart-context'
import AuthSessionProvider from '@/components/AuthSessionProvider'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Straight Autos – Premium Autoflower Samen | Straight Genetics International',
    template: '%s | Straight Autos',
  },
  description: 'Premium Autoflower Cannabis Samen von Gypsynando. 17 exklusive Sorten, Limited Drops, persönliche Grow-Begleitung. Straight Genetics International. Autoflower Seeds kaufen.',
  keywords: 'autoflower samen kaufen, cannabis samen kaufen, autoflower seeds, feminisierte samen, premium genetik, straight autos, gypsynando, grow begleitung, limited drops, straight genetics, autoflower seeds buy, cannabis seeds germany, autoflower anbauen anfänger, grow hilfe deutschland, ruderalis genetik, ertrag steigern autoflower, cannabis anbau tipps, autoflower indoor outdoor, autoflower samen österreich schweiz',
  metadataBase: new URL('https://straight-autos.vercel.app'),
  alternates: {
    canonical: 'https://straight-autos.vercel.app',
    languages: {
      'de': 'https://straight-autos.vercel.app',
      'en': 'https://straight-autos.vercel.app/en',
      'es': 'https://straight-autos.vercel.app/es',
      'fr': 'https://straight-autos.vercel.app/fr',
      'ru': 'https://straight-autos.vercel.app/ru',
      'x-default': 'https://straight-autos.vercel.app',
    },
  },
  icons: {
    icon: '/real-logo-v2.jpg',
    apple: '/real-logo-v2.jpg',
  },
  openGraph: {
    title: 'Straight Autos – Premium Autoflower Samen | Limited Drops',
    description: 'Premium Autoflower Cannabis Samen, 17 exklusive Sorten, Limited Drops, persönliche Grow-Begleitung von Gypsynando. International.',
    type: 'website',
    locale: 'de_DE',
    siteName: 'Straight Autos',
    url: 'https://straight-autos.vercel.app',
    images: [
      {
        url: 'https://straight-autos.vercel.app/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Straight Autos – Premium Autoflower Genetics by Gypsynando',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Straight Autos – Premium Autoflower Samen | Limited Drops',
    description: 'Premium Autoflower Cannabis Samen von Gypsynando. 17 exklusive Sorten, Limited Drops, Grow-Begleitung.',
    images: ['https://straight-autos.vercel.app/og-image.jpg'],
  },
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Straight Autos',
  url: 'https://straight-autos.vercel.app',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://straight-autos.vercel.app/sorten?q={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Straight Autos',
  alternateName: 'Straight Genetics International',
  url: 'https://straight-autos.vercel.app',
  logo: {
    '@type': 'ImageObject',
    url: 'https://straight-autos.vercel.app/real-logo-v2.jpg',
  },
  description: 'Premium Autoflower Cannabis Samen von Gypsynando. 17 exklusive Sorten, Limited Drops, persönliche Grow-Begleitung und Community. International.',
  foundingDate: '2024',
  founder: {
    '@type': 'Person',
    name: 'Gypsynando',
    url: 'https://straight-autos.vercel.app/about',
    sameAs: ['https://www.instagram.com/straightautos_gypsynando', 'https://t.me/straightnando'],
  },
  sameAs: [
    'https://www.instagram.com/straightautos_gypsynando',
    'https://t.me/straightnando',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '600',
    bestRating: '5',
    worstRating: '1',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={barlowCondensed.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <AuthSessionProvider>
          <CartProvider>
            <AnnouncementBanner />
            <AgeGate />
            <Navbar />
            <main style={{ paddingTop: 'calc(var(--banner-h, 32px) + 68px)', transition: 'padding-top 0.3s ease' }}>
              {children}
            </main>
            <Footer />
            <ChatBot />
          </CartProvider>
        </AuthSessionProvider>
      </body>
    </html>
  )
}
