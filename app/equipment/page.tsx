'use client'

import { useState } from 'react'
import { useCart } from '@/lib/cart-context'
import ProductThumb from '@/components/ProductThumb'

interface EquipItem {
  slug: string
  name: string
  preis: number
  desc: string
  badge?: string
}

interface Bundle {
  slug: string
  name: string
  tagline: string
  preis: number | null
  priceLabel: string
  badge: string
  badgeColor: string
  borderColor: string
  shadowColor: string
  components: string[]
  desc: string
  forWhom: string
  whatsIn: string
  savingsLabel?: string
  masterBundle?: boolean
}

const BUNDLES: Bundle[] = [
  {
    slug: 'bundle-starter',
    name: 'Starter Bundle',
    tagline: '2–3 Pflanzen · Schrank / Fensterbank',
    preis: 249,
    priceLabel: '249€',
    badge: '🟢 STARTER',
    badgeColor: '#4ade80',
    borderColor: 'rgba(74,222,128,0.35)',
    shadowColor: 'rgba(74,222,128,0.12)',
    savingsLabel: '285€ Einzelwert → du sparst 36€',
    components: [
      '100W Vollspektrum LED',
      'Grow-Zelt 60×60×140cm',
      'Abluft-Set Ø100 (Lüfter + Kohlefilter + Schlauch)',
      'Light Mix Erde 50L',
      'Anzucht-Set (Box + Heizmatte)',
    ],
    desc: 'Alles drin, nichts Überflüssiges. Kompakt, leise, effizient – idealer Einstieg für deinen ersten Grow ohne Ratlosigkeit.',
    forWhom: 'Absoluter Einsteiger. Du hast noch nie eine Pflanze gezogen, der Platz ist begrenzt, 1 bis 2 Pflanzen. Du willst einfach anfangen, ohne wochenlang zu recherchieren.',
    whatsIn: 'Die 100W LED ist genau richtig für das 60x60-Zelt. Das Zelt passt in jeden Abstellraum. Das Abluft-Set hält den Geruch sauber. Light Mix gibt dir Kontrolle ohne zu überfordern. Das Anzucht-Set bringt die Keimrate auf 95 Prozent plus.',
  },
  {
    slug: 'bundle-grower',
    name: 'Grower Bundle',
    tagline: '4–6 Pflanzen · Der echte Grow-Schrank',
    preis: 449,
    priceLabel: '449€',
    badge: '🔵 GROWER',
    badgeColor: '#60a5fa',
    borderColor: 'rgba(96,165,250,0.35)',
    shadowColor: 'rgba(96,165,250,0.12)',
    components: [
      '300W High-Power LED',
      'Grow-Zelt 80×80×180cm',
      'Abluft-Set Ø100 (Lüfter + Kohlefilter + Schlauch)',
      'Umluft-Ventilator (Clip)',
      'Dünger Basis-Set (Grow + Bloom)',
    ],
    desc: 'Das Setup, mit dem du wirklich anfängst zu begreifen was deine Pflanzen brauchen. Mehr Raum, mehr Kontrolle, erste echte Ernte.',
    forWhom: 'Ambitionierter Hobby-Grower. Du willst mehr als einen Test-Grow, hast vielleicht schon erste Erfahrung oder bist entschlossen, es von Anfang an richtig anzugehen. 4 bis 6 Pflanzen, mehr Ertrag, echte Kontrolle.',
    whatsIn: 'Die 300W LED ist der Sweet-Spot für das 80x80-Zelt, genug Licht ohne Strom zu verschwenden. Der Clip-Ventilator stärkt die Stengel und verhindert Hotspots. Das Dünger Basis-Set gibt den richtigen Nährstoffschub in Wachstum und Blüte.',
  },
  {
    slug: 'bundle-pro',
    name: 'Pro Bundle',
    tagline: '6–9 Pflanzen · Volle Klima-Kontrolle',
    preis: 749,
    priceLabel: '749€',
    badge: '🟣 PRO',
    badgeColor: '#c084fc',
    borderColor: 'rgba(192,132,252,0.35)',
    shadowColor: 'rgba(192,132,252,0.12)',
    components: [
      '600W High-Yield LED',
      'Grow-Zelt 100×100×200cm',
      'Abluft-Set Ø125 (Lüfter + Kohlefilter + Schlauch)',
      'Umluft-Ventilator (Clip)',
      'Dünger Bio-Set komplett',
    ],
    desc: 'Für Grower, die das Handwerk verstehen und konsequent Qualität wollen. Volle Klimakontrolle, maximaler Ertrag per m².',
    forWhom: 'Erfahrener Grower mit klarem Anspruch. Du hast mehrere Grows hinter dir, verstehst Klima, Nährstoffe und Licht und willst das Maximum aus jeder Ernte rausholen. 6 bis 9 Pflanzen, systematisch hohe Qualität.',
    whatsIn: 'Die 600W LED liefert maximale Photonendichte für das 100x100-Zelt. Das Ø125-Abluft-Set bewältigt das größere Volumen und bleibt trotzdem leise. Das Bio-Dünger-Set aktiviert das Bodenleben und bringt Terpene zum Explodieren.',
  },
  {
    slug: 'bundle-master',
    name: 'Master Bundle',
    tagline: 'Profi-Setup · 1000W · Individuell konfiguriert',
    preis: null,
    priceLabel: 'ab 1.000€',
    badge: '👑 MASTER',
    badgeColor: '#E0B23A',
    borderColor: 'rgba(224,178,58,0.45)',
    shadowColor: 'rgba(224,178,58,0.15)',
    masterBundle: true,
    components: [
      '1000W Profi LED',
      'Grow-Zelt 120×120×200cm',
      'Abluft-Set Ø125 Premium',
      'Klima-Steuerung',
      'Dünger Pro-Komplett-Set',
      '+ individuelle Beratung & Konfiguration',
    ],
    desc: 'Kein Standard-Setup – jedes Master Bundle wird individuell für deinen Raum, dein Ziel und deine Genetiken konfiguriert. Persönliche Beratung inklusive.',
    forWhom: 'Premium-Anspruch. Du weißt genau was du willst, hast hohe Ziele und willst das Optimum aus deinem Raum holen. Oder du bist Einsteiger mit dem Budget, direkt professionell zu starten.',
    whatsIn: 'Die 1000W LED und das 120x120-Zelt bilden die Grundlage. Die Klima-Steuerung hält Temperatur und Luftfeuchte automatisch im Zielbereich. Alles wird mit Nando gemeinsam auf deinen Raum und deine Ziele abgestimmt.',
  },
]

