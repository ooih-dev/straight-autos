'use client'

import { useState, useEffect, type ReactNode } from 'react'
import Link from 'next/link'

interface MemberGateProps {
  /** Always visible — server-indexable teaser content */
  teaser: ReactNode
  /** Member-only content, shown only when sa_member=true in localStorage */
  content: ReactNode
  /** Short label for the lock message, e.g. "Grow-Notes" */
  contentLabel?: string
  /** Optional preview lines shown blurred (hint at hidden content) */
  previewLines?: string[]
}

export default function MemberGate({
  teaser,
  content,
  contentLabel = 'exklusive Inhalte',
  previewLines = ['Mitglieder-Inhalt · Exklusive Details', 'Nur für Straight Autos Members', 'Ab 4,99 € / Monat — voller Zugang'],
}: MemberGateProps) {
  const [isMember, setIsMember] = useState(false)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    try {
      setIsMember(localStorage.getItem('sa_member') === 'true')
    } catch {}
    setChecked(true)
  }, [])

  if (isMember) {
    return <>{content}</>
  }

  return (
    <div>
      {/* Public teaser — always visible, server-rendered, indexable */}
      {teaser}

      {/* Blurred preview + lock — shown after client hydration */}
      {checked && (
        <div className="mt-4">
          {/* Blurred preview */}
          <div className="relative rounded-xl overflow-hidden mb-3" style={{ height: 80 }}>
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
              {previewLines.map((line, i) => (
                <p key={i} className={`text-xs ${i === 0 ? 'text-gray-400' : i === 1 ? 'text-gray-500' : 'text-gray-600'} mb-1.5`}>
                  {line}
                </p>
              ))}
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

          {/* Lock CTA */}
          <div
            className="rounded-xl p-4 text-center"
            style={{ background: 'rgba(224,178,58,0.06)', border: '1px solid rgba(224,178,58,0.3)' }}
          >
            <p className="text-xs text-gray-400 mb-3 max-w-xs mx-auto">
              {contentLabel} sind exklusiv für Straight Autos Members.
              Monatlich 4,99 € — voller Zugang zu Grow-Notes, Genetik-Tiefe &amp; Masterclass.
            </p>
            <Link
              href="/membership"
              className="btn-gold px-6 py-2.5 rounded-lg font-black uppercase text-xs inline-block"
            >
              Mitglied werden ab 4,99 € →
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
