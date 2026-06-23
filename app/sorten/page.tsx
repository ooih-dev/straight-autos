'use client'

import Link from 'next/link'
import Image from 'next/image'
import { strains, getGeneticsClass, GENETICS_BADGE_STYLE, GeneticsClass } from '@/lib/strains'
import { useState, useMemo } from 'react'
import { useCart } from '@/lib/cart-context'
import NewsletterBox from '@/components/NewsletterBox'

type GeneticsFilter = 'Alle' | GeneticsClass
type TierFilter = 'Alle' | 'core' | 'drop' | 'coming-soon'

const CHIP_ACTIVE = { background: '#E0B23A', color: '#000', border: '1px solid #E0B23A' }
const CHIP_INACTIVE = { background: 'transparent', color: '#777', border: '1px solid #2a2a2a' }

function GeneticsBadge({ typ }: { typ: string }) {
  const cls = getGeneticsClass(typ)
  const style = GENETICS_BADGE_STYLE[cls]
  return (
    <span
      className="px-1.5 py-0.5 rounded text-xs font-black"
      style={{ background: style.bg, color: style.color }}
    >
      {style.label}
    </span>
  )
}

function StrainCard({ strain, onAdd }: { strain: (typeof strains)[0]; onAdd: () => void }) {
  const [justAdded, setJustAdded] = useState(false)
  const isCore = strain.tier === 'core'
  const isComingSoon = strain.tier === 'coming-soon'

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault()
    onAdd()
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1200)
  }

  const genetics = getGeneticsClass(strain.typ)
  const gStyle = GENETICS_BADGE_STYLE[genetics]

  return (
    <Link href={`/strains/${strain.slug}`} className="group block">
      <div
        className="rounded-xl overflow-hidden relative"
        style={{
          background: '#161616',
          border: isComingSoon ? '1px solid rgba(99,102,241,0.4)' : '1px solid #2a2a2a',
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.borderColor = isComingSoon ? 'rgba(99,102,241,0.7)' : gStyle.color + '55'
          el.style.transform = 'translateY(-4px)'
          el.style.boxShadow = isComingSoon ? '0 15px 40px rgba(99,102,241,0.15)' : `0 15px 40px ${gStyle.color}22`
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.borderColor = isComingSoon ? 'rgba(99,102,241,0.4)' : '#2a2a2a'
          el.style.transform = 'translateY(0)'
          el.style.boxShadow = 'none'
        }}
      >
        {/* Badges row */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
          <GeneticsBadge typ={strain.typ} />
          {isComingSoon ? (
            <span className="px-1.5 py-0.5 rounded font-black text-xs" style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.6)', color: '#818cf8', fontSize: '8px' }}>⏳ DROP</span>
          ) : isCore ? (
            <span className="px-1.5 py-0.5 rounded font-black text-xs" style={{ background: '#E0B23A', color: '#000', fontSize: '8px' }}>◆ CORE</span>
          ) : (
            <span className="px-1.5 py-0.5 rounded font-black text-xs" style={{ background: 'rgba(255,80,20,0.15)', border: '1px solid rgba(255,100,30,0.6)', color: '#ff7a3a', fontSize: '8px' }}>🔥 DROP</span>
          )}
          {strain.isNew && (
            <span className="px-1.5 py-0.5 rounded text-black font-black" style={{ background: '#E0B23A', fontSize: '9px' }}>NEU</span>
          )}
        </div>

        {/* Strain image */}
        <div className="h-40 relative overflow-hidden">
          <Image
            src={`/strains/strain_v2_${strain.slug}_product.png`}
            alt={strain.fullName}
            fill
            className={`object-cover group-hover:scale-105 transition-transform duration-500${isComingSoon ? ' opacity-80' : ''}`}
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement
              img.src = `/strains/strain_${strain.slug}.png`
            }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(22,22,22,0.9) 0%, transparent 55%)' }} />
          {isComingSoon && (
            <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(10,10,30,0.35)' }}>
              <span className="px-3 py-1 rounded-full font-black uppercase text-xs tracking-widest" style={{ background: 'rgba(99,102,241,0.25)', border: '1px solid rgba(99,102,241,0.7)', color: '#a5b4fc' }}>
                COMING SOON
              </span>
            </div>
          )}
          <div className="absolute bottom-2 right-2">
            <span className="text-xs font-black" style={{ color: '#E0B23A' }}>{strain.thc} THC</span>
          </div>
        </div>

        {/* Card body */}
        <div className="p-3">
          <div className="mb-1">
            <h3 className="font-black uppercase text-sm text-white leading-tight">{strain.name}</h3>
            <p className="text-xs mt-0.5 leading-tight" style={{ color: '#555' }}>{strain.genetik}</p>
          </div>

          {/* Indica/Sativa bar */}
          <div className="mt-2 mb-3">
            <div className="h-1 rounded-full overflow-hidden" style={{ background: '#2a2a2a' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: strain.indicaSativa.match(/(\d+)%/)?.[1] + '%' || '50%',
                  background: genetics === 'Indica' ? '#a78bfa' : genetics === 'Sativa' ? '#4ade80' : '#E0B23A',
                  transition: 'width 0.5s ease',
                }}
              />
            </div>
            <p className="text-xs mt-0.5" style={{ color: '#444' }}>{strain.indicaSativa}</p>
          </div>

          <div className="flex items-center justify-between">
            {isComingSoon ? (
              <div className="flex items-center w-full justify-between">
                <p className="text-xs font-bold" style={{ color: '#818cf8' }}>Demnächst</p>
                <button
                  className="px-3 py-1.5 rounded-lg font-black text-xs transition-all"
                  style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.5)', color: '#a5b4fc' }}
                  onClick={e => { e.preventDefault(); document.getElementById('newsletter-box')?.scrollIntoView({ behavior: 'smooth' }) }}
                >
                  🔔 Notify
                </button>
              </div>
            ) : (
              <>
                <div>
                  <p className="text-xs" style={{ color: '#555' }}>3er-Pack</p>
                  <p className="font-black text-white text-sm">{strain.preis}€</p>
                </div>
                <button
                  className="px-3 py-1.5 rounded-lg font-black text-xs transition-all"
                  style={{
                    background: justAdded ? 'linear-gradient(135deg,#4ade80,#22c55e)' : 'linear-gradient(135deg,#E0B23A,#B8860B)',
                    color: '#000',
                  }}
                  onClick={handleAdd}
                >
                  {justAdded ? '✓' : '+'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}

export default function SortenPage() {
  const { addItem } = useCart()
  const [geneticsFilter, setGeneticsFilter] = useState<GeneticsFilter>('Alle')
  const [tierFilter, setTierFilter] = useState<TierFilter>('Alle')

  const filtered = useMemo(() => {
    return strains.filter(s => {
      if (geneticsFilter !== 'Alle' && getGeneticsClass(s.typ) !== geneticsFilter) return false
      if (tierFilter !== 'Alle' && s.tier !== tierFilter) return false
      return true
    })
  }, [geneticsFilter, tierFilter])

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-xs font-black uppercase tracking-[0.2em] mb-3 block" style={{ color: '#E0B23A' }}>
            32 Autoflower-Sorten
          </span>
          <h1 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#fff' }}>
            <span className="text-chrome">UNSERE</span>{' '}
            <span className="text-gold-gradient">SORTEN</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Premium Autoflower-Genetik, direkt von Gypsynando. Nur echte Sorten, international selektiert.
          </p>
        </div>

        {/* Genetics filter tabs */}
        <div className="mb-6">
          <div className="flex items-center justify-center gap-2 flex-wrap mb-3">
            {(['Alle', 'Sativa', 'Indica', 'Hybrid'] as GeneticsFilter[]).map(g => (
              <button
                key={g}
                onClick={() => setGeneticsFilter(g)}
                className="px-4 py-2 rounded-full text-sm font-black uppercase transition-all"
                style={geneticsFilter === g ? CHIP_ACTIVE : CHIP_INACTIVE}
              >
                {g === 'Alle' ? 'Alle Sorten' : g}
                {g !== 'Alle' && (
                  <span className="ml-1.5 text-xs opacity-70">
                    ({strains.filter(s => getGeneticsClass(s.typ) === g).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tier sub-filter */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {(['Alle', 'core', 'drop', 'coming-soon'] as TierFilter[]).map(t => (
              <button
                key={t}
                onClick={() => setTierFilter(t)}
                className="px-3 py-1 rounded-full text-xs font-bold uppercase transition-all"
                style={tierFilter === t
                  ? t === 'coming-soon'
                    ? { background: 'rgba(99,102,241,0.2)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.5)' }
                    : { background: 'rgba(224,178,58,0.2)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.5)' }
                  : { background: 'transparent', color: '#555', border: '1px solid #1a1a1a' }
                }
              >
                {t === 'Alle' ? 'Alle' : t === 'core' ? '◆ Core' : t === 'drop' ? '🔥 Drops' : '⏳ Coming Soon'}
              </button>
            ))}
            <span className="text-xs ml-2" style={{ color: '#444' }}>
              {filtered.length} Sorten
            </span>
          </div>
        </div>

        {/* Genetics legend */}
        <div className="flex items-center justify-center gap-4 mb-8 flex-wrap">
          {(['Sativa', 'Indica', 'Hybrid'] as GeneticsClass[]).map(cls => (
            <div key={cls} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ background: GENETICS_BADGE_STYLE[cls].color }} />
              <span className="text-xs" style={{ color: '#555' }}>{GENETICS_BADGE_STYLE[cls].label}</span>
            </div>
          ))}
        </div>

        {/* Strain grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-sm">Keine Sorten gefunden.</p>
            <button
              className="mt-4 px-4 py-2 rounded-lg text-sm font-black"
              style={{ background: '#E0B23A', color: '#000' }}
              onClick={() => { setGeneticsFilter('Alle'); setTierFilter('Alle') }}
            >
              Filter zurücksetzen
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-14">
            {filtered.map(s => (
              <StrainCard
                key={s.slug}
                strain={s}
                onAdd={() => addItem({ slug: s.slug, name: s.fullName, preis: s.preis })}
              />
            ))}
          </div>
        )}

        {/* Stammbaum CTA */}
        <div className="mb-10 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ background: '#0d0d0d', border: '1px solid rgba(224,178,58,0.15)' }}>
          <div>
            <p className="font-black uppercase text-sm text-white mb-1">🧬 Genetik-Stammbaum</p>
            <p className="text-xs" style={{ color: '#555' }}>Sieh die Herkunft jeder Sorte – Elternlinien, Hubs, Lineage.</p>
          </div>
          <Link href="/stammbaum" className="px-5 py-2.5 rounded-lg font-black uppercase text-xs flex-shrink-0"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
            Stammbaum ansehen →
          </Link>
        </div>

        {/* Newsletter */}
        <div id="newsletter-box">
          <NewsletterBox compact />
        </div>
      </div>
    </div>
  )
}
