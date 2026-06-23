import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Готовый Комплект Автоцветы – Гроу-Сет для Новичков и Профи | Straight Autos' },
  description: 'Профессиональные комплекты для выращивания автоцветов: Starter 249€, Grower 449€, Pro 749€, Master от 1.000€. Настроенный гроу-сет готов к использованию. Бесплатная доставка от 120€.',
  keywords: 'готовый комплект автоцветы, гроу сет новичок, гроу сет профи, оборудование для выращивания, комплект indoor grow, straight autos оборудование',
  alternates: {
    canonical: `${BASE}/ru/equipment`,
    languages: {
      'de': `${BASE}/equipment`,
      'en': `${BASE}/en/equipment`,
      'es': `${BASE}/es/equipment`,
      'fr': `${BASE}/fr/equipment`,
      'ru': `${BASE}/ru/equipment`,
      'x-default': `${BASE}/equipment`,
    },
  },
}

const BUNDLES = [
  {
    slug: 'bundle-starter', name: 'Starter Bundle', tagline: '2–3 растения · шкаф / подоконник',
    preis: '249€', badge: '🟢 STARTER', color: '#4ade80',
    components: ['LED 100W полный спектр', 'Гроу-бокс 60×60×140см', 'Вентиляция Ø100 (вентилятор + угольный фильтр + воздуховод)', 'Субстрат Light Mix 50L', 'Набор для проращивания (лоток + коврик)'],
    desc: 'Всё необходимое, ничего лишнего. Компактно, тихо, эффективно. Идеальный старт для первого гроу без лишних вопросов.',
    forWhom: 'Абсолютный новичок. Вы никогда не выращивали растения, место ограничено, 1–2 растения. Хотите начать, не тратя недели на изучение каждого компонента.',
    whatsIn: 'LED 100W идеально подходит для бокса 60x60. Бокс помещается в любой шкаф. Вентиляция контролирует запах. Light Mix даёт контроль без перегрузки. Набор для проращивания повышает всхожесть до 95% и выше.',
  },
  {
    slug: 'bundle-grower', name: 'Grower Bundle', tagline: '4–6 растений · настоящий гроу-шкаф',
    preis: '449€', badge: '🔵 GROWER', color: '#60a5fa',
    components: ['LED 300W высокой мощности', 'Гроу-бокс 80×80×180см', 'Вентиляция Ø100', 'Вентилятор на клипсе', 'Базовый набор удобрений (рост + цветение)'],
    desc: 'Сетап, с которым вы начинаете по-настоящему понимать потребности растений. Больше места, больше контроля, первый реальный урожай.',
    forWhom: 'Целеустремлённый любитель. Хотите больше чем тест, возможно уже есть опыт или решили сделать всё правильно с самого начала. 4–6 растений, реальный урожай, реальный контроль.',
    whatsIn: 'LED 300W — оптимальная точка для бокса 80x80. Клипсовый вентилятор укрепляет стебли и предотвращает горячие точки. Базовый набор удобрений даёт правильное питание в фазах роста и цветения.',
  },
  {
    slug: 'bundle-pro', name: 'Pro Bundle', tagline: '6–9 растений · полный климат-контроль',
    preis: '749€', badge: '🟣 PRO', color: '#c084fc',
    components: ['LED 600W высокоурожайный', 'Гроу-бокс 100×100×200см', 'Вентиляция Ø125', 'Вентилятор на клипсе', 'Био-набор удобрений (полный)'],
    desc: 'Для гроверов, понимающих ремесло и стремящихся к максимальному качеству. Полный климат-контроль, максимальный урожай на м².',
    forWhom: 'Опытный гровер с высокими стандартами. За плечами несколько гроу, понимаете климат, удобрения и свет, хотите максимум с каждого урожая. 6–9 растений, стабильно высокое качество.',
    whatsIn: 'LED 600W обеспечивает максимальную плотность фотонов для бокса 100x100. Вентиляция Ø125 справляется с большим объёмом оставаясь тихой. Биоудобрения активируют почвенный микробиом и взрывают терпены.',
  },
  {
    slug: 'bundle-master', name: 'Master Bundle', tagline: 'Проф-сетап · 1000W · Индивидуальная конфигурация',
    preis: 'от 1.000€', badge: '👑 MASTER', color: '#E0B23A', master: true,
    components: ['LED 1000W Профи', 'Гроу-бокс 120×120×200см', 'Вентиляция Ø125 Premium', 'Климат-контроллер', 'Профессиональный набор удобрений', '+ Личная консультация и индивидуальная настройка'],
    desc: 'Не стандартный комплект. Каждый Master Bundle настраивается индивидуально под ваше помещение, цели и генетику. Личная консультация включена.',
    forWhom: 'Максимальные требования. Вы точно знаете чего хотите, имеете амбициозные цели и хотите выжать оптимум из своего пространства. Или новичок с бюджетом для профессионального старта.',
    whatsIn: 'LED 1000W и бокс 120x120 образуют основу. Климат-контроллер автоматически поддерживает температуру и влажность в целевом диапазоне. Всё настраивается вместе с Нандо лично под ваше помещение и цели.',
  },
]

