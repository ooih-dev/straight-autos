'use client'

import Link from 'next/link'
import Image from 'next/image'
import { strains, getGeneticsClass, GENETICS_BADGE_STYLE, GeneticsClass } from '@/lib/strains'
import { useState, useMemo } from 'react'
import { useCart } from '@/lib/cart-context'

type GeneticsFilter = 'All' | GeneticsClass
type TierFilter = 'All' | 'core' | 'drop' | 'coming-soon'

const CHIP_ACTIVE = { background: '#E0B23A', color: '#000', border: '1px solid #E0B23A' }
const CHIP_INACTIVE = { background: 'transparent', color: '#777', border: '1px solid #2a2a2a' }

function GeneticsBadge({ typ }: { typ: string }) {
  const cls = getGeneticsClass(typ)
  const style = GENETICS_BADGE_STYLE[cls]
  return (
    <span className="px-1.5 py-0.5 rounded text-xs font-black" style={{ background: style.bg, color: style.color }}>
      {style.label}
    </span>
  )
}

export default function SortenPageEN() {
  const { addItem } = useCart()
  const [geneticsFilter, setGeneticsFilter] = useState<GeneticsFilter>('All')
  const [tierFilter, setTierFilter] = useState<TierFilter>('All')
  const [justAdded, setJustAdded] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return strains.filter(s => {
      if (geneticsFilter !== 'All' && getGeneticsClass(s.typ) !== geneticsFilter) return false
      if (tierFilter !== 'All' && s.tier !== tierFilter) return false
      return true
    })
  }, [geneticsFilter, tierFilter])

  function handleAdd(e: React.MouseEvent, slug: string, name: string, preis: number) {
    e.preventDefault()
    addItem({ slug, name, preis })
    setJustAdded(slug)
    setTimeout(() => setJustAdded(null), 1200)
  }

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <span className="text-xs font-black uppercase tracking-[0.2em] mb-3 block" style={{ color: '#E0B23A' }}>
            32 Autoflower Strains
          </span>
          <h1 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#fff' }}>
            <span className="text-chrome">OUR</span>{' '}
            <span className="text-gold-gradient">STRAINS</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Premium autoflower genetics, directly from Gypsynando. Internationally selected, limited, exclusive.
          </p>
        </div>

        {/* Genetics filter */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-3">
          {(['All', 'Sativa', 'Indica', 'Hybrid'] as GeneticsFilter[]).map(g => (
            <button
              key={g}
              onClick={() => setGeneticsFilter(g)}
              className="px-4 py-2 rounded-full text-sm font-black uppercase transition-all"
              style={geneticsFilter === g ? CHIP_ACTIVE : CHIP_INACTIVE}
            >
              {g === 'All' ? 'All Strains' : g}
              {g !== 'All' && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({strains.filter(s => getGeneticsClass(s.typ) === g).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tier sub-filter */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
          {(['All', 'core', 'drop', 'coming-soon'] as TierFilter[]).map(t => (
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
              {t === 'All' ? 'All' : t === 'core' ? '◆ Core' : t === 'drop' ? '🔥 Drops' : '⏳ Coming Soon'}
            </button>
          ))}
          <span className="text-xs ml-2" style={{ color: '#444' }}>{filtered.length} strains</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-14">
          {filtered.map(s => {
            const gCls = getGeneticsClass(s.typ)
            const gStyle = GENETICS_BADGE_STYLE[gCls]
            const isComingSoon = s.tier === 'coming-soon'
            return (
              <Link key={s.slug} href={`/en/strains/${s.slug}`} className="group block">
                <div className="rounded-xl overflow-hidden relative"
                  style={{ background: '#161616', border: isComingSoon ? '1px solid rgba(99,102,241,0.4)' : '1px solid #2a2a2a', transition: 'all 0.3s' }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = isComingSoon ? 'rgba(99,102,241,0.7)' : gStyle.color + '55'; el.style.transform = 'translateY(-4px)' }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = isComingSoon ? 'rgba(99,102,241,0.4)' : '#2a2a2a'; el.style.transform = 'translateY(0)' }}
                >
                  <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
                    <GeneticsBadge typ={s.typ} />
                    {isComingSoon
                      ? <span className="px-1.5 py-0.5 rounded font-black text-xs" style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.6)', color: '#818cf8', fontSize: '8px' }}>⏳ DROP</span>
                      : s.isNew && <span className="px-1.5 py-0.5 rounded text-black font-black" style={{ background: '#E0B23A', fontSize: '9px' }}>NEW</span>
                    }
                  </div>
                  <div className="h-40 relative overflow-hidden">
                    <Image src={`/strains/strain_v2_${s.slug}_product.png`} alt={s.fullName} fill
                      className={`object-cover group-hover:scale-105 transition-transform duration-500${isComingSoon ? ' opacity-80' : ''}`}
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = `/strains/strain_${s.slug}.png` }} />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(22,22,22,0.9) 0%, transparent 55%)' }} />
                    {isComingSoon && (
                      <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(10,10,30,0.35)' }}>
                        <span className="px-3 py-1 rounded-full font-black uppercase text-xs tracking-widest" style={{ background: 'rgba(99,102,241,0.25)', border: '1px solid rgba(99,102,241,0.7)', color: '#a5b4fc' }}>
                          COMING SOON
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-2 right-2">
                      <span className="text-xs font-black" style={{ color: '#E0B23A' }}>{s.thc} THC</span>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-black uppercase text-sm text-white leading-tight">{s.name}</h3>
                    <p className="text-xs mt-0.5 mb-2" style={{ color: '#555' }}>{s.indicaSativa}</p>
                    <div className="flex items-center justify-between">
                      {isComingSoon ? (
                        <>
                          <p className="text-xs font-bold" style={{ color: '#818cf8' }}>Coming Soon</p>
                          <button
                            className="px-3 py-1.5 rounded-lg font-black text-xs transition-all"
                            style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.5)', color: '#a5b4fc' }}
                            onClick={e => { e.preventDefault() }}
                          >
                            🔔 Notify
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="font-black text-white text-sm">€{s.preis}</span>
                          <button
                            className="px-3 py-1.5 rounded-lg font-black text-xs transition-all"
                            style={{ background: justAdded === s.slug ? 'linear-gradient(135deg,#4ade80,#22c55e)' : 'linear-gradient(135deg,#E0B23A,#B8860B)', color: '#000' }}
                            onClick={(e) => handleAdd(e, s.slug, s.fullName, s.preis)}
                          >
                            {justAdded === s.slug ? '✓' : '+'}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="text-center">
          <Link href="/en/stammbaum" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-black uppercase text-sm"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
            🧬 Genetic Family Tree →
          </Link>
        </div>
      </div>
    </div>
  )
}
