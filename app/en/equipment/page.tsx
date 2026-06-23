'use client'

import { useState } from 'react'
import { useCart } from '@/lib/cart-context'
import ProductThumb from '@/components/ProductThumb'

interface EquipItem { slug: string; name: string; preis: number; desc: string }
interface Bundle {
  slug: string; name: string; tagline: string; preis: number | null; priceLabel: string
  badge: string; badgeColor: string; borderColor: string; shadowColor: string
  components: string[]; desc: string; forWhom: string; whatsIn: string
  savingsLabel?: string; masterBundle?: boolean
}

const BUNDLES: Bundle[] = [
  {
    slug: 'bundle-starter', name: 'Starter Bundle', tagline: '2–3 plants · closet / windowsill',
    preis: 249, priceLabel: '€249', badge: '🟢 STARTER',
    badgeColor: '#4ade80', borderColor: 'rgba(74,222,128,0.35)', shadowColor: 'rgba(74,222,128,0.12)',
    savingsLabel: '€285 individual value → you save €36',
    components: ['100W Full Spectrum LED', 'Grow Tent 60×60×140cm', 'Exhaust Set Ø100 (Fan + Carbon Filter + Duct)', 'Light Mix Soil 50L', 'Seedling Kit (Tray + Heat Mat)'],
    desc: 'Everything in, nothing superfluous. Compact, quiet, efficient. The ideal start for your first grow without the guesswork.',
    forWhom: 'Absolute beginner. You have never grown a plant before, space is tight, 1 to 2 plants. You want to start without spending weeks researching every component.',
    whatsIn: 'The 100W LED is perfectly matched to the 60x60 tent. The tent fits in any cupboard. The exhaust set handles odour. Light Mix soil gives you control without overwhelming you. The seedling kit pushes germination rates to 95% plus.',
  },
  {
    slug: 'bundle-grower', name: 'Grower Bundle', tagline: '4–6 plants · the real grow cabinet',
    preis: 449, priceLabel: '€449', badge: '🔵 GROWER',
    badgeColor: '#60a5fa', borderColor: 'rgba(96,165,250,0.35)', shadowColor: 'rgba(96,165,250,0.12)',
    components: ['300W High-Power LED', 'Grow Tent 80×80×180cm', 'Exhaust Set Ø100 (Fan + Carbon Filter + Duct)', 'Clip Fan', 'Nutrient Base Set (Grow + Bloom)'],
    desc: 'The setup where you start to really understand what your plants need. More space, more control, your first serious harvest.',
    forWhom: 'Ambitious hobby grower. You want more than a test run, maybe have one grow behind you or are determined to do it right from the start. 4 to 6 plants, real yield, real control.',
    whatsIn: 'The 300W LED is the sweet spot for an 80x80 tent, enough light without wasting electricity. The clip fan strengthens stems and prevents hot spots. The nutrient base set gives the right nutritional push during veg and bloom.',
  },
  {
    slug: 'bundle-pro', name: 'Pro Bundle', tagline: '6–9 plants · full climate control',
    preis: 749, priceLabel: '€749', badge: '🟣 PRO',
    badgeColor: '#c084fc', borderColor: 'rgba(192,132,252,0.35)', shadowColor: 'rgba(192,132,252,0.12)',
    components: ['600W High-Yield LED', 'Grow Tent 100×100×200cm', 'Exhaust Set Ø125 (Fan + Carbon Filter + Duct)', 'Clip Fan', 'Bio Nutrient Set (complete)'],
    desc: 'For growers who understand the craft and consistently aim for quality. Full climate control, maximum yield per m².',
    forWhom: 'Experienced grower with clear standards. You have multiple grows behind you, understand climate, nutrients and light, and want to extract the maximum from every harvest. 6 to 9 plants, systematically high quality.',
    whatsIn: 'The 600W LED delivers maximum photon density for a 100x100 tent. The Ø125 exhaust set handles the larger volume while staying quiet. The bio nutrient set activates the soil microbiome and makes terpenes explode.',
  },
  {
    slug: 'bundle-master', name: 'Master Bundle', tagline: 'Pro Setup · 1000W · Individually configured',
    preis: null, priceLabel: 'from €1,000', badge: '👑 MASTER',
    badgeColor: '#E0B23A', borderColor: 'rgba(224,178,58,0.45)', shadowColor: 'rgba(224,178,58,0.15)',
    masterBundle: true,
    components: ['1000W Pro LED', 'Grow Tent 120×120×200cm', 'Exhaust Set Ø125 Premium', 'Climate Controller', 'Pro Nutrient Complete Set', '+ Personal consultation & custom config'],
    desc: 'Not a standard kit. Every Master Bundle is individually configured for your space, your goals and your genetics. Personal consultation included.',
    forWhom: 'Premium standards. You know exactly what you want, have ambitious goals and want to get the optimum from your space. Or you are a beginner with the budget to start professionally from day one.',
    whatsIn: 'The 1000W LED and the 120x120 tent form the foundation. The climate controller keeps temperature and humidity in the target range automatically. Everything is dialled in with Nando personally for your room and your goals.',
  },
]

