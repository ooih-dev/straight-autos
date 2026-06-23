import type { Metadata } from 'next'
import Link from 'next/link'
import { reports } from '@/lib/reports'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Grow Reports – Real Autoflower Grows | Straight Autos' },
  description: 'Detailed grow reports from the Straight Autos community. Real data, real setups, real yields. Autoflower grows documented week by week.',
  alternates: {
    canonical: `${BASE}/en/anbauberichte`,
    languages: { 'de': `${BASE}/anbauberichte`, 'en': `${BASE}/en/anbauberichte`, 'x-default': `${BASE}/anbauberichte` },
  },
}

export default function AnbauberichtePageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-3 block" style={{ color: '#E0B23A' }}>
            COMMUNITY GROWS
          </span>
          <h1 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            <span className="text-chrome">GROW</span>{' '}
            <span className="text-gold-gradient">REPORTS</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Detailed grow diaries from real growers. Week-by-week documentation with setup, results, and lessons learned.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map(report => (
            <div key={report.slug} className="p-6 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
              <div className="flex items-start justify-between mb-3">
                <span className="px-2 py-0.5 rounded text-xs font-black uppercase"
                  style={{ background: 'rgba(224,178,58,0.15)', color: '#E0B23A' }}>
                  Grow Report
                </span>
                <span className="text-xs text-gray-600">{report.dateISO?.slice(0, 7)}</span>
              </div>
              <h2 className="font-black text-sm text-white mb-2 leading-tight">{report.strain}</h2>
              <p className="text-xs mb-3" style={{ color: '#666' }}>{report.autor} · {report.ort}</p>
              <p className="text-xs text-gray-500 mb-4 leading-relaxed line-clamp-3">{report.excerpt}</p>
              <div className="flex items-center gap-3 text-xs">
                <span style={{ color: '#E0B23A' }}>📊 {report.ergebnis.ertrag}</span>
                <span style={{ color: '#666' }}>·</span>
                <span style={{ color: '#888' }}>{report.ergebnis.dauer}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/en/shop" className="btn-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Shop Strains →
          </Link>
        </div>
      </div>
    </div>
  )
}