const LED_PRODUCTS: EquipItem[] = [
  { slug: 'led-100w', name: 'LED 100W Vollspektrum', preis: 89, desc: 'Ideal für Schrank-Grows und kleine Zelte. Voll- & Blüte-Spektrum, geringer Stromverbrauch, kein Lärm.' },
  { slug: 'led-300w', name: 'LED 300W Vollspektrum', preis: 189, desc: 'Der Sweet-Spot für 80×80 Zelte. Durchzieht die Canopy ordentlich, dimmbar, passiv gekühlt.' },
  { slug: 'led-600w', name: 'LED 600W High-Yield', preis: 349, desc: 'Wenn du verstanden hast was Licht bedeutet. Samsung-Chips, vollständiges Spektrum, Controllable.' },
  { slug: 'led-1000w', name: 'LED 1000W Profi', preis: 549, desc: 'Profi-Chip-Array für maximale Photonen-Dichte. Nur sinnvoll wenn du weißt was du tust – und dann unschlagbar.' },
]

const ZELT_PRODUCTS: EquipItem[] = [
  { slug: 'zelt-60x60', name: 'Grow-Zelt 60×60×140cm', preis: 69, desc: 'Für 2–3 Autoflower. Passt in jeden Schrank, komplett mit reflektierender Innenbeschichtung und Lüftungsöffnungen.' },
  { slug: 'zelt-80x80', name: 'Grow-Zelt 80×80×180cm', preis: 99, desc: 'Der Klassiker für Einsteiger. 4–5 Pflanzen, genug Platz zum Trainieren, passt in die meisten Räume.' },
  { slug: 'zelt-100x100', name: 'Grow-Zelt 100×100×200cm', preis: 139, desc: 'Für ernsthafte Grows. 6–8 Pflanzen, volle Stehhöhe, alle Zugänge großzügig.' },
  { slug: 'zelt-120x120', name: 'Grow-Zelt 120×120×200cm', preis: 179, desc: 'Maximale Fläche für den Heimgrow. 8–12 Pflanzen, wenn du wirklich Ertrag willst.' },
]

