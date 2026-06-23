import type { Metadata } from 'next'
import MembershipSignup from './MembershipSignup'
import MemberActivateButton from '@/components/MemberActivateButton'
import Logo from '@/components/Logo'

const BASE = 'https://straight-autos.vercel.app'

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Mitgliedschaft', item: `${BASE}/membership` },
  ],
}

export const metadata: Metadata = {
  title: { absolute: 'Werde Mitglied – Straight Autos Members | Grow-Notes, Genetik-Tiefe & Masterclass' },
  description: 'Straight Autos Mitgliedschaft ab 4,99 €/Monat: Nandos persönliche Grow-Notes pro Sorte, Genetik-Tiefe, volle Masterclass, 2 Bonus-Seeds, 10% Rabatt & Early Access. Jetzt Mitglied werden.',
  keywords: 'straight autos membership, mitglied werden, grow notes, cannabis genetik, autoflower academy, bonus seeds, straight member, exklusive inhalte',
  alternates: {
    canonical: 'https://straight-autos.vercel.app/membership',
    languages: {
      'de': 'https://straight-autos.vercel.app/membership',
      'en': 'https://straight-autos.vercel.app/en/membership',
      'es': 'https://straight-autos.vercel.app/es/membership',
      'fr': 'https://straight-autos.vercel.app/fr/membership',
      'ru': 'https://straight-autos.vercel.app/ru/membership',
      'x-default': 'https://straight-autos.vercel.app/membership',
    },
  },
  openGraph: {
    title: 'Werde Mitglied – Straight Autos Members | Exklusive Vorteile',
    description: '2 Bonus-Seeds, 10% Rabatt, Early Drops, Mystery Packs. Straight Autos Mitgliedschaft aktivieren.',
    url: 'https://straight-autos.vercel.app/membership',
    type: 'website',
    locale: 'de_DE',
    images: [{ url: 'https://straight-autos.vercel.app/og-image.jpg', width: 1200, height: 630, alt: 'Straight Autos Membership – 2 Bonus Seeds, 10% Rabatt, Early Access' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Werde Mitglied – Straight Autos Members',
    description: '2 Bonus-Seeds + 10% Rabatt auf jede Bestellung. Early Access zu neuen Drops. Straight Autos Community.',
    images: ['https://straight-autos.vercel.app/og-image.jpg'],
  },
}

const memberFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Was bekomme ich als Straight Autos Mitglied?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Als Mitglied bekommst du: 2 Bonus-Seeds zu jeder Bestellung aus Nandos persoenlicher Auswahl, 10% Rabatt auf alle Seeds im Shop, Early Access zu neuen Strain-Drops 24h vor allen anderen, exklusive Mystery Drops, Members-only Content und direkten Kontakt zu Nando.',
      },
    },
    {
      '@type': 'Question',
      name: 'Wie aktiviere ich den Mitglieder-Modus?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Klick auf Member-Modus aktivieren auf dieser Seite. Deine Mitglieder-Preise sind sofort im Warenkorb sichtbar. Melde dich dann kurz bei Nando auf Telegram (@straightnando), damit er dich offiziell freischaltet.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was kostet die Mitgliedschaft?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Die Mitgliedschaft kostet 4,99 Euro pro Monat oder 49,99 Euro pro Jahr. Zahlung erfolgt direkt via Nando. Der Monats-Tarif ist jederzeit kuendbar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Wie erhalte ich meine 2 Bonus-Seeds?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nando legt die 2 Bonus-Seeds manuell zu deiner Bestellung dazu, sobald du als Mitglied eingetragen bist. Du musst nichts extra angeben.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was ist der Unterschied zu den Gratis-Seed-Meilensteinen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Die Meilensteine (Gratis Seeds ab 35 Euro) sind fuer alle verfuegbar. Als Mitglied bekommst du zusaetzlich 2 Bonus-Seeds plus 10% Rabatt auf jede Bestellung, unabhaengig vom Bestellwert.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kann ich jederzeit kuendigen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Beim Monats-Tarif jederzeit ohne Mindestlaufzeit. Beim Jahres-Tarif zum Ende der Laufzeit. Kein Kleingedrucktes.',
      },
    },
  ],
}

