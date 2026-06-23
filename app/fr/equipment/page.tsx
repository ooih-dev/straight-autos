import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Kit Complet Autoflower – Grow Set Debutant et Pro | Straight Autos' },
  description: 'Kits de culture autoflower professionnels: Starter 249€, Grower 449€, Pro 749€, Master a partir de 1.000€. Setup de culture sur mesure, pret a utiliser. Livraison gratuite des 120€.',
  keywords: 'kit complet autoflower, set culture complet, grow set debutant, grow set professionnel, equipement culture indoor, kit led tente culture, straight autos equipement',
  alternates: {
    canonical: `${BASE}/fr/equipment`,
    languages: {
      'de': `${BASE}/equipment`,
      'en': `${BASE}/en/equipment`,
      'es': `${BASE}/es/equipment`,
      'fr': `${BASE}/fr/equipment`,
      'ru': `${BASE}/ru/equipment`,
      'x-default': `${BASE}/equipment`,
    },
  },
}

const BUNDLES = [
  {
    slug: 'bundle-starter', name: 'Starter Bundle', tagline: '2–3 plantes · placard / rebord de fenetre',
    preis: '249€', badge: '🟢 STARTER', color: '#4ade80',
    components: ['LED 100W Spectre Complet', 'Tente 60x60x140cm', 'Set Extraction Ø100 (ventilateur + filtre + gaine)', 'Substrat Light Mix 50L', 'Kit Germination (plateau + tapis chauffant)'],
    desc: 'Tout inclus, rien de superflu. Compact, silencieux, efficace. Le debut ideal pour votre premiere culture sans prise de tete.',
    forWhom: 'Debutant absolu. Vous n\'avez jamais cultive une plante, l\'espace est limite, 1 a 2 plantes. Vous voulez commencer sans passer des semaines a rechercher chaque composant.',
    whatsIn: 'La LED 100W est parfaitement adaptee a la tente 60x60. La tente rentre dans n\'importe quel placard. Le set d\'extraction maitrise les odeurs. Le Light Mix vous donne le controle sans vous submerger. Le kit de germination porte le taux a 95% ou plus.',
  },
  {
    slug: 'bundle-grower', name: 'Grower Bundle', tagline: '4–6 plantes · l\'armoire de culture serieuse',
    preis: '449€', badge: '🔵 GROWER', color: '#60a5fa',
    components: ['LED 300W Haute Puissance', 'Tente 80x80x180cm', 'Set Extraction Ø100', 'Ventilateur Clip', 'Set Nutriments Base (Croissance + Floraison)'],
    desc: 'Le setup ou vous commencez a vraiment comprendre ce dont vos plantes ont besoin. Plus d\'espace, plus de controle, premiere vraie recolte.',
    forWhom: 'Cultivateur amateur ambitieux. Vous voulez plus qu\'un test, avez peut-etre une culture derriere vous ou etes determine a bien faire les choses depuis le debut. 4 a 6 plantes, vrai rendement, vrai controle.',
    whatsIn: 'La LED 300W est le point optimal pour une tente 80x80. Le ventilateur clip renforce les tiges et evite les points chauds. Le set de nutriments de base donne la bonne impulsion nutritive en croissance et en floraison.',
  },
  {
    slug: 'bundle-pro', name: 'Pro Bundle', tagline: '6–9 plantes · controle climatique complet',
    preis: '749€', badge: '🟣 PRO', color: '#c084fc',
    components: ['LED 600W Haute Rendement', 'Tente 100x100x200cm', 'Set Extraction Ø125', 'Ventilateur Clip', 'Set Bio Nutriments (complet)'],
    desc: 'Pour les cultivateurs qui comprennent le metier et visent systematiquement la qualite maximale. Controle climatique complet, rendement maximum par m².',
    forWhom: 'Cultivateur experimente avec des standards eleves. Vous avez plusieurs cultures derriere vous, comprenez le climat, les nutriments et la lumiere, et voulez extraire le maximum de chaque recolte. 6 a 9 plantes, qualite systematiquement elevee.',
    whatsIn: 'La LED 600W offre une densite maximale de photons pour la tente 100x100. Le set d\'extraction Ø125 gere le plus grand volume tout en restant silencieux. Le set de nutriments bio active le microbiome du sol et fait exploser les terpenes.',
  },
  {
    slug: 'bundle-master', name: 'Master Bundle', tagline: 'Setup Pro · 1000W · Configuration individuelle',
    preis: 'a partir de 1.000€', badge: '👑 MASTER', color: '#E0B23A', master: true,
    components: ['LED 1000W Pro', 'Tente 120x120x200cm', 'Set Extraction Ø125 Premium', 'Controleur Climatique', 'Set Nutriments Pro Complet', '+ Consultation personnelle et configuration sur mesure'],
    desc: 'Pas un kit standard. Chaque Master Bundle est configure individuellement pour votre espace, vos objectifs et vos genetiques. Consultation personnelle incluse.',
    forWhom: 'Exigences maximum. Vous savez exactement ce que vous voulez, avez des objectifs ambitieux et voulez obtenir l\'optimum de votre espace. Ou vous etes debutant avec le budget pour commencer professionnellement des le premier jour.',
    whatsIn: 'La LED 1000W et la tente 120x120 forment la base. Le controleur climatique maintient la temperature et l\'humidite dans la plage cible automatiquement. Tout est regle avec Nando personnellement pour votre espace et vos objectifs.',
  },
]

