import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import NewsletterBox from '@/components/NewsletterBox'
import Logo from '@/components/Logo'
import SectionDivider from '@/components/SectionDivider'
import AnimateIn from '@/components/AnimateIn'
import { strains } from '@/lib/strains'
import DropCountdown from '@/components/DropCountdown'
import { deliveryEntries } from '@/lib/delivery-trust'

const homeFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Was sind Autoflower-Cannabis-Samen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Autoflower-Samen stammen von Cannabis-ruderalis-Kreuzungen und blühen automatisch, unabhängig vom Lichtrhythmus. Dadurch sind sie schneller (8–14 Wochen von Samen bis Ernte), kompakter, und ideal für Anfänger sowie Grower mit begrenztem Platz.',
      },
    },
    {
      '@type': 'Question',
      name: 'Wie lange dauert ein Autoflower bis zur Ernte?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Die meisten Autoflower-Sorten von Straight Autos brauchen 10–14 Wochen von der Keimung bis zur Ernte. Der genaue Gesamtzyklus ist auf jeder Sorten-Seite angegeben. Blütezeit allein: 7–10 Wochen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Welche Autoflower-Sorte ist für Anfänger geeignet?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Für Anfänger empfehlen wir Blueberry Auto und Gelato Auto. Beide sind robust, verzeihen Fehler beim Gießen und brauchen wenig bis keinen Zusatzdünger. Gerne berät dich Nando direkt per Telegram, welche Sorte zu deinem Setup passt.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was sind die Gratis-Seed-Meilensteine?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pro 35 Euro Bestellwert bekommst du 1 Gratis-Seed, kumulativ: 35 Euro = 1 Seed, 70 Euro = 2 Seeds, 105 Euro = 3 Seeds usw. Ab 120 Euro kommt zusaetzlich eine Mystery-Ueberraschung dazu. Ab 120 Euro Bestellwert ist der Versand gratis, darunter faellt eine Versandpauschale an. Mitglieder erhalten zusaetzlich 2 Bonus-Seeds und 10% Rabatt auf jede Bestellung.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was sind Limited Drops bei Straight Autos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Limited Drops sind exklusive Sorten in limitierter Stückzahl, kein Nachschub garantiert. Wenn eine Drop-Sorte weg ist, ist sie weg. Aktiviere Benachrichtigungen auf Telegram (@straightnando), um keine Drop-Ankündigung zu verpassen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Wie bekomme ich Grow-Begleitung von Nando?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Schreib Nando einfach auf Telegram (@straightnando). Er beantwortet Fragen zu deinem Grow persönlich, kein Bot, kein Support-Ticket. Du kannst Fotos schicken, Werte nennen, und bekommst direkte Antworten.',
      },
    },
    {
      '@type': 'Question',
      name: 'Macht ihr Sonderbestellungen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja. Wenn du eine bestimmte Sorte, Menge oder Kombination suchst, die gerade nicht im Shop verfügbar ist, melde dich einfach auf dem Discord-Server (discord.gg/8nQCZUDqX). Sonderbestellungen und individuelle Wünsche werden auf Anfrage bearbeitet.',
      },
    },
  ],
}

