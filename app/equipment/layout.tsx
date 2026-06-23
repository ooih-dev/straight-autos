import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Autoflower Komplett Set kaufen – Grow Set Anfänger & Profi | Straight Autos' },
  description: 'Professionelle Autoflower Komplett Sets: Starter 249€, Grower 449€, Pro 749€, Master ab 1.000€. Maßgeschneidertes Grow Setup von erfahrenen Growern. Indoor Grow Set sofort startklar. Gratis Versand ab 120€.',
  keywords: 'autoflower komplett set, komplett grow set, indoor grow set kaufen, grow set anfänger, grow set profi, professionelles grow setup, maßgeschneidertes grow system, grow zubehör, led grow lampe kaufen, grow zelt kaufen, abluft set growbox, cannabis anbau ausrüstung, bioboden cannabis, dünger cannabis grow, straight autos equipment',
  alternates: {
    canonical: `${BASE}/equipment`,
    languages: {
      'de': `${BASE}/equipment`,
      'en': `${BASE}/en/equipment`,
      'es': `${BASE}/es/equipment`,
      'fr': `${BASE}/fr/equipment`,
      'ru': `${BASE}/ru/equipment`,
      'x-default': `${BASE}/equipment`,
    },
  },
  openGraph: {
    title: 'Grow Equipment – Komplett-Sets & Einzelkomponenten | Straight Autos',
    description: 'LED-Lampen, Grow-Zelte, Abluft-Sets, Erde, Dünger. Alles aufeinander abgestimmt. Gratis Versand ab 120€.',
    url: `${BASE}/equipment`,
    type: 'website',
    locale: 'de_DE',
    images: [{ url: `${BASE}/og-image.jpg`, width: 1200, height: 630, alt: 'Straight Autos – Autoflower Grow Equipment & Komplett-Sets' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grow Equipment kaufen | Straight Autos',
    description: 'LED, Zelte, Abluft, Erde, Dünger – alles für deinen Grow. Komplett-Sets ab 249€.',
    images: [`${BASE}/og-image.jpg`],
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Grow Equipment', item: `${BASE}/equipment` },
  ],
}

const products = [
  // Bundles
  { slug: 'bundle-starter', name: 'Starter Bundle – Grow-Komplett-Set', preis: 249 },
  { slug: 'bundle-grower', name: 'Grower Bundle – Grow-Komplett-Set', preis: 449 },
  { slug: 'bundle-pro', name: 'Pro Bundle – Grow-Komplett-Set', preis: 749 },
  // LED
  { slug: 'led-100w', name: 'LED Grow-Lampe 100W Vollspektrum', preis: 89 },
  { slug: 'led-300w', name: 'LED Grow-Lampe 300W Vollspektrum', preis: 189 },
  { slug: 'led-600w', name: 'LED Grow-Lampe 600W Vollspektrum', preis: 349 },
  { slug: 'led-1000w', name: 'LED Grow-Lampe 1000W Vollspektrum', preis: 549 },
  // Zelte
  { slug: 'zelt-60x60', name: 'Grow-Zelt 60×60×140cm', preis: 69 },
  { slug: 'zelt-80x80', name: 'Grow-Zelt 80×80×180cm', preis: 99 },
  { slug: 'zelt-100x100', name: 'Grow-Zelt 100×100×200cm', preis: 139 },
  { slug: 'zelt-120x120', name: 'Grow-Zelt 120×120×200cm', preis: 179 },
  // Klima
  { slug: 'abluft-set-100', name: 'Abluft-Set Ø100 – Lüfter + Kohlefilter + Schlauch', preis: 89 },
  { slug: 'abluft-set-125', name: 'Abluft-Set Ø125 – Lüfter + Kohlefilter + Schlauch', preis: 119 },
  { slug: 'ventilator-clip', name: 'Umluft-Ventilator Clip', preis: 19 },
  // Erde
  { slug: 'erde-lightmix', name: 'Bioboden Light Mix 50L', preis: 14 },
  { slug: 'erde-allmix', name: 'Bioboden All Mix 50L', preis: 18 },
  { slug: 'erde-biosoil', name: 'Bio Soil 50L Premium', preis: 22 },
  { slug: 'erde-coco', name: 'Coco-Substrat 50L', preis: 16 },
  // Dünger
  { slug: 'duenger-basis', name: 'Dünger Basis-Set (Grow + Bloom)', preis: 29 },
  { slug: 'duenger-bio', name: 'Dünger Bio-Set', preis: 39 },
  { slug: 'duenger-pro', name: 'Dünger Pro-Komplett-Set', preis: 59 },
  { slug: 'cal-mag', name: 'Cal-Mag Supplement', preis: 12 },
  { slug: 'booster', name: 'Bloom Booster', preis: 24 },
  // Anzucht
  { slug: 'anzucht-set', name: 'Anzucht-Set (Anzuchtbox + Heizmatte)', preis: 24 },
  { slug: 'jiffys-50', name: 'Jiffys 50er Pack', preis: 6 },
]

function buildEquipmentItemListJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Straight Autos – Grow Equipment',
    url: `${BASE}/equipment`,
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: p.name,
        brand: { '@type': 'Brand', name: 'Straight Autos' },
        sku: p.slug,
        url: `${BASE}/equipment`,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'EUR',
          price: p.preis.toFixed(2),
          availability: 'https://schema.org/InStock',
          seller: { '@type': 'Organization', name: 'Straight Autos' },
        },
      },
    })),
  }
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Welches Autoflower Komplett Set passt für Anfänger?',
      acceptedAnswer: { '@type': 'Answer', text: 'Das Starter Bundle (249€) ist ideal für absolute Einsteiger: kompaktes 60×60-Zelt, 100W LED, alles aufeinander abgestimmt, sofort startklar. Kein Vorwissen nötig.' },
    },
    {
      '@type': 'Question',
      name: 'Was ist der Unterschied zwischen Starter, Grower und Pro Bundle?',
      acceptedAnswer: { '@type': 'Answer', text: 'Starter (249€) für 1-2 Pflanzen und ersten Grow. Grower (449€) für 4-6 Pflanzen, mehr Ertrag und Kontrolle. Pro (749€) für 6-9 Pflanzen mit voller Klimakontrolle und maximaler Qualität. Master (ab 1.000€) für individuell konfigurierte Profi-Setups.' },
    },
    {
      '@type': 'Question',
      name: 'Sind alle Komponenten im Komplett-Set aufeinander abgestimmt?',
      acceptedAnswer: { '@type': 'Answer', text: 'Ja. Jedes Bundle wurde von erfahrenen Growern zusammengestellt. LED-Leistung, Zeltgröße, Abluft und Dünger passen exakt zusammen. Kein Fehlkauf, kein Rätselraten.' },
    },
    {
      '@type': 'Question',
      name: 'Kann ich ein Komplett-Set individuell anpassen?',
      acceptedAnswer: { '@type': 'Answer', text: 'Ja. Das Master Bundle wird grundsätzlich individuell konfiguriert. Für alle anderen Bundles: Schreib uns auf Discord (discord.gg/8nQCZUDqX), wir bauen gemeinsam dein Setup.' },
    },
    {
      '@type': 'Question',
      name: 'Welches Grow Set für professionellen Anbau?',
      acceptedAnswer: { '@type': 'Answer', text: 'Das Pro Bundle (749€) bietet volle Klimakontrolle für 6-9 Pflanzen. Für noch höhere Ansprüche empfehlen wir das Master Bundle (ab 1.000€) mit persönlicher Beratung und individueller Konfiguration.' },
    },
    {
      '@type': 'Question',
      name: 'Gibt es Gratis-Versand beim Equipment-Kauf?',
      acceptedAnswer: { '@type': 'Answer', text: 'Ja, ab 120€ Gesamtbestellwert ist der Versand innerhalb der EU gratis. Alle Komplett-Sets liegen weit über dieser Schwelle.' },
    },
  ],
}

export default function EquipmentLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildEquipmentItemListJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {children}
    </>
  )
}
