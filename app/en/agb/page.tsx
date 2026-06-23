import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Terms & Conditions – Straight Autos' },
  alternates: {
    canonical: `${BASE}/en/agb`,
    languages: { 'de': `${BASE}/agb`, 'en': `${BASE}/en/agb`, 'x-default': `${BASE}/agb` },
  },
}

export default function AGBPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-3xl mx-auto px-4 py-24">
        <h1 className="font-black italic uppercase text-4xl mb-12" style={{ color: '#E0B23A' }}>Terms & Conditions</h1>
        <div className="space-y-6 text-sm text-gray-400 leading-relaxed">
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">1. Scope</h2>
            <p>These Terms and Conditions apply to all orders placed via the Straight Autos website. By placing an order, the customer accepts these terms.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">2. Products</h2>
            <p>Seeds are sold exclusively as collector&apos;s items (souvenirs) for collection purposes only. They are not intended for cultivation. The customer is responsible for compliance with the laws applicable in their country.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">3. Age restriction</h2>
            <p>The website is exclusively accessible to persons aged 18 and over. By entering, the customer confirms their age of majority.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">4. Order processing</h2>
            <p>Orders are processed manually. After order submission, the seller (Gypsynando / Straight Autos) confirms the order and communicates payment details via Discord or Telegram. The contract is concluded upon written confirmation by the seller.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">5. Prices and payment</h2>
            <p>All prices are in EUR including statutory VAT. Accepted payment methods: bank transfer (SEPA) and cryptocurrency. Shipping costs are communicated individually.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">6. Shipping</h2>
            <p>Shipping is discreet and worldwide. Free shipping from €120 order value. Delivery times: EU 2-7 business days, international 5-14 business days.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">7. Right of withdrawal</h2>
            <p>Due to the nature of the goods, no right of withdrawal applies to seeds. Defective products will be replaced at the seller&apos;s discretion.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">8. Liability</h2>
            <p>Straight Autos accepts no liability for damage resulting from the unlawful cultivation or use of seeds. The customer uses the products at their own risk and under their own responsibility.</p>
          </section>
          <section>
            <h2 className="font-black uppercase text-base mb-3 text-white">9. Applicable law</h2>
            <p>German law applies. Place of jurisdiction is Worms, Germany.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
