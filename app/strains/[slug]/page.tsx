import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { strains, getStrainBySlug } from '@/lib/strains'
import { getReportsByStrainSlug } from '@/lib/reports'
import { getStrainGenetics } from '@/lib/genetics'
import { getGrowNote } from '@/lib/grow-notes'
import { getReviewsByStrainSlug, getAggregateRating } from '@/lib/reviews'
import AddToCartButton from '@/components/AddToCartButton'
import GrowNotesSection from '@/components/GrowNotesSection'
import GenetikDeepSection from '@/components/GenetikDeepSection'
import NewsletterBox from '@/components/NewsletterBox'

export async function generateStaticParams() {
  return strains.map(s => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const strain = getStrainBySlug(params.slug)
  if (!strain) return { title: 'Strain nicht gefunden' }
  const url = `https://straight-autos.vercel.app/strains/${strain.slug}`
  const image = `https://straight-autos.vercel.app/strains/strain_v2_${strain.slug}_product.webp`
  return {
    title: `${strain.fullName} Samen kaufen – ${strain.thc} THC`,
    description: `${strain.fullName} Autoflower Samen kaufen. ${strain.thc} THC, ${strain.ertrag} Ertrag, ${strain.gesamtzyklus}. Genetik: ${strain.genetik}. ${strain.beschreibung.slice(0, 100)}…`,
    keywords: `${strain.name} autoflower, ${strain.name} samen kaufen, ${strain.name} seeds, ${strain.name} strain, autoflower samen straight autos`,
    alternates: {
      canonical: url,
      languages: {
        'de': url,
        'en': `https://straight-autos.vercel.app/en/strains/${strain.slug}`,
        'x-default': url,
      },
    },
    openGraph: {
      title: `${strain.fullName} – ${strain.thc} THC Autoflower Samen | Straight Autos`,
      description: `${strain.fullName}: ${strain.genetik}. ${strain.thc} THC, ${strain.ertrag} Ertrag. ${strain.beschreibung.slice(0, 120)}`,
      url,
      type: 'website',
      locale: 'de_DE',
      images: [{ url: image, width: 800, height: 600, alt: `${strain.fullName} – Autoflower Samen von Straight Autos` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${strain.fullName} – ${strain.thc} THC | Straight Autos`,
      description: `${strain.genetik} · ${strain.thc} THC · ${strain.ertrag} · 3er-Pack ab €${strain.preis}`,
      images: [image],
    },
  }
}

export default function StrainDetailPage({ params }: { params: { slug: string } }) {
  const strain = getStrainBySlug(params.slug)
  if (!strain) notFound()

  const relatedStrains = strains
    .filter(s => s.slug !== strain.slug)
    .slice(0, 4)

  const relatedReports = getReportsByStrainSlug(strain.slug)
  const genetics = getStrainGenetics(strain.slug)
  const growNote = getGrowNote(strain.slug)
  const strainReviews = getReviewsByStrainSlug(strain.slug)
  const aggRating = getAggregateRating(strain.slug)

  const BASE = 'https://straight-autos.vercel.app'
  const productJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${strain.fullName} Samen`,
    image: `${BASE}/strains/strain_v2_${strain.slug}_product.webp`,
    description: strain.beschreibung,
    brand: { '@type': 'Brand', name: 'Straight Autos' },
    sku: strain.slug,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Genetik', value: strain.genetik },
      { '@type': 'PropertyValue', name: 'THC', value: strain.thc },
      { '@type': 'PropertyValue', name: 'Blütezeit', value: strain.bluetezeit },
      { '@type': 'PropertyValue', name: 'Terpene', value: strain.terpene.join(', ') },
      { '@type': 'PropertyValue', name: 'Gesamtzyklus', value: strain.gesamtzyklus },
      { '@type': 'PropertyValue', name: 'Ertrag', value: strain.ertrag },
    ],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: strain.preis.toFixed(2),
      availability: strain.tier === 'core' ? 'https://schema.org/InStock' : strain.tier === 'coming-soon' ? 'https://schema.org/PreOrder' : 'https://schema.org/OutOfStock',
      seller: { '@type': 'Organization', name: 'Straight Autos' },
    },
  }
  if (aggRating) {
    productJsonLd.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: String(aggRating.average),
      reviewCount: String(aggRating.count),
      bestRating: '5',
      worstRating: '1',
    }
    productJsonLd.review = strainReviews.slice(0, 3).map(r => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.autor },
      reviewBody: r.text,
      reviewRating: { '@type': 'Rating', ratingValue: String(r.stars), bestRating: '5', worstRating: '1' },
    }))
  } else if (relatedReports.length > 0) {
    productJsonLd.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: '5',
      reviewCount: String(relatedReports.length),
      bestRating: '5',
      worstRating: '1',
    }
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Strains', item: `${BASE}/shop` },
      { '@type': 'ListItem', position: 3, name: strain.fullName, item: `${BASE}/strains/${strain.slug}` },
    ],
  }

  const schwierigkeitColor = strain.schwierigkeit === 'Anfänger' ? '#22c55e' : '#f59e0b'

  const indicaWidth = strain.indicaSativa.startsWith('80% Ind') ? '80%'
    : strain.indicaSativa.startsWith('75% Ind') ? '75%'
    : strain.indicaSativa.startsWith('70% Ind') ? '70%'
    : strain.indicaSativa.startsWith('65% Ind') ? '65%'
    : strain.indicaSativa.startsWith('55% Ind') ? '55%'
    : strain.indicaSativa.startsWith('50%') ? '50%'
    : strain.indicaSativa.startsWith('80% Sat') ? '20%'
    : strain.indicaSativa.startsWith('70% Sat') ? '30%'
    : '35%'

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-4">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-yellow-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-yellow-400 transition-colors">Strains</Link>
          <span>/</span>
          <span className="text-gray-300">{strain.fullName}</span>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* ── Left column ── */}
          <div>
            {/* Main visual card */}
            <div
              className="rounded-2xl overflow-hidden mb-4 relative"
              style={{ border: `2px solid ${strain.farbe}50`, background: '#0a0a0a' }}
            >
              <div className="relative h-80 w-full">
                <Image
                  src={`/strains/strain_v2_${strain.slug}_product.webp`}
                  alt={`${strain.fullName} Autoflower Samen, professionelles Produktfoto, ${strain.thc} THC, ${strain.indicaSativa}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.2) 45%, transparent 70%)' }}
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="badge-auto text-sm px-3 py-1">AUTO</span>
                </div>
                {/* indica/sativa bar */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between text-xs font-bold mb-1" style={{ color: '#E0B23A' }}>
                    <span>{strain.indicaSativa}</span>
                  </div>
                  <div className="rounded-full overflow-hidden h-2" style={{ background: '#1a1a1a' }}>
                    <div
                      className="h-full rounded-full"
                      style={{ width: indicaWidth, background: `linear-gradient(90deg, ${strain.farbe}, #E0B23A)` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>INDICA</span>
                    <span>SATIVA</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Macro gallery image */}
            <div
              className="rounded-xl overflow-hidden mb-4 relative"
              style={{ border: `1px solid ${strain.farbe}30`, background: '#0a0a0a' }}
            >
              <div className="relative h-52 w-full">
                <Image
                  src={`/strains/strain_v2_${strain.slug}_macro.webp`}
                  alt={`${strain.fullName} Trichome Makro, extreme Nahaufnahme der Harzdrüsen, ${strain.thc} THC`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.75) 0%, transparent 50%)' }}
                />
                <div className="absolute bottom-3 left-3">
                  <span
                    className="px-2 py-0.5 rounded text-xs font-black uppercase tracking-wider"
                    style={{ background: 'rgba(224,178,58,0.15)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.3)' }}
                  >
                    🔬 Trichom-Makro
                  </span>
                </div>
              </div>
            </div>

            {/* Terpene tags */}
            <div className="rounded-xl p-4 mb-4" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
              <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
                Dominante Terpene
              </div>
              <div className="flex flex-wrap gap-2">
                {strain.terpene.map(t => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-bold uppercase"
                    style={{ background: 'rgba(224,178,58,0.12)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.3)' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: '🚚', title: 'Gratis-Versand + Merch', sub: 'ab 120€ freigeschaltet' },
                { icon: '🎁', title: 'Gratis Seeds', sub: 'ab 35€ Bestellwert' },
                { icon: '📦', title: 'Diskrete Lieferung', sub: 'Sicher & diskret verpackt' },
              ].map(b => (
                <div key={b.title} className="rounded-lg p-3 text-center" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
                  <div className="text-xl mb-1">{b.icon}</div>
                  <div className="font-black text-white uppercase" style={{ fontSize: '9px' }}>{b.title}</div>
                  <div className="text-gray-600 mt-0.5" style={{ fontSize: '9px' }}>{b.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right column ── */}
          <div>
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              {strain.tier === 'coming-soon' && (
                <span className="px-2 py-0.5 rounded font-black uppercase text-xs" style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.5)', color: '#a5b4fc', fontSize: '10px' }}>⏳ COMING SOON</span>
              )}
              {strain.badges.filter(b => b !== 'COMING SOON').map(badge => (
                <span
                  key={badge}
                  className="px-2 py-0.5 rounded font-black uppercase text-black text-xs"
                  style={{ background: '#E0B23A', fontSize: '10px' }}
                >
                  {badge}
                </span>
              ))}
              <span className="badge-auto">AUTO</span>
              <span
                className="px-2 py-0.5 rounded font-black uppercase text-xs"
                style={{ background: `${schwierigkeitColor}20`, color: schwierigkeitColor, border: `1px solid ${schwierigkeitColor}40`, fontSize: '10px' }}
              >
                {strain.schwierigkeit}
              </span>
            </div>

            {/* Title */}
            <h1
              className="font-black italic uppercase text-white mb-1"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.1 }}
            >
              {strain.name}
              <br />
              <span className="text-gold-gradient">Auto</span>
            </h1>

            {/* Genetics pill */}
            <div className="mb-4">
              <span className="text-xs text-gray-500">🧬 </span>
              <span className="text-xs font-semibold" style={{ color: '#E0B23A' }}>{strain.genetik}</span>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">{strain.beschreibung}</p>

            {/* Spec table */}
            <div className="rounded-xl mb-5 overflow-hidden" style={{ border: '1px solid #2a2a2a' }}>
              {/* Section: Potenz */}
              <div className="px-4 py-2" style={{ background: 'rgba(224,178,58,0.08)', borderBottom: '1px solid #2a2a2a' }}>
                <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#E0B23A' }}>Potenz & Typ</span>
              </div>
              <div className="grid grid-cols-2" style={{ background: '#111' }}>
                <SpecRow icon="💪" label="THC" value={strain.thc} />
                {strain.cbd && <SpecRow icon="🌿" label="CBD" value={strain.cbd} />}
                <SpecRow icon="⚡" label="Typ" value={strain.typ} />
                <SpecRow icon="📊" label="Genetik-Split" value={strain.indicaSativa} />
              </div>

              {/* Section: Grow */}
              <div className="px-4 py-2" style={{ background: 'rgba(224,178,58,0.08)', borderBottom: '1px solid #2a2a2a', borderTop: '1px solid #2a2a2a' }}>
                <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#E0B23A' }}>Grow-Daten</span>
              </div>
              <div className="grid grid-cols-2" style={{ background: '#111' }}>
                <SpecRow icon="⏱" label="Blütezeit" value={strain.bluetezeit} />
                <SpecRow icon="🗓" label="Gesamtzyklus" value={strain.gesamtzyklus} />
                <SpecRow icon="📦" label="Ertrag indoor" value={strain.ertrag} />
                {strain.ertragProPflanze && <SpecRow icon="🪴" label="Pro Pflanze" value={strain.ertragProPflanze} />}
                <SpecRow icon="📏" label="Höhe" value={strain.hoehe} />
              </div>

              {/* Section: Aroma */}
              <div className="px-4 py-2" style={{ background: 'rgba(224,178,58,0.08)', borderBottom: '1px solid #2a2a2a', borderTop: '1px solid #2a2a2a' }}>
                <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#E0B23A' }}>Aroma & Effekt</span>
              </div>
              <div className="grid grid-cols-2" style={{ background: '#111' }}>
                <SpecRow icon="👃" label="Aroma" value={strain.aroma} />
                <SpecRow icon="👅" label="Geschmack" value={strain.geschmack} />
                <SpecRow icon="✨" label="Effekt / Wirkung" value={strain.effekt} fullWidth />
              </div>
            </div>

            {/* Grow tip */}
            <div className="rounded-xl p-4 mb-5" style={{ background: 'rgba(224,178,58,0.05)', border: '1px solid rgba(224,178,58,0.25)' }}>
              <div className="flex gap-2 items-start">
                <span className="text-lg flex-shrink-0">💡</span>
                <div>
                  <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Grow-Tipp</div>
                  <p className="text-sm text-gray-300 leading-relaxed">{strain.growTipp}</p>
                </div>
              </div>
            </div>

            {strain.tier === 'coming-soon' ? (
              /* ── Coming Soon CTA ── */
              <div>
                <div className="rounded-2xl p-5 mb-4" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.35)' }}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full font-black uppercase text-xs tracking-widest" style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.6)', color: '#a5b4fc' }}>
                      ⏳ COMING SOON
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed mb-4">
                    Diese Sorte ist noch nicht kaufbar. Sie kommt als exklusiver Drop. Trag dich in den Newsletter ein und du bekommst als Erstes Bescheid, wenn der Release-Termin feststeht.
                  </p>
                  <NewsletterBox compact />
                </div>
                <p className="text-xs text-gray-600 mb-4">
                  Nur für Sammelzwecke. Nicht zum Anbau bestimmt. / For collection purposes only.
                </p>
                <div className="p-4 rounded-xl" style={{ background: 'rgba(224,178,58,0.04)', border: '1px solid rgba(224,178,58,0.2)' }}>
                  <p className="text-sm text-gray-400">
                    Fragen zu dieser Sorte?{' '}
                    <Link href="/contact" className="font-bold hover:text-white transition-colors" style={{ color: '#E0B23A' }}>
                      Kontaktiere Nando direkt →
                    </Link>
                  </p>
                </div>
              </div>
            ) : (
              /* ── Normal purchase CTA ── */
              <div>
                <div className="rounded-xl p-3 mb-5" style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.2)' }}>
                  <div className="flex gap-2 items-center">
                    <span>🎁</span>
                    <span className="text-sm font-bold" style={{ color: '#E0B23A' }}>Gratis Seeds ab 35€ Bestellwert</span>
                    <span className="text-xs text-gray-500">im Warenkorb erreichbar</span>
                  </div>
                </div>
                <div className="flex items-end gap-4 mb-4">
                  <div>
                    <div className="text-xs text-gray-600 uppercase tracking-widest mb-1">3er-Pack</div>
                    <div className="font-black text-4xl" style={{ color: '#E0B23A' }}>€{strain.preis},00</div>
                  </div>
                  <div className="text-xs text-gray-500 pb-1">
                    inkl. MwSt.<br />zzgl. Versand
                  </div>
                </div>
                <AddToCartButton slug={strain.slug} name={strain.name} preis={strain.preis} />
                <p className="text-xs text-gray-600 mb-4">
                  Nur für Sammelzwecke. Nicht zum Anbau bestimmt. / For collection purposes only.
                </p>
                <div className="p-4 rounded-xl" style={{ background: 'rgba(224,178,58,0.04)', border: '1px solid rgba(224,178,58,0.2)' }}>
                  <p className="text-sm text-gray-400">
                    Fragen zu dieser Sorte?{' '}
                    <Link href="/contact" className="font-bold hover:text-white transition-colors" style={{ color: '#E0B23A' }}>
                      Kontaktiere Nando direkt →
                    </Link>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Genetik & Herkunft Panel ── */}
        {genetics && (
          <div className="mt-12">
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: '1px solid rgba(224,178,58,0.25)', background: '#0e0e0e' }}
            >
              {/* Header */}
              <div
                className="px-6 py-5 flex flex-wrap items-center justify-between gap-4"
                style={{ background: 'rgba(224,178,58,0.06)', borderBottom: '1px solid rgba(224,178,58,0.15)' }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🧬</span>
                  <div>
                    <h2 className="font-black italic uppercase text-white text-xl">
                      Genetik & <span className="text-gold-gradient">Herkunft</span>
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Verifizierte Abstammung · Breeder-Informationen · Origin Story
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider"
                    style={genetics.dokumentiert
                      ? { background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.35)', color: '#22c55e' }
                      : { background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.35)', color: '#f97316' }}
                  >
                    {genetics.dokumentiert ? '✅ Gut dokumentiert' : '⚠️ Teilweise dokumentiert'}
                  </span>
                  <Link
                    href="/stammbaum"
                    className="text-xs font-black uppercase tracking-wider transition-colors hover:text-white"
                    style={{ color: '#E0B23A' }}
                  >
                    Stammbaum →
                  </Link>
                </div>
              </div>

              <div className="p-6">
                {/* Genetik summary row */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
                  {[
                    { icon: '🧬', label: 'Kreuzung', value: strain.genetik },
                    { icon: '⚡', label: 'Typ', value: `${strain.typ} · ${strain.indicaSativa}` },
                    { icon: '💪', label: 'THC', value: strain.thc },
                    { icon: '🌸', label: 'Terpene', value: strain.terpene.join(' · ') },
                    { icon: '👃', label: 'Aroma', value: strain.aroma },
                    { icon: '✨', label: 'Effekt', value: strain.effekt },
                    { icon: '⏱', label: 'Blütezeit (Auto)', value: strain.bluetezeit },
                    { icon: '📦', label: 'Ertrag', value: strain.ertragProPflanze ?? strain.ertrag },
                  ].map(row => (
                    <div
                      key={row.label}
                      className="rounded-xl p-3"
                      style={{ background: '#111', border: '1px solid #1e1e1e' }}
                    >
                      <div className="text-xs text-gray-600 uppercase tracking-wider font-bold mb-1">{row.icon} {row.label}</div>
                      <div className="text-xs font-semibold text-white leading-snug">{row.value}</div>
                    </div>
                  ))}
                </div>

                {/* Elternlinien & Origin Story — member-gated */}
                <GenetikDeepSection eltern={genetics.eltern} originStory={genetics.originStory} />

                {/* Stammbaum CTA */}
                <div className="mt-5 flex items-center justify-between flex-wrap gap-3">
                  <p className="text-xs text-gray-600">
                    Alle Stammbaum-Daten basieren auf verifizierten Quellen (Leafly, AllBud, Seedfinder).
                  </p>
                  <Link
                    href="/stammbaum"
                    className="text-xs font-black uppercase tracking-wider px-4 py-2 rounded-lg transition-colors"
                    style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}
                  >
                    🌳 Kompletten Stammbaum erkunden →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Bewertungen ── */}
        {strainReviews.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-black italic uppercase text-white text-2xl">
                  Grower <span className="text-gold-gradient">Bewertungen</span>
                </h2>
                {aggRating && (
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} style={{ color: i < Math.round(aggRating.average) ? '#E0B23A' : '#333', fontSize: '14px' }}>★</span>
                      ))}
                    </div>
                    <span className="font-black text-sm" style={{ color: '#E0B23A' }}>{aggRating.average}</span>
                    <span className="text-xs text-gray-600">({aggRating.count} Bewertungen)</span>
                  </div>
                )}
              </div>
              <Link href="/stories" className="text-sm font-bold hover:text-white transition-colors" style={{ color: '#E0B23A' }}>
                Alle Stories →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {strainReviews.map(r => (
                <div
                  key={r.id}
                  className="rounded-xl p-5"
                  style={{ background: '#111', border: '1px solid rgba(224,178,58,0.15)' }}
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="font-black text-white text-sm">{r.autor}</div>
                      <div className="text-xs text-gray-600 mt-0.5">{r.location} · {r.erfahrung}</div>
                    </div>
                    <div className="flex gap-0.5 flex-shrink-0">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} style={{ color: i < r.stars ? '#E0B23A' : '#2a2a2a', fontSize: '13px' }}>★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed">&ldquo;{r.text}&rdquo;</p>
                  <div className="flex items-center gap-2 mt-3 pt-3" style={{ borderTop: '1px solid #1a1a1a' }}>
                    {r.verifiziert && (
                      <span className="text-xs text-green-600 font-bold">✓ Verifizierter Käufer</span>
                    )}
                    <span className="text-xs text-gray-700 ml-auto">{r.datum}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Community Grow-Berichte ── */}
        {relatedReports.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-black italic uppercase text-white text-2xl">
                Community <span className="text-gold-gradient">Berichte</span>
              </h2>
              <Link href="/anbauberichte" className="text-sm font-bold hover:text-white transition-colors" style={{ color: '#E0B23A' }}>
                Alle Berichte →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedReports.map(r => (
                <Link key={r.slug} href={`/anbauberichte/${r.slug}`} className="group block">
                  <div
                    className="rounded-xl p-5 h-full transition-transform group-hover:-translate-y-1"
                    style={{ background: '#111', border: '1px solid rgba(224,178,58,0.18)' }}
                  >
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {r.tags.slice(0, 2).map(t => (
                        <span key={t} className="px-2 py-0.5 rounded text-xs font-bold text-black" style={{ background: '#E0B23A', fontSize: '10px' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="font-black text-xs uppercase mb-1 group-hover:text-yellow-400 transition-colors" style={{ color: '#E0B23A' }}>
                      {r.autor} · {r.ort}
                    </div>
                    <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-2">{r.excerpt}</p>
                    <div className="flex gap-4">
                      <div>
                        <div className="font-black text-sm" style={{ color: '#E0B23A' }}>{r.ergebnis.ertrag}</div>
                        <div className="text-gray-600 uppercase tracking-wider" style={{ fontSize: '9px' }}>Ertrag</div>
                      </div>
                      <div>
                        <div className="font-black text-sm text-white">{r.ergebnis.dauer}</div>
                        <div className="text-gray-600 uppercase tracking-wider" style={{ fontSize: '9px' }}>Dauer</div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ── Nandos Grow-Notes (member-gated) ── */}
        {growNote && (
          <GrowNotesSection note={growNote} strainName={strain.name} />
        )}

        {/* ── Related Strains ── */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-black italic uppercase text-white text-2xl">
              Das könnte dir <span className="text-gold-gradient">auch gefallen</span>
            </h2>
            <Link href="/shop" className="text-sm font-bold hover:text-white transition-colors" style={{ color: '#E0B23A' }}>
              Alle ansehen →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {relatedStrains.map(s => (
              <Link key={s.slug} href={`/strains/${s.slug}`} className="group">
                <div className="rounded-xl overflow-hidden card-dark transition-transform group-hover:-translate-y-1">
                  <div className="h-28 relative overflow-hidden">
                    <Image
                      src={`/strains/strain_v2_${s.slug}_macro.webp`}
                      alt={`${s.fullName} Autoflower Samen, Trichome Makro-Nahaufnahme, ${s.thc} THC`}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 60%)' }}
                    />
                  </div>
                  <div className="p-3">
                    <div className="font-black text-xs uppercase text-white mb-1 group-hover:text-yellow-400 transition-colors">{s.name}</div>
                    <div className="text-xs text-gray-500 mb-1">{s.thc} THC</div>
                    <div className="font-black text-sm" style={{ color: '#E0B23A' }}>€{s.preis},00</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function SpecRow({
  icon,
  label,
  value,
  fullWidth,
}: {
  icon: string
  label: string
  value: string
  fullWidth?: boolean
}) {
  return (
    <div
      className={`flex gap-2 items-start p-3 ${fullWidth ? 'col-span-2' : ''}`}
      style={{ borderBottom: '1px solid #1a1a1a' }}
    >
      <span className="text-sm flex-shrink-0 mt-0.5">{icon}</span>
      <div className="min-w-0">
        <div className="text-xs text-gray-500 uppercase tracking-wider font-bold leading-tight">{label}</div>
        <div className="text-sm text-white font-semibold leading-snug mt-0.5">{value}</div>
      </div>
    </div>
  )
}
