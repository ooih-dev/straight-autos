import type { Metadata } from 'next'
import Link from 'next/link'

const BASE = 'https://straight-autos.vercel.app'
const DISCORD = 'https://discord.gg/8nQCZUDqX'

export const metadata: Metadata = {
  title: { absolute: 'Членство Основателя – Straight Autos | Эксклюзивный Early-Backer Слот' },
  description: 'Стань основателем Straight Autos: пожизненные условия, ранг Founder в Discord, голосование за новые сорта, ранний доступ и приоритет в консультациях. Макс. 20 слотов.',
  alternates: {
    canonical: `${BASE}/ru/founder`,
    languages: { 'de': `${BASE}/founder`, 'en': `${BASE}/en/founder`, 'es': `${BASE}/es/founder`, 'fr': `${BASE}/fr/founder`, 'ru': `${BASE}/ru/founder`, 'x-default': `${BASE}/founder` },
  },
  openGraph: {
    title: 'Членство Основателя – Straight Autos | Ограниченные слоты',
    description: 'Пожизненные условия, ранг Discord, голосование за сорта, ранний доступ. Макс. 20 основателей.',
    url: `${BASE}/ru/founder`,
    type: 'website',
    locale: 'ru_RU',
    images: [{ url: `${BASE}/real-logo-v2.jpg`, width: 850, height: 1000, alt: 'Straight Autos Основатель' }],
  },
}

const benefits = [
  { icon: '🚀', title: 'Ранний Доступ — всегда первым', desc: 'Новые сорта, дропы и сервисы: как Основатель вы видите всё за 48ч до публики. Что распродаётся — то исчезает, вы видите первым.', tag: 'ЭКСКЛЮЗИВ' },
  { icon: '👑', title: 'Пожизненные Условия Основателя', desc: 'Однажды Основатель — всегда Основатель. Ваши условия постоянны независимо от того, как меняются цены.', tag: 'LIFETIME' },
  { icon: '🎖️', title: 'Ранг Founder в Discord', desc: 'Видимый бейдж Founder в Discord Straight Autos. Эксклюзивный канал, прямая линия с Нандо. Никаких тикетов, никакого ожидания.', tag: 'ВИДИМЫЙ' },
  { icon: '🗳️', title: 'Голосование за Новые Сорта', desc: 'Право голоса при планировании новой генетики. Какие скрещивания придут следующими? Основатели голосуют.', tag: 'ГОЛОС' },
  { icon: '🎯', title: 'Приоритет в Консультациях', desc: 'Grow Consulting, StraightCheck, запросы StaaS: Основатели идут первыми. Без очереди, без листа ожидания.', tag: 'ПРИОРИТЕТ' },
  { icon: '🧬', title: 'Founder Drops & Preview Access', desc: 'Ограниченные пакеты с генетикой, которой нет в публичном магазине. Прототипы и тестовые семена прямо из гроу Нандо.', tag: 'ЛИМИТ' },
]

export default function FounderPageRU() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      {/* HERO */}
      <section className="relative py-28 px-4 text-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a1000 0%, #0a0a0a 70%)' }}>
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)' }}>
            <span style={{ color: '#E0B23A' }} className="text-xs font-black uppercase tracking-[0.2em]">
              ★ ЧЛЕНСТВО ОСНОВАТЕЛЯ — МАКС. 20 СЛОТОВ
            </span>
          </div>
          <h1 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)', lineHeight: 1 }}>
            <span className="text-chrome block">СТАНЬ</span>
            <span className="text-gold-gradient block">ОСНОВАТЕЛЕМ.</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-4 max-w-xl mx-auto">
            Не клиент. Не подписчик. <strong style={{ color: '#fff' }}>Сооснователь бренда, который только начинает путь.</strong>
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-10 max-w-lg mx-auto">
            Straight Autos — это не просто семенной бренд. Это движение для серьёзных гроверов — и вы можете быть с самого начала.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={DISCORD} target="_blank" rel="noopener noreferrer"
              className="btn-gold px-10 py-4 rounded-xl font-black uppercase text-sm inline-block">
              Занять Слот Основателя →
            </a>
          </div>
          <p className="text-xs text-gray-600 mt-5">
            Без обещаний доходности. Без скрытых расходов. Членство Основателя = членство в сообществе с постоянными преимуществами.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="py-14" style={{ background: '#0d0d0d', borderTop: '1px solid rgba(224,178,58,0.08)' }}>
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-center text-xs font-black uppercase tracking-[0.2em] mb-8" style={{ color: '#E0B23A' }}>
            Straight Autos — Наши Показатели
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '600+', label: 'Активных гроверов' },
              { value: '★ 4.8', label: 'Рейтинг сообщества' },
              { value: '17', label: 'Сортов в магазине' },
              { value: '5', label: 'Языков доступно' },
            ].map((s) => (
              <div key={s.label} className="text-center p-6 rounded-2xl" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.12)' }}>
                <div className="font-black italic text-4xl mb-1" style={{ color: '#E0B23A' }}>{s.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20" style={{ background: '#0a0a0a' }}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#E0B23A' }}>Что получают Основатели</span>
            <h2 className="font-black italic uppercase mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              <span className="text-gold-gradient">ПРЕИМУЩЕСТВА ОСНОВАТЕЛЯ.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="p-6 rounded-2xl flex flex-col"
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

      {/* CTA */}
      <section className="py-20 px-4 text-center" style={{ background: 'radial-gradient(ellipse at 50% 100%, #1a1000 0%, #0a0a0a 70%)' }}>
        <div className="max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.4)' }}>
            <span style={{ color: '#E0B23A' }} className="text-xs font-black uppercase tracking-[0.2em]">
              🔐 МАКС. 20 СЛОТОВ ОСНОВАТЕЛЯ В МИРЕ
            </span>
          </div>
          <h2 className="font-black italic uppercase mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1 }}>
            <span className="text-gold-gradient block">ПОЧЕМУ СЕЙЧАС?</span>
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            <strong style={{ color: '#fff' }}>Те, кто вступает сейчас, будут здесь до того, как бренд станет большим.</strong> Условия, ранг, влияние на будущие сорта — это бывает только один раз, в самом начале. Присоединяйтесь к Discord и напишите в канале <strong style={{ color: '#fff' }}>#founder-membership</strong>.
          </p>
          <a href={DISCORD} target="_blank" rel="noopener noreferrer"
            className="btn-gold px-12 py-4 rounded-xl font-black uppercase text-sm inline-block">
            Войти в Discord и Запросить Слот →
          </a>
          <div className="mt-6 flex justify-center gap-6 text-xs text-gray-600">
            <Link href="/ru/membership" className="hover:text-yellow-400 transition-colors">→ Обычное Членство</Link>
            <Link href="/ru/staas" className="hover:text-yellow-400 transition-colors">→ Strain as a Service</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
