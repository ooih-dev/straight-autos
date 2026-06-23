import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Grow Equipment – LED, Tents, Complete Kits | Straight Autos' },
  description: 'Grow equipment by growers, for growers. LED grow lights 100–1000W, grow tents, exhaust sets, soil, nutrients and complete starter kits from €249. Free shipping over €120.',
  keywords: 'grow equipment buy, led grow light, grow tent, exhaust fan carbon filter, indoor grow kit, cannabis growing equipment, grow starter kit, straight autos equipment',
  alternates: {
    canonical: `${BASE}/en/equipment`,
    languages: {
      'de': `${BASE}/equipment`,
      'en': `${BASE}/en/equipment`,
      'x-default': `${BASE}/equipment`,
    },
  },
  openGraph: {
    title: 'Grow Equipment – Complete Kits & Individual Components | Straight Autos',
    description: 'LED grow lights, grow tents, exhaust sets, soil, nutrients. All matched together. Free shipping over €120.',
    url: `${BASE}/en/equipment`,
    type: 'website',
    locale: 'en_GB',
    images: [{ url: `${BASE}/real-logo-v2.jpg`, width: 850, height: 1000, alt: 'Straight Autos – Grow Equipment' }],
  },
}

export default function EnEquipmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
