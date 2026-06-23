import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Legal Notice / Imprint – Straight Autos' },
  alternates: {
    canonical: `${BASE}/en/impressum`,
    languages: { 'de': `${BASE}/impressum`, 'en': `${BASE}/en/impressum`, 'x-default': `${BASE}/impressum` },
  },
}

export default function ImpressumPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-3xl mx-auto px-4 py-24">
        <h1 className="font-black italic uppercase text-4xl mb-12" style={{ color: '#E0B23A' }}>Legal Notice</h1>
        <div className="space-y-6 text-sm text-gray-400 leading-relaxed">
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">Responsible for content</h2>
            <p>Gypsynando (Nando)<br />Straight Autos / Straight Genetics International<br />Worms, Germany</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">Contact</h2>
            <p>Instagram: @straightautos_gypsynando<br />Telegram: @straightnando<br />Discord: discord.gg/8nQCZUDqX</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">Disclaimer</h2>
            <p>Seeds are sold exclusively as collector&apos;s items for collection purposes only. The cultivation of cannabis seeds may be illegal in certain countries. The customer is responsible for compliance with local laws.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">Copyright</h2>
            <p>All content on this website (texts, images, logos) is the intellectual property of Straight Autos / Gypsynando and may not be reproduced without permission.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
