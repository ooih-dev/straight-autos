import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { strains, getStrainBySlug } from '@/lib/strains'
import { getReportsByStrainSlug } from '@/lib/reports'
import { getStrainGenetics } from '@/lib/genetics'
import { getReviewsByStrainSlug, getAggregateRating } from '@/lib/reviews'
import AddToCartButton from '@/components/AddToCartButton'

const BASE = 'https://straight-autos.vercel.app'

export async function generateStaticParams() {
  return strains.map(s => ({ slug: s.slug }))
}

function translateSchwierigkeit(s: string): string {
  if (s === 'Anfänger') return 'Beginner'
  if (s === 'Fortgeschritten') return 'Intermediate'
  return s
}

function translateTyp(t: string): string {
  return t
    .replace('Indica-dominanter Hybrid', 'Indica-dominant Hybrid')
    .replace('Sativa-dominanter Hybrid', 'Sativa-dominant Hybrid')
    .replace('Ausgewogener Hybrid', 'Balanced Hybrid')
    .replace('Reiner Indica', 'Pure Indica')
    .replace('Reiner Sativa', 'Pure Sativa')
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const strain = getStrainBySlug(params.slug)
  if (!strain) return { title: 'Strain not found' }
  const url = `${BASE}/en/strains/${strain.slug}`
  const image = `${BASE}/strains/strain_v2_${strain.slug}_product.webp`
  return {
    title: `${strain.fullName} Seeds – ${strain.thc} THC | Straight Autos`,
    description: `Buy ${strain.fullName} autoflower seeds. ${strain.thc} THC, ${strain.ertrag} yield, ${strain.gesamtzyklus}. Genetics: ${strain.genetik}. Premium autoflower from Straight Autos.`,
    keywords: `${strain.name} autoflower, ${strain.name} seeds buy, ${strain.name} seeds, ${strain.name} strain, autoflower seeds straight autos`,
    alternates: {
      canonical: url,
      languages: {
        'de': `${BASE}/strains/${strain.slug}`,
        'en': url,
        'x-default': `${BASE}/strains/${strain.slug}`,
      },
    },
    openGraph: {
      title: `${strain.fullName} – ${strain.thc} THC Autoflower Seeds | Straight Autos`,
      description: `${strain.fullName}: ${strain.genetik}. ${strain.thc} THC, ${strain.ertrag} yield.`,
      url,
      type: 'website',
      locale: 'en_GB',
      images: [{ url: image, width: 800, height: 600, alt: `${strain.fullName} – Autoflower Seeds from Straight Autos` }],
    },
  }
}

