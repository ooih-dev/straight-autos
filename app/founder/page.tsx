import type { Metadata } from 'next'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'
const DISCORD = 'https://discord.gg/8nQCZUDqX'

export const metadata: Metadata = {
  title: { absolute: 'Founder-Membership – Straight Autos | Exklusiver Early-Backer-Slot' },
  description: 'Werde Straight Autos Founder: Lebenslange Konditionen, Founder-Rang im Discord, Voting bei neuen Sorten, Early Access & Priorität bei Beratung. Limitierte Slots. Jetzt sichern.',
  keywords: 'straight autos founder, founder membership, early backer, autoflower community, gypsynando founder, cannabis brand founding member, straight genetics founder',
  alternates: {
    canonical: `${BASE}/founder`,
    languages: {
      'de': `${BASE}/founder`,
      'en': `${BASE}/en/founder`,
      'es': `${BASE}/es/founder`,
      'fr': `${BASE}/fr/founder`,
      'ru': `${BASE}/ru/founder`,
      'x-default': `${BASE}/founder`,
    },
  },
  openGraph: {
    title: 'Founder-Membership – Straight Autos | Limitierte Early-Backer-Slots',
    description: 'Lebenslange Founder-Konditionen, Discord-Rang, Voting bei neuen Sorten, Early Access. Limitiert auf max. 20 Founder.',
    url: `${BASE}/founder`,
    type: 'website',
    locale: 'de_DE',
    images: [{ url: `${BASE}/real-logo-v2.jpg`, width: 850, height: 1000, alt: 'Straight Autos Founder-Membership' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Founder-Membership – Straight Autos',
    description: 'Lebenslange Founder-Konditionen, Discord Founder-Rang, Voting bei neuen Sorten. Max. 20 Slots. Jetzt sichern.',
    images: [`${BASE}/real-logo-v2.jpg`],
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Founder-Membership', item: `${BASE}/founder` },
  ],
}

const benefits = [
  {
    icon: '🚀',
    title: 'Early Access — immer zuerst',
    desc: 'Neue Sorten, neue Drops, neue Services: als Founder bist du 48 Stunden vor allen anderen dabei. Was ausverkauft ist, ist weg — du siehst es zuerst.',
    tag: 'EXKLUSIV',
  },
  {
    icon: '👑',
    title: 'Lebenslange Founder-Konditionen',
    desc: 'Einmal Founder, immer Founder. Deine Konditionen gelten dauerhaft — unabhängig davon, wie die Preise sich weiterentwickeln. Das ist der Vorteil des frühen Einstiegs.',
    tag: 'LIFETIME',
  },
  {
    icon: '🎖️',
    title: 'Discord-Founder-Rang',
    desc: 'Sichtbarer Founder-Badge im Straight Autos Discord. Eigener Founder-Channel, direkter Draht zu Nando und dem Core-Team. Kein Support-Ticket, kein Warten.',
    tag: 'SICHTBAR',
  },
  {
    icon: '🗳️',
    title: 'Voting bei neuen Sorten',
    desc: 'Mitspracherecht bei der Planung neuer Genetics. Welche Kreuzungen kommen als nächstes? Founders stimmen ab. Deine Meinung landet direkt bei Nando.',
    tag: 'MITSPRACHE',
  },
  {
    icon: '🎯',
    title: 'Priorität bei Beratung & Consulting',
    desc: 'Grow Consulting, StraightCheck, StaaS-Anfragen: Founder kommen zuerst dran. Kein Warteplatz, keine Queue — persönliche Priorität bei jedem Service.',
    tag: 'VORRANG',
  },
  {
    icon: '🧬',
    title: 'Founder-Drops & Preview-Access',
    desc: 'Limitierte Founder-Pakete mit Genetik, die nicht im öffentlichen Shop erscheint. Prototypen, F2-Phenos, Testing-Seeds direkt aus dem Nando-Grow.',
    tag: 'LIMITIERT',
  },
]

const roadmapItems = [
  { done: true, title: 'Shop & 17 Sorten live', detail: 'Vollständiges Sortiment international verfügbar' },
  { done: true, title: 'Strain as a Service (StaaS)', detail: 'Eigene F1-Sorte für Collectors & Partner' },
  { done: true, title: 'Grow Equipment Kategorie', detail: 'LED, Zelte & Komplett-Sets im Shop' },
  { done: true, title: 'Mehrsprachig — 5 Sprachen', detail: 'DE, EN, ES, FR, RU gleichzeitig live' },
  { done: true, title: 'Stories & Anbauberichte', detail: 'Echte Grow-Logs aus der Community' },
  { done: true, title: 'Academy & Grow Guides', detail: 'Vom Samen bis zur Ernte, kostenlos' },
  { done: false, title: 'Masterclass (paid tiers)', detail: 'Bezahlte Kursebenen Anfänger → Profi' },
  { done: false, title: 'Community-Ausbau', detail: 'Discord-Kanäle, Events, Live-Q&A mit Nando' },
  { done: false, title: 'Payment-Integration', detail: 'Kreditkarte, PayPal, Klarna direkt im Shop' },
  { done: false, title: 'StraightDrops & Limited Series', detail: 'Regelmäßige limitierte Kollektionen & Collabs' },
]

const stats = [
  { value: '600+', label: 'aktive Grower', color: '#E0B23A' },
  { value: '★ 4.8', label: 'Community-Bewertung', color: '#E0B23A' },
  { value: '17', label: 'Sorten im Shop', color: '#E0B23A' },
  { value: '5', label: 'Sprachen live', color: '#E0B23A' },
]

export default function FounderPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* HERO */}
      <section
        className="relative py-28 px-4 text-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1000 0%, #0a0a0a 70%)' }}
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '600px', height: '300px', background: 'radial-gradient(ellipse, rgba(224,178,58,0.07) 0%, transparent 70%)', borderRadius: '50%' }} />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)' }}>
            <span style={{ color: '#E0B23A' }} className="text-xs font-black uppercase tracking-[0.2em]">
              ★ FOUNDER-MEMBERSHIP — MAX. 20 SLOTS
            </span>
          </div>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', lineHeight: 1 }}>
            <span className="text-chrome block">WERDE</span>
            <span className="text-gold-gradient block">FOUNDER.</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-4 max-w-xl mx-auto">
            Nicht Kunde. Nicht Abonnent. <strong style={{ color: '#fff' }}>Mitgründer einer Marke, die gerade erst anfängt.</strong>
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-10 max-w-lg mx-auto">
            Straight Autos ist keine reine Seed-Brand. Es ist eine Bewegung für ernsthaft wachsende Grower — und du kannst ganz am Anfang dabei sein.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={DISCORD} target="_blank" rel="noopener noreferrer"
              className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Founder-Slot sichern →
            </a>
            <a href="#benefits" className="btn-outline-gold px-8 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Was Founder bekommen ↓
            </a>
          </div>
          <p className="text-xs text-gray-600 mt-5">
            Kein Renditeversprechen. Keine versteckten Kosten. Founder-Membership = Community-Mitgliedschaft mit dauerhaften Vorteilen.
          </p>
        </div>
      </section>

      {/* STATS / TRACTION */}
      <section className="py-14" style={{ background: '#0d0d0d', borderTop: '1px solid rgba(224,178,58,0.08)' }}>
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-center text-xs font-black uppercase tracking-[0.2em] mb-8" style={{ color: '#E0B23A' }}>
            Straight Autos — Wo wir gerade stehen
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center p-6 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.12)' }}>
                <div className="font-black italic text-4xl mb-1" style={{ color: s.color }}>{s.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: '🛒', text: 'Shop & Seeds international live' },
              { icon: '🧬', text: 'Strain as a Service verfügbar' },
              { icon: '📚', text: 'Academy & Grow-Reports aktiv' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3 px-5 py-3 rounded-xl" style={{ background: '#111', border: '1px solid #1a1a1a' }}>
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm text-gray-400">{item.text}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-600 mt-6">
            Alle Zahlen basieren auf echten Community-Daten von straight-autos.vercel.app — keine projektierten Werte.
          </p>
        </div>
      </section>

      {/* FOUNDER STORY & VISION */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#E0B23A' }}>Warum Straight Autos</span>
            <h2 className="font-black italic uppercase mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-chrome">DIE STORY.</span>
            </h2>
          </div>
          <div className="p-8 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.15)' }}>
            <div className="text-3xl mb-5">👑</div>
            <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
              <p>
                Ich bin <strong style={{ color: '#fff' }}>Gypsynando</strong> aus Worms, Germany — und ich habe Straight Autos gegründet, weil der Markt voller Brands ist, die aussehen wie Cannabis-Shops, aber sich anfühlen wie Discounter. Niemand redet wirklich mit dir. Niemand will wissen, wie dein Grow läuft.
              </p>
              <p>
                Mein Ansatz ist anders. <strong style={{ color: '#E0B23A' }}>Community + Grow-Begleitung + Autoflower</strong> — das ist der rote Faden von Straight Autos. Ich züchte nicht nur Genetik, ich begleite Grower. Von der ersten Pflanze bis zum Profi-Grow. Das ist kein Marketing-Satz, das ist mein Alltag.
              </p>
              <p>
                Straight Autos ist erst am Anfang. <strong style={{ color: '#fff' }}>17 Sorten live, 5 Sprachen, 600+ Grower</strong> — aber das ist nur die Basis. Die Vision ist ein skalierbares Ökosystem: Seeds, Masterclass, Community, Limited Drops, StaaS für ernsthafte Partner. <strong style={{ color: '#E0B23A' }}>„Ich will was Großes für die Zukunft."</strong> Das ist kein Versprechen — das ist Plan.
              </p>
              <p>
                Founder zu sein bedeutet: du warst hier, als alles noch frisch war. Du hast gesehen was wir aufbauen und gesagt „da will ich dabei sein." Das vergisst man nicht — und das vergesse ich auch nicht.
              </p>
            </div>
            <div className="mt-6 pt-6 border-t" style={{ borderColor: 'rgba(224,178,58,0.15)' }}>
              <p className="text-xs font-black uppercase tracking-wider" style={{ color: '#E0B23A' }}>
                — Gypsynando, Founder & Breeder · Worms, Germany · EST. 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="py-20" style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#E0B23A' }}>Was Founder bekommen</span>
            <h2 className="font-black italic uppercase mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-gold-gradient">FOUNDER-VORTEILE.</span>
            </h2>
            <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto">
              Greifbare Vorteile. Lebenslang. Kein Abo das ausläuft, keine leeren Badges.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title}
                className="p-6 rounded-2xl flex flex-col"
                style={{ background: '#111', border: '1px solid rgba(224,178,58,0.12)' }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{b.icon}</div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(224,178,58,0.12)', color: '#E0B23A', border: '1px solid rgba(224,178,58,0.2)' }}>
                    {b.tag}
                  </span>
                </div>
                <h3 className="font-black uppercase text-sm mb-2 leading-tight" style={{ color: '#fff' }}>{b.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed flex-1">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#E0B23A' }}>Transparenz</span>
            <h2 className="font-black italic uppercase mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-chrome">ROADMAP.</span>
            </h2>
            <p className="text-gray-500 text-sm mt-3 max-w-lg mx-auto">
              Was bereits live ist — und was als nächstes kommt. Keine Phantasiezahlen, keine Versprechen die nicht gedeckt sind.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-5 top-3 bottom-3 w-px" style={{ background: 'linear-gradient(to bottom, #E0B23A, rgba(224,178,58,0.1))' }} aria-hidden="true" />
            <div className="space-y-4">
              {roadmapItems.map((item, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 relative z-10"
                    style={{
                      background: item.done ? '#E0B23A' : '#111',
                      border: item.done ? '2px solid #E0B23A' : '2px solid #333',
                    }}
                  >
                    {item.done ? (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2.5 7l3.5 3.5 5.5-6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : (
                      <div className="w-2 h-2 rounded-full" style={{ background: '#333' }} />
                    )}
                  </div>
                  <div className="flex-1 pb-4 pt-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-black text-sm uppercase tracking-wide" style={{ color: item.done ? '#fff' : '#555' }}>
                        {item.title}
                      </span>
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${item.done ? '' : ''}`}
                        style={{
                          background: item.done ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.04)',
                          color: item.done ? '#22c55e' : '#555',
                        }}>
                        {item.done ? '✓ LIVE' : 'COMING'}
                      </span>
                    </div>
                    <p className="text-xs mt-1" style={{ color: item.done ? '#888' : '#444' }}>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCARCITY + CTA */}
      <section className="py-20 px-4" style={{ background: '#0d0d0d', borderTop: '1px solid rgba(224,178,58,0.08)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.4)' }}>
            <span style={{ color: '#E0B23A' }} className="text-xs font-black uppercase tracking-[0.2em]">
              🔐 MAX. 20 FOUNDER-SLOTS WELTWEIT
            </span>
          </div>
          <h2 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1 }}>
            <span className="text-gold-gradient block">WARUM JETZT?</span>
          </h2>
          <div className="text-gray-300 text-sm leading-relaxed space-y-3 mb-8 max-w-lg mx-auto text-left">
            <p>
              <strong style={{ color: '#fff' }}>Wer jetzt einsteigt, ist dabei bevor die Brand groß ist.</strong> Die Konditionen, der Rang, der Einfluss auf kommende Sorten — das gibt es nur einmal, am Anfang.
            </p>
            <p>
              Wenn Straight Autos in zwei Jahren 10.000 Grower hat, gibt es keine Founder-Slots mehr. Es gibt dann reguläre Mitglieder. Der Unterschied ist real und dauerhaft.
            </p>
            <p style={{ color: '#888' }}>
              Founder-Membership ist eine Community-Mitgliedschaft mit dauerhaften Vorteilen — kein reguliertes Finanzprodukt, kein Renditeversprechen. Wer dabei ist, weil er Nandos Genetik und Vision vertraut, ist richtig.
            </p>
          </div>
          <div className="p-8 rounded-2xl mb-8" style={{ background: '#111', border: '2px solid rgba(224,178,58,0.35)', boxShadow: '0 0 40px rgba(224,178,58,0.08)' }}>
            <div className="text-4xl mb-3">🎖️</div>
            <h3 className="font-black italic uppercase text-xl mb-2" style={{ color: '#E0B23A' }}>Founder-Slot sichern</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Tritt dem Discord bei und melde dich im <strong style={{ color: '#fff' }}>#founder-membership</strong> Channel. Nando schaltet Founder-Slots manuell frei — persönlich, kein Automat.
            </p>
            <a href={DISCORD} target="_blank" rel="noopener noreferrer"
              className="btn-gold px-12 py-4 rounded-xl font-black uppercase text-sm inline-block w-full sm:w-auto">
              Discord beitreten & Slot anfragen →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-gray-600">
            <div className="flex items-center gap-2 justify-center">
              <span style={{ color: '#E0B23A' }}>✓</span> Kein Renditeversprechen
            </div>
            <div className="flex items-center gap-2 justify-center">
              <span style={{ color: '#E0B23A' }}>✓</span> Kein Kleingedrucktes
            </div>
            <div className="flex items-center gap-2 justify-center">
              <span style={{ color: '#E0B23A' }}>✓</span> Jederzeit kündbar
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-16" style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#E0B23A' }}>Founder vs. Member vs. Kunde</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-3 px-4 text-gray-600 font-black uppercase text-xs tracking-wider">Vorteil</th>
                  <th className="py-3 px-4 text-center text-gray-600 font-black uppercase text-xs tracking-wider">Kunde</th>
                  <th className="py-3 px-4 text-center text-gray-600 font-black uppercase text-xs tracking-wider">Member</th>
                  <th className="py-3 px-4 text-center font-black uppercase text-xs tracking-wider" style={{ color: '#E0B23A' }}>Founder ★</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Shop-Zugang & Shop-Preise', '✓', '✓ +10%', '✓ Founder-Konditionen'],
                  ['Early Access (Stunden vorher)', '—', '24h', '48h + Preview'],
                  ['Bonus Seeds pro Bestellung', '—', '2x', '2x + Founder-Pack'],
                  ['Discord-Rang', '—', 'Member', '★ Founder'],
                  ['Voting bei neuen Sorten', '—', '—', '✓ Stimmrecht'],
                  ['Consulting-Priorität', '—', '—', '✓ Vorrang'],
                  ['Konditionen gültig', 'aktuell', 'solange Abo aktiv', '★ Lebenslang'],
                  ['Zugang zu Founder-Channel', '—', '—', '✓ Exklusiv'],
                ].map(([feature, customer, member, founder]) => (
                  <tr key={feature} style={{ borderBottom: '1px solid #111' }}>
                    <td className="py-3 px-4 text-gray-400 text-xs">{feature}</td>
                    <td className="py-3 px-4 text-center text-gray-600 text-xs">{customer}</td>
                    <td className="py-3 px-4 text-center text-gray-500 text-xs">{member}</td>
                    <td className="py-3 px-4 text-center text-xs font-black" style={{ color: '#E0B23A' }}>{founder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 px-4 text-center" style={{ background: 'radial-gradient(ellipse at 50% 100%, #1a1000 0%, #0a0a0a 70%)' }}>
        <div className="max-w-xl mx-auto">
          <p className="text-xs font-black uppercase tracking-[0.2em] mb-4" style={{ color: '#E0B23A' }}>
            Limitiert auf 20 Founder weltweit
          </p>
          <h2 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1 }}>
            <span className="text-chrome block">BEREIT?</span>
          </h2>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed">
            Meld dich im Discord. Sag kurz wer du bist und warum du Founder werden willst. Nando prüft jeden Slot persönlich.
          </p>
          <a href={DISCORD} target="_blank" rel="noopener noreferrer"
            className="btn-gold px-12 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Founder-Slot sichern →
          </a>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center text-xs text-gray-600">
            <Link href="/membership" className="hover:text-yellow-400 transition-colors">
              → Reguläre Membership
            </Link>
            <Link href="/grow-consulting" className="hover:text-yellow-400 transition-colors">
              → Grow Consulting
            </Link>
            <Link href="/staas" className="hover:text-yellow-400 transition-colors">
              → Strain as a Service
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