const KLIMA_PRODUCTS: EquipItem[] = [
  { slug: 'abluft-set-100', name: 'Abluft-Set Ø100 komplett', preis: 89, desc: 'Lüfter + Aktivkohlefilter + Flexschlauch. Passt für Zelte bis 80×80. Geruchsneutral, effektiv.' },
  { slug: 'abluft-set-125', name: 'Abluft-Set Ø125 komplett', preis: 119, desc: 'Für 100×100 und 120×120 Zelte. Mehr Volumen, mehr Filterfläche, leiser als der kleinere.' },
  { slug: 'ventilator-clip', name: 'Umluft-Ventilator (Clip)', preis: 19, desc: 'Clip-Ventilator für Stengel-Stärkung und Mikroklimaverbesserung. Unverzichtbar ab dem ersten Blatt.' },
]

const ERDE_PRODUCTS: EquipItem[] = [
  { slug: 'erde-lightmix', name: 'Light Mix 50L', preis: 14, desc: 'Leicht vorgedüngt, perfekt zum Keimen und für die erste Woche. Gibt dir Kontrolle – du dünger selbst ab Tag 1.' },
  { slug: 'erde-allmix', name: 'All Mix 50L', preis: 18, desc: 'Stärker vorgedüngt, trägt die ersten 2–3 Wochen ohne Zusatzdünger. Der Allrounder für unkomplizierten Grow.' },
  { slug: 'erde-biosoil', name: 'Bio Soil 50L', preis: 22, desc: 'Vollbiologisch, für organisches Düngen optimiert. Mikroleben im Boden, Terpene explodieren.' },
  { slug: 'erde-coco', name: 'Coco-Substrat 50L', preis: 16, desc: 'Für Grower die maximale Kontrolle wollen. Schnelleres Wachstum, höhere Yields – aber du musst wissen was du machst.' },
]

const DUENGER_PRODUCTS: EquipItem[] = [
  { slug: 'duenger-basis', name: 'Dünger Basis-Set (Grow + Bloom)', preis: 29, desc: '2-Flaschen-System, Grow- und Blütedünger. Einfach zu dosieren, klare Ergebnisse. Für Einsteiger und Fortgeschrittene.' },
  { slug: 'duenger-bio', name: 'Dünger Bio-Set', preis: 39, desc: 'Organisch, bodenaktivierend, Terpenverstärker. Perfekt in Kombination mit Bio Soil oder All Mix.' },
  { slug: 'duenger-pro', name: 'Pro-Komplett-Set', preis: 59, desc: 'Komplettes Nährstoff-System: Grow, Bloom, Booster, Spurenelemente. Alles was du brauchst, genau abgestimmt.' },
  { slug: 'cal-mag', name: 'Cal-Mag Supplement', preis: 12, desc: 'Kalzium-Magnesium-Zusatz. Pflicht bei Coco und hartem Wasser. Verhindert Mangelerscheinungen in der Blüte.' },
  { slug: 'booster', name: 'Bloom Booster', preis: 24, desc: 'P-K-Boost für die Blütephase. Wird in Woche 3–6 der Blüte zugegeben. Dichter, schwerer, mehr Terpene.' },
]