const faqs = [
  { q: 'Quel kit autoflower complet convient aux debutants?', a: 'Le Starter Bundle (249€) est fait pour la premiere culture. Tente compacte 60x60, LED 100W, tout coordonne. Pas besoin de recherches ni d\'essais. Ouvrez la boite, montez-le, commencez.' },
  { q: 'Quelle est la difference entre Starter, Grower et Pro?', a: 'Starter pour 1 a 2 plantes et premiere culture. Grower pour 4 a 6 plantes, plus de rendement et de controle. Pro pour 6 a 9 plantes avec controle climatique complet et qualite maximale. Master a partir de 1.000€ pour des setups professionnels configures individuellement.' },
  { q: 'Les composants du kit sont-ils vraiment coordonnes entre eux?', a: 'Oui. Chaque bundle a ete construit avec une vraie experience de culture. Puissance LED, taille de tente, capacite d\'extraction et nutriments sont exactement alignes. Pas d\'achats errores, pas d\'incompatibilites.' },
  { q: 'Puis-je personnaliser un kit complet?', a: 'Le Master Bundle est toujours configure individuellement avec Nando personnellement. Pour les autres bundles: ecrivez sur Discord et nous construisons ensemble votre setup personnalise.' },
  { q: 'Quel grow set faut-il pour une culture professionnelle?', a: 'Le Pro Bundle (749€) couvre 6 a 9 plantes avec controle climatique complet. Pour des exigences encore plus elevees ou un espace plus grand, le Master Bundle est configure personnellement avec Nando.' },
]

