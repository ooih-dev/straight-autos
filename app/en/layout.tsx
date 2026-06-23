import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  alternates: {
    languages: {
      'de': BASE,
      'en': `${BASE}/en`,
      'es': `${BASE}/es`,
      'fr': `${BASE}/fr`,
      'ru': `${BASE}/ru`,
      'x-default': BASE,
    },
  },
}

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Set HTML lang to English for this locale */}
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.setAttribute('lang','en')` }} />
      {children}
    </>
  )
}
