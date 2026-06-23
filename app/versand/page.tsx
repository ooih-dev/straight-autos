import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: { absolute: 'Versand und Zahlung | Straight Autos' },
  description: 'Versandinfos und Zahlungsarten bei Straight Autos. Weltweiter Versand, diskrete Verpackung, Gratis-Seeds ab 35€.',
  robots: { index: true },
}

export default function VersandPage() {
  return (
    <div className="min-h-screen py-16 px-4" style={{ background: '#0a0a0a' }}>
      <div className="max-w-3xl mx-auto">
        <nav className="text-xs text-gray-600 mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-yellow-400 transition-colors">Home</Link>
          <span>/</span>
          <span>Versand und Zahlung</span>
        </nav>

        <h1 className="font-black italic uppercase text-white text-3xl mb-10">
          Versand und <span className="text-gold-gradient">Zahlung</span>
        </h1>

        <div className="space-y-8 text-gray-300 text-sm leading-relaxed">
          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              Versand
            </h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-lg flex-shrink-0">📦</span>
                <div>
                  <div className="font-bold text-white">Weltweiter Versand</div>
                  <div className="text-gray-400 text-xs mt-0.5">Wir versenden in alle Länder der Welt. Lieferzeit: 3 bis 7 Werktage (EU), 7 bis 14 Werktage (International).</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg flex-shrink-0">🔒</span>
                <div>
                  <div className="font-bold text-white">Diskrete Verpackung</div>
                  <div className="text-gray-400 text-xs mt-0.5">Alle Pakete werden neutral und diskret verpackt. Kein Hinweis auf den Inhalt auf der Verpackung.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg flex-shrink-0">🚚</span>
                <div>
                  <div className="font-bold text-white">Versandkosten</div>
                  <div className="text-gray-400 text-xs mt-0.5">Standard: 4,99 € pauschal. Ab 120 € Bestellwert: Gratis Versand freigeschaltet.</div>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              Gratis-Seed-Meilensteine
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {[
                { threshold: '35 €', reward: '1 Gratis Mystery Seed' },
                { threshold: '70 €', reward: '2 Gratis Mystery Seeds' },
                { threshold: '120 €', reward: '3 Seeds + Gratis Merch + Gratis Versand' },
              ].map(m => (
                <div key={m.threshold} className="rounded-lg p-3 text-center" style={{ background: '#1a1a0a', border: '1px solid rgba(224,178,58,0.2)' }}>
                  <div className="text-lg mb-1">🎁</div>
                  <div className="font-black text-xs" style={{ color: '#E0B23A' }}>ab {m.threshold}</div>
                  <div className="text-xs text-gray-500 mt-1" style={{ fontSize: '10px' }}>{m.reward}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              Zahlungsarten
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: '#1a1a1a' }}>
                <span className="text-xl">🏦</span>
                <div>
                  <div className="font-bold text-white text-sm">Banküberweisung (Vorkasse)</div>
                  <div className="text-gray-500 text-xs">Zahlung auf Rechnung nach Bestellbestätigung. Versand nach Eingang.</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: '#1a1a1a' }}>
                <span className="text-xl">💳</span>
                <div>
                  <div className="font-bold text-white text-sm">SEPA-Lastschrift</div>
                  <div className="text-gray-500 text-xs">Auf Anfrage per Telegram buchbar.</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: '#1a1a1a' }}>
                <span className="text-xl">₿</span>
                <div>
                  <div className="font-bold text-white text-sm">Kryptowährungen</div>
                  <div className="text-gray-500 text-xs">Bitcoin, Monero und weitere auf Anfrage per Telegram @straightnando.</div>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              Bestellablauf
            </h2>
            <ol className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <span className="font-black text-sm flex-shrink-0" style={{ color: '#E0B23A' }}>1.</span>
                <span>Sorten im Shop auswählen und in den Warenkorb legen.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-black text-sm flex-shrink-0" style={{ color: '#E0B23A' }}>2.</span>
                <span>Zur Kasse gehen, Lieferadresse und Zahlungsart wählen.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-black text-sm flex-shrink-0" style={{ color: '#E0B23A' }}>3.</span>
                <span>Bestellung aufgeben. Du erhältst eine Bestellreferenz.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-black text-sm flex-shrink-0" style={{ color: '#E0B23A' }}>4.</span>
                <span>Nando meldet sich per Telegram mit Zahlungsdetails und bestätigt den Versand.</span>
              </li>
            </ol>
            <div className="mt-4">
              <a
                href="https://t.me/straightnando"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-6 py-2.5 rounded-lg font-black uppercase text-xs inline-flex items-center gap-2"
              >
                Fragen? Direkt zu Nando auf Telegram
              </a>
            </div>
          </section>
        </div>

        <div className="mt-10">
          <Link href="/" className="text-sm font-bold hover:text-yellow-400 transition-colors" style={{ color: '#E0B23A' }}>
            ← Zurück zur Startseite
          </Link>
        </div>
      </div>
    </div>
  )
}