const LED: EquipItem[] = [
  { slug: 'led-100w', name: 'LED 100W Full Spectrum', preis: 89, desc: 'Ideal for closet grows and small tents. Full + bloom spectrum, low power draw, silent operation.' },
  { slug: 'led-300w', name: 'LED 300W Full Spectrum', preis: 189, desc: 'The sweet spot for 80×80 tents. Penetrates the canopy, dimmable, passively cooled.' },
  { slug: 'led-600w', name: 'LED 600W High-Yield', preis: 349, desc: 'When you understand what light actually means. Samsung chips, full spectrum, controllable output.' },
  { slug: 'led-1000w', name: 'LED 1000W Pro', preis: 549, desc: 'Pro chip array for maximum photon density. Only makes sense if you know what you\'re doing – and then it\'s unbeatable.' },
]

const TENTS: EquipItem[] = [
  { slug: 'zelt-60x60', name: 'Grow Tent 60×60×140cm', preis: 69, desc: 'For 2–3 autoflowers. Fits in any closet, complete with reflective lining and ventilation ports.' },
  { slug: 'zelt-80x80', name: 'Grow Tent 80×80×180cm', preis: 99, desc: 'The classic for beginners. 4–5 plants, room to train, fits most spaces.' },
  { slug: 'zelt-100x100', name: 'Grow Tent 100×100×200cm', preis: 139, desc: 'For serious grows. 6–8 plants, full standing height, spacious access points.' },
  { slug: 'zelt-120x120', name: 'Grow Tent 120×120×200cm', preis: 179, desc: 'Maximum footprint for home growing. 8–12 plants when you\'re serious about yield.' },
]

const CLIMATE: EquipItem[] = [
  { slug: 'abluft-set-100', name: 'Exhaust Set Ø100 (complete)', preis: 89, desc: 'Fan + activated carbon filter + flex duct. Suits tents up to 80×80. Odour-neutral, effective.' },
  { slug: 'abluft-set-125', name: 'Exhaust Set Ø125 (complete)', preis: 119, desc: 'For 100×100 and 120×120 tents. More airflow, more filter surface, quieter than the smaller unit.' },
  { slug: 'ventilator-clip', name: 'Clip Fan (air circulation)', preis: 19, desc: 'Essential from the first leaf. Strengthens stems, improves microclimate, prevents hotspots.' },
]

const SOIL: EquipItem[] = [
  { slug: 'erde-lightmix', name: 'Light Mix 50L', preis: 14, desc: 'Lightly pre-fertilised, perfect for germination and week one. You\'re in control from day 1.' },
  { slug: 'erde-allmix', name: 'All Mix 50L', preis: 18, desc: 'Stronger pre-fertilised, carries the first 2–3 weeks without added nutrients. The all-rounder.' },
  { slug: 'erde-biosoil', name: 'Bio Soil 50L', preis: 22, desc: 'Fully organic, optimised for biological feeding. Microbial life in the substrate, terpenes explode.' },
  { slug: 'erde-coco', name: 'Coco Substrate 50L', preis: 16, desc: 'For growers who want maximum control. Faster growth, higher yields – but you need to know your dosing.' },
]

