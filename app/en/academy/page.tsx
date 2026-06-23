import type { Metadata } from 'next'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Grow Academy – Autoflower Knowledge | Straight Autos' },
  description: 'The Straight Autos Grow Academy: everything you need to know about autoflower cultivation. Germination, lighting, nutrients, LST, harvest and more. From seed to harvest.',
  alternates: {
    canonical: `${BASE}/en/academy`,
    languages: { 'de': `${BASE}/academy`, 'en': `${BASE}/en/academy`, 'x-default': `${BASE}/academy` },
  },
  openGraph: {
    title: 'Grow Academy – Autoflower Knowledge | Straight Autos',
    description: 'Complete autoflower grow knowledge. From germination to harvest. Free guide by Gypsynando.',
    url: `${BASE}/en/academy`,
    type: 'website',
    locale: 'en_GB',
  },
}

const modules = [
  {
    num: '01',
    title: 'Autoflower Basics',
    topics: ['What are autoflowers?', 'Ruderalis genetics explained', 'Auto vs. Photoperiod'],
    content: [
      { h: 'What are autoflowers?', p: 'Autoflower strains contain Cannabis ruderalis genetics, which means they flower based on age rather than light cycle. This makes them faster (typically 10-14 weeks seed-to-harvest), more compact, and much more forgiving for beginners.' },
      { h: 'Ruderalis genetics', p: 'Cannabis ruderalis originates from Central Asia and Eastern Europe where it developed its auto-flowering ability to cope with short summers. Today\'s autoflowers are F1 or F2+ crosses of ruderalis with high-quality Indica/Sativa strains, combining the ease of auto-flowering with the potency and flavor of premium genetics.' },
      { h: 'Auto vs. Photoperiod', p: 'Photoperiod strains require a 12/12 light cycle to trigger flowering. Autoflowers flower automatically after 3-5 weeks regardless of light schedule. This means: no light-period changes needed, faster harvests, and the possibility to run different strains simultaneously.' },
    ],
  },
  {
    num: '02',
    title: 'Germination',
    topics: ['Glass-water method', 'Substrate and pot', 'Common mistakes'],
    content: [
      { h: 'The glass-water method', p: 'Place seeds in a glass of water at room temperature (22-25°C) for 12-24 hours. The seeds should sink to the bottom within this time. Once the taproot is 2-5mm long, carefully transfer to your substrate.' },
      { h: 'Substrate and first pot', p: 'For autoflowers, start directly in the final container (3-5L for smaller strains, 7-10L for larger). A light, well-draining substrate with low initial nutrients is ideal. Pre-soak the soil and make a small hole (1-2cm) for the seed.' },
      { h: 'Common mistakes', p: 'Overwatering is the most common beginner mistake. The substrate should be moist, not waterlogged. Only water the area directly around the seedling. Keep temperatures between 22-26°C and humidity at 65-70% during seedling stage.' },
    ],
  },
  {
    num: '03',
    title: 'Lighting & Pots',
    topics: ['PPFD / DLI', 'LED, HPS, CMH', 'Fabric pots'],
    content: [
      { h: 'Light intensity: PPFD and DLI', p: 'For autoflowers, target 400-600 PPFD during seedling (first 2 weeks), ramping up to 800-1000 PPFD during vegetative and 1000-1200+ PPFD during flowering. A 20/4 or 18/6 light schedule works well throughout.' },
      { h: 'LED vs HPS vs CMH', p: 'Modern full-spectrum LED panels are the best choice for home growers: energy efficient, low heat, excellent spectrum. HPS gives good yields but runs hot. CMH offers great spectrum similar to natural light and is a good middle ground.' },
      { h: 'Fabric pots', p: 'Fabric pots prevent overwatering by allowing air pruning of roots and better oxygen exchange. They also prevent root circling. 3-5L for compact autoflowers, 7-10L for vigorous strains like Gorilla Skittlez or SSH.' },
    ],
  },
  {
    num: '04',
    title: 'Nutrients & Watering',
    topics: ['NPK explained', 'EC/pH schedule', 'Organic vs. Mineral'],
    content: [
      { h: 'NPK basics', p: 'Nitrogen (N) drives vegetative growth, Phosphorus (P) supports root and flower development, Potassium (K) aids overall plant health and bud density. During veg use a higher N ratio; during flowering shift toward P and K.' },
      { h: 'EC and pH management', p: 'pH should stay at 6.0-6.5 in soil (5.5-6.2 in coco/hydro). EC during seedling: 0.4-0.8, veg: 1.0-1.4, early flower: 1.4-1.8, late flower: 1.8-2.2, flush: EC below 0.5. Always measure both going in and in your runoff.' },
      { h: 'Organic vs. mineral nutrients', p: 'Organic nutrients (worm castings, bat guano, fish emulsion) build a living soil with beneficial microbes and are more forgiving. Mineral nutrients give precise control and faster results but have a smaller margin for error. Both work well for autoflowers.' },
    ],
  },
  {
    num: '05',
    title: 'LST & Training',
    topics: ['LST step-by-step', 'Defoliation', 'No topping autos'],
    content: [
      { h: 'LST (Low Stress Training) for autos', p: 'Unlike photoperiods, autoflowers should not be topped or FIMmed because they have a fixed life cycle and cannot recover lost time. LST is the ideal technique: gently bend and tie down the main stem and branches to create an even canopy and expose more bud sites to light.' },
      { h: 'Step-by-step LST', p: 'Start LST at week 2-3 when the plant has 4-5 nodes. Gently bend the main stem away from center using soft ties. As new growth emerges, continue training to maintain a flat, even canopy. Keep topping stems horizontal, not vertical.' },
      { h: 'Light defoliation', p: 'Remove fan leaves that are blocking lower bud sites during weeks 3-5. Remove no more than 15-20% of fan leaves at once. Leave fan leaves that are getting direct light as they power photosynthesis. Less is more with autoflowers.' },
    ],
  },
  {
    num: '06',
    title: 'Harvest, Dry & Cure',
    topics: ['Trichome method', 'Slow dry', 'Curing'],
    content: [
      { h: 'Trichome assessment', p: 'The most reliable harvest indicator: use a 60-100x loupe or jeweler\'s loop to examine trichomes. Clear = too early. Milky white = peak THC, energetic effect. Amber = THC degrading to CBN, more relaxing/sedative effect. Most prefer 70-90% milky with some amber.' },
      { h: 'Slow dry', p: 'After harvest, trim and hang branches upside down in a dark space at 15-18°C and 45-55% humidity. Aim for a 10-14 day dry. Too fast = harsh smoke and hay smell. Too slow = risk of mould. The stem should snap, not bend, when ready.' },
      { h: 'Curing', p: 'Cure in sealed glass jars at 62% humidity (use Boveda packs). Open jars once or twice daily for the first week to release moisture. After 2 weeks the smell should transform from green/chlorophyll to the strain\'s true terpene profile. 4-8 weeks for premium results.' },
    ],
  },
  {
    num: '07',
    title: 'Common Mistakes',
    topics: ['Overwatering', 'pH issues', 'Nutrient burn'],
    content: [
      { h: 'Overwatering', p: 'The most common mistake. Signs: drooping leaves, slow growth, yellowing. Allow the top 2-3cm of soil to dry out before watering again. Lift the pot — if it\'s light, water; if heavy, wait. Autoflowers prefer slightly dry conditions over wet.' },
      { h: 'pH fluctuations', p: 'Incorrect pH locks out nutrients even when they are present. Test every watering. If you see interveinal chlorosis, check pH first. A simple soil pH meter or digital pH pen will save your grow.' },
      { h: 'Nutrient burn and deficiency', p: 'Brown/crispy leaf tips = too many nutrients (nutrient burn). Reduce EC and flush. Yellow leaves from bottom up = nitrogen deficiency. Yellow between veins = likely magnesium deficiency. Always diagnose before treating.' },
    ],
  },
]