export default function EquipmentPageFR() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="py-16 px-4 text-center" style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0a0a0a 100%)', borderBottom: '1px solid rgba(224,178,58,0.15)' }}>
        <div className="inline-block mb-3 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
          ⚡ Equipement de Culture · Par des growers, pour des growers
        </div>
        <h1 className="section-title text-white mb-2">
          <span className="text-gold-gradient">Equipement</span> qui fonctionne
        </h1>
        <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
          Pas de marketing vide. Uniquement l&apos;equipement que nous utilisons et recommandons. LED, tentes, climat, substrat, nutriments, tout coordonne.
        </p>
        <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
          {['Livraison gratuite des 120€', 'Tout coordonne', 'Support Discord'].map(t => (
            <div key={t} className="flex items-center gap-2 text-xs" style={{ color: '#888' }}>
              <span style={{ color: '#E0B23A' }}>✓</span> {t}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20 pt-12">
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
            🎁 Kits Complets Autoflower
          </div>
          <h2 className="font-black uppercase text-white text-2xl">Kits de Culture Complets</h2>
          <p className="text-gray-500 text-sm mt-2">Tout ce dont vous avez besoin en un bundle, coordonne et pret a cultiver.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {BUNDLES.map(b => (
            <div key={b.name} className="rounded-2xl p-5 flex flex-col gap-4" style={{ background: 'linear-gradient(135deg, #161616 0%, #111 100%)', border: `1px solid ${b.color}40` }}>
              <div className="relative w-full h-36 rounded-xl overflow-hidden flex-shrink-0" style={{ background: '#0d0d08' }}>
                <Image src={`/equipment/${b.slug}.png`} alt={b.name} fill className="object-contain" sizes="(max-width: 768px) 100vw, 25vw" />
              </div>
              <div>
                <span className="inline-block px-2 py-0.5 rounded font-black uppercase mb-2" style={{ background: `${b.color}20`, border: `1px solid ${b.color}60`, color: b.color, fontSize: '10px' }}>
                  {b.badge}
                </span>
                <h3 className="font-black text-white uppercase text-base leading-tight">{b.name}</h3>
                <p className="text-xs mt-0.5" style={{ color: '#777' }}>{b.tagline}</p>
              </div>
              <ul className="flex flex-col gap-1.5">
                {b.components.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs" style={{ color: '#aaa' }}>
                    <span style={{ color: b.color, flexShrink: 0 }}>✓</span>{c}
                  </li>
                ))}
              </ul>
              <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: `2px solid ${b.color}60` }}>
                <div className="font-black uppercase mb-1" style={{ color: b.color, fontSize: '9px', letterSpacing: '0.1em' }}>Pour qui?</div>
                <p className="text-xs leading-relaxed" style={{ color: '#999' }}>{b.forWhom}</p>
              </div>
              <div className="rounded-lg p-3 flex-1" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.15)' }}>
                <div className="font-black uppercase mb-1" style={{ color: '#777', fontSize: '9px', letterSpacing: '0.1em' }}>Qu&apos;y a-t-il dedans et pourquoi?</div>
                <p className="text-xs leading-relaxed" style={{ color: '#666' }}>{b.whatsIn}</p>
              </div>
              <p className="text-xs leading-relaxed italic" style={{ color: '#555' }}>{b.desc}</p>
              <div>
                <div className="font-black text-2xl mb-3" style={{ color: b.color }}>{b.preis}</div>
                {'master' in b && b.master ? (
                  <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer" className="w-full py-2.5 rounded-xl font-black uppercase text-xs text-center block" style={{ background: '#E0B23A', color: '#000' }}>
                    👑 Consulter sur Discord
                  </a>
                ) : (
                  <Link href="/equipment" className="w-full py-2.5 rounded-xl font-black uppercase text-xs text-center block" style={{ background: '#E0B23A', color: '#000' }}>
                    Version complete (DE) →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Avantages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[
            { icon: '🎯', title: 'Par des growers, pour des growers', text: 'Nando cultive depuis des annees. Chaque bundle a ete cree a partir d\'une vraie experience. Pas de setups qui sonnent bien. Seulement des setups qui fonctionnent.' },
            { icon: '✅', title: 'Pas d\'achat regrette', text: 'LED, tente, extraction et nutriments sont exactement coordonnes. Pas d\'incertitudes, pas d\'incompatibilites, pas de depenses supplementaires.' },
            { icon: '🚀', title: 'Pret des le premier jour', text: 'Ouvrez la boite, montez-la, branchez-la. Toutes les pieces sont concues pour fonctionner ensemble. Vous pouvez etre operationnel en un jour.' },
          ].map(({ icon, title, text }) => (
            <div key={title} className="p-4 rounded-xl" style={{ background: '#111', border: '1px solid #222' }}>
              <div className="text-xl mb-2">{icon}</div>
              <div className="font-black uppercase text-white text-xs mb-2 tracking-wider">{title}</div>
              <p className="text-xs leading-relaxed" style={{ color: '#666' }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Internal links */}
        <div className="p-4 rounded-xl flex flex-wrap items-center gap-3 mb-6" style={{ background: '#0d0d0d', border: '1px solid #1a1a1a' }}>
          <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#555' }}>Explorer plus:</span>
          <Link href="/fr/shop" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Boutique graines autoflower</Link>
          <Link href="/fr/sorten" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Toutes les varietes</Link>
          <Link href="/fr/membership" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Devenir membre</Link>
        </div>

        <div className="p-5 rounded-xl flex flex-col sm:flex-row items-center gap-4 mb-16" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
          <div className="flex-1 text-center sm:text-left">
            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Configurez votre setup personnalise</div>
            <p className="text-sm" style={{ color: '#888' }}>Aucun bundle ne correspond exactement? Construisez le votre. Nous le configurons ensemble sur Discord.</p>
          </div>
          <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer" className="flex-shrink-0 px-5 py-2 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}>
            Ouvrir Discord →
          </a>
        </div>

        {/* FAQ */}
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>FAQ</div>
          <h2 className="font-black uppercase text-white text-2xl">Quel kit vous convient?</h2>
        </div>
        <div className="flex flex-col gap-3 max-w-3xl mx-auto">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group rounded-xl overflow-hidden" style={{ background: '#111', border: '1px solid #222' }}>
              <summary className="flex items-center justify-between gap-4 p-4 cursor-pointer list-none" style={{ color: '#ddd' }}>
                <span className="font-black text-sm">{q}</span>
                <span className="text-xs flex-shrink-0" style={{ color: '#E0B23A' }}>▼</span>
              </summary>
              <div className="px-4 pb-4 text-sm leading-relaxed" style={{ color: '#888' }}>{a}</div>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}
