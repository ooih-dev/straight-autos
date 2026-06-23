import type { Metadata } from 'next'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Services – StraightCheck, Grow Consulting, Strain as a Service | Straight Autos' },
  description: 'Professional grow services by Gypsynando: StraightCheck quick analysis from €49, personal Grow Consulting, and exclusive Strain as a Service. All requests via Discord.',
  alternates: {
    canonical: `${BASE}/en/services`,
    languages: { 'de': `${BASE}/services`, 'en': `${BASE}/en/services`, 'x-default': `${BASE}/services` },
  },
  openGraph: {
    title: 'Services – StraightCheck, Grow Consulting, Strain as a Service',
    description: 'Professional grow services by Gypsynando. Requests via Discord discord.gg/8nQCZUDqX',
    url: `${BASE}/en/services`,
    type: 'website',
    locale: 'en_GB',
  },
}

export default function ServicesPageEN() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>

      {/* Hero */}
      <section className="py-24 text-center" style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1000 0%, #0a0a0a 60%)' }}>
        <div className="max-w-3xl mx-auto px-4">
          <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>
            PROFESSIONAL GROW SERVICES
          </span>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
            <span className="text-chrome block">SERVICES</span>
          </h1>
          <p className="text-gray-400 text-base leading-relaxed mb-6 max-w-xl mx-auto">
            From quick grow analysis to personal grow consulting to your own exclusive F1 strain. Professional grow services by Gypsynando.
          </p>
          <p className="text-sm font-black" style={{ color: '#E0B23A' }}>All requests via Discord: discord.gg/8nQCZUDqX</p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20" style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto px-4 space-y-6">

          {/* StraightCheck */}
          <div className="p-8 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-black uppercase tracking-widest mb-2 block" style={{ color: '#E0B23A' }}>ENTRY</span>
                <h2 className="font-black uppercase text-2xl text-white">StraightCheck</h2>
                <p className="text-xl font-black mt-1" style={{ color: '#E0B23A' }}>€49 – €79</p>
              </div>
              <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
                className="btn-outline-gold px-6 py-3 rounded-xl font-black uppercase text-sm">
                Request via Discord
              </a>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              You send photos and readings of your grow, Nando analyzes and responds within 24-48 hours with a clear diagnosis: the main problem and 3 immediate actions you can take today.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: '📸', title: 'Photo analysis', desc: 'Send photos of your plants, readings (pH, EC, temperature), and we diagnose remotely.' },
                { icon: '⚡', title: '24-48h response', desc: 'Fast turnaround. No waiting weeks for an answer when your plant needs help now.' },
                { icon: '🎯', title: 'Clear actions', desc: 'Not a lecture — the biggest mistake and the 3 specific steps to fix it.' },
              ].map((f) => (
                <div key={f.title} className="p-4 rounded-xl" style={{ background: '#0d0d0d' }}>
                  <div className="text-2xl mb-2">{f.icon}</div>
                  <h4 className="font-black text-xs uppercase mb-1" style={{ color: '#E0B23A' }}>{f.title}</h4>
                  <p className="text-xs text-gray-500">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Grow Consulting */}
          <div className="p-8 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.3)', boxShadow: '0 0 30px rgba(224,178,58,0.05)' }}>
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-black uppercase tracking-widest mb-2 block" style={{ color: '#E0B23A' }}>RECOMMENDED ★</span>
                <h2 className="font-black uppercase text-2xl text-white">Grow Consulting</h2>
                <p className="text-xl font-black mt-1" style={{ color: '#E0B23A' }}>€399 – €799 / cycle</p>
              </div>
              <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer"
                className="btn-gold px-6 py-3 rounded-xl font-black uppercase text-sm">
                Request via Discord
              </a>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Personal grow guidance from start to finish. Nando analyzes your setup (light, nutrients, climate, VPD), creates a grow plan tailored to your strains, and checks in throughout the entire cycle.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                '✓ Complete setup analysis (light, nutrients, climate, VPD)',
                '✓ Individual grow plan for your strain selection',
                '✓ Regular check-ins throughout the entire cycle',
                '✓ Direct Discord access during the grow',
                '✓ Optional: monthly consultation package available',
                '✓ Goal: maximum yield and quality',
              ].map((f) => (
                <p key={f} className="text-sm text-gray-400">{f}</p>
              ))}
            </div>
          </div>

          {/* STaaS */}
          <div className="p-8 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-black uppercase tracking-widest mb-2 block" style={{ color: '#E0B23A' }}>PREMIUM</span>
                <h2 className="font-black uppercase text-2xl text-white">Strain as a Service</h2>
                <p className="text-xl font-black mt-1" style={{ color: '#E0B23A' }}>€7,500 – €25,000</p>
              </div>
              <Link href="/en/staas" className="btn-outline-gold px-6 py-3 rounded-xl font-black uppercase text-sm">
                Learn more
              </Link>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              The ultimate service: Gypsynando breeds your own exclusive F1 autoflower strain over 8 months. From briefing to parent selection, pheno hunt, cross, and final handover with F1 seeds, documentation, and naming rights.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { name: 'Foundation', price: '€7,500–9,000' },
                { name: 'Signature ★', price: '€12,000–15,000' },
                { name: 'Heritage / Founder', price: '€18,000–25,000' },
              ].map((t) => (
                <div key={t.name} className="p-3 rounded-xl text-center" style={{ background: '#0d0d0d', border: '1px solid rgba(224,178,58,0.15)' }}>
                  <p className="font-black text-xs uppercase" style={{ color: '#E0B23A' }}>{t.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{t.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-black italic uppercase mb-4" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
              <span className="text-gold-gradient">FAQ</span>
            </h2>
          </div>
          <div className="space-y-3">
            {[
              { q: 'How do I request a service?', a: 'All service requests go via Discord (discord.gg/8nQCZUDqX). Join the server and send a message in the appropriate channel, or open a ticket. Nando usually responds within a few hours.' },
              { q: 'How quickly do I get a response with StraightCheck?', a: 'Usually within 24-48 hours after sending your photos and readings. In urgent cases (noticeable problems) Nando tries to respond faster.' },
              { q: 'Do I need a specific level of experience for Grow Consulting?', a: 'No. Whether beginner or experienced grower, Grow Consulting is tailored to your level and your setup. The goal is maximum results given your current conditions.' },
              { q: 'Is the payment for Strain as a Service (STaaS) 100% upfront?', a: 'No. The payment is split 50% at project start and 50% on delivery of the F1 seed pack and documentation.' },
              { q: 'Can I request all services internationally?', a: 'Yes. All services can be provided remotely and internationally. The actual STaaS (seed delivery) ships to most countries worldwide.' },
            ].map((faq) => (
              <details key={faq.q} className="group rounded-xl overflow-hidden" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer font-black text-sm uppercase tracking-wider text-white hover:text-yellow-400 transition-colors">
                  {faq.q}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
                    className="flex-shrink-0 transition-transform group-open:rotate-180">
                    <path d="M3 6l5 5 5-5"/>
                  </svg>
                </summary>
                <div className="px-6 pb-5 text-sm text-gray-400 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