export const metadata: Metadata = {
  title: { absolute: 'Straight Autos – Premium Autoflower Samen kaufen | Straight Genetics International' },
  description: 'Premium Autoflower Cannabis Samen von Gypsynando. 17 exklusive Sorten, Limited Drops, persönliche Grow-Begleitung. Gorilla Skittlez, Gelato, Lemon Cherry Gelato & mehr. Autoflower Seeds international.',
  keywords: 'autoflower samen kaufen, cannabis samen kaufen, premium autoflower seeds, straight autos, gypsynando, grow begleitung, limited drops, feminisierte samen, straight genetics',
  alternates: {
    canonical: 'https://straight-autos.vercel.app',
    languages: {
      'de': 'https://straight-autos.vercel.app',
      'en': 'https://straight-autos.vercel.app/en',
      'es': 'https://straight-autos.vercel.app/es',
      'fr': 'https://straight-autos.vercel.app/fr',
      'ru': 'https://straight-autos.vercel.app/ru',
      'x-default': 'https://straight-autos.vercel.app',
    },
  },
  openGraph: {
    title: 'Straight Autos – Premium Autoflower Samen | Limited Drops',
    description: '17 exklusive Autoflower-Sorten von Gypsynando. Limited Drops, persönliche Grow-Begleitung, Gratis Seeds ab 35€. Jetzt entdecken.',
    url: 'https://straight-autos.vercel.app',
    type: 'website',
    locale: 'de_DE',
    images: [{ url: 'https://straight-autos.vercel.app/og-image.jpg', width: 1200, height: 630, alt: 'Straight Autos – Premium Autoflower Genetics by Gypsynando' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Straight Autos – Premium Autoflower Samen | Limited Drops',
    description: '17 exklusive Autoflower-Sorten. Limited Drops, Grow-Begleitung, Gratis Seeds ab 35€. Straight Genetics International.',
    images: ['https://straight-autos.vercel.app/og-image.jpg'],
  },
}

export default function Home() {
  const coreStrains = strains.filter(s => s.tier === 'core').slice(0, 4)
  const liveDrops = strains.filter(s => s.isNew).slice(0, 2)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }} />

      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse at 25% 55%, #1a1200 0%, #0a0a00 35%, #0a0a0a 100%)',
        }}
      >
        {/* Atmospheric background layers */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute top-0 right-0 w-2/3 h-full opacity-10"
            style={{ background: 'radial-gradient(ellipse at 75% 30%, #E0B23A 0%, transparent 60%)' }}
          />
          <div
            className="absolute bottom-0 left-0 w-1/2 h-2/3 opacity-5"
            style={{ background: 'radial-gradient(ellipse, #4a7c4a 0%, transparent 70%)' }}
          />
          {[
            { w: 2, h: 2, op: 0.3, t: 10, l: 15 }, { w: 1, h: 1, op: 0.2, t: 25, l: 80 },
            { w: 3, h: 3, op: 0.4, t: 40, l: 30 }, { w: 1, h: 1, op: 0.15, t: 60, l: 65 },
            { w: 2, h: 2, op: 0.25, t: 75, l: 90 }, { w: 1, h: 1, op: 0.3, t: 5, l: 50 },
            { w: 3, h: 3, op: 0.2, t: 85, l: 20 }, { w: 2, h: 2, op: 0.35, t: 15, l: 95 },
            { w: 1, h: 1, op: 0.18, t: 50, l: 10 }, { w: 2, h: 2, op: 0.22, t: 70, l: 55 },
          ].map((s, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{ width: s.w + 'px', height: s.h + 'px', background: '#E0B23A', opacity: s.op, top: s.t + '%', left: s.l + '%' }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full pt-28 pb-20 lg:pt-32 lg:pb-24">
          {/* Eyebrow */}
          <div className="hero-animate-1 text-center mb-10 lg:mb-14">
            <span
              className="inline-block px-5 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em]"
              style={{ color: '#E0B23A', background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.25)' }}
            >
              ★ Straight Autos Community · Werde Teil der Crew ★
            </span>
          </div>

          {/* 2-column layout: membership left, Nando portrait right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* LEFT — membership headline + community copy + CTAs */}
            <div>
              <h1
                className="hero-animate-2 font-black italic uppercase leading-none mb-7"
                style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
              >
                <span className="text-chrome block">WERDE TEIL</span>
                <span className="text-chrome block">DER CREW.</span>
                <span className="text-gold-gradient block">STRAIGHT</span>
                <span className="text-gold-gradient block">FAMILY.</span>
              </h1>

              <div className="hero-animate-3">
                <p className="text-base lg:text-lg mb-6 leading-relaxed max-w-lg" style={{ color: '#bbb' }}>
                  Nur echte Grower kommen rein.{' '}
                  <strong style={{ color: '#E0B23A' }}>Members bekommen alles zuerst</strong> – neue Drops, Nandos persönliche
                  Empfehlungen, exklusive Rabatte und einen direkten Draht zu ihm.
                </p>

                {/* Member benefits pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {[
                    '👑 Exklusive Drops zuerst',
                    '🌱 +2 Bonus Seeds',
                    '🏷️ 10% Rabatt',
                    '🎯 Direkt-Beratung Nando',
                  ].map(b => (
                    <span
                      key={b}
                      className="px-3 py-1.5 rounded-full text-xs font-black"
                      style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.25)', color: '#E0B23A' }}
                    >
                      {b}
                    </span>
                  ))}
                </div>

                {/* PRIMARY: Member CTA · SECONDARY: Sorten */}
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/membership"
                    className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block animate-pulse-gold"
                  >
                    👑 Member werden
                  </Link>
                  <Link
                    href="/sorten"
                    className="btn-outline-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block"
                  >
                    Sorten entdecken
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT — Nando portrait (founder slot, untouched) */}
            <div className="hero-animate-4 flex justify-center lg:justify-end">
              <div
                className="relative w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden animate-glow-border"
                style={{ border: '2px solid #E0B23A' }}
              >
                <Image
                  src="/nando.jpg"
                  alt="Gypsynando, Gründer von Straight Autos"
                  width={862}
                  height={1280}
                  className="w-full h-auto block"
                  priority
                />
                <div
                  className="absolute bottom-0 left-0 right-0 px-4 py-4"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.6) 55%, transparent 100%)' }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-black uppercase text-sm" style={{ color: '#E0B23A' }}>Gypsynando</p>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Straight Autos International · EST. 2024</p>
                    </div>
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #E0B23A, #B8860B)', color: '#000' }}
                    >★</div>
                  </div>
                </div>
                <div
                  className="absolute top-3 right-3 px-2 py-1 rounded-lg text-xs font-black uppercase"
                  style={{ background: 'rgba(10,10,10,0.85)', border: '1px solid rgba(224,178,58,0.5)', color: '#E0B23A' }}
                >
                  👑 Brand Owner
                </div>
              </div>
            </div>
          </div>

          {/* Secondary step — seeds & shop below the fold */}
          <div className="mt-14 pt-10 border-t" style={{ borderColor: 'rgba(224,178,58,0.1)' }}>
            <p className="text-xs font-black uppercase tracking-widest text-center mb-6" style={{ color: '#555' }}>
              Danach: Premium-Samen & Shop
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/sorten"
                className="px-6 py-3 rounded-xl font-black uppercase text-xs transition-all"
                style={{ background: '#161616', border: '1px solid #2a2a2a', color: '#888' }}
              >
                🌱 17 Autoflower-Sorten
              </Link>
              <Link
                href="/shop"
                className="px-6 py-3 rounded-xl font-black uppercase text-xs transition-all"
                style={{ background: '#161616', border: '1px solid #2a2a2a', color: '#888' }}
              >
                🛍️ Merch & Equipment
              </Link>
              <Link
                href="/grow-consulting"
                className="px-6 py-3 rounded-xl font-black uppercase text-xs transition-all"
                style={{ background: '#161616', border: '1px solid #2a2a2a', color: '#888' }}
              >
                🎯 Grow Consulting
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero-animate-5 absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none">
          <div className="hero-scroll-indicator flex flex-col items-center gap-2">
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#E0B23A', opacity: 0.5 }}>
              Entdecken
            </span>
            <svg width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true">
              <path d="M9 3L9 17" stroke="#E0B23A" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
              <path d="M3 12L9 18L15 12" stroke="#E0B23A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
            </svg>
          </div>
        </div>

        {/* Bottom fade to black */}
        <div
          className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
          style={{ background: 'linear-gradient(transparent, #0a0a0a)' }}
        />
      </section>

      {/* ═══════════════════════ TRUST BAR ═══════════════════════ */}
      <div
        className="py-4 border-y"
        style={{ borderColor: 'rgba(224,178,58,0.12)', background: '#0d0d0d' }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {[
              ['★ 4.8 Bewertung', '#E0B23A'],
              ['600+ zufriedene Grower', '#888'],
              ['17 Autoflower-Sorten', '#888'],
              ['Weltweiter Versand', '#888'],
              ['Gratis Seeds ab 35€', '#888'],
              ['Persönliche Grow-Begleitung', '#888'],
            ].map(([label, color], i, arr) => (
              <span key={label as string} className="flex items-center gap-6">
                <span className="text-xs font-black uppercase tracking-widest" style={{ color: color as string }}>
                  {label}
                </span>
                {i < arr.length - 1 && (
                  <span className="hidden sm:inline text-xs" style={{ color: '#2a2a2a' }}>·</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════ SORTEN TEASER ═══════════════════════ */}
      <section className="py-24 lg:py-28" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-4">
          <AnimateIn>
            <div className="text-center mb-14">
              <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
                🌱 Das Sortiment
              </div>
              <h2 className="section-title text-white mb-4">
                17 exklusive Autoflower-<span className="text-gold-gradient">Sorten</span>
              </h2>
              <p className="text-gray-400 max-w-md mx-auto leading-relaxed">
                Sorgfältig selektiert, jede Sorte mit eigener Genetik, eigenem Charakter, eigenem Aroma.
                Für Anfänger und erfahrene Grower.
              </p>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {coreStrains.map((strain, i) => (
              <AnimateIn key={strain.slug} delay={i * 90}>
                <Link href={`/strains/${strain.slug}`}>
                  <div
                    className="rounded-xl overflow-hidden card-dark group"
                    style={{ border: '1px solid #2a2a2a' }}
                  >
                    <div className="h-36 relative overflow-hidden">
                      <Image
                        src={`/strains/strain_v2_${strain.slug}_product.webp`}
                        alt={`${strain.fullName} Autoflower Samen – ${strain.thc} THC`}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        className="absolute inset-0"
                        style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.85) 0%, transparent 60%)' }}
                      />
                      {strain.isNew && (
                        <div className="absolute top-2 left-2">
                          <span
                            className="px-1.5 py-0.5 rounded font-black text-black"
                            style={{ background: '#E0B23A', fontSize: '9px' }}
                          >NEU</span>
                        </div>
                      )}
                    </div>
                    <div className="p-3 text-center">
                      <div className="font-black text-xs uppercase text-white leading-tight group-hover:text-yellow-400 transition-colors">
                        {strain.name}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{strain.thc} THC</div>
                      <div className="font-black text-sm mt-1" style={{ color: '#E0B23A' }}>
                        €{strain.preis},00
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={360}>
            <div className="text-center">
              <Link href="/shop" className="btn-gold px-8 py-3.5 rounded-lg text-sm font-black uppercase inline-block">
                Alle 17 Sorten entdecken →
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      <SectionDivider size={44} />

      {/* ═══════════════════════ LIMITED DROPS TEASER ═══════════════════════ */}
      <section className="py-24 lg:py-28" style={{ background: '#0d0d0d' }}>
        <div className="max-w-7xl mx-auto px-4">
          <AnimateIn>
            <div className="text-center mb-10">
              <div
                className="text-xs font-black uppercase tracking-widest mb-3 animate-fire"
                style={{ color: '#ef4444' }}
              >
                🔥 Nur kurz verfügbar · Kein Nachschub garantiert
              </div>
              <h2 className="section-title text-white mb-3">
                LIMITED <span className="text-gold-gradient">DROPS</span>
              </h2>
              <p className="text-gray-500 max-w-sm mx-auto">
                Exklusive Sorten in limitierten Mengen. Wer zögert, verliert.
              </p>
            </div>
          </AnimateIn>

          {/* Urgency strip */}
          <AnimateIn delay={100}>
            <div
              className="flex items-center justify-center gap-2 flex-wrap mb-10 p-3 rounded-xl"
              style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.12)' }}
            >
              {[
                ['⚡ Limitiert', 'rgba(239,68,68,0.15)', '#ef4444'],
                ['👑 Nur für echte Grower', 'rgba(224,178,58,0.1)', '#E0B23A'],
                ['🔔 Coming Soon', 'rgba(255,255,255,0.03)', '#888'],
                ['🎁 Gratis Seeds ab 35€', 'rgba(34,197,94,0.08)', '#22c55e'],
              ].map(([label, bg, color]) => (
                <span
                  key={label as string}
                  className="text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-full"
                  style={{ background: bg as string, color: color as string, border: label === '🔔 Coming Soon' ? '1px solid #2a2a2a' : undefined }}
                >
                  {label}
                </span>
              ))}
            </div>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {liveDrops.map((strain, i) => (
              <AnimateIn key={strain.slug} delay={i * 100}>
                <Link href={`/strains/${strain.slug}`} className="group block h-full">
                  <div
                    className="rounded-2xl overflow-hidden relative h-full"
                    style={{ border: `1px solid ${strain.farbe}50`, background: '#111' }}
                  >
                    <div className="h-56 relative overflow-hidden">
                      <Image
                        src={`/strains/strain_v2_${strain.slug}_product.webp`}
                        alt={`${strain.fullName} Autoflower Samen – ${strain.thc} THC, Limited Drop`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div
                        className="absolute inset-0"
                        style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.2) 60%, transparent 80%)' }}
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-2 py-1 rounded-lg font-black text-xs text-black" style={{ background: '#E0B23A' }}>🔥 DROP</span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span
                          className="px-2 py-1 rounded-lg text-xs font-black uppercase"
                          style={{ background: 'rgba(239,68,68,0.85)', color: '#fff' }}
                        >⚡ Limitiert</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="font-black uppercase text-white mb-1 text-base">{strain.fullName}</div>
                      <div className="text-xs text-gray-500 mb-1">{strain.thc} THC · {strain.genetik}</div>
                      <div className="text-xs mb-3" style={{ color: '#666' }}>Nur kurz verfügbar · sofort lieferbar</div>
                      <div className="flex items-center justify-between">
                        <span className="font-black text-xl" style={{ color: '#E0B23A' }}>€{strain.preis},00</span>
                        <span
                          className="px-3 py-1.5 rounded-lg text-xs font-black uppercase transition-all group-hover:bg-yellow-500/20"
                          style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}
                        >
                          Jetzt sichern →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimateIn>
            ))}

            {/* Coming soon card */}
            <AnimateIn delay={200}>
              <div className="rounded-2xl overflow-hidden h-full" style={{ border: '1px dashed rgba(224,178,58,0.25)', background: '#0d0d0d' }}>
                <div
                  className="h-56 flex items-center justify-center relative overflow-hidden"
                  style={{ background: 'radial-gradient(ellipse at center, #1a1200 0%, #0d0d0d 70%)' }}
                >
                  <div className="relative z-10">
                    <div className="text-6xl mb-3 animate-fire" style={{ filter: 'drop-shadow(0 0 20px rgba(224,178,58,0.5))' }}>🔥</div>
                    <DropCountdown />
                  </div>
                </div>
                <div className="p-4">
                  <div className="font-black uppercase text-gray-400 mb-1">Mystery Drop · Coming Soon</div>
                  <div className="text-xs text-gray-600 mb-4">Neue Sorte in Vorbereitung. Trag dich ein, Members zuerst.</div>
                  <Link
                    href="/contact"
                    className="block text-center py-2.5 rounded-lg text-xs font-black uppercase transition-all hover:bg-yellow-400/10"
                    style={{ background: 'rgba(224,178,58,0.07)', border: '1px solid rgba(224,178,58,0.25)', color: '#E0B23A' }}
                  >
                    🔔 Jetzt einschreiben
                  </Link>
                </div>
              </div>
            </AnimateIn>
          </div>

          <AnimateIn delay={300}>
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-600">
                Als{' '}
                <Link href="/membership" className="font-bold hover:text-yellow-400 transition-colors" style={{ color: '#E0B23A' }}>Straight Member</Link>
                {' '}erhältst du <strong style={{ color: '#E0B23A' }}>24h Vorsprung</strong> auf alle Drops.{' '}
                <Link href="/membership" className="underline hover:text-yellow-400 transition-colors" style={{ color: '#555' }}>Jetzt beitreten →</Link>
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>

      <SectionDivider size={44} />

      {/* ═══════════════════════ STAMMBAUM TEASER ═══════════════════════ */}
      <section className="py-24 lg:py-28" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: genetics tree visual */}
          <AnimateIn>
            <div
              className="rounded-2xl p-8 relative overflow-hidden"
              style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}
            >
              <div className="text-center mb-6">
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest"
                  style={{ background: 'rgba(224,178,58,0.12)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}
                >
                  🧬 GSC Hub, Ursprung von 7 Sorten
                </span>
              </div>

              {/* Mini node tree */}
              <div className="space-y-2 mb-6">
                {[
                  ['🟢', 'Gorilla Skittlez Auto', 'core'],
                  ['🟢', 'Gelato Auto', 'core'],
                  ['🟢', 'Girl Scout Cookies Auto', 'core'],
                  ['🟢', 'Lemon Cherry Gelato Auto', 'core'],
                  ['🟠', 'OG Kush Hub', 'hub'],
                  ['🟡', 'Sunset Sherbet', 'inter'],
                ].map(([dot, name, type]) => (
                  <div
                    key={name as string}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs"
                    style={{
                      background: type === 'core' ? 'rgba(34,197,94,0.05)' : type === 'hub' ? 'rgba(249,115,22,0.05)' : 'rgba(234,179,8,0.05)',
                      border: `1px solid ${type === 'core' ? 'rgba(34,197,94,0.15)' : type === 'hub' ? 'rgba(249,115,22,0.15)' : 'rgba(234,179,8,0.15)'}`,
                    }}
                  >
                    <span style={{ fontSize: '10px' }}>{dot}</span>
                    <span className="font-bold" style={{ color: type === 'core' ? '#ccc' : type === 'hub' ? '#fb923c' : '#a3a300' }}>
                      {name}
                    </span>
                  </div>
                ))}
              </div>

              <div className="text-center text-xs text-gray-600 pt-4" style={{ borderTop: '1px solid #1e1e1e' }}>
                6 Stammhubs · 60+ Genetik-Knoten · 17 Straight Autos Sorten
              </div>
            </div>
          </AnimateIn>

          {/* Right: text */}
          <AnimateIn delay={140}>
            <div>
              <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
                🧬 Genetik und Herkunft
              </div>
              <h2
                className="font-black italic uppercase text-white leading-none mb-5"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
              >
                Der Stammbaum.<br />
                <span className="text-gold-gradient">Jede Sorte hat eine Geschichte.</span>
              </h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Hinter jeder Straight Autos Sorte stecken Jahrzehnte Zuchtgeschichte. Entdecke die Genealogie,
                die Parent-Strains und den Weg von der Landrace bis zur fertigen Autoflower.
              </p>
              <p className="text-gray-500 mb-8 leading-relaxed text-sm">
                Gorilla Skittlez, Gelato, GSC, Lemon Cherry Gelato und viele mehr gehen alle auf gemeinsame
                Wurzeln zurück. Der interaktive Stammbaum zeigt dir alles auf einen Blick.
              </p>
              <Link href="/stammbaum" className="btn-outline-gold px-8 py-3.5 rounded-lg font-black uppercase text-sm inline-block">
                Stammbaum entdecken →
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      <SectionDivider size={44} />

      {/* ═══════════════════════ SERVICES TEASER ═══════════════════════ */}
      <section
        className="py-24 lg:py-28"
        style={{ background: 'linear-gradient(180deg, #0d0d0d 0%, #0a0a00 50%, #0d0d0d 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: text */}
          <AnimateIn>
            <div>
              <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
                👑 Persönlicher Service
              </div>
              <h2
                className="font-black italic uppercase text-white leading-none mb-5"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
              >
                Grow Smart.<br />
                <span className="text-gold-gradient">Grow Better.</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Nando begleitet dich persönlich. Kein Bot, kein Template. Echte Hilfe von einem echten Grower,
                der seine Sorten kennt wie seine Hosentaschen.
              </p>
              <Link href="/services" className="btn-gold px-8 py-3.5 rounded-lg font-black uppercase text-sm inline-block">
                Alle Services entdecken
              </Link>
            </div>
          </AnimateIn>

          {/* Right: 3 service cards */}
          <div className="space-y-4">
            {[
              {
                icon: '🔍',
                title: 'StraightCheck',
                sub: '49–79 €',
                desc: 'Sofortanalyse per Foto. Du schickst Bilder, Nando nennt dir deinen größten Fehler und 3 Sofortmaßnahmen. Antwort in 24–48h.',
                delay: 0,
              },
              {
                icon: '🌱',
                title: 'Grow Consulting',
                sub: '399–799 € / Zyklus',
                desc: 'Komplette Begleitung von Setup bis Ernte. Wöchentliche Check-ins, Licht, Nährstoffe, VPD. Du wächst, Nando schaut hin.',
                delay: 100,
              },
              {
                icon: '🧬',
                title: 'StraightStrain as a Service',
                sub: 'ab 7.500 €',
                desc: 'Deine eigene F1-Sorte, von Nando gezüchtet. 8 Monate, exklusiv, mit Namensrecht und nummeriertem Echtheitszertifikat.',
                href: '/staas',
                delay: 200,
              },
            ].map((s) => {
              const inner = (
                <div
                  className="rounded-xl p-5 flex items-start gap-4"
                  style={{ background: '#161616', border: '1px solid #2a2a2a' }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.2)' }}
                  >
                    {s.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-black uppercase text-white text-sm">{s.title}</span>
                      <span className="text-xs font-bold" style={{ color: '#E0B23A' }}>{s.sub}</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              )
              return (
                <AnimateIn key={s.title} delay={s.delay}>
                  {'href' in s && s.href ? (
                    <Link href={s.href} className="block hover:opacity-90 transition-opacity">{inner}</Link>
                  ) : inner}
                </AnimateIn>
              )
            })}
          </div>
        </div>
      </section>

      <SectionDivider size={44} />

      {/* ═══════════════════════ ACADEMY TEASER ═══════════════════════ */}
      <section className="py-24 lg:py-28" style={{ background: '#0a0a0a' }}>
        <div className="max-w-7xl mx-auto px-4">
          <AnimateIn>
            <div className="text-center mb-14">
              <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
                📚 Wissen und Ausbildung
              </div>
              <h2 className="section-title text-white mb-4">
                Straight Autos <span className="text-gold-gradient">Academy</span>
              </h2>
              <p className="text-gray-400 max-w-md mx-auto leading-relaxed">
                Von der ersten Keimung zum maximalen Ertrag. Kostenlose Grow-Guides für jeden Level,
                von Basics bis Profi-Technik.
              </p>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
            {[
              { label: 'Basics', sub: 'Für Einsteiger', icon: '🌱', delay: 0 },
              { label: 'Fortgeschritten', sub: 'Verbessere dein Setup', icon: '📈', delay: 80 },
              { label: 'Profi-Level', sub: 'Maximiere deinen Ertrag', icon: '🏆', delay: 160 },
              { label: 'Probleme', sub: 'Lösungen und Hilfe', icon: '🔧', delay: 240 },
              { label: 'Technik', sub: 'Equipment und Tools', icon: '⚙️', delay: 320 },
            ].map((level) => (
              <AnimateIn key={level.label} delay={level.delay}>
                <Link href="/academy">
                  <div className="card-dark rounded-xl p-5 text-center h-full">
                    <div className="icon-circle mx-auto mb-3">{level.icon}</div>
                    <div className="font-black uppercase text-xs tracking-wider text-white mb-1">{level.label}</div>
                    <div className="text-xs text-gray-500">{level.sub}</div>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={400}>
            <div className="text-center">
              <Link href="/academy" className="btn-outline-gold px-8 py-3.5 rounded-lg text-sm font-black uppercase inline-block">
                Zur Academy →
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      <SectionDivider size={44} />

      {/* ═══════════════════════ MERCH TEASER ═══════════════════════ */}
      <section className="py-24 lg:py-28" style={{ background: '#0d0d0d' }}>
        <div className="max-w-7xl mx-auto px-4">
          <AnimateIn>
            <div className="text-center mb-14">
              <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
                👕 Brand Merch
              </div>
              <h2 className="section-title text-white mb-4">
                Trage was du <span className="text-gold-gradient">liebst.</span>
              </h2>
              <p className="text-gray-400 max-w-sm mx-auto leading-relaxed">
                Premium Straight Autos Merch. Schwarz-Gold, wie die Genetik. Apparel und Smoking-Gear
                mit echtem Charakter.
              </p>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-3 gap-4 mb-10">
            {[
              { slug: 'trikot', label: 'Trikot', delay: 0 },
              { slug: 'basketball', label: 'Basketball-Jersey', delay: 90 },
              { slug: 'rolling_tray', label: 'Rolling Tray', delay: 180 },
            ].map((item) => (
              <AnimateIn key={item.slug} delay={item.delay}>
                <Link href="/merch">
                  <div
                    className="rounded-xl overflow-hidden group"
                    style={{ border: '1px solid #2a2a2a', background: '#111' }}
                  >
                    <div className="h-36 sm:h-52 relative overflow-hidden">
                      <Image
                        src={`/merch/${item.slug}.jpg`}
                        alt={`Straight Autos ${item.label}`}
                        fill
                        sizes="(max-width: 640px) 33vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-3 text-center">
                      <div className="font-black text-xs uppercase text-white">{item.label}</div>
                    </div>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={270}>
            <div className="text-center">
              <Link href="/merch" className="btn-outline-gold px-8 py-3.5 rounded-lg text-sm font-black uppercase inline-block">
                Zum Merch →
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      <SectionDivider size={44} />

      {/* ═══════════════════════ COMMUNITY + STRAIGHTCONNECTION ═══════════════════════ */}
      <section className="py-24 lg:py-28" style={{ background: '#080808' }}>
        <div className="max-w-7xl mx-auto px-4">
          <AnimateIn>
            <div className="text-center mb-14">
              <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
                🤝 Community
              </div>
              <h2 className="section-title text-white mb-4">
                Join the <span className="text-gold-gradient">Movement</span>
              </h2>
              <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">
                Werde Teil der Straight Autos Community. Zeig uns deinen Grow, connect mit echten Growern,
                direkt mit Nando.
              </p>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-8">
            <AnimateIn delay={0}>
              <a
                href="https://instagram.com/straightautos_gypsynando"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl p-6 transition-all duration-300 card-dark"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}
                  >📸</div>
                  <div>
                    <p className="font-black text-white text-sm">@straightautos_gypsynando</p>
                    <p className="text-xs text-gray-500">Instagram · Grows und Drops</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                  Drop-Previews, Behind-the-Scenes, Grow-Inspiration. Sieh als Erstes, was kommt.
                </p>
                <div className="text-xs font-black uppercase tracking-wider transition-colors group-hover:text-white" style={{ color: '#E1306C' }}>
                  Jetzt folgen → Instagram ↗
                </div>
              </a>
            </AnimateIn>

            <AnimateIn delay={100}>
              <a
                href="https://t.me/straightnando"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl p-6 transition-all duration-300 card-dark"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: '#0088cc' }}
                  >✈️</div>
                  <div>
                    <p className="font-black text-white text-sm">@straightnando</p>
                    <p className="text-xs text-gray-500">Telegram · Direkt zu Nando</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                  Schreib Nando direkt. Grow-Beratung, Drop-Ankündigungen, Insider-Infos zuerst.
                </p>
                <div className="text-xs font-black uppercase tracking-wider transition-colors group-hover:text-white" style={{ color: '#0088cc' }}>
                  Jetzt schreiben → Telegram ↗
                </div>
              </a>
            </AnimateIn>
          </div>

          {/* StraightConnection banner */}
          <AnimateIn delay={200}>
            <div
              className="max-w-3xl mx-auto rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
              style={{ background: 'rgba(224,178,58,0.05)', border: '1px solid rgba(224,178,58,0.2)' }}
            >
              <div>
                <p className="font-black uppercase text-sm text-white mb-1">🔗 StraightConnection, Refer a Friend</p>
                <p className="text-xs text-gray-500">
                  Empfiehl Straight Autos, bekomm +1 Gratis Seed und 10% Rabatt. Dein Freund spart 5% auf seine erste Bestellung.
                </p>
              </div>
              <Link
                href="/straightconnection"
                className="flex-shrink-0 btn-outline-gold px-6 py-2.5 rounded-lg text-xs font-black uppercase inline-block"
              >
                Mehr erfahren →
              </Link>
            </div>
          </AnimateIn>

          <div className="text-center mt-8">
            <p className="text-xs text-gray-600">
              Hashtag:{' '}
              <strong style={{ color: '#E0B23A' }}>#StraightAutos</strong>
              {' '}·{' '}
              <strong style={{ color: '#E0B23A' }}>#GrowStraight</strong>
              {' '}·{' '}
              <strong style={{ color: '#E0B23A' }}>#Autoflower</strong>
            </p>
          </div>
        </div>
      </section>

      <SectionDivider size={44} />

      {/* ═══════════════════════ COMMUNITY REVIEWS ═══════════════════════ */}
      <section className="py-24 lg:py-28" style={{ background: '#090909' }}>
        <div className="max-w-7xl mx-auto px-4">
          <AnimateIn>
            <div className="text-center mb-10">
              <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#E0B23A' }}>★ Community</div>
              <h2 className="section-title text-white">Was die Community <span className="text-gold-gradient">sagt</span></h2>
              <div className="inline-flex items-center gap-2 mt-3 px-4 py-2 rounded-full" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)' }}>
                <span className="font-black text-sm" style={{ color: '#E0B23A' }}>★ 4.8</span>
                <span className="text-xs text-gray-400">·</span>
                <span className="text-xs font-black text-gray-300">600+ zufriedene Grower</span>
              </div>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {[
              { name: 'Marco K.', strain: 'Gorilla Skittlez Auto', loc: 'Worms, RLP', stars: 5, text: 'Keimung in 36 Stunden, alle 3 Samen durch. Woche 8 war die Ernte schon knackig, 62g von einer Pflanze unter 200W LED. Aroma wie Skittles-Bonbons, aber mit einem erdigen Finish. Fettes Ergebnis fuer meinen zweiten Autogrow.' },
              { name: 'AnnaB_Freiburg', strain: 'Gelato Auto', loc: 'Freiburg, BW', stars: 4, text: 'Wachstum war etwas langsamer als erwartet, aber das Aroma hat mich dann wirklich überzeugt. 61g in 67 Tagen, suess und komplex. Beim naechsten Mal passe ich den Stickstoff besser an. Nando hat mir im Discord genau erklärt warum.' },
              { name: 'AutoFlower_Hannes', strain: 'Super Silver Haze Auto', loc: 'Nuernberg, BY', stars: 5, text: 'Dritter Straight Autos Order, jeder war top. Versand in 2 Tagen, Keimrate 100%. SSH hat mir 58g bei 18L Topf auf Coco gebracht. Dichtes, harziges Bud, der Effekt ist clean und energetisch. Wird nicht der letzte Kauf gewesen sein.' },
              { name: 'LucasT_Bern', strain: 'Blueberry Auto', loc: 'Bern, CH', stars: 4, text: 'Ertrag etwas tiefer als erhofft, 54g statt der erhofften 70g. Das lag wahrscheinlich am zu kleinen Topf. Das Aroma ist aber genau richtig, echter Blueberry-Duft. Beim naechsten Run nehme ich mehr Erde.' },
              { name: 'CannaCulture_RLP', strain: 'Lemon Cherry Gelato Auto', loc: 'Koblenz, RLP', stars: 5, text: 'Türkis-lila Farben ab Woche 6, suesslich-zitroniger Geruch der einem die Nase kitzelt. 90g unter 300W LED. Das hier ist keine gesichtslose Webseite. Nando kennt seine Genetik und steht dafuer. Sorte des Jahres fuer mich.' },
              { name: 'SativaFan_NRW', strain: 'Amnesia Auto', loc: 'Dortmund, NRW', stars: 5, text: 'Amnesia ist eine echte Sativa-Diva und wer damit noch nie gearbeitet hat, der sollte Geduld mitbringen. 72 Tage bis zur Ernte, aber das Resultat hat sich gelohnt. 78g, fluffige airy Buds, der Effekt ist klar und energetisch.' },
              { name: 'CannaCulture_Bayern', strain: 'GSC Auto', loc: 'Augsburg, BY', stars: 5, text: 'GSC Auto unter 315W CMH, 91g von einer Pflanze. Dichte OG-Buds mit violetten Akzenten ab Woche 7. Der Terpen-Ausdruck ist phaenomenal, suess mit einem erdigen Kushy-Finish. Eine der besten Sorten die ich je gezogen hab.' },
            ].map((r, i) => (
              <AnimateIn key={i} delay={(i % 3) * 80}>
                <div
                  className="rounded-2xl p-5 flex flex-col gap-3 h-full"
                  style={{ background: '#111', border: '1px solid rgba(224,178,58,0.18)' }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-black text-white text-sm">{r.name}</div>
                      <div className="text-xs font-bold mt-0.5" style={{ color: '#E0B23A' }}>{r.strain}</div>
                      <div className="text-xs text-gray-600 mt-0.5">📍 {r.loc}</div>
                    </div>
                    <div className="flex gap-0.5 flex-shrink-0 mt-0.5">
                      {Array.from({ length: 5 }).map((_, si) => (
                        <span key={si} style={{ color: si < r.stars ? '#E0B23A' : '#2a2a2a', fontSize: '13px' }}>★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed flex-1">&ldquo;{r.text}&rdquo;</p>
                  <div className="text-xs text-gray-700 pt-2" style={{ borderTop: '1px solid #1e1e1e' }}>
                    Verifizierter Käufer · Straight Autos Community
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={240}>
            <div className="text-center flex flex-wrap justify-center gap-4">
              <Link href="/stories" className="btn-outline-gold px-8 py-3 rounded-lg text-sm font-black uppercase inline-block">
                Grower Stories lesen →
              </Link>
              <Link href="/anbauberichte" className="px-8 py-3 rounded-lg text-sm font-black uppercase inline-block transition-colors hover:text-white" style={{ color: '#888', border: '1px solid #2a2a2a' }}>
                Anbauberichte →
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      <SectionDivider size={44} />

      {/* ═══════════════════════ MEMBERSHIP TEASER ═══════════════════════ */}
      <section className="py-24 lg:py-28" style={{ background: '#0a0a0a' }}>
        <div className="max-w-5xl mx-auto px-4">
          <AnimateIn>
            <div
              className="rounded-3xl p-8 md:p-12 relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #1a1200 0%, #0f0f0f 60%, #0a0a0a 100%)', border: '1px solid rgba(224,178,58,0.35)' }}
            >
              <div
                className="absolute top-0 right-0 w-64 h-64 opacity-10 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #E0B23A, transparent)' }}
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative">
                <div>
                  <div
                    className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest"
                    style={{ background: 'rgba(224,178,58,0.15)', border: '1px solid rgba(224,178,58,0.5)', color: '#E0B23A' }}
                  >
                    👑 Straight Members
                  </div>
                  <h2
                    className="font-black italic uppercase text-white leading-none mb-4"
                    style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
                  >
                    Werde<br />
                    <span className="text-gold-gradient">Straight Member.</span>
                  </h2>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    Nandos exklusive Grow-Notes, Genetik-Tiefe, volle Masterclass. Plus Bonus-Seeds, Rabatt und Early Drops.
                    Alles ab <strong style={{ color: '#E0B23A' }}>4,99 €/Monat</strong>.
                  </p>
                  <Link href="/membership" className="btn-gold px-8 py-3.5 rounded-xl font-black uppercase text-sm inline-block animate-pulse-gold">
                    Mitglied werden ★
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: '📝', label: 'Nandos Grow-Notes (exklusiv)' },
                    { icon: '🧬', label: 'Genetik-Tiefe & Stammbaum' },
                    { icon: '🎓', label: 'Volle Masterclass inbegriffen' },
                    { icon: '🌱', label: '+2 Bonus-Seeds pro Bestellung' },
                    { icon: '💸', label: '10% Rabatt auf alles' },
                    { icon: '🚀', label: 'Early Access zu Drops' },
                  ].map((b, i) => (
                    <div
                      key={i}
                      className="rounded-xl px-4 py-3 flex items-center gap-2"
                      style={{ background: '#111', border: '1px solid #2a2a2a' }}
                    >
                      <span className="text-xl flex-shrink-0">{b.icon}</span>
                      <span className="text-xs font-black uppercase tracking-wider text-white leading-tight">{b.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-gray-800 text-center">
                <p className="text-xs text-gray-600">
                  Ab <strong style={{ color: '#E0B23A' }}>4,99 €/Monat</strong> oder <strong style={{ color: '#E0B23A' }}>49,99 €/Jahr</strong> · Jederzeit kündbar · Direkte Freischaltung durch Nando
                </p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ═══════════════════════ VERSAND TRUST ═══════════════════════ */}
      <section className="py-20 px-4" style={{ background: '#090909' }}>
        <div className="max-w-6xl mx-auto">
          <AnimateIn>
            <div className="text-center mb-10">
              <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
                Versand und Lieferung
              </div>
              <h2 className="section-title text-white mb-2">
                Sicher angekommen <span className="text-gold-gradient">europaweit</span>
              </h2>
              <p className="text-gray-500 text-sm max-w-lg mx-auto mt-3">
                Diskrete Verpackung, zuverlässiger Versand nach DE, AT, CH, ES, FR, IT, NL und weitere Länder in Europa.
              </p>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {deliveryEntries.slice(0, 8).map((entry) => (
              <AnimateIn key={entry.id}>
                <div
                  className="rounded-xl p-4"
                  style={{ background: '#111', border: '1px solid rgba(224,178,58,0.1)' }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{entry.flagge}</span>
                    <div>
                      <div className="font-black text-white text-sm">{entry.name}</div>
                      <div className="text-xs text-gray-600">{entry.land}</div>
                    </div>
                    <div className="ml-auto text-xs font-black" style={{ color: '#E0B23A' }}>
                      {'★'.repeat(entry.sterne)}
                    </div>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed">{entry.text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/stories" className="text-sm font-black uppercase tracking-wider transition-colors hover:text-white" style={{ color: '#E0B23A' }}>
              Alle Berichte ansehen →
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider size={44} />

      {/* ═══════════════════════ FAQ ═══════════════════════ */}
      <section className="py-24 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-3xl mx-auto">
          <AnimateIn>
            <div className="text-center mb-10">
              <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#E0B23A' }}>Häufige Fragen</div>
              <h2 className="section-title text-white">FAQ <span className="text-gold-gradient">Autoflower und Shop</span></h2>
            </div>
          </AnimateIn>
          <div className="space-y-3">
            {homeFaqJsonLd.mainEntity.map((faq, i) => (
              <AnimateIn key={i} delay={i * 60}>
                <details
                  className="rounded-xl overflow-hidden group"
                  style={{ background: '#111', border: '1px solid rgba(224,178,58,0.18)' }}
                >
                  <summary className="px-5 py-4 font-black text-sm text-white cursor-pointer list-none flex items-center justify-between gap-3 hover:text-yellow-400 transition-colors">
                    <span>{faq.name}</span>
                    <span className="flex-shrink-0 text-xs" style={{ color: '#E0B23A' }}>▾</span>
                  </summary>
                  <div className="px-5 pb-4 text-sm text-gray-400 leading-relaxed" style={{ borderTop: '1px solid #1e1e1e' }}>
                    <div className="pt-3">{faq.acceptedAnswer.text}</div>
                  </div>
                </details>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ NEWSLETTER ═══════════════════════ */}
      <section className="py-16 px-4" style={{ background: '#080808' }}>
        <div className="max-w-2xl mx-auto">
          <NewsletterBox />
        </div>
      </section>

      {/* ═══════════════════════ FINAL CTA ═══════════════════════ */}
      <section className="py-28" style={{ background: 'linear-gradient(135deg, #1a1200 0%, #0a0a0a 100%)' }}>
        <AnimateIn>
          <div className="max-w-3xl mx-auto px-4 text-center">
            <div className="text-xs font-black uppercase tracking-widest mb-3 animate-fire" style={{ color: '#ef4444' }}>⚡ Limitierte Edition</div>
            <h2
              className="font-black italic uppercase text-white mb-2"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}
            >
              KEIN WARTEN.<br />
              <span className="text-gold-gradient">NUR ERNTE.</span>
            </h2>
            <p className="text-gray-400 mb-2 text-sm uppercase tracking-widest font-bold">★ STAY STRAIGHT. ★</p>
            <p className="text-gray-500 mb-8 leading-relaxed">
              17 exklusive Autoflower-Strains. Begrenzte Stückzahlen.<br />
              Hol dir dein 3er-Pack, Gratis Seeds ab 35€, inkl. Grow-Begleitung.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <Link href="/shop" className="btn-gold px-12 py-4 rounded-xl font-black uppercase text-base inline-block animate-pulse-gold">
                🔥 Jetzt Shoppen
              </Link>
              <Link href="/services" className="btn-outline-gold px-10 py-4 rounded-xl font-black uppercase text-base inline-block">
                Grow Consulting
              </Link>
            </div>
            <div className="flex items-center justify-center gap-4 text-xs text-gray-600 mb-6 flex-wrap">
              <span>🚚 Weltweiter Versand</span>
              <span style={{ color: '#333' }}>·</span>
              <span>🎁 Gratis Seeds ab 35€</span>
              <span style={{ color: '#333' }}>·</span>
              <span>👑 Mitglieder: 2 Bonus-Seeds + 10% Rabatt</span>
            </div>
            <p className="text-xs text-gray-600">
              Folge uns auf{' '}
              <a
                href="https://instagram.com/straightautos_gypsynando"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold hover:text-yellow-400 transition-colors"
                style={{ color: '#E1306C' }}
              >
                @straightautos_gypsynando
              </a>
              {' '}·{' '}
              <a
                href="https://t.me/straightnando"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold hover:text-yellow-400 transition-colors"
                style={{ color: '#0088cc' }}
              >
                @straightnando auf Telegram
              </a>
            </p>
          </div>
        </AnimateIn>
      </section>
    </>
  )
}