const faqs = [
  { q: 'Какой комплект автоцветов подходит для новичков?', a: 'Starter Bundle (249€) создан для первого гроу. Компактный бокс 60x60, LED 100W, всё подобрано. Не нужно ничего исследовать и угадывать. Откройте коробку, соберите, начните.' },
  { q: 'В чём разница между Starter, Grower и Pro?', a: 'Starter для 1–2 растений и первого гроу. Grower для 4–6 растений, больше урожая и контроля. Pro для 6–9 растений с полным климат-контролем и максимальным качеством. Master от 1.000€ для индивидуально настроенных профессиональных сетапов.' },
  { q: 'Все компоненты комплекта действительно подобраны?', a: 'Да. Каждый бандл создан на основе реального опыта гроу. Мощность LED, размер бокса, производительность вентиляции и удобрения точно совпадают. Никаких неудачных покупок, никакой несовместимости.' },
  { q: 'Можно ли настроить комплект индивидуально?', a: 'Master Bundle всегда настраивается индивидуально с Нандо лично. Для остальных бандлов: напишите в Discord и мы вместе создадим ваш индивидуальный сетап.' },
  { q: 'Какой гроу-сет нужен для профессионального выращивания?', a: 'Pro Bundle (749€) покрывает 6–9 растений с полным климат-контролем. Для более высоких требований или большего пространства Master Bundle настраивается с Нандо лично.' },
]

