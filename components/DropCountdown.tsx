'use client'

import { useState, useEffect } from 'react'

// Target: 2026-07-31T00:00:00 Europe/Berlin (CEST = UTC+2) = 2026-07-30T22:00:00Z
const TARGET_DATE = new Date('2026-07-30T22:00:00Z')

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function getTimeLeft() {
  const now = Date.now()
  const diff = TARGET_DATE.getTime() - now
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }
  const totalSecs = Math.floor(diff / 1000)
  const days = Math.floor(totalSecs / 86400)
  const hours = Math.floor((totalSecs % 86400) / 3600)
  const minutes = Math.floor((totalSecs % 3600) / 60)
  const seconds = totalSecs % 60
  return { days, hours, minutes, seconds, expired: false }
}

export default function DropCountdown() {
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: 'Tage', value: time.days },
    { label: 'Std.', value: time.hours },
    { label: 'Min.', value: time.minutes },
    { label: 'Sek.', value: time.seconds },
  ]

  return (
    <div className="text-center">
      <div className="text-sm font-black uppercase tracking-widest mb-1" style={{ color: '#E0B23A' }}>
        LAST SEASON DROP
      </div>
      <div className="text-xs uppercase tracking-wider mb-1" style={{ color: '#888' }}>
        31.07.2026
      </div>
      <div className="text-xs uppercase tracking-wider mb-4" style={{ color: '#555' }}>
        {time.expired ? 'Jetzt verfügbar!' : 'Sei der Erste'}
      </div>
      <div className="flex items-center justify-center gap-2">
        {units.map((u) => (
          <div
            key={u.label}
            className="text-center px-3 py-2 rounded-lg"
            style={{ background: 'rgba(224,178,58,0.08)', border: '1px solid rgba(224,178,58,0.2)' }}
          >
            <div className="font-black text-2xl leading-none tabular-nums" style={{ color: '#E0B23A' }}>
              {pad(u.value)}
            </div>
            <div className="text-xs text-gray-600 uppercase">{u.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
