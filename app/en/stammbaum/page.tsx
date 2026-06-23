import type { Metadata } from 'next'
import Link from 'next/link'
import StammbaumClient from '@/app/stammbaum/StammbaumClient'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Genetic Family Tree – Autoflower Lineage | Straight Autos' },
  description: 'The complete Straight Autos genetic family tree: 17 strains and their lineage back to the original landraces. Interactive visualization of autoflower genetics.',
  alternates: {
    canonical: `${BASE}/en/stammbaum`,
    languages: { 'de': `${BASE}/stammbaum`, 'en': `${BASE}/en/stammbaum`, 'x-default': `${BASE}/stammbaum` },
  },
  openGraph: {
    title: 'Genetic Family Tree – Autoflower Lineage | Straight Autos',
    description: 'Interactive genetic family tree showing all 17 Straight Autos strains and their lineage.',
    url: `${BASE}/en/stammbaum`,
    type: 'website',
    locale: 'en_GB',
  },
}

export default function StammbaumPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-3 block" style={{ color: '#E0B23A' }}>
            GENETIC DOCUMENTATION
          </span>
          <h1 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            <span className="text-chrome">GENETIC</span>{' '}
            <span className="text-gold-gradient">FAMILY TREE</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">
            Every Straight Autos strain has a documented genetic lineage. Here you can trace each strain back through its ancestors — from the hybrid all the way to the original landraces and Cannabis ruderalis.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 justify-center mb-8 text-xs">
          {[
            { color: '#22c55e', label: 'Straight Autos Strain' },
            { color: '#f97316', label: 'Hub / Key Parent' },
            { color: '#E0B23A', label: 'Intermediate' },
            { color: '#555', label: 'Landrace' },
            { color: '#3b82f6', label: 'Cannabis Ruderalis' },
          ].map(l => (
            <span key={l.label} className="flex items-center gap-2 px-3 py-1 rounded-full" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: l.color }} />
              <span style={{ color: '#888' }}>{l.label}</span>
            </span>
          ))}
        </div>

        {/* The actual visualization (reuses DE component — strain names are already in English/brand names) */}
        <StammbaumClient />

        <div className="mt-12 text-center">
          <p className="text-xs text-gray-600 mb-6">
            ✅ = Well documented genetics · ⚠️ = Partially documented (dashed edges)
          </p>
          <Link href="/en/shop" className="btn-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Shop Strains →
          </Link>
        </div>
      </div>
    </div>
  )
}
