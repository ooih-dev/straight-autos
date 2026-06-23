import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: { absolute: 'AGB – Allgemeine Geschäftsbedingungen | Straight Autos' },
  description: 'Allgemeine Geschäftsbedingungen von Straight Autos by Gypsynando.',
  robots: { index: false },
}

export default function AGBPage() {
  return (
    <div className="min-h-screen py-16 px-4" style={{ background: '#0a0a0a' }}>
      <div className="max-w-3xl mx-auto">
        <nav className="text-xs text-gray-600 mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-yellow-400 transition-colors">Home</Link>
          <span>/</span>
          <span>AGB</span>
        </nav>

        <h1 className="font-black italic uppercase text-white text-3xl mb-10">
          Allgemeine Geschäftsbedingungen
        </h1>

        <div className="space-y-8 text-gray-300 text-sm leading-relaxed">
          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              1. Geltungsbereich
            </h2>
            <p>
              Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Bestellungen, die über straight-autos.vercel.app oder direkt per Telegram bei Straight Autos by Gypsynando (nachfolgend "Anbieter") aufgegeben werden.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              2. Produktbeschreibung und Zweck
            </h2>
            <p className="mb-3">
              Alle auf dieser Website angebotenen Cannabissamen werden ausschließlich als Sammlerobjekte verkauft.
              Sie sind nicht zum Anbau bestimmt. / All cannabis seeds sold on this website are intended for collection purposes only. Not for cultivation.
            </p>
            <p className="text-gray-500">
              Es liegt in der alleinigen Verantwortung des Käufers, sich über die Gesetze und Vorschriften in seinem Land zu informieren und diese zu befolgen.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              3. Vertragsschluss
            </h2>
            <p>
              Eine Bestellung erfolgt über das Bestellformular auf dieser Website oder direkt per Telegram (@straightnando).
              Die Auftragsbestätigung durch den Anbieter per Telegram gilt als Annahme des Angebots und damit als Vertragsschluss.
              Der Anbieter behält sich vor, Bestellungen ohne Angabe von Gründen abzulehnen.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              4. Preise
            </h2>
            <p>
              Alle Preise verstehen sich in Euro, inklusive der gesetzlichen Mehrwertsteuer.
              Die angegebenen Preise sind Endpreise. Versandkosten werden im Checkout-Prozess ausgewiesen.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              5. Zahlung
            </h2>
            <p className="mb-3">Akzeptierte Zahlungsmethoden:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Banküberweisung (Vorkasse)</li>
              <li>SEPA-Lastschrift</li>
              <li>Kryptowährungen (auf Anfrage)</li>
            </ul>
            <p className="mt-3 text-gray-500">
              Die Zahlung erfolgt in Absprache mit dem Anbieter per Telegram. Der Versand der Ware erfolgt nach Zahlungseingang.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              6. Widerrufsrecht
            </h2>
            <p>
              Das gesetzliche Widerrufsrecht gilt für Verbraucher nach Maßgabe der §§ 355 ff. BGB.
              Ausnahmen bestehen bei Waren, die aus hygienischen Gründen oder nach Beschaffenheit für die Rückgabe nicht geeignet sind.
              Für Fragen zum Widerruf kontaktiere uns bitte direkt per Telegram oder E-Mail.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              7. Haftungsausschluss
            </h2>
            <p>
              Der Anbieter übernimmt keine Haftung für die Verwendung der verkauften Produkte entgegen den geltenden Gesetzen des Käuferlandes.
              Mit dem Kauf bestätigt der Käufer, dass er die gesetzlichen Bestimmungen seines Landes kennt und einhält.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              8. Anwendbares Recht
            </h2>
            <p>
              Es gilt deutsches Recht. Gerichtsstand ist, soweit gesetzlich zulässig, Worms.
            </p>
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
