import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

const BASE = 'https://straight-autos.vercel.app'

export const metadata: Metadata = {
  title: { absolute: 'Kit Completo Autoflower – Grow Set Principiante y Profesional | Straight Autos' },
  description: 'Kits completos de cultivo autoflower profesionales: Starter 249€, Grower 449€, Pro 749€, Master desde 1.000€. Setup de cultivo a medida, listo para usar. Envío gratis desde 120€.',
  keywords: 'kit completo autoflower, set cultivo completo, grow set principiante, grow set profesional, equipo cultivo interior, tienda cultivo led kit, straight autos equipo',
  alternates: {
    canonical: `${BASE}/es/equipment`,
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
    slug: 'bundle-starter', name: 'Starter Bundle', tagline: '2–3 plantas · armario / alféizar',
    preis: '249€', badge: '🟢 STARTER', color: '#4ade80',
    components: ['LED 100W Espectro Completo', 'Tienda 60×60×140cm', 'Set Extracción Ø100 (ventilador + filtro + tubo)', 'Sustrato Light Mix 50L', 'Kit Germinación (bandeja + manta calefactora)'],
    desc: 'Todo dentro, nada superfluo. Compacto, silencioso, eficiente. El inicio ideal para tu primer cultivo sin complicaciones.',
    forWhom: 'Principiante absoluto. Nunca has cultivado una planta, el espacio es limitado, 1 o 2 plantas. Quieres empezar sin pasar semanas investigando cada componente.',
    whatsIn: 'La LED 100W encaja perfectamente con la tienda 60x60. La tienda cabe en cualquier armario. El set de extracción controla los olores. El Light Mix te da control sin agobios. El kit de germinación lleva la tasa de germinación al 95% o mas.',
  },
  {
    slug: 'bundle-grower', name: 'Grower Bundle', tagline: '4–6 plantas · el armario de cultivo real',
    preis: '449€', badge: '🔵 GROWER', color: '#60a5fa',
    components: ['LED 300W Alta Potencia', 'Tienda 80×80×180cm', 'Set Extracción Ø100 (ventilador + filtro + tubo)', 'Ventilador Clip', 'Set Nutrientes Básico (Crecimiento + Floración)'],
    desc: 'El setup con el que empiezas a entender de verdad lo que necesitan tus plantas. Mas espacio, mas control, primera cosecha real.',
    forWhom: 'Cultivador aficionado ambicioso. Quieres mas que una prueba, quizas tienes algun cultivo previo o estas decidido a hacerlo bien desde el principio. 4 a 6 plantas, cosecha real, control real.',
    whatsIn: 'La LED 300W es el punto optimo para una tienda 80x80. El ventilador clip fortalece los tallos y evita puntos calientes. El set de nutrientes basico da el impulso nutricional correcto en crecimiento y floracion.',
  },
  {
    slug: 'bundle-pro', name: 'Pro Bundle', tagline: '6–9 plantas · control climatico completo',
    preis: '749€', badge: '🟣 PRO', color: '#c084fc',
    components: ['LED 600W Alta Produccion', 'Tienda 100×100×200cm', 'Set Extraccion Ø125', 'Ventilador Clip', 'Set Bio Nutrientes (completo)'],
    desc: 'Para cultivadores que entienden el oficio y buscan calidad maxima de forma consistente. Control climatico completo, maximo rendimiento por m².',
    forWhom: 'Cultivador experimentado con altos estandares. Tienes varios cultivos detras, entiendes clima, nutrientes y luz, y quieres extraer el maximo de cada cosecha. 6 a 9 plantas, calidad sistematicamente alta.',
    whatsIn: 'La LED 600W ofrece maxima densidad de fotones para la tienda 100x100. El set de extraccion Ø125 maneja el mayor volumen y sigue siendo silencioso. El set de nutrientes bio activa el microbioma del suelo y hace explotar los terpenos.',
  },
  {
    slug: 'bundle-master', name: 'Master Bundle', tagline: 'Setup Pro · 1000W · Configuracion individual',
    preis: 'desde 1.000€', badge: '👑 MASTER', color: '#E0B23A', master: true,
    components: ['LED 1000W Pro', 'Tienda 120×120×200cm', 'Set Extraccion Ø125 Premium', 'Controlador Climatico', 'Set Nutrientes Pro Completo', '+ Consultoria personal y configuracion a medida'],
    desc: 'No es un kit estandar. Cada Master Bundle se configura individualmente para tu espacio, tus objetivos y tus geneticas. Consultoria personal incluida.',
    forWhom: 'Maximas exigencias. Sabes exactamente lo que quieres, tienes objetivos ambiciosos y quieres obtener el optimo de tu espacio. O eres principiante con presupuesto para empezar profesionalmente desde el primer dia.',
    whatsIn: 'La LED 1000W y la tienda 120x120 forman la base. El controlador climatico mantiene temperatura y humedad en el rango objetivo automaticamente. Todo se ajusta con Nando personalmente para tu sala y tus objetivos.',
  },
]

