import Link from 'next/link'
import Image from 'next/image'
import Logo from '@/components/Logo'

const BASE = 'https://straight-autos.vercel.app'

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Über Straight Autos', item: `${BASE}/about` },
  ],
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Gypsynando',
  alternateName: 'Nando',
  description: 'Gründer von Straight Autos. Erster Kontakt mit Cannabis im Jahr 2000, Leidenschaft für die Pflanze seit 2002. Über 26 Jahre Erfahrung mit Cannabis-Genetik und Autoflower-Anbau. Grow-Berater, Züchter und Gemeinschaftsgründer aus Worms, Deutschland.',
  url: `${BASE}/about`,
  sameAs: ['https://www.instagram.com/straightautos_gypsynando', 'https://t.me/straightnando'],
  worksFor: {
    '@type': 'Organization',
    name: 'Straight Autos',
    url: BASE,
  },
  jobTitle: 'Gründer & Züchter',
  homeLocation: { '@type': 'Place', name: 'Worms, Deutschland' },
}

export const metadata = {
  title: { absolute: 'Über Straight Autos – Gypsynando | Erster Kontakt 2000 | EST. 2024' },
  description: 'Straight Autos wurde 2024 von Gypsynando (Worms) gegründet. Nandos erste Begegnung mit Cannabis war im Jahr 2000, die tiefe Leidenschaft folgte 2002. Über 26 Jahre Erfahrung mit Autoflower-Genetik, Grow-Begleitung und Community.',
  keywords: 'gypsynando, straight autos über uns, autoflower erfahrung, autoflower beratung, cannabis genetik worms, ruderalis genetik autoflower, grow academy, autoflower züchter deutschland, autoflower historia 2000 2002, nando straight autos gründer',
  alternates: { canonical: 'https://straight-autos.vercel.app/about' },
  openGraph: {
    title: 'Über Straight Autos – Gypsynando | Erster Kontakt 2000',
    description: 'Erster Kontakt mit Cannabis im Jahr 2000, die echte Leidenschaft folgte 2002. Über 26 Jahre Erfahrung, eine enge Grower-Community und das klare Ziel: nur echte Genetik. Das ist Straight Autos, gegründet 2024 in Worms.',
    url: 'https://straight-autos.vercel.app/about',
    type: 'website',
    locale: 'de_DE',
    images: [{ url: 'https://straight-autos.vercel.app/og-image.jpg', width: 1200, height: 630, alt: 'Straight Autos – Gypsynando Brand Logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Über Straight Autos – Gypsynando | Erster Kontakt 2000',
    description: 'Erster Kontakt 2000, Leidenschaft seit 2002. Premium Autoflower Samen, Masterclass und persönliche Beratung. Straight Autos, gegründet 2024 in Worms.',
    images: ['https://straight-autos.vercel.app/og-image.jpg'],
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      {/* Hero */}
      <section
        className="py-24 px-4"
        style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0a0a0a 100%)' }}
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: '#E0B23A' }}>
              ★ EST. 2024 · WORMS, DEUTSCHLAND ★
            </div>
            <h1 className="font-black italic uppercase text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.05 }}>
              Die Geschichte<br />
              <span className="text-gold-gradient">hinter den Seeds</span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Mein erster Kontakt mit Cannabis war im Jahr 2000. Was damals begann, ist nie aufgehört.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Straight Autos wurde 2024 gegründet, aber das Fundament dafür wurde über zwei Jahrzehnte gelegt, in hunderten Gesprächen, unzähligen Grows und einer Gemeinschaft, die diese Leidenschaft mit echter Ernsthaftigkeit verfolgt.
            </p>
          </div>
          <div className="flex flex-col items-center gap-6">
            <Logo size={140} />
            <div
              className="relative w-full max-w-xs rounded-2xl overflow-hidden"
              style={{ border: '2px solid #E0B23A', boxShadow: '0 0 40px rgba(224,178,58,0.2)' }}
            >
              <Image
                src="/nando.jpg"
                alt="Gypsynando – Gründer von Straight Autos, Worms"
                width={862}
                height={1280}
                className="w-full h-auto block"
                priority
              />
              <div
                className="absolute bottom-0 left-0 right-0 px-4 py-4"
                style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.5) 60%, transparent 100%)' }}
              >
                <p className="font-black uppercase text-sm" style={{ color: '#E0B23A' }}>Gypsynando</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Gründer · Worms, Deutschland</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="divider-gold mb-10" />

          <div className="space-y-10">

            {/* The 24-year journey */}
            <div>
              <h2 className="font-black italic uppercase text-white text-2xl mb-5">
                Im Jahr <span className="text-gold-gradient">2000</span> fing es an
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Im Jahr 2000 hatte ich meinen ersten Kontakt mit Cannabis. Nicht als dramatisches Erlebnis, aber als Moment, der etwas in Gang gesetzt hat. Die echte Leidenschaft, die tiefe Faszination für Genetik und Anbau, kam etwa zwei Jahre später, um 2002. Und seitdem ist sie nie aufgehört.
                </p>
                <p>
                  Seitdem bin ich nahezu täglich mit Menschen zusammen, die dieses Handwerk mit echter Leidenschaft betreiben. Keine Gelegenheits-Grower, sondern Leute, die sich wirklich auskennen. Wir haben geteilt, debattiert, gebaut, gezogen, ausgewertet und weitergemacht. Über Jahre. Über Jahrzehnte.
                </p>
                <p>
                  Aus dieser Gemeinschaft und dieser Erfahrung heraus ist <strong className="text-white">Straight Autos</strong> entstanden. Nicht als Idee am Reißbrett, sondern als logisches Ergebnis dessen, was ich in all dieser Zeit gelernt und erlebt habe. Die Marke, die Menschen, das Wissen, die Sorten, alles hat eine Geschichte, die weit vor 2024 beginnt.
                </p>
              </div>
            </div>

            {/* Why Autoflower */}
            <div>
              <h2 className="font-black italic uppercase text-white text-2xl mb-5">
                Warum <span className="text-gold-gradient">Autoflower</span>
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Die Antwort auf diese Frage hat viel mit meinem Leben damals zu tun. Ich war viel auf Montage, oft wochenlang nicht zu Hause. Normale feminisierte Pflanzen verzeihen das nicht. Autoflower schon.
                </p>
                <p>
                  Ein Kumpel hat mich damals auf die Ruderalis-Genetik aufmerksam gemacht. Wir haben zusammen die ersten Lowrider angebaut, draußen, fast ohne Aufwand. Diese Pflanzen haben manchmal vier, fünf Tage ohne Nachgießen überlebt. Etwas, das ich von keiner photoperiodischen Feminisierten kannte.
                </p>
                <p>
                  Was mich wirklich fasziniert hat: Sie machen alles von alleine. Kein manuelles Umstellen des Lichtzyklus, kein Schaltkalender, nichts. Sie gehen einfach in die Blüte, weil es in ihrer Genetik verankert ist. Das ist keine Bequemlichkeit, das ist Konsequenz.
                </p>
                <div
                  className="rounded-xl px-6 py-5"
                  style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.2)' }}
                >
                  <p className="text-white font-medium leading-relaxed">
                    In einem einzigen Sommer habe ich drei Runs durchgezogen. Das war der Moment, der mir endgültig klargemacht hat: Diese Genetik ist etwas Besonderes.
                  </p>
                </div>
                <p>
                  Seitdem hat sich meine Überzeugung nicht verändert. Ruderalis, die Autoflower-Genetik, ist die stabilste Grundlage, die es gibt. Genau das ist das Fundament von{' '}
                  <strong className="text-white">Straight Autos</strong>.
                </p>
              </div>
            </div>

            {/* Quote callout */}
            <blockquote
              className="rounded-xl p-6 relative"
              style={{ background: 'rgba(224,178,58,0.07)', border: '1px solid rgba(224,178,58,0.25)', borderLeft: '3px solid #E0B23A' }}
            >
              <p className="text-white text-lg leading-relaxed font-medium italic">
                "Ich habe Straight Autos nicht gegründet, um Seeds zu verkaufen. Ich habe es gegründet, weil ich jemandem wie mir früher gewünscht hätte, so eine Anlaufstelle zu haben."
              </p>
              <footer className="mt-4 text-sm font-black uppercase tracking-widest" style={{ color: '#E0B23A' }}>
                — Gypsynando, Gründer
              </footer>
            </blockquote>

            <div className="divider-gold" />

            {/* What we stand for */}
            <div>
              <h2 className="font-black italic uppercase text-white text-2xl mb-2">
                Wofür wir <span className="text-gold-gradient">stehen</span>
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Vier Dinge bestimmen alles, was wir bei Straight Autos tun.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: '🏆',
                    title: 'Qualität',
                    desc: 'Jede Sorte im Sortiment hat einen Grund, hier zu sein. Nichts Generisches, keine Massenware. Wir listen nur, wovon wir selbst überzeugt sind.',
                  },
                  {
                    icon: '🧬',
                    title: 'Genetik',
                    desc: 'Autoflower ist unser Kernbereich. Wir kennen die Linien, kennen die Eltern und wissen, was eine Genetik wirklich ausmacht. Das Sortiment ist das Ergebnis jahrelanger Selektion.',
                  },
                  {
                    icon: '📚',
                    title: 'Wissen & Masterclass',
                    desc: 'Gutes Saatgut allein reicht nicht. Deshalb gibt es bei uns strukturiertes Grow-Wissen, eine Masterclass und 1:1-Coaching. Wir wollen, dass dein Grow erfolgreich ist.',
                  },
                  {
                    icon: '🤝',
                    title: 'Echter Support',
                    desc: 'Kein Ticket-System, kein Bot. Du erreichst Nando direkt über Telegram. Fragen, Probleme, Feedback. Immer persönlich, immer ehrlich.',
                  },
                ].map(v => (
                  <div
                    key={v.title}
                    className="rounded-xl p-5"
                    style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}
                  >
                    <div className="text-2xl mb-3">{v.icon}</div>
                    <h3 className="font-black uppercase text-white text-sm tracking-widest mb-2" style={{ color: '#E0B23A' }}>
                      {v.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="divider-gold" />

            {/* Closing */}
            <div>
              <h2 className="font-black italic uppercase text-white text-2xl mb-5">
                Mehr als ein <span className="text-gold-gradient">Shop</span>
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Straight Autos ist nicht der zehnte Seed-Shop im Internet. Es ist eine kleine, ehrliche Marke aus Worms, die auf echtem Fundament steht. Wir kennen das Handwerk, wir kennen die Grower und wir kennen die Sorten.
                </p>
                <p>
                  Wenn du eine Sorte bei uns kaufst, weißt du, dass dahinter jemand steckt, der sich wirklich damit beschäftigt hat. Und wenn du Fragen hast, erreichst du genau diesen Menschen direkt.
                </p>
                <p className="font-medium" style={{ color: '#C8A83A' }}>
                  Das war der Anspruch von Anfang an. Das bleibt er.
                </p>
              </div>
            </div>
          </div>

          <div className="divider-gold mt-12 mb-8" />

          {/* CTA */}
          <div className="text-center">
            <p className="text-gray-400 mb-6 text-sm uppercase tracking-widest">
              ★ Teil der Straight Autos Community werden ★
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/shop" className="btn-gold px-8 py-3.5 rounded-lg font-black uppercase text-sm">
                Strains entdecken
              </Link>
              <Link href="/staas" className="btn-outline-gold px-8 py-3.5 rounded-lg font-black uppercase text-sm">
                Strain as a Service
              </Link>
              <Link href="/contact" className="px-8 py-3.5 rounded-lg font-black uppercase text-sm inline-block" style={{ background: '#111', color: '#888', border: '1px solid #333' }}>
                Kontakt
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
