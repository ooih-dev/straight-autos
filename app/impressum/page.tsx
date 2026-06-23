import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: { absolute: 'Impressum | Straight Autos' },
  description: 'Impressum von Straight Autos by Gypsynando. Pflichtangaben nach §5 TMG.',
  robots: { index: false },
}

export default function ImpressumPage() {
  return (
    <div className="min-h-screen py-16 px-4" style={{ background: '#0a0a0a' }}>
      <div className="max-w-3xl mx-auto">
        <nav className="text-xs text-gray-600 mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-yellow-400 transition-colors">Home</Link>
          <span>/</span>
          <span>Impressum</span>
        </nav>

        <h1 className="font-black italic uppercase text-white text-3xl mb-10">
          Impressum
        </h1>

        <div className="space-y-8 text-gray-300 text-sm leading-relaxed">
          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              Angaben gemäß § 5 TMG
            </h2>
            <p>Straight Autos by Gypsynando</p>
            <p>Worms, Rheinland-Pfalz</p>
            <p>Deutschland</p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              Kontakt
            </h2>
            <p>Telegram: <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors" style={{ color: '#0088cc' }}>@straightnando</a></p>
            <p>E-Mail: <a href="mailto:straightautos@proton.me" className="hover:text-yellow-400 transition-colors" style={{ color: '#E0B23A' }}>straightautos@proton.me</a></p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              Hinweis zu Inhalten
            </h2>
            <p>
              Alle auf dieser Website angebotenen Produkte (Cannabissamen) werden ausschließlich als Sammlerobjekte verkauft.
              Der Kauf, Besitz und Anbau von Cannabispflanzen kann je nach Land illegal sein.
              Bitte informiere dich über die in deinem Land geltenden Gesetze. Diese Website richtet sich ausschließlich an Personen ab 18 Jahren.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              Haftung für Inhalte
            </h2>
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
              Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.
            </p>
          </section>

          <section className="rounded-xl p-6" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <h2 className="font-black uppercase text-white text-base mb-4" style={{ color: '#E0B23A' }}>
              Urheberrecht
            </h2>
            <p>
              Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht.
              Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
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