const exclusiveContent = [
  {
    icon: '📝',
    title: 'Nandos persönliche Grow-Notes',
    desc: 'Phänotyp-Beobachtungen, Dos & Don\'ts, Feeding- und Licht-Hinweise sowie Nandos Ertragserfahrung. Pro Sorte, direkt aus seinem Grow-Tagebuch.',
    badge: 'NEU',
  },
  {
    icon: '🧬',
    title: 'Genetik-Tiefe & Stammbaum',
    desc: 'Elternlinien-Details, Kreuzungs-Hintergründe, Breeder-Geschichte und Origin Stories zu allen 17 Sorten. Mehr als die öffentlichen Basis-Daten.',
    badge: 'NEU',
  },
  {
    icon: '🎓',
    title: 'Volle Masterclass inklusive',
    desc: 'Alle Academy-Module und Masterclass-Stufen im Mitglieds-Abo vollständig enthalten, ohne Einzelpreise. Kein separater Kauf nötig.',
    badge: 'NEU',
  },
]

const benefits = [
  {
    icon: '📝',
    title: 'Nandos Grow-Notes (exklusiv)',
    desc: 'Phänotyp-Beobachtung, Dos & Don\'ts, Feeding/Licht-Hinweise und persönliche Ertragserfahrung pro Sorte. Direkt aus Nandos Grow-Tagebuch.',
  },
  {
    icon: '🧬',
    title: 'Genetik-Tiefe & Stammbaum',
    desc: 'Elternlinien-Details, Kreuzungs-Hintergründe und Origin Stories zu allen Sorten. Member-exklusive Genetik-Information.',
  },
  {
    icon: '🎓',
    title: 'Volle Masterclass inbegriffen',
    desc: 'Alle Academy- und Masterclass-Inhalte inklusive im Abo. Kein separater Kauf der Einzelpakete nötig.',
  },
  {
    icon: '🌱',
    title: '2 Bonus-Seeds pro Bestellung',
    desc: 'Jede Bestellung, jede Saison: 2 extra Seeds aus Nandos persönlicher Auswahl landen automatisch in deinem Paket.',
  },
  {
    icon: '💸',
    title: '10% Rabatt auf alles',
    desc: '10% Mitglieder-Rabatt auf alle Seeds im Straight Autos Shop, solange du Mitglied bist. Kein Code nötig, kein Verfallsdatum.',
  },
  {
    icon: '🚀',
    title: 'Early Access zu neuen Drops',
    desc: 'Neue Sorten kommen 24h zuerst zu dir. Sichere dir was, bevor der Drop öffentlich geht und ausverkauft ist.',
  },
  {
    icon: '🎁',
    title: 'Exklusive Mystery Drops',
    desc: 'Unangekündigte Pakete nur für Members: Sonder-Seeds, Prototypen, Sachen die kein Nicht-Mitglied bekommt.',
  },
  {
    icon: '👑',
    title: 'Inner Circle & Discord-Community',
    desc: 'Als Member bist du kein Kunde. Du bist Teil der Familie. Exklusiver Discord-Server, direkter Draht zu Nando und Antworten auf deine Grow-Fragen.',
  },
]

const tiers = [
  {
    id: 'monthly' as const,
    name: 'Monatlich',
    price: '4,99',
    period: '/Monat',
    hint: 'Jederzeit kündbar · Voller Zugang',
    badge: null,
    highlight: false,
    saving: null,
  },
  {
    id: 'yearly' as const,
    name: 'Jährlich',
    price: '49,99',
    period: '/Jahr',
    hint: 'Gleicher voller Inhalt · 2 Monate geschenkt',
    badge: '★ BESTES ANGEBOT',
    highlight: true,
    saving: '2 Monate geschenkt 🎁 (statt 59,88 €)',
  },
]

