import type { Metadata } from 'next'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'
const DISCORD = 'https://discord.gg/8nQCZUDqX'

export const metadata: Metadata = {
  title: { absolute: 'Membership Fondateur – Straight Autos | Slot Early Backer Exclusif' },
  description: 'Devenez Fondateur Straight Autos : conditions à vie, rang Discord Founder, vote sur les nouvelles variétés, accès anticipé et priorité en consulting. Maximum 20 slots.',
  alternates: {
    canonical: `${BASE}/fr/founder`,
    languages: { 'de': `${BASE}/founder`, 'en': `${BASE}/en/founder`, 'es': `${BASE}/es/founder`, 'fr': `${BASE}/fr/founder`, 'ru': `${BASE}/ru/founder`, 'x-default': `${BASE}/founder` },
  },
  openGraph: {
    title: 'Membership Fondateur – Straight Autos | Slots Limités',
    description: 'Conditions Fondateur à vie, rang Discord, vote variétés, accès anticipé. Max. 20 Fondateurs.',
    url: `${BASE}/fr/founder`,
    type: 'website',
    locale: 'fr_FR',
    images: [{ url: `${BASE}/real-logo-v2.jpg`, width: 850, height: 1000, alt: 'Straight Autos Fondateur' }],
  },
}

const benefits = [
  { icon: '🚀', title: 'Accès Anticipé — toujours en premier', desc: 'Nouvelles variétés, drops et services : en tant que Fondateur, vous voyez tout 48h avant le public.', tag: 'EXCLUSIF' },
  { icon: '👑', title: 'Conditions Fondateur à Vie', desc: 'Une fois Fondateur, toujours Fondateur. Vos conditions sont permanentes, quelle que soit l\'évolution des prix.', tag: 'LIFETIME' },
  { icon: '🎖️', title: 'Rang Discord Fondateur', desc: 'Badge Fondateur visible sur le Discord Straight Autos. Canal exclusif, ligne directe avec Nando. Pas de ticket, pas d\'attente.', tag: 'VISIBLE' },
  { icon: '🗳️', title: 'Vote sur les Nouvelles Variétés', desc: 'Voix dans la planification des nouvelles génétiques. Quels croisements arrivent ensuite ? Les Fondateurs votent.', tag: 'VOIX' },
  { icon: '🎯', title: 'Priorité en Consulting', desc: 'Grow Consulting, StraightCheck, demandes StaaS : les Fondateurs passent en premier. Pas de file d\'attente.', tag: 'PRIORITÉ' },
  { icon: '🧬', title: 'Drops Fondateur & Accès Preview', desc: 'Packs limités avec des génétiques absentes de la boutique publique. Prototypes et graines de test directement du grow de Nando.', tag: 'LIMITÉ' },
]

export default function FounderPageFR() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      {/* HERO */}
      <section className="relative py-28 px-4 text-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1000 0%, #0a0a0a 70%)' }}>
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)' }}>
            <span style={{ color: '#E0B23A' }} className="text-xs font-black uppercase tracking-[0.2em]">
              ★ MEMBERSHIP FONDATEUR — MAX. 20 SLOTS
            </span>
          </div>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', lineHeight: 1 }}>
            <span className="text-chrome block">DEVENEZ</span>
            <span className="text-gold-gradient block">FONDATEUR.</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-4 max-w-xl mx-auto">
            Pas client. Pas abonné. <strong style={{ color: '#fff' }}>Co-fondateur d'une marque qui vient juste de commencer.</strong>
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-10 max-w-lg mx-auto">
            Straight Autos n'est pas qu'une marque de semences. C'est un mouvement pour les cultivateurs sérieux — et vous pouvez en faire partie dès le début.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={DISCORD} target="_blank" rel="noopener noreferrer"
              className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Réserver un Slot Fondateur →
            </a>
          </div>
          <p className="text-xs text-gray-600 mt-5">
            Aucune promesse de rendement. Aucun frais caché. Membership Fondateur = membership communautaire avec avantages permanents.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="py-14" style={{ background: '#0d0d0d', borderTop: '1px solid rgba(224,178,58,0.08)' }}>
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-center text-xs font-black uppercase tracking-[0.2em] mb-8" style={{ color: '#E0B23A' }}>
            Straight Autos — Où Nous En Sommes
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '600+', label: 'Cultivateurs actifs' },
              { value: '★ 4.8', label: 'Note communauté' },
              { value: '17', label: 'Variétés en boutique' },
              { value: '5', label: 'Langues disponibles' },
            ].map((s) => (
              <div key={s.label} className="text-center p-6 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.12)' }}>
                <div className="font-black italic text-4xl mb-1" style={{ color: '#E0B23A' }}>{s.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#E0B23A' }}>Ce que reçoivent les Fondateurs</span>
            <h2 className="font-black italic uppercase mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-gold-gradient">AVANTAGES FONDATEUR.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="p-6 rounded-2xl flex flex-col"
                style={{ background: '#111', border: '1px solid rgba(224,178,58,0.12)' }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{b.icon}</div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(224,178,58,0.12)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.2)' }}>
                    {b.tag}
                  </span>
                </div>
                <h3 className="font-black uppercase text-sm mb-2 leading-tight" style={{ color: '#fff' }}>{b.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed flex-1">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center" style={{ background: 'radial-gradient(ellipse at 50% 100%, #1a1000 0%, #0a0a0a 70%)' }}>
        <div className="max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.4)' }}>
            <span style={{ color: '#E0B23A' }} className="text-xs font-black uppercase tracking-[0.2em]">
              🔐 MAX. 20 SLOTS FONDATEUR MONDIAUX
            </span>
          </div>
          <h2 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1 }}>
            <span className="text-gold-gradient block">POURQUOI MAINTENANT?</span>
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            <strong style={{ color: '#fff' }}>Ceux qui rejoignent maintenant sont là avant que la marque soit grande.</strong> Les conditions, le rang, l'influence sur les prochaines variétés — cela n'existe qu'une fois, au début. Rejoignez le Discord et présentez-vous dans le canal <strong style={{ color: '#fff' }}>#founder-membership</strong>.
          </p>
          <a href={DISCORD} target="_blank" rel="noopener noreferrer"
            className="btn-gold px-12 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Rejoindre Discord & Demander un Slot →
          </a>
          <div className="mt-6 flex justify-center gap-6 text-xs text-gray-600">
            <Link href="/fr/membership" className="hover:text-yellow-400 transition-colors">→ Membership Régulier</Link>
            <Link href="/fr/staas" className="hover:text-yellow-400 transition-colors">→ Strain as a Service</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