const NUTRIENTS: EquipItem[] = [
  { slug: 'duenger-basis', name: 'Nutrient Base Set (Grow + Bloom)', preis: 29, desc: '2-bottle system, grow and bloom nutrients. Easy to dose, clear results. For beginners and advanced growers.' },
  { slug: 'duenger-bio', name: 'Bio Nutrient Set', preis: 39, desc: 'Organic, soil-activating, terpene enhancer. Perfect paired with Bio Soil or All Mix.' },
  { slug: 'duenger-pro', name: 'Pro Complete Nutrient Set', preis: 59, desc: 'Complete nutrient system: Grow, Bloom, Booster, trace elements. Everything you need, precisely matched.' },
  { slug: 'cal-mag', name: 'Cal-Mag Supplement', preis: 12, desc: 'Calcium-magnesium additive. Essential with coco and hard water. Prevents deficiencies during flowering.' },
  { slug: 'booster', name: 'Bloom Booster', preis: 24, desc: 'P-K boost for the flowering phase. Added in weeks 3–6 of bloom. Denser, heavier buds, more terpenes.' },
]

const SEEDLING: EquipItem[] = [
  { slug: 'anzucht-set', name: 'Seedling Kit (Tray + Heat Mat)', preis: 24, desc: 'Mini-greenhouse + heat mat for constant 25–28°C. Takes germination rate from 80 to 95%+. Set it and forget it.' },
  { slug: 'jiffys-50', name: 'Jiffys 50-pack', preis: 6, desc: 'Peat pellets for stress-free germination. Plant directly into substrate, no root disturbance. The first decision matters.' },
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
      style={{ background: '#161616', border: '1px solid #2a2a2a' }}
      onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = 'rgba(224,178,58,0.4)'; el.style.boxShadow = '0 8px 24px rgba(224,178,58,0.08)' }}
      onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = '#2a2a2a'; el.style.boxShadow = 'none' }}
    >
      <div className="relative w-full h-28 rounded-lg overflow-hidden flex-shrink-0" style={{ background: '#0d0d08' }}>
        <ProductThumb slug={item.slug} name={item.name} sizes="(max-width: 640px) 100vw, 25vw" />
      </div>
      <div className="flex-1">
        <div className="font-black text-white uppercase leading-tight mb-1" style={{ fontSize: '11px' }}>{item.name}</div>
        <p className="text-gray-500 leading-snug" style={{ fontSize: '10px' }}>{item.desc}</p>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-black" style={{ color: '#E0B23A', fontSize: '15px' }}>€{item.preis}</span>
        <button
          onClick={handleAdd}
          className="px-3 py-1.5 rounded-lg font-black text-black uppercase transition-all text-xs"
          style={{ background: added ? '#4ade80' : '#E0B23A' }}
        >
          {added ? '✓ Added' : '+ Add'}
        </button>
      </div>
    </div>
  )
}

function CategorySection({ title, icon, products, onAdd }: { title: string; icon: string; products: EquipItem[]; onAdd: (i: EquipItem) => void }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4" style={{ borderLeft: '3px solid #E0B23A', paddingLeft: '12px' }}>
        <span className="text-lg">{icon}</span>
        <span className="font-black uppercase tracking-widest text-white text-sm">{title}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {products.map(item => <ProductCard key={item.slug} item={item} onAdd={() => onAdd(item)} />)}
      </div>
    </div>
  )
}

function BundleAddButton({ bundle, onAdd }: { bundle: Bundle; onAdd: () => void }) {
  const [added, setAdded] = useState(false)
  function handleAdd() { onAdd(); setAdded(true); setTimeout(() => setAdded(false), 1400) }
  return (
    <button onClick={handleAdd} className="w-full py-2.5 rounded-xl font-black uppercase text-xs text-center transition-all hover:opacity-90" style={{ background: added ? '#4ade80' : '#E0B23A', color: '#000' }}>
      {added ? '✓ In Cart' : '+ Add to Cart'}
    </button>
  )
}

