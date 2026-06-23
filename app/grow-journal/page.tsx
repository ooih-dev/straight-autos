import Link from 'next/link'

export const metadata = {
  title: { absolute: 'Autoflower Grow Journal – Community Berichte & Erfahrungen | Straight Autos' },
  description: 'Das Straight Autos Grow Journal. Autoflower Grow-Berichte, Dokumentationen und Erfahrungen aus der Community. Tipps, Wissenswertes und echte Grow-Geschichten.',
  keywords: 'autoflower grow journal, cannabis grow berichte, grow erfahrungen, straight autos community journal',
  alternates: { canonical: 'https://straight-autos.vercel.app/grow-journal' },
  openGraph: {
    title: 'Autoflower Grow Journal – Community Berichte | Straight Autos',
    description: 'Grow-Berichte, Dokumentationen und Erfahrungen aus der Straight Autos Community. Echte Tipps, echte Grower.',
    url: 'https://straight-autos.vercel.app/grow-journal',
    type: 'website',
    locale: 'de_DE',
    images: [{ url: 'https://straight-autos.vercel.app/real-logo-v2.jpg', width: 850, height: 1000, alt: 'Straight Autos Grow Journal' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Autoflower Grow Journal | Straight Autos Community',
    description: 'Community Grow-Berichte und Erfahrungen. Tipps und echte Geschichten von Straight Autos Growern.',
    images: ['https://straight-autos.vercel.app/real-logo-v2.jpg'],
  },
}

const posts = [
  {
    title: 'Gorilla Skittlez Auto – Woche 6 Update',
    autor: 'NandoGrows',
    datum: '15. Juni 2026',
    woche: 'Woche 6',
    tags: ['Gorilla Skittlez', 'Indoor', 'LED'],
    preview: 'Die Gorilla Skittlez zeigt nach 6 Wochen starke Blütenentwicklung. VPD bei 1.1 kPa, Temperatur 23°C, alles im grünen Bereich. Die Terpene kommen schon jetzt intensiv durch...',
    stat: { ertrag: 'Prognose: ~450g/m²', thc: '22-25%', wochen: 'Woche 6/10' },
  },
  {
    title: 'Gelato Auto Indoor Grow – Kompletter Bericht',
    autor: 'GrowMaster_RLP',
    datum: '3. Juni 2026',
    woche: 'Abschluss',
    tags: ['Gelato', 'Coco', 'Hydroponics'],
    preview: 'Mein erster Gelato Auto Run ist abgeschlossen. 487g/m² unter 600W LED, deutlich über meinen Erwartungen. Die Creme-Aromen waren beim Dry/Cure intensiv...',
    stat: { ertrag: '487g/m² erzielt', thc: '23%', wochen: '9 Wochen' },
  },
  {
    title: 'Rainbow Sherbet Auto – Community Grow #1',
    autor: 'StraightFan_HH',
    datum: '1. Juni 2026',
    woche: 'Abschluss',
    tags: ['Rainbow Sherbet', 'Outdoor', 'Balkon'],
    preview: 'Balkon-Grow abgeschlossen! Rainbow Sherbet Auto hat mich auf dem Balkon von Hamburg begeistert. Trotz suboptimaler Außenbedingungen eine tolle Pflanze...',
    stat: { ertrag: '65g/Pflanze', thc: '21%', wochen: '9 Wochen' },
  },
]

export default function GrowJournalPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      {/* Hero */}
      <section
        className="py-20 px-4"
        style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0a0a0a 100%)' }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: '#E0B23A' }}>Community</div>
          <h1 className="font-black italic uppercase text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.05 }}>
            Grow <span className="text-gold-gradient">Journal</span>
          </h1>
          <p className="text-gray-400 leading-relaxed max-w-xl mx-auto">
            Echte Grows. Echte Ergebnisse. Community-Berichte direkt von Sammlern und Growern, die unsere Genetiken nutzen.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 mb-10">
            {posts.map(post => (
              <div
                key={post.title}
                className="rounded-2xl p-6 card-dark cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex gap-2 mb-2">
                      {post.tags.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded text-xs font-bold text-black" style={{ background: '#E0B23A', fontSize: '10px' }}>{t}</span>
                      ))}
                    </div>
                    <h2 className="font-black text-white text-lg leading-tight mb-1">{post.title}</h2>
                    <div className="flex gap-3 text-xs text-gray-500">
                      <span>von {post.autor}</span>
                      <span>·</span>
                      <span>{post.datum}</span>
                      <span>·</span>
                      <span style={{ color: '#E0B23A' }}>{post.woche}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{post.preview}</p>
                <div className="grid grid-cols-3 gap-3 pt-4" style={{ borderTop: '1px solid #2a2a2a' }}>
                  {Object.entries(post.stat).map(([k, v]) => (
                    <div key={k} className="text-center">
                      <div className="font-black text-sm text-white">{v}</div>
                      <div className="text-xs text-gray-600 uppercase tracking-wider">{k}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Coming soon notice */}
          <div className="rounded-2xl p-8 text-center" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
            <div className="text-4xl mb-4">📝</div>
            <h3 className="font-black uppercase text-white text-xl mb-2">Teile deinen Grow</h3>
            <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
              Nutzt du Straight Autos Genetik? Schick uns deinen Grow-Bericht, wir veröffentlichen ihn hier und du wirst Teil der Community.
            </p>
            <a
              href="https://t.me/straightnando"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-3 rounded-lg font-black uppercase text-sm inline-block"
            >
              Bericht einreichen
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
