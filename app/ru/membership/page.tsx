import type { Metadata } from 'next'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Членство – Straight Autos Members | Эксклюзивные Преимущества' },
  description: 'Членство Straight Autos от 4,99€/месяц: 2 бонусных семени, скидка 10%, ранний доступ к дропам, эксклюзивные Mystery Drops.',
  alternates: {
    canonical: `${BASE}/ru/membership`,
    languages: { 'de': `${BASE}/membership`, 'en': `${BASE}/en/membership`, 'ru': `${BASE}/ru/membership`, 'x-default': `${BASE}/membership` },
  },
}

export default function MembershipPageRU() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <span className="text-xs font-black uppercase tracking-[0.25em] mb-4 block" style={{ color: '#E0B23A' }}>★ STRAIGHT AUTOS MEMBERS</span>
        <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1 }}>
          <span className="text-chrome block">БОЛЬШЕ ЧЕМ</span>
          <span className="text-gold-gradient block">МАГАЗИН.</span>
        </h1>
        <p className="text-gray-400 text-base mb-12 max-w-xl mx-auto">
          Станьте участником Straight Autos и получите эксклюзивные преимущества. Реальные бонусы для серьёзных гроверов.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            { icon: '🎁', title: '2 Бонусных Семени', desc: 'С каждым заказом, лично отобранных Нандо.' },
            { icon: '💰', title: 'Скидка 10%', desc: 'На все семена в магазине, с каждым заказом.' },
            { icon: '⚡', title: 'Ранний Доступ', desc: 'За 24 часа до всех на новые дропы сортов.' },
            { icon: '🎲', title: 'Mystery Drops', desc: 'Эксклюзивные дропы для участников с недоступной нигде генетикой.' },
            { icon: '📚', title: 'Эксклюзивный Контент', desc: 'Личные заметки Нандо по сортам, генетический анализ, мастер-класс.' },
            { icon: '🤝', title: 'Прямой Доступ', desc: 'Прямой доступ к Нандо и основному сообществу.' },
          ].map((b) => (
            <div key={b.title} className="p-5 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.15)' }}>
              <div className="text-3xl mb-3">{b.icon}</div>
              <h3 className="font-black uppercase text-sm mb-2" style={{ color: '#E0B23A' }}>{b.title}</h3>
              <p className="text-sm text-gray-400">{b.desc}</p>
            </div>
          ))}
        </div>
        <a href="https://t.me/straightnando" target="_blank" rel="noopener noreferrer"
          className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
          Вступить через Telegram →
        </a>
      </div>
    </div>
  )
}
