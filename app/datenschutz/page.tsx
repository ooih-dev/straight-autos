import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: { absolute: 'Datenschutzerklärung | Straight Autos' },
  description: 'Datenschutzerklärung von Straight Autos by Gypsynando. Informationen zum Umgang mit deinen Daten.',
  robots: { index: false },
}

export default function DatenschutzPage() {
  return (
    <div className="min-h-screen py-16 px-4" style={{ background: '#0a0a0a' }}>
      <div className="max-w-3xl mx-auto">
        <nav className="text-xs text-gray-600 mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-yellow-400 transition-colors">Home</Link>
          <span>/</span>
          <span>Datenschutz</span>
        </nav>

        <h1 className="font-black italic uppercase text-white text-3xl mb-10">
          Datenschutz&shy;erklärung
        </h1>

        <div className="space-y-8 text-gray-300 text-sm leading-relaxed">
          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              1. Verantwortlicher
            </h2>
            <p>
              Verantwortlich im Sinne der DSGVO ist: Straight Autos by Gypsynando, Worms, Deutschland.
              Kontakt: <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors" style={{ color: '#0088cc' }}>@straightnando</a> ·{' '}
              <a href="mailto:straightautos@proton.me" className="hover:text-yellow-400 transition-colors" style={{ color: '#E0B23A' }}>straightautos@proton.me</a>
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              2. Erhobene Daten
            </h2>
            <p className="mb-3">
              Wir erheben nur Daten, die du uns aktiv mitteilst, zum Beispiel im Rahmen einer Bestellung oder Anfrage:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Name und Lieferadresse (bei Bestellung)</li>
              <li>E-Mail-Adresse (bei Kontaktaufnahme oder Bestellung)</li>
              <li>Telegram-Handle (wenn du uns auf Telegram schreibst)</li>
            </ul>
            <p className="mt-3 text-gray-500">
              Beim Besuch dieser Website werden keine Tracking-Cookies gesetzt und keine Analyse-Tools verwendet. Der Warenkorb wird ausschließlich lokal in deinem Browser (localStorage) gespeichert.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              3. Zweck der Datenverarbeitung
            </h2>
            <p>
              Deine Daten werden ausschließlich zur Abwicklung deiner Bestellung und zur Kommunikation mit dir verwendet.
              Wir geben deine Daten nicht an Dritte weiter, außer soweit dies zur Erfüllung des Vertrages erforderlich ist (z. B. Versanddienstleister).
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              4. Speicherdauer
            </h2>
            <p>
              Wir speichern deine Daten nur so lange, wie es für die Abwicklung deiner Bestellung und die gesetzlichen Aufbewahrungsfristen erforderlich ist.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              5. Deine Rechte
            </h2>
            <p className="mb-3">Du hast das Recht auf:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)</li>
              <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
              <li>Löschung deiner Daten (Art. 17 DSGVO)</li>
              <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
            </ul>
            <p className="mt-3">
              Für Anfragen wende dich bitte an:{' '}
              <a href="mailto:straightautos@proton.me" className="hover:text-yellow-400 transition-colors" style={{ color: '#E0B23A' }}>straightautos@proton.me</a>
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              6. Externe Links (Telegram, Instagram)
            </h2>
            <p>
              Diese Website enthält Links zu externen Diensten (Telegram, Instagram). Für den Datenschutz auf diesen Plattformen sind die jeweiligen Betreiber verantwortlich. Wenn du auf Telegram oder Instagram mit uns kommunizierst, gelten die Datenschutzbestimmungen dieser Anbieter.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              7. Beschwerderecht
            </h2>
            <p>
              Du hast das Recht, dich bei einer Datenschutzaufsichtsbehörde zu beschweren. In Rheinland-Pfalz ist das der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Rheinland-Pfalz.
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
