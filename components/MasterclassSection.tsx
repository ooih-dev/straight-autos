'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const masterclassTiers = [
  {
    name: 'Anfänger',
    icon: '🌱',
    price: '49',
    desc: 'Perfekt für den ersten Grow. Alle Basics, klar erklärt.',
    features: ['5 Video-Module', 'PDF-Leitfäden', 'Community-Zugang', '30 Tage Geld-zurück'],
    highlight: false,
  },
  {
    name: 'Fortgeschritten',
    icon: '🔥',
    price: '99',
    desc: 'Für Grower die ihre Ergebnisse auf das nächste Level heben wollen.',
    features: [
      '12 Video-Module',
      'Live Q&A monatlich',
      '1× Consulting-Session',
      '30 Tage Geld-zurück',
      'Exklusiver Discord-Kanal',
    ],
    highlight: true,
  },
  {
    name: 'Professionell',
    icon: '🏆',
    price: '199',
    desc: 'Das komplette Programm für ernsthafte Grower.',
    features: [
      'Alle Module (20+)',
      '4× 1:1 Coaching-Calls',
      'Individueller Grow-Plan',
      'Lebenslanger Zugang',
      '30 Tage Geld-zurück',
      'Priority-Support',
    ],
    highlight: false,
  },
]

export default function MasterclassSection() {
  const [isMember, setIsMember] = useState(false)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    try {
      setIsMember(localStorage.getItem('sa_member') === 'true')
    } catch {}
    setChecked(true)
  }, [])

  return (
    <>
      {/* Member banner */}
      {checked && isMember && (
        <div
          className="mb-8 rounded-2xl p-5 flex items-center gap-4"
          style={{ background: 'linear-gradient(135deg, #0a1a00 0%, #111 100%)', border: '2px solid rgba(34,197,94,0.5)' }}
        >
          <div className="text-3xl flex-shrink-0">👑</div>
          <div>
            <div className="font-black uppercase text-sm mb-1" style={{ color: '#22c55e' }}>
              Masterclass im Mitglieds-Abo enthalten 🎁
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Als Straight Autos Member hast du vollen Zugang zur Masterclass, inklusive im Mitgliedsbeitrag.
              Schreib Nando auf Telegram um deinen Zugang zu aktivieren.
            </p>
          </div>
          <a
            href="https://t.me/straightnando"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 px-4 py-2 rounded-lg font-black uppercase text-xs inline-block"
            style={{ background: '#22c55e', color: '#000' }}
          >
            Zugang aktivieren →
          </a>
        </div>
      )}

      {/* Non-member: show teaser + join CTA */}
      {checked && !isMember && (
        <div
          className="mb-8 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left"
          style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.3)' }}
        >
          <div className="text-3xl flex-shrink-0">🎁</div>
          <div className="flex-1">
            <div className="font-black uppercase text-sm mb-1" style={{ color: '#E0B23A' }}>
              Masterclass im Mitglieds-Abo enthalten
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Straight Autos Members erhalten vollen Masterclass-Zugang inklusive, statt Einzelpreise zu zahlen.
              Monatlich 4,99 €, jederzeit kündbar.
            </p>
          </div>
          <Link
            href="/membership"
            className="flex-shrink-0 px-5 py-2.5 rounded-lg font-black uppercase text-xs inline-block"
            style={{ background: '#E0B23A', color: '#000' }}
          >
            Mitglied werden →
          </Link>
        </div>
      )}

      {/* Pricing tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {masterclassTiers.map(tier => (
          <div
            key={tier.name}
            className="rounded-2xl overflow-hidden flex flex-col"
            style={{
              background: tier.highlight ? 'linear-gradient(180deg, #1a1500 0%, #111 100%)' : '#111',
              border: tier.highlight ? '2px solid #E0B23A' : '1px solid #2a2a2a',
              boxShadow: tier.highlight ? '0 0 30px rgba(224,178,58,0.15)' : 'none',
            }}
          >
            {tier.highlight && (
              <div
                className="py-2 text-center font-black text-xs uppercase tracking-widest text-black"
                style={{ background: '#E0B23A' }}
              >
                ★ Beliebteste Wahl ★
              </div>
            )}
            <div className="p-6 flex-1 flex flex-col">
              <div className="text-4xl mb-3">{tier.icon}</div>
              <h3 className="font-black uppercase text-white text-xl mb-1">{tier.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{tier.desc}</p>
              <div className="mb-4">
                {checked && isMember ? (
                  <div>
                    <span
                      className="inline-block px-3 py-1 rounded-lg font-black text-xs uppercase tracking-wider mb-1"
                      style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.4)', color: '#22c55e' }}
                    >
                      👑 Im Abo enthalten
                    </span>
                    <div className="text-xs text-gray-600 line-through">€{tier.price} Einzelpreis</div>
                  </div>
                ) : (
                  <span className="font-black text-4xl" style={{ color: '#E0B23A' }}>
                    €{tier.price}
                  </span>
                )}
              </div>
              <ul className="space-y-3 mb-6 flex-1">
                {tier.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                    <span style={{ color: '#E0B23A' }} className="mt-0.5 flex-shrink-0">
                      ✓
                    </span>
                    {f.includes('Discord') ? (
                      <a
                        href="https://discord.gg/8nQCZUDqX"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#5865F2' }}
                        className="hover:underline"
                      >
                        {f}
                      </a>
                    ) : f}
                  </li>
                ))}
              </ul>
              {checked && isMember ? (
                <a
                  href="https://t.me/straightnando"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 rounded-lg font-black uppercase text-sm text-center block btn-gold"
                >
                  Zugang erhalten →
                </a>
              ) : (
                <a
                  href="https://t.me/straightnando"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`py-3 rounded-lg font-black uppercase text-sm text-center block ${tier.highlight ? 'btn-gold' : 'btn-outline-gold'}`}
                >
                  Jetzt starten
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Discord CTA */}
      <div
        className="mb-8 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left"
        style={{ background: 'rgba(88,101,242,0.08)', border: '1px solid rgba(88,101,242,0.35)' }}
      >
        <div className="text-3xl flex-shrink-0">💬</div>
        <div className="flex-1">
          <div className="font-black uppercase text-sm mb-1" style={{ color: '#5865F2' }}>
            Discord Community
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Werde Teil des exklusiven Inner Circle. Stelle Fragen, teile deine Grows und tausch dich direkt mit Nando aus.
          </p>
        </div>
        <a
          href="https://discord.gg/8nQCZUDqX"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 px-5 py-2.5 rounded-lg font-black uppercase text-xs inline-block"
          style={{ background: '#5865F2', color: '#fff' }}
        >
          Discord beitreten →
        </a>
      </div>

      {/* Guarantees */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            icon: '💰',
            title: '30 Tage Geld-zurück',
            desc: 'Kein Risiko. Wenn du nicht zufrieden bist, bekommst du dein Geld zurück.',
          },
          {
            icon: '👤',
            title: '1:1 Beratung',
            desc: 'Alle Pakete beinhalten direkte Beratung mit Gypsynando.',
          },
          {
            icon: '🎁',
            title: 'Kostenloser Schnupperkurs',
            desc: '1× pro Monat ein kostenloser Kurs, unverbindlich reinschnuppern.',
          },
        ].map(g => (
          <div
            key={g.title}
            className="rounded-xl p-4 text-center"
            style={{ background: '#111', border: '1px solid rgba(224,178,58,0.2)' }}
          >
            <div className="text-3xl mb-2">{g.icon}</div>
            <div className="font-black uppercase text-xs text-white mb-1">{g.title}</div>
            <p className="text-xs text-gray-500 leading-relaxed">{g.desc}</p>
          </div>
        ))}
      </div>
    </>
  )
}