export default function AcademyPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>

      {/* Hero */}
      <section className="py-24 text-center" style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1000 0%, #0a0a0a 60%)' }}>
        <div className="max-w-3xl mx-auto px-4">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
            STRAIGHT AUTOS GROW ACADEMY
          </span>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
            <span className="text-chrome block">GROW</span>
            <span className="text-gold-gradient block">ACADEMY</span>
          </h1>
          <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-xl mx-auto">
            Everything you need to grow premium autoflowers. From seed to harvest. Written from real grow experience by Gypsynando.
          </p>
          {/* Module navigation */}
          <div className="flex flex-wrap gap-2 justify-center">
            {modules.map(m => (
              <a key={m.num} href={`#module-${m.num}`}
                className="px-3 py-1.5 rounded-lg text-xs font-black uppercase transition-all"
                style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>
                {m.num} {m.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-16" style={{ background: '#0d0d0d' }}>
        <div className="max-w-4xl mx-auto px-4 space-y-12">
          {modules.map(m => (
            <div key={m.num} id={`module-${m.num}`} className="p-8 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
              <div className="flex items-start gap-5 mb-6">
                <span className="font-black text-3xl flex-shrink-0" style={{ color: '#E0B23A' }}>{m.num}</span>
                <div>
                  <h2 className="font-black italic uppercase text-xl text-white">{m.title}</h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {m.topics.map(t => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded" style={{ background: '#1a1a1a', color: '#666' }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-5">
                {m.content.map(c => (
                  <div key={c.h}>
                    <h3 className="font-black text-sm uppercase mb-2" style={{ color: '#E0B23A' }}>{c.h}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{c.p}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center" style={{ background: '#0a0a0a' }}>
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-black italic uppercase text-2xl mb-4" style={{ color: '#E0B23A' }}>
            Questions about your grow?
          </h2>
          <p className="text-sm text-gray-400 mb-8">
            Nando answers grow questions directly on Discord. No bot, no ticket system. Real grow support.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
              className="btn-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Join Discord
            </a>
            <Link href="/en/services" className="btn-outline-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Grow Consulting
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
