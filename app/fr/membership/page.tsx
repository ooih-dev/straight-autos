import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Adhésion – Straight Autos Members | Avantages Exclusifs' },
  description: 'Adhésion Straight Autos dès 4,99€/mois: 2 graines bonus, 10% réduction, accès anticipé aux drops, Mystery Drops exclusifs.',
  alternates: {
    canonical: `${BASE}/fr/membership`,
    languages: { 'de': `${BASE}/membership`, 'en': `${BASE}/en/membership`, 'fr': `${BASE}/fr/membership`, 'x-default': `${BASE}/membership` },
  },
}

export default function MembershipPageFR() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>★ STRAIGHT AUTOS MEMBERS</span>
        <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
          <span className="text-chrome block">PLUS QU&apos;UNE</span>
          <span className="text-gold-gradient block">BOUTIQUE.</span>
        </h1>
        <p className="text-gray-400 text-base mb-12 max-w-xl mx-auto">
          Devenez membre de Straight Autos et débloquez des avantages exclusifs. Des vrais bénéfices pour ceux qui cultivent sérieusement.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            { icon: '🎁', title: '2 Graines Bonus', desc: 'À chaque commande, sélectionnées personnellement par Nando.' },
            { icon: '💰', title: '10% Réduction', desc: 'Sur toutes les graines de la boutique, à chaque commande.' },
            { icon: '⚡', title: 'Accès Anticipé', desc: '24 heures avant tout le monde sur les nouveaux drops.' },
            { icon: '🎲', title: 'Mystery Drops', desc: 'Drops exclusifs membres avec des génétiques introuvables ailleurs.' },
            { icon: '📚', title: 'Contenu Exclusif', desc: 'Notes de culture de Nando, analyses génétiques et masterclass.' },
            { icon: '🤝', title: 'Inner Circle', desc: 'Accès direct à Nando et à la communauté principale.' },
          ].map((b) => (
            <div key={b.title} className="p-5 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.15)' }}>
              <div className="text-3xl mb-3">{b.icon}</div>
              <h3 className="font-black uppercase text-sm mb-2" style={{ color: '#E0B23A' }}>{b.title}</h3>
              <p className="text-sm text-gray-400">{b.desc}</p>
            </div>
          ))}
        </div>
        <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer"
          className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
          Rejoindre via Telegram →
        </a>
      </div>
    </div>
  )
}
