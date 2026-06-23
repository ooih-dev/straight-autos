import Link from 'next/link'

const schemaJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'StraightConnection – Freunde werben, Prämien kassieren',
  description:
    'Das Straight Autos Empfehlungsprogramm: Teile deinen persönlichen StraightConnection-Code, dein Freund bestellt, du erhältst eine Prämie. Premium Autoflower Genetics empfehlen & belohnt werden.',
  url: 'https://straight-autos.vercel.app/straightconnection',
  provider: {
    '@type': 'Organization',
    name: 'Straight Autos by Gypsynando',
    url: 'https://straight-autos.vercel.app',
  },
  mainEntity: {
    '@type': 'Service',
    name: 'StraightConnection Empfehlungsprogramm',
    description:
      'Empfehle Straight Autos an Freunde und erhalte einen Gratis Mystery Seed + 10 % Rabatt auf deine nächste Bestellung. Dein Freund bekommt 5 % Willkommensrabatt auf die erste Bestellung.',
    provider: {
      '@type': 'Organization',
      name: 'Straight Autos by Gypsynando',
    },
    offers: [
      {
        '@type': 'Offer',
        name: 'Referrer-Prämie',
        description: '+1 Gratis Mystery Seed + 10 % Rabatt auf die nächste Bestellung',
        price: '0',
        priceCurrency: 'EUR',
      },
      {
        '@type': 'Offer',
        name: 'Freund-Willkommensbonus',
        description: '5 % Willkommensrabatt auf die erste Bestellung',
        price: '0',
        priceCurrency: 'EUR',
      },
    ],
  },
}

const steps = [
  {
    num: '01',
    icon: '🔗',
    title: 'Code anfordern',
    desc: 'Schreib Nando direkt auf Telegram. Du erhältst deinen persönlichen StraightConnection-Code. Einmalig, kostenlos, für immer gültig.',
    highlight: false,
  },
  {
    num: '02',
    icon: '📣',
    title: 'Code teilen',
    desc: 'Empfehle Straight Autos an Freunde, Grow-Buddies oder deine Community. Gib deinen Code per DM, Story, Chat, egal wie.',
    highlight: false,
  },
  {
    num: '03',
    icon: '🛒',
    title: 'Freund bestellt',
    desc: 'Dein Freund gibt deinen StraightConnection-Code beim Checkout oder im Telegram-Chat an und schließt seine erste Bestellung ab.',
    highlight: false,
  },
  {
    num: '04',
    icon: '🎁',
    title: 'Ihr kassiert beide',
    desc: 'Du bekommst deinen Bonus automatisch auf die nächste Bestellung gutgeschrieben. Dein Freund startet mit einem Willkommensrabatt.',
    highlight: true,
  },
]

const rewards = [
  {
    who: 'Du, der Werber',
    label: 'Deine Prämie',
    icon: '👑',
    perks: [
      { icon: '🌱', text: '+1 Gratis Mystery Seed zur nächsten Bestellung' },
      { icon: '🔥', text: '10 % Rabatt auf deine nächste Order' },
      { icon: '♾️', text: 'Unbegrenzt wiederholbar, pro geworbener Bestellung' },
    ],
    cta: false,
    gold: true,
  },
  {
    who: 'Dein Freund, der Neue',
    label: 'Willkommensbonus',
    icon: '🤝',
    perks: [
      { icon: '💸', text: '5 % Willkommensrabatt auf die erste Bestellung' },
      { icon: '🎁', text: 'Gratis Seeds ab 35€ Bestellwert erreichbar' },
      { icon: '💬', text: 'Direkter Einstieg in die StraightConnection-Community' },
    ],
    cta: false,
    gold: false,
  },
]

const faqItems = [
  {
    q: 'Wie bekomme ich meinen persönlichen StraightConnection-Code?',
    a: 'Einfach Nando auf Telegram (@straightnando) anschreiben und deinen Code anfordern. Du bekommst einen einzigartigen Code, kostenlos, dauerhaft gültig und sofort einsetzbar.',
  },
  {
    q: 'Gibt es eine Obergrenze für Empfehlungen?',
    a: 'Nein. Du kannst unbegrenzt Freunde werben. Jede erfolgreiche Empfehlung (abgeschlossene Bestellung mit deinem Code) bringt dir deinen Bonus, ohne Limit.',
  },
  {
    q: 'Wann erhalte ich meinen Bonus?',
    a: 'Sobald die Bestellung deines Freundes bestätigt ist, wird dein Bonus (Mystery Seed + 10 % Rabatt) manuell von Nando für deine nächste Order freigeschalten. Du bekommst eine Bestätigung via Telegram.',
  },
  {
    q: 'Kann ich meinen Code auch öffentlich teilen (z. B. Instagram)?',
    a: 'Ja, natürlich. Du kannst deinen Code in Stories, Posts oder Chats teilen. Je mehr sehen ihn, desto mehr kannst du verdienen.',
  },
  {
    q: 'Funktioniert der Bonus auch auf Limited Drops?',
    a: 'Der 10 % Rabatt gilt auf alle verfügbaren Bestellungen inklusive Core Range. Bei extrem limitierten Drops (unter 5 Packs) behält sich Straight Autos vor, Rabatte auszuschließen. Das wird aber im Einzelfall direkt kommuniziert.',
  },
]

