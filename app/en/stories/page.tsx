import type { Metadata } from 'next'
import Link from 'next/link'
import { growerStories } from '@/lib/stories'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Grower Stories – Community Experiences | Straight Autos' },
  description: 'Real grower stories from the Straight Autos community. Indoor, outdoor, beginners and pros share their grow experiences with our autoflower strains.',
  alternates: {
    canonical: `${BASE}/en/stories`,
    languages: { 'de': `${BASE}/stories`, 'en': `${BASE}/en/stories`, 'x-default': `${BASE}/stories` },
  },
}

function translateErfahrung(e: string): string {
  if (e === 'Anfänger') return 'Beginner'
  if (e === 'Fortgeschritten') return 'Intermediate'
  if (e === 'Profi') return 'Pro'
  return e
}

export default function StoriesPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-3 block" style={{ color: '#E0B23A' }}>
            ★ 4.8 · 600+ Growers · DE/AT/CH
          </span>
          <h1 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            <span className="text-chrome">GROWER</span>{' '}
            <span className="text-gold-gradient">STORIES</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
            Real grow stories from the Straight Autos community. Honest reports, real results, real setups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {growerStories.map(story => (
            <div key={story.slug} className="p-6 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="font-black text-base text-white">{story.autor}</h2>
                  <p className="text-xs" style={{ color: '#666' }}>{story.location} · {story.strain}</p>
                </div>
                <span className="px-2 py-0.5 rounded text-xs font-black uppercase flex-shrink-0"
                  style={{ background: 'rgba(224,178,58,0.15)', color: '#E0B23A' }}>
                  {translateErfahrung(story.erfahrung)}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { label: 'Setup', value: story.setup.slice(0, 40) },
                  { label: 'Flowering', value: story.bluezezeit },
                  { label: 'Yield', value: story.ertrag },
                ].map(stat => (
                  <div key={stat.label} className="p-2 rounded-lg text-center" style={{ background: '#0d0d0d' }}>
                    <p className="text-xs" style={{ color: '#555' }}>{stat.label}</p>
                    <p className="text-xs font-bold text-white">{stat.value}</p>
                  </div>
                ))}
              </div>

              <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-4">{story.story}</p>

              <div className="p-3 rounded-xl" style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.15)' }}>
                <p className="text-xs font-black uppercase mb-1" style={{ color: '#E0B23A' }}>What I learned</p>
                <p className="text-xs text-gray-400">{story.gelerntes}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 text-sm mb-6">Have a grow story to share?</p>
          <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
            className="btn-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Share on Discord
          </a>
        </div>
      </div>
    </div>
  )
}
