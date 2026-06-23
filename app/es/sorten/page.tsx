import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { strains, getGeneticsClass, GENETICS_BADGE_STYLE, GeneticsClass } from '@/lib/strains'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Variedades – 32 Genéticas Autoflower | Straight Autos' },
  description: '32 variedades autoflower premium de Gypsynando. Sativa, Indica, Hybrid + 5 próximos lanzamientos. Semillas de colección internacional.',
  alternates: {
    canonical: `${BASE}/es/sorten`,
    languages: { 'de': `${BASE}/sorten`, 'en': `${BASE}/en/sorten`, 'es': `${BASE}/es/sorten`, 'x-default': `${BASE}/sorten` },
  },
}

export default function SortenPageES() {
  const sativaStrains = strains.filter(s => getGeneticsClass(s.typ) === 'Sativa')
  const indicaStrains = strains.filter(s => getGeneticsClass(s.typ) === 'Indica')
  const hybridStrains = strains.filter(s => getGeneticsClass(s.typ) === 'Hybrid')

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-black uppercase tracking-[0.2em] mb-3 block" style={{ color: '#E0B23A' }}>32 Variedades Autoflower</span>
          <h1 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(2.5rem,6vw,4rem)', color: '#fff' }}>VARIEDADES</h1>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">Genética autoflower premium de Gypsynando. Selección internacional, solo variedades reales.</p>
        </div>

        {(['Sativa', 'Indica', 'Hybrid'] as GeneticsClass[]).map(cls => {
          const list = cls === 'Sativa' ? sativaStrains : cls === 'Indica' ? indicaStrains : hybridStrains
          const style = GENETICS_BADGE_STYLE[cls]
          const label = cls === 'Hybrid' ? 'Híbridas' : cls
          return (
            <section key={cls} className="mb-14">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full" style={{ background: style.color }} />
                <h2 className="font-black uppercase text-lg text-white">{label}</h2>
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: style.bg, color: style.color }}>{list.length}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {list.map(s => {
                  const isComingSoon = s.tier === 'coming-soon'
                  return (
                    <Link key={s.slug} href={`/strains/${s.slug}`} className="group block">
                      <div className="rounded-xl overflow-hidden relative" style={{ background: '#161616', border: isComingSoon ? '1px solid rgba(99,102,241,0.35)' : `1px solid ${style.color}22` }}>
                        <div className="h-40 relative overflow-hidden">
                          <Image src={`/strains/strain_v2_${s.slug}_product.png`} alt={s.fullName} fill
                            className={`object-cover group-hover:scale-105 transition-transform duration-500${isComingSoon ? ' opacity-80' : ''}`} />
                          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(22,22,22,0.85) 0%,transparent 55%)' }} />
                          {isComingSoon && (
                            <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(10,10,30,0.3)' }}>
                              <span className="px-2 py-1 rounded-full font-black uppercase text-xs" style={{ background: 'rgba(99,102,241,0.25)', border: '1px solid rgba(99,102,241,0.7)', color: '#a5b4fc' }}>PRÓXIMAMENTE</span>
                            </div>
                          )}
                          <span className="absolute bottom-2 right-2 text-xs font-black" style={{ color: '#E0B23A' }}>{s.thc} THC</span>
                        </div>
                        <div className="p-3">
                          <h3 className="font-black text-sm text-white">{s.name}</h3>
                          <p className="text-xs mt-0.5 mb-2" style={{ color: '#555' }}>{s.indicaSativa}</p>
                          {isComingSoon
                            ? <span className="text-xs font-bold" style={{ color: '#818cf8' }}>⏳ Próximamente</span>
                            : <span className="font-black text-sm text-white">€{s.preis}</span>
                          }
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
