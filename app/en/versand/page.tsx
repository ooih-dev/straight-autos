import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Shipping & Payment – Straight Autos' },
  description: 'Straight Autos shipping information: worldwide shipping, free shipping from €120, free seeds from €35, and payment methods.',
  alternates: {
    canonical: `${BASE}/en/versand`,
    languages: { 'de': `${BASE}/versand`, 'en': `${BASE}/en/versand`, 'x-default': `${BASE}/versand` },
  },
}

export default function VersandPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-3xl mx-auto px-4 py-24">
        <h1 className="font-black italic uppercase text-4xl mb-12" style={{ color: '#E0B23A' }}>Shipping & Payment</h1>

        <div className="space-y-8">
          <section>
            <h2 className="font-black uppercase text-base mb-4 text-white">Shipping</h2>
            <div className="space-y-3 text-sm text-gray-400">
              <p>We ship worldwide. All orders are shipped discreetly.</p>
              <p><strong className="text-white">Free shipping:</strong> From €120 order value, shipping is always free.</p>
              <p><strong className="text-white">Shipping cost under €120:</strong> A flat shipping fee applies. The exact amount is communicated by Nando when confirming your order via Discord/Telegram.</p>
              <p><strong className="text-white">Processing time:</strong> 1-3 business days after payment confirmation.</p>
              <p><strong className="text-white">Delivery time:</strong> EU 2-7 business days, international 5-14 business days.</p>
            </div>
          </section>

          <section>
            <h2 className="font-black uppercase text-base mb-4 text-white">Free Seeds</h2>
            <div className="space-y-2 text-sm text-gray-400">
              <p>For every €35 in order value you receive 1 free mystery seed:</p>
              <p>• €35 = 1 free seed</p>
              <p>• €70 = 2 free seeds</p>
              <p>• €105 = 3 free seeds</p>
              <p>• <strong className="text-white">€120 = 3 free seeds + free merch + free shipping</strong></p>
            </div>
          </section>

          <section>
            <h2 className="font-black uppercase text-base mb-4 text-white">Payment Methods</h2>
            <div className="space-y-2 text-sm text-gray-400">
              <p>• Bank transfer (SEPA)</p>
              <p>• Cryptocurrency (BTC, ETH, USDT)</p>
              <p>Payment details are communicated by Nando after order submission via Discord/Telegram.</p>
            </div>
          </section>

          <section>
            <h2 className="font-black uppercase text-base mb-4 text-white">Important Note</h2>
            <p className="text-sm text-gray-400">
              Seeds are sold exclusively as collector&apos;s items (souvenirs). The purchase, possession and cultivation of cannabis seeds may be illegal in certain countries. Please inform yourself about the applicable laws in your country. The customer is responsible for compliance with local laws.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