export default function StrainDetailPageEN({ params }: { params: { slug: string } }) {
  const strain = getStrainBySlug(params.slug)
  if (!strain) notFound()

  const relatedStrains = strains.filter(s => s.slug !== strain.slug).slice(0, 4)
  const relatedReports = getReportsByStrainSlug(strain.slug)
  const genetics = getStrainGenetics(strain.slug)
  const strainReviews = getReviewsByStrainSlug(strain.slug)
  const aggRating = getAggregateRating(strain.slug)

  const productJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${strain.fullName} Seeds`,
    image: `${BASE}/strains/strain_v2_${strain.slug}_product.webp`,
    description: strain.beschreibung,
    brand: { '@type': 'Brand', name: 'Straight Autos' },
    sku: strain.slug,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: strain.preis.toFixed(2),
      availability: strain.tier === 'core' ? 'https://schema.org/InStock' : strain.tier === 'coming-soon' ? 'https://schema.org/PreOrder' : 'https://schema.org/OutOfStock',
      seller: { '@type': 'Organization', name: 'Straight Autos' },
    },
    ...(aggRating && aggRating.count > 0 && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: aggRating.average.toFixed(1),
        reviewCount: aggRating.count,
        bestRating: '5',
        worstRating: '1',
      },
    }),
  }

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      {/* Back navigation */}
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-2">
        <Link href="/en/shop" className="text-xs font-bold uppercase tracking-wider hover:text-yellow-400 transition-colors"
          style={{ color: '#555' }}>
          ← Back to Shop
        </Link>
      </div>

      {/* Hero */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Image */}
            <div>
              <div className="relative rounded-2xl overflow-hidden aspect-square" style={{ border: '1px solid #1a1a1a' }}>
                <Image src={`/strains/strain_${strain.slug}_plant.png`} alt={`${strain.fullName} plant`}
                  fill className="object-cover"
                   />
              </div>
            </div>

            {/* Details */}
            <div>
              <div className="flex gap-2 mb-4 flex-wrap">
                {strain.tier === 'core' ? (
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase" style={{ background: 'rgba(224,178,58,0.15)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.3)' }}>◆ Core Range</span>
                ) : strain.tier === 'coming-soon' ? (
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase" style={{ background: 'rgba(99,102,241,0.15)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.4)' }}>⏳ Coming Soon</span>
                ) : (
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase" style={{ background: 'rgba(255,68,68,0.15)', color: '#ff6666', border: '1px solid rgba(255,68,68,0.3)' }}>🔥 Limited Drop</span>
                )}
                {strain.badges.filter(b => b !== 'COMING SOON').map(b => (
                  <span key={b} className="px-3 py-1 rounded-full text-xs font-black uppercase" style={{ background: '#E0B23A', color: '#000' }}>{b}</span>
                ))}
              </div>

              <h1 className="font-black italic uppercase mb-2" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#fff' }}>
                {strain.fullName}
              </h1>
              <p className="text-sm mb-4" style={{ color: '#888' }}>{strain.genetik}</p>

              {/* Aggregate rating */}
              {aggRating && aggRating.count > 0 && (
                <div className="flex items-center gap-2 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} style={{ color: i < Math.round(aggRating.average) ? '#E0B23A' : '#2a2a2a', fontSize: '14px' }}>★</span>
                  ))}
                  <span className="text-xs text-gray-500">{aggRating.average.toFixed(1)} ({aggRating.count} reviews)</span>
                </div>
              )}

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { label: 'Genetics', value: strain.genetik },
                  { label: 'Type', value: translateTyp(strain.typ) },
                  { label: 'THC', value: strain.thc },
                  { label: 'CBD', value: strain.cbd ?? '<1%' },
                  { label: 'Flowering Time', value: strain.bluetezeit },
                  { label: 'Total Cycle', value: strain.gesamtzyklus },
                  { label: 'Yield', value: strain.ertrag },
                  { label: 'Height', value: strain.hoehe },
                  { label: 'Aroma', value: strain.aroma },
                  { label: 'Difficulty', value: translateSchwierigkeit(strain.schwierigkeit) },
                ].map(({ label, value }) => (
                  <div key={label} className="p-3 rounded-xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                    <p className="text-xs font-black uppercase tracking-wider mb-1" style={{ color: '#E0B23A' }}>{label}</p>
                    <p className="text-sm text-white font-bold">{value}</p>
                  </div>
                ))}
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs px-3 py-1 rounded-full" style={{ background: '#111', color: '#888', border: '1px solid #1a1a1a' }}>
                  🎁 Free Seeds from €35
                </span>
                <span className="text-xs px-3 py-1 rounded-full" style={{ background: '#111', color: '#888', border: '1px solid #1a1a1a' }}>
                  📦 Worldwide Shipping
                </span>
              </div>

              {/* Price + CTA */}
              {strain.tier === 'coming-soon' ? (
                <div className="rounded-2xl p-5 mb-4" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.35)' }}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full font-black uppercase text-xs tracking-widest" style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.6)', color: '#a5b4fc' }}>
                      ⏳ COMING SOON
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed mb-4">
                    This strain is not yet available. It will drop as an exclusive release. Sign up to be the first to know when it launches.
                  </p>
                  <Link href="/en/membership" className="block w-full py-3 rounded-lg font-black uppercase text-center text-sm transition-all"
                    style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.5)', color: '#a5b4fc' }}>
                    🔔 Get Notified – Sign Up
                  </Link>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-black text-3xl text-white">€{strain.preis}</span>
                    <span className="text-sm text-gray-500">3-pack</span>
                  </div>
                  {strain.tier === 'core' ? (
                    <AddToCartButton slug={strain.slug} name={strain.fullName} preis={strain.preis} />
                  ) : (
                    <div className="p-4 rounded-xl" style={{ background: 'rgba(255,68,68,0.08)', border: '1px solid rgba(255,68,68,0.2)' }}>
                      <p className="font-black text-sm uppercase" style={{ color: '#ff6666' }}>🔥 Limited Drop — Get notified</p>
                      <p className="text-xs text-gray-500 mt-1">
                        <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
                          Follow @straightnando on Telegram
                        </a>
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="py-10" style={{ background: '#0d0d0d' }}>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-black italic uppercase text-xl mb-4" style={{ color: '#E0B23A' }}>About this Strain</h2>
          <p className="text-sm text-gray-400 leading-relaxed mb-6">{strain.beschreibung}</p>

          {/* Grow tip */}
          <div className="p-5 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
            <p className="text-xs font-black uppercase tracking-wider mb-2" style={{ color: '#E0B23A' }}>💡 Grow Tip</p>
            <p className="text-sm text-gray-400 leading-relaxed">{strain.growTipp}</p>
          </div>
        </div>
      </section>

      {/* Terpenes & Effects */}
      <section className="py-10" style={{ background: '#0a0a0a' }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
              <h3 className="font-black text-xs uppercase mb-3" style={{ color: '#E0B23A' }}>Terpenes</h3>
              <div className="flex flex-wrap gap-2">
                {strain.terpene.map(t => (
                  <span key={t} className="px-2 py-1 rounded text-xs" style={{ background: '#1a1a1a', color: '#888' }}>{t}</span>
                ))}
              </div>
            </div>
            <div className="p-5 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
              <h3 className="font-black text-xs uppercase mb-3" style={{ color: '#E0B23A' }}>Flavour</h3>
              <p className="text-sm text-gray-400">{strain.geschmack}</p>
            </div>
            <div className="p-5 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
              <h3 className="font-black text-xs uppercase mb-3" style={{ color: '#E0B23A' }}>Effect</h3>
              <p className="text-sm text-gray-400">{strain.effekt}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      {strainReviews.length > 0 && (
        <section className="py-10" style={{ background: '#0d0d0d' }}>
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="font-black italic uppercase text-xl mb-6" style={{ color: '#E0B23A' }}>
              Grower Reviews
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {strainReviews.map((review, i) => (
                <div key={i} className="p-4 rounded-xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-black text-sm text-white">{review.autor}</p>
                      <p className="text-xs" style={{ color: '#555' }}>{review.location}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <span key={j} style={{ color: j < review.stars ? '#E0B23A' : '#2a2a2a', fontSize: '12px' }}>★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed mb-2">{review.text}</p>
                  {review.verifiziert && <p className="text-xs" style={{ color: '#E0B23A' }}>✓ Verified buyer</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Grow Reports */}
      {relatedReports.length > 0 && (
        <section className="py-10" style={{ background: '#0a0a0a' }}>
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="font-black italic uppercase text-xl mb-6" style={{ color: '#E0B23A' }}>Grow Reports</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedReports.map(r => (
                <Link key={r.slug} href={`/en/anbauberichte`}
                  className="p-4 rounded-xl hover:border-yellow-400/30 transition-colors"
                  style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                  <p className="font-black text-sm text-white mb-1">{r.strain}</p>
                  <p className="text-xs" style={{ color: '#666' }}>{r.autor} · {r.ergebnis.ertrag}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related strains */}
      <section className="py-10" style={{ background: '#080808' }}>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-black italic uppercase text-xl mb-6" style={{ color: '#E0B23A' }}>You might also like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {relatedStrains.map(s => (
              <Link key={s.slug} href={`/en/strains/${s.slug}`}
                className="block rounded-xl overflow-hidden hover:-translate-y-1 transition-transform"
                style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                <div className="relative h-28">
                  <Image src={`/strains/strain_${s.slug}.png`} alt={s.fullName} fill className="object-cover" />
                </div>
                <div className="p-3">
                  <p className="font-black text-xs text-white">{s.name}</p>
                  <p className="text-xs" style={{ color: '#E0B23A' }}>{s.thc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
