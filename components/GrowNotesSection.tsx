'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import type { GrowNote } from '@/lib/grow-notes'

interface GrowNotesSectionProps {
  note: GrowNote
  strainName: string
}

export default function GrowNotesSection({ note, strainName }: GrowNotesSectionProps) {
  const [isMember, setIsMember] = useState(false)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    try {
      setIsMember(localStorage.getItem('sa_member') === 'true')
    } catch {}
    setChecked(true)
  }, [])

  return (
    <div className="mt-12">
      <div
        className="rounded-2xl overflow-hidden"
        style={{ border: '1px solid rgba(224,178,58,0.3)', background: '#0e0e0e' }}
      >
        {/* Header — always visible, server-indexable */}
        <div
          className="px-6 py-5 flex flex-wrap items-center justify-between gap-4"
          style={{ background: 'rgba(224,178,58,0.06)', borderBottom: '1px solid rgba(224,178,58,0.15)' }}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">📝</span>
            <div>
              <h2 className="font-black italic uppercase text-white text-xl">
                Nandos <span style={{ color: '#E0B23A' }}>Grow-Notes</span>
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Persönliche Anbau-Erfahrungen · Phänotyp-Beobachtung · Dos &amp; Don&apos;ts · Nandos Tipp
              </p>
            </div>
          </div>
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider"
            style={{ background: 'rgba(224,178,58,0.12)', border: '1px solid rgba(224,178,58,0.35)', color: '#E0B23A' }}
          >
            👑 Nur für Members
          </div>
        </div>

        {/* Public teaser — always visible */}
        <div className="px-6 pt-5 pb-4">
          <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">
            Nandos persönliche Grow-Notizen zu <strong style={{ color: '#E0B23A' }}>{strainName} Auto</strong>:
            Phänotyp-Beobachtungen aus echten Runs, Dos &amp; Don&apos;ts, Feeding- und Licht-Hinweise sowie seine
            persönliche Ertragserfahrung — alles direkt aus dem Grow-Tagebuch, für Members zugänglich.
          </p>
          {/* Blurred preview */}
          <div className="mt-4 relative rounded-xl overflow-hidden" style={{ height: 100 }}>
            <div
              style={{
                filter: 'blur(5px)',
                userSelect: 'none',
                pointerEvents: 'none',
                padding: '14px 16px',
                background: '#111',
                position: 'absolute',
                inset: 0,
              }}
            >
              <p className="text-xs text-gray-400 mb-2">
                <span style={{ color: '#E0B23A' }}>Phänotyp:</span> {note.phänotyp.slice(0, 80)}…
              </p>
              <p className="text-xs text-gray-500">
                <span style={{ color: '#E0B23A' }}>DO:</span> {note.dos[0]} · <span style={{ color: '#f97316' }}>NICHT:</span> {note.donts[0]}
              </p>
              <p className="text-xs text-gray-600 mt-1">★ {note.nandosTipp.slice(0, 60)}…</p>
            </div>
          </div>
        </div>

        {/* Member gate */}
        {checked && (
          isMember ? (
            <div className="px-6 pb-8 space-y-5">
              {/* Phänotyp */}
              <Section icon="🔬" label="Phänotyp-Beobachtung" color="#E0B23A">
                <p className="text-sm text-gray-300 leading-relaxed">{note.phänotyp}</p>
              </Section>

              {/* Dos & Don'ts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Section icon="✅" label="DOs" color="#22c55e">
                  <ul className="space-y-2">
                    {note.dos.map((d, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="flex-shrink-0 mt-0.5" style={{ color: '#22c55e' }}>▸</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </Section>
                <Section icon="❌" label="DON'Ts" color="#f97316">
                  <ul className="space-y-2">
                    {note.donts.map((d, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="flex-shrink-0 mt-0.5" style={{ color: '#f97316' }}>✗</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </Section>
              </div>

              {/* Feeding/Licht */}
              <Section icon="💡" label="Feeding & Licht-Hinweis" color="#60a5fa">
                <p className="text-sm text-gray-300 leading-relaxed">{note.feedingLicht}</p>
              </Section>

              {/* Ertrag */}
              <Section icon="📦" label="Nandos Ertrag-Erfahrung" color="#a78bfa">
                <p className="text-sm text-gray-300 leading-relaxed">{note.ertragErfahrung}</p>
              </Section>

              {/* Nandos Tipp */}
              <div
                className="rounded-xl p-5"
                style={{ background: 'linear-gradient(135deg, #1a1200 0%, #111 100%)', border: '1px solid rgba(224,178,58,0.3)' }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-black text-black text-base flex-shrink-0" style={{ background: '#E0B23A' }}>
                    N
                  </div>
                  <div>
                    <div className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#E0B23A' }}>
                      Nandos Persönlicher Tipp
                    </div>
                    <p className="text-sm text-gray-200 leading-relaxed">{note.nandosTipp}</p>
                    <p className="text-xs text-gray-600 mt-3 italic">
                      ⚠ Diese Grow-Notes sind Placeholder-Strukturen. Nando ersetzt sie mit seinen echten persönlichen Worten.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="px-6 pb-6">
              <div
                className="rounded-xl p-5 text-center"
                style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.3)' }}
              >
                <div className="text-2xl mb-3">🔒</div>
                <p className="text-sm font-black text-white mb-1">Member-Inhalt</p>
                <p className="text-xs text-gray-500 mb-4 max-w-xs mx-auto">
                  Nandos Grow-Notes sind exklusiv für Straight Autos Members zugänglich.
                </p>
                <Link
                  href="/membership"
                  className="btn-gold px-6 py-2.5 rounded-lg font-black uppercase text-xs inline-block"
                >
                  Mitglied werden ab 4,99 € →
                </Link>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}

function Section({
  icon,
  label,
  color,
  children,
}: {
  icon: string
  label: string
  color: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl p-4" style={{ background: '#111', border: '1px solid #1e1e1e' }}>
      <div
        className="text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-1.5"
        style={{ color }}
      >
        <span>{icon}</span> {label}
      </div>
      {children}
    </div>
  )
}
