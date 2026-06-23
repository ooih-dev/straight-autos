import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Strain as a Service – Tu Propia Variedad F1 | Straight Autos' },
  description: 'Strain as a Service de Gypsynando: tu propia variedad F1 autoflower exclusiva, criada desde cero. 8 meses, 3 niveles, plazas limitadas.',
  alternates: {
    canonical: `${BASE}/es/staas`,
    languages: { 'de': `${BASE}/staas`, 'en': `${BASE}/en/staas`, 'es': `${BASE}/es/staas`, 'x-default': `${BASE}/staas` },
  },
}

export default function STaaSPageES() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
          STaaS · STRAIN AS A SERVICE
        </span>
        <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
          <span className="text-chrome block">TU PROPIA</span>
          <span className="text-gold-gradient block">VARIEDAD F1</span>
        </h1>
        <p className="text-gray-400 text-base mb-12 max-w-xl mx-auto">
          Gypsynando cría tu propia variedad F1 autoflower exclusiva desde cero. Un proyecto de cría de 8 meses con documentación completa y derechos de nombre completos.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { name: 'Foundation', price: '€7.500 – €9.000', desc: 'Tu propia variedad F1 personalizada con actualizaciones mensuales, paquete de semillas F1 y certificado de autenticidad.' },
            { name: 'Signature ★', price: '€12.000 – €15.000', desc: 'Servicio completo de cría F1. Plaza exclusiva garantizada, paquete de semillas ampliado, derechos de nombre completos.', highlight: true },
            { name: 'Heritage / Fundador', price: '€18.000 – €25.000', desc: 'Ultra-limitado 1-3 plazas por año. Para coleccionistas e inversores.' },
          ].map((t) => (
            <div key={t.name} className="p-6 rounded-2xl"
              style={{ background: t.highlight ? 'rgba(224,178,58,0.07)' : '#111', border: `1px solid ${t.highlight ? '#E0B23A' : '#1a1a1a'}` }}>
              <h3 className="font-black uppercase text-lg mb-2" style={{ color: '#E0B23A' }}>{t.name}</h3>
              <p className="font-black text-xl mb-3 text-white">{t.price}</p>
              <p className="text-sm text-gray-400">{t.desc}</p>
            </div>
          ))}
        </div>

        <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
          className="btn-gold px-12 py-4 rounded-xl font-black uppercase text-sm inline-block">
          Solicitar Plaza via Discord →
        </a>
      </div>
    </div>
  )
}
