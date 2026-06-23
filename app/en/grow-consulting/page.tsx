import type { Metadata } from 'next'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Grow Consulting – Personal Grow Support | Straight Autos' },
  description: 'Personal grow consulting by Gypsynando. From setup analysis to weekly check-ins, get expert guidance for your autoflower grow from seed to harvest. From €399/cycle.',
  alternates: {
    canonical: `${BASE}/en/grow-consulting`,
    languages: { 'de': `${BASE}/grow-consulting`, 'en': `${BASE}/en/grow-consulting`, 'x-default': `${BASE}/grow-consulting` },
  },
}

export default function GrowConsultingPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-4xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
            PERSONAL GROW SUPPORT
          </span>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}>
            <span className="text-chrome">GROW</span>{' '}
            <span className="text-gold-gradient">CONSULTING</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Personal grow guidance from setup to harvest. Gypsynando analyzes your grow and accompanies you through the entire cycle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-6 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.3)', boxShadow: '0 0 30px rgba(224,178,58,0.05)' }}>
            <h3 className="font-black uppercase text-base mb-1 text-white">Grow Consulting</h3>
            <p className="font-black text-2xl mb-4" style={{ color: '#E0B23A' }}>€399 – €799/cycle</p>
            <ul className="space-y-2 text-sm text-gray-400 mb-6">
              <li>✓ Complete setup analysis (light, nutrients, climate, VPD)</li>
              <li>✓ Individual grow plan for your strains</li>
              <li>✓ Regular check-ins throughout the entire cycle</li>
              <li>✓ Direct Discord access during the grow</li>
              <li>✓ Goal: maximum yield and quality</li>
            </ul>
            <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
              className="btn-gold w-full py-3 rounded-xl font-black uppercase text-sm text-center block">
              Request via Discord
            </a>
          </div>

          <div className="p-6 rounded-2xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
            <h3 className="font-black uppercase text-base mb-1 text-white">StraightCheck</h3>
            <p className="font-black text-2xl mb-4" style={{ color: '#E0B23A' }}>€49 – €79</p>
            <p className="text-sm text-gray-400 mb-6">Quick grow analysis. Send photos and readings, get a diagnosis with the main problem and 3 immediate actions within 24-48h.</p>
            <Link href="/en/services"
              className="btn-outline-gold w-full py-3 rounded-xl font-black uppercase text-sm text-center block">
              Learn more
            </Link>
          </div>
        </div>

        <div className="text-center">
          <p className="text-gray-400 text-sm mb-6">All requests via Discord: discord.gg/8nQCZUDqX</p>
          <Link href="/en/services" className="btn-outline-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
            All Services →
          </Link>
        </div>
      </div>
    </div>
  )
}