export default function EquipmentPageRU() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="py-16 px-4 text-center" style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0a0a0a 100%)', borderBottom: '1px solid rgba(224,178,58,0.15)' }}>
        <div className="inline-block mb-3 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
          ⚡ Гроу-Оборудование · От гроверов для гроверов
        </div>
        <h1 className="section-title text-white mb-2">
          <span className="text-gold-gradient">Оборудование</span> которое работает
        </h1>
        <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
          Никакого маркетинга. Только оборудование, которое мы используем и рекомендуем сами. LED, боксы, климат, субстрат, удобрения, всё подобрано друг к другу.
        </p>
        <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
          {['Бесплатная доставка от 120€', 'Всё подобрано', 'Поддержка в Discord'].map(t => (
            <div key={t} className="flex items-center gap-2 text-xs" style={{ color: '#888' }}>
              <span style={{ color: '#E0B23A' }}>✓</span> {t}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20 pt-12">
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
            🎁 Комплекты для Автоцветов
          </div>
          <h2 className="font-black uppercase text-white text-2xl">Готовые Гроу-Комплекты</h2>
          <p className="text-gray-500 text-sm mt-2">Всё необходимое в одном бандле, подобрано и готово к выращиванию.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {BUNDLES.map(b => (
            <div key={b.name} className="rounded-2xl p-5 flex flex-col gap-4" style={{ background: 'linear-gradient(135deg, #161616 0%, #111 100%)', border: `1px solid ${b.color}40` }}>
              <div className="relative w-full h-36 rounded-xl overflow-hidden flex-shrink-0" style={{ background: '#0d0d08' }}>
                <Image src={`/equipment/${b.slug}.png`} alt={b.name} fill className="object-contain" sizes="(max-width: 768px) 100vw, 25vw" />
              </div>
              <div>
                <span className="inline-block px-2 py-0.5 rounded font-black uppercase mb-2" style={{ background: `${b.color}20`, border: `1px solid ${b.color}60`, color: b.color, fontSize: '10px' }}>
                  {b.badge}
                </span>
                <h3 className="font-black text-white uppercase text-base leading-tight">{b.name}</h3>
                <p className="text-xs mt-0.5" style={{ color: '#777' }}>{b.tagline}</p>
              </div>
              <ul className="flex flex-col gap-1.5">
                {b.components.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs" style={{ color: '#aaa' }}>
                    <span style={{ color: b.color, flexShrink: 0 }}>✓</span>{c}
                  </li>
                ))}
              </ul>
              <div className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: `2px solid ${b.color}60` }}>
                <div className="font-black uppercase mb-1" style={{ color: b.color, fontSize: '9px', letterSpacing: '0.1em' }}>Для кого?</div>
                <p className="text-xs leading-relaxed" style={{ color: '#999' }}>{b.forWhom}</p>
              </div>
              <div className="rounded-lg p-3 flex-1" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.15)' }}>
                <div className="font-black uppercase mb-1" style={{ color: '#777', fontSize: '9px', letterSpacing: '0.1em' }}>Что внутри и зачем?</div>
                <p className="text-xs leading-relaxed" style={{ color: '#666' }}>{b.whatsIn}</p>
              </div>
              <p className="text-xs leading-relaxed italic" style={{ color: '#555' }}>{b.desc}</p>
              <div>
                <div className="font-black text-2xl mb-3" style={{ color: b.color }}>{b.preis}</div>
                {'master' in b && b.master ? (
                  <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer" className="w-full py-2.5 rounded-xl font-black uppercase text-xs text-center block" style={{ background: '#E0B23A', color: '#000' }}>
                    👑 Консультация в Discord
                  </a>
                ) : (
                  <Link href="/equipment" className="w-full py-2.5 rounded-xl font-black uppercase text-xs text-center block" style={{ background: '#E0B23A', color: '#000' }}>
                    Полная версия (DE) →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Преимущества */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[
            { icon: '🎯', title: 'От гроверов для гроверов', text: 'Нандо выращивает годами. Каждый бандл создан из реального опыта гроу. Не сетапы которые звучат хорошо. Только сетапы которые работают.' },
            { icon: '✅', title: 'Без неудачных покупок', text: 'LED, бокс, вентиляция и удобрения точно подобраны. Никаких сомнений, несовместимостей и лишних расходов.' },
            { icon: '🚀', title: 'Готов с первого дня', text: 'Откройте коробку, соберите, подключите. Все части созданы работать вместе. Можно быть в работе за один день.' },
          ].map(({ icon, title, text }) => (
            <div key={title} className="p-4 rounded-xl" style={{ background: '#111', border: '1px solid #222' }}>
              <div className="text-xl mb-2">{icon}</div>
              <div className="font-black uppercase text-white text-xs mb-2 tracking-wider">{title}</div>
              <p className="text-xs leading-relaxed" style={{ color: '#666' }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Internal links */}
        <div className="p-4 rounded-xl flex flex-wrap items-center gap-3 mb-6" style={{ background: '#0d0d0d', border: '1px solid #1a1a1a' }}>
          <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#555' }}>Смотреть ещё:</span>
          <Link href="/ru/shop" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Магазин семян</Link>
          <Link href="/ru/sorten" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Все сорта</Link>
          <Link href="/ru/membership" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Стать участником</Link>
        </div>

        <div className="p-5 rounded-xl flex flex-col sm:flex-row items-center gap-4 mb-16" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
          <div className="flex-1 text-center sm:text-left">
            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Настройте свой индивидуальный сетап</div>
            <p className="text-sm" style={{ color: '#888' }}>Ни один бандл не подходит? Соберите свой. Настроим вместе в Discord.</p>
          </div>
          <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer" className="flex-shrink-0 px-5 py-2 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}>
            Discord →
          </a>
        </div>

        {/* FAQ */}
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>FAQ</div>
          <h2 className="font-black uppercase text-white text-2xl">Какой комплект вам подходит?</h2>
        </div>
        <div className="flex flex-col gap-3 max-w-3xl mx-auto">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group rounded-xl overflow-hidden" style={{ background: '#111', border: '1px solid #222' }}>
              <summary className="flex items-center justify-between gap-4 p-4 cursor-pointer list-none" style={{ color: '#ddd' }}>
                <span className="font-black text-sm">{q}</span>
                <span className="text-xs flex-shrink-0" style={{ color: '#E0B23A' }}>▼</span>
              </summary>
              <div className="px-4 pb-4 text-sm leading-relaxed" style={{ color: '#888' }}>{a}</div>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}
