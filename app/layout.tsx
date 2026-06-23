import type { Metadata } from 'next'
import { Barlow_Condensed } from 'next/font/google'
import './globals.css'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Straight Autos Masterclass – [PLATZHALTER Titel]',
  description: '[PLATZHALTER: Kurzbeschreibung der Masterclass für SEO, ca. 150 Zeichen]',
  metadataBase: new URL('https://straight-autos.vercel.app'),
  icons: {
    icon: '/real-logo-v2.jpg',
    apple: '/real-logo-v2.jpg',
  },
  openGraph: {
    title: 'Straight Autos Masterclass – [PLATZHALTER Titel]',
    description: '[PLATZHALTER OG Description]',
    type: 'website',
    locale: 'de_DE',
    siteName: 'Straight Autos',
    images: [
      {
        url: 'https://straight-autos.vercel.app/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Straight Autos Masterclass – Gypsynando',
      },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={barlowCondensed.variable}>
      <body>
        {children}
      </body>
    </html>
  )
}
