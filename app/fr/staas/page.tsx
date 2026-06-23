import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Strain as a Service – Votre Propre Variété F1 | Straight Autos' },
  description: 'Strain as a Service par Gypsynando: votre propre variété F1 autoflower exclusive, créée de zéro. 8 mois, 3 niveaux, places limitées.',
  alternates: {
    canonical: `${BASE}/fr/staas`,
    languages: { 'de': `${BASE}/staas`, 'en': `${BASE}/en/staas`, 'fr': `${BASE}/fr/staas`, 'x-default': `${BASE}/staas` },
  },
}

export default function STaaSPageFR() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>STaaS · STRAIN AS A SERVICE</span>
        <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
          <span className="text-chrome block">VOTRE PROPRE</span>
          <span className="text-gold-gradient block">VARIÉTÉ F1</span>
        </h1>
        <p className="text-gray-400 text-base mb-12 max-w-xl mx-auto">
          Gypsynando crée votre propre variété F1 autoflower exclusive de zéro. Un projet de sélection de 8 mois avec une documentation complète et des droits de nom complets.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { name: 'Foundation', price: '€7.500 – €9.000', desc: 'Votre propre variété F1 avec mises à jour mensuelles, lot de graines F1 et certificat d\'authenticité.', highlight: false },
            { name: 'Signature ★', price: '€12.000 – €15.000', desc: 'Service complet de sélection F1. Emplacement exclusif garanti, lot de graines étendu, droits de nom complets.', highlight: true },
            { name: 'Heritage / Fondateur', price: '€18.000 – €25.000', desc: 'Ultra-limité 1-3 places par an. Pour collectionneurs et investisseurs.', highlight: false },
          ].map((t) => (
            <div key={t.name} className="p-6 rounded-2xl"
              style={{ background: t.highlight ? 'rgba(224,178,58,0.07)' : '#111', border: `1px solid ${t.highlight ? '#E0B23A' : '#1a1a1a'}` }}>
              <h3 className="font-black uppercase text-lg mb-2" style={{ color: '#E0B23A' }}>{t.name}</h3>
              <p className="font-black text-xl mb-3 text-white">{t.price}</p>
              <p className="text-sm text-gray-400">{t.desc}</p>
            </div>
          ))}
        </div>
        <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
          className="btn-gold px-12 py-4 rounded-xl font-black uppercase text-sm inline-block">
          Demander une Place via Discord →
        </a>
      </div>
    </div>
  )
}