const faqs = [
  { q: '¿Que kit autoflower completo es mejor para principiantes?', a: 'El Starter Bundle (249€) esta hecho para el primer cultivo. Tienda compacta 60x60, LED 100W, todo coordinado. No hace falta investigar ni adivinar. Abre la caja, montalo, empieza.' },
  { q: '¿Cual es la diferencia entre Starter, Grower y Pro?', a: 'Starter para 1 a 2 plantas y primer cultivo. Grower para 4 a 6 plantas, mas rendimiento y control. Pro para 6 a 9 plantas con control climatico completo y maxima calidad. Master desde 1.000€ para setups profesionales configurados individualmente.' },
  { q: '¿Los componentes del kit estan coordinados entre si?', a: 'Si. Cada bundle fue construido con experiencia real de cultivo. Potencia LED, tamano de tienda, capacidad de extraccion y nutrientes encajan perfectamente. Sin compras erroneas, sin incompatibilidades.' },
  { q: '¿Puedo personalizar un kit completo?', a: 'El Master Bundle siempre se configura individualmente con Nando personalmente. Para los demas bundles: escribe en Discord y construimos juntos tu setup personalizado.' },
  { q: '¿Que grow set necesito para cultivo profesional?', a: 'El Pro Bundle (749€) cubre 6 a 9 plantas con control climatico completo. Para mayores exigencias o un espacio mas grande, el Master Bundle se configura personalmente con Nando.' },
]

export default function EquipmentPageES() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <div className="py-16 px-4 text-center" style={{ background: 'linear-gradient(180deg, #1a1200 0%, #0a0a0a 100%)', borderBottom: '1px solid rgba(224,178,58,0.15)' }}>
        <div className="inline-block mb-3 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
          ⚡ Equipo de Cultivo · Por cultivadores, para cultivadores
        </div>
        <h1 className="section-title text-white mb-2">
          <span className="text-gold-gradient">Equipo</span> que funciona
        </h1>
        <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
          Sin marketing vacio. Solo equipo que usamos y recomendamos nosotros mismos. LED, tiendas, clima, sustrato, nutrientes, todo coordinado.
        </p>
        <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
          {['Envio gratis desde 120€', 'Todo coordinado', 'Soporte en Discord'].map(t => (
            <div key={t} className="flex items-center gap-2 text-xs" style={{ color: '#888' }}>
              <span style={{ color: '#E0B23A' }}>✓</span> {t}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20 pt-12">
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>
            🎁 Kits Completos Autoflower
          </div>
          <h2 className="font-black uppercase text-white text-2xl">Kits de Cultivo Completos</h2>
          <p className="text-gray-500 text-sm mt-2">Todo lo que necesitas en un bundle, coordinado y listo para cultivar.</p>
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
                <div className="font-black uppercase mb-1" style={{ color: b.color, fontSize: '9px', letterSpacing: '0.1em' }}>¿Para quien?</div>
                <p className="text-xs leading-relaxed" style={{ color: '#999' }}>{b.forWhom}</p>
              </div>
              <div className="rounded-lg p-3 flex-1" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: '2px solid rgba(255,255,255,0.15)' }}>
                <div className="font-black uppercase mb-1" style={{ color: '#777', fontSize: '9px', letterSpacing: '0.1em' }}>¿Que hay dentro y por que?</div>
                <p className="text-xs leading-relaxed" style={{ color: '#666' }}>{b.whatsIn}</p>
              </div>
              <p className="text-xs leading-relaxed italic" style={{ color: '#555' }}>{b.desc}</p>
              <div>
                <div className="font-black text-2xl mb-3" style={{ color: b.color }}>{b.preis}</div>
                {'master' in b && b.master ? (
                  <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer" className="w-full py-2.5 rounded-xl font-black uppercase text-xs text-center block" style={{ background: '#E0B23A', color: '#000' }}>
                    👑 Consultar en Discord
                  </a>
                ) : (
                  <Link href="/equipment" className="w-full py-2.5 rounded-xl font-black uppercase text-xs text-center block" style={{ background: '#E0B23A', color: '#000' }}>
                    Ver version completa (DE) →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Ventajas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[
            { icon: '🎯', title: 'Por growers, para growers', text: 'Nando lleva anos cultivando. Cada bundle fue creado desde experiencia real. No setups que suenan bien. Solo setups que funcionan.' },
            { icon: '✅', title: 'Sin compras erroneas', text: 'LED, tienda, extraccion y nutrientes encajan exactamente. Sin dudas, sin incompatibilidades, sin gastos adicionales.' },
            { icon: '🚀', title: 'Listo desde el primer dia', text: 'Abre la caja, montalo, enchufalo. Todas las piezas estan disenadas para trabajar juntas. Puedes estar en marcha en un dia.' },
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
          <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#555' }}>Explorar mas:</span>
          <Link href="/es/shop" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Tienda Semillas Autoflower</Link>
          <Link href="/es/sorten" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Ver todas las variedades</Link>
          <Link href="/es/membership" className="px-3 py-1.5 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)', color: '#E0B23A' }}>Hacerse miembro</Link>
        </div>

        <div className="p-5 rounded-xl flex flex-col sm:flex-row items-center gap-4 mb-16" style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}>
          <div className="flex-1 text-center sm:text-left">
            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>Configura tu setup personalizado</div>
            <p className="text-sm" style={{ color: '#888' }}>¿Ningun bundle encaja exactamente? Construye el tuyo. Lo configuramos juntos en Discord.</p>
          </div>
          <a href="https://discord.gg/8nQCZUDqX" target="_blank" rel="noopener noreferrer" className="flex-shrink-0 px-5 py-2 rounded-lg font-black uppercase text-xs" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}>
            Abrir Discord →
          </a>
        </div>

        {/* FAQ */}
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3" style={{ background: 'rgba(224,178,58,0.1)', border: '1px solid rgba(224,178,58,0.3)', color: '#E0B23A' }}>FAQ</div>
          <h2 className="font-black uppercase text-white text-2xl">¿Que kit es para ti?</h2>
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