const socialProof = [
  { initial: 'K', name: 'Kaizen', role: 'Member seit Tag 1', quote: 'Early Access zu den neuen Drops ist allein den Preis wert.' },
  { initial: 'M', name: 'Marco W.', role: 'Straight Member', quote: 'Die Grow-Guides haben meinen Ertrag verdoppelt. Beste Investition.' },
  { initial: 'S', name: 'Stefan G.', role: 'Straight Member', quote: 'Nando antwortet persönlich. So was findet man sonst nirgendwo.' },
]

export default function MembershipPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(memberFaqJsonLd) }}
      />

      {/* HERO */}
      <section
        className="relative py-28 px-4 text-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1200 0%, #0a0a0a 70%)' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 opacity-30" style={{ background: 'linear-gradient(180deg, #E0B23A, transparent)' }} />
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="flex justify-center mb-6">
            <Logo size={110} />
          </div>

          <div
            className="inline-block mb-6 px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest"
            style={{ background: 'rgba(224,178,58,0.15)', border: '1px solid rgba(224,178,58,0.5)', color: '#E0B23A' }}
          >
            ★ Exklusiv für echte Grower ★
          </div>

          <h1 className="font-black italic uppercase leading-none mb-5 text-white" style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)' }}>
            Werde<br />
            <span className="text-gold-gradient">Straight Member.</span>
          </h1>

          <p className="text-gray-300 text-lg mb-3 max-w-xl mx-auto leading-relaxed">
            Mehr als ein Shop. Exklusive Grow-Notes, Genetik-Tiefe, volle Masterclass, Bonus-Seeds, Rabatt und direkter Kontakt zu Nando.
          </p>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider"
              style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', color: '#f87171' }}
            >
              🔥 Founding Member Plätze limitiert
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider"
              style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}
            >
              Discord-Zugang inklusive
            </span>
          </div>

          <a href="#aktivieren" className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-base inline-block">
            Jetzt sichern
          </a>
        </div>
      </section>

      {/* FREI VS. MITGLIED COMPARISON */}
      <section className="py-16 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Auf einen Blick</div>
            <h2 className="font-black italic uppercase text-white" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)' }}>
              Frei vs. <span className="text-gold-gradient">Mitglied</span>
            </h2>
            <p className="text-gray-500 text-sm mt-3">Was jeder sieht. Und was nur Members bekommen.</p>
          </div>

          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(224,178,58,0.25)' }}>
            {/* Column headers */}
            <div className="grid grid-cols-3" style={{ background: '#161616', borderBottom: '1px solid rgba(224,178,58,0.2)' }}>
              <div className="px-5 py-4 text-xs font-black uppercase tracking-wider text-gray-500">Inhalt</div>
              <div className="px-3 py-4 text-center text-xs font-black uppercase tracking-wider text-gray-500 border-l" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>Kostenlos</div>
              <div className="px-3 py-4 text-center text-xs font-black uppercase tracking-wider" style={{ color: '#E0B23A', borderLeft: '1px solid rgba(224,178,58,0.25)' }}>👑 Mitglied</div>
            </div>

            {/* Category: Shop & Kauf */}
            <div className="px-5 py-2.5" style={{ background: 'rgba(224,178,58,0.04)', borderBottom: '1px solid rgba(224,178,58,0.1)' }}>
              <span className="text-xs font-black uppercase tracking-wider" style={{ color: 'rgba(224,178,58,0.6)' }}>Shop & Kauf</span>
            </div>
            {[
              { label: '17 Sorten kaufen (3er-Pack)', free: true },
              { label: 'Sortenübersicht · THC, Typ, Terpene, Ertrag', free: true },
              { label: 'Kurzbeschreibung & Grow-Tipp pro Sorte', free: true },
              { label: 'Gratis Seeds ab 35 €', free: true },
              { label: 'Weltweiter Versand', free: true },
              { label: 'Mystery ab 120 € Bestellwert', free: true },
            ].map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-3 items-center"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? '#111' : '#0f0f0f' }}
              >
                <div className="px-5 py-3 text-sm text-gray-300">{row.label}</div>
                <div className="px-3 py-3 text-center text-base border-l" style={{ borderColor: 'rgba(255,255,255,0.05)', color: '#22c55e' }}>✓</div>
                <div className="px-3 py-3 text-center text-base" style={{ borderLeft: '1px solid rgba(224,178,58,0.15)', color: '#22c55e' }}>✓</div>
              </div>
            ))}

            {/* Category: Exklusive Member-Inhalte */}
            <div className="px-5 py-2.5" style={{ background: 'rgba(224,178,58,0.08)', borderTop: '1px solid rgba(224,178,58,0.15)', borderBottom: '1px solid rgba(224,178,58,0.1)' }}>
              <span className="text-xs font-black uppercase tracking-wider" style={{ color: '#E0B23A' }}>🔒 Exklusiv für Members</span>
            </div>
            {[
              { label: 'Nandos persönliche Grow-Notes pro Sorte', desc: 'Phänotyp · Dos & Don\'ts · Feeding · Ertragserfahrung' },
              { label: 'Genetik-Tiefe & Elternlinien', desc: 'Kreuzungs-Hintergrund · Origin Story · Breeder-Infos' },
              { label: 'Stammbaum-Details (eigene Sorten)', desc: 'Volles Info-Panel bei allen 17 SA-Sorten' },
              { label: 'Volle Masterclass, alle Module inbegriffen', desc: 'Anfänger bis Profi, kein Einzelkauf nötig' },
              { label: '2 Bonus-Seeds pro Bestellung', desc: 'Aus Nandos persönlicher Auswahl' },
              { label: '10% Rabatt auf alle Seeds & Merch', desc: 'Dauerhaft, ohne Mindestbestellung' },
              { label: 'Early Access zu neuen Drops (24h)', desc: 'Neue Sorten sichern bevor sie öffentlich gehen' },
              { label: 'Exklusive Mystery Drops', desc: 'Sonder-Seeds & Prototypen nur für Members' },
              { label: 'Inner Circle & Discord-Community', desc: 'Exklusiver Discord-Server + direkter Kontakt zu Nando.' },
            ].map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-3 items-center"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? '#111' : '#0f0f0f' }}
              >
                <div className="px-5 py-3">
                  <div className="text-sm text-white font-semibold">{row.label}</div>
                  {row.desc && <div className="text-xs text-gray-600 mt-0.5">{row.desc}</div>}
                </div>
                <div className="px-3 py-3 text-center border-l" style={{ borderColor: 'rgba(255,255,255,0.05)', color: '#444', fontSize: 18 }}>—</div>
                <div className="px-3 py-3 text-center text-base" style={{ borderLeft: '1px solid rgba(224,178,58,0.15)', color: '#E0B23A', fontWeight: 900 }}>✓</div>
              </div>
            ))}

            {/* Pricing footer */}
            <div className="grid grid-cols-3" style={{ background: '#161616', borderTop: '1px solid rgba(224,178,58,0.2)' }}>
              <div className="px-5 py-4 text-xs font-black uppercase tracking-wider text-gray-500">Preis</div>
              <div className="px-3 py-4 text-center border-l" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <div className="font-black text-white text-sm">Kostenlos</div>
              </div>
              <div className="px-3 py-4 text-center" style={{ borderLeft: '1px solid rgba(224,178,58,0.25)' }}>
                <div className="font-black text-lg" style={{ color: '#E0B23A' }}>4,99 €<span className="text-xs text-gray-500 font-normal">/Monat</span></div>
                <div className="text-xs text-gray-500 mt-0.5">oder 49,99 €/Jahr</div>
                <div className="text-xs mt-0.5 font-black" style={{ color: '#22c55e' }}>≈ 2 Monate geschenkt</div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <a href="#aktivieren" className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Jetzt Mitglied werden →
            </a>
            <p className="text-xs text-gray-600 mt-3">Beide Tarife enthalten den gleichen vollen Inhalt. Jahrespaket ist nur günstiger.</p>
          </div>
        </div>
      </section>

      {/* ACTIVATE CTA */}
      <section id="aktivieren" className="py-16 px-4" style={{ background: '#0a0a0a' }}>
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Sofort starten</div>
            <h2 className="font-black italic uppercase text-white text-2xl mb-3">
              Member-Modus <span className="text-gold-gradient">aktivieren</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Aktiviere deine Mitglieder-Preise jetzt direkt im Browser und melde dich dann kurz bei Nando.
            </p>
          </div>
          <MemberActivateButton />
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-600 mb-3">Oder direkt in die Community springen</p>
            <a
              href="https://discord.gg/8nQCZUDqX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-black uppercase text-xs"
              style={{ background: 'rgba(88,101,242,0.15)', border: '1px solid rgba(88,101,242,0.4)', color: '#5865F2' }}
            >
              💬 Discord beitreten
            </a>
          </div>
        </div>
      </section>

      {/* EXCLUSIVE CONTENT */}
      <section className="py-16 px-4" style={{ background: '#0a0a0a' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Nur für Members</div>
            <h2 className="section-title text-white">
              Exklusiver <span className="text-gold-gradient">Member-Content</span>
            </h2>
            <p className="text-gray-400 text-sm mt-3 max-w-xl mx-auto">
              Das ist neu: Drei exklusive Content-Kategorien, die nur für Mitglieder zugänglich sind.
              Ab 4,99 €/Monat. Voller Zugang, kein Paket-Wirrwarr.
            </p>
            <div className="divider-gold max-w-xs mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {exclusiveContent.map((item, i) => (
              <div
                key={i}
                className="rounded-2xl p-6"
                style={{ background: 'linear-gradient(135deg, #1a1200 0%, #111 100%)', border: '1px solid rgba(224,178,58,0.35)' }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                    style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.35)' }}
                  >
                    {item.icon}
                  </div>
                  {item.badge && (
                    <span
                      className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded-full flex-shrink-0"
                      style={{ background: '#22c55e', color: '#000', fontSize: '0.6rem' }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ color: '#E0B23A', fontSize: 12 }}>🔒</span>
                  <h3 className="font-black uppercase text-sm tracking-wider" style={{ color: '#E0B23A' }}>{item.title}</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STRAIGHT LOYALTY */}
      <section className="py-16 px-4" style={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #0d0d00 50%, #0a0a0a 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl overflow-hidden" style={{ border: '2px solid rgba(224,178,58,0.4)', background: 'linear-gradient(135deg, #1a1200 0%, #111 100%)' }}>
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: 'rgba(224,178,58,0.15)', border: '1px solid rgba(224,178,58,0.4)' }}>
                  👑
                </div>
                <div>
                  <div className="text-xs font-black uppercase tracking-widest" style={{ color: 'rgba(224,178,58,0.6)' }}>Exklusiv für Members</div>
                  <h2 className="font-black italic uppercase text-white text-2xl">Straight <span className="text-gold-gradient">Loyalty</span></h2>
                </div>
              </div>

              <p className="text-gray-300 mb-8 leading-relaxed">
                Als Straight Member bekommst du nicht nur Rabatt. Du bekommst <strong style={{ color: '#E0B23A' }}>mehr Seeds</strong>. Jede Bestellung, jede Saison. Weil Loyalität belohnt wird.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-xl p-5" style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.25)' }}>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🏷️</span>
                    <div>
                      <div className="font-black uppercase text-sm mb-1" style={{ color: '#E0B23A' }}>Member-Rabatt</div>
                      <div className="text-white font-black text-2xl mb-1">10% auf alles</div>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        10% Mitglieder-Rabatt auf Seeds und Merch. Keine Mindestbestellung, kein Verfallsdatum. Einfach Mitglied sein und sparen.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl p-5" style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.25)' }}>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🌱</span>
                    <div>
                      <div className="font-black uppercase text-sm mb-1" style={{ color: '#22c55e' }}>Extra Seeds für Members</div>
                      <div className="text-white font-black text-2xl mb-1">+2 Bonus Seeds</div>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Mitglieder erhalten <strong style={{ color: '#22c55e' }}>2 Bonus-Seeds</strong> zu jeder Bestellung, aus Nandos persönlicher Auswahl. Nicht im Shop verfügbar.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-xl text-center" style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.15)' }}>
                <span className="text-sm text-gray-400">
                  Nicht-Members: Gratis Seeds ab 35€ Bestellwert erreichbar.
                  {' '} Mitglieder: <span className="text-yellow-400 font-bold">+2 Bonus-Seeds + 10% Rabatt</span> auf jede Bestellung.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="py-20 px-4" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Warum Mitglied werden</div>
            <h2 className="section-title text-white">Mehr als ein <span className="text-gold-gradient">Shop</span></h2>
            <div className="divider-gold max-w-xs mx-auto mt-3" />
          </div>

          <div className="rounded-2xl p-8 md:p-12" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <p className="text-gray-300 text-base leading-relaxed mb-6">
              Ich baue Straight Autos nicht als anonymes Seed-Business auf. Jede Sorte, die du bei mir kaufst, kommt aus echter Arbeit und echter Leidenschaft. Keine generierten Strain-Namen, keine kopierten Genetics.
            </p>
            <p className="text-gray-300 text-base leading-relaxed mb-6">
              Die Mitgliedschaft ist meine Art, den Leuten zu danken, die von Anfang an dabei sind. Du bekommst nicht einfach Rabatt. Du bekommst Seeds, die noch kein Nicht-Mitglied gesehen hat. Du bekommst Zugang bevor etwas öffentlich geht. Und du bekommst meine Zeit, wenn du Fragen zu deinem Grow hast.
            </p>
            <p className="text-gray-300 text-base leading-relaxed mb-8">
              Das ist kein Loyalty-Programm von einer Agentur. Das kommt direkt von mir.
            </p>
            <div className="flex items-center gap-4 pt-4" style={{ borderTop: '1px solid #2a2a2a' }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center font-black text-black text-xl flex-shrink-0" style={{ background: '#E0B23A' }}>
                N
              </div>
              <div>
                <div className="font-black text-white text-sm">Gypsynando</div>
                <div className="text-xs text-gray-500">Gründer, Straight Genetics International</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Was du bekommst</div>
            <h2 className="section-title text-white">Member <span className="text-gold-gradient">Benefits</span></h2>
            <div className="divider-gold max-w-xs mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="rounded-2xl p-6"
                style={{ background: '#161616', border: '1px solid #2a2a2a' }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-4"
                  style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)' }}
                >
                  {b.icon}
                </div>
                <h3 className="font-black uppercase text-sm tracking-wider mb-2" style={{ color: '#E0B23A' }}>{b.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-16 px-4" style={{ background: '#0a0a0a' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#E0B23A' }}>Was Members sagen</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {socialProof.map((s, i) => (
              <div key={i} className="rounded-xl p-5" style={{ background: '#161616', border: '1px solid #2a2a2a' }}>
                <p className="text-gray-300 text-sm italic mb-4">&ldquo;{s.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-black text-white flex-shrink-0"
                    style={{ background: '#1a1a1a', border: '2px solid #E0B23A' }}
                  >
                    {s.initial}
                  </div>
                  <div>
                    <div className="font-black text-xs text-white">{s.name}</div>
                    <div className="text-xs text-gray-600">{s.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING + FORM */}
      <section id="anmeldung" className="py-20 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Offizielle Anmeldung</div>
            <h2 className="font-black italic uppercase text-white" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
              Anmelden und <span className="text-gold-gradient">Mitglied werden</span>
            </h2>
            <p className="text-gray-400 text-sm mt-3">Wähle deinen Tarif und melde dich direkt bei Nando an.</p>
          </div>

          <MembershipSignup tiers={tiers} />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4" style={{ background: '#0a0a0a' }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-black italic uppercase text-white text-2xl">Häufige <span className="text-gold-gradient">Fragen</span></h2>
          </div>
          <div className="space-y-4">
            {[
              { q: 'Was bekomme ich als Member?', a: 'Als Member bekommst du: Nandos persönliche Grow-Notes pro Sorte, volle Genetik-Tiefe (Elternlinien & Origin Stories), kompletten Masterclass-Zugang, 2 Bonus-Seeds pro Bestellung, 10% Rabatt auf alle Seeds, Early Access zu neuen Drops und direkten Kontakt zu Nando.' },
              { q: 'Was sind Nandos Grow-Notes?', a: 'Nandos Grow-Notes sind seine persönlichen Anbau-Erfahrungen pro Sorte: Phänotyp-Beobachtung, Dos & Don\'ts, Feeding- und Licht-Hinweise, Ertragserfahrung und sein persönlicher Tipp. Exklusiv und nur für Members zugänglich.' },
              { q: 'Wie viel kostet die Mitgliedschaft?', a: 'Monatlich 4,99 € = voller Zugang zu allen exklusiven Inhalten. Jährlich 49,99 € = gleicher voller Inhalt + 2 Monate geschenkt (statt 59,88 €). Beim Monats-Tarif jederzeit kündbar.' },
              { q: 'Wann werde ich freigeschaltet?', a: 'Nando schaltet dich manuell frei, in der Regel innerhalb von 24h nach deiner Anmeldung.' },
              { q: 'Wie bezahle ich?', a: 'Aktuell erfolgt die Zahlung direkt via Nando (Überweisung, PayPal etc.). Online-Payment kommt bald.' },
              { q: 'Kann ich jederzeit kündigen?', a: 'Beim Monats-Tarif jederzeit. Beim Jahres-Tarif zum Ende der Laufzeit. Kein Kleingedrucktes.' },
            ].map((faq, i) => (
              <div key={i} className="rounded-xl p-5" style={{ background: '#161616', border: '1px solid #2a2a2a' }}>
                <div className="font-black text-sm text-white mb-2 flex items-start gap-2">
                  <span style={{ color: '#E0B23A' }}>Q:</span> {faq.q}
                </div>
                <div className="text-sm text-gray-400 pl-5">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DISCORD CTA */}
      <section className="py-12 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-2xl mx-auto">
          <div
            className="rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left"
            style={{ background: 'rgba(88,101,242,0.08)', border: '1px solid rgba(88,101,242,0.35)' }}
          >
            <div className="text-4xl flex-shrink-0">💬</div>
            <div className="flex-1">
              <div className="font-black uppercase text-sm mb-1" style={{ color: '#5865F2' }}>
                Discord-Community beitreten
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Exklusiv für Members: Der Discord-Server von Nando. Grows teilen, Fragen stellen, direkt mit Nando austauschen. Hier geht alles los.
              </p>
            </div>
            <a
              href="https://discord.gg/8nQCZUDqX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 px-6 py-3 rounded-xl font-black uppercase text-xs inline-block"
              style={{ background: '#5865F2', color: '#fff' }}
            >
              Jetzt beitreten →
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 px-4 text-center" style={{ background: 'linear-gradient(135deg, #1a1200 0%, #0a0a0a 100%)' }}>
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-center mb-4">
            <span className="font-black tracking-[0.3em]" style={{ color: 'rgba(224,178,58,0.45)', fontSize: '20px' }}>★ ◆ ★</span>
          </div>
          <h2 className="font-black italic uppercase text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Bereit für <span className="text-gold-gradient">mehr</span>?
          </h2>
          <p className="text-gray-400 mb-8">Schließ dich den Members an. Die Community wächst, sei von Anfang an dabei.</p>
          <a href="#aktivieren" className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-base inline-block">
            ★ Jetzt Mitglied werden ★
          </a>
        </div>
      </section>

    </div>
  )
}
