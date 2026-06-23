import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Privacy Policy – Straight Autos' },
  alternates: {
    canonical: `${BASE}/en/datenschutz`,
    languages: { 'de': `${BASE}/datenschutz`, 'en': `${BASE}/en/datenschutz`, 'x-default': `${BASE}/datenschutz` },
  },
}

export default function DatenschutzPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-3xl mx-auto px-4 py-24">
        <h1 className="font-black italic uppercase text-4xl mb-12" style={{ color: '#E0B23A' }}>Privacy Policy</h1>
        <div className="space-y-6 text-sm text-gray-400 leading-relaxed">
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">1. Data controller</h2>
            <p>Gypsynando / Straight Autos, Worms, Germany. Contact: @straightnando (Telegram), discord.gg/8nQCZUDqX</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">2. Data collected</h2>
            <p>When placing an order, the following data is collected: name, email address, shipping address, and optionally phone/Telegram/Discord username. This data is used exclusively for order processing.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">3. Local storage</h2>
            <p>The website uses localStorage and sessionStorage for functional purposes: shopping cart contents, membership status, age verification, and banner dismissal. No tracking cookies are used.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">4. Hosting</h2>
            <p>This website is hosted on Vercel (vercel.com). Vercel may process server logs including IP addresses in accordance with their privacy policy.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">5. Data storage and deletion</h2>
            <p>Order data is stored for the duration required by German tax law (10 years). You can request deletion of your data at any time by contacting us via Discord or Telegram.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">6. Your rights</h2>
            <p>You have the right to information, correction, deletion and portability of your data. Contact: @straightnando (Telegram) or discord.gg/8nQCZUDqX</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">7. Applicable law</h2>
            <p>German data protection law (DSGVO/GDPR) applies. Last updated: 2026.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
