import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Merch & Streetwear – Straight Autos Official Store' },
  description: 'Straight Autos official merch: Snapback Cap, Sports Jersey, Premium Grinder, Clipper, Papers & Rolling Tray. Black-gold streetwear for the grow community. Free Snapback Cap on orders over €420.',
  alternates: {
    canonical: `${BASE}/en/merch`,
    languages: { 'de': `${BASE}/merch`, 'en': `${BASE}/en/merch`, 'x-default': `${BASE}/merch` },
  },
  openGraph: {
    title: 'Merch & Gear – Straight Autos Streetwear',
    description: 'Official Straight Autos merch. Black-gold premium streetwear for the grow community.',
    url: `${BASE}/en/merch`,
    type: 'website',
    locale: 'en_GB',
  },
}

export default function EnMerchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