const ANZUCHT_PRODUCTS: EquipItem[] = [
  { slug: 'anzucht-set', name: 'Anzucht-Set (Box + Heizmatte)', preis: 24, desc: 'Mini-Gewächshaus + Heizmatte für 25–28°C konstant. Bringt die Keimrate von 80 auf 95%+. Set it and forget it.' },
  { slug: 'jiffys-50', name: 'Jiffys 50er Pack', preis: 6, desc: 'Torfquelltöpfe für stressfreie Aussaat. Direkt ins Substrat einpflanzen, keine Wurzelstörung. Die erste Entscheidung zählt.' },
]

function ProductCard({ item, onAdd }: { item: EquipItem; onAdd: () => void }) {
  const [added, setAdded] = useState(false)

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault()
    onAdd()
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div
      className="rounded-xl p-4 flex flex-col gap-3 transition-all duration-300"
      style={{
        background: '#161616',
        border: '1px solid #2a2a2a',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.borderColor = 'rgba(224,178,58,0.4)'
        el.style.boxShadow = '0 8px 24px rgba(224,178,58,0.08)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.borderColor = '#2a2a2a'
        el.style.boxShadow = 'none'
      }}
    >
      {/* Product image */}
      <div className="relative w-full h-28 rounded-lg overflow-hidden flex-shrink-0" style={{ background: '#0d0d08' }}>
        <ProductThumb slug={item.slug} name={item.name} sizes="(max-width: 640px) 100vw, 25vw" />
      </div>
      <div className="flex-1">
        <div className="font-black text-white uppercase text-xs leading-tight mb-1" style={{ fontSize: '11px' }}>
          {item.name}
        </div>
        <p className="text-gray-500 leading-snug" style={{ fontSize: '10px' }}>
          {item.desc}
        </p>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-black" style={{ color: '#E0B23A', fontSize: '15px' }}>{item.preis}€</span>
        <button
          onClick={handleAdd}
          className="px-3 py-1.5 rounded-lg font-black text-black uppercase transition-all text-xs"
          style={{ background: added ? '#4ade80' : '#E0B23A' }}
          aria-label={`${item.name} in den Warenkorb`}
        >
          {added ? '✓' : '+ Warenkorb'}
        </button>
      </div>
    </div>
  )
}

function CategorySection({ title, icon, products, onAdd }: {
  title: string
  icon: string
  products: EquipItem[]
  onAdd: (item: EquipItem) => void
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4" style={{ borderLeft: '3px solid #E0B23A', paddingLeft: '12px' }}>
        <span className="text-lg">{icon}</span>
        <span className="font-black uppercase tracking-widest text-white text-sm">{title}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {products.map(item => (
          <ProductCard key={item.slug} item={item} onAdd={() => onAdd(item)} />
        ))}
      </div>
    </div>
  )
}