export const metadata = {
  title: { absolute: 'StraightConnection – Freunde werben & Prämien kassieren | Straight Autos' },
  description:
    'Das Straight Autos Empfehlungsprogramm: Teile deinen StraightConnection-Code, dein Freund bestellt. Du bekommst +1 Mystery Seed + 10 % Rabatt, dein Freund startet mit 5 % Willkommensbonus.',
  keywords: 'straight autos empfehlen, freunde werben, straightconnection, referral programm, cannabis seeds empfehlen, autoflower empfehlung',
  alternates: { canonical: 'https://straight-autos.vercel.app/straightconnection' },
  openGraph: {
    title: 'StraightConnection – Empfehle Straight Autos & werde belohnt',
    description:
      'Dein persönlicher StraightConnection-Code: Freund wirbt → du kassierst Mystery Seed + 10 % Rabatt. Premium Autoflower Genetics empfehlen & doppelt profitieren.',
    url: 'https://straight-autos.vercel.app/straightconnection',
    type: 'website',
    locale: 'de_DE',
    images: [
      {
        url: 'https://straight-autos.vercel.app/real-logo-v2.jpg',
        width: 850,
        height: 1000,
        alt: 'StraightConnection – Straight Autos Empfehlungsprogramm',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StraightConnection – Freunde werben, Prämien kassieren',
    description: 'Mystery Seed + 10 % Rabatt für jede Empfehlung. Jetzt StraightConnection-Code anfordern.',
    images: ['https://straight-autos.vercel.app/real-logo-v2.jpg'],
  },
}

export default function StraightConnectionPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* ── HERO ── */}
      <section
        className="py-28 px-4 text-center relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #1a1000 0%, #0f0900 50%, #0a0a0a 100%)',
        }}
      >
        {/* Decorative glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 40% at 50% 20%, rgba(224,178,58,0.08) 0%, transparent 70%)',
          }}
        />
        <div className="max-w-3xl mx-auto relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-xs font-black uppercase tracking-widest"
            style={{
              background: 'rgba(224,178,58,0.12)',
              border: '1px solid rgba(224,178,58,0.4)',
              color: '#E0B23A',
            }}
          >
            ◆ Empfehlungsprogramm ◆
          </div>

          <h1
            className="font-black italic uppercase text-white mb-3"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', lineHeight: 1.0, letterSpacing: '-0.01em' }}
          >
            Straight
            <span style={{ color: '#E0B23A' }}>Connection</span>
          </h1>
          <p
            className="font-black uppercase tracking-widest mb-6 text-sm"
            style={{ color: 'rgba(224,178,58,0.6)' }}
          >
            Empfehle. Ernte. Wiederhole.
          </p>
          <p className="text-gray-300 text-lg mb-10 leading-relaxed max-w-xl mx-auto">
            Teile dein Wissen, empfehle Premium Genetics und werde dafür belohnt. Mit deinem persönlichen
            StraightConnection-Code profitierst du und dein Freund gleichzeitig.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://t.me/straightnando"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-4 rounded-lg font-black uppercase text-sm inline-flex items-center gap-2"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
              Code jetzt anfordern → @straightnando
            </a>
            <Link href="/shop" className="btn-outline-gold px-8 py-4 rounded-lg font-black uppercase text-sm">
              Shop ansehen
            </Link>
          </div>
          <p className="text-xs text-gray-600 mt-4">Kostenlos · Kein Abo · Sofort aktiv</p>
        </div>
      </section>

      {/* ── REWARD OVERVIEW CARDS ── */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-title text-white mb-2">
              Was bekommt <span style={{ color: '#E0B23A' }}>ihr</span>?
            </h2>
            <p className="text-gray-400 text-sm mt-2">Zwei Gewinner pro Empfehlung. So läuft&apos;s.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rewards.map(r => (
              <div
                key={r.who}
                className="rounded-2xl p-7 flex flex-col"
                style={{
                  background: r.gold
                    ? 'linear-gradient(145deg, #1a1200 0%, #111 100%)'
                    : '#111',
                  border: r.gold ? '2px solid #E0B23A' : '1px solid #2a2a2a',
                  boxShadow: r.gold ? '0 0 40px rgba(224,178,58,0.12)' : 'none',
                }}
              >
                {r.gold && (
                  <div
                    className="self-start px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-4 text-black"
                    style={{ background: '#E0B23A' }}
                  >
                    ★ Deine Prämie
                  </div>
                )}
                <div className="text-4xl mb-3">{r.icon}</div>
                <h3 className="font-black uppercase text-white text-lg mb-1">{r.who}</h3>
                <p
                  className="text-xs font-black uppercase tracking-widest mb-5"
                  style={{ color: r.gold ? '#E0B23A' : '#888' }}
                >
                  {r.label}
                </p>
                <ul className="space-y-3 flex-1">
                  {r.perks.map(p => (
                    <li key={p.text} className="flex items-start gap-3">
                      <span className="text-xl leading-none">{p.icon}</span>
                      <span className="text-sm text-gray-300 leading-relaxed">{p.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Quick summary bar */}
          <div
            className="mt-6 rounded-xl px-6 py-4 flex flex-wrap gap-6 justify-center text-center"
            style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.2)' }}
          >
            {[
              { label: 'Deine Prämie pro Empfehlung', value: '🌱 Mystery Seed + 10 % Rabatt' },
              { label: 'Bonus für deinen Freund', value: '💸 5 % Willkommensrabatt' },
              { label: 'Versand-Schwelle (wie immer)', value: '🚚 Gratis ab 120 €' },
            ].map(item => (
              <div key={item.label} className="flex-1 min-w-[160px]">
                <div className="font-black text-xs uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>
                  {item.value}
                </div>
                <div className="text-xs text-gray-500">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS — 4 STEPS ── */}
      <section className="py-20 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
              So funktioniert's
            </div>
            <h2 className="section-title text-white mb-2">
              4 Schritte, <span style={{ color: '#E0B23A' }}>fertig</span>
            </h2>
            <p className="text-gray-400 text-sm mt-2">Kein Formular. Kein Aufwand. Nur deinen Code teilen.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="rounded-2xl p-6 flex flex-col items-center text-center relative"
                style={{
                  background: step.highlight ? 'linear-gradient(145deg, #1a1200, #111)' : '#111',
                  border: step.highlight ? '2px solid #E0B23A' : '1px solid #222',
                  boxShadow: step.highlight ? '0 0 30px rgba(224,178,58,0.15)' : 'none',
                }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-black text-xl mb-4"
                  style={{
                    background: step.highlight ? '#E0B23A' : 'rgba(224,178,58,0.1)',
                    border: `2px solid ${step.highlight ? '#E0B23A' : 'rgba(224,178,58,0.3)'}`,
                    color: step.highlight ? '#000' : '#E0B23A',
                  }}
                >
                  {step.icon}
                </div>
                <div
                  className="text-xs font-black uppercase tracking-widest mb-2"
                  style={{ color: step.highlight ? '#E0B23A' : '#555' }}
                >
                  Schritt {step.num}
                </div>
                <h3 className="font-black uppercase text-white text-sm mb-3">{step.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>

                {/* connector arrow — hidden on last */}
                {i < steps.length - 1 && (
                  <div
                    className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 items-center justify-center text-xs z-10"
                    style={{ color: '#E0B23A' }}
                  >
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CODE MECHANIC INFO ── */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left: explanation */}
            <div>
              <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>
                Dein persönlicher Code
              </div>
              <h2 className="font-black uppercase text-white text-3xl mb-4 leading-tight">
                Wie läuft's ab<br />
                <span style={{ color: '#E0B23A' }}>in der Praxis?</span>
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Straight Autos hat noch kein automatisiertes Checkout-System, und das ist Absicht. Hier läuft alles
                persönlich über Telegram, direkt mit Nando. Das bedeutet maximale Flexibilität, direkte Kommunikation,
                kein Algorithmus zwischen euch.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Dein StraightConnection-Code ist ein einzigartiges Kürzel (z. B.{' '}
                <span
                  className="font-black px-2 py-0.5 rounded"
                  style={{ background: 'rgba(224,178,58,0.15)', color: '#E0B23A', fontFamily: 'monospace' }}
                >
                  SC-MARCO47
                </span>
                ), das Nando dir einmalig zuweist. Dein Freund nennt diesen Code einfach beim Bestellen. Fertig.
              </p>
              <div className="space-y-3">
                {[
                  'Code per Telegram anfordern → @straightnando',
                  'Code per DM, Story oder Chat teilen',
                  'Freund nennt Code bei Bestellung im Chat',
                  'Prämie wird manuell freigeschaltet & bestätigt',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 font-black text-xs mt-0.5"
                      style={{ background: '#E0B23A', color: '#000' }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-sm text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: code mockup card */}
            <div className="flex justify-center md:justify-end">
              <div
                className="rounded-2xl p-8 max-w-xs w-full text-center"
                style={{
                  background: 'linear-gradient(145deg, #1a1200, #0f0900)',
                  border: '2px solid #E0B23A',
                  boxShadow: '0 0 60px rgba(224,178,58,0.15)',
                }}
              >
                <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#E0B23A' }}>
                  Dein persönlicher Code
                </div>
                <div
                  className="text-3xl font-black tracking-widest my-4 px-4 py-3 rounded-xl"
                  style={{
                    background: 'rgba(0,0,0,0.5)',
                    border: '1px solid rgba(224,178,58,0.4)',
                    color: '#E0B23A',
                    fontFamily: 'monospace',
                    letterSpacing: '0.2em',
                  }}
                >
                  SC-DEINNAME
                </div>
                <p className="text-xs text-gray-500 mt-3 mb-5 leading-relaxed">
                  Einmalig ausgestellt · Dauerhaft gültig · Personalisiert
                </p>
                <a
                  href="https://t.me/straightnando"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full py-3 rounded-lg font-black uppercase text-xs inline-block"
                >
                  Code anfordern → Telegram
                </a>
                <p className="text-xs text-gray-600 mt-3">Kostenlos · Sofort verfügbar</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY STRAIGHTCONNECTION ── */}
      <section className="py-20 px-4" style={{ background: '#0d0d0d' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title text-white mb-2">
              Warum <span style={{ color: '#E0B23A' }}>StraightConnection</span>?
            </h2>
            <p className="text-gray-400 text-sm mt-2">Drei gute Gründe, jetzt deinen Code anzufordern.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                icon: '🌱',
                title: 'Echter Mehrwert',
                desc: 'Kein sinnloser Gutscheincode-Spam. Mystery Seed + Rabatt, reale Prämien auf echte Bestellungen, kein Marketing-Bullshit.',
              },
              {
                icon: '💬',
                title: 'Community First',
                desc: 'StraightConnection ist Teil der Straight Autos Grow-Community. Wer empfiehlt, baut die Szene mit auf, und wird dafür belohnt.',
              },
              {
                icon: '♾️',
                title: 'Kein Limit',
                desc: 'Jede Empfehlung zählt. Ob eine oder zwanzig, du verdienst bei jeder erfolgreichen Bestellung, die über deinen Code läuft.',
              },
            ].map(item => (
              <div
                key={item.title}
                className="rounded-2xl p-6 text-center"
                style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-black uppercase text-white text-sm mb-3">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#E0B23A' }}>
              Häufige Fragen
            </div>
            <h2 className="section-title text-white">
              FAQ <span style={{ color: '#E0B23A' }}>StraightConnection</span>
            </h2>
          </div>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <details
                key={i}
                className="rounded-xl overflow-hidden"
                style={{ background: '#111', border: '1px solid rgba(224,178,58,0.18)' }}
              >
                <summary className="px-5 py-4 font-black text-sm text-white cursor-pointer list-none flex items-center justify-between gap-3 hover:text-yellow-400 transition-colors">
                  <span>{item.q}</span>
                  <span className="flex-shrink-0 text-xs" style={{ color: '#E0B23A' }}>
                    ▾
                  </span>
                </summary>
                <div
                  className="px-5 pb-4 text-sm text-gray-400 leading-relaxed"
                  style={{ borderTop: '1px solid #1e1e1e' }}
                >
                  <div className="pt-3">{item.a}</div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section
        className="py-24 px-4 text-center"
        style={{
          background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1000 50%, #0a0a0a 100%)',
        }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-5xl mb-6">🔗</div>
          <h2 className="font-black italic uppercase text-white mb-3" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Los geht&apos;s.
          </h2>
          <p
            className="font-black uppercase text-xl mb-6"
            style={{ color: '#E0B23A', letterSpacing: '0.05em' }}
          >
            Hol dir deinen StraightConnection-Code
          </p>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Schreib Nando jetzt auf Telegram an und starte dein persönliches Empfehlungsprogramm. Kostenlos,
            unkompliziert, sofort. Jede Empfehlung bringt dir einen Gratis Mystery Seed + 10&nbsp;% Rabatt.
          </p>
          <a
            href="https://t.me/straightnando"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-10 py-4 rounded-lg font-black uppercase text-base inline-flex items-center gap-3"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
            @straightnando · Code anfordern
          </a>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link href="/shop" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">
              → Shop ansehen
            </Link>
            <Link href="/membership" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">
              → Members-Bereich
            </Link>
            <Link href="/academy" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">
              → Academy
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
