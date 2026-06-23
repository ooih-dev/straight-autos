import Link from 'next/link'
import { notFound } from 'next/navigation'
import { reports, getReportBySlug } from '@/lib/reports'

export async function generateStaticParams() {
  return reports.map(r => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const report = getReportBySlug(params.slug)
  if (!report) return { title: 'Bericht nicht gefunden' }
  const url = `https://straight-autos.vercel.app/anbauberichte/${report.slug}`
  return {
    title: `${report.strain} Erfahrungsbericht – ${report.ergebnis.ertrag} Ertrag von ${report.autor} | Straight Autos`,
    description: `${report.autor} aus ${report.ort} berichtet: ${report.excerpt.slice(0, 140)}`,
    keywords: `${report.strain.toLowerCase()} erfahrungsbericht, ${report.strain.toLowerCase()} grow bericht, autoflower anbaubericht, straight autos community`,
    alternates: { canonical: url },
    openGraph: {
      title: `${report.strain} Grow-Bericht von ${report.autor} | Straight Autos`,
      description: report.excerpt,
      url,
      type: 'article',
      locale: 'de_DE',
      images: [{ url: 'https://straight-autos.vercel.app/real-logo-v2.jpg', width: 850, height: 1000, alt: `${report.strain} Anbaubericht` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${report.strain} – ${report.ergebnis.ertrag} · ${report.autor} | Straight Autos`,
      description: report.excerpt,
      images: ['https://straight-autos.vercel.app/real-logo-v2.jpg'],
    },
  }
}

export default function ReportDetailPage({ params }: { params: { slug: string } }) {
  const report = getReportBySlug(params.slug)
  if (!report) notFound()

  const BASE = 'https://straight-autos.vercel.app'
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Anbauberichte', item: `${BASE}/anbauberichte` },
      { '@type': 'ListItem', position: 3, name: `${report.strain} – ${report.autor}`, item: `${BASE}/anbauberichte/${report.slug}` },
    ],
  }
  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: `${report.strain} Erfahrungsbericht – ${report.ergebnis.ertrag} Ertrag in ${report.ergebnis.dauer}`,
    description: report.excerpt,
    url: `${BASE}/anbauberichte/${report.slug}`,
    datePublished: report.dateISO,
    author: {
      '@type': 'Person',
      name: report.autor,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Straight Autos',
      url: BASE,
      logo: { '@type': 'ImageObject', url: `${BASE}/real-logo-v2.jpg` },
    },
    image: `${BASE}/strains/strain_${report.strainSlug}_plant.png`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE}/anbauberichte/${report.slug}` },
    keywords: `${report.strain}, autoflower, grow bericht, ${report.tags.join(', ')}`,
    inLanguage: 'de-DE',
  }

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />

      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto px-4 pt-8 pb-4">
        <div className="flex items-center gap-2 text-xs text-gray-500 flex-wrap">
          <Link href="/" className="hover:text-yellow-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/anbauberichte" className="hover:text-yellow-400 transition-colors">Anbauberichte</Link>
          <span>/</span>
          <span className="text-gray-300">{report.strain}</span>
        </div>
      </div>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-4 pb-20">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {report.tags.map(t => (
            <span key={t} className="px-2 py-0.5 rounded text-xs font-bold text-black" style={{ background: '#E0B23A', fontSize: '10px' }}>
              {t}
            </span>
          ))}
        </div>

        {/* Headline */}
        <h1
          className="font-black italic uppercase text-white mb-3"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.05 }}
        >
          {report.strain}
          <br />
          <span className="text-gold-gradient">Grow-Bericht</span>
        </h1>

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-8 flex-wrap">
          <span className="font-bold" style={{ color: '#E0B23A' }}>{report.autor}</span>
          <span>·</span>
          <span>{report.ort}</span>
          <span>·</span>
          <span>{report.datum}</span>
        </div>

        {/* Setup + Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div className="rounded-xl p-4" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Setup</div>
            <div className="space-y-1.5">
              {[
                { label: 'Zelt', val: report.setup.zelt },
                { label: 'Licht', val: report.setup.licht },
                { label: 'Topf', val: report.setup.topf },
                { label: 'Substrat', val: report.setup.substrat },
                { label: 'Dünger', val: report.setup.duenger },
              ].map(item => (
                <div key={item.label} className="flex gap-2 text-xs">
                  <span className="text-gray-600 uppercase tracking-wider flex-shrink-0 w-16">{item.label}</span>
                  <span className="text-gray-300">{item.val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-4" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.25)' }}>
            <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#E0B23A' }}>Ergebnis</div>
            <div className="grid grid-cols-3 gap-3 h-full items-center">
              {[
                { label: 'Ertrag', val: report.ergebnis.ertrag },
                { label: 'Dauer', val: report.ergebnis.dauer },
                { label: 'Höhe', val: report.ergebnis.hoehe },
              ].map(item => (
                <div key={item.label} className="text-center">
                  <div className="font-black text-xl leading-tight" style={{ color: '#E0B23A' }}>{item.val}</div>
                  <div className="text-xs text-gray-600 uppercase tracking-wider mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Customer Photo */}
        {report.photo && (
          <div className="mb-10">
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: '1px solid rgba(224,178,58,0.2)' }}
            >
              <img
                src={report.photo}
                alt={`Kundenfoto: ${report.strain} Grow von ${report.autor} aus ${report.ort}`}
                loading="lazy"
                className="w-full object-cover"
                style={{ maxHeight: '420px' }}
              />
              <div
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                style={{ background: '#111', color: '#E0B23A' }}
              >
                📷 Kundenfoto · {report.autor}, {report.ort}
              </div>
            </div>
          </div>
        )}

        {/* Body */}
        <div
          className="rounded-2xl p-6 md:p-8 mb-10"
          style={{ background: '#111', border: '1px solid rgba(224,178,58,0.15)' }}
        >
          {report.content.split('\n\n').map((para, i) => {
            const heading = para.match(/^\*\*([^*]+)\*\*$/)
            if (heading) {
              return (
                <h2 key={i} className="font-black uppercase text-sm tracking-wider mt-7 mb-2 first:mt-0" style={{ color: '#E0B23A' }}>
                  {heading[1]}
                </h2>
              )
            }
            const inlineHeading = para.match(/^\*\*([^*]+)\*\*([\s\S]+)/)
            if (inlineHeading) {
              return (
                <div key={i}>
                  <h2 className="font-black uppercase text-sm tracking-wider mt-7 mb-2" style={{ color: '#E0B23A' }}>
                    {inlineHeading[1]}
                  </h2>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{inlineHeading[2].trim()}</p>
                </div>
              )
            }
            return (
              <p key={i} className="text-gray-400 text-sm leading-relaxed mb-4">{para}</p>
            )
          })}
        </div>

        {/* Strain-Link */}
        <div
          className="rounded-xl p-5 mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          style={{ background: 'rgba(224,178,58,0.05)', border: '1px solid rgba(224,178,58,0.2)' }}
        >
          <div className="flex-1">
            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Im Bericht verwendet</div>
            <div className="text-white font-black text-lg">{report.strain}</div>
            <div className="text-xs text-gray-500 mt-0.5">Jetzt im Shop entdecken</div>
          </div>
          <Link
            href={`/strains/${report.strainSlug}`}
            className="btn-gold px-6 py-2.5 rounded-lg font-black uppercase text-sm flex-shrink-0"
          >
            Strain ansehen →
          </Link>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-gray-600 pt-6" style={{ borderTop: '1px solid #1e1e1e' }}>
          <span>Community Grow Report · Straight Autos · {report.datum}</span>
          <a
            href="https://t.me/straightnando"
            target="_blank"
            rel="noopener noreferrer"
            className="font-black uppercase tracking-wider transition-colors hover:text-yellow-400"
            style={{ color: '#0088cc' }}
          >
            Eigenen Bericht einreichen → Telegram ↗
          </a>
        </div>
      </article>

      {/* Back to overview */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <Link
          href="/anbauberichte"
          className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-wider transition-colors hover:text-white"
          style={{ color: '#E0B23A' }}
        >
          ← Alle Anbauberichte
        </Link>
      </div>
    </div>
  )
}