export default function EquipmentPageEN() {
  const { addItem } = useCart()
  function addEquipItem(item: EquipItem) { addItem({ slug: item.slug, name: item.name, preis: item.preis }) }

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="py-16 px-4 text-center" style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0a0a0a 100%)', borderBottom: '1px solid rgba(224,178,58,0.15)' }}>
        <div className="inline-block mb-3 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
          ⚡ Grow Equipment · By Growers, For Growers
        </div>
        <h1 className="section-title text-white mb-2">
          <span className="text-gold-gradient">Equipment</span> that works
        </h1>
        <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
          No marketing fluff. Only equipment we use and recommend ourselves. LED, tents, climate, soil, nutrients – all matched together.
        </p>
        <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
          {['Free shipping over €120', 'Matched together', 'Discord support'].map(t => (
            <div key={t} className="flex items-center gap-2 text-xs" style={{ color: '#888' }}>
              <span style={{ color: '#E0B23A' }}>✓</span> {t}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">

        {/* Complete Systems */}
        <div className="pt-12">
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
              🎁 Complete Autoflower Grow Kits
            </div>
            <h2 className="font-black uppercase text-white text-2xl">Ready-to-Grow Kits</h2>
            <p className="text-gray-500 text-sm mt-2">Everything you need in one bundle – matched together, ready to grow immediately.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {BUNDLES.map(bundle => (
              <div key={bundle.slug} className="rounded-2xl p-5 flex flex-col gap-4 transition-all duration-300" style={{ background: 'linear-gradient(135deg, #161616 0%, #111 100%)', border: `1px solid ${bundle.borderColor}`, boxShadow: `0 8px 32px ${bundle.shadowColor}` }}>
                <div className="relative w-full h-36 rounded-xl overflow-hidden flex-shrink-0" style={{ background: '#0d0d08' }}>
                  <ProductThumb slug={bundle.slug} name={bundle.name} sizes="(max-width: 768px) 100vw, 25vw" />
                </div>
                <div>
                  <span className="inline-block px-2 py-0.5 rounded font-black uppercase mb-2" style={{ background: `${bundle.badgeColor}20`, border: `1px solid ${bundle.badgeColor}60`, color: bundle.badgeColor, fontSize: '10px' }}>{bundle.badge}</span>
                  <h3 className="font-black text-white uppercase text-base leading-tight">{bundle.name}</h3>
                  <p className="text-xs mt-0.5" style={{ color: '#777' }}>{bundle.tagline}</p>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {bundle.components.map((comp, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs" style={{ color: '#aaa' }}>
                      <span style={{ color: bundle.badgeColor, flexShrink: 0, marginTop: '1px' }}>✓</span>{comp}
                    </li>
                  ))}
                </ul>
                <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: `2px solid ${bundle.badgeColor}60` }}>
                  <div className="font-black uppercase mb-1" style={{ color: bundle.badgeColor, fontSize: '9px', letterSpacing: '0.1em' }}>Who is this for?</div>
                  <p className="text-xs leading-relaxed" style={{ color: '#999' }}>{bundle.forWhom}</p>
                </div>
                <div className="rounded-lg p-3 flex-1" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.15)' }}>
                  <div className="font-black uppercase mb-1" style={{ color: '#777', fontSize: '9px', letterSpacing: '0.1em' }}>What&apos;s inside and why?</div>
                  <p className="text-xs leading-relaxed" style={{ color: '#666' }}>{bundle.whatsIn}</p>
                </div>
                <p className="text-xs leading-relaxed italic" style={{ color: '#555' }}>{bundle.desc}</p>
                <div>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="font-black text-2xl" style={{ color: bundle.badgeColor }}>{bundle.priceLabel}</span>
                    {bundle.savingsLabel && <span className="text-xs" style={{ color: '#555' }}>{bundle.savingsLabel}</span>}
                  </div>
                  {bundle.masterBundle ? (
                    <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer" className="w-full py-2.5 rounded-xl font-black uppercase text-xs text-center block transition-all hover:opacity-90" style={{ background: '#E0B23A', color: '#000' }}>
                      👑 Consult on Discord
                    </a>
                  ) : (
                    <BundleAddButton bundle={bundle} onAdd={() => addItem({ slug: bundle.slug, name: bundle.name, preis: bundle.preis! })} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why complete sets */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: '🎯', title: 'By growers, for growers', text: 'Nando has been growing for years. Every bundle was built from real grow experience. No setups that sound good on paper. Only setups that work.' },
            { icon: '✅', title: 'No wrong purchase', text: 'LED, tent, exhaust and nutrients are exactly matched. No guessing, no compatibility issues, no expensive afterthoughts.' },
            { icon: '🚀', title: 'Ready from day one', text: 'Open the box, assemble, plug in. All parts are designed to work together. You can be up and running in a day.' },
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
          <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#555' }}>Explore more:</span>
          <a href="/en/shop" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs transition-all hover:opacity-80" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Autoflower Seed Shop</a>
          <a href="/en/sorten" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs transition-all hover:opacity-80" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>All Strains</a>
          <a href="/en/membership" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs transition-all hover:opacity-80" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Become a Member</a>
        </div>

        {/* Custom setup CTA */}
        <div className="mt-6 p-5 rounded-xl flex flex-col sm:flex-row items-center gap-4" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
          <div className="text-2xl">🔧</div>
          <div className="flex-1 text-center sm:text-left">
            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Configure your custom setup</div>
            <p className="text-sm" style={{ color: '#888' }}>None of the bundles fits exactly? Build your own. We configure it together on Discord.</p>
          </div>
          <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer" className="flex-shrink-0 px-5 py-2 rounded-lg font-black uppercase text-xs transition-all hover:opacity-80" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}>
            Open Discord →
          </a>
        </div>

        {/* Individual components */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid #2a2a2a', color: '#888' }}>Individual Components</div>
            <h2 className="font-black uppercase text-white text-2xl">Components À La Carte</h2>
            <p className="text-gray-500 text-sm mt-2">Expand, replace or upgrade your setup – find everything individually here.</p>
          </div>
          <div className="flex flex-col gap-10">
            <CategorySection title="Lighting / LED" icon="💡" products={LED} onAdd={addEquipItem} />
            <CategorySection title="Grow Tents" icon="🏕️" products={TENTS} onAdd={addEquipItem} />
            <CategorySection title="Climate & Ventilation" icon="💨" products={CLIMATE} onAdd={addEquipItem} />
            <CategorySection title="Substrate / Soil" icon="🌱" products={SOIL} onAdd={addEquipItem} />
            <CategorySection title="Nutrients & Fertilisers" icon="🧪" products={NUTRIENTS} onAdd={addEquipItem} />
            <CategorySection title="Seedling & Germination" icon="🌿" products={SEEDLING} onAdd={addEquipItem} />
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>FAQ</div>
            <h2 className="font-black uppercase text-white text-2xl">Which Kit Suits You?</h2>
            <p className="text-gray-500 text-sm mt-2">The most common questions about our autoflower complete grow kits.</p>
          </div>
          <div className="flex flex-col gap-3 max-w-3xl mx-auto">
            {[
              { q: 'Which autoflower grow kit is best for beginners?', a: 'The Starter Bundle (€249) is made for first-time growers. Compact 60x60 tent, 100W LED, everything matched together. No research required, no guesswork. Open the box, set it up, start growing.' },
              { q: 'What is the difference between Starter, Grower and Pro?', a: 'Starter for 1 to 2 plants and a first grow. Grower for 4 to 6 plants, more yield and control. Pro for 6 to 9 plants with full climate control and maximum quality. Master from €1,000 for individually configured professional setups.' },
              { q: 'Are the components in the complete set really matched together?', a: 'Yes. Every bundle was built from real growing experience. LED power, tent size, exhaust capacity and nutrients are exactly aligned. No wrong purchases, no incompatibilities.' },
              { q: 'Can I customise a complete kit?', a: 'The Master Bundle is always individually configured with Nando personally. For the other bundles: write on Discord and we will build your custom setup together.' },
              { q: 'Which grow kit do I need for professional cultivation?', a: 'The Pro Bundle (€749) covers 6 to 9 plants with full climate control. For even higher demands or a larger space, the Master Bundle is configured personally with Nando.' },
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

        {/* Versand + Support */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <div className="text-xl mb-2">📦</div>
            <div className="font-black uppercase text-sm text-white mb-1">Free Shipping over €120</div>
            <p className="text-xs" style={{ color: '#666' }}>Combine equipment with seeds – free shipping from €120 total order value. No tricks, no hidden fees.</p>
          </div>
          <div className="p-5 rounded-xl" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <div className="text-xl mb-2">💬</div>
            <div className="font-black uppercase text-sm text-white mb-1">Grow Support on Discord</div>
            <p className="text-xs mb-3" style={{ color: '#666' }}>Questions about equipment? Not sure which kit suits you? Come to Discord – direct advice from a grower.</p>
            <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer" className="inline-block px-4 py-1.5 rounded-lg font-black uppercase text-xs transition-all hover:opacity-80" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}>
              Open Discord →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