export default function EquipmentPage() {
  const { addItem } = useCart()

  function addEquipItem(item: EquipItem) {
    addItem({ slug: item.slug, name: item.name, preis: item.preis })
  }

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>

      {/* Header */}
      <div
        className="py-16 px-4 text-center"
        style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0a0a0a 100%)', borderBottom: '1px solid rgba(224,178,58,0.15)' }}
      >
        <div className="inline-block mb-3 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
          ⚡ Grow Equipment · Vom Grower für Grower
        </div>
        <h1 className="section-title text-white mb-2">
          <span className="text-gold-gradient">Equipment</span> das funktioniert
        </h1>
        <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
          Kein Marketingmüll. Nur Equipment, das wir selbst nutzen und empfehlen. LED, Zelte, Klima, Substrat, Dünger – alles aufeinander abgestimmt.
        </p>
        <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
          <div className="flex items-center gap-2 text-xs" style={{ color: '#888' }}>
            <span style={{ color: '#E0B23A' }}>✓</span> Gratis Versand ab 120€
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: '#888' }}>
            <span style={{ color: '#E0B23A' }}>✓</span> Aufeinander abgestimmt
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: '#888' }}>
            <span style={{ color: '#E0B23A' }}>✓</span> Support via Discord
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">

        {/* ── KOMPLETT-SYSTEME ── */}
        <div className="pt-12">
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
              🎁 Komplett-Systeme
            </div>
            <h2 className="font-black uppercase text-white text-2xl">Fertige Grow-Sets</h2>
            <p className="text-gray-500 text-sm mt-2">Alles was du brauchst, in einem Bundle – aufeinander abgestimmt, sofort einsatzbereit.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {BUNDLES.map(bundle => (
              <div
                key={bundle.slug}
                className="rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #161616 0%, #111 100%)',
                  border: `1px solid ${bundle.borderColor}`,
                  boxShadow: `0 8px 32px ${bundle.shadowColor}`,
                }}
              >
                {/* Bundle image */}
                <div className="relative w-full h-36 rounded-xl overflow-hidden flex-shrink-0" style={{ background: '#0d0d08' }}>
                  <ProductThumb slug={bundle.slug} name={bundle.name} sizes="(max-width: 768px) 100vw, 25vw" />
                </div>
                {/* Badge + Name */}
                <div>
                  <span
                    className="inline-block px-2 py-0.5 rounded font-black uppercase mb-2"
                    style={{ background: `${bundle.badgeColor}20`, border: `1px solid ${bundle.badgeColor}60`, color: bundle.badgeColor, fontSize: '10px' }}
                  >
                    {bundle.badge}
                  </span>
                  <h3 className="font-black text-white uppercase text-base leading-tight">{bundle.name}</h3>
                  <p className="text-xs mt-0.5" style={{ color: '#777' }}>{bundle.tagline}</p>
                </div>

                {/* Components list */}
                <ul className="flex flex-col gap-1.5">
                  {bundle.components.map((comp, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs" style={{ color: '#aaa' }}>
                      <span style={{ color: bundle.badgeColor, flexShrink: 0, marginTop: '1px' }}>✓</span>
                      {comp}
                    </li>
                  ))}
                </ul>

                {/* Für wen */}
                <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: `2px solid ${bundle.badgeColor}60` }}>
                  <div className="font-black uppercase mb-1" style={{ color: bundle.badgeColor, fontSize: '9px', letterSpacing: '0.1em' }}>Für wen?</div>
                  <p className="text-xs leading-relaxed" style={{ color: '#999' }}>{bundle.forWhom}</p>
                </div>

                {/* Was ist drin */}
                <div className="rounded-lg p-3 flex-1" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: `2px solid rgba(255,255,255,0.15)` }}>
                  <div className="font-black uppercase mb-1" style={{ color: '#777', fontSize: '9px', letterSpacing: '0.1em' }}>Was ist drin und warum?</div>
                  <p className="text-xs leading-relaxed" style={{ color: '#666' }}>{bundle.whatsIn}</p>
                </div>

                {/* Vorteil */}
                <p className="text-xs leading-relaxed italic" style={{ color: '#555' }}>{bundle.desc}</p>

                {/* Price + CTA */}
                <div>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="font-black text-2xl" style={{ color: bundle.badgeColor }}>{bundle.priceLabel}</span>
                    {bundle.savingsLabel && (
                      <span className="text-xs" style={{ color: '#555' }}>{bundle.savingsLabel}</span>
                    )}
                  </div>
                  {bundle.masterBundle ? (
                    <a
                      href="https://discord.gg/8nQCZUDqX"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-xl font-black uppercase text-xs text-center block transition-all hover:opacity-90"
                      style={{ background: '#E0B23A', color: '#000' }}
                    >
                      👑 Beratung auf Discord
                    </a>
                  ) : (
                    <BundleAddButton bundle={bundle} onAdd={() => addItem({ slug: bundle.slug, name: bundle.name, preis: bundle.preis! })} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vorteil Komplett-Set */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: '🎯', title: 'Von Growern für Grower', text: 'Nando baut seit Jahren. Jedes Bundle wurde aus echten Grow-Erfahrungen zusammengestellt. Kein Setup das gut klingt. Nur Setups die funktionieren.' },
            { icon: '✅', title: 'Kein Fehlkauf', text: 'LED, Zelt, Abluft und Dünger passen exakt zusammen. Kein Rätselraten, keine Inkompatibilitäten, keine teuren Nachkäufe.' },
            { icon: '🚀', title: 'Sofort startklar', text: 'Box aufmachen, aufbauen, anschließen. Alle Teile sind aufeinander abgestimmt. Du bist in einem Tag ready.' },
          ].map(({ icon, title, text }) => (
            <div key={title} className="p-4 rounded-xl" style={{ background: '#111', border: '1px solid #222' }}>
              <div className="text-xl mb-2">{icon}</div>
              <div className="font-black uppercase text-white text-xs mb-2 tracking-wider">{title}</div>
              <p className="text-xs leading-relaxed" style={{ color: '#666' }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Internal links */}
        <div className="mt-6 p-4 rounded-xl flex flex-wrap items-center gap-3" style={{ background: '#0d0d0d', border: '1px solid #1a1a1a' }}>
          <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#555' }}>Weiter stöbern:</span>
          <a href="/shop" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs transition-all hover:opacity-80" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Autoflower Samen Shop</a>
          <a href="/sorten" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs transition-all hover:opacity-80" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Alle Sorten ansehen</a>
          <a href="/membership" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs transition-all hover:opacity-80" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Member werden</a>
        </div>

        {/* Custom setup CTA */}
        <div
          className="mt-6 p-5 rounded-xl flex flex-col sm:flex-row items-center gap-4"
          style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}
        >
          <div className="text-2xl">🔧</div>
          <div className="flex-1 text-center sm:text-left">
            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>
              Setup individuell konfigurieren
            </div>
            <p className="text-sm" style={{ color: '#888' }}>
              Keines der Bundles passt exakt? Bau dir dein Setup. Wir konfigurieren es gemeinsam auf Discord.
            </p>
          </div>
          <a
            href="https://discord.gg/8nQCZUDqX"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 px-5 py-2 rounded-lg font-black uppercase text-xs transition-all hover:opacity-80"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}
          >
            Discord öffnen →
          </a>
        </div>

        {/* ── EINZELKOMPONENTEN ── */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid #2a2a2a', color: '#888' }}>
              Einzelkomponenten
            </div>
            <h2 className="font-black uppercase text-white text-2xl">Komponenten einzeln</h2>
            <p className="text-gray-500 text-sm mt-2">Setup erweitern, ersetzen oder upgraden – hier findest du alles einzeln.</p>
          </div>

          <div className="flex flex-col gap-10">
            <CategorySection title="Licht / LED" icon="💡" products={LED_PRODUCTS} onAdd={addEquipItem} />
            <CategorySection title="Grow-Zelte" icon="🏕️" products={ZELT_PRODUCTS} onAdd={addEquipItem} />
            <CategorySection title="Klima & Belüftung" icon="💨" products={KLIMA_PRODUCTS} onAdd={addEquipItem} />
            <CategorySection title="Substrat / Erde" icon="🌱" products={ERDE_PRODUCTS} onAdd={addEquipItem} />
            <CategorySection title="Dünger & Nährstoffe" icon="🧪" products={DUENGER_PRODUCTS} onAdd={addEquipItem} />
            <CategorySection title="Anzucht" icon="🌿" products={ANZUCHT_PRODUCTS} onAdd={addEquipItem} />
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
              FAQ
            </div>
            <h2 className="font-black uppercase text-white text-2xl">Welches Set passt zu wem?</h2>
            <p className="text-gray-500 text-sm mt-2">Die häufigsten Fragen zu unseren Autoflower Komplett Sets.</p>
          </div>
          <div className="flex flex-col gap-3 max-w-3xl mx-auto">
            {[
              {
                q: 'Welches Autoflower Komplett Set passt für Anfänger?',
                a: 'Das Starter Bundle (249€) ist gemacht für den ersten Grow. Kompaktes 60x60-Zelt, 100W LED, alles aufeinander abgestimmt. Du musst nichts recherchieren, nichts ausprobieren. Box auf, aufbauen, loslegen.',
              },
              {
                q: 'Was ist der Unterschied zwischen Starter, Grower und Pro?',
                a: 'Starter für 1 bis 2 Pflanzen und ersten Grow. Grower für 4 bis 6 Pflanzen, mehr Ertrag und Kontrolle. Pro für 6 bis 9 Pflanzen mit voller Klimakontrolle und maximaler Qualität. Master ab 1.000 Euro für individuell konfigurierte Profi-Setups.',
              },
              {
                q: 'Sind die Komponenten wirklich aufeinander abgestimmt?',
                a: 'Ja. Jedes Bundle wurde aus echter Grow-Erfahrung zusammengestellt. LED-Leistung, Zeltgröße, Abluft-Durchsatz und Dünger passen exakt zusammen. Kein Fehlkauf, keine Inkompatibilitäten.',
              },
              {
                q: 'Kann ich ein Komplett-Set individuell anpassen?',
                a: 'Das Master Bundle wird grundsätzlich individuell konfiguriert, da kommt Nando persönlich dazu. Für die anderen Bundles: Schreib auf Discord, wir bauen dein Custom-Setup gemeinsam zusammen.',
              },
              {
                q: 'Welches Grow Set brauche ich für professionellen Anbau?',
                a: 'Das Pro Bundle (749€) deckt 6 bis 9 Pflanzen mit voller Klimakontrolle ab. Wer noch mehr will oder einen großen Raum hat, nimmt das Master Bundle und konfiguriert es mit Nando persönlich.',
              },
            ].map(({ q, a }) => (
              <details key={q} className="group rounded-xl overflow-hidden" style={{ background: '#111', border: '1px solid #222' }}>
                <summary className="flex items-center justify-between gap-4 p-4 cursor-pointer list-none" style={{ color: '#ddd' }}>
                  <span className="font-black text-sm">{q}</span>
                  <span className="text-xs flex-shrink-0 transition-transform group-open:rotate-180" style={{ color: '#E0B23A' }}>▼</span>
                </summary>
                <div className="px-4 pb-4 text-sm leading-relaxed" style={{ color: '#888' }}>{a}</div>
              </details>
            ))}
          </div>
        </div>

        {/* ── Versand + Support Banner ── */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <div className="text-xl mb-2">📦</div>
            <div className="font-black uppercase text-sm text-white mb-1">Gratis Versand ab 120€</div>
            <p className="text-xs" style={{ color: '#666' }}>
              Kombiniere Equipment mit Samen – ab 120€ Gesamtbestellwert ist der Versand gratis. Keine Tricks, keine versteckten Kosten.
            </p>
          </div>
          <div className="p-5 rounded-xl" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <div className="text-xl mb-2">💬</div>
            <div className="font-black uppercase text-sm text-white mb-1">Grow-Support auf Discord</div>
            <p className="text-xs mb-3" style={{ color: '#666' }}>
              Fragen zum Equipment? Unsicher welches Set für dich passt? Komm auf Discord – direkte Beratung vom Grower.
            </p>
            <a
              href="https://discord.gg/8nQCZUDqX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-1.5 rounded-lg font-black uppercase text-xs transition-all hover:opacity-80"
              style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}
            >
              Discord öffnen →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function BundleAddButton({ bundle, onAdd }: { bundle: Bundle; onAdd: () => void }) {
  const [added, setAdded] = useState(false)

  function handleAdd() {
    onAdd()
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <button
      onClick={handleAdd}
      className="w-full py-2.5 rounded-xl font-black uppercase text-xs text-center transition-all hover:opacity-90"
      style={{
        background: added ? '#4ade80' : '#E0B23A',
        color: '#000',
      }}
    >
      {added ? '✓ Im Warenkorb' : '+ In den Warenkorb'}
    </button>
  )
}
