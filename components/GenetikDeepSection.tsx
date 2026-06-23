'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Elter {
  name: string
  kreuzung?: string
  breeder?: string
  herkunft?: string
  note?: string
}

interface GenetikDeepSectionProps {
  eltern: Elter[]
  originStory: string
}

export default function GenetikDeepSection({ eltern, originStory }: GenetikDeepSectionProps) {
  const [isMember, setIsMember] = useState(false)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    try {
      setIsMember(localStorage.getItem('sa_member') === 'true')
    } catch {}
    setChecked(true)
  }, [])

  if (isMember) {
    return (
      <>
        {/* Parent breakdown */}
        <div className="mb-8">
          <h3 className="font-black uppercase tracking-widest text-xs mb-4" style={{ color: '#E0B23A' }}>
            Elternlinien (Abstammung)
          </h3>
          <div
            className={`grid grid-cols-1 ${
              eltern.length === 2
                ? 'sm:grid-cols-2'
                : eltern.length === 3
                ? 'sm:grid-cols-3'
                : 'sm:grid-cols-2'
            } gap-4`}
          >
            {eltern.map((elter, i) => (
              <div
                key={i}
                className="rounded-xl p-4"
                style={{ background: '#111', border: '1px solid rgba(224,178,58,0.12)' }}
              >
                <div className="font-black text-sm text-white mb-1">{elter.name}</div>
                {elter.kreuzung && (
                  <div className="text-xs mb-2" style={{ color: '#E0B23A' }}>
                    🧬 {elter.kreuzung}
                  </div>
                )}
                <div className="space-y-1">
                  {elter.breeder && (
                    <div className="text-xs text-gray-500">
                      <span className="text-gray-600">Breeder: </span>{elter.breeder}
                    </div>
                  )}
                  {elter.herkunft && (
                    <div className="text-xs text-gray-500">
                      <span className="text-gray-600">Herkunft: </span>{elter.herkunft}
                    </div>
                  )}
                  {elter.note && (
                    <div className="text-xs text-gray-400 mt-2 italic leading-relaxed">
                      {elter.note}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Origin Story */}
        <div
          className="rounded-xl p-5"
          style={{ background: 'rgba(224,178,58,0.04)', border: '1px solid rgba(224,178,58,0.15)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">📖</span>
            <span className="font-black uppercase text-xs tracking-widest" style={{ color: '#E0B23A' }}>
              Breeder &amp; Origin Story
            </span>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">{originStory}</p>
        </div>
      </>
    )
  }

  // Non-member: show teaser with blurred preview
  return (
    <div className="mb-6">
      {/* Teaser label */}
      <h3 className="font-black uppercase tracking-widest text-xs mb-4" style={{ color: '#E0B23A' }}>
        Elternlinien &amp; Breeder History
      </h3>

      {/* Blurred preview */}
      <div className="relative rounded-xl overflow-hidden mb-3" style={{ height: 90 }}>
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
          <p className="text-xs text-gray-400">Abstammungslinie · Phänotyp-Selektion · Breeder-Infos</p>
          <p className="text-xs text-gray-500 mt-2">Elternlinien-Details · Kreuzungs-Hintergrund · Origin Story</p>
          <p className="text-xs text-gray-600 mt-1">Herkunft · Genetik-Dokumentation · Breeding-Notes</p>
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.4)',
            borderRadius: 12,
          }}
        >
          <span style={{ fontSize: 22 }}>🔒</span>
        </div>
      </div>

      {/* Gate CTA */}
      {checked && (
        <div
          className="rounded-xl p-4 text-center"
          style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.25)' }}
        >
          <p className="text-xs text-gray-400 mb-3">
            Elternlinien-Details, Kreuzungs-Hintergründe &amp; Origin Story sind exklusiv für Straight Autos Members.
          </p>
          <Link
            href="/membership"
            className="btn-gold inline-block px-6 py-2.5 rounded-lg font-black text-xs uppercase tracking-wider"
          >
            Mitglied werden ab 4,99 € →
          </Link>
        </div>
      )}
    </div>
  )
}
