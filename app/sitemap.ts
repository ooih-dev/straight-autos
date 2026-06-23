import { MetadataRoute } from 'next'
import { strains } from '@/lib/strains'
import { reports } from '@/lib/reports'

const BASE = 'https://straight-autos.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/sorten`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE}/shop`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE}/equipment`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/stammbaum`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/services`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/staas`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/merch`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/membership`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/founder`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/anbauberichte`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE}/stories`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE}/grow-reports`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/grow-consulting`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/academy`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/straightconnection`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contact`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/versand`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${BASE}/impressum`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/datenschutz`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/agb`, changeFrequency: 'yearly', priority: 0.2 },
  ]

  const strainPages: MetadataRoute.Sitemap = strains.map(s => ({
    url: `${BASE}/strains/${s.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const reportPages: MetadataRoute.Sitemap = reports.map(r => ({
    url: `${BASE}/anbauberichte/${r.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
    lastModified: new Date(r.dateISO),
  }))

  // EN locale pages
  const enStaticPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/en`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/en/sorten`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE}/en/shop`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE}/en/equipment`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/en/membership`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/en/founder`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/en/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/en/staas`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/en/services`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/en/contact`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/en/academy`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/en/stammbaum`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/en/stories`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/en/anbauberichte`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/en/straightconnection`, changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/en/grow-consulting`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/en/merch`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/en/versand`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${BASE}/en/agb`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/en/impressum`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/en/datenschutz`, changeFrequency: 'yearly', priority: 0.2 },
  ]

  const enStrainPages: MetadataRoute.Sitemap = strains.map(s => ({
    url: `${BASE}/en/strains/${s.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  // ES locale pages
  const esPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/es`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/es/sorten`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/es/shop`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/es/equipment`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE}/es/membership`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/es/founder`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/es/staas`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/es/merch`, changeFrequency: 'monthly', priority: 0.75 },
  ]

  // FR locale pages
  const frPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/fr`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/fr/sorten`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/fr/shop`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/fr/equipment`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE}/fr/membership`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/fr/founder`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/fr/staas`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/fr/merch`, changeFrequency: 'monthly', priority: 0.75 },
  ]

  // RU locale pages
  const ruPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/ru`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/ru/sorten`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/ru/shop`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/ru/equipment`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE}/ru/membership`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/ru/founder`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ru/staas`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ru/merch`, changeFrequency: 'monthly', priority: 0.75 },
  ]

  return [
    ...staticPages,
    ...strainPages,
    ...reportPages,
    ...enStaticPages,
    ...enStrainPages,
    ...esPages,
    ...frPages,
    ...ruPages,
  ]
}
