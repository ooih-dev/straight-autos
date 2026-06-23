import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Strain as a Service – Ваш Собственный Сорт F1 | Straight Autos' },
  description: 'Strain as a Service от Gypsynando: ваш собственный эксклюзивный сорт F1 автофлауэр, выведенный с нуля. 8 месяцев, 3 уровня, ограниченные слоты.',
  alternates: {
    canonical: `${BASE}/ru/staas`,
    languages: { 'de': `${BASE}/staas`, 'en': `${BASE}/en/staas`, 'ru': `${BASE}/ru/staas`, 'x-default': `${BASE}/staas` },
  },
}

export default function STaaSPageRU() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>STaaS · STRAIN AS A SERVICE</span>
        <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
          <span className="text-chrome block">ВАШ СОБСТВЕННЫЙ</span>
          <span className="text-gold-gradient block">СОРТ F1</span>
        </h1>
        <p className="text-gray-400 text-base mb-12 max-w-xl mx-auto">
          Gypsynando выводит ваш собственный эксклюзивный сорт F1 автофлауэр с нуля. 8-месячный проект по селекции с полной документацией и правами на название.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { name: 'Foundation', price: '€7.500 – €9.000', desc: 'Ваш собственный сорт F1 с ежемесячными обновлениями, пакетом семян F1 и сертификатом подлинности.', highlight: false },
            { name: 'Signature ★', price: '€12.000 – €15.000', desc: 'Полный сервис по выведению F1. Гарантированный эксклюзивный слот, расширенный пакет семян, полные права на название.', highlight: true },
            { name: 'Heritage / Основатель', price: '€18.000 – €25.000', desc: 'Ультра-лимитированный 1-3 слота в год. Для коллекционеров и инвесторов.', highlight: false },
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
          Запросить Слот через Discord →
        </a>
      </div>
    </div>
  )
}
